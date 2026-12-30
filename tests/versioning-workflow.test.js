"use strict";

const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const workflowPath = path.resolve(__dirname, "..", ".github", "workflows", "versioning.yml");
const pluginActionPath = path.resolve(__dirname, "..", ".github", "actions", "plugin-version-sync", "action.yml");
const synchronizerPath = path.resolve(__dirname, "..", "scripts", "sync-plugin-versions.js");

function git(root, args, options = {}) {
  return execFileSync("git", args, { cwd: root, encoding: "utf8", ...options }).trim();
}

function commit(root, message) {
  git(root, ["-c", "user.email=fixtures@example.invalid", "-c", "user.name=Test Fixture", "commit", "--quiet", "-m", message]);
}

test("keeps the main-only release gate and invokes the optional plugin action after version calculation", () => {
  const workflow = fs.readFileSync(workflowPath, "utf8");

  assert.match(workflow, /branches:\s*\r?\n\s*- main/);
  assert.match(workflow, /if: github\.ref == 'refs\/heads\/main'/);

  const versionCalculation = workflow.indexOf('echo "new_version=$FINAL_VERSION"');
  const synchronizer = workflow.indexOf("uses: ./.github/actions/plugin-version-sync");
  assert.ok(versionCalculation >= 0, "the workflow must calculate a final version");
  assert.ok(synchronizer > versionCalculation, "the plugin action must run after version calculation");
  assert.match(workflow, /if: env\.created_tags == '1' && hashFiles\('\.github\/actions\/plugin-version-sync\/action\.yml'\) != ''/);
  assert.match(workflow, /version: \$\{\{ env\.new_version \}\}/);
  assert.doesNotMatch(workflow, /\.claude-plugin\/plugin\.json|\.codex-plugin\/plugin\.json|\.agents\/plugins\/marketplace\.json/);
});

test("plugin action updates and stages all recognized plugin metadata", () => {
  const action = fs.readFileSync(pluginActionPath, "utf8");

  assert.match(action, /node scripts\/sync-plugin-versions\.js \"\$VERSION\"/);
  const stagingLoop = action.match(
    /git ls-files -z --(?<pathspecs>[\s\S]*?)\|\s*while IFS= read -r -d '' (?<fileVariable>[A-Za-z_][A-Za-z0-9_]*); do(?<body>[\s\S]*?)\bdone/,
  );
  assert.ok(stagingLoop?.groups, "the plugin action must pipe recognized files into a staging loop");

  const { pathspecs, fileVariable, body } = stagingLoop.groups;
  for (const recognizedPath of [
    ".claude-plugin/plugin.json",
    ".codex-plugin/plugin.json",
    ".claude-plugin/marketplace.json",
    ".agents/plugins/marketplace.json",
  ]) {
    assert.match(pathspecs, new RegExp(recognizedPath.replaceAll(".", "\\.")));
  }
  for (const excludedDirectory of [".git", "node_modules"]) {
    assert.match(pathspecs, new RegExp(`:\\(exclude,glob\\)\\*\\*/${excludedDirectory.replaceAll(".", "\\.")}\\/\\*\\*`));
  }
  assert.match(body, new RegExp(`git add\\s+--\\s+["']?\\$${fileVariable}["']?`));
});

test("keeps replayed release tags on their original commits after the release commit", () => {
  const workflow = fs.readFileSync(workflowPath, "utf8");
  const commitStep = workflow.match(
    /- name: Commit and Push everything[\s\S]*?run: \|(?<body>[\s\S]*?)(?=\n\s*- name: Create GitHub Release)/,
  );
  assert.ok(commitStep?.groups, "the workflow must contain the release commit and push step");

  const body = commitStep.groups.body;
  const commit = body.indexOf("git commit -m");
  const pushBranch = body.indexOf("git push origin HEAD");
  const pushIntermediateTags = body.indexOf("git push origin --tags");

  assert.ok(commit >= 0, "the release files must be committed");
  assert.ok(pushBranch > commit, "the release commit must be pushed after it is created");
  assert.ok(pushIntermediateTags > pushBranch, "replayed tags must be pushed after the release commit");
  assert.equal(body.includes("FINAL_TAG="), false, "the final tag must not be reassigned after the release commit");

  assert.equal((body.match(/git tag -f/g) || []).length, 0, "the workflow must not move replayed tags");
  assert.match(workflow, /gh release create "\$\{\{ env\.new_version \}\}"/);
});

test("replayed tags keep their original commit while the release commit contains synchronized metadata", (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "automatic-version-control-tag-retarget-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  git(root, ["init", "--quiet"]);
  git(root, ["config", "core.autocrlf", "false"]);

  const manifestPath = ".claude-plugin/plugin.json";
  const absoluteManifestPath = path.join(root, manifestPath);
  fs.mkdirSync(path.dirname(absoluteManifestPath), { recursive: true });
  fs.writeFileSync(absoluteManifestPath, '{"name":"fictional-plugin","version":"0.1.0"}\n');
  git(root, ["add", "--", manifestPath]);
  commit(root, "chore: initial plugin");

  fs.writeFileSync(path.join(root, "intermediate.txt"), "intermediate\n");
  git(root, ["add", "--", "intermediate.txt"]);
  commit(root, "fix: intermediate release");
  const intermediateCommit = git(root, ["rev-parse", "HEAD"]);
  git(root, ["tag", "v0.1.1", intermediateCommit]);

  fs.writeFileSync(path.join(root, "final.txt"), "final\n");
  git(root, ["add", "--", "final.txt"]);
  commit(root, "fix: final release");
  git(root, ["tag", "v0.1.2", "HEAD"]);

  delete require.cache[synchronizerPath];
  require(synchronizerPath).syncPluginVersions({ root, version: "0.1.2" });
  git(root, ["add", "--", manifestPath]);
  commit(root, "chore(release): v0.1.2 [skip ci]");

  const releaseManifest = JSON.parse(fs.readFileSync(absoluteManifestPath, "utf8"));
  const taggedManifest = JSON.parse(git(root, ["show", `v0.1.2:${manifestPath}`]));
  const intermediateManifest = JSON.parse(git(root, ["show", `v0.1.1:${manifestPath}`]));
  assert.equal(releaseManifest.version, "0.1.2");
  assert.equal(taggedManifest.version, "0.1.0");
  assert.equal(intermediateManifest.version, "0.1.0");
  assert.equal(git(root, ["rev-parse", "v0.1.1"]), intermediateCommit);
  assert.equal(git(root, ["rev-parse", "v0.1.2"]), git(root, ["rev-parse", "HEAD~1"]));
});

test("the latest version ignores the tags of other products in the same repository", (t) => {
  const workflow = fs.readFileSync(workflowPath, "utf8");
  const step = workflow.match(/- name: Get latest tag\s*\r?\n\s*run: \|\r?\n(?<body>[\s\S]*?)(?=\r?\n\s*- name:)/);
  assert.ok(step?.groups, "the workflow must read the latest tag");

  const root = fs.mkdtempSync(path.join(os.tmpdir(), "automatic-version-control-latest-tag-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  git(root, ["init", "--quiet"]);
  const environment = path.join(root, "github-env");
  const latest = () => {
    fs.writeFileSync(environment, "");
    execFileSync("bash", ["-e", "-c", step.groups.body], { cwd: root, env: { ...process.env, GITHUB_ENV: environment } });
    return fs.readFileSync(environment, "utf8").trim();
  };
  const next = (tag) => {
    fs.writeFileSync(path.join(root, "file.txt"), `${tag}\n`);
    git(root, ["add", "--", "file.txt"]);
    commit(root, "fix: change");
    git(root, ["tag", tag]);
  };

  // Another product of the repository, with versions and tags of its own.
  next("desktop-v9.0.0");
  assert.equal(latest(), "latest_tag=none");
  next("v1.2.3");
  next("desktop-v9.1.0");
  assert.equal(latest(), "latest_tag=v1.2.3");
  // Tags without the "v", from before this workflow, still count.
  next("1.3.0");
  next("nightly");
  assert.equal(latest(), "latest_tag=1.3.0");
});
