# Product

<!-- impeccable:product-schema 1 -->

## Platform

macOS desktop

## Product Purpose

Rasta adds right-to-left reading to seven macOS AI agent apps, including Codex, T3 Code, Antigravity, Claude, OpenCode, ZCode, and Grok Bot. Library manages each connection independently in a native AppKit window using WKWebView. The Apple Silicon 1.0.0 release candidate and signed local test builds cover all seven connections.

## Operating Context

Users discover installed apps, download a selected connection, review preparation progress and explicitly select Launch to install it. Existing host applications, verification, backups and rollback must remain intact.

Deliver the current release as an Apple Silicon installer with a matching signed updater package. Owner approval controls version changes and publication. Release candidates pass the local test and security gates and native Library acceptance before public publication. The [release workflow](docs/development-workflow.md) defines the evidence and checks.

## Capabilities and Constraints

The manager owns fonts, reading settings, updates and removal. Users can remove any reading font, including bundled Vazir, while the connection has another usable font. Removing the active font selects Vazir when available, or the first remaining imported font. Host quick actions open the appropriate connection.

Rasta checks its signed manager update feed silently on launch and once per day while running. An unseen newer version adds a static green dot to Settings and an accessible update label. The settings update card shows the offered version and Download action. Seeing that card acknowledges only that version and clears the dot; a later version gets a new notice. Offline automatic checks retain an existing offer without a toast. Download and restart remain separate explicit actions. Connection shortcuts inside all supported hosts also use a green update dot. These semantic notices do not recolor installation activity or other controls.

Every new Library connection starts with Rasta enabled, Vazir at 14 px, Comfortable spacing, Enable RTL on and Force RTL off. Updates and repairs retain the preferences saved for each connection.

In T3, reading size and line spacing apply to conversation text, the editor and pending questions. Model/account labels and resting composer toolbar controls retain the host's size and spacing.

Enable RTL (Right-to-left reading in Library) controls both Force RTL and Type @ with Shift+2 for every supported host. Turning off Enable RTL disables both switches and stops both behaviors. Library and the shared host panel keep the saved choices visible on the disabled switches. Turning RTL back on restores those choices.

While Enable RTL is on, Force RTL takes precedence over per-response direction choices and hides their controls. Turning Force RTL off restores the previous choices and controls.

The shared host panel's Close button shows a distinct hover fill in light and dark appearances, including while it has keyboard focus.

Re-selecting the effective reading font, size or spacing closes the menu without saving an override or showing a save notification.
Re-selecting the active appearance leaves the saved preference untouched.

Assistant responses have an independent left-to-right or right-to-left control across the seven Library hosts. The choice survives reopening in hosts that expose stable response IDs. Antigravity keeps the choice while the response is rendered.
The direction control starts hidden, including after a direction has been saved. Hovering over a response reveals that response's control. In Electron hosts, keyboard focus also reveals the button.
In ZCode, the direction control appears at the bottom right of each assistant response, below its content and any host actions.

The Library and shared host panel display the full face name for each imported reading font. Each imported TTF or OTF file is a separate choice, and that file supplies the face used for reading on its connection. Adding or removing a font keeps the reading panel open and returns focus to the Font control.
The desktop font chooser limits selection to TTF and OTF files. The shared host panel presents reading preference and font errors in toasts, including the reason each font failed to import.

Shared host panel toasts use a two-second display duration before dismissal. Sonner retains its pointer-hover and focus pause behavior and the manual close control.

The in-app Rasta shortcut appears only on a visible chat surface, including an empty chat with its composer. Leaving chat hides the shortcut and dismisses its open panel.

The shared host panel opens fully opaque and dismisses without waiting for CSS animation completion, so an occluded native host cannot strand the panel at an invisible entry frame or retain its closed shell. This reliability rule applies to the embedded panel boundary across all connections.

In Grok Bot, the Rasta shortcut stays above the visible composer dock as its height changes. The shared panel opens above the shortcut and fits the available viewport. Other hosts retain their existing placement.

Provider cards show the app logo, connection status and settings. The switch starts installation for supported connections that are not installed. Installed connections show a trash button that opens removal confirmation.

A first installation waiting for Launch can also be removed from its card or through Settings. Removing a connection clears its Rasta settings and saved package and returns it to the first installation step in Library.

Each Library card shows when its Rasta removal is queued or in progress and opens the connection’s removal status. The card offers installation again after successful removal.

Library shows the current preparation step for every connection. Preparation continues if the dialog closes, and reopening the connection shows its progress or Launch action. The dialog omits a separate reminder about closing it.

After Launch approval, Library follows the same operation through installation and confirmed startup. A failed Launch request can be retried when the same preparation is still waiting for approval.

In the signed local test manager, Library offers preparation for an installed connection while that host lacks the bundled build. Each connection identifies the build independently of its displayed version. A fresh installation ignores failures belonging to an earlier test build.

## Brand Commitments

Keep the Rasta identity, actual provider logos, English interface copy and the established achromatic surfaces and actions. Installation progress uses the same neutral theme tokens with stronger contrast. Do not introduce blue or another hue for activity emphasis. The user rejected purple and multiple color themes.

Use a black tile and three white strokes for Rasta manager icons and documentation artwork. Connection launchers use the original host icon and the original bundle display name followed by `(with Rasta)`, preserving qualifiers such as `(Beta)`. For Codex, the running launcher uses the vendor’s selected Dock image from CodexAppIconBaseName. Its running Dock tile is visible so the runtime image can be displayed. The launcher services AppKit events while the host runs. Finder continues using the original host file icon. The Library header and in-app reading controls use appearance-adaptive marks.

Codex, T3 Code, Antigravity, OpenCode, ZCode and Grok Bot packages select the separate launcher installation path by default, including ordinary release packages. After the owner chooses Launch in Library, the launcher is placed beside the original host app. This must not depend on a local-trial build flag. Claude follows the manager-owned connection decision below.

Owner request, 2026-12-06: opening an existing pinned connection launcher should reuse its Dock tile while preserving the original host signature. Native owner testing rejected the shared-bundle-identifier candidate: Codex had the paired launcher and refreshed pin metadata, but still displayed two tiles. Future launcher generation retains independent Rasta bundle/signing identities. Existing signed paired test launchers remain readable for repair/migration. This requirement remains open; no single-tile solution has been accepted. Do not equate matching identifiers or signature tests with Dock acceptance.

For the Codex and T3 Code first-launch pilot, Library opens the verified (with Rasta) launcher. The installation dialog names that launcher before Launch and on completion, explains why reading support uses a separate launcher, and identifies Library as the place to remove the connection. The original host keeps its publisher signature. The owner excluded Dock appearance from the pilot acceptance criteria. The owner subsequently chose the existing launcher flow. Its settings briefly explain what to open each time, how it starts the original app with Rasta reading controls, and why the host’s usual name and icon appear with its publisher signature intact.

## Accessibility & Inclusion

Keep keyboard access, visible focus, explicit control names and reduced-motion support. Reading preferences and updates remain independent for each connection.

Typography menus in the shared host panel enter with the same short vertical motion and fade. Their width and horizontal position stay fixed during entry. Keyboard openings and reduced-motion mode show the menu immediately.

## Claude local original-icon candidate

Owner selection, 2026-12-01: allow Accessibility before the first requested Claude launch and use the original Claude icon afterward. The local inspector candidate moves its scoped native connector into user support/helpers, retaining a transactional migration from the earlier Applications launcher. It preserves the official host bundle and per-app preferences. Native acceptance remains pending; Developer Mode can still need one-time setup after opening Claude. Evidence: docs/verification/claude-primary-icon.

## Claude connection owned by Rasta

Owner selection, 2026-12-01: replace the previous hidden Claude launcher with native functionality inside Rasta itself. The local candidate requests Rasta Accessibility before a closed Claude is opened, watches starts of the original signed host, migrates the recognized old launcher transactionally and creates no separate Claude (with Rasta) app through Library. Closing the manager window keeps observation active; explicit Quit stops it until reopen. A scoped login agent starts the same Rasta at login after setup succeeds. Native owner acceptance is pending. Evidence: docs/verification/claude-manager-owned.

Claude manager-owned test feedback, 2026-12-01: owner reported successful testing of the delivered candidate. Record general acceptance only; no individual checklist results or publication approval were inferred. The owner then requested a concise access explanation in Claude settings. Copy describes actual menu automation, unchanged official app/signature, no sign-in/paid-feature bypass, broad macOS permission and revocation; it makes no blanket legal guarantee.

## Current local test delivery

5 December 2026: same-version Apple Silicon 1.0.0 local candidate includes the 14 px defaults and publisher-verification recovery copy. Local packaging/integrity and all seven signed feed checks passed. Native owner acceptance remains pending; no public publication is authorized. Exact bytes and scope: `docs/verification/current-local-test` and the current delivery entry in `task.md`.

5 December follow-up: the owner reported the delivered local candidate tested successfully in general. The subsequent update-notice change is preview only; the owner explicitly deferred publication. Its source/UI evidence is in `docs/verification/update-notice`; no new candidate or native acceptance is claimed.

5 December release preparation: owner authorized GitHub publication and version 1.0.2. Exact clean-source release candidate passed the full gate and package/feed verification. Native acceptance of the new DMG remains pending before any public write; current public 1.0.1 is unchanged. Delivery/evidence: `dist/release/1.0.2` and `docs/verification/release-1.0.2`.

6 December 2026: owner-accepted Rasta 1.0.2 was published and marked Latest without rebuilding. Public main/tag bind exact accepted source 7e6a669; both architecture CI jobs, all 27 public download hashes, nine Latest endpoints and all eight actual public Library first-check/Refresh paths passed. Details and remaining post-publication native observations are in `docs/verification/release-1.0.2/status.json`.

9 December 2026: Codex 26.1201.41126/build 33981 moved its chat renderer into separate `webview.asar`. The installed Rasta 1.0.2 adapter fails its old `app.asar` entry-point check; the authenticated live feed still supplies that package. Independent Library connection updates already exist, so a replacement manager is not established as necessary. Split-renderer support, a verified connection candidate and native owner acceptance remain open. No version or publication change was requested. Evidence: `docs/verification/codex-26.1201.41126/diagnosis.json` and the corresponding task entry.

9 December follow-up: implemented split-renderer support for the Codex launcher with both archive seals and enabled native integrity retained. Signed same-version 1.0.2 Apple Silicon local candidate is ready in `dist/local-test`; native owner acceptance is pending. The unchanged installed manager authenticated/downloaded the exact compact package and accepted its own policy in two isolated runs using the existing shared engine. The test manager provides the unpublished signed package through Library; ordinary same-version update discovery and the old manager's own compatibility banner are separate limitations to settle before public distribution. No version change or GitHub publication occurred. Evidence and exact bytes: the delivery entry in `task.md` and `docs/verification/codex-26.1201.41126`.
