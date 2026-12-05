# Rasta workflows

For desktop releases, compatibility checks or RTL broken after an update:

- If the user names a supported app, inspect that app directly.
- If no app is named for a host compatibility request, ask which app has a new version and wait.
- Read the target version and build from the actual bundle and its ASAR when present.
- Preserve original app logic, download verification, signing and rollback.
  Keep Codex integrity active and retain T3's vendor integrity setting.
- Keep each app's state, backups, jobs, packages and update feeds independent.
- Finish local diagnosis, fixes, relevant tests and candidate preparation.
  The user performs Launch and manual acceptance; do not close or replace the
  original app yourself. Automated tests do not establish manual acceptance.
- Test every release from the previous installed connection in Rasta.app Library.
  If a baseline needs installing, provide a signed test feed or test manager
  that prepares it from Library. Keep that baseline installed until the user
  starts the candidate update. Separate Setup apps are internal or legacy tools.
- Record acceptance for each affected app: Library offers the intended version,
  the download and installation complete after Launch, the app card shows the
  installed version, and the host works. Share the exact signed candidate DMGs directly
  with the owner. Repeat the Library check after publication. Check the
  host's update shortcut separately when it changes.
- Publish only with explicit GitHub authorization and manual acceptance for
  app packages. Verify published downloads separately from local candidates.

## Local UI preview before packaging

- Start UI iteration on localhost using `npm run preview:manager`. Keep the preview
  running while the user tests and requests changes; share its actual URL.
- Preview interactions simulate connection state, downloads, installation and
  removal. Label them as simulated and keep installed apps and their data untouched.
  Browser preview approval is UI feedback, not native installation acceptance.
- Keep changes and test runs local during iteration. An explicit request for an
  installer authorizes local packaging at the existing version after checks pass.
  Browser approval alone authorizes neither packaging nor publication.

## Manager interface

- Build manager UI components with shadcn/ui and style them with Tailwind utilities.
  Keep custom CSS limited to shared theme tokens, font declarations and cases that
  Tailwind cannot reasonably express; document those exceptions at their source.
- Open each connection's settings and installation progress in a shadcn Dialog.
  Use shadcn controls for buttons, selects, switches, tabs, progress and confirmation.
  Do not use native browser dialogs, native select menus or platform UI controls
  inside the manager interface. Keep semantic HTML underneath the components.
- Preserve the chosen Library card layout, independent app preferences, explicit
  Launch, keyboard focus management and reduced-motion behavior.

## Shared host panel

- Use the same panel and feature set in every supported host unless the user
  explicitly requests a host-specific feature. Keep host adapters limited to
  native integration and independent preferences.
- Build the shared panel from the current source for every packaged output.
  For each host, use the latest compatible package from its signed Library
  feed. Match the target, architecture, approved version and package digest
  in the feed and bundled artifact. Reuse downloads only when the signed
  digest matches. Preserve offline repair from a verified compatible runtime.

## Reusable UI skill maintenance

- During UI iteration, keep `~/.codex/skills/crafted-shadcn-ui` aligned with explicit
  reusable user corrections and verified design or interaction lessons.
- Keep app names, release rules, connection logic and Rasta-only visual preferences
  in this project. Give contextual rules their conditions instead of making every
  correction universal; revise an existing rule before adding a duplicate.
- When the skill changes, validate it and run `python3 tools/export-ui-skill.py` to
  refresh its portable ZIP and manifest. Report the reusable change separately
  from the product edit. Skill export is separate from app installer packaging.

## Release ownership and required checks

- Keep every app and release version unchanged until the owner explicitly
  requests a version change. Scope that approval to the named version. Keep all
  version-bearing package manifests and English release notes synchronized.
- Obtain separate explicit owner authorization before publishing the exact
  candidate, tag, installer or feed update to GitHub. Public publication also
  requires the owner's native acceptance of that exact candidate. Give the owner
  the local installer for manual replacement and feedback before publication.
- Before each public/GitHub or new-version packaged build, follow [the release workflow](docs/development-workflow.md)
  and [the security checklist](docs/development-workflow.md#release-security-checks). Run
  `npm run release:check` on the exact source and lockfiles. Check dependencies,
  repository secrets, host integrity and isolation, update authentication, safe
  installation and rollback. A failed or unavailable required check blocks
  packaging and publication. Fix the cause and rerun the checks on the candidate.
- Record the version, source commit, check and scanner versions, outcomes,
  evidence, findings and remaining verification per architecture and host.
  Keep credentials and account data out of source, logs, fixtures and outputs.
  Base claims on the tests and threat surfaces actually checked.
- Build locally from the exact reviewed commit. Produce an Apple Silicon
  (`darwin-arm64`) DMG and updater archive for the current release. Verify the
  single-architecture executables, signatures, checksums, DMG contents and
  matching signed feed entries before uploading. Keep the existing release
  verification key and each host's integrity and rollback behavior.
- Before delivering every build, verify each packaged connection's first
  update check and Refresh against the intended signed Library feed. Test with
  the previous build's cached update result and any still-live standalone
  Setup feeds. Ignore stale cached offers and obsolete Setup releases even
  when their version numbers are higher. Confirm that a newer compatible
  signed Library release is still offered. Record the feed version and
  observed result per host in the release evidence.
- Upload approved bytes to a draft. Verify the draft downloads, publish only
  after they match, then independently check the published downloads and feeds.
  Rerun the automated security gate before publication. Check Library against
  the public feeds after publication.
- Use public `origin` at `amirmahdinezhad/rasta`. GitHub Actions verifies source
  on both architectures.
  Use the authorised local release scripts for packages and uploads.
- Test the Apple Silicon release through Library from the previous installed connection.
  Record the manager and each public host separately. The owner chooses Launch
  and confirms the installed version and working host. Promote the accepted
  source and exact ZIP and DMG bytes without rebuilding.

## Repository cleanup and bundle size

- Review references and provenance before removing redundant files, old Markdown
  drafts, superseded preview outputs and build caches. Preserve active work,
  evidence, release and rollback artifacts, third-party notices, app data and
  signing material. Keep one current source for each operational procedure.
- Measure production bundle, DMG and updater archive sizes per architecture
  against a comparable build. Remove unused code, dependencies and duplicate
  resources. Share the verified runtime across compact connection packages.
  Preserve offline repair, accessibility and the security and integrity checks.
- For the README, use Orbilap's order of artwork, badges, app preview,
  installation, updates, removal and license. Keep one Rasta-branded illustration
  and one current product preview. Keep theme descriptions and alternate theme
  previews out of the README.
- Use the black tile and white strokes for Rasta manager icons and documentation artwork.
  Connection launchers retain the original host icon and bundle display name,
  adding only `(with Rasta)` to the name, including existing qualifiers such as `(Beta)`.
  Use appearance-adaptive marks in the Library header and in-app reading controls.

## Product scope

The seven macOS connections in Rasta.app Library are Codex, T3 Code,
Antigravity, Claude, OpenCode, ZCode, and Grok Bot. The Apple Silicon
1.0.2 release and signed local test builds include the full catalog. Keep installation,
updates, removal, host packages and runtime helpers in the Library flow.
Add app targets or web distributions only when the user explicitly requests them.

## Language policy

Write all app and Setup labels, descriptions, errors, service output, release notes,
code comments, agent instructions and documentation in English. The only Persian
guide belongs in the `persian-documentation` section of the root `README.md`.
Keep that section separate from the English guide. Persian/Arabic text used as
RTL test data, reading samples, font names or character-matching logic is content,
not explanatory copy; preserve it where required to verify RTL behavior. Write
instructions surrounding those samples in English.

Before completing a change, run `npm run test:language` and the relevant tests.
Maintain the language check's narrow sample exceptions when adding RTL fixtures.

## Mandatory build cleanup

- After every successful build and verification of its replacement, delete superseded project-owned build outputs and temporary build directories. This includes old versioned installers, packages, archives, duplicate QA builds and intermediate compilation output. Keep only the latest verified output for each currently required platform/configuration; retain an older build only when the owner explicitly requests it, and record its purpose and removal condition.
- Before building, check for and remove already-obsolete outputs so a new build does not compound disk usage. After verification, finish cleanup before handing off the task. If the new build fails, preserve the last working build.
- Scope cleanup to identified generated paths owned by this project. Preserve source, Git history, dependencies, signing material, user data and files needed by a running app or concurrent build. Never use a broad recursive deletion or blanket Git cleanup as a substitute for identifying build artifacts.
- Record the cleaned paths and measured disk space reclaimed in the task evidence. If cleanup cannot be completed, report the exact remaining paths and reason; do not silently leave old builds accumulating.

## Mandatory large-file housekeeping

- The owner's goal is to keep each project's contribution to macOS Storage > Documents > Large Files minimal. Apply this rule to every task, including debugging, testing, downloads and documentation, even when no build is produced. Keep a file only while it serves a current project need; do not accumulate files just in case.
- Before handing off, inventory project-owned files of 100 MB or more, and check generated folders for large aggregate usage. This is a project audit threshold, not a claim about the macOS listing threshold. Remove obsolete or duplicate files and report the path, size and current purpose of each large file retained. Review existing leftovers as well as files created by the task.
- Remove unneeded installers, setup app copies, packaged Electron runtimes, Rust intermediate libraries/debug symbols, archives, downloaded bundles, temporary test datasets, diagnostic dumps, verbose logs, screen recordings and duplicate screenshots when their task is finished. Keep only deliverables actually required by the owner. Do not retain separate provider/QA copies of the same runtime or package without a current functional need.
- Put temporary task artifacts in a designated temporary directory and clean it before handoff. Keep concise verification notes and the smallest useful evidence. Large evidence needed for an unresolved issue or pending owner review must have a recorded reason and removal condition; remove it when that condition is met. Prefer overwriting a stable output path to creating dated/versioned duplicates.
- Routine removal of identified disposable project artifacts is part of finishing the task. Preserve source assets, user data, installed apps, active dependencies, signing material and files used by running processes. Do not delete necessary files merely to empty the macOS list. Record cleaned paths and measured reclaimed space; report anything left unresolved. These instructions require task-end cleanup and do not constitute an automatic background cleaner.
- Enforce artifact retention in the build, packaging and test scripts themselves; AGENTS.md instructions alone are insufficient. After a verified successful run, automatically remove owned extracted .app verification copies, temporary test homes and staging directories, leaving only required current deliverables and concise evidence. Preserve active files and the last working deliverable on failure. Verify two consecutive runs do not accumulate duplicate app bundles or superseded outputs. Record missing script enforcement as open work, not as an implemented fix.

## Build performance and retained compiler products

The owner requested faster local builds on 2026-11-29. GUI, manager and DMG builders use `tools/shared-build.mjs` for source/toolchain/architecture-aware reuse of native helpers, UI products and icon artwork. Cache entries are content-verified, bounded to 128 MiB / 24 entries under `.cache/build`, contain no app bundles or account/signing data, and are excluded from Git. Disposable local builds share the checked source's cache through RASTA_LOCAL_SOURCE. Do not delete this current small cache after each build; remove obsolete app extractions, test homes and staging instead. Required security and release checks still run on every public/GitHub or new-version candidate; the cache does not cache their pass status.

The local candidate builder now produces both the updater ZIP and DMG, verifies their matched contents and current connection packages, writes local-build-verification.json, then removes its generated .app copies, verified extractions and test-home even on failure. Keep the final required archives and concise evidence. Existing one-off finalizers that read the deleted app directories must use the delivered archives instead. Phase timing is included in release-check reports; compare complete build times separately from individual cache hits.

The release gate partitions unit files into regular, language and security groups so every unit file runs exactly once. It then runs every existing browser/Electron/native integration fixture. The security scanner and dedicated security suite remain mandatory. `tools/release-check-plan.mjs` rejects changed wrapper commands until their coverage is reviewed; `test/release-check-plan.test.js` checks the complete unit-file inventory and integration plan. This removes redundant execution, not release coverage.

## Local test output versus public release

Owner decision, 2026-11-29: when the owner asks for a test build, test output or local installer at the existing version, use the fast local-test path. Defer security scans/audits, full unit/regression and browser/native integration suites, release-note/publication checks, other-platform builds and installation rehearsals to an explicitly requested GitHub/public release or new version. Keep compilation/typechecking, required packaging signatures and checksum/architecture/version integrity checks, and cleanup of temporary output. Do not disable runtime trust, TLS, signature verification, host integrity or rollback. Record checks actually run and skipped; a local test is not release approval. Run the full release/security gate on the exact final source before a new version or GitHub/public publication. This decision supersedes older instructions that require the full release gate for every local test package.
