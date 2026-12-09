## 9 December 2026 · Fix the invisible T3 panel

Status: source fix verified; same-version local installer authorized, packaging in progress. The embedded panel inherited a fade from opacity zero and Radix Presence waited for CSS animation completion before unmount. Holding entry at its first frame reproduces the invisible state; the exact T3 engine also retained a closed dialog while hidden. Removing blur alone did not fix retention. The shared embedded Dialog now uses instant presentation across all hosts, without changing manager dialog motion or nested reading controls. The original Computer reproduction is recorded below; its precise OS occlusion transition was not traced, so no Electron compositor defect is asserted.

The regression failed before the fix with opacity 0 instead of 1 and passed afterward. Six launcher targets passed eight cycles each. Two final tests using an isolated, ad-hoc-signed copy of T3 0.1.14's Electron 44.10.1 / Chromium 152.0.7977.169 passed 32 painted-panel checks each, hidden-window dismissal/return, reload and navigation; finally removed each app/profile. T3 browser checks passed 30 openings per light/dark appearance. Shared Chromium/WebKit checks passed focus, menus, notifications, normal/reduced motion and two cleanup runs. Language (2), TypeScript, panel compilation and the original T3 signature passed. The broader panel fixture was stale at 16px; it now reads the approved 14px defaults.

Computer verified one corrected close/reopen in the isolated native engine, with a visibly readable panel. Further native actions were unreliable (no window/frame or no state change), so repeated native clicking is not claimed. Computer completed 40 preview cycles with full opacity and complete unmount; these are simulated. No actual installed connection was replaced. One diagnostic input was accidentally submitted to a new T3 chat before this fix, was reported to the owner, and stopped with provider 403. No secret input or chat deletion occurred.

Owner requested a local installer at unchanged 1.0.2. Prepare the exact signed Apple Silicon candidate, verify bundled Library feeds, then provide it for owner replacement and Library Launch. Actual post-install Computer tests and active-agent validation remain pending. Full release/security gates and public publication are outside this same-version local-test approval. Evidence: [panel visibility](docs/verification/t3-panel-visibility/status.json).

Reusable skill change: extended the existing hidden-view rule to keep essential visibility/dismissal independent of the animation timeline; exported and validated the portable ZIP as 1.0.90. This is separate from application packaging. Task-owned scratch apps, homes, diagnostic dumps and duplicate preview screenshots have been removed; final cleanup and retained-output inventory will be recorded after packaging.

## 9 December 2026 · First Launch pilot ready for owner testing

Library now sends the first approved Launch for T3 Code and Codex to the committed, verified connection launcher. The installation dialog names it before Launch and on completion. It explains how the separate entry point applies reading preferences locally, preserves the publisher signature and can be removed in Library. Dock appearance is outside this pilot. The local Apple Silicon test manager is version 1.0.2. The signed installer is `dist/first-launch-test/Rasta-Local-Test-1.0.2-darwin-arm64.dmg`, SHA-256 `eb22768c1c5c36ef40c8893ad0ad163a15bee04813b29532ea6616a9eb9c5d3e`. The matching updater ZIP is in the same folder.

Both original publisher signatures passed deep and strict verification before and after the checks. The exact packaged worker installed each connection on a signed vendor copy, both from a clean state and from a reconstruction of its installed baseline. It dispatched the named launcher once after approval and reported that launcher at completion. Launch Services also opened each signed launcher in isolation with a runtime marker. The compiled dialogs passed in WebKit and Chromium. Each of the seven packaged feeds passed first check and Refresh. The frozen source passed language, type checking and focused tests. The shared checkout language check currently flags two temporary test fixture copies in a separate active T3 investigation. Full release and security suites are deferred under the same-version local-test workflow.

Owner acceptance is pending separately for T3 Code (Beta) 0.1.14 and Codex 26.1201.41126 build 33981. Replace Rasta.app from this DMG, keep the existing connections, and open each card's Installation tab in Library. Choose **Prepare test build** on an existing connection, or start installation from its switch on a fresh connection. Choose **Launch**, check that the host offers Rasta reading controls, and return to the installation dialog for the actual launcher name. Check the installed version is 1.0.2 and reopen that launcher after a normal quit. Expected names on this Mac are **T3 Code (Beta) (with Rasta)** and **ChatGPT (with Rasta)**. No publication was requested.

Two consecutive builds produced one retained pair. The first pair (100,563,769 logical bytes) was superseded and the task scratch directory (442,597,952 logical bytes) was removed. APFS clone sharing can affect space reclaimed. The separate renderer candidate awaits its own acceptance. The reusable UI guidance was updated and exported at version 1.0.89. [Candidate evidence and retention inventory](docs/verification/first-launch-pilot/candidate.json).

## 9 December 2026

### Reproduce the invisible T3 panel through Computer

Status: native symptom reproduced; cause and fix remain open. Owner explicitly requested repeated tests through Computer and then asked to continue after an interrupted tool run. Selected the existing T3 Code (Beta) window, on an idle product-desk draft. First opened the Rasta panel through its accessibility action: readable. Closed it using its own Close action, then opened it again. On the second opening, the accessibility tree still exposed the Rasta heading, switches, Refresh and focused Close, but the native screenshot showed the panel almost invisible, with only a faint outer silhouette. A subsequent screenshot with no intervening input showed the same failure. This is persistent across those observations, not merely a captured entry frame. Both screenshots and states are in this chat.

Stopped interaction immediately after reproduction and left the panel open in the failing state. No agent request, settings change, app restart, installed-app edit, package or publication was performed. This verifies the idle-session symptom only; no cause or fix is inferred. The earlier synthetic browser success did not establish native correctness. Next work is diagnosis and a regression at the native rendering boundary. Evidence: docs/verification/t3-panel-visibility/status.json.

Housekeeping: this Computer pass created no on-disk screenshots, recordings, downloads or build outputs; reclaimed 0 bytes. The prior project inventory remains unchanged by this pass: required Electron test framework is the sole unique file above 100 MB, and historical release-review retention remains open. No new retention enforcement is claimed.

## 9 December 2026

### Investigate the nearly invisible T3 panel

Status: open intermittent issue; owner reports the panel displays correctly after reopening. The reported failure is not reproduced. Owner video shows the shared panel nearly invisible in both active and idle sessions. Installed Rasta is 1.0.2; T3 bundle and ASAR version/build are 0.1.14, entry apps/desktop/dist-electron/boot.cjs, Electron framework 44.10.1. The host passed strict/deep signature verification. Its installed panel/payload match the workspace bytes. No T3 process was running initially. The owner then opened the requested connection and reported that the panel now displays correctly. This is observed recovery, not root-cause verification or candidate acceptance. Do not claim a root cause or native fix from the browser results.

The T3 fixture initially failed because the vendor stylesheet moved from main-*.css to themeResolver-*.css. Updated that lookup and added full-opacity, background and foreground assertions for the shared panel in both appearances after pointer entry. The current fixture passed, including its existing reading/model-label/font checks. Temporary isolated-world checks at the recording's 426x518 size also passed with CSS loaded before and after injection. These are synthetic renderer checks, not native acceptance. Language tests (2) and manager TypeScript checks passed. No product runtime source, installed app, version, package or public feed was changed. Full release/security checks were not requested or run.

Next: inspect the failing native panel, reproduce its actual cause, add a failing regression at the matching boundary, then fix and recheck active and idle sessions. Preview remains running at http://127.0.0.1:5173/panel-preview?host=t3 with simulated interactions. No reusable skill rule was changed because no new design lesson was verified.

Housekeeping: removed 814495 logical bytes of task-created frames, screenshots and temporary repro scripts from .tmp/t3-status-bug. The only unique project file above 100 MB is the required 191,741,200-byte Electron test framework. Current release deliverables and bounded build cache remain required; the previously recorded historical provenance retention audit remains open. Evidence: docs/verification/t3-panel-visibility/status.json.

## 9 December 2026

### Deliver Codex split-renderer connection candidate at the unchanged version

Status: source fixed and signed Apple Silicon local candidate verified; owner Launch and native acceptance pending. Owner authorized implementation and the previously described local candidate. Codex 26.1201.41126/build 33981 now passes the launcher adapter's structural and native integrity checks. Renderer discovery matches the vendor's sibling `webview.asar` layout, rejects symlinks/missing seals/header mismatches, and preserves enabled native dictionary enforcement plus `app.asar` verification. Legacy HTML patching stays blocked for the split layout. The adapter's signed packaged launcher policy is also the default for an older manager's compatibility wrapper, allowing the unchanged installed Rasta 1.0.2 manager to evaluate the corrected connection.

Delivery: `dist/local-test/Rasta-Local-Test-1.0.2-darwin-arm64.dmg`, 52,365,707 bytes, SHA-256 `3dc05c175fb97d29ed63aec147a25c36fe1629fa0ed39a20552c350b753938f6`; matching updater ZIP, 48,196,869 bytes, SHA-256 `7a6850337c2498c45c055f35c70c6199bf01fc5e2b0ced443ac6136c8245155b`. Local build ID `9296b97a-301f-4970-b61a-aacb5781cef2`. Codex compact package is 600,300 bytes, SHA-256 `317de1a86efa4bb5b7a843136b4c18ce815ac360d5247425d6b99fbad9d39ee9`. Compared with accepted public 1.0.2, DMG/ZIP/compact increases are 15,011 / 18,226 / 2,328 bytes. Final package reuses the existing manager's verified portable Node and exact shared engine `9a68e12f5596caf7bd046406c326d6ba2f5deafbea512137d0ad33433bd65177`.

Verification: 52 targeted unit/subtests and 2 language tests passed; TypeScript and syntax checks passed. Browser content test passed with two real startup CSS files from the installed Codex renderer. Its fixture stylesheet reader now also handles Rspack's template-literal CSS map; no vendor JavaScript was executed to discover it. Isolated Electron launcher tests passed for Codex, T3, OpenCode, ZCode, Grok Bot and Antigravity. Both local builds passed source matching, UI/native compilation, arm64 checks, signatures, signed package digests, manager self-test and DMG/ZIP matching. First successful output was superseded to retain the installed shared engine; final run took 60.05 seconds. All seven packaged feeds passed first check/Refresh, stale-cache rejection, obsolete Setup rejection and a newer signed compatible offer using exact bundled envelopes with injected responses.

The installed manager's original modules, original signing key, actual previous Codex connection and exact candidate bytes passed two isolated Library update verifications: authenticated feed, compact download/checksum/signature, shared-engine reuse, old-wrapper/new-policy compatibility probe and matching-cache reuse. The previous adapter still rejects the new host while the candidate passes. Both installed archives and existing connection receipt were unchanged. The reusable verifier removes its extracted app, temporary home/cache and engine in finally. These checks establish download and candidate selection, not native installation acceptance or all older-manager UI states: its old discovery banner still uses its own adapter, and ordinary same-version checks do not advertise a new version. The local test manager's signed build identity exposes Prepare test build for this unpublished same-version package. A public connection version/revision and any legacy discovery-copy limitation must be settled before publication with explicit owner version and GitHub authorization.

Owner test: manually replace Rasta from the exact DMG, keep the existing Codex connection, use Library > Codex > Installation > Prepare test build, then choose Launch. Confirm completion, installed 1.0.2 and working Persian reading/controls in Codex. Reopen through its existing with-Rasta launcher. Individual observations remain pending. No installed app/process was closed or replaced, no version changed and no public write occurred. Full release/security scans, broad regression, other-architecture and all-host install rehearsals were deferred under the approved local-test policy. This does not resolve the separately rejected Dock pairing behavior.

Evidence: `docs/verification/codex-26.1201.41126/{source-before-build,candidate,checks,installed-manager-update,cleanup}.json`, exact signed `candidate-feed.json`, and `dist/local-test/{local-build-verification,feed-checks}.json`. Source is the recorded working input over HEAD `55c7bbe`, not a clean public release commit. The later read-only verifier is separate from packaged source. Instructions: `dist/local-test/TESTING.md`.

Housekeeping: removed 974,102,637 logical bytes of task-owned disposable source/dependency copies, superseded first candidate pair and verbose build log; physical reclaimed storage can be smaller with APFS clones. Both successful builders left no generated app/extraction/test-home copies; both consecutive Codex verifiers cleaned their isolated state. Keep only the latest local DMG/ZIP and concise evidence. Only retained file at or above 100 MB is the required Electron integration-test framework (191,741,200 bytes). Current local output is about 100.6 MB aggregate; bounded build cache is 21,488,928 bytes. Accepted public release output remains separate rollback provenance. Existing `dist/release-review` (101,456,647 logical bytes) retention/provenance review and prior interrupted/public-build script-retention gaps remain open.

### Diagnose Codex split-renderer incompatibility and independent updates

Status: diagnosis verified; compatibility repair remains open. The owner reported that the new Codex stopped working with Rasta and asked why the connection could not update from its own panel. Actual bundle and ASAR agree on Codex 26.1201.41126/build 33981 at `/Applications/ChatGPT.app`; manager and connection are 1.0.2. The installed connection's own read-only probe fails because it searches `app.asar` for `webview/index.html`. This host now stores both chat entry points in sibling `webview.asar`; its vendor loader explicitly supports that layout. Publisher verification, both ASAR header hashes and the enabled native integrity dictionary passed. The older tested-version list is not the actual failure.

The live Codex feed authenticated with the existing key and still offers the existing 1.0.2 compact package, SHA-256 `ed1978de08a514d652b15783ce8deb5e42f5b1d31052876fc8afcfdfa615e156`. Library already downloads target-specific packages and probes each candidate's own policy; the installed manager's selection/probe/engine modules match working source. Targeted update/runtime-selection tests passed 24/24. This supports delivering a corrected Codex connection independently, rather than assuming a replacement manager is required. It does not prove a future adapter works natively.

Remaining work: implement and test the split renderer without weakening signatures or either archive's integrity; deliver a signed candidate through the prior installed Library connection; record owner Launch and native acceptance before authorized publication. No implementation, version change, packaging, publication or installed app/process change was performed for this diagnostic request. Evidence: `docs/verification/codex-26.1201.41126/diagnosis.json`.

Housekeeping: no download/extraction/build artifacts were retained and no obsolete task-owned output was created; reclaimed 0 bytes. The only file at or above 100 MB is the required Electron integration-test framework (191,741,200 bytes). Generated totals: dist 262,792,615 logical bytes and cache 24,530,764 bytes. Existing `dist/release-review` provenance/rollback retention remains unresolved (101,456,647 bytes); preserve it pending that review. Referenced review evidence and current accepted public release bytes remain unchanged. Previously recorded script-retention gaps remain open.

## 6 December 2026

### Reject shared-identity Dock pairing after native owner test

Status: failed; single-tile requirement remains open. Owner reports the candidate still displays two Dock icons. Read-only inspection confirmed `/Applications/ChatGPT (with Rasta).app` is 1.0.2 with `CFBundleIdentifier=com.openai.codex` and `RastaLauncherIdentifier=dev.rasta.codex.launcher`; its existing pinned Dock entry also has `bundle-identifier=com.openai.codex`. The launcher and original host run as separate processes. Therefore the proposed identifier pairing was applied on Codex and did not meet acceptance; stale pin metadata is not the explanation in that case. T3 still has its earlier `dev.rasta.t3.launcher` metadata, so its native result does not test the candidate. No installed app, process or Dock entry was changed during diagnosis.

Source correction: removed shared host identifiers from future launcher generation, preserving independent routing and Rasta signing identity. Retained strict signature/marker validation only for recognizing legacy paired test helpers during migration. Updated the branding regression to require an independent bundle ID and absent pairing marker. Product record now states native rejection and open work. No new installer was produced: the source rollback prevents the rejected workaround spreading but does not solve the original request.

Feasibility evidence: direct framework-byte inspection found Electron nodeCliInspect fuse disabled (ASCII 0) in both Codex 26.1120.50957 and T3 0.1.14. Thus an alternative that uses main-process --inspect or SIGUSR1 to hide the original host tile cannot be assumed available without changing vendor protections. Electron's official fuse documentation confirms that disabled nodeCliInspect rejects those flags and SIGUSR1. AppKit exposes another app's activation policy read-only, and TransformProcessType cannot transform another app. No fuse, host metadata, signature or integrity setting was modified. A reliable replacement design remains unimplemented; do not promise single-tile behavior from this source correction.

Housekeeping: removed the rejected local test DMG (52,359,920 bytes) and updater ZIP (48,191,171 bytes), totaling 100,551,091 logical bytes, after owner rejection. Exact hashes and concise evidence remain in docs/verification/dock-local-test. Current accepted public release output remains available; installed app/runtime files were preserved. Only retained file above 100 MB is the required 191,741,200-byte Electron integration-test framework. No new build, download or temporary app was created. Historical release-review provenance work remains open. Inventory and source-of-observation distinctions: docs/verification/dock-local-test/owner-rejection.json.

### Deliver Dock-pairing local test installer at 1.0.2

Status: verified Apple Silicon local candidate delivered for owner installation and native Dock acceptance. Owner explicitly requested an installer at the unchanged version. Delivery: `dist/local-test/Rasta-Local-Test-1.0.2-darwin-arm64.dmg` (52,359,920 bytes), matching updater ZIP (48,191,171 bytes). DMG SHA-256 `2daf66b6aa9be961d0d2253bfbb55eb543536e8bc5f4b8dfe0c4a7302e400632`; ZIP SHA-256 `527eb46ac7d5cf5bab1324a99d42cacf61e07df0141a46755ed6e59e96ec202e`. Exact source commit and working input digest are in `docs/verification/dock-local-test/source.json`; local test build ID is `a6e4f829-877d-462d-8e00-018f62d11ae0`.

The fast same-version local-test path ran source matching, shared-panel and manager TypeScript compilation, native helper compilation/reuse, arm64 checks, real ad hoc package/DMG signatures, signed Library digests, manager self-test and matched DMG/ZIP content verification. Final archive inspection independently confirms version, native single-arm64 executables, current Dock-pairing source and native dispatch marker in all seven packages. Explicit local inspector selection preserves Claude's manager-owned connection. Final delivered archives passed signed first check, Refresh, stale-cache rejection, obsolete Setup-feed rejection and a newer compatible signed synthetic offer for all seven installed hosts. These used exact bundled feed envelopes through injected network responses; no live feed was modified. Results: `dist/local-test/feed-checks.json`. Full release/security scans, broad regression/native/browser suites, other architectures and installation rehearsals were deferred by the approved local-test policy. Language check passed. The owner performs replacement and Launch; no installed app was closed/replaced or connection installed by this build.

Build history: the first attempt rejected an external dependency-directory symlink during strict signature verification; disposable build preparation now uses an APFS-cloned dependency directory. Two preliminary packaging runs passed but archive review found missing Claude inspector selection; those outputs were superseded transactionally and never delivered. The corrected configuration passed in 55.11 seconds. Its repeat was interrupted after DMG creation and before final verification; it is not claimed successful and the first corrected verified bytes remain the delivery. Existing successful-run cleanup removes extracted apps and test homes automatically. Interrupted-run staging and its disposable source were identified and removed manually; resilience to termination before finally/normal completion remains open. No version, public source/tag/feed or GitHub publication changed.

Owner test: manually replace Rasta.app from this exact DMG. Keep existing connections and Dock pins. Prepare the local test connection through Library, choose Launch and confirm completed installation and installed 1.0.2. Quit the host and click its existing pinned with-Rasta icon; check one tile in the original pinned position, working Rasta controls, second-click focus, close-window reopening and quit/relaunch. Check host sign-in/update routing separately. Do not repin before testing: needing to repin would not satisfy existing-pin behavior. Instructions: `dist/local-test/TESTING.md`. Native acceptance remains pending.

Housekeeping: removed 1,798,587,089 identified logical bytes of interrupted duplicate staging, disposable source/dependencies and task helpers (APFS shared blocks mean physical reclaimed bytes may differ). Successful builders also removed their apps/test homes and transactionally replaced preliminary archives. Current generated totals: dist 363,351,898 bytes, bounded cache 24,530,764 bytes. Only retained file at or above 100 MB is the required Electron integration-test framework (191,741,200 bytes). Current local-test pair serves pending owner review; current public 1.0.2 deliverables remain distinct release provenance. Historical release-review provenance/retention review remains open as previously recorded. Evidence: `docs/verification/dock-local-test/cleanup.json`, `package-inspection.json`, `build-runs.json`, `rejected-package-builds.json` and source inventory.

### Prepare a signed-identity Dock pairing source candidate

Status: source candidate under review; native Dock behavior is not verified. Owner authorized changing launch behavior so an existing pinned launcher opens the Rasta-enabled host without an extra Dock icon or damaged host signature. The six Applications launcher bundles now use the verified original host CFBundleIdentifier for Dock matching, with a sealed RastaLauncherIdentifier and independent explicit codesign identifier. Native dispatch checks the helper's dynamic and static signature, resource seal and signing identifier before trusting that marker. Existing launcher receipts remain verified against the Rasta signing identifier. Claude's selected manager-owned connection and legacy launcher identity remain independent. Original host executable, ASAR, integrity fuses, updater and signatures are not edited. No URL/document-handler claims are added.

Verification on the final source: five launcher-branding/native-dispatch tests passed, including independent signing identity, marker mismatch rejection, altered resource-seal rejection, transactional failed-placement rollback and unchanged fixture host bytes. Sixteen compatibility, Claude receipt/ownership, build-selection and release-plan tests passed. The six-target Electron pipe integration passed renderer isolation, reading controls, panel interaction and navigation for Codex, T3, OpenCode, ZCode, Grok Bot and Antigravity. Swift helper compilation passed on arm64; existing deprecated Keychain API warnings remain. Language validation passed. An initial compile type error was fixed by obtaining SecStaticCode from SecCode. A regression initially showed dynamic validation alone accepted a modified resource; explicit strict static validation fixed it and the regression passed. Two consecutive runs must retain no test homes or fixture app bundles; the fixture cleanup executes in test after hooks. No full release/security gate or installer build was requested or performed.

Read-only installed-host checks: ChatGPT/Codex bundle and ASAR 26.1120.50957, build 30866, main .vite/build/early-bootstrap.js; T3 Code (Beta) bundle and ASAR 0.1.14, build 0.1.14, main apps/desktop/dist-electron/boot.cjs. Both installed hosts passed deep/strict codesign verification after the source work. This is signature validity, not a new publisher-identity audit. No installed app was launched, closed or replaced. Dock preferences and current pins were read only.

Rejected probes: a disposable launcher that execs the Electron binary still registers under Electron's original bundle identity, so process replacement alone does not solve pairing. A separate disposable signed bundle confirmed macOS permits a distinct code-signing identifier and CFBundleIdentifier. These probes are not proof that Dock merges existing pins. Changing another process's activation policy is unsupported by the SDK's TransformProcessType contract. No private Launch Services API or host-memory injection was adopted.

Required owner/native checks on a future explicitly requested local installer: preserve the previous installed connections and existing pins; prepare through Library and choose Launch for each affected host. Verify one tile in the original pinned position, working Rasta controls, installed version, quit/relaunch, second-click focus and reopening a closed window. Verify ordinary host launch, sign-in links and host updater routing because paired bundle identities can affect Launch Services selection. Check existing cached pin metadata as well as a fresh pin; requiring repinning does not meet the original existing-pin criterion. Native acceptance is pending, so do not claim the extra-icon issue fixed or publish this candidate. Installed version and all package versions remain 1.0.2.

Housekeeping: removed the designated `.tmp/dock-launch-probe` and its disposable app bundles, scripts and compiler output (146600 logical bytes). The final native dispatch test passed twice consecutively; no `.dock-dispatch-test-*` runtime homes remain. No installer/output archives were created or replaced. Generated aggregate totals: {"dist": 262799864, ".cache": 25890634}. Retained file at or above 100 MB: `node_modules/electron/dist/Electron.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework` (191741200 bytes), the active Electron integration-test dependency. Current release/local-test deliverables and historical release-review evidence retain the purposes recorded in the previous entries; release-review provenance review and public-builder cleanup enforcement remain open. The bounded compiler cache is retained by policy.

### Diagnose duplicate Dock icons for pinned connection launchers

Status: current behavior explained; no implementation or installed-state change. Owner asked whether pinned Rasta launchers can own the running host's Dock tile. Read-only inspection found Dock pins for `/Applications/ChatGPT (with Rasta).app` and `/Applications/T3 Code (Beta) (with Rasta).app`. Both are version 1.0.2 agent launchers (`LSUIElement=true`) with independent `dev.rasta.*.launcher` identities. Their original hosts retain `com.openai.codex` and `com.t3tools.t3code` identities. `bin/t3-launcher.js` starts the verified host executable and attaches reading controls; native launcher code waits for that process. The host owns its windows and running Dock tile. Apple's Launch Services key reference confirms agent apps do not show their own running Dock tile. No supported tile-merging setting is implemented in this architecture. A single pinned/running Rasta tile requires a separately designed and verified launch integration; changing identities or hiding the host was not attempted. No bundle/ASAR compatibility diagnosis, launch, signing change, packaging or Dock mutation was performed.

Verification: installed Info.plist metadata and Dock pin targets read directly; launcher source reviewed. This is diagnostic evidence, not native acceptance of a fix. Housekeeping inventory found only the active Electron test framework at or above 100 MB (191,741,200 bytes). Generated totals: `dist` 262,799,864 logical bytes and `.cache` 26,287,831 bytes. Current release/local-test outputs and historical release-review evidence retain the purposes recorded above; prior release-review provenance/retention enforcement work remains open. No temporary output or download created; reclaimed 0 bytes.

# Local Rasta test installer

## 6 December 2026

### Publish accepted Rasta 1.0.2 and verify public downloads

Status: publication complete. The owner explicitly confirmed native acceptance of the linked exact 1.0.2 DMG and seven hosts after publication/version approval. The external acceptance record binds source `7e6a66929860d00a0ce9a29f96203e83efa5a15b`, manager DMG/updater and every compact connection SHA-256. No automated test was substituted for that attestation. The accepted bytes were promoted without rebuilding.

Public release: https://github.com/amirmahdinezhad/rasta/releases/tag/v1.0.2. Published at 08:39:48 UTC on 6 December 2026 (12:09:48 Tehran). Public main and tag `v1.0.2` point to `7e6a66929860d00a0ce9a29f96203e83efa5a15b`. Current Latest is 1.0.2. The old conflicting local-only tag object was preserved at `refs/codex/legacy-tags/v1.0.2` before aligning the local tag with the exact public commit; no old public tag was rewritten.

Verification: the authorized publisher reran both dependency audits and Gitleaks source/history scans without findings. The complete candidate release gate had already passed. GitHub CI run 47543810971 attempt 2 passed on Apple Silicon and Intel for the exact accepted commit. Its first Intel attempt failed a reading-preference propagation assertion; the unchanged-source rerun passed, so no product fix is claimed. The original upload stopped on a DNS lookup failure with 21 of 27 correct-size draft assets. A scoped temporary transport wrapper resumed only missing approved assets while preserving the original publisher's acceptance, clean-source, security, signed-package and full draft-hash checks. All 27 actual authenticated draft downloads matched before public promotion. Repeated local network timeouts were handled using bounded HTTPS ranges, persisted actual received bytes and final complete SHA-256; no local source bytes were substituted for downloads. The temporary transport did not modify the release source, feed or accepted packages.

All 27 anonymous public downloads were independently fetched on a GitHub-hosted runner and matched the accepted SHA-256/size inventory (run 47629062536). All nine Latest endpoints, including the permanent Apple Silicon DMG and eight signed feeds, were independently downloaded anonymously and matched (run 47629265124). The temporary read-only verification branch was removed after proofs were saved; main and the release source remain unchanged. The earlier helper draft-verification run failed in its gh access/download command and is not reported as successful. The slow redundant local public downloader was cancelled after the complete remote proof passed; the original local publisher's return status is not claimed successful. Remaining Latest transition used the publisher's same gh command after validated proof. Both proof JSON files include actual artifact hashes and run/source identities.

Post-publication Library: all eight targets (manager plus Codex, T3 Code, Antigravity, Claude, OpenCode, ZCode and Grok Bot) passed first check and Refresh against actual public signed 1.0.2 feeds through `checkConnection`, without local-test or bundled fallback. After the local Node fetch timed out, native HTTPS transport supplied the actual live feed bodies to the unchanged verifier. Signed archive and compact-package hashes match the accepted candidate. Host discovery was read-only. Native post-publication installation/Launch observations remain distinct; no host was closed/replaced or reinstalled by this publication task. Evidence: `docs/verification/release-1.0.2/public-library.json`, `public-download-proof.json`, `latest-download-proof.json`, `ci-final.json` and `status.json`.

Housekeeping: removed 3,792,251,101 identified logical bytes of publisher download/extraction staging, verified provider upload copies, old public 1.0.1 local archives and temporary transport caches. These are logical counts; hardlinks/APFS sharing can make physical reclaimed bytes smaller. Removed remaining temporary logs/helpers after recording concise evidence. Current 1.0.2 manager DMG (52,350,696 bytes) and updater ZIP (48,178,643 bytes), hardlinked permanent DMG alias, signed feeds and concise reports remain. Provider packages remain verified on GitHub and can be downloaded by Library; no separate local upload duplicates are needed. The only retained file at or above 100 MB is the required 191,741,200-byte Electron integration-test framework. The bounded compiler cache remains about 22 MB. Historical `dist/release-review` source/rollback evidence remains about 101 MB and still needs provenance/supersession review; automatic final manager-UI output cleanup in the public builder remains open from preparation. Version/security metadata and old source/history/signing/app data were preserved.

## 5 December 2026

### Prepare the owner-approved 1.0.2 public release

Status: exact signed Apple Silicon candidate ready for native owner acceptance; GitHub publication and tag pending that acceptance. The owner explicitly requested publication of all changes and selected 1.0.2. The latest repository instructions require acceptance of the exact newly packaged candidate before publication. Earlier general acceptance of the 1.0.0 test installer and approval of the update-notice preview remain separate evidence. No new native observations were inferred.

Candidate source: `7e6a66929860d00a0ce9a29f96203e83efa5a15b` on `codex/release-1.0.2`, based on public main `d719e28d883f3c1c403454be589a32e4366f5d65`. The isolated clean checkout keeps public history and old release notes; current product/source/test changes were selected from this workspace, with local task/QA records and portable skill assets excluded from public source. Root and lockfile versions, manager default and English release notes are synchronized at 1.0.2. The root working tree remains available as the owner's ongoing source. Local obsolete tags were not changed; remote v1.0.2 does not exist.

Delivery: `dist/release/1.0.2/Rasta-1.0.2-darwin-arm64.dmg` (52,350,696 bytes), updater `Rasta-Manager-1.0.2-darwin-arm64.zip` (48,178,643 bytes). DMG SHA-256 `d53918e1c573c0171bd9a99cca3670c43398f3de8574b9f2e06a7f0d00f468a8`; updater SHA-256 `08ddb5135c2da953df24ce78f6c4af034e883f7b4ce8adb96ab331ec96543120`. All seven full/compact connection packages and signed feeds are retained for the authorized publisher. The permanent DMG alias is a hardlink to the exact versioned image. Compared with current public 1.0.1, the DMG is 9,737 bytes smaller and updater ZIP is 3,208 bytes larger.

Verification: clean locked installs; full release gate passed on the exact final commit with 175 regular tests, 71 security tests, 2 language tests, TypeScript, compiled Chromium/WebKit UI and required Electron/native integration fixtures. Gitleaks 8.30.1 reported no current-source/history findings; both complete dependency audits reported zero vulnerabilities. The initial low minimatch advisory GHSA-3924-r96c-gp9w was fixed at 11.0.10 before the final gate. Updated stale 16 px isolation-test expectations to approved 14 px. The packaging fixture initially failed on the exact synthetic host publisher requirement; corrected only the disposable worker's publisher model, retained real strict signature verification and added fixture icon metadata. Codex and T3 package install/restore tests then passed. Production verification remains unchanged. Exact tool versions, lockfiles, commands and phase durations are in the candidate `security-checks.json` (120.03 s gate time; full wall time includes official runtime download and packaging).

Official Node 24.22.3 was downloaded and checked against its official SHA-256. Verified arm64 executables, signatures, DMG layout/contents, updater/image equality, full/compact archives, shared-runtime digests and matching signed feeds. Exact archive inspection confirms 1.0.2, the source build identity, 14 px defaults, Library-only feed policy and intended launcher configuration across seven connections. First check, Refresh, stale cache rejection, obsolete standalone Setup rejection and a newer compatible signed synthetic Library offer passed for every installed host using the exact bundled envelopes with injected network responses. Original app bundle/ASAR versions and receipt hashes were inspected read-only. No host was closed/replaced and no Library install or Launch was invoked on the owner's apps. Evidence: `docs/verification/release-1.0.2`.

Owner next step: manually replace Rasta.app from this exact DMG. Keep previous connections until choosing Launch. For Codex, T3 Code, Antigravity, Claude, OpenCode, ZCode and Grok Bot, confirm Library offers 1.0.2, download/preparation succeeds, choose Launch, confirm completed installation, installed 1.0.2 and working host. Record manager discovery, selective download, offline repair, target-only update, removal and normal use separately; check changed in-host update notices separately. `dist/release/1.0.2/TESTING.md` gives the steps. The external pending acceptance record contains exact hashes and false observations; the publisher correctly rejects it. GitHub authorization persists; only native observations remain. No public source, tag, release or feed was written. Promote the accepted bytes without rebuilding, verify draft downloads before publication, then independently verify public downloads/feeds and Library.

Housekeeping: removed 833,536,245 identified disposable/superseded file bytes, including independent fixture app copies, clean-build dependency copies, intermediate source-test output, old 1.0.0 delivery archives and verbose preparation logs. The public builder removes extracted apps, test homes, downloaded runtimes and staging on success; its failure handler now removes generated build/archive copies while preserving concise reports and prior deliveries. A repeat invocation rejected the existing candidate before writing, preserving every artifact hash and creating no duplicates; this is a guard check, not a second successful rebuild. The clean source reuses canonical locked dependencies through ignored local links. Current 1.0.2 release assets total about 406 MB excluding duplicate hardlink storage and are required for acceptance/publication. The only retained file at or above 100 MB is the active 191,741,200-byte Electron integration-test framework. The bounded compiler cache remains required. Current public 1.0.1 output in the older release worktree remains required until accepted 1.0.2 publication replaces it. Older `dist/release-review` provenance/rollback evidence remains pending review; automatic final `dist/manager-ui` cleanup in the public builder remains open and was done manually here. Exact retained purposes, paths and removal conditions are recorded in `cleanup.json`.

### Preview Orbilap-style Rasta update notices

Status: source and simulated UI verified; owner preview feedback pending. The owner accepted the previous local DMG in general, then requested Orbilap-style update discovery and green in-host dots. The owner subsequently selected preview only and deferred publication. No version, installer, tag or GitHub content changed. General acceptance of the earlier DMG does not establish native acceptance of these new source changes, or separate per-host checklist observations.

Read Orbilap's current update notice storage, SettingsModal background checks/acknowledgement, HomeChrome marker and design record. Adapted its silent launch/daily checks and version-specific acknowledgement to Rasta's existing single settings dialog. Settings now carries a static appearance-adaptive green dot for an unseen offered version and an accessible Update available label/tooltip. Its update card retains the version and Download action after acknowledgement. IntersectionObserver plus a committed frame ensures that a card outside the scroll viewport is not acknowledged merely by opening settings. A later version gets a new notice; failed background checks keep the existing offer silently. Download confirmation and explicit restart remain separate. Existing signed core-check/download/install services are reused. The shared injected shortcut's update dot is green in all supported hosts; activity and other controls retain their existing colors. No new dependency or interface primitive was adopted.

Verification: TypeScript passed; language guard passed (2 tests); release-plan coverage tests passed (2 tests). Both Chromium and WebKit minified production checks passed twice, covering launch/daily discovery, silent offline retention, acknowledgement persistence, a newer version's dot, both themes, narrow layout, cancellation and separate download/restart. The complete React UI suite passed twice. Corrected its stale 16 px default assertion to the approved 14 px and its old Claude action label to Update Claude connection; product behavior was preserved. The update-shortcut suite passed normal/reduced motion and light/dark green checks. Visual inspection covered the main dot, light/dark settings and host shortcut. Production JS increased by 2,179 bytes, from 667,003 to 669,182 bytes against the previous same-version candidate. No native installation/host acceptance or release/security gate is claimed for a preview-only change. Exact checks and source hashes: `docs/verification/update-notice/report.json`.

Owner preview: `http://127.0.0.1:5173/?preview=update-notice`. Open Settings to see the simulated offered version; seeing its card clears the dot and retains the download action. `http://127.0.0.1:5173/panel-preview?host=codex` provides simulated host controls; Toggle update availability shows the green dot. These controls do not touch installed apps. The localhost preview remains running for feedback.

Reusable skill change, separate from product behavior: updated crafted-shadcn-ui with conditional unseen-release notice guidance, then validated portable references and ZIP extraction/byte matching through `tools/export-ui-skill.py`. Portable export is 1.0.88. The optional quick validator could not import PyYAML; the project's independent exporter validation passed. Colors, app names and feed rules remain project-specific.

Housekeeping: removed 2,706,195 measured bytes of disposable screenshots/logs and the final compiled UI; production test runs also remove their compilation output automatically. The React suite now owns a unique temporary screenshot folder and removes it in finally. Two consecutive runs of each changed suite left no such folders. The only file at or above 100 MB is the required 191,741,200-byte Electron integration-test framework. Retained existing local-test deliverables, distinct release output and bounded build cache serve their recorded delivery/reuse purpose. Prior `dist/release-review` source/rollback evidence remains pending supersession review, and older screenshots outside this task retain their existing review provenance. Exact paths, sizes and unresolved retention are in `docs/verification/update-notice/cleanup.json`.

### Deliver updated same-version local test output

Status: verified local installer delivered; owner native acceptance pending. The owner requested a fresh test output containing the recorded changes. Built Apple Silicon 1.0.0 with 14 px defaults for all seven connections, preserved saved preferences and existing launcher/Claude selections, and included the Antigravity publisher-verification recovery message. No host app, connection, account data, version or public feed was modified by this task.

Delivery: `dist/local-test/Rasta-Local-Test-1.0.0-darwin-arm64.dmg` (50,847,761 bytes) and matching updater ZIP (46,868,332 bytes). DMG SHA-256: `b1d9bcbbf829d1ef18256e769df5e43f2c1de32f49549f7fdabf39b5b71aacce`. Base commit `55c7bbef002de6daf7fa474296e7eb934d2d01f8` with working-source digest `1f6a7842c42cfcf7af9bb428400d2063584937e06dd806c77f6244f2819ec6d0`; source input hashes are in `docs/verification/current-local-test/source.json`. Compared with the superseded candidate, DMG size changed by -1,509,502 bytes.

Verification: both local packaging runs passed (56.73 s and 53.47 s). Source matching, TypeScript/Swift compilation, arm64 integrity, package signatures/digests, manager self-test and matching DMG/ZIP verification passed. Exact nested archives confirm 14 px defaults and the common build identity for all seven connections. Language guard passed (2 tests); connection-error, reading-preference, payload and GUI-update suites passed (49 tests). Artifact-level signed first check, Refresh, stale cache rejection, obsolete standalone Setup rejection and a newer compatible signed Library offer passed for all seven installed hosts. These use exact bundled envelopes through injected network responses; no live feed was changed. Full release/security scans, broad regression/integration, other architectures and native installation rehearsals were deferred under the approved same-version local-test policy. Native owner acceptance and the previously recorded unrelated manager inline-job fixture's 16 px expectation remain pending.

Owner check: manually replace Rasta.app from this exact DMG; prepare each connection from Library, choose Launch and confirm download/install completion, installed 1.0.0, working host and the intended launcher behavior. Confirm 14 px for a fresh connection and preservation of an existing custom size. Antigravity still requires an official publisher-signed host if the previously diagnosed ad hoc bundle remains installed. No GitHub publication was authorized or performed.

Housekeeping: transactionally replaced 100,531,558 bytes of original archives and 97,716,218 bytes of first-run archives after successful verification. Removed the disposable source/build folder (338,505,778 logical bytes, cloned dependency storage may be shared on APFS). Both successful runs left no generated app bundles, test homes, verification extractions or intermediate archives. Only the current DMG/ZIP and concise evidence remain for this task. The only file at or above 100 MB is the required Electron development framework (191,741,200 bytes). Prior `dist/release-review` source/rollback evidence remains approximately 113 MiB with supersession review unresolved; its cleanup is not claimed complete. The distinct `dist/release` output and bounded build cache remain required. See `docs/verification/current-local-test/cleanup.json` and `dist/local-test/feed-checks.json`.

### Diagnose Antigravity publisher verification in the owner's screenshot

Status: cause verified; official host replacement and native retry remain owner actions. The 19:05 screenshot corresponds to local-test job `aa816b8c-ded3-4033-80f2-a7c41387cfb3`. Installation fails on the Google publisher requirement. Bundle and ASAR agree on Antigravity 2.36.0, package identity `antigravity`, main `dist/main.js`. However, codesign reports `Signature=adhoc` and no TeamIdentifier; the requirement for `com.google.antigravity` / Google team `EQHXZ8M8AV` fails. Ordinary deep/strict verification alone passes, which does not establish a Google publisher signature. `app.asar.agybak` and `app-update.yml.agybak` remain in the installed bundle, consistent with the separate Cleaner-removal handoff's unresolved host changes. No installed app, signature, backup or account data was changed in this chat.

The owner must manually replace Antigravity from its official source, then retry Prepare Rasta and choose Launch. No local original installer was found in Downloads and no host bundle was downloaded or staged here. The existing Rasta candidate can be retried after restoring the publisher-signed host. A fresh Rasta package alone cannot restore the host's publisher identity. The official download and previous-release pages were checked at `https://antigravity.google/download/` and `https://antigravity.google/releases/`.

Source-only improvement: `connectionFailure` now classifies the exact legacy publisher-codesign verify command as `app-verification-failed`, including saved generic installation failures. The existing Library message then explains reinstalling the official host. The recognizer requires the verify command, designated requirement, Apple generic anchor and publisher team constraint; package verification/signing errors retain their own reason and disk-space classification retains priority. It changes messaging only and relaxes no verification. Replaying the actual saved failure through the source manager returns Antigravity could not be verified and the official-source reinstall instruction. This source fix is not in the delivered installer; no new output or version change was made.

Verification: regression was red before the fix and green afterward. Four connection-error/release-plan tests, three relevant manager-status tests and both language checks pass. The broader manager run passed 23/24; its inline-job test expects font size 16 while the owner's newly changed defaults produce 14. This unrelated test mismatch remains open. The first language run identified the existing changed T3 RTL sample; refreshed only that fixture line's exact SHA-256 exception after confirming its Persian text is test content. No explanatory-language exemption was added.

Housekeeping: no build, extraction, download or retained temporary artifact was created. No project-owned file outside dependencies/Git exceeds 100 MB. Required retained outputs are `dist/local-test` (96 MiB, candidate), `dist/release` (50 MiB, distinct release output) and `dist/release-review` (113 MiB, prior evidence/source retention still unresolved). The authorized build cache is 19 MiB. The active Electron development dependency remains required. Installed Cleaner backups are outside project outputs and remain required for unresolved host restoration. Reclaimed space: 0 bytes.

### Default reading size of 14 px for every connection

Status: source change complete for the next output. The owner requested 14 px as the default in all seven apps. Updated the shared `bin/assets/reading-defaults.json` used by Library, the shared panel, preview fixtures and injected host reading payload. Existing saved sizes remain authoritative; updates and repairs preserve them. Updated the product decision and existing default/no-op/first-install assertions, with the first-install fixture retaining an explicit 16 px customization to verify preservation.

Verification: `node --test test/reading-preferences.test.js test/payload.test.js test/gui-updates.test.js` passed all 47 tests, including all-target Library defaults, first-paint/stale-value fallback, saved reading settings and Launch-gated installation. `npm run test:language` passed both tests. `npm --prefix ui/manager run typecheck` passed. Browser/native acceptance and packaging were not run for this source-only preference change. Existing installers retain their previous bytes; no version or publication changed. On the next candidate, check a fresh connection for 14 px and an existing customized connection for its saved size.

Housekeeping: removed the six reproducible files in `dist/design-preview` (1,999,544 bytes); no preview/build process was active. No new temporary output remains. The only file at or above 100 MiB is `node_modules/electron/dist/Electron.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework` (191,741,200 bytes), retained as the active development test dependency. Generated contents before cleanup totaled 242,703,526 bytes under `dist` and 19,179,885 bytes under `.cache`; the bounded build cache remains in use. Existing `dist/local-test` and `dist/release` deliverables retain their acceptance/provenance purpose. `dist/release-review` retains prior evidence and source snapshots; determining which are superseded remains open from the launcher task, so this change does not claim their cleanup or retention-script verification.

### Deliver the corrected launcher test installer

Status: signed local candidate delivered for owner installation and native acceptance. The owner explicitly requested a new installer after the launcher configuration fix. Source version remains 1.0.0; the existing installed public manager/connections reported 1.0.1. This local test uses its own signed bundled feeds and build identity so Library offers the corrected packages without a version change or public-feed update.

Delivery: `dist/local-test/Rasta-Local-Test-1.0.0-darwin-arm64.dmg` (52,357,263 bytes), matching updater ZIP (48,174,295 bytes). Final DMG SHA-256: `ce8b8c8ba2aa40794d2932188e4ed9c11218f202f0ee27a12b10914daec831c8`. Base source commit `55c7bbef002de6daf7fa474296e7eb934d2d01f8`; working-source digest `c030b5480f8d15e9f788ca33328a3e818833bc058d5305e5248d02ebc636ca54`. The disposable copy was checked against every build input before compilation; its exact file inventory is recorded in `docs/verification/applications-launchers/candidate-source.json`.

The fast same-version local-test path ran compilation/TypeScript checks, source matching, arm64 verification, package signatures/digests, manager self-test, matched signed DMG/ZIP verification and cleanup. Full release/security scans, broad regression/browser/native suites, other architectures and installation rehearsals were deferred under the owner's local-test policy. Two consecutive packaging runs passed (56.28 and 52.92 seconds) and left no extracted apps, test homes or full/compact intermediate archives. Final archive inspection confirmed the correct version, common build identity and launcher configuration for all seven packages; Claude retains its explicitly selected manager-owned inspector path.

Every installed host passed artifact-level first-check, Refresh, stale-cache rejection, obsolete standalone Setup rejection and a newer compatible synthetic signed Library offer. Exact bundled signed envelopes were supplied through an injected network response; no live feed was modified. The verifier initially assumed that the same version must always be offered. That assumption failed for the already patched Codex copy. Corrected the verifier to require two successful authenticated refreshes and the exact saved signed policy, while allowing correct same-version suppression. It then passed all seven hosts on the unchanged delivered bytes. The follow-up verifier digest is recorded separately in `cleanup.json`.

Read-only inspection of the exact packaged manager against the existing host apps confirmed all three requested hosts are compatible and have the new local test package available. Codex is recognized as installed 1.0.1 and offers Prepare test build. During packaging, separate manager jobs removed the T3 and Antigravity connections (completed restores at 14:53:17 and 14:53:12 UTC on 5 December); their action is now Install Rasta. This build did not invoke installation, removal or Launch. Codex's baseline config and receipt hashes remain unchanged. The prior-installed-connection native acceptance for T3/Antigravity remains unverified. On this Mac the expected names are `ChatGPT (with Rasta).app` (Codex host bundle display name), `T3 Code (Beta) (with Rasta).app` and `Antigravity (with Rasta).app`.

Owner check: replace Rasta.app manually from the DMG; prepare/install each connection in Library; choose Launch; confirm completed installation, installed 1.0.0, the adjacent original-icon launcher and a working host. Reopen each launcher from Applications. These native observations and acceptance remain pending. No publication or version change was authorized or performed.

Housekeeping: the two previous candidate archives were replaced transactionally at stable paths after verification (97,713,002 bytes of superseded files); the intermediate first-run delivery was likewise replaced. Removed this task's disposable source/build folder after final checks. Existing required public-release output and prior review evidence remain separate. Only the active Electron development dependency exceeds 100 MB; no delivered file exceeds the audit threshold. Exact removed path/bytes, retained aggregate sizes, dependency purpose and installed-state observations are in `docs/verification/applications-launchers/cleanup.json`. Only the current DMG, updater ZIP and concise verification evidence are retained for this task.

### Restore separate Applications launchers in ordinary connection packages

Status: source fixed and targeted verification passed; packaging and native owner acceptance remain pending.

The owner reported that installing Codex, T3 Code and Antigravity through Library created no separate Applications apps. Read-only inspection confirmed Rasta 1.0.1 and installed connection runtimes 1.0.1. All three GUI status receipts reported complete repair, with native patch receipts and original-app backups, but no launcher configuration. Their runtime release configurations lacked `launcherTarget`, `launcherOnly` and `t3Launcher`. The installed host bundle and ASAR versions were Codex 26.1120.50957/build 30866 at `/Applications/ChatGPT.app` (package identity `openai-codex-electron`), T3 Code (Beta) 0.1.13, and Antigravity 2.36.0.

Cause: `tools/build-gui.mjs` selected separate launchers only for local T3 tests or an explicit standalone-launcher trial. Ordinary Library packages fell through to native patching despite including launcher implementation code. Extracted the actual packaging configuration into `tools/connection-build-config.mjs`, then made the six non-Claude launcher targets the default for ordinary and local packages. Both `launcherTarget` and `launcherOnly` are written; per-target feeds, verification key and Library-only update policy are preserved. Claude's explicitly selected manager-owned behavior and debugger-trial gate remain unchanged. The existing installation transaction still requires owner Launch, checks the installed host and signed backup, and restores a recognized native patch only during commit.

Verification: the new configuration regression reproduced the original selection failure (7 failed, 1 passed), then passed after the fix. `node --test test/connection-build-config.test.js test/launcher-branding.test.js test/reader-compatibility.test.js test/release-check-plan.test.js` passed all 15 tests, including a signed synthetic launcher replacement, original icon/name, failed-placement rollback and complete release-test inventory. `node --test test/gui-updates.test.js test/connection-engine.test.js test/installer-architecture.test.js` passed all 21 tests, covering authenticated packages, offline reuse, Launch approval, startup confirmation, host preservation and rollback. `npm run test:language` passed both tests. Builder/module syntax checks passed. Skill used: local `diagnosing-bugs`, regression-first configuration seam; no external skill installed.

No installed app, connection state, backup, public feed, version or release was changed. No installer was requested or produced. Repository version remains 1.0.0, distinct from the installed 1.0.1. Packaging, full release/security verification and native Library migration of these exact installed hosts remain pending for an explicitly requested candidate/release. Owner acceptance must confirm the offered package, download, explicit Launch, displayed installed version, working host and original-icon `(with Rasta)` app beside each host.

Housekeeping: tests use disposable fixtures with finally cleanup and produced no retained package or app. No project-owned file outside dependencies/Git is at least 100 MB. The retained 182.86 MiB Electron Framework is an active locked development dependency. Existing generated folders total approximately 268 MiB, chiefly `dist/local-test` (93 MiB, pending local candidate), `dist/release` (50 MiB, distinct release output) and `dist/release-review` (113 MiB, prior review evidence/source snapshots). Their existing acceptance/supersession relationship is unresolved, so this source-only fix preserves them rather than deleting potentially required deliverables/evidence. `.cache/build` is 15 MiB of authorized reusable build products. New retained temporary artifacts: none; reclaimed space: 0 bytes.

## 30 November 2026

### Shorten shared host panel toast duration

Status: implemented and verified locally; owner preview feedback pending.
The owner requested faster dismissal in app panels. Set the shared panel's
Sonner duration to 2,000 ms, preserving hover/focus pauses and manual dismissal.
This applies to every host using the shared panel. Manager toast timing is unchanged.

Verification: `npm --prefix ui/manager run typecheck` and `npm run test:language`
passed (2 language tests). A headless Chromium check on the simulated Codex panel
observed automatic dismissal after 2,289 ms including removal animation, with the
panel still open. The localhost preview remains available at
`http://127.0.0.1:5173/panel-preview?host=codex`. No installer or native acceptance
was requested or produced; app versions remain unchanged. No new reusable skill
rule is needed for this product-specific duration preference.

Housekeeping: excluding dependencies and Git, no project-owned file is 100 MiB
or larger. Existing generated folders total 275 MiB under `dist`, including
`dist/local-test` (99 MiB, current local candidate), `dist/release` (50 MiB,
release artifact), and `dist/release-review` (113 MiB, prior release evidence and
source snapshots). These existing release/review artifacts were preserved;
their supersession and acceptance relationship needs review before deletion.
`.cache/build` remains 19 MiB as authorized compiler reuse. This task generated
no files or temporary browser artifacts; reclaimed space: 0 bytes.

## 29 November 2026


### Implement Claude in-app reading through its official debugger

Status: review for the owner's native Library acceptance of the exact candidate. The owner requested implementing the newly demonstrated route and explicitly authorized Computer Use to enable the installed Claude Developer Mode and main-process debugger. The signed vendor app was not replaced or re-signed. The separate copied-text reader is no longer the Claude launcher implementation in this local standalone trial. Gemini is unchanged.

The new adapter verifies the vendor signature, exact process/executable, exclusive loopback inspector ownership and the vendor's main-view registry. It installs the shared reading panel in a private renderer world with bounded RPC and existing service validation, then closes the main inspector. Navigation and reload retain the bridge. Removal of its runtime tears down its own controls and injected document script. A PID/start-time marker avoids reopening the inspector when the same process is already connected. A verified running official Claude can be attached without quitting it; a previous Rasta-owned reading launcher alone is asked to close before replacement. An existing modified vendor bundle still follows its verified restore/quit path.

Observed live evidence: the actual authenticated app displayed the shared panel and response direction controls. Choosing 18 px and Spacious saved successfully. Six existing responses measured 18 px / 32.4 px line height, with Vazir loaded; Persian-leading paragraphs used RTL and English-leading paragraphs retained LTR. Reload retained the panel and controls. No message was sent and no account identifiers, chat text, titles or conversation URLs were saved. The temporary source runtime remains while this open Claude process uses it; its current purpose and removal condition are in `docs/verification/claude-inspector-connection/cleanup.json`.

Startup limitation: Developer Mode persists, but the owner must enable Developer → Enable Main Process Debugger again after a full Claude restart, then open Claude (with Rasta). Automatic Developer-menu activation is not implemented. Before Library Launch of this candidate, enable that debugger in the already-running Claude. The launcher's same-process check reuses an existing connection, and bootstrap closes the debug port. Do not present this as automatic attachment from the original icon after a full quit.

Candidate: `dist/local-test/Rasta-Local-Test-1.0.0-darwin-arm64.dmg`, matching updater ZIP, version 1.0.0, source `4c5627a271fa2c123e0e6429c037739982979275` preserved at `refs/codex/local-test/claude-inspector`. DMG SHA-256 `a036476ae3344d1d4b04dc7c0cbd2e1f611f0e3b0b499dde1b29f72f52bf103d`. The current fast local-test policy was used: source matching, Swift/TypeScript compilation, package signatures/digests, arm64 architecture, manager self-test and matched read-only DMG/ZIP verification passed. Ten focused adapter/compatibility/cache tests and the language guard passed. Full scans/audits, broad regression/browser/native suites and installation rehearsals were explicitly deferred under the owner's same-version policy; this is not release approval or installer acceptance.

Both packaging runs passed, taking 59.96 s and 58.91 s. They left no generated app extractions, test homes or full/compact intermediate archives. The builder now deletes those intermediate archives automatically only after final verification succeeds; failure retains the last working delivery. Initial diagnostics correctly rejected a symlinked cache, which was materialized instead of weakening the guard. Feed verification corrected its own isolation and compact fixture size; those follow-up verifier changes do not change packaged runtime bytes. The corrected verifier's digest is recorded with the candidate evidence.

For each of eight packaged connections, artifact-level first status and Refresh checks used its exact signed bundled feed with injected network responses. All ignored a previous-build cache and obsolete higher-numbered Setup metadata, and all offered a newer compatible synthetic signed Library release. No live public feed or installed connection was modified. `dist/local-test/feed-checks.json` records per-host outcomes.

Cleanup removed 664.06 MiB of apparent generated files and observed 369.86 MiB more filesystem free space; APFS sharing and concurrent activity limit physical attribution. Older local installers and duplicate source/build copies were removed after their source/Git refs were preserved in canonical Git. Current public-release bytes remain as a distinct configuration. The only repository file above 100 MiB is the active locked Electron development dependency (191,741,200 bytes), excluded from shipped packages. The small verified build cache is retained. Exact paths and retention reasons are in the cleanup record.

Owner check: replace Rasta.app manually from the new DMG; prepare Claude through Library; enable its main debugger; choose Launch; confirm installed 1.0.0 and the panel/font/size/spacing/direction in a real conversation. Verify a subsequent full restart and the documented manual debugger step, then test removal. Publication and version changes remain unauthorized.



### Recheck native Claude and Gemini styling without vendor re-signing

Status: open for implementation and authenticated-chat verification. The owner rejected the floating-reader result because it did not change the apps' conversation text. The separate-reader candidate remains diagnostic evidence, not acceptance of native Claude or Gemini styling.

Claude 6.28899.6 has a usable official Developer menu path that the earlier remote-debugging analysis missed. An isolated signed copy with an empty profile enabled its main-process debugger through that menu. The probe verified the listener owner, reached the main Electron API, applied Vazir/RTL and live 18-to-22 px sizing in a synthetic element inside the vendor login view, attached the renderer debugger and closed the main inspector. No loopback inspector remained; typography and renderer attachment persisted. Vendor signatures passed. Authenticated chat, shared controls, per-host RPC, reload/navigation and startup automation remain unverified. No production adapter or installer was changed. The owner's original Claude settings and app were left intact.

Gemini 1.150.3.1601 has actual native Bigger/Normal/Smaller text controls; Bigger followed by Smaller was tested. This creates a partial text-size integration opportunity. It does not expose arbitrary font/RTL/line-spacing controls. Hardened runtime and absent injection/debug entitlements still block the existing external-library approach without re-signing. Web views in Code, Canvas and artifacts do not establish that the native transcript can be styled through WebKit. Full native support remains unresolved.

Evidence and official references: `docs/verification/claude-gemini-native-paths-2026-11-29/README.md` and `claude-render-proof.json`. The successful Claude rendering test was a synthetic signed-out view, not the owner's conversation. The temporary copy used a mock keychain only for an empty disposable profile; production must keep normal keychain protection. No messages, credentials or account files were copied.

Housekeeping removed the temporary signed app/profile, four superseded manager archives and sixteen duplicate full/compact intermediates. The named-path report records 1,217.14 MiB apparent bytes removed and an observed 1,187.03 MiB free-space increase (APFS sharing and concurrent activity limit physical attribution). Sources, Git history, dependencies, installed apps and the current local/public deliverables remain. No nondependency repository file at or above 100 MiB remains. Automatic removal of separate full/compact intermediate archives after final manager verification remains open in the local builder; app extraction and test-home cleanup are already implemented. No new build was made.


### Preserve original branding in connection launchers

Status: Review for native acceptance after a future installer is requested.
The owner selected original host names and logos with only `(with Rasta)`
appended to each launcher name. Launchers now read the host bundle display
name, preserving qualifiers such as `T3 Code (Beta)`, and copy the original
ICNS bytes from the verified publisher bundle. Rasta manager branding remains
in scope of its existing identity. Internal Setup packages retain their
Library identities.

Updates recognize both the previous `Name with Rasta.app` and the new
`Name (with Rasta).app`. Replacement moves the verified previous launcher
into staging and restores its original path if installation fails. Removal
continues to verify the launcher identity and connection receipt. Ambiguous
duplicates and unsafe icon paths are rejected.

Acceptance: after a Library update and explicit Launch, Applications shows
the original host name plus `(with Rasta)` and its original icon. The old
launcher is replaced, the official host remains intact, and removal works.

Verification: the branding fixture covers all eight catalog names and original
icon paths, including Beta names and extensionless icon metadata. Disposable
signed launcher fixtures verify discovery and removal under both naming
formats. Unsafe names and redirected icons are rejected. Read-only inspection
confirmed original names and ICNS files for seven installed hosts; Codex was
covered by the fixture. All 36 existing updater, removal and manager tests
passed, followed by all three branding tests after correcting a disposable
fixture path assertion. Language, syntax and diff whitespace checks passed. No installer was
built, installed or published for this change; existing installed launchers
have not been renamed. Native Finder/Dock appearance and update acceptance
remain for the owner on the next requested candidate.

Follow-up verification: added a disposable signed T3 launcher migration test.
It prepares the new launcher, verifies the original icon digest and display
name in its signed bundle, replaces the old unparenthesized launcher, and
confirms removal leaves host metadata, ASAR, executable and icon unchanged.
An injected placement failure verifies restoration of the old launcher at
its original path. Publisher certificate verification is modeled in this
synthetic fixture; launcher code signing and strict verification run locally.
All four branding tests passed. This is automated installation-path evidence,
not native owner acceptance or a distributed installer.

### Test a separate Swift reading panel with both signed hosts

Built an internal AppKit prototype with a floating control, selectable read-only
text, Vazir, text size, paragraph direction and spacing. The self-test verified
the control opening the floating panel and 22-point Vazir with RTL and 1.8 line
height multiple. Computer Use copied synthetic Persian drafts from the real
Gemini and Claude composers using Command-C. Clicking Read copied text displayed
each sample in the separate reader. The visible size changed from 18 to 22 and
the RTL option applied. Undo restored both originally empty composers.
No message was submitted.

The helper was not Accessibility-trusted. Read selection correctly reported
that state and offered the clipboard path. Automatic transcript extraction,
streaming updates, host-window anchoring and active-app following remain
unverified. The spacing control's UI change was unconfirmed, while its backing
paragraph style passed the self-test. The internal reader uses native controls
and is not the production shared Rasta panel. Its copied text stays in memory;
verification logs contain only lengths, source IDs and formatting.

Claude 6.28899.6 retained Anthropic team Q6L2SF6YDW and Gemini 1.150.1.1579
retained Google team EQHXZ8M8AV. Both passed strict deep signature verification
after testing. The test executables and internal fixture app were removed,
with the source, synthetic preview and metadata retained under
dist/release-review/floating-reader-20261129/. No installer was produced.

### Review an external Swift integration for Claude and Gemini

Rechecked the installed Claude 6.28899.6 and Gemini 1.150.1.1579 bundles.
Both retain strict signatures and hardened runtime. Their signed main
executables do not allow DYLD environment injection, disable library
validation, or grant get-task-allow. Swift helpers do not change those host
permissions. Claude's vendor-authenticated debug path remains unavailable.
The earlier Gemini Accessibility inspection found no writable transcript font
or direction. No live conversation Accessibility inspection was repeated.

A separately owned floating control and reading window is feasible through
normal macOS UI and supported Accessibility data. Reading availability
depends on what each host exposes. Applying typography there does not establish
host transcript or composer styling. No external panel implementation or new
installer was requested or produced for this review. The recorded metadata and
Apple documentation references are in
dist/release-review/three-host-candidate-20261129/output/swift-feasibility.json.

### Add the Antigravity launcher and diagnose the two remaining hosts

The prior launcher-only candidate deliberately disabled Antigravity, Claude
and Gemini. The owner reported these three connections as not working.
Antigravity 2.36.0 now has a launcher adapter. It checks that the loopback Hub
listener is the bundled language_server executable and a direct child of the
launched app, verifies the native preload APIs, pins the Hub origin and checks
backend ownership again for privileged Reading requests. It preserves the
Google-signed application and its existing integrity settings.

An isolated copy of the official app exposed the expected backend and APIs.
The packaged native Antigravity with Rasta launcher then opened through Launch
Services, loaded the shared Reading bridge and wrote its readiness receipt.
The copied vendor app still passed strict Google publisher verification.
Actual chat, font rendering and project-import permissions remain pending
owner acceptance through Library and the new Applications launcher.

Claude 6.28899.6 rejects the debug pipe unless CLAUDE_CDP_AUTH verifies with
the vendor's Ed25519 key, matches the user-data path and is timely. No approved
token is available. Gemini 1.150.1.1579 is native and the existing dylib adapter
requires local re-signing. Both remain unavailable in launcher-only mode.

The complete release gate passed on clean source snapshot
35b0f4f87c93236ab547392472fa76a21a06e8cb. The new local 1.0.0 Apple Silicon
candidate includes the existing five launchers plus Antigravity. The signed
Library feeds verified all eight packages. Antigravity initial check and Refresh
ignored a stale higher cached offer. DMG and extracted updater signatures and
arm64 executables were verified. The installed three app hashes matched the
pre-test values. All local application and DMG signatures are ad hoc.
The DMG packaging retry added retries only for temporary cleanup in its
disposable tool copy. The checked application source was preserved.

Delivery and exact verification records are in
dist/release-review/three-host-candidate-20261129/output/.
Open Antigravity in Library, prepare the test build and choose Launch, then
test Antigravity with Rasta.app from Applications. Publication is unauthorized
and native owner acceptance is pending.

## 28 November 2026

### Deliver the four standalone launcher candidates

Prepared the Apple Silicon 1.0.0 local Library candidate from clean source
snapshot `631ac2975d668b875cbe3b9a34cf6b16237f4d17`. The complete release gate
passed, including 210 general tests, 73 security tests, UI, launcher and host
fixtures. Tailwind class discovery now explicitly scans the interface source
to produce identical panel CSS from both the checkout and a disposable build.

The signed local feeds and bundled packages verified for all eight catalog
entries. Launcher-only mode enables T3, Codex, OpenCode, ZCode and Grok Bot.
The other three connections remain unavailable in that mode. Prepared and
verified all four requested launchers from the final packaged runtimes against
publisher-verified copies. Each launcher executable is arm64. Initial Library
check and Refresh returned 1.0.0 for the four targets despite a stale higher
cached result. The DMG was verified and mounted read-only, its manager signature
passed and the updater ZIP was extracted and verified. Local signatures are
ad hoc. Installed host code directory hashes matched their pre-build values.

The exact DMG, updater ZIP, SHA-256 sums and verification records are in
`dist/release-review/launcher-candidate-20261128/output/`.
Owner acceptance remains pending. Install Rasta.app from the DMG, select each
connection in Library, prepare the test build and choose Launch. Confirm that
the Library card reports the installed version, then open its with-Rasta icon
from Applications and test the shared panel in a chat. Test Finder/Dock reopen,
font selection, live size, direction and permission prompts separately.

### Extend the Grok-style standalone launcher

The opt-in Library candidate uses separate launchers for T3, Codex, OpenCode,
ZCode and Grok Bot. Each starts its verified vendor executable using an inherited
Electron DevTools pipe. The Swift entry point validates its target-specific
runtime. The manager stages, updates and removes the selected launcher.
The renderer attaches only to the selected host's eligible top-level documents.
Launch the candidate builder with `ARTL_STANDALONE_LAUNCHERS=1` to select this
mode. A launcher-only candidate reports unsupported connections as unavailable.

The signed OpenCode 2.3.2 copy opened the shared Rasta dialog in a seeded
conversation from a native launcher. Codex and ZCode acknowledged the bridge
in their real renderers. The fresh Codex profile reached sign-in. Grok Bot
answered the pipe but showed no eligible conversation. Claude declined this
launch mode, Gemini is native, and an equivalent to the Antigravity Hub's
trusted window registry has not been established through the external pipe.
Five Electron fixtures passed panel, direction, reload and isolation checks.
No installer or user-profile installation was produced. Verification dates,
publisher checks and outstanding owner checks are in the
[launcher trial record](dist/release-review/catalog-launchers-20261128/verification.json).

### Check the shared Reading panel in publisher-signed application clones

All eight tested clones passed deep strict signature verification against their
publisher team and matched the code directory hash of the verified source.
The installed Codex, Claude and ZCode are locally signed, so their tests used
preserved publisher copies. No owner profile or installed bundle was changed.

OpenCode 2.3.2 loaded a user GUI plugin that mounts Rasta's shared panel. A
click opened the panel, selecting 18 px updated its saved 14 px preference and
the actual user message, assistant paragraph and composer measured 18 px with
no navigation. Escape dismissed the panel. A separate plain Launch Services
launch, without executable arguments, confirmed the panel mounted and the
publisher hash matched. A stale test copy had self-updated and was excluded.
A first plain-launch attempt contended for another test instance's service port.
The repeat used an uncontested service. Only Reading size was exercised from
the panel itself. This was a test plugin in a disposable profile.

T3 0.1.13 passed the isolated live Reading suite using the cloned executable and
its bundled client. The environment theme has no in-app panel action. For the
other six hosts, see the per-host trials below. A documented ZCode plugin side
pane does not establish support for styling its main chat. No release or owner
installation was prepared. [Signed clone checks](dist/release-review/catalog-native-reading-20261128/signed-clone-panel.json).

### Verify the legacy Antigravity window code and its signing coverage

Compared the initial desktop patch implementations from mmnaderi (8982a43)
and arian13es (a10dfc4) with official Apple Silicon Antigravity releases
2.0.11 and 2.29.1 from Google's archive and the installed 2.36.0.
Each bundle contains `dist/utils.js` in `Contents/Resources/app.asar`.
The two older releases each contain one `void win.loadURL(url);` literal.
The installed release contains none. Each ASAR's measured SHA-256 matches
the Google-signed resource manifest. On both historical copies, changing
one byte in the target made strict publisher verification fail. Restoring
that byte restored verification. No historical app was launched.

Foshati's IDE status-bar revision 086ed6d creates a status item through the
extension API and saves its mode to user settings. This does not establish
that it can style the standalone chat. Its subsequent IDE workbench lookup
(a434cc6) and its standalone archive rewrite (0659c6b) are distinct.
The latter's changelog reports a live button on 2.29.1. The archive in
that exact version is sealed. The mmnaderi browser extension instead targets
Remote Control in the browser. None of the three desktop patch paths supplies
a signature-preserving button in the installed standalone app.
See [historical signature checks](dist/release-review/antigravity-rtl-comparison-20261128/historical-seals.json).

### Review original-icon Reading support across the installed catalog

T3 has owner acceptance for the live Reading trial. OpenCode Desktop 2.3.2
has a second viable official extension point. The installed ASAR's GUI source
maps contain the Style registry, its document-level style renderer in
app/src/runtime/plugin/render.tsx and built-in file and terminal plugins using
that registry. The [OpenCode GUI guide](https://opencode.ai/docs/build/plugins/gui)
documents loading a user plugin from the global configuration. This review
first confirmed host support by inspection. A subsequent native trial opened
a vendor-signed OpenCode copy through Launch Services using a disposable profile
and a local GUI plugin. The installed Rasta service changed the Reading settings
for that profile while an imported sample conversation stayed open. The user
message, assistant paragraph and composer all rendered the imported IRANSans Bold
face. Size, spacing, forced direction, automatic bidi, disabling Reading and
switching back to Vazir took effect with zero main-frame navigations. Block code
remained left-to-right. The signed copy and installed app had identical code
directory hashes after the test. The plugin was installed only in the test profile.

Codex 26.1117.41037 exposes UI font family and size. Claude 6.28899.6 has
chat font presets, Antigravity 2.36.0 has interface sizes, and ZCode 3.19.1
has interface size and font smoothing. No equivalent published styling API
for the main conversation was identified for those four apps, Grok Bot 1.2.3
or native Gemini 1.150.1.1579. The Grok Bot launcher trial uses a separate
entry point. All eight installed bundles passed strict verification during
this review. Codex (installed as ChatGPT.app), Claude and ZCode currently
carry ad hoc signatures. The other five carry Developer ID signatures.

The signed trials for Codex and the Antigravity Hub showed no style marker from
the tested user theme and stylesheet locations. Claude launched normally but
declined instrumented startup. Grok Bot and ZCode launched without exposing a
measurable conversation in the test profiles. The native Gemini trial verified
launch and signature only. Codex, Claude and ZCode trials used vendor-signed
backups of their installed versions. The isolated T3 Reading regression passed
again. The project-import permission flow was outside these measurements.
See [the per-host verification record](dist/release-review/catalog-native-reading-20261128/verification.json).

### Sync Library Reading changes into the running official T3 client

The local Mac runs the opt-in user LaunchAgent `dev.rasta.t3-reading-sync`.
It executes a copy of `tools/t3-reading-sync.mjs` with the installed Rasta
runtime, watches the T3 connection's preference directory, and atomically
updates the managed CSS in the existing `rasta-rtl` environment theme.
The local helper and the previous theme are in
`~/Library/Application Support/Rasta T3 Reading Sync`. This trial has not
been packaged into the manager. The original T3 and Rasta bundles passed
strict signature verification. Select the published Rasta RTL theme in T3.

The installed Library service processed changes against a disposable home.
The open local T3 0.1.13 client applied font selection, font size, line
spacing, automatic direction, forced RTL and RTL on/off without navigation.
The composer and rendered user and assistant samples used the imported
IRANSans Bold face. An update to a different connection left the T3 theme
unchanged. Sizes beyond T3's 100,000-character CSS limit use the imported
face's local PostScript name and require that face to be installed on macOS.
The owner confirmed that @ already works. No keyboard changes were requested.
Evidence: `dist/release-review/t3-native-theme-20261128/live-reading.json`.

To undo this local trial, unload its plist with
`launchctl bootout gui/$(id -u) "$HOME/Library/LaunchAgents/dev.rasta.t3-reading-sync.plist"`,
remove that plist, and restore the saved `theme-before-sync.json` to
`~/.t3/userdata/themes/rasta-rtl.json` if the owner wants the previous theme.
Owner check: leave a conversation open and change the font size in Library.

### Use the official T3 icon with a native RTL theme

Status: configured for owner review on T3 Code (Beta) version and build
`0.1.13`. Its bundled CLI installed `Rasta RTL` as the local environment
theme at `~/.t3/userdata/themes/rasta-rtl.json`. The only changed server
settings were `defaultTheme` and `defaultThemeSetAt`. The theme uses the
release's stock light and dark palettes. It scopes bidirectional paragraph
layout to the composer and message text, and isolates inline and block code.

The owner reported that the first native theme did not apply a font. That
version contained only direction and alignment rules. The corrected theme
embeds the current T3 connection's Vazir Regular WOFF2 and its OFL notice.
With default typography, glyph-level measurements on the isolated stock
client identified Vazir Regular for Persian drafts, prompts and replies after
a reload. Inline code used Menlo. Entering the installed IRANSans family
in Settings → Appearance → Typography → Interface font changed actual
Persian draft glyphs to IRANSans. The corrected theme was installed through
the official CLI. The installed archive digest matched again and strict deep
signature verification passed. Evidence is in
`dist/release-review/t3-native-theme-20261128/font-verification.json`.

The installed server and web client ran with a separate test project and
profile. The client applied the theme after pairing and after reload. The real
composer and the release's user and assistant Markdown component aligned
Persian right and English left. Mixed Persian paragraphs aligned right and
inline and fenced code retained LTR. The installed bundle passed strict deep
signature verification for team `ARK85ZXQ4Z` before and after the change.
The ASAR digest matched. Evidence is in
`dist/release-review/t3-native-theme-20261128/verification.json`.

Owner check: open the original T3 Code (Beta) from Applications or its Dock
icon and inspect a draft and an existing conversation. Choose another theme in
Settings → Appearance to switch back. Repeated macOS permission prompts during
project import still require a separate observation in the desktop session.

### Compare T3 launch with the Foshati archive loader

Status: normal launch failed on the patched copy. Project import could not be
tested in that copy. Antigravity `rtl-agents` revision
`6a486e41d038f5cb72e60f01f923c5a32941b1d3` does not discover T3. The experiment
called its original `applyStandalone` archive patcher against a disposable copy
of publisher-signed T3 Code `0.1.13`, build `0.1.13`. It substituted a T3-scoped
startup and renderer probe in the external hook. The loader entry was
`rtl-agents/index.js`. The vendor `apps/desktop/dist-electron/boot.cjs` matched
its original bytes. The original archive backup also matched. The modified
copy failed strict signature verification with a sealed-resource error.

The two copies used separate empty HOME and T3CODE_HOME directories. Both
launch requests used `open -n` through macOS Launch Services, the service Finder
uses. The signed control initialized its own desktop profile. The patched copy
exited without reaching the startup or renderer probe. The macOS policy log
recorded the app-open prompt and a Gatekeeper denial. `open` returned zero for
both copies, so the process, profile and system log were checked independently.

The upstream restore operation encountered `EPERM` inside the disposable bundle
after policy assessment. The rejected copy was retained in its temporary folder
without overriding system protection. The official installed app remained
running and its ASAR hash and strict signature revalidated. Only the disposable
control process was terminated. Evidence is in
`dist/release-review/t3-foshati-finder-20261128/verification.json`.

Repeat check with two fresh `0.1.13` bundles. The patched copy was launched
first with the installed T3 closed. The macOS alert explicitly reported that
T3 Code (Beta) was damaged and could not be opened. Dismissing the alert was
followed by the Gatekeeper denial and exit, with neither probe written and no
desktop profile created. The publisher-signed control then launched and created
its isolated profile. Only the control process was stopped. The installed
ASAR hash and signature matched again. Project import remained unreachable in
the patched copy. Alert text and launch evidence are in
`dist/release-review/t3-foshati-finder-20261128/retest.json`.

### Test the three Antigravity RTL patchers on standalone copies

Status: isolated comparison complete. Each upstream revision in the source
review below received a separate copy of the publisher-signed Antigravity
`2.36.0` bundle on Apple Silicon macOS `27.0.1`. Strict verification and the
original ASAR SHA-256 matched before every test. Each command received an
explicit disposable path and separate profile. Compare results using the ASAR
hash, entry point and `codesign --verify --deep --strict`.

| Tool | Actual patch result | Official signature after patch attempt | Native restore |
| --- | --- | --- | --- |
| mmnaderi `1.4.1` | Missing injection anchor, exit 1. ASAR unchanged. | Failed because the backup was inside the bundle. | Exact ASAR, backup removed, strict signature passed. |
| Foshati `2.4.0` | Standalone patch applied, entry now `rtl-agents/index.js`. | Failed with sealed resource error. Signer display still said Google LLC. | Exact ASAR from the external backup, hook data removed, strict signature passed. |
| arian13es `1.4.4` | Missing injection anchor. ASAR unchanged even though command returned exit 0. | Failed because the backup was inside the bundle. | ASAR bytes matched after restore, but the backup remained and signature verification failed. Moving only the backup outside the disposable bundle restored validation. |

The renderer comparison used the unchanged upstream injection paths against a
synthetic Antigravity startup archive and a local Chromium page. The fixture
provided the legacy startup anchor for mmnaderi and arian13es and simulated the
Electron frame and preload interfaces for Foshati. All three rendered the
Persian paragraph RTL and kept the English paragraph and code LTR. The first
fixture attempts exposed missing UTF-8 and UI readiness markup in the test page.
After correcting the fixture, the same upstream sources passed. Upstream suites
reported mmnaderi 5 pass, Foshati 65 pass, and arian13es 11 pass with one Linux-only
skip. The arian13es discovery tests required a canonical scratch path on macOS.

Evidence is under `dist/release-review/antigravity-rtl-comparison-20261128/`.
The original app still has its verified official signature and original ASAR.
No vendor copy was launched, and project imports, macOS permission prompts and
live rendering in the vendor app remain outside this test's coverage.

### Review three upstream Antigravity RTL implementations

Status: source review and bundle signature test complete. The owner asked
whether these projects preserve the official Antigravity signature without
resigning the app. The review read the checked-out sources. No third-party
installer was run.

- `mmnaderi/antigravity-rtl` `a968b1a7a6cb82910c3cb273789cd72f96b14344`
  rewrites the standalone app's `dist/utils.js` and repacks `app.asar`. Its IDE
  path writes `out/main.js` and workbench resources. Its separate browser
  extension runs only on Antigravity Remote Control in the browser and leaves
  the desktop bundle alone.
- `Foshati/rtl-agents` `6a486e41d038f5cb72e60f01f923c5a32941b1d3`
  activates from a VS Code-compatible extension but writes the IDE's workbench
  files and adds an IDE main-process hook for the agent frame. For the standalone
  app it keeps the assets and backup in Application Support. It still replaces
  `app.asar` to load an added startup module before the original entry. It reads
  the quarantine attribute to avoid patching a never-opened app. Its changelog
  reports successful reopening after patching an approved copy. That is the
  author's launch result and does not establish a valid resource seal.
- `arian13es/antigravity-pro-rtl` `c96f19287900ff592f6253500fd19b25d997f1c3`
  modifies `dist/utils.js`, adds a renderer payload on `dom-ready`, and repacks
  the standalone app's ASAR. The IDE path changes bundled workbench and webview
  HTML. The standalone patch in both this project and mmnaderi's requires the
  literal `void win.loadURL(url);`, which is absent from the installed `2.36.0`
  `dist/utils.js`. Foshati's loader does not depend on that literal. Its live
  compatibility with `2.36.0` was not tested.

The Google-signed local standalone app and ASAR both report `2.36.0`, with
bundle build `2.36.0`. The actual bundle uses a WebContentsView for the Hub.
Its macOS CodeResources file seals the ASAR SHA-256
`d2bc25eab00f2ff6f14395e45f13347eef605af5a63f28db7edbfd2ab42a7571`.
Strict signature verification passed on the installed app and on a disposable
copy. Modifying only the copy's ASAR still displayed Google LLC as the signer,
while strict verification failed with a sealed-resource error. Exact ASAR
restoration made the copy verify again. The installed hash and strict signature
remained valid. Its framework has zero native digest slots under the existing
vendor policy. That Electron behavior is separate from the macOS resource seal.
An Antigravity launcher that preserves publisher validation would need to apply
presentation at runtime to the correct Hub view. The reviewed desktop paths do
not demonstrate preserved publisher validation or resolve project-access prompts.

### Deliver the T3 Code launcher test build

Status: in review for owner native acceptance. The 1.0.0 Apple Silicon local
candidate uses snapshot `220dceb1818124e0b970f5093822c691bc2044dc` and build ID
`84df1fd4-dfb1-48ff-aac3-63ec0b4f596d`. Only the T3 connection in this local
candidate selects the launcher installation path. The signed package remains
in Library, with preparation and explicit Launch approval.

- On an existing T3 connection, preparation verifies the current installation
  and exact-version official backup. Launch restores the publisher-signed T3
  bundle, retains the existing reading preferences and installs `T3 Code with
  Rasta.app` alongside T3. The launcher runs the official executable with an
  inherited DevTools pipe and injects the shared panel in an isolated world on
  the T3 chat surface. The legacy installer's Keychain authorization is skipped
  for this route. Removal deletes the launcher and Rasta connection data.
- Required release checks passed against the candidate source and lockfiles.
  Evidence covers 210 serial unit tests, 73 security tests, the language check,
  audits of both dependency lockfiles, the Git-visible source and history scan,
  Chromium and WebKit manager checks, the Electron host fixtures and native
  Gemini fixtures. The new T3 launcher fixture verified panel opening in an
  isolated world, Persian RTL, LTR code, reload and preview exclusion. Tools:
  Node `25.2.1`, npm `11.6.2`, Gitleaks `8.30.1`, Electron `42.11.18`,
  Playwright `1.65.1` and Swift `6.4.2`. The packaged portable runtime is the
  checksum-verified `24.22.3` arm64 build.
- Test DMG: `dist/local-native/1.0.0-20261128-090700-t3-launcher/Rasta-Local-Test-1.0.0-darwin-arm64-20261128-090700.dmg`.
  SHA-256 `9333c5c1d17d1ec727188a249a95d34e3cdbda8fa1b404b3995bb54872222b8e`.
  Size is 52,451,457 bytes, an increase of 297,136 bytes from the comparable
  23 November 1.0.0 local candidate. The matching manager ZIP is 48,286,731
  bytes, an increase of 272,541 bytes, with SHA-256
  `8734d87662d9a128a7fccd63b0b02a6389f04cfaa1560ffedea5f751f0f5feea`.
- Mounted verification passed the DMG checksum, strict signatures, arm64
  slices, manager self-test, exact ZIP extraction comparison and all eight
  signed Library packages. The first update check and Refresh used the signed
  public 1.0.0 feed for each host, ignored stale cached offers and an obsolete
  signed standalone fixture, and offered a newer signed Library fixture.
  Per-host digests and results are in `mounted-verification.log`. The T3 worker
  from the mounted package passed Launch gating, exact ASAR restoration, vendor
  signature, preserved preferences, independent launcher removal and a check
  that the original installed T3 ASAR stayed unchanged.
- Owner check: install Rasta.app from the DMG while keeping the previous T3
  connection installed. In Library open T3 Code, open Installation, select
  Prepare test build, then Launch. Confirm the 1.0.0 card, existing project,
  account, RTL and panel. Quit both apps and reopen T3 with the new launcher
  from Applications and then, after another quit, from Dock. Record whether a
  Keychain prompt recurs. Check the official T3 updater separately. The installed
  T3 app was inspected and copied for fixtures without launching it.

### Check the standalone launcher across Library hosts

Status: feasibility review complete. The owner asked whether a launcher
installed once through Library and opened from Dock or Applications also
fits T3 Code and the other connections. The review read installed bundle
versions and builds and matched the seven Electron ASAR package versions.
All eight installed bundles passed strict code signature verification.

| Connection | Installed version / build | Launcher evidence |
| --- | --- | --- |
| T3 Code (Beta) | `0.1.13` / `0.1.13` | Installed copy is locally signed. The same-version publisher-signed backup passed strict verification and uses the `t3code:` production scheme. |
| Codex | `26.1117.41037` / `29803` | Installed through `ChatGPT.app`; catalog discovery matched the Codex Electron ASAR. The official backup passed strict verification and retains its ASAR integrity entry. |
| Antigravity | `2.35.2` / `2.35.2` | Publisher-signed Electron Hub and matching loopback HTTPS fixture. |
| Claude | `6.28899.6` / `6.28899.6` | Publisher-signed Electron app with separate chat WebContentsView. |
| OpenCode | `2.3.2` / `2.3.2` | Publisher-signed Electron app and matching `oc:` renderer scheme fixture. |
| ZCode | `3.19.1` / `3.19.1.10833` | Installed copy is locally signed. The same-version publisher-signed backup passed strict verification. The chat uses a bundled file renderer. |
| Grok Bot | `1.2.3` / `1.2.3` | Publisher-signed Electron app, supplied launcher and matching file renderer fixture. |
| Gemini | `1.150.1.1579` / `1.150.1.1579` | Publisher-signed native app with no Electron ASAR. Its chat presentation uses a separate native adapter. |

The disposable signed Electron `42.11.18` Apple Silicon probe passed for the
T3 custom scheme, the OpenCode scheme, a Claude-style WebContentsView, a local
file page and a loopback HTTPS Hub. In each case the isolated-world script applied
RTL to the message, preserved LTR code, survived reload and left navigation to an
unapproved URL unaffected. The guest renderer stayed LTR. The signed fixture's
executable hash matched before and after the run.

The seven Electron connections are candidates for the same launcher mechanism.
The fixture establishes renderer feasibility only. Per-host verification still
needs the official vendor baseline, exact chat target, full reading panel,
repeated Dock and Applications launches, normal sign-in, Keychain prompt
behavior, and the vendor updater. Antigravity project-folder permissions require
their own reproduction. Gemini needs a native integration for its transcript.

### Verify launcher feasibility for Grok Bot and Antigravity

Status: feasibility verified in isolation. The owner asked whether Rasta can
use the separate launcher approach. The installed bundles and ASARs identify
Grok Bot `1.2.3` (`sand`, build `1.2.3`) and Antigravity `2.35.2`
(`antigravity`, build `2.35.2`). Both passed strict verification with their
official publisher signatures.

A disposable signed Electron `42.11.18` app on Apple Silicon tested an inherited
DevTools pipe with a local file renderer and a loopback HTTPS Hub. The launcher
set RTL in an isolated world while code remained LTR. Both cases passed reload.
Navigation outside the allowed URL and a separate guest renderer retained their
original direction. The fixture passed strict signature verification before and
after the test and reported the same executable SHA-256. The initial reload
probe failed. The rerun enabled Page events and registered the ready handler on
the window before repeating with an exact URL guard. The temporary app and
profile were removed after testing.

A Rasta implementation could start the official executable through a separate
launcher installed once through Library. The owner clarified that the reference
workflow starts from Dock and Applications on each launch. The supplied ZIP
contains the distinct `local.grokbot.persian-launcher` app bundle, which uses a
Grok icon and starts the official `/Applications/Grok Bot.app` executable. Its
guide explicitly describes opening the launcher from Applications, pinning it
to Dock, and opening the official app to return to the original presentation.
That workflow can start the installed launcher without opening Library again.
Live host integration, the full Rasta panel, Keychain behavior and Antigravity's
project import remain unverified by this fixture. No host was opened, replaced
or repackaged for this feasibility check.

### Review the standalone Grok Bot Persian launcher

Status: source and package review complete. The owner asked how the supplied
launcher avoids recurring permissions. The applet invokes its bundled shell
script, which starts Node and launches the existing Grok Bot executable. Node
connects to Electron through an inherited DevTools pipe with no TCP listener.
It selects the Grok Bot chat renderer by its local URL and injects the local
Vazirmatn stylesheet and direction script into that renderer. The presentation
code applies automatic direction to message blocks and keeps code and equations
left to right. Each new app process must start through the launcher for the
presentation changes to apply.

The launcher keeps the original app's files and publisher signature intact.
Its own applet is ad hoc signed. Both the applet and the installed Grok Bot
passed strict signature verification. The installed Grok Bot bundle and build
report `1.2.3`. Its ASAR identifies `sand` `1.2.3` and the app reports the
Anysphere Incorporated Developer ID, team `DCNK4UB866`. Preserving the vendor
identity avoids introducing a new code identity for existing Keychain grants.
The review did not reproduce prompts or verify launcher behavior on `1.2.3`.
The attached guide identifies its tested Grok Bot version as `0.79.3`.

The loose app and the supplied ZIP have identical launch scripts and shell
wrappers. Both look for an installed Node runtime and contain no bundled Node
binary. The loose shell script instead expects an embedded runtime. The JSON
report describes a different standalone archive with bundled Node. Rasta's
inherited-pipe prototype was previously tested with a disposable fixture and
declined because the owner wanted ordinary Dock and Finder launches. The
reviewed launcher explains how to preserve publisher identity, while the
reported Antigravity project-import permissions need independent verification.

## 26 November 2026

### Keep the Grok Bot shortcut clear of the composer

Status: local source and simulated acceptance verified; owner native acceptance
remains in review. The resumed chat title identifies the Grok Bot RTL button
overlap. The available chat contains no original screenshot, so the reproduced
case is the Rasta panel shortcut covering the composer's Send area.

- Target inspection: `/Applications/Grok Bot.app` reports version and build
  `1.2.3`; ASAR `package.json` identifies `sand` `1.2.3`, with entry
  `dist/electron-main/main.cjs`. The actual renderer module
  `dist/renderer/assets/index.eager-app-C3AkkLux.js` supplies
  `.sand-chat-input-dock`; vendor CSS gives it a 16 px bottom inset.
  Inspection was read-only and did not start or replace the installed app.
- Reproduction: the existing fixed 16 px shortcut inset placed its rectangle
  at y=736..764 inside a simulated dock at y=636..780 in a 940x780 viewport.
  Both the disposable Electron ASAR fixture and Chromium geometry check failed
  before the fix. The source uses base commit
  `55c7bbef002de6daf7fa474296e7eb934d2d01f8` plus the existing working changes.
- Implementation: Grok Bot measures its visible dock and places the shortcut
  12 px above it. Resize, host mutations and scrolling refresh its position;
  replacing or hiding the dock releases the old observer. Disposal disconnects
  observation and scrolling. The shared shadcn panel inherits the measured
  inset and limits its height to the remaining viewport. Other hosts keep the
  existing default geometry. The generated shared panel was rebuilt.
- Acceptance: the shortcut and Send button remain independently reachable as
  the composer grows, the window resizes or the dock is replaced. The panel
  opens above the shortcut, stays onscreen and returns keyboard focus on Escape.
  Leaving chat hides the shortcut; returning restores it. A hidden dock restores
  the default inset while visible response content remains.
- Verification: 46 relevant payload, desktop connection and bridge unit tests;
  both language-policy tests; all four disposable Electron host fixtures;
  Chromium and WebKit Grok Bot cases starting at 940 and 390 px, with light/dark
  captures, smaller resized windows, growing/replaced/hidden docks, Send hit
  testing, keyboard opening and focus restoration. The existing shared-panel
  smoke passed in both engines, including reduced motion, fonts, updates,
  themes and short viewports. Panel build and TypeScript passed. Tools:
  Node `25.2.1`, npm `11.6.2`, Electron `42.11.18`, Playwright `1.64.1`.
- Evidence: `dist/grok-shortcut-review/` contains before/after logs, screenshots,
  source comparisons and `verification.json` with source hashes. Reproduce the
  browser check with `ARTL_PLAYWRIGHT_MODULE=<absolute-playwright-index.mjs>
  npm run test:grok-shortcut` while the manager preview is running.
- Owner preview: http://127.0.0.1:5173/panel-preview?host=grokbot. Resize the
  simulated composer from its lower-right grip, open Rasta and try keyboard
  dismissal. The preview is simulated and remains running. Native acceptance
  requires a later authorized installer and the owner's Launch through Library
  from the previous installed connection. No installer, publication, version
  change or installed-app modification was performed for this fix.

### Keep installation progress visible on Library cards

Status: in review for owner visual feedback in the simulated dev preview.
The owner requested the Emil design engineering skill and prominent progress
and status after closing the installation dialog. The owner then clarified
that activity emphasis must keep the established achromatic palette.

- Acceptance: start Install Rasta in a connection dialog and dismiss it. Its
  Library card keeps a high-contrast neutral status strip, current stage and
  progress bar. Downloads show reported byte percentages; preparation and
  startup remain indeterminate. Ready for Launch replaces the running bar with
  Continue installation. Reopening the card resumes the same operation, and
  terminal results clear the running bar. Other connections keep their own state.
- Implementation: existing React, Tailwind and shadcn/Radix controls. The card
  uses existing primary and primary-foreground tokens rather than a new hue.
  Indeterminate motion is linear, pauses when hidden or offscreen, and becomes
  a static visible segment with reduced motion. WebKit pointer dismissal now
  restores focus to the card instead of its surrounding tabbable panel.
- Verification: the focused installation-card smoke test passed in Chromium and
  WebKit in light and dark appearance at 940, 720 and 390 px. It covered measured
  download progress, preparation without a false 100 percent, explicit Launch,
  installation completion, failure and retry, cancellation, removal isolation,
  keyboard reopening, focus return, reduced motion and horizontal overflow.
  The existing installation-state smoke test passed in both engines. The actual
  slow dev fixture also completed download, background preparation, simulated
  Launch and installed state; a fresh capture verified the final neutral palette.
  The manager UI build (including TypeScript), language guard and whitespace
  check passed. The full Chromium manager smoke also passed, including settings,
  fonts, notifications, removal, recovery and local test build completion.
- Evidence: `dist/shadcn-preview/installation-cards/` contains Chromium and WebKit
  screenshots for both themes and narrow widths. `dev-simulation.png` captures
  the real slow preview download after dismissal.
- Owner check: open http://127.0.0.1:5173/?preview=installation-progress, open
  T3 Code, choose Install Rasta for T3 Code, and close the dialog. Download takes
  about 14 seconds and each preparation step takes 5 seconds so the card can be
  inspected. Reopen it at Ready for Launch and choose Simulate Launch to finish.
  Reset demo in UI preview tools allows another attempt. All operations are
  browser simulations. No native app, release version or installer was changed.
- Reusable guidance: updated the existing crafted-shadcn-ui rules for prominent
  card progress, truthful measurable and indeterminate states, achromatic
  emphasis, and WebKit focus return. Skill validation and the portable export
  passed; exported ZIP and manifest version is 1.0.84.

## 23 November 2026

### Diagnose repeated Antigravity permission requests

Status: diagnosis in progress, awaiting the owner's prompt text or category.
The owner reports repeated permission requests while importing several projects.
Read-only inspection found Antigravity 2.34.0 in the installed bundle and ASAR,
with the original `dist/main.js` entry and no Rasta-named archive entries. The
current bundle reports Google LLC Developer ID signing, team `EQHXZ8M8AV`.
Strict resource verification fails on the extra `Contents/Resources/app.asar.bak`
file. Signature metadata alone does not establish full bundle validity or explain
the reported prompts.

The current session's macOS TCC log attributes repeated protected app-data
access checks to `/usr/bin/find` launched by Antigravity. It also records Desktop,
Documents and Photos checks. These are access-check events, not a count of visible
prompts. The language-server log repeatedly reports a missing
`~/.gemini/config/projects/outside-of-project.json` during sandbox configuration.
This suggests investigating search scope and active project association, but
does not prove the cause of the owner's repeated prompts. Reading the user TCC
database was unavailable. No live permissions, app files or settings were changed.

Next verification: identify whether the visible request is a macOS privacy
dialog, an agent approval card or Workspace Trust, then reproduce one request
against the same project and path. Native acceptance remains unverified.

### Deliver the latest local 1.0.0 test build

Status: in review for owner native acceptance. The owner requested a fresh
installer containing the current changes. The Apple Silicon candidate retains
version 1.0.0 and uses source commit `d7d8772960edd7746eee321dabf73a449002e67e` in an isolated
snapshot of the working source. It includes the Grok Bot icon font fix, the
ChatGPT composer visibility fix in the existing Codex adapter, the dialog toast
fix, and the existing local changes. Local build ID: `df945eb4-56f8-49c3-b1d0-d575490e6a01`.

- Artifact: `dist/local-native/1.0.0-20261123-003812/Rasta-Local-Test-1.0.0-darwin-arm64-20261123-003812.dmg`.
  SHA-256 `84f7d2d664fb84843bce5ae17b0c5c20b2723fab8ff381ae65c5cf8b4ef4a653`; 52,154,321 bytes.
  The matching `manager.zip` is 48,014,190 bytes with SHA-256
  `d236dbc74a65b6ffb0944c3b3ee544708fc12fdfebe7946f88ede79f6e3a7f3a`.
  Compared with the verified 22 November staging-fix candidate, the DMG grew
  by 2,163 bytes and the ZIP by 2,724 bytes.
- Checks: the complete release gate passed, including 210 serial unit tests,
  security tests, both locked dependency audits, Git-visible source and history
  scans, language, TypeScript, Chromium and WebKit production UI, all Electron
  host fixtures and native Gemini fixtures. Node 25.2.1, npm 11.6.2,
  Electron 42.11.18 and Gitleaks 8.30.1. The distributed Node runtime is the
  previously upstream-checksum-verified 24.22.3 arm64 runtime.
- The builder repeated the release gate successfully. After temporary-copy path
  and dependency-link problems, locked dependencies were reinstalled in the
  disposable build and packaging resumed after the passed gate. Source stayed
  unchanged. The original builder's source comparison and all downstream
  package checks remained active. The built panel and payloads in all eight
  signed connections match the checked snapshot byte for byte.
- Final verification: the read-only DMG checksum, strict app signatures,
  single arm64 binaries, native manager self-test, signed bundled packages,
  archive extraction and equality passed. Mounted Library verified all eight
  packages against their detected hosts. Each connection's first check and
  Refresh used the intended signed public 1.0.0 Library feed, ignored prior
  cached offers and obsolete signed standalone 1.1.16 fixtures, and offered a
  newer signed 1.0.1 Library fixture. Per-host versions and digests are recorded
  in `dist/local-native/1.0.0-20261123-003812/mounted-verification.log`.
- Evidence: `security-checks.json`, `source-match.json`, `candidate.json`,
  release/build logs and mounted verification are alongside the DMG.
- Owner check: replace Rasta.app manually, retain each installed connection,
  open its Installation tab and choose Prepare test build, then Launch.
  Confirm installation completes, the card shows 1.0.0 and the host works.
  In Grok Bot check composer, sidebar and reply icons with the selected font
  and Force RTL on and off. In the existing Codex connection check Chat and
  Work composer visibility. Check update notifications inside settings.
  Automated checks do not establish native acceptance. No app replacement or
  GitHub publication was performed by this task.

### Preserve Grok Bot icon glyphs under reading fonts

Status: local source fix; native owner acceptance remains in review.

The owner reported empty-square icons in the composer, sidebar and response
controls. Read-only inspection of `/Applications/Grok Bot.app` found version
and build 1.2.3; its ASAR package identifies `sand` 1.2.3. The vendor stylesheet
`dist/renderer/assets/index-CqCBWzOp.css` assigns `cursor-icons` to
`.ui-1qt6sjn`. The renderer icon component in
`dist/renderer/assets/index.eager-platform-D6aSBzVM.js` uses the stable
`.cursor-icon` class on these glyphs. Rasta's important app-wide font rule
replaced that family with the selected reading font, causing missing glyphs.

The Grok Bot font rule now excludes `.cursor-icon` and its descendants. This
uses the vendor's stable semantic class instead of the generated style hash.
Ordinary app labels and reading content continue to use the selected font.
No dependencies, host logic, integrity, preferences or release versions changed.

Verification: `node test/desktop-electron-smoke.mjs` failed before the fix
because a vendor icon resolved to `RastaUser_…` instead of `cursor-icons`.
After the fix, all four disposable desktop Electron fixtures passed. The
Grok Bot fixture covers icons in app chrome and within a reply, selected
reading fonts, reload, Force RTL and restored reading preferences.
`node --test test/payload.test.js test/desktop-connections.test.js test/desktop-bridge.test.js`
passed all 41 tests. `npm run test:language` passed both checks. Runtime:
Node 25.2.1, Electron 42.11.18 on darwin-arm64.

Owner verification after an explicitly requested local build: update the
previous installed connection through Rasta Library, choose Launch, confirm
the installed version, and check composer, sidebar and reply icons with the
selected font and Force RTL both on and off. Native acceptance remains pending.
The installed Grok Bot app was not launched, closed, replaced or modified;
no installer was packaged or published.


### Missing Rasta shortcut in the ChatGPT shell

Inspected `/Applications/ChatGPT.app` without modifying or launching it. Its
bundle and ASAR identify Codex 26.1117.41037, build 29803, with the existing
Rasta main wrapper and renderer payload. The vendor composer chunk
`webview/assets/async/417402.6fbe21a159.js` renders
`data-chatgpt-composer` on the ChatGPT composer. Rasta's chat visibility
selector recognized only the older Codex composer and thread markers.

Added the ChatGPT composer marker to the Codex adapter's visibility selector
and observed attributes. The same shared panel now qualifies on this local
shell's Chat and Work composers. Origin, preload and IPC permissions remain
unchanged. No remote site or new Library connection was added.

The Electron regression failed before the fix and passed afterward. It checks
the new composer, removal and restoration of its attribute without remounting,
inactive pages, unrelated text fields and host settings. The existing fixture
also verifies the panel, native bridge, vendor preload and auxiliary-window
isolation. All 40 Codex, payload and host bridge unit tests and both language
checks passed with Node 25.2.1 and Electron 42.11.18.

Status: local source fix; native owner acceptance remains in review. No host
replacement, installer packaging, version change or publication was performed.
After an explicitly requested local build, the owner should update through
Library, choose Launch, switch between Chat and Work, open Rasta, and confirm
the panel and host work. The installed app still contains its previous payload.

### Library update toast appeared behind the modal

The Library now displays update notifications at the top of the active
connection or Rasta settings dialog. The toast stays sharp, its close button
is reachable, and closing it keeps the dialog open. The global notification
region is used when neither settings dialog is open.

Acceptance in the browser preview: open Codex settings, select Installation,
and choose Check for Rasta update. The simulated result appears inside the
dialog and can be dismissed independently. The preview is available at
http://127.0.0.1:5173/. Native verification is pending a packaged build.

Manager UI and copy smoke tests, TypeScript, and both language checks passed.
The copy test checked Chromium and WebKit in light and dark themes, including
a 390-pixel viewport. A desktop-size WebKit check verified the Codex
up-to-date result and keyboard dismissal. Screenshot evidence is in
`dist/shadcn-preview/copy/webkit-dark-codex-up-to-date.png`.

## 22 November 2026

### Clear a superseded Codex removal result in Local Test Library

The installed 1.0.0 test manager displayed a failed removal from 07:05 Tehran
after a later successful Codex installation. The host still reported an
installed Rasta 1.0.0 receipt. Archived only the obsolete Local Test job
pointer. The installed manager now reports Codex as installed with the test
build available and no failed operation. T3 Code is available for a fresh
connection install.

Updated manager status to hide a failed removal when the same installed host
reports a newer successful installation with a different job ID. The
regression test preserves current failures and failures newer than the latest
successful installation. All 19 manager tests and both language checks
passed. The code fix is local. The owner can continue with the existing DMG.

### Remove duplicate hosts left by interrupted staging

Archived four abandoned staging directories outside `/Applications`, two for
Codex and two for T3 Code. Verified the original hosts were present and that
each archived stage held a prepared copy with no displaced installation.
Kept the original paths in the local archive for recovery.

Changed shared native staging to use an extensionless bundle directory on the
host volume. A later attempt for the same host reclaims a stage only when its
owner process has stopped and it holds no displaced installation. Verified
that cancellation removes the current stage and a failed rollback preserves
the previous installation. The staging regression test, 43 native installer
and update tests, and the native Gemini suite passed on Apple Silicon.

The owner requested a local Apple Silicon 1.0.0 candidate. Candidate source
`0cf6c8c5a3e32eb7b5ea1b615dd56ff4436bae4f` applies the staging fix to
the public 1.0.0 source and its CI fixes in a clean checkout. The acceptance
criterion is to start a replacement from Library for both Codex and T3 Code,
cancel a prepared operation, then retry and choose Launch. Confirm that only
one copy of each host is visible and that both hosts still work.

Built local candidate `20261122-083154`. The release gate and the local builder
gate passed with Node 25.2.1, npm 11.6.2 and Gitleaks 8.30.1. Both locked npm
audits and the Git-visible source and history scans reported no findings.
Verified the portable Node 24.22.3 archive against the upstream checksum.
An initial build from an ignored checkout generated a different compiled panel.
The final build used a disposable copy and the mounted manager and all eight
connections matched the checked panel and staging source byte for byte.

Verified the read-only DMG, strict code signatures and single arm64 slices.
The 52,152,158-byte DMG grew by 8,513 bytes and the 48,011,466-byte ZIP grew by
9,742 bytes compared with public 1.0.0. The ZIP extracts to the same app bytes.
DMG SHA-256 `93e71147f9017ff8021fd1d1cc5892a48628d50be9dbd800252040a92ea301aa`.
ZIP SHA-256 `35212eb5aa81b43c3551f9080febe65273c8e24cf891e4ded840185c3e584531`.

The mounted Library verified the bundled 1.0.0 feeds, package hashes and local
host compatibility for all eight connections. Their first update check and
Refresh reported up to date against the authenticated public 1.0.0 feeds.
Per-host fixtures ignored prior cached offers and signed standalone 1.1.16
metadata and still offered a newer signed Library 1.0.1 fixture. Details and
per-host hashes are in `dist/release-review/staging-fix-mounted.log`. The native
manager self-test passed. Owner verification of cancellation and Launch remains
in review. This is a local test build.

Owner supplied Spotlight evidence after cancelling Codex preparation. Library
reported `cancelled`, the existing 1.0.0 connection remained installed, and
Launch Services listed only `/Applications/ChatGPT.app` for the native Codex
identifier. The other ChatGPT result shown in Spotlight was a folder. No
staging directories remained in `/Applications`. Codex Launch and the T3 Code
checks remain open.

### Restore GitHub Actions checks for the public main branch

The release run failed on the macOS 15 TextKit 2 fixture because its
right-edge measurement included a soft-wrap separator. The Intel job could
not download the Electron binary. Commit `55faff7` tests alignment across
explicit lines without the wrap separator, retains the existing tolerance,
and retries Electron's checksum-verified installer before the GUI tests.

The language checks and local native Gemini suite passed. GitHub run
44986070536 passed on Apple Silicon and Intel after rerunning the Apple
Silicon job, which initially failed while waiting for a Claude preference
update. The release tag and published artifacts retain the original
accepted source and bytes.

### Publish the accepted Apple Silicon 1.0.0 release

The owner approved publication of the exact candidate and confirmed the
native Library acceptance checks for all eight connections and the panel
style. The accepted source and tag resolve to
`9e6d29b94f38cfd37e60cffa6de73d0aa61516e0`. The accepted Apple Silicon DMG
has SHA-256 `9a94841155b4f331bd315db0f41b8cc1597f39ed3e4d9672a9742310add64835`.

Reran the release security and language checks. Downloaded and compared all
30 draft assets, then verified all public downloads and the Latest aliases.
Confirmed the direct DMG link on the rendered README and verified the live
Library feeds for the manager and all eight connections against their signed
package hashes. Public-feed verification used the installed manager backend.

Replaced the public branch history with the accepted root commit. Verified
that public Git refs consist of main and v1.0.0 and that only this release
remains. Deleted the private rasta-beta repository and verified HTTP 404
with the authorized account. Local rollback mirrors and saved assets remain.

The previous public main commit lookup returned HTTP 200 by SHA after the reset.

### Suppress obsolete Setup updates in Codex and T3

The owner reported successful functionality for all eight connections on
candidate `b65a049c872a27155b689b9dac97360ca87252c2`. They observed an
incorrect Rasta 1.1.16 update immediately after installing Codex and T3.
The installed receipts confirm the exact tested build in both hosts. Codex
is 26.1117.31558 build 29513, and T3 Code is 0.1.11 build 0.1.11. Their
ASAR versions match. Both active public connection feeds return signed
1.1.16 standalone metadata without a Library package.

The corrected package recognizes signed Library manifests for update offers
and cached compatibility policy. The panel status ignores update results
cached by older builds. Existing signature checks and ordinary version
ordering apply to Library releases. Regression tests for both hosts check
obsolete 1.1.16, valid Library 1.0.1 and invalid signatures. A new 1.0.0
Apple Silicon candidate is required for the owner's final retest.

The owner made this a standing packaging rule. AGENTS.md requires per-host
feed and artifact matching, first-check and Refresh coverage, rejection of
previous-build offers and old Setup feeds, and a positive check for a newer
compatible signed Library release before delivery.

The replacement candidate at `9e6d29b94f38cfd37e60cffa6de73d0aa61516e0` passed the full
release checks, including 208 unit tests. A read-only DMG mount verified all
eight packages against the local hosts. For Codex and T3, the packaged
workers queried their live signed 1.1.16 feeds in isolated state. Neither
offered an update, and first status ignored an earlier build's cached
false-positive offer. The temporary read-only image was ejected after a
busy unmount. Native retest and explicit publication approval are pending.

DMG `dist/release/1.0.0/Rasta-1.0.0-darwin-arm64.dmg` is 52,143,645 bytes,
SHA-256 `9a94841155b4f331bd315db0f41b8cc1597f39ed3e4d9672a9742310add64835`. The matching updater ZIP is
48,001,724 bytes. The preceding candidate measured 52,141,952
DMG bytes and 47,999,808 ZIP bytes.

### Bundle every Library connection and restore the adaptive panel marks

The owner expanded the Apple Silicon 1.0.0 candidate to all eight Library
connections, asked to restore the previous panel mark style, and reserved
GitHub publication until the new DMG passes their native test. This supersedes
the earlier two-host candidate and the Claude-only diagnostic build.

The installed two-host manager returned HTTP 404 for Claude because there
was no bundled package or public feed. Codex, T3 Code, Antigravity, Claude,
OpenCode, ZCode, Grok Bot and Gemini all passed the local host compatibility
check on this Mac. Bundle, build and ASAR data were read where applicable.
Codex already has Rasta 1.0.0. The other seven have no detected connection.

The new release packages each host independently and bundles signed compact
packages so Library can prepare any of the eight from the DMG when a public
feed has no release. The installed build ID allows explicit replacement of an
earlier same-version test package. The app icon keeps the fixed mark.
In-app launchers and the shared reading panel use the earlier adaptive marks.
Chromium and WebKit panel smoke tests passed. The native Launch and real-host
reading checks belong to the owner.

The exact release source `b65a049c872a27155b689b9dac97360ca87252c2` passed the full
release gate, including 206 unit tests, 73 security tests and native Gemini
checks. The independently mounted DMG verified all eight signed packages in
isolated Library state, with HTTP 404 fallback simulated, and each package
passed compatibility against its installed host. Codex offered replacement
of the earlier same-version build. Owner Launch and native acceptance are
pending for each host. Use **Install bundled Rasta 1.0.0** for the earlier
Codex connection, and use the regular install control for the other hosts.

Delivery is `dist/release/1.0.0/Rasta-1.0.0-darwin-arm64.dmg` with SHA-256
`28f9bb82e70d38c9e4136e3a7138d0be50676d6c3a005f393377df0c8cd7dbdb`. The full-catalog DMG is
52,141,952 bytes versus 49,343,677 for the prior two-host DMG.
The updater archive is 47,999,808 bytes versus 45,191,869.
The local tag identifies the checked source. GitHub publication awaits owner
testing and explicit approval.

### Diagnose Claude's missing package in Rasta 1.0.0

The owner showed Claude 6.28899.6 in Library with an update check error.
The installed bundle version, build and ASAR agree on 6.28899.6. Claude
has no current Rasta receipt, and its host compatibility check passes with
manual reading verification still pending. The installed manager is the
public 1.0.0 candidate and bundles Codex and T3 Code. Its Claude check
returns HTTP 404. The active public release has no Claude feed or archive.

Prepare an Apple Silicon 1.0.0 local test DMG with the existing signed
connection catalog to exercise Claude before any public scope decision.
The owner performs Launch and checks the installed version, working host
and RTL. The public release candidate and installed apps stay separate
from the local test packaging and verification.

### Limit the Rasta 1.0.0 release to Apple Silicon

The owner separately authorized publishing the README ahead of the installer.
Public main commit `b27f9ff` updates only the bilingual documentation. Verified
the public Git ref, raw README bytes and rendered project home page. The
public guide links to GitHub Releases and identifies the Apple Silicon DMG
as pending until the approved installer is published. Both language checks
passed. The verified package source retains the versioned DMG download link.

The owner selected Apple Silicon as the only current release architecture,
citing the native Gemini adapter's hardware requirement. This supersedes the
earlier dual-architecture delivery. Public connection scope remains Codex and
T3 Code. Existing signed local adapter testing and CI architecture coverage
continue independently from the distribution scope.

GitHub main still shows the older release's standalone Setup ZIP instructions.
The new release README has one Apple Silicon DMG link in each language and
documents installation, updates and removal in Rasta.app Library. It contains
no Setup commands. Publish that README with the accepted 1.0.0 source.

The builder and publisher now restrict artifacts and signed feeds to
`darwin-arm64`. Tests reject an extra Intel artifact and verify that Apple
Silicon native acceptance still has to match the candidate's exact hashes.
The language check, targeted release tests and whitespace check passed.

The exact Apple Silicon release passed the complete release gate. Its single
root commit is `cf2463d7e0832a190936d7af6aa0b3e3ebe5881a`, locally tagged `v1.0.0` in the
Apple Silicon checkout. The verified DMG is `dist/release/1.0.0/Rasta-1.0.0-darwin-arm64.dmg`,
49,343,445 bytes, SHA-256 `bf5223fe6818e0b895184cec19c0bd45d67387bc4aa6a918fe5411169d836e7d`. The updater archive,
all signed feeds and the DMG contain only the Apple Silicon release outputs.
Native owner acceptance and GitHub publication remain pending. The previous
two-architecture delivery was archived locally.

### Prepare Rasta 1.0.0 for direct installation

Status is in review for native acceptance and the authorized GitHub reset.
The owner selected direct DMG delivery, manual replacement and feedback before
publication. The owner also requested retirement of the private repository and
its app integration, removal of the old GitHub release history, and a public
`v1.0.0` with separate Apple Silicon and Intel downloads.

- Source. The isolated candidate starts at a single root commit. The original
  development checkout retains its working source and local records. Its
  public candidate covers Codex and T3 Code. Signed local test builds still
  cover the additional adapters. Rasta uses the existing pinned release key.
- Product change. Removed the private channel, authentication, URL route,
  service actions and preview controls. Public feeds and bundled signed
  connection packages use the existing runtime checks. An explicit bundled
  replacement can move a higher-numbered installed connection to 1.0.0
  through the usual Launch approval and rollback flow.
- Documentation. The bilingual README follows the Orbilap install structure.
  Both architecture links match the candidate's versioned DMG names. Its
  images, license link and section anchors resolve in the candidate checkout.
- Native baseline. This Mac's installed manager is 1.1.57. The discovered
  Codex bundle and ASAR report 26.1117.31558, with Rasta 1.1.57 installed.
  The T3 Code bundle and ASAR report 0.1.11. Both hosts pass the local
  compatibility check. T3 currently has no detected Rasta connection.
- GitHub preparation. Saved and checked local Git mirrors and release inventories
  for both repositories. Public main already has an older `v1.0.0` tag and
  release. The public inventory has five branch refs, eleven tags and eleven
  release records. The private inventory has two branch refs, forty-five tags
  and forty-five release records. The GitHub repositories are unchanged.

- Local delivery. Tagged the single root commit
  `2639e0aac7b2cbd035ed39f5ce8a08916ec8ebc6` as `v1.0.0` in the isolated
  candidate checkout. Both verified DMGs and the receipts are in
  `dist/release/1.0.0/`. The updater ZIPs and three signed public feeds are in
  `dist/release-review/direct-source/dist/release/1.0.0/`.
- Verification. Node 25.2.1, npm 11.6.2 and Gitleaks 8.30.1 passed the exact
  source and lockfile checks. The 206 unit tests, 73 security tests and
  Chromium, WebKit, Electron and native host fixtures passed. The T3 packaging
  fixture now substitutes access to the login Keychain while verifying when
  authorization is invoked. The manager self-test waits for a real Library
  reply. Apple Silicon and Rosetta validated the matching single-slice
  binaries, strict signatures, DMG contents, signed feeds and separate offline
  Codex/T3 package verification. The owner performs Launch and native
  acceptance, including on Intel hardware.
- Size. The Apple Silicon DMG is 49,343,677 bytes and the updater ZIP is
  45,191,869 bytes. The comparable 1.1.57 DMG and ZIP were 48,316,308 and
  44,477,782 bytes. The Intel DMG is 51,058,272 bytes and its updater ZIP is
  46,543,159 bytes. The saved 1.1.57 release has no equivalent Intel artifact.
  The candidate record contains the SHA-256 values.
- Rollback evidence. Verified the local copies of the active public release,
  the latest private release and the previous private feeds against the
  published asset sizes and available SHA-256 digests.

### Remove the standalone security page and cover credit

Removed the cover credit, the public Security link and the standalone page.
The local release guide now contains the required release security checklist.
Public main at `9fe351c` and the README preview at `89bcad6` serve the updated
README and return 404 for the removed file. The language check passed.

### Simplify the bilingual public README

The README follows the Orbilap section order and keeps a concise Persian guide.
The installation links point to the public Apple Silicon Codex and T3 Code
Setup ZIPs for v1.1.16. Both downloads matched the published sizes and SHA-256
values and passed ZIP integrity checks. There is no Intel DMG in that release.
The language check and public relative-link checks passed. The published
README on main at `4b45452` matches the local file. To verify the result,
open the repository home page and follow either installer link.

### Describe Rasta as a reading tool for AI agent apps

The owner approved the AI agent tagline and four feature callouts. The cover
uses the black tile and white strokes. The English and Persian README list
the complete catalog.
AGENTS.md, the product record, package metadata and maintained connection guides
use the same scope. Current Stable distribution still covers Codex and T3 Code.
The other connections are tested through Private Beta and signed local builds.
Gemini requires Apple Silicon. Historical release compatibility remains
recorded for its original versions.

Compare the README catalog with `bin/lib/targets.js` and the architecture lists
in `tools/development-release.js`. The language and whitespace checks passed.

The current 2:1 cover uses a smaller title, a more prominent tagline and
more horizontal separation between the isolated logo and four stacked
feature titles with icons. Embossed gray contours frame the upper-right
and lower-left edges. The README carries the feature descriptions,
including “Set up Rasta for any of 8 supported apps.” The fourth title is
“One Library. Guided setup.”

For the public README preview, the cover uses Neat Icons Free, Bricolage
Grotesque headings and an Avenir Next tagline with more space below the
title. The owner authorized publishing the documentation preview. Commit
`d255660` on `origin/docs/readme-preview` contains the README and its two
WebP assets. Public GitHub rendering and byte-for-byte downloads passed.
The language check, staged link check and Gitleaks scan also passed.
Commit `c843e2b` loosens the cover's letter spacing and reduces feature title
weight. The public preview download matches the updated local asset.
The owner directed the documentation to the repository home page. Commit
`7467de9` on public `main` publishes the same README and both images.
The rendered home page and all three downloads were verified. The
documentation-only commit uses `[skip ci]` to avoid installer jobs. Carry
this public documentation commit into the tested release source before the
next fast-forward promotion.
The owner corrected the Persian brand spelling. All nine occurrences in the
Persian guide now include the alef immediately after reh. The local README
matches the verified public copies at `d623367` and `fdd112b`.

### Apply the black-and-white Rasta identity

The owner selected a solid black tile with three white right-aligned strokes
for fixed branding and retained the adaptive main Library header.

- The Finder and Dock icon generator, favicon, desktop host controls, Gemini
  launcher and reading panel render the new mark. Provider logos and the
  Library header's appearance tokens remain in place. The README illustration
  uses the approved silhouette. The superseded concept and unused glyph were
  removed, and the replacement cover is an 87 KiB WebP.
- Chromium and WebKit verified the fixed favicon, launcher and reading panel
  mark and the Library header's two appearance palettes. ARM64 and Intel
  icon helpers produced matching pixels at 16, 128 and 1024 px. The Intel
  helper ran via Rosetta. The isolated Gemini paint, interaction and rollback
  fixture and Chromium per-message direction smoke test passed.
- The release preflight passed 217 unit tests and 80 security tests. The
  language guard and manager type check passed. Both npm audits reported
  zero advisories, and Gitleaks found no leaks in the working tree or history.
- The panel check also found that a dismissed notification could still
  intercept the close button during its exit. Exclude the exiting toast from
  pointer hit testing. The full connection panel smoke passed in Chromium
  and WebKit at both motion preferences, including the short viewport.
- To review, open the README and the simulated Library at
  http://127.0.0.1:5173/. Switch the Mac appearance and compare the Library
  header. Open /panel-preview and check the fixed black-and-white mark in
  the launcher and panel. The version remains 1.0.5. Signed DMG testing and
  native Library acceptance remain separate release checks.

### Adopt the Orbilap release checks and README structure

Status is in review for the first authorized packaged release. The workflow and
documentation are local. The version is still 1.0.5 in the root package,
lockfile and default manager configuration. No package, GitHub release, tag,
push or feed update was produced.

- Owner decision. Require explicit permission for a version bump and for
  publication. Keep security and behavioral checks mandatory before packaging,
  with separate Apple Silicon and Intel DMGs and signed updater downloads. Use
  the Orbilap README structure with original Rasta artwork and one simulated
  reading screenshot. Keep the README free of theme descriptions and variants.
- Acceptance. Both feeds select matching single-slice signed artifacts. Require
  the owner's exact-version, exact-hash native Library acceptance on both
  architectures. Verify each draft and published download before advancing the
  channel. Keep the existing signing key, per-connection integrity and rollback.
  The native Gemini adapter ships in Private Beta for Apple Silicon only.
- Verification. The local release preflight passed on Apple Silicon with Node
  25.2.1, npm 11.6.2 and Gitleaks 8.30.1. All 217 unit tests and all 80 security
  tests passed. The English-copy guard, manager type check, production browser
  checks in Chromium and WebKit, and isolated desktop, Electron and native
  Gemini smoke tests passed. Both npm lockfiles reported zero advisories after
  updating ASAR, fast-xml-parser and the development Electron version. Gitleaks
  found no leaks in working files or the 89 scanned commits after the narrowly
  scoped exception for the published OpenAI verification key.
- Regression coverage. The signed feed tests select the matching architecture
  and reject unsupported platforms. Promotion acceptance rejects a missing
  architecture or hashes copied from the other architecture. The production UI
  smoke now checks the shared spinner and distinct semantic stage icons. A
  disposable Gemini process fixture prepares all of its executables before
  launching them to avoid an intermittent macOS copy permission error.
- Size and cleanup. The equivalent raw runtime copy was 13,139,480 bytes with
  the prior copy inputs and 11,745,184 bytes after filtering, a reduction of
  1,394,296 bytes before compression or removal of the repeated helper and
  icon copies. Both Swift executables compiled as single-slice arm64 and
  x86_64 binaries. The size-optimized Intel compiler setting saved 8,608 bytes
  on the package helper and 1,896 bytes on the manager. The default optimization
  was smaller on arm64 and was retained there. Consolidated three redundant
  Markdown files and removed superseded preview output. Retained previous test
  installers, active QA evidence and compatibility reports.
- Owner check. Review the README hero, the Reading preview and the
  release ownership and required checks in AGENTS.md. On an authorized release,
  record the actual DMG sizes and repeat Library and Launch acceptance from the
  previous connection on each platform. Final archive verification,
  notarization if configured, native Intel acceptance and GitHub publication
  have not been exercised. The paused T3 Desktop permission issue remains
  tracked independently below.

### Investigate repeated Desktop folder prompts in T3 Code

Status is paused at the owner's request on November 22, 2026. Resume only when the owner decides how to proceed. The owner reported eight macOS Desktop folder prompts on each launch with Rasta, and none after removing Rasta. The screenshot at 04:25:11 Tehran time shows the macOS Files and Folders prompt. It concerns Desktop folder access.

#### Observed results

- The macOS access log records exactly eight Desktop prompts for the T3 launch shown in the screenshot. It attributes seven requests to T3's Git subprocesses and one to an internal T3 process. macOS rejected the recorded code requirement for T3's Desktop permission even as it recorded approval for individual requests.
- T3 has 16 unarchived workspace entries pointing under Desktop. A read-only disk check found seven directories and nine paths that no longer exist at their recorded locations. A disposable copy of official T3 Code Beta 0.1.11 passed the publisher requirement. A production-staged copy passed strict signature verification and carried the same designated requirement used by Squirrel, but its local signature did not satisfy that publisher requirement.
- The owner removed all T3 projects and observed one Desktop prompt on reopening. Reopening with one project gave five prompts. The installed connection was Rasta 1.1.57 build `e80d4eac-bf0e-442e-a39a-f90f28945cc8`. At 04:58:50 Tehran, the five-prompt startup contained four Git requests and one T3 process request while the server trace showed Git operations in the Desktop workspace for `bale-quran-bot`. After that project was removed, the active project count returned to zero.
- The one-prompt startup at 04:59:10 was a Git process. Its time matched the `StorageCleanup.checkpointRepository` span for `TrustList` under Desktop, as did three prior one-prompt startups. The installed server runs this checkpoint scan for removed threads, separately from worktree cleanup. The production query, repeated read-only, found six eligible TrustList thread entries. This explains why an empty project list still leaves a repository to inspect at startup.
- The current installer cannot restore the original publisher's signing identity on a modified bundle. The existing Squirrel regression documents why changing the designated requirement to an ad hoc code hash rejected genuine official updates. The investigation used the installed host in read-only mode and staged a disposable copy.
- The accepted Keychain fixes are recorded below. A complete vendor bundle replacement requires Library recovery and the owner's Launch approval for the new Rasta installation. A new patched hash can require a new Keychain grant. The Desktop folder issue reproduced across repeated launches of the same build.

#### Approaches reviewed

- Test an active project outside Desktop while keeping the existing app and panel. This could reduce project-related Desktop requests. Startup can still inspect Desktop repositories referenced by old checkpoint records, as the TrustList trace showed. A launch with an outside workspace was not tested.
- Keep Git and checkpoint operations in T3's official background service while the Rasta-enabled desktop app runs as a client. This remains unverified for Desktop workspaces and for reusing one narrowly scoped macOS grant across service updates. [T3 client mode](https://github.com/pingdotgg/t3code/blob/main/docs/user/remote-access.md#using-the-desktop-app-as-a-remote-only) · [Service permissions](https://github.com/pingdotgg/t3code/blob/main/docs/user/background-service.md#troubleshooting)
- Add a supported panel slot and response-direction control in publisher-signed T3. This is the route that preserves the official app identity and updater while retaining the full Rasta experience. The installed stock version has no verified renderer extension for these actions. The upstream proposal for plugins with panels and styles was closed without merging. [Upstream plugin proposal](https://github.com/pingdotgg/t3code/pull/33606)
- Maintain a separately signed build with its own updater. This was discussed as a different distribution model. It would require a separate maintenance and update workflow and departs from the requirement to retain T3's official updater.
- Verified a possible fallback for basic reading. The installed T3 renderer includes the Custom CSS theme editor documented by T3. With the publisher-signed app restored, a theme can use `unicode-bidi: plaintext` and `text-align: start` on chat paragraphs, user message bodies, and the composer. Chromium and WebKit fixtures matched the installed selectors and aligned Persian right, English and code left. Mixed text follows the first strong character. Native theme application and continuation through a real vendor update are pending. The theme provides basic RTL and leaves the Rasta panel controls outside its scope.
- The publisher-signed T3 Code 0.1.11 CLI published and selected an RTL theme in an isolated profile, then restored the previous theme through the same CLI. The previous theme file and unrelated settings were preserved. This verified automatic theme selection as a fallback for basic RTL. [T3 Code theme documentation](https://github.com/pingdotgg/t3code/blob/main/docs/user/appearance.md#environment-themes)

#### Owner decision and acceptance

- Owner decision. Keep the full Rasta panel and per-message direction controls inside T3. Install from Library without requiring users to copy CSS or edit T3 settings. Keep this as the release criterion for the T3 connection.
- Acceptance for a complete fix. Preserve the existing T3 workspaces, official updater and full Rasta controls. With a Desktop workspace, accept at most one Desktop permission request for the app's identity and verify zero repeat requests on subsequent launches from Dock and Finder. Repeat after an official update and record Keychain authorization separately.
- Upstream discussion draft. **Support a reading panel and per-response text direction in signed T3 desktop builds.** Rasta offers a reading panel with RTL, typography, and explicit direction overrides for individual responses. Could T3 provide a supported panel slot and a per-message direction action for an opt-in reading integration on desktop? The host should render the chosen direction and leave code blocks left-to-right. This would let us distribute the integration through Rasta Library while preserving T3's publisher signature, official updater and macOS folder permissions.

#### References and reproduction evidence

- [Apple's Desktop folder permission documentation](https://developer.apple.com/documentation/bundleresources/information-property-list/nsdesktopfolderusagedescription) · [Apple's designated requirement documentation](https://developer.apple.com/documentation/technotes/tn3127-inside-code-signing-requirements/) · [Files and Folders settings](https://support.apple.com/guide/mac-help/control-access-to-files-and-folders-on-mac-mchld5a35146/mac).
- [T3 project archive and cleanup documentation](https://github.com/pingdotgg/t3code/blob/main/docs/user/project-settings.md) · [Rasta's T3 updater signature regression](docs/t3-vendor-updater-signature.md) · [Squirrel signature verification](https://github.com/Squirrel/Squirrel.Mac/blob/main/Squirrel/SQRLCodeSignature.m).
- Local evidence can be located in macOS `tccd` logs for `kTCCServiceSystemPolicyDesktopFolder` and `com.t3tools.t3code` at 04:25:00–04:25:40 and 04:58:00–04:59:12 Tehran on November 22, 2026. Match `AUTHREQ_PROMPTING` with `AUTHREQ_ATTRIBUTION` and correlate the timestamps with Git spans in T3's `~/.t3/userdata/logs/server.trace.ndjson` and its rotated logs. Workspace and checkpoint counts came from read-only queries of `~/.t3/userdata/statev2.sqlite`. The logs and database stay local.
- The last native test used [Rasta 1.1.57 local test build 04:29](dist/local-native/1.1.57-20261122-042905/Rasta-Local-Test-1.1.57-darwin-arm64-20261122-042905.dmg). The eight-prompt screenshot is recorded at 04:25:11. The app and its permissions were observed read-only during the investigation.

### Authorize ZCode's credential encryption item

The owner confirmed that the repeated authorization prompt is resolved in ZCode. The official updater and recovery check is pending. The 04:25 owner screenshot identified the repeated prompt as `ZCode Credential Encryption`. The ZCode 3.18.2 ASAR declares that exact service and derives the account name. The previous lookup was limited to Electron Safe Storage.

- The package tool queries ZCode's exact service for item references in the login keychain. The existing publisher requirement and staged signature checks still apply to each grant, which is scoped to the prepared app's identifier and code hash. Library requests authorization after the owner selects Launch and before it requests that the host quit.
- A read-only regression probe found zero ZCode items with the previous lookup and one with the corrected lookup. Its decrypt ACL already grants the official ZCode publisher access. T3 Code and Claude each retained their one existing item and verified publisher grant in the same probe.
- All 215 unit tests, the English-copy check, the manager type check and the Intel package-tool type check passed. Chromium and WebKit verified that the simulated ZCode installation waits for Launch, shows authorization and completes.
- Signed local candidate. The Apple Silicon image is `dist/local-native/1.1.57-20261122-042905/Rasta-Local-Test-1.1.57-darwin-arm64-20261122-042905.dmg`, build ID `e80d4eac-bf0e-442e-a39a-f90f28945cc8`, SHA-256 `a59466167b2a812051e5136e4ffaf8503891b860104a0425ddbe781c6e415f68`. It retains Rasta version `1.1.57` and uses the local working source on `develop` at `55c7bbe`.
- DMG verification. The disk image, manager signature and self-test passed. The builder verified all eight bundled packages. From a separate read-only mount, Library offered this build over the installed 04:13 ZCode connection, replaced the earlier verified test package in isolated cache, and verified the new signed helper containing the exact credential service. The candidate passed compatibility on ZCode 3.18.2 and carries the manager's shared panel.
- Owner acceptance. On November 22 at 04:34 Tehran time, the owner reported that the ZCode authorization issue was resolved. Library detected Rasta 1.1.57 build `e80d4eac-bf0e-442e-a39a-f90f28945cc8` installed in ZCode 3.18.2 build 3.18.2.10443. The owner's report confirms the targeted prompt fix. Record the official ZCode updater and subsequent Library recovery separately.

### Correct the Safe Storage account lookup before Launch

Native reopening passed for T3 Code and Claude in owner testing. The later ZCode result is recorded above. The official updater check remains pending for each host. The older T3 installer generated a code hash requirement tied to its patched build. Commit `63dd8a4` retained the publisher requirement to restore official updates through Squirrel, and `dae0441` extended that behavior to the desktop adapters. The locally signed bundle cannot satisfy the original publisher requirement, so a Keychain grant that stores that requirement cannot authorize the patched binary on later launches.

- The 03:41 and 03:42 Tehran security logs recorded repeated prompts for Claude and T3 Code after installing Rasta. The earlier ZCode logs also recorded repeated prompts. The authorization helper used only the unsuffixed account name, while the installed T3 Code and Claude Safe Storage items use accounts ending in ` Key`. The helper skipped both items on lookup and let installation continue.
- The package tool now checks both exact account names under each host's fixed service name and retains the publisher check before adding any grant for the prepared build. A read-only native probe reproduced zero matches for T3 Code and Claude with the previous lookup and found one each with the correction. Both items passed the production check for an existing publisher grant and a single decrypt entry. Neither lookup matched an item for ZCode 3.18.2 in the current login keychain. A metadata-only check found no Safe Storage item carrying ZCode's publisher requirement.
- Apple Silicon and Intel package-tool type checks, 33 focused signing, worker and desktop tests, and the English-copy check passed. These checks used read-only access to the installed apps and their Keychain permissions.
- Signed local candidate. The Apple Silicon DMG uses the working source on `develop` at `55c7bbe` and retains Rasta version `1.1.57`. The artifact is `dist/local-native/1.1.57-20261122-041311/Rasta-Local-Test-1.1.57-darwin-arm64-20261122-041311.dmg`, build ID `65e714dc-6b00-42a8-a67e-68d6e1a4abc5`, SHA-256 `afa418322d76d8dbbc7c509775635a455f6ff5c580953105cae1c16053d1f803`.
- Candidate verification. All 215 unit tests, the English-copy check, manager self-test, DMG verification and strict app signature verification passed. The builder verified all eight embedded packages. In an independent read-only mount, Library replaced the verified previous-build cache with this same-version candidate for T3 Code 0.1.11, Claude 6.28899.6 and ZCode 3.18.2. Each passed compatibility and package-helper signature checks and matched the manager's shared panel. Native authorization and installation still require the owner's Launch and verification.
- Baseline used for the `20261122-041311` test. The verified `20261122-033446` local test DMG was provided for installing the earlier connections from Library before using Prepare test build in the candidate.
- Owner acceptance for reopening. The owner tested T3 Code and Claude from both Dock and Finder. Each requested authorization only once and Rasta worked. ZCode still requested authorization on every launch. The installed ZCode receipt identifies the 04:13 candidate, and the macOS security log records four ZCode prompts from 04:20:03 to 04:20:42 Tehran time.
- Acceptance for each host. Update from the previous installed connection in Library and select Launch. Complete any macOS authorization, then quit and reopen twice from Dock and Finder. Verify preserved sign-in, RTL, and no repeat prompt. Verify the official host updater separately. If ZCode prompts, record the exact item name shown and confirm that the item belongs to ZCode before changing the host lookup.

### Restore correct Library status for Claude and T3 Code

Status is in review for native acceptance in a future test build. The owner removed the connections and replaced the Rasta 1.1.57 manager with local build `77f419c1-d4ec-4a1d-8133-a9787eb8adba`. The installed bundle and ASAR agree on Claude `6.28899.6` and T3 Code `0.1.11`. The installed manager currently reports both connections complete at Rasta `1.1.57`.

#### Claude first installation

- The screenshot shows a failure before preparation resumed. The successful retry replaced the earlier failure record, so its originating error could not be recovered. A fixture reproduced the same message with a failed first-install record from the previous local build. Library now ignores obsolete failures based on build identity and preserves failures from the current attempt.
- Acceptance. After removing the connection and replacing the test manager, open Claude's Installation tab. It should offer Install Rasta. Starting it should show Finding Rasta for Claude and wait for an explicit Launch. The fixture verified old and current records, including a failed download with no worker. Chromium and WebKit verified the fresh dialog and preparation flow.

#### T3 Code after Launch

- macOS recorded T3 reopening at 03:16:35 Tehran time, before the screenshot. The next job recorded `initialInstall: false`, confirming that the first job had committed the installation. The second job overwrote the first job's final status. Library now follows the approved job through startup even if the Launch reply is unsuccessful. If the app is installed after a worker error, Library can confirm completion from that installation's renderer receipt. When the same preparation still awaits approval, Library offers Retry Launch.
- Acceptance. Choose Launch once. The Library dialog should show installation, startup checking and then the installed version with Reading available. It should never return to Prepare after confirmed startup. Chromium and WebKit verified an unsuccessful reply before approval, a late failure reply during reopening, and completion without a Prepare button. Service tests verified a saved approval and rejected renderer evidence from the previous installation or another app.

All 215 serial unit tests, the manager browser suite, the English-copy check, TypeScript and the manager UI build passed. The [simulated Library](http://127.0.0.1:5173/) is available for review. Native acceptance of the source changes remains pending.

#### Signed local test installer

- Built from the working source on `develop` at `55c7bbe` with Rasta version `1.1.57` and build ID `e6a0ec0a-b4c8-4c8b-a0ef-0321a5590556`. The Apple Silicon image is `dist/local-native/1.1.57-20261122-033446/Rasta-Local-Test-1.1.57-darwin-arm64-20261122-033446.dmg`. Its SHA-256 is `06a8acd52dc28963bca0f180a0f70b37dddbe1d619ddd456560bea0ceb8199ce`.
- The native manager self-test, verification for all eight embedded packages, DMG checksum and strict app signature passed. On the mounted DMG, Library verified the Claude package `1e998c9a509dc5d9ad253651e8aa7828d609a9d749ad5b2f60ecee10243d9022` and T3 package `e60a0c9dad387af4dafe7ea8148cbfc6d92283c4912abbbd811f9eff4f21acfa`. Both passed compatibility checks on the detected host versions. All 19 focused service tests, the English-copy check and both browser regressions passed again.
- Both hosts currently offer a first installation. Use this image to test Claude's fresh state and T3's Launch completion. For a separate update test, install the previous test build from the verified `20261122-030715` image through Library, then open the new image and use Prepare test build on that installed connection. The owner performs Launch and records acceptance for each host.

Reusable guidance. Updated crafted-shadcn-ui to check background operation status before displaying a failed request reply. The skill passed validation and the portable ZIP and manifest were exported at `1.0.81`.

### Pause Force RTL and Shift+2 when Enable RTL is off

The owner approved one rule for all hosts and keeping each saved choice when Enable RTL is toggled. Status is in review for installed-host acceptance.

- Acceptance. Turning off Enable RTL disables both dependent switches in Library and the in-app panel and stops both behaviors in the host. The disabled switches show the saved choices. Enabling RTL again makes the switches usable and reapplies those choices without restarting the host.
- Verification. The previous code failed the rendered Library and native Gemini regressions. The isolated Electron checks toggled RTL off and back on with both choices saved as enabled in Codex, T3 Code, Antigravity, Claude, OpenCode, ZCode and Grok Bot. They checked actual computed direction and whether Shift+2 was intercepted and inserted an at sign. The native Gemini fixture exercised Library writes against both TextKit versions, verified the open panel updates, checked the original English text styling during the pause and verified Shift+2 was passed through. The shared browser panel also exercises a mixed pair of saved choices, attempts to click the disabled rows, and checks restoration.
- Results. The Gemini suite, the seven Electron integrations, the Library browser suite, the host panel suite in Chromium and WebKit, all 212 unit tests, the shared panel build with TypeScript, and the language guard passed. A separate Chromium and WebKit check opened the panel with Enable RTL already off and both dependent choices saved on, then verified both became enabled when RTL was turned back on.
- Test installer. `dist/local-native/1.1.57-20261122-030715/Rasta-Local-Test-1.1.57-darwin-arm64-20261122-030715.dmg` is a signed local Apple Silicon build from the working source on `develop` at `55c7bbe`. It retains Rasta version `1.1.57` and has build ID `77f419c1-d4ec-4a1d-8133-a9787eb8adba` and SHA-256 `1a097c3d89a8a386a7758601a45944f881a6f382e1c0a37cf2fe60f596b2c50f`.
- Installer verification. The manager self-test, DMG checksum and strict signature passed. Library in the read-only image offered the candidate over Rasta 1.1.57 in Codex, T3 Code, Antigravity, Claude, OpenCode, ZCode and Gemini. It also offered an initial connection for Grok Bot. Library verified and unpacked all eight signed packages in isolated state. Their shared panel and host source matched the tested files, and each package passed its detected host compatibility check.
- Installed-host check. Open the manager from this DMG and choose **Library → Gemini → Installation → Prepare test build → Launch**. In Gemini, select both dependent options, turn Enable RTL off, and check an English response and Shift+2 in the composer before and after turning it back on. Record manual Launch and acceptance per host.
- Owner check. Open the [simulated host panel](http://127.0.0.1:5173/panel-preview), turn on Force RTL and leave Shift+2 off, then turn Enable RTL off and back on. Both child switches should be disabled while RTL is off and retain their saved values. The [simulated Library](http://127.0.0.1:5173/) exposes the same settings.
- Reusable skill. Updated and validated crafted-shadcn-ui and refreshed its portable ZIP with guidance for controls that pause dependent features while preserving their selections.

### Fix Close hover in Gemini's native panel

The owner confirmed Close hover now works. The earlier test build lacked hover. The rest of the manual Library and Launch checklist was not separately reported.

- Acceptance. Pointer movement over Close in the native Gemini window changes the button fill. Moving away restores the previous fill, and clicking Close dismisses the panel. The window's prior mouse-move setting is restored on dismissal.
- Verification. The previous bundle failed a regression that sends mouse movement through a disposable AppKit window to the embedded WebKit panel. Enabling mouse-move delivery alone still failed. Forwarding the position from the open Gemini overlay passed in both native fixture configurations, including pointer exit and dismissal. The full Gemini suite, Chromium and WebKit panel suites, 212 unit tests and the language guard passed.
- Artifact. The signed Apple Silicon image is `dist/local-native/1.1.57-20261122-024842/Rasta-Local-Test-1.1.57-darwin-arm64-20261122-024842.dmg`, build ID `912f776c-8d18-4c7b-ae09-a7bdde7124fe`, SHA-256 `f2ccbb5feba6d7555e52fc6176e9fd399e76b275718c64f1af63870887ee6182`. The manager self-test, image checksum and strict signatures passed. The mounted image offered the new build over installed Rasta 1.1.57 on Gemini 1.147.6.1557. Library verified and unpacked the Gemini package in isolated state and its panel files matched the tested source. The builder verified all eight embedded connection packages.
- Owner check. Open Rasta.app from this DMG and choose **Library → Gemini → Installation → Prepare test build → Launch**. Open the panel, move onto and away from Close, and click it to dismiss.
- Reusable skill. Updated crafted-shadcn-ui to check pointer movement through the native window for embedded panels. Validated the skill and refreshed the portable ZIP and manifest.

### Deliver the Gemini direction control and panel Close fixes

Status is in review for native acceptance. The Apple Silicon DMG was built from local `develop` at `55c7bbe` with the current working changes. It retains version `1.1.57` and includes the fixed direction control in Gemini and the Close hover fill in the shared panel.

- Artifact. `dist/local-native/1.1.57-20261122-024109/Rasta-Local-Test-1.1.57-darwin-arm64-20261122-024109.dmg` uses local build ID `862e91a3-e9fd-4d02-ac36-896746783f71` and SHA-256 `665c46bc2767091ccd0c59c4b8d81880457af5a219b9b14614bb156fe3192b04`.
- Verification. Language checks, 212 serial unit tests, the native Gemini suite, and the shared panel smoke tests in Chromium and WebKit passed. The native manager self-test, DMG checksum and strict app signature passed. Library on the read-only image verified and unpacked all eight signed packages in isolated state. It offered this build over the installed Gemini and T3 Code connections at Rasta 1.1.57. The detected host versions, including Gemini 1.147.6.1557 and T3 Code 0.1.11, passed compatibility checks.
- Owner check. Open Rasta.app from the DMG and choose **Library → Gemini → Installation → Prepare test build → Launch**. Confirm that Library displays 1.1.57 and Gemini opens. With Enable RTL on and Force RTL off, move the pointer across lines of a multiline response and verify that the direction control stays beside the first line. In the host panel, verify that Close shows a hover fill and dismisses the panel.

### Keep the Gemini response direction button in place

Status is in review for live Gemini acceptance through Library and Launch.

- Acceptance. With Enable RTL on and Force RTL off, hover across multiple lines of one response. Its direction button stays beside the first line and clears the text. The button hides when both edges are occupied and still changes only the selected response.
- Verification. The new regression reproduced movement between lines before the fix. The isolated native fixture passed in TextKit 1 and 2 after the change, including hit testing, narrow-width hiding, direction toggle and Force RTL precedence. The full Gemini suite and language guard passed.
- Owner check. In a future signed test build, open a multiline response in Gemini and move the pointer from its first line to lower lines, then onto the button and click it. Try a narrow window to check that the button clears the text.

### Restore the Close hover state in the shared host panel

Status is in review for owner feedback. The panel gives the Close hover fill priority over the filled keyboard focus state, with system focus colors preserved.

- Acceptance. The Close button has a visible hover fill in light and dark appearances. Moving away restores its previous state, and clicking it dismisses the panel.
- Verification. Chromium and WebKit verified the hover and focus fills in both appearances, with normal and reduced motion. A Chromium forced-colors check confirmed that the system focus fill survives hover and clicking Close dismisses the panel. The shared panel build, TypeScript and language guard passed.
- Owner check. Open the Rasta launcher in the [simulated host panel](http://127.0.0.1:5173/panel-preview), move onto and off Close, then use Switch appearance and repeat.
- Reusable skill. Updated crafted-shadcn-ui to cover hover while a Close button retains keyboard focus. Validated the skill and verified its exported ZIP and manifest.

### Deliver the Force RTL, Gemini hover and update cleanup fixes

Status is in review for native Library and Launch acceptance. The signed local DMG uses the working source on `develop` at `55c7bbe`. It retains version 1.1.57 and embeds all eight signed Library packages.

- Artifact. `dist/local-native/1.1.57-20261122-021924/Rasta-Local-Test-1.1.57-darwin-arm64-20261122-021924.dmg` has build ID `e083e95b-1639-4596-b32b-982140ef0877` and SHA-256 `f4c10f08744733fb7d8dadafbc2499b0916b3a5690bf284ea5453c59d5017686`.
- Verification. The language guard, 212 serial unit tests, seven isolated Electron hosts, both native Gemini fixtures and the installer worker fixture passed. The native manager self-test, disk image checksum and strict signature passed. Library on the mounted image verified and unpacked all eight packages in isolated state and reported compatibility for all eight detected host versions. The installed Codex connection at 1.1.57 offered the new local build.
- Owner check. Open Rasta from the DMG. In Library, select the host, open Installation, prepare the test build and choose Launch. Check that Force RTL temporarily overrides a previous per-response direction, Gemini's hover control clears the response text, and an upgraded connection keeps its vendor backup while removing superseded runtime snapshots. Manager self-update cleanup has separate automated coverage and awaits native acceptance.

### Keep the Gemini direction button clear of response text

Status is in review for native Library and Launch acceptance. The owner reported that the hover control covered Persian response text in Gemini. The installed Gemini bundle reports 1.147.6.1557 with Rasta 1.1.57.

- Acceptance. Hover reveals the control only where its full bounds clear rendered chat text. The pointer can move from the response to the control and toggle the response. At widths where both edges are occupied, the text remains unobstructed.
- Implementation. The native overlay uses the TextKit line bounds in the control's vertical band and limits placement to the visible text view. It tries the right edge, then the left edge. The current reading settings and individual response choices use the existing handlers.
- Verification. The native fixture passed in TextKit 1 and 2. The control moved to the free left edge of the RTL response, the original text still received the pointer hit, and the control remained clickable. At 54 points, the control stayed hidden while the pointer was over the response. The SwiftUI fixture, all 13 focused unit tests and the language check passed.
- Owner check. After Library and Launch in a signed test build, hover over a Persian response aligned to the right, then move to the control and click it. Resize Gemini and repeat with wrapped text. The button and text should remain separately clickable.

### Give Force RTL priority over per-response direction

Status is in review for preview and native acceptance. The owner confirmed that the direction button appears in the latest T3 test build. The installed T3 bundle and ASAR report 0.1.11, with Rasta 1.1.57. Its renderer consults the saved per-response direction before applying Force RTL.

- Acceptance. With Enable RTL on, Force RTL applies to responses with a saved left-to-right choice. Per-response controls are hidden while Force RTL is on. Turning it off restores the previous choices and controls without requiring a reload or deleting saved directions.
- Verification. The browser regression failed on the saved left-to-right response before the fix. After the fix, the T3 Electron fixture passed the actual panel switch and response toggle sequence. The shared direction smoke passed with reload and settings persistence. The Codex Electron fixture, T3 design test with installed ASAR CSS, and the simulated T3 panel flow in Chromium and WebKit passed. The Gemini fixture confirmed the same precedence and restoration in TextKit 1 and 2. All 209 serial unit tests, the language check and manager TypeScript passed.
- Cross-host follow-up. Added the saved LTR, Force RTL on, then Force RTL off sequence to the isolated Antigravity, Claude, OpenCode, ZCode and Grok Bot Electron checks. All five passed, including restoration of the left alignment and the control. Codex and T3 Electron, the shared browser regression and the two Gemini text layouts passed again. The installed apps still await validation through Library and Launch when a signed candidate is requested.
- Owner check. In the [simulated T3 conversation](http://127.0.0.1:5173/?preview=message-directions&host=t3), hover over the response and switch it to left-to-right. Open the Rasta panel and turn Force RTL on, then off. The response should return to the previously selected direction. Repeat after Library and Launch when a signed test build is requested.

### Show host panel errors in toasts and restrict font selection

Status is in review for the owner’s macOS picker check.

- Acceptance. Add font allows only TTF and OTF in the desktop chooser. A rejected file shows its name and reason in a toast, with the reading controls still in place. Cancel returns focus to Font without changing the selected face.
- Verification. Chromium and WebKit forced an unsupported WOFF through the simulated chooser and verified one error toast, no inline alert and the existing selected face. Isolated Codex and T3 Electron fixtures asserted the native filter and verified that a corrupt TTF preserved the selected face and showed only the toast with the service's error message. They also verified valid import, cancellation, persistence, removal and rendered glyphs. The fixtures simulated the operating system's dialog response. All 209 unit tests, the language guard, manager TypeScript and Swift type checks, four other desktop Electron fixtures, the Antigravity fixture and the Gemini native fixture passed.
- Owner check. Open the [simulated T3 panel](http://127.0.0.1:5173/panel-preview?host=t3) to review Typography and Add font. In a native candidate, open the same menu and confirm a WOFF cannot be selected, then select a damaged TTF and confirm the error appears only in the toast. The browser preview uses the browser chooser.

### Deliver the hover and T3 route fixes in a signed local test build

Status is in review for native Library and Launch acceptance. The test DMG includes the hover behavior across all eight hosts, the T3 fragment route fix and the Gemini 1.147.6.1557 reading fix. It uses the previous test version 1.1.57 with a distinct local build ID and an embedded signed feed.

- Artifact. `dist/local-native/1.1.57-20261122-015140/Rasta-Local-Test-1.1.57-darwin-arm64-20261122-015140.dmg` has build ID `2ae8ca01-a824-4fa4-ad6d-48606aa8bf94` and SHA-256 `8e2a7f87800cb741e3a1d84a0b60eab2adc71cd4e8b245e45d7f8be4fc5dc548`. The build used the local `develop` working source at `55c7bbe`.
- Verification. The language guard, 208 serial unit tests, Codex and T3 CSS checks, all seven isolated Electron hosts, and both Gemini fixtures passed. The native manager self-test, disk image checksum, and strict app signature passed. Library from the mounted DMG verified and unpacked all eight signed packages in isolated state. It matched their build IDs and shared panel bytes to the candidate and accepted the detected host versions, including T3 Code 0.1.11 and Gemini 1.147.6.1557. The read-only Library scan at delivery reported no active connection on any detected host.
- Owner check. Open Rasta.app from the DMG. In Library, open a host's Installation tab, use its install or test-build action, and choose Launch. Open a conversation with RTL enabled, hover each of two responses, change one response's direction, then move the pointer away. The button should hide while the new direction remains after reopening the conversation. Record the version displayed and the host's launch result individually.

### Recognize T3 desktop conversation routes

Status is in review for native Library acceptance. The owner confirmed that Rasta 1.1.57 was installed in T3 Code 0.1.11 and that direction buttons were still missing. The installed ASAR contains the direction control, the renderer reported ready and RTL was enabled. The active desktop conversation uses `t3code://app/#/environment/thread`. The adapter previously read only the pathname and did not attach a button in that conversation.

- Verification. The isolated Electron test reproduced zero controls using the installed router's address format. With the fix it finds the button below the assistant reply, switches direction in both directions, restores the saved choice after reload and revisiting the thread, and removes the control on a settings route. The legacy pathname and new fragment resolve to the same saved message identity. The Codex Electron fixture, all 47 focused tests, and the language check passed.
- Owner check. Use Library to upgrade the existing T3 connection to a signed build containing this change, then choose Launch. With RTL enabled, open an existing conversation and check the direction button below two assistant replies. Change one response, switch threads and return to verify that the override persisted. The installed Rasta 1.1.57 still contains the pathname-only adapter.

### Reveal message direction controls on hover in every host

Status is in review for native Library acceptance. The owner requested that each direction button stay hidden at rest, including after a direction change and after reopening the conversation. Hovering reveals only the control for that response. In Electron hosts, keyboard focus also reveals it.

- Removed the unconditional T3 Code display and the visibility rule for saved choices in the shared Electron control. Gemini hides the control when the pointer leaves the response or the chat overlay.
- Verification. Chromium and WebKit passed hover, pointer exit after switching, keyboard focus and reload in the simulated Codex, T3 Code, Antigravity and ZCode conversations. The message direction smoke passed with the two installed Codex stylesheets, and Electron integration fixtures passed for all seven hosts. The isolated Gemini fixture verified hidden at rest, reveal over a response and hiding after the pointer leaves, in both TextKit modes. All 208 serial unit tests and the language check passed.
- Owner check. Open the [simulated message direction preview](http://127.0.0.1:5173/?preview=message-directions&host=t3). Hover over the response, change direction, and move the pointer away. The button should disappear while the selected alignment remains. In a future Library test build, repeat with two replies in each host.

### Restore reading typography in Gemini 1.147.6.1557

Status is in review for native Library acceptance. Gemini completed Launch with Rasta 1.1.57 build `98caeae4-7dfe-43b2-a634-a9cad5b78c99`. The owner reported that saved settings and the earlier chat and composer fixes appeared to be gone. The installed Gemini build moved both SwiftUI sent-bubble initializer calls. The adapter now supports the verified calls in that build. It also reapplies current typography when Gemini replaces a response or composer storage delegate and supplies new text.

- Verification. The delegate replacement fixture reproduced vendor formatting and an out-of-bounds exception before the fix. The Gemini native suite passed with the fix in both text layout fixtures. It covered sent prompts, streaming responses, the draft, and preference preservation on refresh. The SwiftUI fixture, 208 serial unit tests and language check passed.
- Signed local candidate. `dist/local-native/1.1.57-20261122-014344/Rasta-Local-Test-1.1.57-darwin-arm64-20261122-014344.dmg` retains Rasta 1.1.57, uses build ID `cd8e5bd6-3044-4eef-8316-2247a5b95a93`, and has SHA-256 `87a489d5af4ed023e6c5c293832d2869df75a4141dbfaac8558ffba7cd35d2d8`. The mounted image and app signature passed verification. Library offered the same-version refresh for the installed Gemini connection and verified the signed ZIP `e43e2d96b3dbd169ad6e8891bd149bcd12b96613da94c261d46396cc6a82c854`. An upgrade on a disposable copy of the actual installation preserved original executable data and the exact reading preferences, font selection and custom font bytes.
- Owner check. Open Rasta.app from the new DMG and choose **Library → Gemini → Installation → Prepare test build → Launch**. Verify the installed version, then test a visible sent prompt, a response and a multiline draft with a distinct font and size. Quit and reopen Gemini to confirm that the same selection is retained. The imported font is still on disk and Vazir is currently selected. There is no verified record of the prior selection.

### Explain an installation blocked by low disk space

Status is in review for native acceptance. At 01:40 Tehran time, Library verified the signed Local Test Rasta 1.1.57 package for T3 Code 0.1.11. The worker failed while signing Electron Framework in the staged copy and recorded `No space left on device`. It reported that no installation was committed. The T3 bundle and its ASAR both reported 0.1.11, and the installed bundle passed strict signature verification.

- Recovery. Free space was about 757 MiB after the failure and 5.2 GiB before retry. Repeated preparation through the same installed Library backend reached `ready-to-install`, with Rasta 1.1.57 awaiting the owner's Launch. The installed manager and the 01:31 DMG both carry build ID `98caeae4-7dfe-43b2-a634-a9cad5b78c99`. This retry verifies fresh preparation in that build. Update acceptance from a previous installed connection is pending.
- Local change. The installer classifies filesystem ENOSPC and native command disk-space errors. Library also recognizes matching failures saved by older workers and shows a specific recovery message with the existing retry action. The fix is available in the simulated Library via Preview tools and the Insufficient disk space T3 scenario.
- Verification. All 34 distinct focused installer, Library and T3 tests passed, along with the language check and manager typecheck. Chromium and WebKit verified the new message and explicit Launch after retry in both themes at desktop and narrow sizes. The broader copy smoke test stopped on a page-width assertion in the separate Rasta update scenario.
- Owner check. In the current Rasta app, open Library, then T3 Code, then Installation. Choose Launch and confirm that the card reports Rasta 1.1.57, T3 reopens, and the direction controls work.

### Show the direction button below T3 assistant replies

Historical local candidate. The newer hover requirement supersedes this candidate's always-visible behavior.

Status is in review for native Library acceptance. The installed T3 bundle and ASAR both report `0.1.11`. Library reported Rasta uninstalled after a completed restore and verified the existing signed Local Test offer for Rasta `1.1.57`. With Rasta connected and RTL enabled, the direction button now appears below each T3 assistant reply before pointer hover or keyboard focus.

- Verification. The isolated T3 Electron fixture reproduced an opacity of zero before the fix. After the fix it confirmed footer placement, immediate visibility, switching both ways and persistence across reload. The Codex Electron fixture and message direction smoke test passed. The T3 design smoke test passed with the stylesheet from the installed ASAR. The simulated preview passed in Chromium and WebKit, including keyboard activation and separate preview settings for T3 and Codex. All 207 serial unit tests, the language check and the manager typecheck passed.
- Signed local candidate. `dist/local-native/1.1.57-20261122-013123/Rasta-Local-Test-1.1.57-darwin-arm64-20261122-013123.dmg` uses the working source on `develop` at `55c7bbe`, retains version `1.1.57`, and has local build ID `98caeae4-7dfe-43b2-a634-a9cad5b78c99`. DMG SHA-256 is `d864882d4aff8d6b0df29b10116f3ea5985bdf5a744fb92cf6b62c837c2e41c7`.
- Delivery verification. All 207 serial unit tests, the language check, the T3 Electron fixture, the design test with the installed T3 stylesheet, and the message direction smoke test passed again. The native manager self-test and signed Library package checks passed. The exact DMG passed image and strict app signature verification. Library in the mounted image verified and unpacked the T3 package with isolated state. The runtime matched the direction fix byte for byte and accepted the installed T3 Code 0.1.11. Its Library ZIP SHA-256 is `18d46921aac968ce5f67cb0bf96f933bd80ce47ca430c755f4e7fa3025074670`.
- Owner check. T3 has no active Rasta connection at delivery. Use the previous signed Local Test feed in `/Applications/Rasta.app` to install the verified 1.1.57 baseline through T3's Installation tab and choose Launch. Quit the previous Rasta manager and open Rasta.app from the new DMG. In T3's Installation tab, choose **Prepare test build**, then **Launch**. Confirm the card shows the installed version and T3 opens. Enable RTL in a conversation with two assistant replies. Both buttons should appear at rest. Switch one reply, reopen the conversation and verify that its direction persisted independently.
- Simulated preview. Open http://127.0.0.1:5173/?preview=message-directions&host=t3.

### Let Gemini install after its main app quits

Status is in review for native Library acceptance in a future test build. On Gemini `1.147.6.1557` with Rasta `1.1.57`, the Library worker recorded `app-quit-failed` after Launch and reported that no installation was committed. The main process had exited. The WidgetKit extension remained running and the worker counted it as part of the open app.

- Verification. A disposable process fixture reproduced the failure with the exact widget executable path. The corrected check still blocks while the main Gemini executable runs. A read-only check against the installed bundle found no blocking processes with the widget, launcher and crash reporter still alive. All 34 focused tests and both language checks passed.
- Owner check. In a signed test build containing the fix, prepare Gemini in Library and choose Launch while Gemini is open. With the widget still active, verify that installation finishes, Library reports the installed Rasta version and Gemini reopens with working reading controls.

### Prevent the installed status from flashing after removal

Status is in review for native acceptance. Library reads the restore result before scanning the app. A restore that completes during the scan stays in progress for that poll. The next poll shows the restored app as Rasta not installed.

- Verification. A Claude worker fixture finished restoration during discovery and reproduced the contradictory snapshot before the fix. It passed after the change, as did all 17 manager and uninstall tests, the English-copy check, and the manager typecheck. Chromium and WebKit recorded Claude's exact card sequence from Rasta installed through Removing Rasta to Rasta not installed, then verified individual and bulk removal.
- Owner check. In the simulated Library at http://127.0.0.1:5173/?preview=local-test, remove Rasta from the Claude card and watch its status. The current native DMG predates this correction.
- Reusable design guidance. Updated crafted-shadcn-ui to pair a terminal result with the next saved-state read when those arrive separately. Validated the skill and exported its ZIP and manifest.

### Deliver the Keychain authorization test build

Status is in review for native acceptance. The Apple Silicon DMG uses the current working source on `develop` at `55c7bbe`. It retains Rasta version `1.1.57` and has local build ID `40a7c3f5-18a1-4538-a702-d8991edaf2ab`.

- Artifact: `dist/local-native/1.1.57-20261122-002150/Rasta-Local-Test-1.1.57-darwin-arm64-20261122-002150.dmg`.
- SHA-256: `86da8e6863ac6e9074ef206f69f1deecc779000ff074aff4ad28eb4aa310e2bd`.
- Verification: all 205 serial unit tests and the language check passed. The native manager self-test passed, and Library validated all eight locally signed packages. An independent read-only mount passed disk image and strict code signature verification. The mounted Library offered and verified T3, Claude and ZCode under isolated state. Each contained the current signed Keychain helper, the authorization phase and the same shared panel as the manager.
- Owner check: open Rasta.app from this DMG. In Library, use the Installation tab to prepare T3, Claude and ZCode and choose Launch for each. If macOS prompts, authorize the prepared app. Quit and reopen each app from Dock and Finder, check RTL and sign-in, and verify whether the prompt returns. Check the official updater in each host. Native acceptance remains pending and the local test feed was not published.

### Evaluate a permanent Keychain fix for T3, Claude, and ZCode

Status is in review for native acceptance. The owner requires ordinary launch from Dock and Finder with working RTL, no recurring Safe Storage prompt, and official updates for each app. The installed T3 Code (Beta) `0.1.11`, Claude `6.28899.6`, and ZCode `3.18.2` pass official publisher verification.

- Library now requests authorization after explicit Launch and before quitting or replacing the host. The package tool verifies the official source, the prepared bundle, and the retained updater requirement. It adds a requirement for only the staged identifier and code directory hash to the existing app's Safe Storage item. It leaves the vendor grant and other entries intact. An identical hash skips the write. The same macOS approval may be required for a later patched build.
- The production ACL logic passed on an existing synthetic Keychain item. Two fresh processes using the exact signed executable read the item, and a separate executable with the same identifier was denied. Reauthorizing the same hash was idempotent. The fixture used a disposable item with a test owner policy, so SecurityAgent interaction on the user's real login Keychain remains unverified. The test keychains were deleted, and the user Keychain search list was checked afterward.
- Staging disposable copies of all three actual vendor bundles preserved their designated requirements and vendor ASAR data. The publisher requirement accepted each official bundle and denied its locally signed copy. The exact hash requirement accepted the matching staged copy and denied its vendor original.
- The worker regression checks that denial precedes any quit or replacement and that success proceeds in order through Launch, authorization, quit, commit, and reopen. All 39 focused installer tests passed, as did the desktop Electron smoke tests, T3 RTL fixture, Chromium and WebKit installer preview, English-copy check, manager typecheck, Apple Silicon tool build and Intel tool typecheck. The installed apps, real Keychain items, and feeds were left untouched.
- Owner acceptance for each app: install or update through Library and choose Launch. Approve the macOS prompt if shown, then quit and open the app from Dock and Finder. Confirm sign-in, RTL and no repeat prompt. Install an official update through the host updater, verify it opens, then recover Rasta in Library and repeat both direct launches.

Earlier exploration verified RTL over an inherited Electron pipe in a disposable fixture. The owner declined that approach because it requires each session to start from Library.

## 21 November 2026

### Show removal status on Library cards

Status is in review in the local preview. A card shows Removal queued or Removing Rasta while its connection is in the removal queue or being removed. View removal opens the current stage, and Install Rasta returns after successful removal.

- Verification. Chromium in light appearance and WebKit in dark appearance passed removal from an individual card, cancellation and focus return, queued and active bulk removal after closing Settings, and a fresh installation action after completion and reload. The 16 manager and removal unit tests, English-copy check, and manager UI build passed.
- Owner check. Open the simulated Library at http://127.0.0.1:5173/, select the trash action on an installed card, and confirm. For the queue, use Review removal in Settings and close the progress dialog and Settings while the simulated removal runs. Native acceptance is pending.
- Reusable design guidance. Added a rule to show pending work directly on the item card that opens it. The crafted-shadcn-ui validator and portable export passed.

### Apply reading defaults on first Launch in every Library host

Status is in review for owner verification in a signed test build. A fresh connection starts active with bundled Vazir at 16 px, Comfortable spacing, Enable RTL on and Force RTL off. A fresh installation writes its reading settings before opening the app, so old renderer storage cannot restore the previous setup. Existing saved choices take precedence and remain independent across hosts.

- Verification. All 204 serial unit tests passed. The Library preference contract checks all eight connections. A disposable installer fixture verifies cancellation, explicit approval, settings saved before reopening, and preservation of customized settings. The panel build, language check, manager smoke, and isolated desktop, Antigravity and Gemini integration fixtures passed. Chromium and WebKit verified simulated T3 Launch and checked that the panel uses the new defaults when the renderer has stale settings.
- Owner check. After a signed test build is prepared, install a new Library connection and select Launch. In the host's Rasta panel, verify both Reading switches and the three Typography values. Repeat for each host being accepted.

### Keep the reading panel open when fonts change

Status is in review for native acceptance. WebKit reproduced the reported closure when the simulated host restored focus to its composer as font removal completed. The shared panel and Library keep the parent dialog open through the file chooser, the removal confirmation, and the return of focus to Font. Closing the confirmation or chooser restores ordinary dismissal, and leaving the host chat still closes the panel.

- Verification: the Chromium and WebKit panel suite passed with host focus restoration during import and removal. The Chromium Library suite passed batch import, removal retry, fallback, and dismissal. A focused WebKit Library check passed import, removal, return to Font, and explicit close. An additional WebKit run reached the separate Library card focus check after closing the entire connection dialog and timed out there. The Codex and T3 Electron fixtures passed import, cancellation, and removal from the panel. The Claude, OpenCode, ZCode, Grokbot, Antigravity, and Gemini integration fixtures, shared panel build, 203 serial unit tests, and English-copy check passed.
- Owner check: in Typography, add a TTF or OTF, then remove it and verify the panel and Typography stay open after each operation. The simulated preview is at http://127.0.0.1:5173/panel-preview. Native acceptance remains pending.

### Investigate recurring Keychain prompts after Rasta installation

Status is open. After installation from the local Rasta 1.1.57 test build, the owner reported a Safe Storage prompt on launch in T3 Code (Beta), Claude, and ZCode. The macOS security log records another prompt after an **Always Allow** approval for each of the three apps. It records the official publisher requirement on the access lists, and each installed app retains that requirement for vendor updates while carrying an ad hoc signature that fails it.

- Verified on T3 Code (Beta) `0.1.11` build `0.1.11`, Claude `6.28899.6` build `6.28899.6`, and ZCode `3.18.2` build `3.18.2.10443`. Each actual ASAR matches its Rasta installation receipt. Each installed bundle passes strict local signature verification and fails the retained publisher requirement. Each saved original passes strict verification against its publisher and matches its installed version.
- All three bundles ship Squirrel. Its vendor update check uses the host's designated requirement to verify the incoming bundle. Removing the preserved requirement would regress the official updater. The installed apps, Keychain items and permissions were left untouched.
- Verification: 20 focused native signing, desktop connection and removal tests passed, along with the language check. These tests do not establish that the macOS prompt has stopped.
- Immediate recovery check: use the affected app card's **Remove Rasta** action in Library to restore the verified vendor bundle. This removes that connection's Rasta settings and fonts. Open the restored app twice and verify normal sign-in and absence of a recurring prompt.
- Fix acceptance: for each of T3, Claude and ZCode, update through Library and Launch from the previous installed connection, check that Rasta reading controls and sign-in work, reopen the host twice after any initial authorization, and verify the official updater still accepts genuine vendor builds and rejects other signers.

### Deliver the 22:55 panel refinements test build

Status is in review for native Library and Launch acceptance. The Apple Silicon DMG was built locally from the working source on `develop` at `55c7bbe`. It retains version `1.1.57` and has signed local build ID `37cb8a88-df6f-42a1-a793-711a8ccbef5e`.

- Artifact: `dist/local-native/1.1.57-20261121-225540/Rasta-Local-Test-1.1.57-darwin-arm64-20261121-225540.dmg`.
- SHA-256: `2a8deb0000a69ae76e635a0d0858c794cd2b96493b511854ce97d15fcfd7dfab`.
- Verification: all 203 serial unit tests, the language check, Chromium and WebKit panel smoke tests, and the native manager self-test passed. The delivered image passed strict signature verification. The mounted Library service verified all eight signed packages using isolated state, and each package contains the current shared panel.
- Owner check: open Rasta.app from the new DMG. Prepare the existing connection in Library's Installation tab and select Launch. In the host panel, verify the white expanded heading, denser typography controls, borderless Font menu with a shadow, and centered removal confirmation.

### Deliver the 21:34 Typography test build

Status is in review for native Library and Launch acceptance. The Apple Silicon DMG was built locally from the working source on `develop` at `55c7bbe`. It retains release version `1.1.57` and has signed local build ID `8b840506-4715-49cd-b97d-b24690228d18`.

- Artifact: `dist/local-native/1.1.57-20261121-213458/Rasta-Local-Test-1.1.57-darwin-arm64-20261121-213458.dmg`.
- SHA-256: `1c2446e545976457c7d4985caa7fc6e690242f4b3e7afdcdbd202736bc19af46`.
- Verification: 203 unit tests, the English-copy check, focused Chromium and WebKit layout checks, Electron font fixtures, and the native manager self-test passed. Library prepared all eight signed packages. The delivered image passed strict signature verification and its mounted service passed isolated font import, Vazir removal and active-font fallback for all eight connections.
- Owner check: open Rasta from the DMG. In Library Reading, switch between Compact and Spacious and verify that the two Persian lines change spacing and the desktop cards share an outer height. To test the host panel, prepare the same-version test build in the connection's Installation tab, then choose Launch.

### Keep Reading preview and Typography aligned

Status is in review for owner feedback. Reading preview uses two short Persian lines so Spacing remains visible. The preview and controls share a row height in the two-column layout and stack at narrow widths. Long font names truncate in the preview badge.

- Verification: Chromium and WebKit passed the equal-height and two-line checks in both themes, including a long font name, forced RTL, the narrow layout and 18 px text. The gap between line starts changed from 25.2 px with Compact spacing to 32.4 px with Spacious spacing. TypeScript and language checks passed.
- Owner check: open the simulated Reading page at http://127.0.0.1:5173/, choose Size 18 px and switch between Compact and Spacious.

### Align Typography controls with Rasta's filled surfaces

Status is in review for owner feedback. The owner asked to use the project's borderless style. Typography triggers use distinct fills against the tray in both themes, and their menus use a filled surface and shadow. Enabled items use a pointer cursor. The text transitions from 75% to full theme foreground in 120 ms while hover keeps the surface steady. The compact one-line layout and keyboard focus cues remain.

- Verification: Chromium and WebKit checked Reading and the simulated panel in light and dark, including zero border width, separate field and tray fills, stable hover color, pointer cursors and the actual text alpha in the font and spacing menus. The panel build, TypeScript and language checks passed.
- Owner follow-up: reduced the dark fill to `#2a2a2a` in Library and `#1c1c1c` in the panel, where the accordion tray is lighter. The light theme keeps the existing card fill.
- Owner check: open Reading or the host panel preview, hover Font, Size and Spacing, and compare the field and menu feedback in both themes.


### Refine Typography fields and make bundled Vazir removable

Status is in review for owner feedback. After trying outside labels, the owner reported excess height and visual noise. Font, Size and Spacing now use single-line bordered fields with an internal label on the left and the selected value on the right. The controls card sizes to its content alongside the preview. Its three rows and insets total 136 px in Library. Each field has a neutral fill with a stronger border while open. Hover animates the theme foreground from 90% to 100% while the field fill stays steady. The dropdowns align to the trailing edge with a bounded width.

- Design reference: [Design+Code Hover Effects](https://designcode.io/swiftui-handbook-hover-effects/) and the installed Emil design engineering skill. The final revision uses stable geometry and a short foreground transition for hover.
- Acceptance: provide a second usable font before removing bundled Vazir. Removing the active font selects Vazir when still available or the first remaining imported face. Once a connection has one usable font, the interface omits removal and the service rejects direct removal requests. The bundled face can recover the connection when the stored custom files become unusable.
- Verification: focused Chromium and WebKit checks passed in both themes for the compact two-column layout, 8 px bottom inset, fixed hover fill, menu width, and removal and reload behavior. All 203 serial unit tests and the Codex, T3 and Gemini fixtures passed. Broader preview smoke runs timed out later at panel dismissal and simulated installation steps.
- Owner check: open Reading at http://127.0.0.1:5173/ and the host preview at http://127.0.0.1:5173/panel-preview. Switch to dark appearance, hover each field, add another font, remove Vazir and reopen the picker to verify the remaining selection.

### Compact the font menu and open the file chooser directly

Status is in review for owner feedback. The Font menu matches its trigger width and sets a maximum list height. The trash action is 24 px with a 12 px icon and changes icon color on hover. Add font stays at the bottom of the menu and opens the macOS chooser for TTF and OTF files. The embedded confirmation opens above the Rasta shortcut and animates in and out while respecting reduced motion. Library Reading uses the same font menu.

- Verification: focused Chromium and WebKit checks measured the trigger and menu widths, tested transparent trash hover and single-line labels in both themes, and verified the scrollable list and persistent footer with 19 imported fonts. The embedded confirmation used entry and exit animations in both browsers and respected reduced motion. Manager, Electron font chooser, T3 design, language and TypeScript checks passed.
- Owner check: in the [simulated host panel](http://127.0.0.1:5173/panel-preview) or [Library Reading](http://127.0.0.1:5173/), open the font menu, select Add font, and choose a file. Open the menu again and hover over the trash icon. Open and cancel the embedded confirmation, then repeat and remove the font.

### Move font removal into the font picker

Status is in review for owner feedback. The owner identified the location of Manage fonts and the removal path in the 18:22 test build as the issue. The Font menu in the host panel and the Reading font menu in Library now place the trash action beside each imported font. Font selection and removal have distinct targets. The bundled Vazir has only a selection action. Confirmation shows the font name and closing it restores focus to the picker.

- Acceptance: open the font picker and remove an inactive font directly from its row. Confirm that the active font stays selected. Remove the active imported font and confirm the picker returns to Vazir. The selected label stays on one line in a narrow panel.
- Verification: the manager smoke suite, Chromium and WebKit panel suites, Electron font fixtures, TypeScript and language checks passed. Focused Chromium and WebKit checks covered both themes and both surfaces with long names, keyboard navigation into the row action, cancellation, focus return, retry, inactive removal and Vazir fallback. The trigger retained its 32 px height in the panel and 36 px in Reading.
- Owner check: use the simulated Reading page at http://127.0.0.1:5173/ or the panel at http://127.0.0.1:5173/panel-preview. Add two fonts, open the font menu, and use the trash button beside either font. Native acceptance remains pending.

### Deliver the 18:22 font management test build

Status is in review for native Library and Launch acceptance. The local Apple Silicon image uses the working source on `develop` at `55c7bbe` and retains version `1.1.57`. Its signed local test build ID is `71d132f4-1297-464a-ade6-c17aaeaa1374`. This image includes the per-row removal action in Manage fonts and the single-line font selector in Reading and the shared host panel.

- Artifact: `dist/local-native/1.1.57-20261121-182248/Rasta-Local-Test-1.1.57-darwin-arm64-20261121-182248.dmg`.
- SHA-256: `9411a1837d96ab9250d54180d03de447cab7e1298edaf2702b24430b0ae71236`.
- Verification: 202 serial unit tests, the language and TypeScript checks, Codex and T3 Electron font fixtures, and the focused Chromium and WebKit font scenarios passed. The exact DMG passed image and strict app signature verification. Its shared panel matched the checked-in bundle. From the mounted image, all eight Library connections offered and verified the signed package, then passed isolated long-name import, inactive removal and active removal with Vazir fallback.
- Owner check: open Rasta.app from **Rasta Test 20261121-182248**. Select the existing connection in **Library → Installation**, then choose **Prepare test build → Launch**. From the host's Rasta panel open **Typography**. Import a long-named TTF such as `/System/Library/Fonts/Supplemental/NotoSansInscriptionalParthian-Regular.ttf`. Confirm the font selector stays on one line, check the complete name under **Manage fonts**, and remove the active font to verify the fallback to Vazir. Repeat the check in Library Reading and record each host tested.

### Deliver the 17:34 local test build

Status is in review for native Library and Launch acceptance. The Apple Silicon DMG was built from `develop` at `55c7bbe` plus the current working changes. It retains version `1.1.57` and signed local test build ID `5a89363b-3714-4708-976d-bd1439a47da7`. The build includes imported font removal, per-response direction across the eight connections, and the chat-only reading shortcut. The test build was kept local.

- Artifact is `dist/local-native/1.1.57-20261121-173400/Rasta-Local-Test-1.1.57-darwin-arm64-20261121-173400.dmg`. SHA-256 is `d608e522513444599eecbcf1a48cb5c8197b5aad8f12e17f5804154404cc51a5`.
- Verification. The language check, all 202 serial unit tests, Gemini native and SwiftUI checks, font browser and Electron smoke tests, manager interaction smoke, and shared panel smoke in Chromium and WebKit passed. The final read-only DMG passed strict macOS signature verification. Its Library service offered and verified all eight signed packages with isolated state. Its verified Gemini adapter matched the freshly built adapter byte for byte.
- Owner check. Open Rasta.app from **Rasta Test 20261121-173400**. In **Library → Installation**, choose **Prepare test build → Launch** for each connection being tested. Verify that removing the active imported font restores Vazir, switching one response's direction leaves its neighbor alone, and the Rasta shortcut is hidden in host Settings.

### Remove imported reading fonts

Status is in review for owner feedback. Manage fonts expands a list inside Typography in both Library Reading and the shared in-app panel. Each imported face has a dedicated removal button and the active face has a checkmark. The confirmation names the chosen face and explains the fallback when it is active. The action removes the private copy for the selected connection. The font Select keeps its standard height with single-line ellipsis. The complete name remains accessible in the Select and readable in the management list.

- Design reference: the named font rows and trailing removal action in [Flodesk's Manage brand fonts](https://mobbin.com/screens/12adfad9-027a-407a-9dd4-4e92ab65ff9d). Rasta uses its shared settings tray, shadcn controls and existing confirmation styling.
- Verification: Chromium and WebKit passed both surfaces in light and dark with a long face name. The Select stayed 36 px in Reading and 32 px in the compact panel. Checks covered menu and trigger ellipsis, full accessible names, selected face, cancellation, keyboard focus, retry after a failure, inactive removal and Vazir fallback. The focused storage tests passed. Earlier verification covered 201 serial unit tests, Electron fixtures for Codex and T3 and synchronizing two live simulated previews.
- Broader smoke runs passed the font scenarios and later timed out in WebKit panel navigation and the manager update settings. The revised Electron fixture and language check passed.
- Owner check: open Reading for Codex at http://127.0.0.1:5173/ or Typography at http://127.0.0.1:5173/panel-preview. Add two fonts, expand Manage fonts, and use the trash icon on each row. Check the active mark and the fallback to Vazir after removing the active font. Live acceptance remains pending.

### Extend per-response text direction to every Library host

Status is in review for manual acceptance in the installed hosts. Codex and T3 Code already had the reference control. Antigravity, Claude, OpenCode, ZCode and Grok Bot reuse it. Gemini uses a native button on eligible AppKit responses. The acceptance criterion is that either direction can be selected for one response, with the adjacent response, sent prompt, composer and code retaining their existing behavior.

- Saved choices use stable response IDs where the renderer exposes them. Antigravity and Gemini keep the choice while the response remains rendered. In Gemini's unified transcript, tagged sent prompts delimit the response ranges.
- Read the bundle and archive metadata for Codex 26.1117.31558, T3 Code 0.1.11, Antigravity 2.34.0, Claude 6.28899.2, OpenCode 2.3.2, ZCode 3.18.2 and Grok Bot 1.2.3, and the native bundle metadata for Gemini 1.147.5.1526.
- Verification. The 201 serial unit tests, language check, Codex smoke with two installed host stylesheets, T3 Electron smoke, four desktop Electron smokes, Antigravity recycling and streaming smoke, and Gemini native suite passed. The Gemini fixture clicked the button in both directions in TextKit 1 and 2 and checked the adjacent turn and prompt. Chromium and WebKit verified Enter and Space, both appearances and a 390-pixel viewport in the local preview.
- Owner check. Open the [simulated Antigravity conversation](http://127.0.0.1:5173/?preview=message-directions&host=antigravity). Hover over the response or Tab to its button and switch twice. After a signed test build is requested and installed through Library and Launch, repeat on a mixed Persian and English response in each host with a second response visible. Native manual acceptance is pending.

### Move the ZCode direction button below each response

Status is in review for native acceptance. The direction button belongs at the bottom right of each ZCode assistant response, below the response body and its actions. Hover or keyboard focus reveals the button. Activating it switches only that response.

- Inspected the installed ZCode 3.18.2 bundle, build 3.18.2.10443, and confirmed the response and action structure in its ASAR. The control is mounted in the response row below the selectable text.
- The desktop suite passed all 12 tests and four Electron fixtures. The ZCode fixture verified placement before and after host actions were added, focus retention, independent direction and persistence after reload. The Codex message-direction smoke and language check passed. Chromium and WebKit verified the simulated ZCode preview at 390 and 1000 pixels with hover, keyboard focus, Enter and Space.
- Owner check. Open the [simulated ZCode conversation](http://127.0.0.1:5173/?preview=message-directions&host=zcode), hover over the response and switch direction twice using the button at its bottom right. Native confirmation remains pending in a future Library test build.

### Show the Rasta shortcut only in chat

The owner confirmed the Gemini reading fixes and reported that the Rasta shortcut also appeared in Gemini Settings, including Appearance. Apply the same chat-only rule to all eight Library connections.

- Gemini requires a visible Rich Input composer. A separate Settings window receives no launcher. Electron hosts check for visible host-specific chat markup and hide the launcher when host Settings covers the chat. Leaving chat also dismisses the panel. Returning to an existing or new chat restores the launcher.
- Verification in disposable fixtures. The Gemini AppKit check used a separate Appearance window and hid and restored the chat composer while the panel was open. Chromium and WebKit checks exercised all seven Electron host markers, including Settings over a mounted conversation, an empty composer, and return to chat with the panel closed. The simulated Codex, T3 Code and Antigravity preview passed the same transition in both browsers.
- Passed 202 unit tests, the language check, the Gemini suite, the shared panel suite in Chromium and WebKit, the desktop and Antigravity Electron suites, and the Codex and T3 GUI smoke tests. The local preview is available at `http://127.0.0.1:5173/panel-preview`.
- Owner check in a future signed Library build. Open a new chat and an existing chat, confirm the launcher is present, then visit Settings and any other non-chat pages. In Gemini, check Appearance and another Settings tab. Open the Rasta panel in chat before leaving and confirm that it is closed on return. Live acceptance is pending.

### Deliver the 17:02 SwiftUI sent-bubble test build

Status is in review for native Gemini acceptance. The Apple Silicon DMG was built from local `develop` at `55c7bbe` plus the working changes. It retains version `1.1.57` and its signed Library packages use build ID `2bb17548-9f04-4f3e-8152-2587cee0c7d9`. The DMG file and mounted volume both include the Tehran build timestamp so the owner can distinguish same-version test builds.

- Artifact is `dist/local-native/1.1.57-20261121-170221/Rasta-Local-Test-1.1.57-darwin-arm64-20261121-170221.dmg`. SHA-256 is `2e1475a837f99e0e9fc4d4bc4a5a8449efdd6278a4242c076b0f6b2ccef9d356`.
- The language and Gemini smoke suites, manager self-test and signed Library package checks for all eight connections passed. The exact read-only DMG passed strict macOS signature verification. Its Library offered the same-version refresh for the installed 16:05 Gemini connection. Its verified Gemini package matched the freshly built SwiftUI adapter byte for byte and staged an upgrade from a disposable copy of that connection with the original executable sections preserved.
- Owner check. Quit the open Rasta manager and open Rasta.app from **Rasta Test 20261121-170221**. Choose **Library → Gemini → Installation → Prepare test build → Launch**. With an existing multiline Persian sent bubble visible, change font and size, then compare Compact and Spacious. Verify the final line shares the right edge, the bubble updates in place, and the composer and streaming response still behave as accepted.

### Apply reading preferences to the SwiftUI sent bubble

The owner confirmed the multiline Persian composer is fixed in the 16:05 test build. Sent bubbles still show vendor typography and left-aligned wrapped Persian text. The installed Gemini runtime reported the expected 16:05 build ID. A metadata-only sample taken while the owner scrolled reached the vendor's SwiftUI `UserMessageView` body. The executable uses separate plain and attributed `Text` initializers for a sent-bubble presentation. The previous regression fixtures covered AppKit text views and did not exercise those initializers.

- On macOS 26 and later, the adapter scopes SwiftUI styling to the two verified sent-bubble call sites in Gemini build 1.147.5.1526. It applies the saved font, size and line height and right-aligns Persian text inside the bubble. SwiftUI observes settings changes so visible bubbles can restyle in place. The Rich Input and response paths retain their existing integration.
- The SwiftUI fixture reproduced the left-aligned last line and vendor line advance. Both styled initializers reduced the right-edge spread from about 101 points to about 5 points. Compact and Spacious measured 25.2 and 32.4 points at the same 18-point text size. An observed SwiftUI bubble updated its existing layout on a settings change and returned to its original 15-point advance when reading was disabled.
- Verification. `npm run test:gemini`, all 198 serial unit tests and the language check passed. The installed vendor executable matched both verified call sites. A disposable refresh of the existing Gemini connection staged the new adapter, preserved the original executable sections and passed strict signature verification.
- Owner verification is pending a signed build carrying this change. From Library choose Launch for Gemini, then change the font, size and spacing while an existing multiline sent message is open. Confirm that the last Persian line shares the right edge and that the draft and streamed response still behave as accepted.

### Verify which Gemini test build actually ran

After the owner reported that all typography and alignment issues persisted, the 16:25 Gemini session still mapped the 15:44 adapter. The installed runtime and the running Rasta manager in Applications both reported build `2890e69c-8164-4ce2-8fd7-ca1ebf0c4319`. The installed adapter's executable instructions matched the 15:44 Library package. The 16:05 DMG contains build `39c66762-05b9-4b0e-a947-8a269c187701`, with different executable instructions and the Rich Input and unified sent-prompt integration.

- The older manager reports no pending local test build. The verified 16:05 manager offers **Prepare test build** for the currently installed Gemini connection while both builds show package version `1.1.57`.
- The exact 16:05 DMG passed strict app signature verification. Its Library downloaded and verified its bundled Gemini package with isolated state, then staged a disposable copy of the installed 15:44 connection as a same-version refresh. Staging preserved the original Gemini executable sections and the signed upgrade stage passed strict verification.
- Native acceptance of the 16:05 build remains pending. The 16:05 DMG was mounted read-only at `/Volumes/Rasta 1.1.57 1`. Quit the current Rasta manager, open Rasta.app from that exact volume, and choose **Library → Gemini → Installation → Prepare test build → Launch**.

### Deliver the 16:05 local test build

Status is in review for native Gemini acceptance. The Apple Silicon DMG uses `develop` at `55c7bbe` plus the current working changes. It retains version `1.1.57` and uses signed bundled Library test feeds. The build includes the Gemini sent-prompt and draft typography updates and right-aligns wrapped RTL lines. GitHub and the installed host were left unchanged.

- Artifact is `dist/local-native/1.1.57-2026-11-21-160508/Rasta-Local-Test-1.1.57-darwin-arm64.dmg`.
- SHA-256 is `ab10e20d847651a49a6999c19354abaf9fb2518de82623877d9fc0fe6bc52cea`.
- Verification. The language check, 198 serial unit tests, Gemini native fixtures, manager self-test, and strict macOS signature verification passed. From the read-only final image, Library independently offered and verified all eight bundled packages with isolated state. The Gemini library extracted through Library matched the freshly built adapter byte for byte. The compiler reported a Core Text deprecation warning for the alignment constant.
- Owner check. Open Rasta from the new DMG and select **Library → Gemini → Installation → Prepare test build → Launch**. Confirm the Library card shows `1.1.57` after Launch. Change the font and spacing on a multiline sent prompt, verify wrapped Persian draft lines align to the right before sending, and watch the next response stream from its first line in the selected font.

### Apply Gemini typography and right alignment to sent bubbles and the draft

The owner confirmed that streamed responses no longer jump in the 15:44 test build. The 15:53 screenshot and report show remaining issues with the sent prompt and multiline draft. The sent prompt retained the vendor typography, and its last Persian line and the draft's wrapped line remained on the left. The latest changes are in review for native Library acceptance.

- The adapter now handles the unified transcript's tagged sent prompts and Gemini's editable Rich Input text view. It applies font and size to both, adds the selected gap between prewrapped lines of a sent bubble, and explicitly right-aligns RTL paragraphs inside the original message column. Draft updates change attributes without moving the caret or editing the draft text and defer while the input method has marked text.
- Regression evidence. The native fixtures reproduced vendor 12-point styling in the unified transcript and draft. After the fix, both used the selected 18-point face, the sent bubble received its spacing and preserved its outer column, and the right edges of the wrapped Persian draft and sent lines matched within two points. Library font changes reached the existing draft. First-frame and streaming regression checks still passed.
- Verification. `npm run test:gemini`, all 198 serial unit tests and `npm run test:language` passed. A temporary stage from the Gemini 1.147.5.1526 vendor baseline passed strict signature verification and preserved the original executable sections.
- Owner check. Prepare Gemini in Library with the next signed test build and choose Launch. Select a distinct font and change the text size and line spacing. Compare two lines in an existing Persian sent prompt, then type a Persian draft long enough to wrap and confirm that its right edges line up before sending. Check that the next response still streams smoothly.

### Deliver the 15:44 local test build

Status is in review for native Library and Launch acceptance. The Apple Silicon test DMG uses local `develop` at `55c7bbe` with the current working changes and retains version `1.1.57`. It includes the Gemini fixes for sent prompts, line spacing and streamed response typography, along with the removal of the dialog-closing reminder from installation progress. The test manager uses bundled signed feeds. No GitHub release or feed changes accompanied this build.

- Artifact is `dist/local-native/1.1.57-2026-11-21-154401/Rasta-Local-Test-1.1.57-darwin-arm64.dmg`.
- SHA-256 is `f1d7ef77faa58d4b221024c3a41358c24ade41e70694f1deee2d26da31faa74b`.
- Verification. The language check, all 198 serial unit tests, Gemini native fixtures, manager interaction smoke, and isolated Codex and T3 Library install and restore fixtures passed. In Chromium and WebKit, simulated Claude preparation survived closing and reopening the dialog without displaying the reminder. The exact read-only DMG passed strict app signature verification. Its Library service offered and verified all eight bundled packages at version `1.1.57` with isolated state.
- Browser checks pending. The production manager smoke test still fails on the download-stage icon assertion. The manager copy smoke test failed its 390-pixel viewport width assertion twice. Separate measurements after a direct resize found no horizontal overflow in either test browser across the four T3 error scenarios.
- Owner check. Open Rasta from this DMG and use **Library → Gemini → Installation → Prepare test build → Launch**. With a multiline sent prompt and response visible, verify the font and Compact versus Spacious line spacing. Send another prompt and check that the selected font is visible from the first streamed line. For any other connection under test, record the Library offer, preparation, post-Launch version and host behavior separately.

### Apply Gemini typography to sent and streamed messages

Status is in review for native Library acceptance. The owner tested Gemini 1.147.5.1526 and reported that typography missed sent messages, the line-spacing control did not change the visible gap on either side, and incoming responses briefly used the system font. The native adapter now identifies the SwiftUI host of the sent-prompt text view, applies an explicit interline gap with fixed-height vendor styles, and formats newly attached message views and streamed attributes before layout. The existing vendor text-storage delegate still receives its edit callbacks.

- Regression evidence. `node test/gemini-native-smoke.mjs` reproduced the sent prompt and newly mounted and edited response retaining the vendor's 12-point font. Both measured line advances were 24 points across the spacing settings with a fixed vendor height. With the updated adapter and a fixed 16-point font, the advance was 32.4 points on Compact and 38.8 points on Spacious for the sent prompt and for both tested response layout engines. The first response and the appended streaming run used the selected font. Switching the saved font updated an existing sent prompt. Code, links, selection, vendor callbacks, natural English direction and unrelated views were covered by the native smoke suite.
- Verification. `npm run test:gemini`, all 198 serial unit tests and `npm run test:language` passed. A disposable stage from the Gemini 1.147.5.1526 vendor baseline passed strict signature verification with the original executable sections preserved.
- Owner check. With a signed test build carrying this fix, prepare Gemini in Library and choose Launch. Keep a multiline sent prompt and response visible. Change font and size, then compare Compact with Spacious while holding size constant. Select a distinctive font, send a new prompt and watch the response from the first visible line through the end of streaming. The installed Gemini connection still uses the previous build.

### Remove the dialog-closing reminder from installation progress

Status is in review for local UI feedback. Every connection uses the same preparation status component. The manager and its preview omit the reminder about closing the dialog. The current preparation step stays visible, and reopening the dialog returns to the running job or the Launch action.

- Verification. The temporary native UI build and the simulated Claude recovery flow in Chromium and WebKit showed no reminder. Claude reached Simulate Launch after the dialog was closed and reopened. The manager copy smoke test passed in Chromium and WebKit in both themes. All 198 unit tests, the manager interaction smoke test, TypeScript and the language check passed.
- Owner check. Open [simulated Claude recovery](http://127.0.0.1:5173/?preview=claude-recovery), select Claude in Library and watch the preparation status in Installation. The status shows the current step without a dialog-closing reminder.
- The reusable `crafted-shadcn-ui` skill now follows the product's choice on dismissal copy in both the interface and preview. Skill validation and portable export passed.

### Deliver the latest local test installer

Status is in review for native Library and Launch acceptance. The Apple Silicon DMG was built from local `develop` at `55c7bbe` with the current working changes. It retains version `1.1.57` and uses signed feeds bundled in the test manager. This build includes live Gemini reading updates, the centered font chooser, removal of the switch from installed cards, per-connection completion of Prepare test build, the ZCode retry status, and removal of the standalone Setup window.

- Artifact is `dist/local-native/1.1.57-2026-11-21-150845/Rasta-Local-Test-1.1.57-darwin-arm64.dmg`.
- SHA-256 is `837394eededfa1c7558cc356e7954d98f6bbd1ab605f7cbe88c5b12b8a755258`.
- The language check, 198 serial unit tests, manager TypeScript and preview smoke, Chromium and WebKit panel smoke, message directions, Gemini native fixtures, and Codex and T3 install and restore fixtures passed. The exact DMG mounted read-only and its app passed strict signature verification. Library offered and verified version `1.1.57` for all eight bundled connections with isolated state. The broader production UI smoke still expects a phase-specific loading icon where the current dialog uses a shared spinner. With that expectation adjusted in a diagnostic run, it also detected a 2.25-pixel status height change on Chromium when Launch appeared.
- Open the manager from the DMG. For an installed connection, choose **Library → Installation → Prepare test build**, then choose **Launch**. Check that the card shows version `1.1.57`, the host opens with working reading controls, and **Prepare test build** stays hidden after reopening Rasta. Record the results separately for each host tested.

### Apply reading settings in Gemini and center the font chooser

Status is in review for native Library acceptance. The owner reported that settings saved but did not change text in the installed Gemini 1.147.5.1526 connection. The prior adapter compared the runtime class name with the mangled name from the bundle. A Swift message view returned a demangled name and was skipped. The adapter now resolves the class identifiers to runtime classes and also recognizes the platform message tree view found in this build. The shared Add reading fonts dialog centers the Choose font files button vertically in the drop zone.

- Regression evidence. Before the fix, a compiled Swift message fixture retained its 12-point vendor font, original line spacing and direction. The browser check measured the chooser button about 48 CSS pixels below the center. The revised TextKit 1 and 2 fixtures applied font, size, spacing and direction to an open message and preserved code, links, selection and streamed edits. Disabling reading restored vendor styling.
- Verification. The Gemini native smoke suite, 198 serial unit tests, manager and shared panel smoke tests, TypeScript and the language check passed. The simulated panel measured zero vertical offset in Chromium and WebKit at 360 and 640 CSS pixels. Strict signature verification passed on a disposable stage from the Gemini 1.147.5.1526 vendor baseline, and original executable sections were preserved.
- Owner check. In the [simulated panel](http://127.0.0.1:5173/panel-preview), choose **Typography → Add font** and check that **Choose font files** is centered. In the next signed test build, prepare Gemini through Library and choose Launch. While an existing Persian response stays open, change the font, size, spacing and direction and confirm the visible response updates from the panel and Library. Check the Shift+2 toggle in the composer.
- The version and installed Gemini bundle are unchanged. A signed installer with this patch and live acceptance are pending. The reusable UI skill now covers centering a chooser in a drop zone, and its portable ZIP was refreshed separately.

### Hide the Library card switch after installation

Status is in review for local UI feedback. The owner chose to remove the switch from installed cards and deferred the in-app shortcut preference. The switch starts setup or recovery for supported connections awaiting installation. After installation the card shows the trash button, which opens removal confirmation. Closing the installation dialog returns focus to the card if its switch has disappeared.

- Verification. Chromium and WebKit passed keyboard activation, simulated Antigravity installation, focus return to the card, cancellation of removal, and return of the switch after confirming simulated removal. The manager UI smoke test, language check, and manager TypeScript check passed.
- Owner check. In the [simulated Library](http://127.0.0.1:5173/), check the installed Codex card and the Antigravity install switch. Use **Simulate Launch** for Antigravity, close its dialog, and verify the card shows the trash button. Cancel the removal confirmation and verify the installed status stays visible.

### Hide Prepare test build after successful installation

Status is in review for native Library acceptance. The previous local installer always offered preparation on an installed connection. Library now compares the ID of its bundled test build with the ID in each host's installed runtime. Successful installation clears the offer for that host across dialog reopens and app restarts. An earlier build with the same version remains eligible, as does a host whose preparation was cancelled.

- Verification. All 201 serial unit tests passed, including same-version and per-host build detection. The manager UI smoke test passed. Chromium and WebKit passed simulated Claude preparation, cancellation, Launch, reload, and the independent Codex offer check. The language and TypeScript checks passed.
- Owner check. In the [simulated Library](http://127.0.0.1:5173/?preview=local-test), open Claude, select Installation, choose Prepare test build, and choose Simulate Launch. Confirm the panel shows Installed and the button stays hidden after reloading. Repeat through Library and Launch in the next signed native test build for each affected host.
- The local builder stamps the build ID on the manager and each signed connection package and checks the ID in the verified ZIPs. Native packaging and Library acceptance remain pending.

### Investigate the first ZCode Installation screen

Status is in review for native acceptance. The owner's 14:44 screenshot shows a generic installation failure in Rasta 1.1.57 for ZCode 3.18.2. The original worker failure record was unavailable by the time of inspection. The live vendor bundle and ASAR agree on 3.18.2, with bundle build 3.18.2.10443, and vendor signature and compatibility checks passed. The installed test manager now reports ZCode as disconnected with no pending failure.

- The installed test manager verified the bundled package and prepared a disposable copy of ZCode through **Ready to install**. The job was cancelled before Launch, and the copy retained its vendor signature.
- Library now distinguishes a worker that did not start from one that stopped. Both states offer a retry, and the status carries the originating action and start time. All 201 unit tests, the language check, typecheck and the ZCode browser fixture in Chromium and WebKit passed. The broader production browser smoke test failed on its existing download-step icon comparison.
- Owner check: in the installed manager, open **Library → ZCode → Installation**, then choose **Prepare Rasta** or **Install Rasta for ZCode**, as shown. Confirm it reaches **Launch ZCode**. After Launch, check the installed Rasta version and reading controls in ZCode.

### Remove the standalone Rasta Setup window

The owner requested removal of the window and its logic after the build verification briefly displayed Setup. The AppKit wizard, progress watcher, recovery window, background prompt registration, standalone engine-recovery commands, removal acknowledgement and Setup preview were removed. Rasta.app Library owns preparation, Launch approval, progress, recovery and removal. The native package tool retains icon generation and archive signature verification. Opening a connection package routes to its Library page.

Signed legacy packages keep their expected filenames and runtime entry points. Library suppresses old worker windows when using a previously signed package. A successful connection update retires its owned legacy recovery app and watcher. Older signed artifacts still contain their original code.

- Verification: all 198 serial unit tests and the language check passed. macOS smoke tests for Codex and T3 rejected the retired native window commands, verified valid archive signatures and rejected altered bytes, staged through the Library RPCs, required approval and restored the original fixtures. Neither fixture registered a background watcher. The browser Library smoke test and design preview generation passed.
- Native acceptance on installed hosts is pending a future signed output. Confirm the Installation tab displays progress and that Launch completes with the host and reading controls working.

### Keep native installer verification in the background

At 14:39 Tehran time, macOS logged three short Rasta Setup launches at 14:39:10 and a fourth from 14:39:13 to 14:39:15, matching the owner's screenshot. The native installer smoke test opened three appearance probes and a progress watcher for a disposable Codex fixture while the local output was being verified. The installed Codex bundle and ASAR both reported 26.1117.31558, with bundle build 29513.

- The smoke test now opts into background execution with an isolated state directory. It verifies that each native window stays hidden and inactive, then exercises installation approval, quit status, automatic watcher exit, signing, integrity, and restore using the fixture. Normal Setup still opens its window when explicitly launched.
- Verification: the Codex native installer smoke test, the 23 focused updater and manager tests, and the language check passed. The browser manager preview continues to serve simulated connections at http://127.0.0.1:5173/.
- Acceptance: the next local output verification should complete without bringing Rasta Setup to the foreground. The fix is local and the previously generated DMG is unchanged.

### Rebuild the local test installer at 14:37 Tehran time

Status is in review pending native Library and Launch acceptance. The Apple Silicon DMG was built from `develop` at `55c7bbe` with the current working changes, including Gemini live reading, Claude discovery and recovery, and the removal of background watchers for Library-managed connections. The local installer retains version `1.1.57` and uses signed bundled test feeds. The local manager alone offers **Prepare test build** in the Installation tab for an existing same-version connection.

- Artifact: `dist/local-native/1.1.57-2026-11-21-143742/Rasta-Local-Test-1.1.57-darwin-arm64.dmg`
- SHA-256: `04f8e311d761aa8a96b5b5589f80d65f39973dbea861a59381f6b7330e31745f`
- Verification: language check, 199 serial unit tests, Gemini native and desktop Electron smoke tests, message direction, shared panel in Chromium and WebKit, manager UI, and native install and restore fixture passed. The installer fixture now checks that a Library-managed connection leaves no watcher. The read-only DMG passed strict app signature verification, and its Library service checked and verified all eight packages. WebKit confirmed that the bundled UI prepares the same-version connection and waits for explicit Launch.
- Owner check: open the local test manager and choose **Library → Installation → Prepare test build** for an installed connection, then choose **Launch**. Verify the installed version and host behavior and record the result separately for each tested connection.

### Previous local test installer

Status is in review pending the owner's Library and Launch checks. The Apple Silicon test installer was rebuilt locally at `1.1.57` from `develop` at `55c7bbe` plus the current working changes. The application source matches the previous local candidate. The build uses bundled, signed Library test feeds.

- Artifact: `dist/local-native/1.1.57-2026-11-21/Rasta-Local-Test-1.1.57-darwin-arm64.dmg`
- SHA-256: `8918ee473a0563358a24c7bf32611bbb2303a7414b6f6ace8c1ad937ca3de2b9`
- Verification: language checks, 197 unit tests, message direction and manager UI checks, isolated host tests, Codex and T3 install and restore fixtures, signed Library package checks for all eight bundled targets, native manager self-test, and verification of the mounted DMG and its app signature passed.
- Owner check: install `Rasta.app` from the DMG. In Library, prepare each connection being tested, choose Launch, verify that the host opens and its reading controls work, and confirm that the Library card reports `1.1.57`. Record the results separately for each host.

### Cross-chat source audit

The recent implementation chats saved their changes in the same `develop` working directory. These edits are local and uncommitted. Two related chats diagnosed T3 permissions and Codex/T3 recovery without changing code. The UI skill export and the simulated preview remain separate from the DMG.

| Change from the implementation chats | Source |
| --- | --- |
| Keep the host closed after removing Rasta | `bin/lib/gui-updates.js`, `bin/lib/manager.js`, `native/RastaSetup.swift` |
| Recover ZCode after its update and hide the duplicate launcher in the update window | `bin/lib/vendor-baseline.js`, `bin/lib/codex-native.js`, `bin/lib/manager.js`, `bin/host/desktop-bridge.cjs` |
| Prepare Claude recovery and wait for Launch | `bin/lib/manager.js`, `bin/lib/codex-native.js` |
| Speed up preparation and show its real stages | `bin/gui-service.js`, `bin/lib/manager.js`, `ui/manager/src/ConnectionSettings.tsx` |
| Update Library and Reading loading placeholders, increase toast width, and fix Add font hover | `ui/manager/src/App.tsx`, `ui/manager/src/ReadingBehavior.tsx`, `ui/manager/src/ReadingSettings.tsx`, `ui/manager/src/components/ui/sonner.tsx` |
| Fix the native Gemini launcher and pointer handling | `native/GeminiHost.m` |
| Use a compact, per-message direction toggle in Codex and T3 | `bin/payloads/codex-message-directions.js`, `bin/payloads/desktop-payload.js` |

Mounted the exact DMG read-only, verified the app signature and prepared all eight packages through its Library service with isolated state. The packaged panel and affected runtime sources matched the working directory. The packaged manager includes the loading placeholders, preparation labels and wider toasts. The Gemini library matches the candidate build and contains the native overlay class. The `1.1.57` app in `/Applications` is the older Private Beta. The signed DMG identifies itself as **Local test build** in Library and contains the audited changes. Native acceptance remains pending.

### Prevent background recovery from opening Rasta

Status is in review for native acceptance. ZCode updated to `3.18.2` and was detected as disconnected, with its previous connection still eligible for recovery. The installed update agent watched both ZCode and the Applications directory. Its log showed repeated prompts for the same ZCode bundle, and the recovery link brought Rasta to the foreground.

- Unloaded only the ZCode update agent and archived its launch plist in the ZCode support directory. Verified that the job is absent from launchd and that Library still detects the installed ZCode as compatible and eligible for recovery.
- Library-managed connections now retain their recovery baseline without registering a background watcher. The watcher entry point also ignores Library-managed connections. Users can open the affected card in Library to recover reading support.
- Verification: language checks, 14 focused update-event and Library tests, and all 198 unit tests in a serial run passed. The first parallel run hit a transient permission error in a Gemini fixture, which passed on its own and in the serial run.
- Owner check: use another app while ZCode is disconnected and confirm Rasta stays in the background. With a future build carrying the fix, open the ZCode card in Library and confirm that recovering the connection still requires Launch.

### Apply saved reading preferences in Gemini

Status is in review for native acceptance. Gemini `1.147.5.1526` saved reading preferences and the selected custom font, but the owner saw no change in conversation text after reopening. The adapter now applies those preferences to supported native message views through TextKit. The manager and in-app panel omit the reopen note. Shared dropdowns apply the popover shadow token directly in the embedded panel.

- Acceptance: Change font, text size, line spacing and direction from each settings surface and see the same open response update. Verify the dropdown shadow and that no reopen note appears.
- Verification: The Core Text and TextKit 1 and 2 fixtures passed with the actual in-app service and Library preference action. They covered live settings, links, selection, monospaced code, streamed text, restoration of the original style and the WebKit dropdown shadow. The shared panel passed in Chromium and WebKit. A disposable copy of the signed Gemini `1.147.5.1526` baseline staged successfully and retained its original executable data.
- The previous Core Text-only adapter reproduced the stale message in the same TextKit fixture. The browser preview of an installed Gemini connection saved the simulated text size and showed the dropdown shadow with the note removed. The full manager smoke test passed on rerun after an Antigravity retry timeout. The isolated Antigravity retry also passed.
- Owner check: In the next signed Library test build, open an existing Persian response and change the font and size from the Gemini shortcut. Change spacing and direction from Library while the response stays open. Open a dropdown in Gemini and check its shadow. The installed Gemini connection still has the previous adapter.

### Recover Claude after its idle vendor update

Status is in review for native acceptance. On 21 November 2026 at 14:12 Tehran time, Rasta 1.1.57 completed installation on Claude 6.6395.1 and the renderer reported ready. Claude downloaded 6.28899.2 and installed it at 14:25 after its idle timeout. The updater replaced the full bundle. The installed Info.plist and ASAR both report 6.28899.2, with the Anthropic signature and the original vendor launcher.

- The Claude adapter now recognizes the verified CommonJS launcher and retains it as the entry point. The local Library scan reports the current app as compatible and the previous Rasta connection as recoverable. Future whole-bundle vendor updates still require recovery through Library and Launch.
- Verification: all 198 serial unit tests, the language check, the focused launcher rejection test and four real-ASAR Electron fixtures passed. Staging a temporary copy of the actual vendor bundle passed strict signature verification, preserved the original ASAR data and launcher bytes, and retained both the enabled native digest and the separate ion-dist.asar integrity entry.
- Owner check with a build carrying this change: in Rasta Library, open Claude and prepare recovery. Choose Launch and verify the card reports the installed Rasta version, Claude opens on 6.28899.2, and the reading controls remain available after at least 15 minutes of idle time. Check Claude's version again if the connection drops. The installed apps were left running during local verification.

### Keep Claude visible in Library after a startup change

The screenshot at 14:30 showed “Install Claude first” while the vendor app was installed. The installed Rasta resolver returned no app because Claude's new entry point failed the adapter check. Library discovery now checks the desktop bundle and ASAR identity independently of adapter compatibility. A recognized host with an unsupported entry remains visible with its version and a compatibility message. The installation worker still requires the adapter and the existing verification checks.

- Verified that the currently installed Rasta resolver omits Claude, while the local Library service detects `/Applications/Claude.app` at `6.28899.2` as compatible and eligible for recovery.
- The regression fixture checks an installed Claude whose entry is unsupported, strict rejection by the installation resolver, and omission of a genuinely absent app. All 18 focused desktop and manager tests passed, along with the language and manager UI checks. The browser preview displayed Claude 6.28899.2 and reached explicit simulated Launch.
- Native Library acceptance is pending a build with the fix. Open Claude in Library and verify its version and **Prepare recovery** are shown before choosing Launch.

### Dim and blur the Library behind dialogs

Status is in review for visual feedback. Manager dialogs and confirmations use a 35% black overlay and a 3px blur on the underlying view. A nested dialog also blurs its parent while its own contents stay sharp.

- Verification: light and dark Chromium and WebKit checks covered Codex settings, nested font import, removal confirmation and removal of blur on dismissal. The dark WebKit screenshot confirmed that the Library visibly blurs and the open settings remain sharp.
- Owner check: open the Codex card in the simulated preview at http://127.0.0.1:5173/ to review the amount of dimming and blur.

### Start a fresh installation after removal

Status is in review for native acceptance. Removal clears the selected connection’s Rasta reading preferences, fonts, staged files and saved downloads. A first installation waiting for Launch can be discarded from its card or included in bulk removal. The Library card and Installation dialog then return to Install Rasta.

- Verification: All 16 focused manager and uninstall tests passed. The removal smoke test passed in Chromium and WebKit for individual removal, bulk removal and reload. The language check and manager typecheck passed. The broader manager smoke test timed out in the custom-font flow, and the latest serial suite reported 27 failures in the desktop payload DOM fixture.
- Owner check with a native build carrying the fix: prepare Antigravity and leave it waiting for Launch. Remove it from its card or through Settings, then reopen Library and confirm that the card and dialog offer a fresh installation. Repeat for an installed connection and verify that its reading settings return to defaults.

#### Replacing the test manager while an old installation is prepared

On 21 November 2026 the installed **Rasta 1.1.57** local test build reported two first-install workers still waiting for Launch. The last recorded Local Test bulk removal started at 14:47 Tehran time. The T3 Code 0.1.11 and Antigravity 2.34.0 workers reported ready at 15:15 and 17:14, before the replacement build. The manager had reused their persisted job state.

- Ran the installed manager’s per-target removal for T3 and Antigravity. Both reported completed removal. Subsequent status reported both connections uninstalled, with no cached version. Their support directories and worker processes were gone.
- Library now identifies which test build prepared a job, including older jobs through their worker runtime receipts. A different manager build offers a fresh install and cancels and clears the stale preparation before checking its signed feed. Bulk removal also finds prepared jobs recorded by the other manager profile.
- Verification: 29 focused manager, removal and updater tests and the language and type checks passed. The tests cover a legacy preparation, a same-build resume, a different-build fresh state, and cleanup through bulk removal across manager profiles.
- Native acceptance of the code change is pending a build carrying it. Prepare a first installation in one local test build, replace the manager with another build at the same version, and verify that Library offers Install Rasta and can prepare the new package.

### Display the full name of each imported font face

Status is in review for owner feedback in the simulated preview. Library and the shared host panel use the font's internal full name and fall back to the family and style records. Previously imported files are read the same way and keep their saved selection. Each TTF or OTF file remains a separate choice. The existing shadcn Select keeps its standard height for short names and grows to fit longer ones.

- Acceptance: import regular and bold files from one family, see both complete names, and switch between them. The reading preview or host must use the chosen face. A long name must remain visible in the selected control and the menu.
- Verification: all 202 serial unit tests passed. The storage and RPC tests confirmed the full names and exact selected bytes for new and previously imported files. The manager font flow covered import, selection, preview, and removal. A long-name fixture fit the 350-pixel panel in Chromium and WebKit in light and dark mode. The Electron fixture verified the selected bold PostScript face drew Persian glyphs. The Gemini SwiftUI text fixture, language check, and UI builds passed.
- Broader checks: the manager smoke test timed out while waiting for a core update retry, the shared panel smoke test timed out opening Text size, and the Gemini native smoke fixture stopped at the response direction control and character hit test. The installed hosts have not been manually tested with this change.
- Owner check: open http://127.0.0.1:5173/, choose Codex in Library, and open Reading. Add two weights of the same family with Add font. Open Reading font and switch between the full names to compare the live sample. The simulated shortcut uses http://127.0.0.1:5173/panel-preview.
- Reusable design guidance: documented readable names in compact Select controls in crafted-shadcn-ui and verified the exported ZIP.

### Lighten the typography controls in the dark host panel

Status is in review for visual feedback. The shared host panel uses the existing neutral accent fill (#303030) for the Font, Size and Spacing controls in dark appearance. The fill stays steady on hover and while the menu is open.

- Verification: all three controls rendered with the expected fill in Chromium and WebKit, in both appearances at 350 pixels wide. Keyboard opening, Escape dismissal and focus return passed. The panel build and language check passed.
- Owner check: open the simulated host at http://127.0.0.1:5173/panel-preview, open Rasta, and expand Typography.

### Center the font removal confirmation in the host panel

Status is in review for visual feedback. The confirmation is centered on both axes of the shared host panel and follows the panel when it resizes. The dialog body scrolls when the available height is limited.

- Verification: Chromium and WebKit checks passed in light and dark appearance across three viewport sizes, including a 342 by 365 viewport. Cancel returned focus to Font, and confirming removal kept the panel open and selected the fallback font. The full connection panel smoke test, panel build and language check passed.
- Owner check: in the simulated host at http://127.0.0.1:5173/panel-preview, open Typography, add another font, and choose its removal action.
- Reusable design guidance: documented centering confirmations within embedded panels and verified the exported crafted-shadcn-ui ZIP and manifest.

### Refine the host panel accordion titles

Status is in review for visual feedback. The Reading and Typography headings in the shared host panel use 13 px medium text with their existing 36 px trigger height.

- Verification: Chromium and WebKit rendered both titles at 13 px and weight 500 in light and dark appearance at a 342 px viewport. Both triggers responded to Enter. The panel build and language check passed.
- Owner check: open Rasta in the simulated host at http://127.0.0.1:5173/panel-preview and review the two headings.

### Clarify the font menu hierarchy in the host panel

Status is in review for visual feedback. The font menu uses the shared popover shadow directly and has no outer border, following owner feedback. Font options and Add font use medium weight. The selected font uses semibold and full foreground color.

- Verification: Chromium and WebKit returned no menu shadow before the fix. After the border was removed, focused checks reported a visible shadow, zero border width and the intended weights in light and dark appearance at a 342 px viewport. Selection, Escape dismissal and focus return passed. The panel build and language check passed again.
- Owner check: open Rasta in the simulated host at http://127.0.0.1:5173/panel-preview, expand Typography, and open Font. Add another font to compare selected and unselected options.

### Distinguish expanded headings and selected values in the host panel

Status is in review for visual feedback. An expanded accordion title stays white in dark appearance and uses the primary text color in light appearance. Typography controls use muted regular labels and medium foreground values. The gap between rows is 4 px and each trigger is 32 px high.

- Verification: Chromium and WebKit checks passed in both appearances at a 342 px viewport. The checks covered open and closed heading colors, keyboard expansion, label and value styles, row spacing, and font menu dismissal. The panel build and language check passed.
- Owner check: open Rasta in the simulated host at http://127.0.0.1:5173/panel-preview and move the pointer away after expanding Typography.
- Reusable design guidance: documented how to preserve the expanded heading color after pointer exit and keyboard focus changes.

### Align font-menu entry with the other Typography controls

Status is in review for native visual feedback. The first OpenCode 2.3.2 fix replaced menu scaling with a shared fade and 4 px vertical entry for Font, Size and Spacing. The embedded panel reads keyboard modality from its own surface so keyboard openings are immediate.

- Verification: The position and width regression assertion failed with the old animation. In the OpenCode preview, Chromium and WebKit verified all three menus at 940 px and 342 px, including placement above and below the trigger, reduced motion, keyboard opening and focus return after Escape.
- The full connection-panel smoke test passed in Chromium and WebKit on retry after a timeout in the update-toast check. The panel build, language check and all four disposable desktop Electron fixtures passed.
- Reusable design guidance: documented matching vertical entry and scoped keyboard modality for related menus. The skill validator and portable export passed.
- Follow-up on 22 November: the owner still saw the menu slide horizontally. Frame sampling reproduced about 5 px of drift at a 342 px viewport. Radix opened the menu on pointer down and measured the Font button while its pressed scale was active. On release the anchor grew, the menu width transitioned, and Radix moved the menu to keep its right edge aligned. The Font anchor now keeps its full size while pressed, and the shared menu style limits motion to the entry animation.
- Follow-up verification: the new press-and-release geometry check failed before the fix. The rebuilt panel passed the same check in Chromium and WebKit. The full panel smoke test passed in both engines on rerun after a timeout waiting for the close button in WebKit. All four desktop Electron fixtures and the language check passed. The reusable guidance and portable export now cover anchor sizing and measurement across pointer release.
- Owner check: open the OpenCode simulation at http://127.0.0.1:5173/panel-preview?host=opencode and compare Font, Size and Spacing under Typography. The change is local and awaits native verification in OpenCode.

### Skip repeated reading preference selections

Status is in review in the local preview. Selecting the effective font, size or spacing closes the menu without sending a save request or showing a save notification. The preference services also skip writes when the requested values already match the effective settings.

- Acceptance: with Size at 16 px, choose 16 px again using the pointer or keyboard. The menu closes without saving. Choosing 18 px sends one save and updates the selected value.
- Verification: Chromium and WebKit passed the 16 px and 18 px checks in Library and the simulated host panel. The full connection-panel smoke test also passed in both engines, including repeated font and spacing selections. All 206 serial unit tests, the language check and the panel build passed.
- Owner check: open http://127.0.0.1:5173/panel-preview and choose the current Size under Typography. The preview simulates the host. Native acceptance remains pending.
- Reusable guidance: updated crafted-shadcn-ui for unchanged setting selections. Validation and portable export passed.

### Skip repeated selections in Rasta settings

Status is in review in the local preview. Re-selecting the active Appearance value leaves browser storage untouched. The update-channel control only sends a request for a channel change. Re-selecting the current T3 preview scenario closes its menu without resetting the fixture.

- Acceptance: activate System with the pointer and keyboard while System is selected, then choose Light. The first two actions leave storage empty, and the third saves Light once. Re-select the current preview scenario before and after choosing another scenario and verify one fixture change.
- Verification: Chromium and WebKit passed the appearance and preview scenario checks. Both browsers also verified one request per switch from Stable to Private Beta and back. The full Chromium manager smoke test and all 26 relevant unit tests passed along with the language check, TypeScript check and manager UI build.
- Owner check: open http://127.0.0.1:5173/, open Rasta settings, and choose the active Appearance option again. Native acceptance remains pending.

### Remove superseded signed build outputs

Completed on 22 November 2026. Removed 12 superseded local test DMGs, one duplicate Private Beta DMG, and temporary build, extraction, and verification outputs. Available disk space increased by 54.8 GB during cleanup.

- Verified the delivered `20261122-013123` DMG against its recorded SHA-256 after cleanup. Retained one set of the Private Beta release packages and manifests for release verification. The installed manager and host state were outside the cleanup scope.

### Reclaim superseded update files after installation

Status is in review for native Library and manager update acceptance. After a Library installation reopens the host and confirms reading support, Rasta removes older installer runtime snapshots in that host’s support directory. The installed receipt determines which runtime to keep, so the cleanup also handles a differently signed test build with the same version. Rasta keeps the vendor bundle used by Remove, and leaves newer preparations and other hosts alone.

Rasta’s own updater removes the used download and older staging folders after a completed replacement and reopen request. A failed replacement retains the prepared download for retry and restores the prior app. A cleanup error is recorded separately from the install result.

- Verification. The host worker fixture exercised same-version replacement, an unconfirmed startup, and preservation of the active runtime, a newer snapshot and the vendor backup. All 212 tests in the serial suite passed. Six focused manager updater cases also passed, including failed reopen and denied cleanup for standard and developer bundle identities. The English-copy check and diff whitespace check passed.
- Owner check. From an installed baseline, prepare a signed candidate in Library and choose Launch. Verify that the host reopens with working reading controls, that its older installer snapshots are gone, and that the vendor backup remains available for Remove. Verify the manager’s own updater separately with a signed update. The browser preview simulates installation.

### Diagnose Antigravity launcher panel actions on 2.36.0

Status: in review. The conversation-route regression is reproduced and fixed in source; the installed runtime and owner acceptance remain pending.

- On 29 November 2026, read the installed Antigravity bundle and ASAR: both report 2.36.0; the original entry remains `dist/main.js`. The installed Antigravity with Rasta connection reports 1.0.0 and uses the external `t3-launcher.js` pipe adapter. Its bridge is distinct from the older ASAR adapter. The installed host was not running during diagnosis.
- The installed runtime's read-only `preferences` RPC succeeded. No host launch, replacement, installation, packaging or publication was performed.
- Expanded the disposable launcher Electron fixture to include Antigravity's HTTPS Hub surface and vendor bridge markers. It now clicks Reading off and on, verifies the launcher follows the saved state, and checks reload and excluded-page behavior. The fixture authorizes a synthetic origin; it does not establish that live language-server ownership validation or the owner's exact failing action succeeds.
- Verification: all six launcher fixtures passed (Codex, T3, OpenCode, ZCode, Grok Bot and Antigravity); the existing Antigravity suite passed 12 tests and its isolated Electron smoke; `npm run test:language` passed both checks.
- Next: reproduce the specific nonresponsive action in Antigravity with Rasta, distinguishing an unresponsive menu from a failed save or unchanged rendered text. Native manual acceptance remains pending. No production fix is claimed.

- Follow-up: the owner reported that controls become disabled, then return to their old values. Read-only inspection of the running Antigravity 2.36.0 window showed a conversation URL at `/c/<UUID>?project=outside-of-project`. The launcher allowed only `/`; each subsequent control request was silently rejected by the route check. The live loopback ownership check succeeded independently.
- Fix: permit the observed UUID conversation route, including an optional trailing slash, only on the already authenticated HTTPS loopback origin. The language-server process ownership check, frame isolation, exact origin, guest exclusion and control allowlist remain required.
- Regression evidence: the disposable Antigravity launcher fixture changes from `/` to `/c/<UUID>` with `history.pushState` before saving. Before the fix it failed with `Reading actions must update the host` (`true` instead of `false`). After the fix all six launcher fixtures passed, including the conversation route, direct reload, and excluded pages. Additional route assertions reject other ports, customizations, malformed IDs and nested guest paths.
- The existing 12 Antigravity unit tests, isolated Antigravity Electron smoke and both English-copy checks passed. The complete local release gate is running; its result must pass before packaging. No installed runtime was patched and no native acceptance is claimed.
- The owner explicitly authorized a local test installer at version 1.0.0. The immutable local source snapshot is `d010edd9b7627bc036bdfeca55224b15fee53af1`, saved under `dist/release-review/antigravity-panel-actions-20261129/source`; the working checkout and installed apps remain separate.
- The first packaged trial was rejected before delivery. Artifact-level first-status verification showed that its omitted release build identity allowed a previous cached update offer through; it also lacked the standalone launcher build option. `rejected-build.json` records the rejection. Rebuilding with `ARTL_RELEASE_BUILD_ID=d010edd9b7627bc036bdfeca55224b15fee53af1` and `ARTL_STANDALONE_LAUNCHERS=1` preserves the existing launcher mode and enables Library-only update cache filtering. The complete release gate is repeated by the authorized builder.
- Delivery candidate: `dist/release-review/antigravity-panel-actions-20261129/output-corrected/Rasta-Local-Test-1.0.0-darwin-arm64-20261129-020700.dmg` and matching updater ZIP. The complete gate passed on the fixed source snapshot: 213 unit tests, 73 security tests, language checks, TypeScript, Chromium/WebKit production UI, isolated GUI/font/launcher/desktop/Antigravity/Gemini suites. Scanner: Gitleaks 8.30.1; dependency audits reported no vulnerabilities. Exact commands, lockfile digests, source commit and artifacts are recorded in `output-corrected/verification.json` and `security-checks.json`.
- Artifact checks passed for all eight signed Library packages, the single arm64 slices, matching signed feed digests, the manager ZIP and read-only DMG contents, and ad hoc macOS signatures. The existing pinned Ed25519 key authenticated the local package feeds and updater archive. DMG SHA-256: `52c2b5416884f44f1c9fff0be8cc45bd2623b3872a83802bc3a6daa8c050438e`; ZIP SHA-256: `fd965b8c13cf0c0911846be01f1ae7322e581e03c0f841d73263add4d93ab1ff`.
- For each packaged host, isolated artifact-level checks seeded a previous build's cached update result, verified first status discards it, and checked the intended signed 1.0.0 feed twice (initial check and Refresh). Higher-numbered obsolete Setup metadata was ignored; a newer compatible synthetic signed Library release was offered. Claude and Gemini retain their existing unavailable status in this standalone-launcher trial. Detailed per-host versions and outcomes are in `output-corrected/feed-checks.json`.
- Prepared the packaged Antigravity launcher against a disposable copy of the actual 2.36.0 vendor bundle, without launch or commit. Its publisher signature remained valid; the new launcher was signed arm64, named `Antigravity (with Rasta)`, and used the original icon. The installed original archive hash was unchanged. See `output-corrected/antigravity-stage.json`.
- The DMG packaging helper encountered a temporary Finder/mount cleanup failure on its first corrected attempt. The owned temporary image was detached, and the same reviewed app was packaged successfully with the authorized DMG helper. `dmg-retry.log` and the independent read-only image verification record the result; no app bytes were rebuilt for that retry.
- Compared with the preceding 1.0.0 local test: DMG is 50,942,564 bytes (1,755,206 fewer); updater ZIP is 46,968,660 bytes (1,566,893 fewer). Native owner acceptance remains pending. Replace Rasta.app manually, prepare Antigravity in Library from the existing connection, then choose Launch and verify Reading, Typography, conversation changes and persistence after reopening. Do not publish this candidate without separate authorization and exact-byte native acceptance.
### Package signature-preserving Claude and Gemini readers — 2026-11-29

Status: rejected by the owner for the intended in-app styling behavior; the copied-text reader does not satisfy that goal. The owner requested adding the floating-reader experiment to the installer at the existing version, 1.0.0. In the local standalone-launcher candidate, Claude and Gemini use a separate Swift/WebKit reading window. The same shared reading controls and each connection's preferences are reused. Copy text in the official app, then choose Read copied text. Optional selected-text access uses existing Accessibility authorization. Settings affect the reading window; the vendor conversation remains under the vendor's control.

Local checks and candidate evidence are kept in `dist/release-review/reader-installer-20261129/`. The candidate preserves the latest other-host launcher and Antigravity panel changes. Original installed apps stay untouched during preparation and isolated tests. The owner chooses Launch through Library and verifies the displayed installed version, app behavior, custom font, size, spacing, direction and removal. Publication and a version change are not authorized.

- Delivered local candidate: `dist/release-review/reader-installer-20261129/output/Rasta-Local-Test-1.0.0-darwin-arm64-20261129-022400.dmg`, with matching updater ZIP. Reviewed commit: `abb361a6df8ee715623effafdc5698f0650b6fd8`. DMG SHA-256: `8392fb949dca7ae68b591c356d0b8cc5eaea1876c7faf8909925afa50c60faa7`. Version remains 1.0.0; nothing was published.
- Verification: the full gate passed on the exact reviewed source: 216 serial unit tests, 73 security tests, language, TypeScript, Chromium/WebKit production UI and reader controls, Electron fonts and launchers, and native desktop/Antigravity/Gemini fixtures. Gitleaks 8.30.1 and locked dependency audits reported no findings. Exact commands, scanner versions, lockfile digests and artifact sizes are in `output/security-checks.json` and `output/verification.json`.
- The final DMG mounted read-only and matched the updater ZIP. All eight full and compact connection signatures, arm64 binaries and signed feed digests passed. Artifact-level first check and Refresh fixtures ignored previous-build caches and obsolete Setup offers, while offering a newer compatible signed Library release for every target. The local builder now binds these caches to the reviewed commit automatically.
- Native diagnostics on isolated Claude 6.28899.6 and Gemini 1.150.3.1601 copies passed custom font loading, 18 px size, 1.8 spacing, RTL, shared controls and removal. The exact packaged Library engines downloaded and prepared both connections to ready-to-install, then cancelled before Launch with vendor signatures intact. The owner still needs to replace Rasta.app, prepare each connection from Library, choose Launch, confirm installed 1.0.0 and test host operation and removal. These diagnostics are not manual acceptance. Other hosts remain in the catalog with their existing launcher behavior.

### Owner-requested artifact cleanup · 2026-11-29

Removed abandoned legacy staging, obsolete review packages, extracted Setup/manager app copies and generated dist/dependency folders inside disposable source snapshots under `dist/release-review/`. Preserved the latest `reader-installer-20261129/output` DMG, ZIP and evidence, plus all current full/compact connection ZIPs and packages.json in its build output. Delivery checksums passed; retained source snapshots, signing material and installed apps were untouched.

The portfolio cleanup reclaimed approximately 57 GiB in total; this is a whole-volume free-space delta, not a per-project measurement. Full deleted-path and protected-file evidence is recorded in Product Desk at `products/product-desk/maintenance/artifact-cleanup-2026-11-29.json`. No build or installation was performed.

### Explain duplicate Storage application entries · 2026-11-29

The owner's screenshots at 12:38 Tehran precede the artifact cleanup started at 12:39:02. The screenshot breadcrumb points into `dist/release-review/.../verified/.../full/`, an extracted test package, rather than /Applications. A post-cleanup filesystem scan found no remaining Rasta/Orbilap .app bundles inside the canonical portfolio (dependency and reference trees excluded). Spotlight also exposed 16 old Rasta Setup/T3 Setup copies in two AiturnDiagnostics snapshot trees outside 7SkyLab. Those obsolete extracted dist bundles were removed; diagnostic source snapshots and notes, installed apps and current connection support directories were preserved. The immediate measured extra free-space delta was effectively zero, so no additional reclaimed-space claim is made.

Creation mechanism: `tools/local-candidate-build.mjs` builds a Setup app per target, extracts verified compact packages and prepares connections under `dist/local-candidate/test-home`. It cleans the temporary DMG image staging folder but does not remove these extracted apps/test-home at successful completion. Separate disposable dated source/build directories therefore accumulate copies. `tools/build-gui.mjs` uses the Rasta Setup name and generated Rasta icon for internal installer packages; `bin/lib/t3-launcher-install.js` separately assigns the original host icon and `(with Rasta)` display name to installed launchers. Old snapshot bundles retain their own historical metadata and icons; seeing them does not establish that the current installed launcher reverted. The public release builder does remove its scratch directory on success; its error path retains evidence. No automatic cleanup or branding code was changed in this investigation.

### Required follow-up: enforce cleanup in scripts and measure packaging latency · 2026-11-29

Status: open implementation work. The owner explicitly requested recording automatic build/test artifact cleanup. AGENTS.md rules are not script enforcement. Implement cleanup in the actual local-candidate/test packaging paths after a verified run; preserve exact required delivery bytes, current signed connection archives, active processes and necessary failure evidence. Acceptance: run the applicable pipeline twice against isolated output/state, verify current checksums and connection preparation, and confirm no extracted .app, temporary test-home, staging or superseded output accumulates. No packaging/cleanup implementation is claimed by this record.

Latency investigation: inspected `tools/local-candidate-build.mjs`, `tools/build-gui.mjs`, `tools/build-manager.mjs`, `tools/release-check.mjs` and the retained reader-installer build-cache-bound.log. Local packaging invokes the complete sequential release gate (security, language, serial unit suite, security suite, TypeScript, production UI, Electron and native host fixtures), then builds all eight catalog targets sequentially. Each target recompiles the same Swift packaging helper and rebuilds/typechecks the shared panel UI; the log confirms eight repeated helper compiler diagnostics and eight target panel builds. Claude and Gemini each additionally build the reader UI. Every target is archived, signed and later extracted/prepared again for Library verification before manager packaging and DMG generation.

Observed Vite bundle lines range from 125 to 196 ms in that run; those are Vite-only durations and exclude TypeScript, native compilation, tests and archive work. The log does not provide complete per-stage timings, so no measured ranking, total duration or speedup percentage is asserted. Reuse a verified shared helper per source/toolchain/architecture and shared panel/reader UI per mode, retaining the required release checks. Add phase timing before measuring improvements. This optimization remains unimplemented. The Orbilap compiler caches removed during disk maintenance will also require regeneration on its next native build.

### Reduce repeated compilation and release checks · 2026-11-29

Implementation and two consecutive full local packaging runs completed. Evidence is recorded in `docs/verification/build-performance-2026-11-29/summary.json`. Existing product/UI work, versions, installed apps and prior delivered packages were preserved.

- GUI, manager and DMG builders reuse source/toolchain/SDK/architecture-aware native helpers, mode-specific UI output and icon artwork. Cache products are verified by content hash, partial/changed-input builds are rejected, and retention is bounded to 24 entries / 128 MiB. The cache contains no app bundles, signing material or accounts. Packaging still applies and verifies each required signature.
- The release gate inventories all unit-test files and executes each once, partitioned into language, security and regular groups. Existing browser/Electron/native integration fixtures remain. A changed wrapper command requires coverage review; added tests verify the complete inventory, failure handling, invalidation and cleanup. Independent security scanning and artifact verification were retained.
- The local builder now emits and independently verifies both DMG and updater ZIP, including all eight full/compact connection packages, before cleaning generated .app copies, verified extractions and synthetic test-home in a finally block. The current manager and connection archives plus concise evidence remain. Old bespoke finalizers must use delivered archives, not expect extracted app copies to persist.

Local measurements: common Swift compilation 1.917 s vs cached lookup 0.00025 s; shared panel build 3.823 s vs cached lookup 0.0035 s. Two direct GUI package builds (Codex then T3) measured 3.63 s and 1.02 s, retaining arm64 and strict/deep signatures. Full release checking measured 183.14 s before unit-test deduplication and 141.03 s after, about 23% less in those individual runs. Cache microbenchmarks exclude copying restored output and are not whole-installer speedups. The first complete new local packaging phase, including final verification, took 73.95 s after its security/test gate.

The first attempt on a live changing source was rejected by the source-equality guard. Final packaging uses an isolated fixed snapshot, not an unreviewed blend of concurrent work. A disposable dependency symlink initially failed strict bundle validation; materializing that temporary build's dependencies resolved it without weakening verification or changing production copying. A missing Electron dependency caused an initial download; its pinned ZIP checksum was verified, the duplicate download deleted, and the installed test dependency kept.

The already-run complete gate and new build-policy tests passed. This tooling task does not grant public release or manual native acceptance; disposable delivery images are for verification and will be removed after recording checks. Required existing deliverables remain unchanged.


Final verification: both isolated complete pipelines passed security/release checking and all eight connection preparations, then independently verified the manager ZIP, DMG, strict/deep signatures, architecture and full/compact packages. Packaging plus artifact verification took 73.95 s and 76.03 s (excluding the required gate). The repeat gate took 149.49 s, compared with a separate earlier 141.03 s deduplicated run; system load affects timing. No extracted .app bundles, verified directory or synthetic test-home remained after the second command. The small generated-product cache was imported into the canonical checkout for future builds. Temporary delivery images, duplicated dependency trees, source snapshots and benchmark executables from this task were removed after their hashes and concise evidence were saved. The existing delivered candidate and current installed apps were preserved.

### Fast same-version test output policy · 2026-11-29

Owner decision supersedes the earlier requirement for a full release gate before every local test output. The local candidate builder defaults to test scope for the existing source version, and uses buildPurpose to force the full gate when a different version is requested or RASTA_LOCAL_CHECKS=release is set. Public build/publish paths retain their full gate. Test mode skips security scans, full unit/browser/native suites, connection installation rehearsals and repeated archive extractions. Source match, compile/typecheck, required package signing/digests, architecture, manager self-test, ZIP/DMG integrity and cleanup remain. build-purpose.json and the local verification report list the skipped scope; a stale security-checks.json is removed when reusing a test output directory.

Verification: a real same-version local build completed in 58.97 seconds with no release:check invocation, security report or Library installation rehearsals. Strict artifact signatures/architecture and manager ZIP/DMG checks passed; no extracted app copies remained. Build-purpose and release-check-plan tests passed, including explicit release, changed-version escalation and invalid mode rejection. Full security/regression suites were intentionally not run for this test output, per the owner's request. Temporary installers and source/dependency copies were deleted after recording evidence in docs/verification/local-test-policy-2026-11-29. Nothing was published, installed or version-bumped.

### Automate Claude debugger connection without changing the vendor bundle · 2026-11-29

Status: in review for native acceptance. The owner asked for automatic attachment whenever Claude starts, replacing the repeated manual Main Process Debugger menu action. The same-version Apple Silicon local candidate is prepared; no publication or version change is authorized.

- The signed connection launcher invokes its own scoped Swift Accessibility helper only for the exact configured Claude process and publisher-signed bundle. Developer Mode and macOS Accessibility require one-time setup. The helper opens only the expected Developer menu action, skips an already enabled debugger and dismisses only its known informational alert. Existing inspector process/executable authentication, shared reading controls, fonts, per-host preferences and debugger-port closure remain.
- After the first successful connection, a background observer reconnects when the exact original Claude app starts from Finder or Dock. A per-user LaunchAgent resumes observation at login. Observer launches never start a closed host, including a quit/connect race. Removal checks ownership and removes only Claude's registration. Permission denial or changed menu labels fail with a bounded diagnostic; native automation with the owner's permission is not yet accepted.
- Reviewed immutable source: `5d61f8338903d563b74a434d5c5e67019f6d8f8e`, retained at `refs/codex/local-test/claude-autoconnect`. Version is 1.0.0 / darwin-arm64. Delivered DMG: `dist/local-test/Rasta-Local-Test-1.0.0-darwin-arm64.dmg`; matching updater ZIP is beside it. DMG SHA-256: `726a18613987e1a3c8b94c220b0179e1958f40c09c22d1a0f93d21b701101be1`. ZIP SHA-256: `b84aa7fce49edc4b1b566cbe9dbf9ce078af263b2eeedc303307c06dc4e08e73`.
- Checks passed: 13 focused ownership/inspector/compatibility/cache cases, two English-language checks, JavaScript syntax, TypeScript, arm64 Swift compilation, native refusal before AX when launched without its own receipt, package signatures/architecture/checksums and matching manager ZIP/DMG contents. Signature-call mocks in the focused agent fixture do not establish native Accessibility acceptance. Exact packaged signed Library feed tests passed initial check, Refresh, stale-cache rejection, obsolete Setup rejection and newer compatible offers for all eight targets. The fixture injects network responses and does not install connections.
- Claude 6.28899.6 still passes strict/deep vendor verification: team Q6L2SF6YDW, CDHash `776d419fbd6d7ed31157f87c6d1f48069bc8517b`, unchanged from the earlier real-chat bridge test. The candidate changes Claude automation only; Gemini retains its existing connection behavior. Full security scans, full regression/browser/native suites, other-platform builds and installation rehearsals were intentionally deferred under the owner's same-version test-output policy. This is not public release approval.
- Two consecutive complete local builds from the first fixed snapshot and a final build after the observer race fix all passed packaging and automatic intermediate cleanup. No generated app copies, verified extractions or test-home remained. The final build's packaging and artifact verification took 62.09 seconds. Detailed checks, exact versions and remaining acceptance are in `docs/verification/claude-autoconnect/`.
- Cleanup: replaced the superseded stable candidate (102,847,695 bytes, including obsolete evidence) after verifying the replacement. Removed the named disposable `/private/tmp/rasta-claude-auto-tw8vir1f` source/build/helper and duplicate-output trees: 678,757,145 logical bytes; measured whole-volume free-space increase was 351,457,280 bytes and may include unrelated concurrent activity. Preserved the source Git ref, installed apps, signing material, active real-Claude preview runtime, active dependencies and bounded compiler/UI cache (15,615,192 bytes). The only project-owned file at least 100 MB is the active Electron test framework, 191,741,200 bytes. Current generated aggregates and retention purposes are recorded in `cleanup.json`; the new DMG/ZIP pair remains for the owner, the distinct current release remains, and historical source/rollback evidence is preserved.
- Owner acceptance: manually replace Rasta.app from the DMG, prepare/repair Claude through the existing Library connection and choose Launch. Confirm installed 1.0.0. Allow Claude (with Rasta) in Accessibility once and reopen it, then verify in-chat font/size/spacing/RTL. Quit only Claude and reopen its original icon to verify automatic attachment. Repeat after login, check the debug port closes, then test Library removal and independent remaining hosts. The real automatic menu action, original-icon restart and login behavior remain pending. See `dist/local-test/TESTING.md`.


### Diagnose installed Claude startup warning · 2026-11-29

Status: in review; original-host startup and Accessibility acceptance remain pending. The owner supplied the installed/startup-unconfirmed Library screen. Read-only inspection confirmed the newest candidate's runtime sources match the checkout and the current launcher contains the automatic debugger helper. No new installer is required for this observation. The installed original Claude was closed and no automatic login registration or new bridge marker existed. An obsolete Claude (with Rasta) reader process from 16:31 was still resident despite replacement of its bundle on disk; macOS could therefore reuse that existing process when asked to open the launcher. The Computer Use service timed out for both path and bundle-ID inspection, so no UI error text or Accessibility state was established.

After exact executable/PID revalidation, stopped only the obsolete project-owned reader (PID 41917) and started the installed current Rasta observer with --observe. It remained running with an empty diagnostic log and did not launch the closed original Claude. The owner still needs to open the original Claude icon, allow Accessibility for Claude (with Rasta) if requested, reopen the connection if needed, and use Refresh status. No original app was closed, launched or replaced; no TCC settings or app data were changed. This resolves the stale resident-helper state, not native acceptance of automatic attachment. Evidence: docs/verification/claude-autoconnect/native-startup-diagnosis.json. No build or new large artifact was produced; the >=100 MB inventory remains the active 191,741,200-byte Electron framework. Existing deliverable, source/rollback evidence, bounded cache and active runtimes remain necessary and preserved.


### Identify the repeated Claude startup failure · 2026-11-29

Status: waiting for owner Accessibility setup. After the owner opened the connection and kept its window open, the original Claude process and the current launcher were both observed. A direct bounded `--observe` invocation of the installed signed launcher exited 1 and reported: Allow Claude (with Rasta) in macOS System Settings → Privacy & Security → Accessibility once, then open Claude (with Rasta) again. This is the observed current cause; the previous stale-reader finding alone did not resolve attachment. No inspector listener or automatic login agent was present. The generic Library startup warning does not expose this launcher prerequisite. The owner was asked to grant Accessibility and reopen the connection; no system permission was changed by the agent. Original Claude was not closed/replaced/restarted. Computer Use state inspection timed out again, so its error dialog was not read by UI automation. Evidence: docs/verification/claude-autoconnect/current-observer-result.json. No new build or large artifact was created. Retained artifact/dependency inventory remains the recorded current candidate, bounded cache and active Electron dependency.


### Confirm native Claude connection and correct stale Library warning · 2026-11-29

Status: prior connection accepted for in-chat button/font; new manager status correction in review. After enabling Accessibility, the owner explicitly confirmed that the Rasta button and font changes work inside Claude. The installed bridge marker matched the real process, renderer-ready.json confirmed the shared controls, the per-user login agent existed and the scoped debugger port was closed. The official 6.28899.6 signature remains strict/deep valid with unchanged CDHash 776d419fbd6d7ed31157f87c6d1f48069bc8517b. Original-icon restart, login and removal remain pending acceptance.

The repeated Library warning had a second cause: its recovery check required codex-native.json even for launcher connections, which intentionally preserve the vendor bundle. The corrected check verifies the current signed launcher receipt, matching runtime/app/version/config and a renderer confirmation newer than the failed job. The exact installed connection qualifies under the corrected read-only check. Stale readiness, other apps/versions/runtimes and rejected signatures remain failures. No installed status was manually overwritten.

A bounded diagnostic invocation raced a host transition and passed a nonnumeric PID. The installed helper fell through to ordinary launch behavior; the diagnostic timed out and may have opened the host. Added argument rejection before launcher behavior. Three malformed native debugger calls now exit 20 without starting a host. No original host was terminated or replaced.

Delivered the same-version 1.0.0 darwin-arm64 test candidate from reviewed source 03c6281e1930364ae68c148fff2b27ea8959f557, preserved at refs/codex/local-test/claude-startup-status. Current DMG: dist/local-test/Rasta-Local-Test-1.0.0-darwin-arm64.dmg, 53,754,011 bytes, SHA-256 6c8cbe071531f18b05a3e5460e5f8b5b966f4153c0546f1802f79ff563419298. Matching updater ZIP: 49,732,849 bytes, SHA-256 ce4cbd86f25ede59e50a52f042489ccc0038bd5a593d4bf45aaef0663d7d0b93. Replaced the previous local test bytes only after verifying the new output. No version change or publication occurred.

Checks: two focused startup regression tests, three malformed native argument cases against the compiled arm64 helper, two English-language checks, compilation/typechecking, package signatures/checksums/architecture, manager self-test and ZIP/DMG match passed. All eight exact packaged signed Library feeds passed first check, Refresh, stale cached-offer rejection, obsolete Setup rejection and newer compatible offers. Feed tests use injected responses, not installation acceptance. Packaging and artifact verification took 57.24 seconds. Full security, regression, browser/native suites, installation rehearsals and other-platform builds were intentionally deferred under the same-version test policy. Detailed evidence is in docs/verification/claude-autoconnect/status-*.json and library-reconciliation.json.

Cleanup: builder left no extracted app, verified directory or test-home. Deleted this task's named /private/tmp/rasta-claude-status-tug6o_ek source/build/output trees and state marker after preserving the source Git ref and final archives: 465,242,813 logical bytes; measured whole-volume free-space increase 473,853,952 bytes may include concurrent activity. Superseded stable DMG/ZIP totaled 103,478,798 bytes. The only canonical project file at least 100 MB remains the active Electron framework, 191,741,200 bytes. Current deliverables, distinct release, historical source/rollback evidence and bounded cache remain necessary. Installed runtime data and signing material were preserved. Retained aggregate sizes and purposes are recorded in status-cleanup.json.

Owner check: replace only Rasta.app from the new DMG, then Refresh status in Claude's Library card. The warning should clear and installed 1.0.0 remain visible. Keep the working Claude connection; it needs no reinstall for the manager-only status correction. Confirm its in-chat controls still work. A later connection replacement with a differently signed ad hoc helper may require renewed Accessibility authorization. No native acceptance of this exact new manager binary has been claimed.


### Explain renewed Claude Accessibility authorization after reinstall · 2026-11-29

Status: diagnosed; durable installer correction remains open. The owner reinstalled Claude (with Rasta) and reported another permission request while its displayed System Settings switch was enabled. The installed helper has an ad hoc signature, no TeamIdentifier and a hash-only designated requirement (CDHash 12bd747d84e665408cd843e670cc85f1075577da). The install stage embeds a new random runtime path in sealed connection.json and signs the entire launcher again. This changes the permission-bearing code identity on repair even when its input executable is unchanged. No persistent valid code-signing identity was available on this machine. The original Claude signature is independent of this Rasta helper identity.

Reproduced with two small disposable copies of the installed launcher: identical input executable bytes and only different embedded runtime paths yielded different strict-valid ad hoc designated requirements. First fixture attempts did not yield evidence because codesign split output between stdout/stderr and the signed executable hash itself changes with the resource seal; the corrected fixture compares identical input executable bytes before signing. All temporary copies from every attempt were removed. No host was launched/replaced, TCC entry read/reset, permission changed or new installer built. Evidence: docs/verification/claude-autoconnect/permission-identity.json. Apple's code-requirement documentation explains that privacy authorization is matched to the recorded designated requirement, not just the app's displayed name.

Immediate owner recovery: remove only Claude (with Rasta) from the Accessibility list, add the current /Applications/Claude (with Rasta).app again, authorize it and reopen the connection. Do not remove the original Claude entry or reset all privacy permissions. Reauthorization after another ad hoc replacement may still be required. The previous general one-time setup claim is too broad for mutable ad hoc test bundles. Follow-up engineering: keep changing connection receipts outside the sealed permission-bearing app and preserve stable helper identity; changing the native helper binary under ad hoc signing will still change identity, so version-to-version continuity requires persistent certificate-based signing. This has not been implemented or accepted by this diagnosis.

Housekeeping: no new large artifact retained; all rasta-claude-identity-* fixture trees are gone. Existing current DMG/ZIP, distinct release output, source/rollback evidence, bounded cache and installed app/runtime state remain needed and preserved. The canonical >=100 MB inventory still contains only the active 191,741,200-byte Electron test framework. Full regression and packaging checks were unnecessary for this read-only diagnosis; the language check and diff whitespace check passed after recording it.


### Preserve Claude permission identity across reinstall · 2026-11-29

Status: implemented and packaged; in review for native privacy acceptance. The owner requested eliminating renewed Accessibility requests and duplicate displayed entries on repeated Claude connection installation. The new installer removes changing runtime/app/version state from the sealed Claude launcher. A fixed schema marker remains signed; the exact connection state is stored as an owner-only external receipt at Rasta Claude/launcher-connection.json. Native reads use O_NOFOLLOW and fstat with owner, permissions, size, exact launcher and app/runtime path checks. JavaScript receipt discovery still verifies the signed launcher and independent runtime ownership. Legacy embedded receipts migrate once; other targets keep their existing receipt format.

Commit verifies the current host and staged signature, updates state atomically and restores previous app/state on failure. Identical signed launcher bytes are retained in place, preserving file/directory identities. Removal validates and removes only the owned Claude receipt and login agent. A genuinely changed native helper is replaced, not falsely reported as preserving authorization. The original Claude app logic, ASAR integrity, official signature, renderer ownership, authenticated updates, TLS and rollback checks remain. No installed apps, privacy permissions or TCC data were changed by this task.

Evidence: 13 focused identity/automation/branding/inspector tests passed, including repeated current-native-helper installation, legacy migration, changed-helper replacement, safe external reads and rollback. Two startup reconciliation tests and four build/cache/output rollback tests passed; both English-language checks passed. These ownership fixtures model only the synthetic publisher requirement, while native compilation/signing and launcher signature verification are real. The initial native fixture needed real directory creation and canonical /var versus /private/var comparisons; subsequent fixtures passed and all temporary app/test-home trees were cleaned.

The exact delivered signed compact Claude package and shared engine were then independently tested against a disposable copy of the actual publisher-signed Claude 6.28899.6 (build 6.28899.6), with no publisher-verification mock. One install and two repairs retained identical executable bytes, sealed resources, CDHash 8c227b9000a5dcec28a5a12116429ec543f50d6a, designated requirement, executable inode and app-directory inode. Both repairs reused the installed app and advanced only the owned external runtime receipt. Removal passed and the vendor bundle remained strict/deep valid. The original installed Claude CDHash remains 776d419fbd6d7ed31157f87c6d1f48069bc8517b, team Q6L2SF6YDW. See docs/verification/claude-autoconnect/packaged-reinstall.json and verify-reinstall.mjs. No TCC prompt or list behavior is established by these isolated commits; native acceptance remains the owner's check.

The repeated build exposed EEXIST in the old output DMG link path. Fixed the local builder to sign/verify a pair in disposable delivery staging, then replace current DMG/ZIP/report with rollback and removal of superseded bytes. Failed placement fixtures preserve the previous pair. Final source 54b2297b3a673b4cce13c40a937a3ba93a5a81d3 is retained at refs/codex/local-test/claude-stable-reinstall. Two consecutive builds from that exact source into the same output directory passed compile/typecheck, architecture, required signatures/digests, manager self-test, all catalog packages and ZIP/DMG matching. Packaging plus verification took 57.67 s and 55.84 s. No app extraction, test-home, verified directory, delivery/backup staging or duplicate output remained. All eight exact packaged signed Library feeds passed first check, Refresh, previous-build cache rejection, obsolete Setup rejection and newer compatible offers.

Version remains 1.0.0, darwin-arm64. Delivered dist/local-test/Rasta-Local-Test-1.0.0-darwin-arm64.dmg is 53,800,958 bytes, SHA-256 5a68fe88d5d91585d7b7fa70295900c169703c64fa94b74f3c73613556b19800. Matching updater ZIP is 49,778,679 bytes, SHA-256 b420b1f2126f2a5c6d19bcbe77ca6ba8883cf46911341e616ed6433c96a41d7a. Exact source, scope, signed package digest and per-host verification are recorded in stable-candidate.json, stable-build-verification.json, stable-consecutive-builds.json and stable-feed-checks.json. Full security/regression/browser/native suites, other-platform builds and unrelated installation rehearsals were intentionally deferred under the owner's same-version local-test policy. Nothing was published and no version changed.

Cleanup completed before handoff: verified replacement removed the superseded stable pair (103,486,860 bytes). Removed the named /private/tmp/rasta-claude-stable-gyni4gfy source/build/output directory and its state marker after preserving source refs and final deliverables: 364,462,201 logical bytes, 371,163,136 allocated bytes; measured whole-volume free-space delta was 372,723,712 bytes and may include other concurrent work/copy-on-write sharing. Test/QA scripts removed their own temporary vendor/setup/launcher copies and test homes in finally/t.after, including failed fixture attempts. No task temporary directory remains. Current DMG/ZIP, distinct release output, existing source/rollback evidence, installed Library-managed runtimes/state, active dependencies/signing material and bounded build cache remain needed. The only canonical file >=100 MB is the active Electron test framework, 191,741,200 bytes; its path and purpose and retained generated aggregates are in stable-cleanup.json.

Owner acceptance: replace Rasta.app, use Claude Library Repair and choose Launch to migrate the old launcher. Refresh alone cannot migrate it. The new native helper changes identity once, so a final authorization renewal/removal of an obsolete displayed entry may be needed. After granting the new stable launcher, repeat Repair/Launch twice with this exact candidate and confirm no new Accessibility request or duplicate entry, installed 1.0.0, working in-chat Rasta/font controls and normal host operation. Check original-icon restart/login and removal separately. Existing stale entries are not automatically deleted. Future changes to native code or other sealed app bytes under ad hoc signing can still require renewed authorization; no persistent certificate identity is available locally. These limits are in dist/local-test/TESTING.md and docs/claude-inspector-connection.md. This candidate is not manually accepted or approved for publication.


### Review previous Claude permission entries · 2026-11-30

The owner requested removal of old permissions. Computer Use inspection of System Settings > Privacy & Security > Device Control and Data Access found exactly one enabled Claude (with Rasta) row and a separate enabled original Claude row. No duplicate Claude launcher entries were visible. The installed launcher now has the stable schema-2 external receipt and CDHash 8c227b9000a5dcec28a5a12116429ec543f50d6a. Because no obsolete Claude entry could be identified, no permission was revoked; the existing connection authorization was preserved. A disabled Rasta Gemini Inspector row was also visible and left unchanged because its lifecycle was not established in this Claude-focused request. The privacy database was not accessed or changed. Evidence: docs/verification/claude-autoconnect/permission-list-review.json. No build or temporary artifact was produced. The >=100 MB audit still contains only the active 191,741,200-byte Electron test dependency; existing current archives, bounded cache, source/rollback evidence and installed state remain necessary and preserved.


### Restore repeated Claude launcher icon opens · 2026-11-30

Status: implemented and packaged; in review for exact-candidate native acceptance. The owner confirmed first launch after fresh setup worked but second clicks on Claude (with Rasta) did not open the app. The resident accessory's reopen delegate only invoked a passive observer check, which intentionally returns when Claude is closed. Explicit opens also did not foreground an already-running host. The fix routes explicit reopen through the authenticated launch adapter in interactive mode, while timer/workspace/login observation stays passive. A busy connection coalesces pending explicit clicks and honors one afterward. The native process's original --observe argument cannot override explicit reopen intent.

Verification: eleven focused cases passed. A compiled native delegate fixture exercises repeated closed-host reopen, same-PID foreground, no host launch on observation and explicit requests queued during an attachment; it simulates the connection callback/PID and does not launch the owner's host. JavaScript checks cover explicit open/foreground and passive no-open behavior. Existing inspector, automation ownership and external-receipt migration/rollback checks passed; unchanged-helper reinstallation still preserves signed identity. Both language checks passed. The exact packaged signed compact Claude connection and shared engine passed one install plus two repairs against a disposable actual publisher-signed 6.28899.6 vendor copy, preserving executable/seal/CDHash and file identities, then removed cleanly with vendor signature intact. This is signing continuity evidence, not Finder/manual acceptance.

Reviewed source d167eef087dddbd7fa7bc9e4cccdf95b2b1a4dd9 is retained at refs/codex/local-test/claude-reopen. Same-version 1.0.0 / darwin-arm64 packaging passed compilation/typecheck, signatures/digests/architecture, manager self-test and matching ZIP/DMG contents. All eight exact signed bundled feeds passed first check, Refresh, stale-cache and obsolete Setup rejection and newer-compatible offers. Packaging/artifact verification took 63.13 seconds. Full security/regression/browser/native suites, other-platform builds and general installation rehearsals were intentionally deferred under the owner's same-version test policy. No version change or publication occurred. No original installed host was launched, closed or replaced and no privacy setting was changed by this task.

Current delivery: dist/local-test/Rasta-Local-Test-1.0.0-darwin-arm64.dmg, 53,830,304 bytes, SHA-256 2205a4aec099e3b8e01179bd27dda478d3919cea9f98499bb96aa8fef015afd0. Matching updater ZIP is 49,806,520 bytes, SHA-256 9c5a53c6235996737f1b1ebd7d8e32d38ca79e08c7fd829a7689f5589daf2035. Official installed Claude version/build remains 6.28899.6, signature strict/deep valid, team Q6L2SF6YDW and CDHash 776d419fbd6d7ed31157f87c6d1f48069bc8517b unchanged. Exact scope/checks are recorded in docs/verification/claude-autoconnect/reopen-candidate.json, reopen-build-verification.json, reopen-tests.json, reopen-feed-checks.json and reopen-packaged-reinstall.json.

Cleanup: builder and fixtures removed generated app/extraction/test-home/delivery folders. Verified promotion replaced the previous stable pair (103,579,637 bytes). Deleted this task's named /private/tmp/rasta-claude-reopen-qi3e8344 source/build/output tree and state marker after preserving source Git ref and delivered archives: 366,153,572 logical bytes, 372,862,976 allocated bytes. Measured whole-volume free-space increase was 374,370,304 bytes and can include concurrent work/copy-on-write effects. No task temporary directory remains. Current DMG/ZIP, distinct existing release output, historical source/rollback evidence, active dependencies/signing material, installed Library-managed data and bounded build cache remain needed. The only canonical file at least 100 MB is the active 191,741,200-byte Electron test framework; retained generated aggregate sizes and purposes are in reopen-cleanup.json.

Owner check: replace Rasta.app, then Claude Library Repair and Launch to install the corrected native helper. Refresh alone does not update it. Because this changes native code, ad hoc Accessibility authorization may need one renewal; same-candidate Repair continues preserving identity afterward. Verify installed 1.0.0 and working font controls, quit Claude with Cmd+Q while leaving the Rasta observer running, then open Claude (with Rasta) twice from Finder/Dock across two quit/open cycles. Also verify an icon click foregrounds a running host and background observation does not start a closed one. Login/removal and exact installed Finder reopen remain pending native acceptance. The new candidate is not manually accepted or approved for publication.


### Guide nontechnical users through Claude connection upgrades · 2026-11-30

Status: implemented, previewed and packaged; in review for native owner acceptance. The owner reported that upgrading a previous connection was confusing, lacked instructions and exposed a permission entry named Previous. The required journey is to automate safe installation/reconnection and guide the owner only for actual OS/host approval. The existing Library layout, shadcn Dialog/controls, explicit Launch, independent reading settings and official host integrity remain.

Claude's included connection update is now named Update Claude connection and explains the saved preferences and approval step. Selecting a Claude card with a pending update or prerequisite opens Installation. A dedicated guide identifies Claude (with Rasta), supports both Accessibility and Device Control and Data Access panel names, opens the fixed System Settings pane, reveals the current verified app in Finder and retries the installed connection without reinstalling. It includes a contextual old-entry recovery disclosure. Native password/Touch ID, permission switches and Developer Mode remain owner actions. Settings navigation never counts as approval or successful setup. The guide and keyboard focus remain stable during local actions, including error recovery.

Structured native reason codes now reach the Node adapter, an owner-only bounded app/runtime-scoped startup record and Library. Known prerequisites are surfaced promptly by the installer instead of a generic startup timeout. The native manager allowlists the new local setup RPC. Actions verify official Claude and installed launcher ownership before fixed open/reveal/retry commands; renderers cannot supply paths or arbitrary commands. On a prerequisite failure the observer stays resident and routes the owner to Library. A denied-to-allowed Accessibility transition retries the same PID automatically; denied timer ticks do not repeatedly prompt. Existing explicit reopen/foreground routing and background no-open behavior remain. Renderer readiness is still checked separately from a launched settings page.

The Previous label came from rollback app copies named Previous.app. New copies retain their original basename inside a rollback folder and are deleted after all commit steps succeed, before reconnecting. Failure restores the previous app/state; tests assert the original rollback basename. Existing old privacy entries are not automatically deleted/reset: the guide tells the owner to remove one only if identifiable as the prior Claude connection and leave original Claude/unrelated entries unchanged. No actual macOS privacy settings or installed host were changed during implementation/tests.

Preview: http://127.0.0.1:5173/?preview=claude-setup (simulated approval), ?preview=claude-developer and ?preview=claude-upgrade. npm run preview:manager remains running for owner iteration. All preview actions are explicitly simulated and installed app data is untouched. Chromium and WebKit fixtures passed light/dark, wide/narrow, reduced-motion, disclosure retention, keyboard focus during a local navigation request, retry completion, Developer Mode guide, reopening the card directly into setup and upgrade-to-approval flow. These are UI/fixture results, not native approval acceptance.

Checks passed: 18 focused host/status/action/identity/inspector/automation/native-delegate cases, two existing manager startup reconciliation cases, two English-language checks, UI TypeScript and production Vite build. The delegate fixture models the connection callback/PID and permission transition; it does not grant Accessibility. The exact delivered compact Claude package/shared engine was then installed and repaired twice on an isolated actual publisher-signed Claude 6.28899.6 copy: executable/resource bytes, CDHash and file identities stayed constant, removal passed and the vendor signature remained intact. All eight exact signed bundled feeds passed first check, Refresh, stale-cache/obsolete Setup rejection and newer-compatible offers. The original installed Claude version/build remains 6.28899.6, team Q6L2SF6YDW, strict/deep valid and CDHash 776d419fbd6d7ed31157f87c6d1f48069bc8517b unchanged.

Reviewed source 9942a499253d445228306cc715a43d583c355342 is retained at refs/codex/local-test/claude-guided-setup. Version stays 1.0.0 / darwin-arm64. Compilation/typecheck, required signatures/checksums/architecture, manager native self-test and ZIP/DMG match passed. Packaging and verification took 61.02 seconds. Delivered dist/local-test/Rasta-Local-Test-1.0.0-darwin-arm64.dmg is 53,896,283 bytes, SHA-256 511cd533d7246375219ca77beef7d6a58914ca066b06f9ce39eeb952529765bf. Matching updater ZIP is 49,871,022 bytes, SHA-256 9ead6c7bcf03e3eecd483608739231342ac9cc5d4a0dce199bf6a919689a3e2c. Exact scope/evidence is recorded under docs/verification/claude-guided-setup. Full security/regression/browser/native suites, unrelated install rehearsals and other-platform builds were intentionally deferred under same-version local-test policy; focused tests above were run for this change. No version change, upload or publication occurred.

Reusable lesson recorded separately: crafted-shadcn-ui now has a conditional rule to automate safe setup preparation, name the exact external OS approval, provide direct navigation/retry, preserve the guide/focus and confirm the real result. Rasta-specific rules remain here. quick_validate.py passed in a disposable PyYAML environment (system Python lacked yaml); export-ui-skill.py verified portable references/name and ZIP round-trip bytes. Current portable export is 1.0.85 at dist/skills/crafted-shadcn-ui.zip plus manifest; skill export is separate from app packaging.

Cleanup completed: superseded stable DMG/ZIP pair (103,636,824 bytes) was replaced only after candidate verification. Deleted named /private/tmp/rasta-claude-guided-o8xciuxr build/source/output, the disposable validator environment, temporary screenshots and task log copies after preserving concise evidence/Git ref/deliverables: 373,719,122 logical bytes. Measured whole-volume free-space delta was 383,565,824 bytes and may include concurrent activity/copy-on-write sharing. Builder and fixtures cleaned extracted app/verified/test-home/delivery copies. The current localhost preview remains active by policy. The only canonical file >=100 MB is the active Electron test framework, 191,741,200 bytes; required current archives, distinct release, existing source/rollback evidence, signing material, installed Library-managed state, active dependencies and bounded cache remain. Retained generated aggregate sizes and purposes are in cleanup.json.

Owner acceptance: manually replace Rasta.app from the delivered DMG, open Claude's Library card, choose Update Claude connection and Launch. Follow the in-app guide if approval is required. Verify System Settings/reveal actions point to the current app, approval causes automatic retry or Check & continue reconnects, guide clears after actual readiness, installed 1.0.0 appears and in-chat fonts work. Check previous-entry guidance, repeated same-candidate repair, quit/reopen, login and removal separately. This exact candidate has not been manually accepted or approved for publication.


### Continue Claude approval inline with visual guidance · 2026-11-30

Status: implemented and packaged; in review for owner UI/native acceptance. The owner corrected the previous guide: approval must remain a continuation of Installation and unfamiliar OS controls should be shown visually with arrows rather than long text. Removed the early return that replaced the installation surface. Claude approval now renders inside the existing Installation status section, after the same four-stage tracker. Package, Verify and Prepare stay checked; Install remains current until readiness. A regression captures the tracker DOM node before Launch and confirms the same node remains during approval. No separate setup page/dialog was added.

Replaced the long default guide with one short instruction and a labeled code-native macOS illustration. The permission row highlights Claude (with Rasta) and points to its switch; Developer Mode illustrates the Help → Troubleshooting menu path; collapsed old-entry recovery numbers removal of an identifiable old entry with minus and addition of the current app with plus. Diagrams use authentic Claude artwork, omit account data and adapt to light/dark and narrow windows. They are explicitly illustrations, not live screenshots or interactive OS controls. Existing direct settings/reveal/retry actions, real readiness checks, host logic and privacy behavior are unchanged. User screenshots and installed OS permission entries were not modified.

Verification passed: TypeScript/Vite, both English-language checks, Chromium and WebKit simulated flows at 1040 and 380 widths in light/dark and reduced motion, keyboard focus through local actions, stable disclosure, inline region, accessible diagram labels, current Install stage, retained stage DOM identity, existing-connection upgrade, retries and completion. Initial and expanded rendered results were visually inspected. Preview remains at http://127.0.0.1:5173/?preview=claude-setup, with simulated developer/update variants. These are UI tests, not actual native acceptance.

Same-version arm64 test packaging from reviewed source 7e02e991527d7906a3345a31f55ed9ed1244ba16 (refs/codex/local-test/claude-inline-setup) passed compilation/typecheck, signatures/digests/architecture, native manager self-test and ZIP/DMG matching. Packaging and verification took 58.30 seconds. All eight exact signed bundled feeds passed initial check, Refresh, stale-cache/obsolete Setup rejection and newer-compatible offers. The exact signed compact Claude connection/shared engine passed install plus two repairs and removal on an isolated actual publisher-signed Claude 6.28899.6 copy, retaining launcher identity and vendor signature. Launcher CDHash 314b8344c6df94b21cca8a4793ab299059272be8 matches the prior guided-setup candidate: this UI revision does not change permission identity. Original Claude version/build is 6.28899.6, strict/deep valid, team Q6L2SF6YDW, CDHash 776d419fbd6d7ed31157f87c6d1f48069bc8517b unchanged. Full release/security/regression suites, unrelated install rehearsals and other-platform builds were deferred under the same-version local-test policy.

Current delivery remains version 1.0.0 / darwin-arm64: dist/local-test/Rasta-Local-Test-1.0.0-darwin-arm64.dmg is 53,916,911 bytes, SHA-256 d1013a37f5299bc3902163eb5797025147c4297c2759e78b868dce6da7bbd6d3; matching ZIP is 49,873,760 bytes, SHA-256 28a4a266d5a223b078407c43fbb3d3c2a7bbfefda17359104a835471f07bc0b6. Compared with prior guided candidate: DMG +20,628 bytes and ZIP +2,738 bytes. No version change, upload or publication occurred. Source, checks and per-host feed reports are under docs/verification/claude-inline-setup.

Reusable UI skill change is recorded separately: amended the existing external-approval rule to keep the ongoing step/tracker and favor a focused annotated image or labeled illustration with short instructions. Product details remain local. quick_validate.py passed in a disposable PyYAML environment; export-ui-skill.py verified portable references/name and ZIP round-trip bytes. Current export is 1.0.86 at dist/skills/crafted-shadcn-ui.zip plus manifest. This is separate from installer packaging.

Cleanup completed: verified promotion replaced the prior local DMG/ZIP pair totaling 103,767,305 bytes. Removed named /private/tmp/rasta-claude-inline-uo7qmlqs build/source/output, disposable skill validator environment, temporary UI screenshots/logs and the superseded project-owned dist/manager-ui compilation output after preserving the new candidate and reusable cache: 375,525,271 logical bytes. Measured whole-volume free-space delta 385,507,328 bytes can include concurrent activity/copy-on-write effects. Builder/fixtures removed extracted app/verified/test-home/delivery copies. Kept the running source preview and current small bounded cache, installed apps/Library-managed data, source/rollback evidence, keys, active dependencies, original user screenshots and current deliverables. The only canonical file >=100 MB is the active 191,741,200-byte Electron test dependency; retained generated aggregate sizes/purposes are recorded in cleanup.json.

Owner check: inspect the simulated inline Installation preview. Replace Rasta.app from the current DMG to test natively, then update Claude through Library and choose Launch as needed. Verify the same stage tracker, illustrated approval, real settings navigation/reconnect and in-chat controls; unchanged connection identity should not itself need a new approval when upgrading from the immediately previous guided candidate. An older native helper identity may still need authorization once. Exact-candidate native acceptance and publication remain pending. No installed host was launched/closed/replaced by this task.


### Simplify Claude approval into an Access step · 2026-11-30

Status: UI implemented and verified in simulated preview; owner design/native acceptance pending. The owner found the inline guide crowded and requested an extra Claude-only Access stage plus removal of extra explanation. Claude's existing Installation tracker now has Package, Verify, Prepare, Install and Access; while approval is pending the first four are checked and Access is current. All five complete only when the existing connection/readiness result succeeds. The same tracker element stays mounted through preparation, Launch and approval. Other connections retain four stages. Per-stage descriptions are hidden on Claude to reduce visual load.

The default Access view has the heading Allow access, one short instruction, a compact illustrated Claude (with Rasta) switch with an arrow and one primary System Settings action. Removed the large mock window chrome, original-Claude comparison row, extra approval paragraph/caption and default manual retry button. Need help? is initially collapsed and contains old-entry recovery, reveal in Finder and Check & continue. The current artwork remains explicitly labeled Illustration and accessible as an image; it is neither a real screenshot nor an OS control. Existing auto-continuation, command allowlists, native helper, signing identity and real-readiness checks were not changed.

Verification: TypeScript/Vite and two language checks passed. Chromium and WebKit passed 1040/380 widths, light/dark, reduced-motion, keyboard focus and disclosure retention across native-action simulations, compact default guide under 400px, initial help/settings-only controls, upgrade-to-Access, preserved tracker DOM, completion and non-Claude four-step regression. The default dark rendering was visually inspected. Evidence is in docs/verification/claude-access-step. Preview remains http://127.0.0.1:5173/?preview=claude-setup, with developer and upgrade variants. All preview operations are simulated and installed apps/data/OS permissions remain untouched.

Reusable UI rule updated separately in crafted-shadcn-ui: keep a default approval view to one primary action, focused visual and short instruction; manual retry/uncommon repairs move to optional help when auto-continuation exists. Claude-specific stage rules remain local. tools/export-ui-skill.py validated matching name/frontmatter, portable references and ZIP round-trip bytes; current export 1.0.87 is at dist/skills/crafted-shadcn-ui.zip and manifest. No app installer, version change or publication was produced by this UI iteration; existing dist/local-test remains the previously delivered candidate and does not include this revision. The owner should review the preview's compact Access stage before requesting updated packaging.

Housekeeping: removed the disposable local screenshot and compiled dist/manager-ui after successful checks. Listed removed bytes and current generated aggregate purposes are in docs/verification/claude-access-step/cleanup.json. No new large artifact was created. The only canonical file >=100 MB remains the active 191,741,200-byte Electron framework. Existing delivered test pair, distinct release output, historical source/rollback evidence, installed state, signing material, dependencies, current portable skill and bounded cache are still needed and preserved; localhost preview remains running for iteration.


### Package approved Claude Access stage · 2026-11-30

Status: test candidate delivered; native owner acceptance pending. Owner explicitly approved the compact Access design and requested a new installer. Same-version 1.0.0 darwin-arm64 source 239e5961e12f1b3478f14e601b7b74200deb97f9 is retained at refs/codex/local-test/claude-access-step. The candidate includes the five-stage Claude flow, short illustrated access instruction and optional help; other hosts retain four stages. This UI-only change leaves native permission identity unchanged from the preceding inline candidate.

TypeScript/Vite, Chromium/WebKit light/dark narrow/wide simulated upgrade/Access/completion/focus and non-Claude regression checks, and both language checks passed. Exact-source packaging passed compile/typecheck, native manager self-test, signatures/checksums/architecture and matching ZIP/DMG in 60.48 seconds. All eight exact signed Library feeds passed initial/Refresh, stale-cache and obsolete Setup rejection and newer-compatible offers. The exact signed Claude package passed one install/two repairs/removal on an isolated actual publisher-signed vendor copy, preserving launcher identity and host signature. Original installed Claude remains 6.28899.6, strict/deep valid, team Q6L2SF6YDW, CDHash 776d419fbd6d7ed31157f87c6d1f48069bc8517b unchanged. No installed app or OS setting was changed by tests. Full release/security/regression suites, other platforms and unrelated installation rehearsals were deferred under same-version local-test policy; no version change or publication occurred.

Delivered dist/local-test/Rasta-Local-Test-1.0.0-darwin-arm64.dmg, 53888469 bytes, SHA-256 42ad57c0468b421d08f5cef4800fc95e9c8e084a926cef87e9a3ce3992066483; matching updater ZIP 49874613 bytes, SHA-256 115055d6fd1df86d64fb7ecab0bfe993010e766a9ab905deb11f43f689ec7a3f. Details: docs/verification/claude-access-step/candidate.json, build-verification.json, feed-checks.json and packaged-reinstall.json.

Cleanup: verified replacement removed the superseded pair (103790671 bytes). Removed /private/tmp/rasta-access-build-hp767_mz source/build/output and state marker after preserving source ref and deliverables: 364738740 logical bytes; whole-volume free-space delta 373010432 bytes may include concurrent activity/copy-on-write sharing. Builder/fixtures cleaned app extractions and test homes. Current pair, distinct release, source/rollback evidence, signing material, installed data, dependencies, portable skill and bounded cache remain needed. The sole canonical >=100 MB file is the active Electron framework, 191,741,200 bytes; exact path, purpose and generated aggregate sizes are in build-cleanup.json.

Owner check: replace Rasta.app, open Claude in Library, choose Update Claude connection if offered and Launch. Confirm installed 1.0.0, compact Access as the fifth step when needed, real approval/reconnect and working in-chat fonts. Native acceptance is not established by simulated UI or isolated repeat-install tests. The same native helper identity should not itself cause an additional permission request when upgrading from the prior inline candidate.


### Claude Access before launch and original icon · 2026-12-01

Status: implemented; local test packaging and owner acceptance pending. Follow the owner’s approved five-stage manager flow. The explicit setup now checks Accessibility before opening the original Claude, continues once after approval, and keeps passive observers from launching closed hosts. A small scoped native helper moves from Applications into user support/helpers, with transactional legacy migration and rollback. Existing per-app preferences, official bundle, authenticated inspector and port closure are retained. The final UI directs everyday use to the original Claude icon. Evidence and limits: docs/verification/claude-primary-icon/README.md. Native acceptance must cover first permission, Developer Mode if needed, repeated original-icon launches, in-chat fonts, and repair without duplicate permission entries.

Local candidate prepared at the existing 1.0.0 version from source 46c84e7b04a266ba7e9be5914df2c765c2f24c95, retained at refs/codex/local-test/claude-primary. dist/local-test contains the exact signed arm64 DMG and updater ZIP, replacing the superseded pair. Twelve focused Node/native tests, two language tests, TypeScript, Chromium/WebKit and package integrity passed. All eight first-check/Refresh and stale/obsolete/newer signed Library-feed checks passed on the final ZIP. The final packaged Claude engine installed and repaired twice against an actual publisher-signed 6.28899.6 copy without changing the host; helper code identity, seal and inode stayed constant. Two successive builds left no extracted apps, intermediate packages or staging. Full release/security/regression checks were deferred under the owner’s same-version local-test rule. Owner must verify Library Launch, actual first Access before closed Claude opens, Developer Mode where needed, fonts, repeated original-icon starts and OS permission behavior; no native acceptance or publication is claimed. Final bytes, checks and cleanup: docs/verification/claude-primary-icon/candidate.json and cleanup.json.

Housekeeping completed: removed the 362,737,525-byte disposable build workspace/log and replaced the 103,763,082-byte superseded delivery pair. Physical free-space change differs because of copy-on-write and concurrent work. The only canonical project file >=100 MB is the required 191,741,200-byte active Electron test framework. Current generated aggregates and retained purposes are in cleanup.json. The final delivered DMG signature and original Claude deep signature were verified again after promotion; the simulated preview remains running at http://127.0.0.1:5173/.


### Eliminate the Claude launcher and move connection into Rasta · 2026-12-01

Status: implemented locally; exact test package and native owner acceptance pending. Owner explicitly requested implementation and an installer to test. The manager owns Accessibility/debugger operations and watches the official Claude through its scoped runtime. No Claude (with Rasta) app is created by the current Library flow. Its old recognized launcher migrates with rollback, and removal preserves both Rasta.app and the vendor host. Closing the Rasta window keeps its observer active; explicit Quit stops observation until reopen. A scoped login agent opens the same Rasta app silently after successful setup. Evidence and limitations: docs/verification/claude-manager-owned/README.md. Keep version 1.0.0, local signed arm64 test only; no publication.

Delivered local-test candidate at the existing 1.0.0 version from reviewed source ab5c499e90d89cbfb877767d0f5dead4bc574013, retained at refs/codex/local-test/claude-manager-owned. The final arm64 DMG/ZIP replaces the previous delivered pair in dist/local-test. Fifteen focused tests, additional GUI-update tests, language, TypeScript, Chromium/WebKit simulated UI, native manager self-test, signatures/architecture/checksums and DMG/ZIP equality passed. All eight signed Library first-check/Refresh, stale/obsolete cache rejection and newer-compatible-offer tests passed on the final ZIP. The exact packaged manager/Claude runtime passed fresh installation and migration from the previous delivered launcher with two repairs each; no launcher was created, and official Claude and manager signatures remained valid. Removal preserved the manager and vendor app. Two successful consecutive builds automatically removed extracted apps, staging, test homes and intermediate packages. Full release/security suites and other platforms were deferred under the same-version local-test policy. No original host was opened/replaced by tests; owner native Launch, Rasta Access, Developer Mode where needed, in-chat font behavior, repeated original-icon opens and actual permission stability remain pending. No publication. Final bytes: docs/verification/claude-manager-owned/candidate.json.

Housekeeping completed: removed the 364,723,660-byte disposable build workspace and replaced the 103,812,853-byte prior delivery pair. Exact retained aggregate purposes and measured physical free-space change are in cleanup.json. The only canonical file >=100 MB remains the necessary 191,741,200-byte active Electron framework. Final DMG and original Claude signatures were verified again after promotion. Preview remains simulated at http://127.0.0.1:5173/.


### Explain Claude Accessibility in settings · 2026-12-01

Owner reported that the delivered manager-owned Claude candidate worked successfully. This records their general test acceptance for source ab5c499e90d89cbfb877767d0f5dead4bc574013 and the exact bytes in docs/verification/claude-manager-owned/candidate.json; individual native checklist items were not separately enumerated. No publication authorization was given.

Owner requested a clear reason for Claude access and reassurance about the integration. Add a Claude-only, initially collapsed Why Rasta needs access section in Installation settings. Explain the built-in debugger menu, user-enabled Developer Mode, unchanged official files/signature, local-port closure, no sign-in/paid-feature bypass, the broad OS permission and revocation. Describe verifiable behavior instead of making a blanket legal guarantee or implying that macOS grants only narrow access. Keep the compact Access stage and other connections unchanged. Local preview iteration only; the accepted installer is preserved and does not contain this later copy revision.

Verification completed: TypeScript, two language tests, Chromium and WebKit passed. Each browser covered light/dark at 1040/380 widths, keyboard opening of the initially collapsed explanation, retained expansion through setup completion, no overflow, unchanged compact guide/stage tracker and absence from T3 settings. Expanded desktop dark rendering was visually inspected. Evidence: docs/verification/claude-access-explanation. Removed the 125,849-byte temporary review screenshot; no new installer or compiled output was created. The only canonical file >=100 MB remains the required 191,741,200-byte active Electron framework; retained generated purposes are recorded in cleanup.json. The owner-tested installer remains unchanged. Preview is running at http://127.0.0.1:5173/?preview=claude-setup.


### Show real progress after Claude permission approval · 2026-12-01

Owner reported an apparently frozen Access screen after approving Rasta in System Settings. The service's connecting state was ignored in favor of the previous permission failure. Added fresh-status precedence, in-place Access-stage loading with real opening/applying-reading steps, busy announcements, active Library card routing, readiness-only completion and error recovery. Native activation now checks permission/connection and refreshes status immediately. The service publishes real steps before slow verification and around host open/attachment while retaining publisher verification before host execution; stale connecting records expire into a recoverable error after 60 seconds. Details/evidence: docs/verification/claude-access-progress. Local UI/runtime source iteration only; no packaging or publication requested. Preserve the owner-tested previous installer and its acceptance record.

Verification completed: ten focused status/observer/manager tests, two language tests, TypeScript and arm64 native manager compilation passed. Chromium and WebKit passed the narrow/wide light/dark matrix with a retained prior failed permission operation: approval switches to Opening Claude and Applying reading settings, the Access tracker remains mounted/current, busy/activity control is exposed, only readiness completes and an actual developer-mode failure stops loading. Model checks confirm fresh startup supersedes an old failure while newer install/removal/request failures remain authoritative. A separate responsiveness check confirmed the dialog can close/reopen during work, returns to Installation, shows Connecting Rasta in its header and still completes. Loading-state dark rendering was visually inspected. Removed the 86,291-byte temporary screenshot and the disposable compiler directory; only the required bounded compiler product remains. The only canonical file >=100 MB is the active 191,741,200-byte Electron framework. Retained aggregate purposes are recorded in docs/verification/claude-access-progress/cleanup.json. The owner-tested installer remains unchanged; no app/installer output, version bump or publication was produced.

### Official Gemini transcript styling feasibility · 2026-12-01

Checked the installed Google arm64 application at version/build 1.150.3.1601. Strict deep signature verification against Google's publisher requirement passed (team EQHXZ8M8AV). The main app declares three App Intents for asking Gemini, opening a conversation and finding conversations needing attention. Its bundled extensions register WidgetKit and FinderSync. No scripting definition or Electron ASAR was found. The English main-menu resources expose Bigger, Smaller and Normal text size. The earlier live menu test on this same build exercised a size increase and decrease. Earlier Accessibility inspection found static transcript text. Gemini was closed during today's read-only inspection. No current live chat or synchronization test was performed.

No supported interface for custom transcript fonts, forced reading direction, line spacing or an embedded Rasta panel was identified in the inspected surfaces. The Google Mac usage guide describes user-facing actions and settings. Existing native adapter evidence requires local signing. A relative text-size prototype using the vendor menu remains feasible for separate testing. No application or package was created. Housekeeping found the active Electron test framework (191,741,200 bytes) as the sole project file at or above 100 MB. Existing delivery, release-review artifacts and bounded cache retain their prior purposes. No disposable files were created.

### Gemini reading without changing the Google signature · 2026-12-01

Research follow-up, local experiments only. The official Gemini 1.150.3.1601 app passed strict deep Google publisher verification before and after the probes, CDHash a0526f82b0364bb1895fd99588316fb50bd38f5f. The running native UI presented an account-unavailable screen. No chat, account identifier or image was saved. No account switch was attempted.

A disposable AppKit probe laid out bundled Vazir with RTL, right alignment and custom line spacing in a nonactivating, mouse-transparent NSPanel. Two synthetic AX-coordinate rectangles verified screen conversion and following a 40-point displacement on the primary display. This tests the drawing surface only. Detecting the correct visible reply and following actual Gemini scrolling, streaming, window visibility and input still require a usable native conversation and an authorized reader. The prior static-text finding does not establish per-message geometry. Apple documents optional text-range geometry and a user-enabled Hover Text feature with customizable fonts.

A real Manifest V3 content script with site access restricted to gemini.google.com ran in a disposable Chromium profile. With an intercepted local fixture it decoded the bundled Vazir face and applied RTL, 18 px text and 32.4 px line height to the prompt, response, newly inserted paragraph and composer. The sample code block retained LTR. The real web endpoint returned HTTP 403, so real selectors, signed-in chat, preference synchronization and the shared panel remain unverified. Mozilla lists a third-party Gemini RTL & Persian Font extension with comparable browser-only controls. No integration was installed or released.

Removed the disposable rasta-gemini-reading.G7SAOvelBQ directory, including its extension, test profile and native probe (9,876 KiB allocated before removal). The sole project file at or above 100 MB is the required Electron Framework under node_modules/electron/dist/Electron.app/Contents/Frameworks/Electron Framework.framework/Versions/A (191,741,200 bytes). Existing release-review, local-test and release outputs serve the retained release and owner acceptance configurations. No change to release artifacts.

### Live signed Gemini reply geometry · 2026-12-01

Verified an existing native Persian conversation in the running /Applications/Gemini.app, build 1.150.3.1601. The prompt and reply occupied distinct accessibility rows. Gemini exposed the copy action both directly and inside a nested action group. Updated the local Frame Check diagnostic to identify the static text and copy action within the same row. It reads roles, identifiers and frames only. Re-registering the rebuilt diagnostic in System Settings was required even though the previous entry showed enabled. Only the diagnostic entry was changed with owner approval.

The diagnostic measured the same reply at screen Y -201 pt (674 pt visible) at the bottom and 462 pt (648 pt visible) after scrolling to the top, a tracked shift of 663 pt. Dragging across the first line visibly selected native Persian text and showed Gemini's selection action while tracking was active. Cleared the selection and restored the initial top position. No message was sent. These observations cover completed-reply geometry and the outline-only interaction. Live Vazir layout, alignment after reflow, streamed replies, links and code remain unverified.

Swift typecheck, arm64 diagnostic compilation, local diagnostic signature, strict Google publisher verification and both language checks passed. Retained the one current local diagnostic for continued owner testing (dist/gemini-frame-check). The rebuilt executable replaced its predecessor in place. No temporary app copy, archived installer or chat content was retained in the repository. The only file over 100 MB was the active Electron Framework at node_modules/electron/dist/Electron.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework (191,741,200 bytes). Existing release-review, local-test and release folders retain their prior purposes.

### Vazir word selection in the official Gemini window · 2026-12-01

Prepared an opt-in local preview in the existing Gemini frame diagnostic. While enabled and the Gemini window is active, the preview reads the matched reply's accessibility value into memory and lays it out in a selectable AppKit text view over the reply. The macOS font renderer and selection share one layout. The preview has 16 pt / compact and 18 pt / spacious settings. The scroll view permits independent scrolling through reflowed content, and responds to native transcript movement. This prototype uses plain reply text. The diagnostic does not write conversation data, use a clipboard to fetch messages, or modify the vendor app.

The in-bundle fixture verified the bundled Vazir-Regular font, both font settings, scrolling and word hit testing in a synthetic mixed-direction paragraph. The scoped build now signs and checks its staging bundle before replacing the previous diagnostic. The previous 100 KiB diagnostic was superseded by one current test bundle under dist/gemini-frame-check. The build removed its temporary staging directory. Both language checks passed. Live acceptance is recorded separately below when observed.

The owner authorized the updated diagnostic to process the open reply in memory. macOS accepted the permission and the running diagnostic reported Vazir 16 pt / 23 pt line height and Vazir 18 pt / 33 pt line height against the actual Persian conversation. The native conversation scroll bar reached both ends while the 18 pt preview remained live. The signed vendor bundle passed strict verification with the original Google Team ID and CDHash. The automation target addresses the Gemini window under the separate diagnostic panel, so a physical double-click is pending to verify selection in the preview itself. The current local diagnostic occupies 256 KiB, with no staging copies retained. Existing large output groups and the active Electron Framework retain their documented purposes.

### Gemini links, code, generation and composer · 2026-12-01

The owner confirmed that a physical double-click selected the expected word in the 18 pt overlay. The diagnostic also reported a matching selection.

Tested two synthetic prompts in a separate conversation on the official Google build 1.150.3.1601. The first response included a Markdown link and an actual Python code widget. Gemini exposed the combined content as an accessibility button with embedded code controls. The diagnostic reported no measurable reply, leaving the native syntax highlighting and Copy and Download buttons visible. The second response included a Markdown link and long Persian prose. While Gemini exposed the Stop control, the diagnostic reported no measurable reply. After completion, a second Copy response control appeared and the 18 pt preview became active. The reply's plain accessibility text contained the link label but no separately exposed link or target in the checked tree. The current renderer sets only font, paragraph and text-color attributes, so the overlay does not create a clickable link. Native link navigation and code download/copy actions were not invoked.

With the second preview active, pasted synthetic mixed Persian/English text into the native composer, typed one character, verified focus and the enabled Send button, then verified Backspace and cleared the test draft without sending it. The composer is still styled by Gemini. The preview targets replies and does not read or change the draft. The two generated test replies remain available in the test conversation. No chat text or screenshot file was added to the repository.

The local diagnostic remained unchanged. Both language checks and strict Google signing verification passed. The current diagnostic occupies 256 KiB for further tests. The sole project file at or above 100 MB is the active Electron Framework (191,741,200 bytes). The existing release and review artifacts retain their documented purposes.

### Native Gemini integration boundary for rich replies and composer · 2026-12-01

Rebuilt the approved local Gemini diagnostic with a read-only Accessibility capability probe. The probe checks composer attribute names and writability without reading the draft value. For replies it queries attributed text ranges and looks for URL attributes on link elements, including accessibility links embedded in attributed text. It reports counts only. It also attempts to identify the new static-text row while the Gemini Stop control is present, allowing the existing reading overlay to use live text when a matching visible reply is exposed.

The official Gemini 1.150.3.1601 exposed a writable composer value and zero writable typography/direction attributes. No font or writing-direction command appeared in its composer context menu or Edit menu. Pasting a synthetic HTML paragraph with large red type and right alignment rendered as ordinary default Gemini text, with the following character also using the default style. Cleared the synthetic draft without sending. For the existing Markdown-link and Python-widget fixtures, the native probe observed attributed reply text and one embedded code widget but zero link targets. The native rendering path retained the code widget. Attempted the safe example link with the overlay off but did not observe a destination tab in the automation inventory. No native link activation is claimed.

Sent one synthetic plain Persian request in the existing test conversation. Observed the Stop control while generating, zero live text sample lengths recovered by the diagnostic, and a new completed reply rendered in the 18 pt overlay after Stop disappeared. This establishes the observed behavior for the sampled conversation and build. It does not establish the absence of all possible interfaces on other builds. The full combined native feature remains unverified, and the composer limitation prevents claiming the requested combined behavior through this path. The diagnostic's Preview Vazir toggle was left off at the end of the test.

Swift typecheck, bundled font fixture, local bundle signature, strict Google publisher verification and language tests passed. The diagnostic replaced its previous same-path bundle and removed build staging. Only the current local diagnostic is retained for investigation. Release and installed vendor files were not overwritten. The sole project file above 100 MB remains the required Electron Framework (191,741,200 bytes). No conversation transcript or screenshot file was saved.

### Remove the Gemini connection · 2026-12-01

Owner decision: remove Gemini from Rasta. The active source catalog, manager UI, simulated Library, native route allowlists, discovery, installer, package builders, signed feed configuration and release plan now cover exactly Codex, T3 Code, Antigravity, Claude, OpenCode, ZCode and Grok Bot. Deleted the native adapter, Mach-O loader, floating reader, panel assets, host-only tests and the Accessibility diagnostics. Retained negative tests for retired signed targets and target configuration. Updated live documentation and kept historical verification records for provenance. No installer or publication was requested.

Verification: all 238 unit tests passed, including rejecting a signed retired feed and keeping Antigravity discovery isolated. The standalone Command-Q fixture now compiles the shared Claude source, as the production Swift build does. Both native entry points and TypeScript passed typecheck. Chromium and WebKit passed exact seven-card assertions in both themes at 940, 720 and 1040 px and ran the production UI smoke. The signed release catalog exposes the same seven IDs for both architectures. The temporary production assets contained no retired connection references and were removed. The active runtime, build tools, UI and CI contain no Gemini implementation references. The official Gemini bundle passed strict Google publisher verification and no related connection support directory was present.

Stopped the generated diagnostic and removed dist/gemini-frame-check (288 KiB), dist/diagnostics/Rasta Gemini Inspector (92 KiB), dist/shadcn-preview/gemini-reading.png (96 KiB) and four ui-reader entries from .cache/build (3,104 KiB). Removed disposable dist/manager-ui after production checks (1,804 KiB). Total measured allocation removed was 5,384 KiB. Retained dist/local-test (101,528 KiB) for the prior owner test, dist/release (50,944 KiB) for the prior release, and dist/release-review (116,188 KiB) for historical candidates and rollback. They predate the change. The only project file at or above 100 MB is the active node_modules/electron/dist/Electron.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework (191,741,200 bytes). Preview remains available at http://127.0.0.1:5173/.

### Seven-connection Apple Silicon handoff · 2026-12-01

Delivered the same-version 1.0.0 local DMG and updater ZIP in dist/local-test. GitHub already publishes v1.0.0. A distinct public release needs an owner-selected version and the owner's native acceptance of its exact signed candidate. No GitHub branch, tag or release was changed. The local build includes the previous test's standalone-launcher configuration and Claude inspector connection.

Fixed two packaging regressions exposed by deleting a connection: the source-copy comparator now treats missing files as false on each side, and the native manager self-test expects seven cards. The final local build passed compile/typecheck, its native manager self-test, arm64 and signature checks, installed-image and ZIP content matching, exact package digests and all seven bundled signed first-check, Refresh and obsolete-cache checks. Focused tests and language checks passed. Preliminary npm audits reported zero findings in both lockfiles and Gitleaks 8.30.1 reported no findings in the working sources and checked history. The local build did not run the full publication gate. Its evidence includes the base commit and the actual working-tree file digest.

The verified DMG is 50,846,730 bytes and the updater ZIP is 46,866,272 bytes. The pair is 6,223,056 bytes smaller than the previous local pair. Removed the superseded dist/local-test files (103,946,216 bytes) after verification. The disposable build tree and verified extractions were removed. Existing archived public-release and rollback evidence remains available. The only project file above 100 MB is the active Electron Framework (191,741,200 bytes).

### Rasta 1.0.1 public candidate · 2026-12-01

The owner approved version 1.0.1 and requested GitHub publication. Prepared the public Apple Silicon candidate in the managed rasta-release-1-0-1 worktree on codex/rasta-release-1.0.1, based on public main. Candidate commit ea1c0278adcb7f24ed8eb6e621513535150c7a3d contains the seven-connection product source and excludes local task and verification records. Fixed release staging so an older signed public Library feed cannot hide a newer bundled connection. The targeted regression passed. The exact committed source then passed both locked installs and the full release gate, including dependency audits, Gitleaks 8.30.1, language, unit and security suites, browser checks and Electron fixtures. The release builder verified upstream Node 24.22.3, the native manager self-test, arm64 ZIP and DMG matching, signed application contents, seven signed compact/full pairs and the corresponding public and bundled manifests.

All seven packaged manager first checks against GitHub used the signed bundled fallback. Exact package extraction, offline cache verification, Refresh, and selected host cache and obsolete Setup policy checks passed. Evidence is in dist/release/1.0.1 of the managed worktree. Candidate DMG is 52,360,433 bytes, 216,788 bytes larger than the prior public DMG. Updater ZIP is 48,175,435 bytes. DMG SHA-256 is dd2ca6935114a9b5f5a35d0f27ff0f3693e94f51a57269a6d344d17e21e9ad49. ZIP SHA-256 is d4e42747be2dc881619a77752975345c58e0fd2d11c9063c977ea5d025618aca. Native owner acceptance of 1.0.1 remains pending. No GitHub source, draft, tag or release was changed.

Removed the temporary application/package workspaces on success and removed the disposable worktree's compiled dist/manager-ui (1,804 KiB) and duplicate Electron test runtime (301,796 KiB). Used one shared inode for the two required DMG names, avoiding a duplicate 52,360,433-byte file. The release checkout retains 401,912 KiB of exact candidate artifacts and acceptance evidence until approval and verification of publication. The canonical Electron Framework remains the only project file at or above 100 MB and is required for regular development tests. The 1.0.0 local and public archive pairs remain the available prior-test and public rollback baselines.

### Verify Gemini removal from README · 2026-12-01

The English and Persian sections in the release candidate README and the primary checkout list exactly the seven supported hosts. Neither text nor the two embedded images mentions or depicts Gemini. The release README and images match the exact candidate commit. Both language tests passed. No candidate change or rebuild was necessary. Public main still documents the published 1.0.0. Its README will advance with the approved 1.0.1 source after native acceptance. Removed the two temporary PNG verification copies. The current release artifacts remain for acceptance and publication. The only file at or above 100 MB remains the canonical Electron test framework (191,741,200 bytes).

### 1.0.1 publication readiness recheck · 2026-12-02

The owner reiterated GitHub publication authorization. Verified that the worktree remains clean at ea1c0278adcb7f24ed8eb6e621513535150c7a3d, that public main can fast-forward to it, and that all candidate digests and the release security report still match. Both dependency audits, the Gitleaks scan and the language checks passed again. The installed Rasta bundle still reports 1.0.0 and no native acceptance record for the exact 1.0.1 candidate was available. The owner was asked to confirm the DMG and Library acceptance. Public main and v1.0.0 Latest remain in place. Retained 401,912 KiB of candidate assets for acceptance and publication. This check created no persistent build files.

### Published Rasta 1.0.1 · 2026-12-02

The owner separately authorized GitHub publication and confirmed the exact 1.0.1 native acceptance checklist. The private acceptance record retains the manager DMG and ZIP digests and all seven host observations. Fast-forwarded public main and published v1.0.1 at ea1c0278adcb7f24ed8eb6e621513535150c7a3d using the accepted artifacts without rebuilding. Security audits and Gitleaks 8.30.1 passed again. Both GitHub Actions macOS jobs passed. The publisher compared all 27 draft and anonymous public downloads before marking 1.0.1 Latest and rechecked the stable feed assets and DMG alias.

Independently downloaded the published manager ZIP, matched its candidate digest and verified the app signature. Its Library service accepted the live signed manager feed and both first check and Refresh for every connection, with the expected 1.0.1 compact package digests. The live README matches the candidate README and has no Gemini support reference. The per-host results are recorded in dist/release/1.0.1/post-publication-library.json in the release worktree. Public release: https://github.com/amirmahdinezhad/rasta/releases/tag/v1.0.1.

The publisher removed verified extractions and duplicate draft and public downloads. The last measured publication scratch allocation before cleanup was 2,897,900 KiB. Removed the independent verification extraction and command files after recording the results. Retained the exact current release assets for local audit and recovery. The canonical Electron Framework (191,741,200 bytes) remains in active development use. No additional compiler output was created.

### Document the Rasta first-launch quarantine command · 2026-12-05

Updated the English and Persian README installation instructions in the release worktree and primary checkout following the owner's Orbilap example. The guide identifies ad hoc signing and the Developer ID/notarization status and gives app-scoped xattr and open commands for /Applications/Rasta.app. Both language tests, whitespace validation, and shell syntax checks on the two documented blocks passed. The commands were validated without executing them. This is a local documentation edit. The published 1.0.1 artifacts retain their accepted bytes. No temporary output was produced. The release worktree retains the current 1.0.1 archives and verification records (396,760 KiB) for publication provenance. Its inventory contained no file at or above 100 MB.

### Publish the README first-launch guide · 2026-12-05

Following the owner's GitHub follow-up, committed and pushed the README-only change to public main. The public README bytes match the checked local file, including the English and Persian ad hoc signing explanation and the two app-scoped quarantine/open command blocks. Language and whitespace checks passed. The published release files and version retain their existing digests. No build or temporary artifact was created.

### R-T3-TYPO-01 · Preserve composer model/account label sizing · 2026-12-05

Status: source verified; delivery/native owner acceptance pending. The screenshot's model label inherited Rasta's reading size because the full T3 composer surface was classified as readable content. Restrict T3 to editor and explicit question/approval content while retaining the other host scopes. Verified the actual installed vendor bundle/ASAR version and build 0.1.13, its strict deep signature, and the same selector problem in the installed Rasta runtime. No installed app/runtime was changed or launched, no version was changed and no package/publication was requested.

Acceptance criterion: the model/account label keeps the host's size and line spacing at every reading size, while the editor, replies and pending questions retain the selected typography and RTL. The real-ASAR-CSS Chromium fixture failed before the fix (18/28.8 px versus vendor 12/16 px) and passed afterward at 14/16/18 reading sizes, with Force RTL, reloads and both preferred color schemes. Language (2 tests), focused payload/context (33 tests), custom-font and code-isolation checks passed. The test stops creating screenshot artifacts. Removed its two review PNGs and empty folder, reclaiming 516,096 allocated bytes. Existing legacy-worktree large-output cleanup remains open pending provenance/active-use review. Exact paths, hashes, retained sizes, checks and native follow-up: docs/verification/t3-composer-label-size/README.md.
## 9 December 2026 · Initial First Launch investigation in Codex and T3

Historical investigation. The owner later excluded Dock behavior and approved the narrower launcher and installation-dialog pilot recorded above. The initial investigation considered whether only the (with Rasta) app could appear and own the session from first Library Launch. The manager source now identifies the exact staged launcher in its existing installation dialog. The worker checks the installed receipt, runtime and version at handoff and addresses the committed launcher by its full path. The two launchers report an incompatible host version to the user instead of starting the normal host as a fallback.

Verified both signed vendor bundles on disk. T3 Code (Beta) 0.1.14 has team ARK85ZXQ4Z and CDHash 696eb00f6fd3c9f12419f3a4e4b2ddc639489c5d. Codex 26.1201.41126 build 33981 is named ChatGPT, with team 2DC432GLL2 and CDHash 3d00c8f07a81ea1ec8c835ed2512247f40dac312. On APFS clones of each actual host, the installer verified the publisher, prepared and committed its separate signed launcher, and dispatched the expected path. Native open and renderer readiness were simulated in those two jobs. The original apps passed deep/strict verification again after the checks.

A separately signed, disposable macOS fixture tested the rename hypothesis. Launch Services opened the named (with Rasta) copy and registered the original bundle display name on both launches. A direct second launch ran the original entry point without the connection's first-launch arguments. Read-only inspection of the actual vendor clones also showed a renamed Finder item with the original signed display name, identifier and executable for both. The Dock accessibility tree was unavailable. A renamed bundle alone does not establish Dock behavior or repeatable Rasta startup. The single-tile result remains unverified. That investigation ended before the pilot installer was built. The earlier Codex compatibility build has its own acceptance record.

Verification passed for language, manager TypeScript, 38 installer/manager/runtime/branding tests, 21 Codex renderer and GUI update tests, and simulated modal handoff in Chromium and WebKit. Preview is running at http://127.0.0.1:5173/?preview=first-launch-t3 and http://127.0.0.1:5173/?preview=first-launch-codex. Full release checks were outside this local investigation.

Removed /private/tmp/rasta-dock-pilot.sZMzuz3C and /private/tmp/rasta-first-launch-tests-01a25.log after verification, totaling 2,294,383,057 logical bytes. APFS shared clone extents limit physical reclamation. Repository output measured 311,011,517 logical bytes in dist and 25,733,141 in .cache. Current public release and independently prepared Codex test archives are retained for their respective handoffs. The previously recorded dist/release-review provenance review remains open. The required development Electron Framework at node_modules/electron/dist/Electron.app/Contents/Frameworks/Electron Framework.framework/Versions/A/Electron Framework is the only file of at least 100 MB, at 191,741,200 bytes.

