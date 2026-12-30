## v2.12.2 - 2026-12-30
* fix(versioning): ignore the tags of other products
## v2.12.1 - 2026-09-21
* fix(security): resolve the security checklist's own findings
## v2.12.0 - 2026-09-21
* feat(security): install a generic, PR-aware security checklist in every project
## v2.11.5 - 2026-09-21
* fix(ci): skip ci.yml for Claude Code/Codex plugin projects
## v2.11.4 - 2026-09-09
* fix(ci): check out the repository before the local skip-duplicate-run action
## v2.11.3 - 2026-09-08
* fix(test): tolerate CRLF line endings in the docker-e2e env block check
* docs(ci): explain how to fill the CI_E2E_* variables/secrets
* refactor(ci): move dotnet-node-docker-e2e's config to repo vars/secrets
* feat(ci): add a stack-specific ci.yml template for .NET+Node+Docker E2E
* fix(deps): resolve high-severity npm audit vulnerabilities
## v2.10.0 - 2026-09-08
* feat: install a generic CI test workflow and a duplicate-run guard
## v2.9.0 - 2026-08-22
* feat(security): add npm vulnerability audit gate
## v2.8.2 - 2026-08-22
* fix: preserve release tag commit placement
## v2.8.1 - 2026-08-22
* fix: isolate plugin version synchronization
## v2.8.0 - 2026-08-22
* feat: add automatic plugin version synchronization
## v2.7.3 - 2026-08-19
* fix(release): restrict publication to main
## v2.7.2 - 2026-08-05
* fix(mobile-release): ignore the bot's own release commit in change-diff
## v2.7.1 - 2026-08-05
* fix(install): read version marker from package.json, not git rev-parse
## v2.7.0 - 2026-08-05
* feat(install): write installed commit SHA as a version marker
* fix(mobile-release): exclude .github from the change-diff check
## v2.6.2 - 2026-08-05
* fix(mobile-release): only install for mobile repos, skip build when unchanged
## v2.6.1 - 2026-08-05
* fix(mobile-release): trigger on workflow_run instead of tag push
## v2.6.0 - 2026-08-05
* feat(versioning): bump Kotlin/Flutter version fields alongside package.json
* feat(mobile-release): build and attach signed APK to release for Kotlin/Flutter projects
## v2.4.3 - 2026-07-19
* docs: atualiza README com informação completa e atual do projeto
## v2.4.2 - 2026-07-18
* fix: atualiza checkout para v5 e corrige instalador para sempre substituir ficheiros do template
## v2.4.1 - 2026-07-18
* fix: ignora commits de release do bot no versionamento
## v2.4.0 - 2026-07-18
* feat: adiciona pre-commit hook com secretlint e verificacoes de seguranca
* chore(release): v2.3.0 [skip ci]
## v2.3.0 - 2026-07-18
* feat: adiciona instalador via npx para outros repositorios
* chore(release): v2.2.0 [skip ci]
## v2.2.0 - 2026-07-18
* feat: adiciona validacao local de commits com husky e commitlint
* chore(release): v2.1.3 [skip ci]
## v2.1.3 - 2026-07-18
* ci: adiciona workflow_dispatch para permitir disparo manual
* ci: melhora robustez e funcionalidades do workflow de versionamento
## v2.1.1 - 2026-04-09
* ci: atualizado o ficheiro para uma versão mais estável
## v2.1.0 - 2026-02-02
* feat: versão final do versioning
## v2.0.0 - 2026-02-02
* BREAKING CHANGE: teste 4
* feat: teste 3
* fix: teste 2
* fix: teste 1
## v1.2.1 - 2026-02-02
* fix: corrigido bug do versioning
## v1.2.0 - 2026-02-02
* Merge branch 'test' into dev
* feat: teste 3
* fix: teste 2
* fix: teste 1
* chore(release): v1.1.14
* Merge branch 'dev' of https://github.com/Leo96s/automatic-version-control into dev
* chore(release): v1.1.13
## v1.1.14 - 2026-02-02
* Merge branch 'dev' of https://github.com/Leo96s/automatic-version-control into dev
* fix: resolvido um pequeno bug
* chore(release): v1.1.13
## v1.1.13 - 2026-02-02
* feat: teste 3
* fix: teste 2
* fix: teste 1
* chore(release): v1.0.11
## v1.0.11 - 2026-02-02
* fix: nova versão de versioning control
* chore(release): v1.0.10
## v1.0.10 - 2026-02-01
* ci: nova versão
* chore(release): v1.0.9
## v1.0.9 - 2026-02-01
* ci: corrigido erro no update do package.json
* chore(release): v1.0.8
* Merge branch 'teste' into dev
* chore(release): v1.0.7
## v1.0.8 - 2026-02-01
* Merge branch 'teste' into dev
* fix: novo teste
* chore(release): v1.0.7
## v1.0.7 - 2026-02-01
* fix: novo teste
* Update teste.txt
* chore(release): v1.0.6
## v1.0.6 - 2026-02-01
* ci: nova versão do ficheiro
* chore(release):
* chore(release): v1.0.5
##  - 2026-02-01
* chore(release): v1.0.5
## v1.0.5 - 2026-02-01
* Merge branch 'teste' into dev
* fix: teste
* chore(release):
* chore(release):
* teste
* chore(release): v1.0.4
##  - 2026-02-01
* chore(release):
* teste
* chore(release): v1.0.4
##  - 2026-02-01
* teste
* chore(release): v1.0.4
## v1.0.4 - 2026-02-01
* ci: teste nvo
* chore(release): v1.0.3
## v1.0.3 - 2026-02-01
* chore(release): v1.0.2
## v1.0.2 - 2026-02-01
* Merge branch 'teste' into dev
* fix: outro teste
* fix: teste
* chore(release): v1.0.1
## v1.0.1 - 2026-02-01
* chore(release): v1.0.0
## v1.0.0 - 2026-02-01
* BREAKING CHANGE: teste se funciona
* chore(release): v0.1.0
## v0.1.0 - 2026-02-01
* feat: teste se funciona o incremento
* chore(release): v0.0.5
## v0.0.5 - 2026-02-01
* ci: mais uma tentativa
## v0.0.4 - 2026-02-01
* ci: nova tentativa
## v0.0.1 - 2026-01-31
* Add automated versioning workflow with tagging
* Initial commit
