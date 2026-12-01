import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { connectionError } from './connection-errors.js';
import { claudeSetupCodes } from './claude-connection-status.js';
import { inspectorEndpoint } from './claude-inspector.js';

const label = 'dev.rasta.claude.autoconnect';
const plistPath = (home = process.env.ARTL_CODEX_STATE_HOME || os.homedir()) => path.join(home, 'Library/LaunchAgents', label + '.plist');
const readPlist = (file, run) => JSON.parse(run('/usr/bin/plutil', ['-convert', 'json', '-o', '-', file], { encoding: 'utf8' }));

export function automaticConnectionAgent(app, launcher, { home, run = execFileSync } = {}) {
    const file = plistPath(home);
    if (fs.existsSync(file)) {
        const previous = readPlist(file, run);
        if (previous.Label !== label || previous.RastaTarget !== 'claude' || previous.RastaApp !== app)
            throw Error('The Claude automatic connection belongs to another installation.');
    }
    const info = readPlist(path.join(launcher, 'Contents/Info.plist'), run);
    if (!['dev.rasta.claude.launcher', 'dev.rasta.manager'].includes(info.CFBundleIdentifier) || path.basename(info.CFBundleExecutable) !== info.CFBundleExecutable)
        throw Error('Invalid Claude launcher identity.');
    const executable = path.join(launcher, 'Contents/MacOS', info.CFBundleExecutable);
    run('/usr/bin/codesign', ['--verify', '--strict', '-R', `=identifier "${info.CFBundleIdentifier}"`, launcher], { stdio: 'pipe' });
    const agent = { Label: label, ProgramArguments: info.CFBundleIdentifier === 'dev.rasta.manager' ? ['/usr/bin/open', '-g', '-a', launcher, '--args', '--claude-background'] : [executable, '--observe'], RunAtLoad: true, ProcessType: 'Background',
        RastaTarget: 'claude', RastaApp: app };
    const temporary = file + '.' + randomUUID() + '.tmp';
    fs.mkdirSync(path.dirname(file), { recursive: true });
    try {
        fs.writeFileSync(temporary, JSON.stringify(agent), { mode: 0o600 });
        run('/usr/bin/plutil', ['-convert', 'xml1', temporary]);
        fs.renameSync(temporary, file);
    } finally { fs.rmSync(temporary, { force: true }); }
    return { file, executable };
}

export function removeAutomaticConnection(app, { home, run = execFileSync } = {}) {
    const file = plistPath(home);
    if (!fs.existsSync(file)) return false;
    const previous = readPlist(file, run);
    if (previous.Label !== label || previous.RastaTarget !== 'claude' || previous.RastaApp !== app)
        throw Error('The Claude automatic connection belongs to another installation.');
    try {
        const stateHome = home || process.env.ARTL_CODEX_STATE_HOME || os.homedir();
        if (path.resolve(stateHome) === os.homedir()) run('/bin/launchctl', ['bootout', `gui/${process.getuid()}/${label}`], { stdio: 'pipe' });
    } catch { /* It may not be loaded in this login session. */ }
    fs.unlinkSync(file);
    return true;
}

export async function enableAutomaticDebugger(bundle, receipt, pid, { run = execFileSync, endpoint = inspectorEndpoint, checkAccessOnly = false, requestAccess = false } = {}) {
    const info = readPlist(path.join(receipt.launcher, 'Contents/Info.plist'), run);
    const helper = path.join(receipt.launcher, 'Contents/MacOS', info.CFBundleExecutable);
    if (!['dev.rasta.claude.launcher', 'dev.rasta.manager'].includes(info.CFBundleIdentifier) || path.basename(info.CFBundleExecutable) !== info.CFBundleExecutable
        || process.env.ARTL_CLAUDE_AUTOMATION_HELPER !== helper)
        throw Error('Open Claude setup in Rasta Library to enable its automatic connection.');
    run('/usr/bin/codesign', ['--verify', '--strict', '-R', `=identifier "${info.CFBundleIdentifier}"`, receipt.launcher], { stdio: 'pipe' });
    try { run(helper, checkAccessOnly ? ['--claude-check-access', bundle.app, ...(requestAccess ? ['--request-access'] : [])] : ['--claude-enable-debugger', bundle.app, String(pid)], { timeout: 18000, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }); }
    catch (error) {
        const text = error.stderr?.toString().trim().slice(0, 4096);
        let diagnostic; try { diagnostic = JSON.parse(text); } catch { /* Earlier helpers returned plain text. */ }
        if (claudeSetupCodes.has(diagnostic?.code)) throw connectionError(diagnostic.code, String(diagnostic.message).slice(0, 1024));
        throw connectionError('claude-connection-failed', 'Claude could not finish connecting. Continue setup in Rasta Library.');
    }
    if (checkAccessOnly) return true;
    const result = await endpoint(pid);
    if (!result) throw Error('Claude did not open its own debugger. Check Developer Mode and continue setup in Rasta Library.');
    return result;
}

export const checkClaudeAccess = (bundle, receipt, options = {}) => enableAutomaticDebugger(bundle, receipt, null, { ...options, checkAccessOnly: true });
