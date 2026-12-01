import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { resolveDesktopApp } from './desktop-apps.js';
import { verifyOfficialBundle } from './codex-native.js';
import { t3LauncherReceipt } from './t3-launcher-install.js';

// Fixed local actions only; the renderer supplies neither paths nor command arguments.
export function continueClaudeSetup(action, { resolve = () => resolveDesktopApp('claude'),
    receipt = t3LauncherReceipt, verify = verifyOfficialBundle, run = execFileSync } = {}) {
    if (!['open-settings', 'show-app', 'retry'].includes(action)) throw Error('Unknown Claude setup action.');
    const bundle = resolve();
    if (!bundle) throw Error('Install the official Claude app, then return to Library.');
    verify(bundle);
    const installed = receipt(bundle);
    if (!installed || installed.app !== bundle.app || !path.isAbsolute(installed.launcher))
        throw Error('Prepare the Claude connection in Library first.');
    const options = { stdio: 'pipe', timeout: 10000 };
    if (action === 'open-settings') run('/usr/bin/open', ['x-apple.systempreferences:com.apple.preference.security?Privacy_Accessibility'], options);
    else if (action === 'show-app') run('/usr/bin/open', ['-R', installed.launcher], options);
    else run('/usr/bin/open', installed.connectionMode === 'manager' ? ['-a', installed.launcher, 'rasta://connection/claude?connect=1'] : [installed.launcher], options);
    return { opened: true, action };
}
