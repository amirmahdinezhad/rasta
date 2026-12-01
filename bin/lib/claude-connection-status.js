import fs from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

export const claudeSetupCodes = new Set(['claude-accessibility-required', 'claude-developer-mode-required', 'claude-menu-unavailable', 'claude-connection-failed']);
const steps = new Set(['checking-access', 'opening-claude', 'applying-reading']);
const fileFor = runtime => path.join(path.dirname(path.dirname(runtime)), 'claude-connection-status.json');
export function writeClaudeConnectionStatus(receipt, phase, code, step) {
    if (receipt.target !== 'claude' || !path.isAbsolute(receipt.runtime) || path.basename(path.dirname(receipt.runtime)) !== 'ui-runtimes')
        throw Error('Invalid Claude connection status owner.');
    const file = fileFor(receipt.runtime), temporary = file + '.' + randomUUID() + '.tmp';
    const value = { schema: 1, app: receipt.app, runtime: receipt.runtime, phase, at: Date.now(), ...(claudeSetupCodes.has(code) && { code }), ...(phase === 'connecting' && steps.has(step) && { step }) };
    try { fs.writeFileSync(temporary, JSON.stringify(value), { flag: 'wx', mode: 0o600 }); fs.renameSync(temporary, file); }
    finally { fs.rmSync(temporary, { force: true }); }
    return value;
}
export function readClaudeConnectionStatus(receipt) {
    if (!receipt?.runtime || !path.isAbsolute(receipt.runtime)) return null;
    const file = fileFor(receipt.runtime);
    try {
        const stat = fs.lstatSync(file);
        if (!stat.isFile() || stat.isSymbolicLink() || stat.uid !== process.getuid() || stat.size > 4096 || (stat.mode & 0o077)) return null;
        const value = JSON.parse(fs.readFileSync(file));
        if (value.schema !== 1 || value.app !== receipt.app || value.runtime !== receipt.runtime || !Number.isFinite(value.at)
            || value.at > Date.now() + 5000 || !['connecting', 'attached', 'needs-action'].includes(value.phase)
            || (value.step !== undefined && (value.phase !== 'connecting' || !steps.has(value.step)))
            || (value.phase === 'needs-action' && !claudeSetupCodes.has(value.code))) return null;
        if (value.phase === 'connecting' && Date.now() - value.at > 60000)
            return { ...value, phase: 'needs-action', code: 'claude-connection-failed', step: undefined };
        return value;
    } catch { return null; }
}
