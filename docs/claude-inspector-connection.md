# Claude in-app reading trial

The local standalone-launcher test supports Claude 6.28899.6 through the app's official Developer Mode. It keeps the original Anthropic signature and adds the shared Rasta panel to the main conversation view.

## Connect

1. In Claude, enable Help → Troubleshooting → Enable Developer Mode once if it is not already enabled. Organization policy can prohibit it.
2. Prepare the local test connection in Rasta Library and choose Launch. If approval is needed, Library opens a guided setup screen. Use Open System Settings, allow **Claude (with Rasta)** in Accessibility (called Device Control and Data Access on some macOS versions), then return to Rasta. The resident observer retries when approval changes; Check & continue retries explicitly without another installation.
3. The launcher opens the original signed Claude if needed. Its native helper selects only Claude's Developer → Enable Main Process Debugger action, dismisses that app's informational debugger alert, attaches the scoped reading bridge and closes the main inspector port.
4. Use the in-chat Rasta mark. Font, size, spacing, direction and individual response controls use the existing shared panel and independent Claude preferences.

After the first successful connection, a small accessory process observes the selected Claude installation. Reopening **the original Claude icon or Claude (with Rasta)** during that login session triggers attachment for the new host process. A Claude-only LaunchAgent starts the observer at the next login without opening Claude itself. Removing the Claude connection removes its login registration; the observer also stops if its launcher receipt or runtime is removed/replaced. Quitting the observer or revoking Accessibility disables this automation until the owner opens Claude (with Rasta) again.

Accessibility and Developer Mode are setup for the current launcher identity. Claude launchers now seal only a fixed schema marker; mutable runtime paths and installed versions live in an owner-only external receipt. Repair with unchanged launcher bytes preserves the installed app and its code identity. Migration from the earlier embedded-receipt launcher and changes to native executable, sealed artwork or metadata can still require one authorization renewal with ad hoc test signing. No valid persistent certificate identity is available in the current local environment. The helper does not grant itself access, change macOS security settings, automate sign-in or read conversations through Accessibility. Non-English or vendor-changed menu labels fail with a repair instruction rather than guessing another action.

When the official signed app is already running, preparing this launcher leaves it open. Launch closes only a previous Rasta-owned reading launcher if it needs replacing. A previously patched vendor bundle still requires its existing verified restoration path and a normal quit. The signed host is never replaced merely to attach the inspector connection.

## Boundaries

- The debugger endpoint must be a loopback-only Node inspector, exclusively owned by the selected Claude process. Its PID and executable are verified again through the connection. Remote hosts, credentials in URLs, redirects, ambiguous listeners and oversized responses are rejected.
- Only the vendor's already-loaded main-view registry can authorize a renderer. Login, OAuth, embedded frames and unrelated windows do not receive privileged controls.
- The private reading world exposes bounded preference, font, update and Library operations. Every action verifies current main-frame ownership and location. The bridge uses the existing service-side validators and per-connection files.
- The main inspector closes after bootstrap. The native menu helper verifies the exact running bundle URL, bundle identifier and Anthropic signature before any Accessibility action. Its only menu action is the named main-process debugger item; it does not send global keyboard events or close another app's dialogs. The renderer connection remains in process, handles navigation/reload, and removes its world script and controls when its runtime is removed. It never alters the original ASAR, vendor preload, executable, keychain authorization or TLS configuration.
- Removal and a complete fresh-process startup remain owner acceptance checks. Public publication and version changes require separate authorization and the full gate.

## Observed verification

The owner authorized using Computer Use to enable the installed app's Developer Mode and main debugger. The prototype attached to the real authenticated main view and displayed the shared panel. An existing conversation accepted an 18 px size and Spacious spacing from the panel. Metadata-only measurement found Vazir loaded and six rendered responses at 18 px / 32.4 px line height. Persian-leading paragraphs used RTL and English-leading paragraphs kept LTR. Reload retained the panel and response controls. No message was sent and no conversation text, title, URL or account identifier is stored in the evidence.

See `docs/verification/claude-inspector-connection/live-chat.json`. This live prototype uses a source runtime. Acceptance of the delivered installer through Library is separate and pending. Current local test builds use the fast compile/signature/integrity path; full security/regression suites are deferred to a new version or public release as requested by the owner.

## Automatic connection verification status

The automation helper compiles for arm64 and uses the same signed launcher identity. Focused tests verify exclusive ownership of its login registration, repeated registration without duplicates, cross-installation refusal, exact helper selection and independent removal. The earlier authenticated-chat font, spacing and reload observations still describe the renderer bridge. They do not establish that the new native menu action succeeds with the owner's Accessibility grant. Native permission, fresh-process automatic startup and subsequent-login observation remain owner checks on the new exact candidate. A same-version local test uses compile/signature/integrity checks; full release/security suites remain deferred under the owner's policy.

## Stable reinstall identity

The current Claude launcher stores its mutable connection receipt at `~/Library/Application Support/Rasta Claude/launcher-connection.json`. It contains the exact host, launcher, runtime and connection version. Native reads reject symbolic links, foreign owners, group/other access, oversized files and app/runtime paths outside the intended connection. The JavaScript installer also verifies the launcher signature and receipt ownership. Legacy sealed receipts are readable for migration.

Preparation never writes this external receipt. Commit verifies the current vendor app and staged launcher, atomically writes the new state and restores the previous state/app on failure. If the signed launcher is byte-for-byte unchanged, commit keeps its existing directory and executable, including their file identities. Removing the connection removes only its verified external receipt and its own login agent. This stops random runtime paths from generating a new signed app for each Repair. It does not change or reset the macOS privacy database, remove existing stale permission entries or claim certificate-level continuity for future changed native code.

On the first migration, authorize the new stable launcher once. Then use Library Repair and Launch again at the same build, confirm that no additional permission is requested, the panel/font work and the Accessibility list does not gain another entry. The owner performs Launch and native acceptance. Two isolated repeat commits verify unchanged native helper bytes, resource seal, code-directory hash and file identity; that proves signing continuity, not the actual macOS TCC prompt outcome.

## Reopening the resident connection

The accessory observer stays resident when Claude quits. An explicit Finder/Dock reopen event now runs the launch adapter in interactive mode, which opens or foregrounds the selected official Claude after its existing identity verification. Workspace/timer events keep observer mode and never start a closed host. An icon reopen received while attachment is busy is retained and coalesced into one interactive request. The login observer's initial --observe argument cannot override an explicit reopen request.

Native delegate regression fixtures exercise repeated quit/open, foreground of the current PID, no launch from background observation and queued clicks during attachment without launching an actual host. JavaScript tests exercise the corresponding open/observe adapter behavior. The exact delivered native helper still needs owner acceptance from Finder after quitting Claude. The stable external receipt continues to preserve signed identity across same-candidate repairs; this native-code correction itself changes ad hoc identity once and may require renewed Accessibility authorization.

## Guided upgrades and required approval

Library detects the current connection's setup status and opens Installation when Claude needs an approval or a bundled connection update. The upgrade action explains that reading settings are retained and the next screen will guide any required approval. The signed launcher reports stable reason codes for Accessibility, Developer Mode, unavailable vendor menus and generic connection failure. These reasons belong to the exact app/runtime and are stored without account or conversation data. The installation worker surfaces them promptly instead of waiting for a generic startup timeout.

Open System Settings, Show the current app in Finder and Check & continue are fixed local service actions. They verify the selected official app and the installed connection first; the renderer cannot choose paths or commands. Opening settings is not recorded as permission approval. The current observer stays available after an unmet prerequisite and retries the same Claude PID when Accessibility changes from denied to allowed. Developer Mode remains an explicit step in Claude when necessary; organization policy is respected. Native failures return to Library rather than leaving only a separate generic alert.

The guide includes a contextual old-permission recovery disclosure. An earlier rollback bundle renamed to Previous.app could leave an obsolete displayed permission named Previous. New rollback copies retain the original app name under a rollback directory and are removed after a successful commit, before launching the connection. Failures restore the previous app and state. Existing macOS permission entries are not edited or removed automatically: the guide identifies the current app and tells the owner to remove an old entry only when it can be identified as the prior Claude connection. Original Claude and unrelated permissions remain untouched.

## Access is Claude's final installation stage

Claude uses Package → Verify → Prepare → Install → Access inside the existing Installation card. Other connections keep their four-stage tracker. Access becomes current when approval is needed; Package through Install stay complete. The same tracker element remains mounted across Launch and approval, and all five stages complete only after the existing readiness result. The current Claude tracker omits the per-stage descriptions to keep the flow compact.

The Access view contains a short instruction, a compact labeled illustration of the Claude (with Rasta) permission switch with an arrow, and one primary Open System Settings action. Need help? contains old-entry recovery, reveal in Finder and manual Check & continue. Automatic continuation remains unchanged. Developer Mode and other connection failures use the same final stage with their contextual instruction. Illustrations are not live screenshots and do not change OS settings. Existing verified setup actions, signatures, saved preferences and renderer readiness checks are unchanged.
