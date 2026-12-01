import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { resolveLauncherHost, t3LauncherReceipt } from './lib/t3-launcher-install.js';
import { verifyOfficialBundle } from './lib/codex-native.js';
import { claudeChatURL, claudeProcess, inspectorEndpoint, connectInspector } from './lib/claude-inspector.js';
import { buildCodexPayload } from './lib/codex.js';
import { installedFonts } from './lib/gui-runtime.js';
import { rendererSource } from './t3-launcher.js';
import { writeClaudeConnectionStatus, claudeSetupCodes } from './lib/claude-connection-status.js';
import { enableAutomaticDebugger, automaticConnectionAgent, checkClaudeAccess } from './lib/claude-automation.js';

export async function attachClaude(bundle, config, { pid = claudeProcess(bundle.app), automatic = false } = {}) {
    if (!pid) throw Error('Open Claude, then try its Rasta connection again.');
    verifyOfficialBundle(bundle);
    const endpoint = await inspectorEndpoint(pid) || (automatic ? await enableAutomaticDebugger(bundle, config, pid) : null);
    if (!endpoint) throw Error('In Claude, enable Help → Troubleshooting → Enable Developer Mode. Then continue setup in Rasta Library. The local debug port closes after Rasta connects.');
    const client = await connectInspector(endpoint);
    let authenticated = false;
    try {
        const identity = await client.evaluate('({pid:process.pid,executable:process.execPath})');
        if (identity?.pid !== pid || fs.realpathSync(identity.executable) !== fs.realpathSync(bundle.executable)) throw Error('The debugger does not belong to this Claude app.');
        authenticated = true;
        const payload = buildCodexPayload(installedFonts(), { target: 'claude', binaryFonts: true });
        const source = rendererSource(payload, `href => (${claudeChatURL.toString()})(href)`, 'rastaClaudeRequest');
        const host = { ...config, target: 'claude', desktopAdapter: bundle.desktopAdapter };
        const result = await client.evaluate(`(async()=>{try{const e=process.mainModule.require('electron');return await process.mainModule.require(${JSON.stringify(path.join(config.runtime, 'bin/host/claude-inspector.cjs'))}).install(e,${JSON.stringify(host)},${JSON.stringify(source)})}catch(e){return {error:'Claude could not attach its reading connection.'}}finally{setTimeout(()=>process.mainModule.require('node:inspector').close(),100)}})()`);
        if (!result || result.error) throw Error(result?.error || 'Claude did not confirm the reading connection.');
        return result;
    } finally {
        if (authenticated) await client.evaluate("setTimeout(()=>process.mainModule.require('node:inspector').close(),100);true").catch(() => {});
        client.close();
    }
}

export function openClaudeForRequest(app, { observe = false, running = claudeProcess,
    open = app => execFileSync('/usr/bin/open', [app]) } = {}) {
    if (observe) return Boolean(running(app));
    open(app); // Explicit launches also bring an existing host back to the foreground.
    return true;
}

export async function prepareClaudeForRequest(bundle, receipt, { observe = false,
    access = checkClaudeAccess, running = claudeProcess, open, onAccessGranted = () => {} } = {}) {
    if (observe && !running(bundle.app)) return false;
    await access(bundle, receipt, { requestAccess: !observe });
    onAccessGranted();
    return openClaudeForRequest(bundle.app, { observe, running, ...(open && { open }) });
}

async function main(app) {
    const bundle = resolveLauncherHost('claude', app);
    const receipt = t3LauncherReceipt(bundle);
    const runtime = fs.realpathSync(fileURLToPath(new URL('../', import.meta.url)));
    if (!receipt || fs.realpathSync(receipt.runtime) !== runtime) throw Error('Prepare the Claude connection again in Rasta Library.');
    const observe = process.argv.includes('--observe');
    if (observe && !claudeProcess(app)) return;
    writeClaudeConnectionStatus(receipt, 'connecting', undefined, 'checking-access');
    try {
    verifyOfficialBundle(bundle);
    if (!await prepareClaudeForRequest(bundle, receipt, { observe, onAccessGranted: () => writeClaudeConnectionStatus(receipt, 'connecting', undefined, 'opening-claude') })) return;
    let pid;
    for (let i = 0; i < 30 && !(pid = claudeProcess(app)); i++) await delay(200);
    try {
        const marker = JSON.parse(fs.readFileSync(path.join(runtime, 'claude-bridge.json')));
        const startedAt = execFileSync('/bin/ps', ['-p', String(pid), '-o', 'lstart='], { encoding: 'utf8' }).trim();
        if (marker.schema === 1 && marker.pid === pid && marker.startedAt === startedAt) {
            automaticConnectionAgent(app, receipt.launcher);
            writeClaudeConnectionStatus(receipt, 'attached');
            return;
        }
    } catch { /* A fresh host process needs an explicitly enabled debugger. */ }
    writeClaudeConnectionStatus(receipt, 'connecting', undefined, 'applying-reading');
    await attachClaude(bundle, receipt, { pid, automatic: true });
    automaticConnectionAgent(app, receipt.launcher);
    writeClaudeConnectionStatus(receipt, 'attached');
    } catch (error) {
        writeClaudeConnectionStatus(receipt, 'needs-action', claudeSetupCodes.has(error.code) ? error.code : 'claude-connection-failed');
        throw error;
    }
}
if (process.argv[1] === fileURLToPath(import.meta.url)) main(process.argv[2]).catch(error => { console.error(error.message); process.exitCode = 1; });
