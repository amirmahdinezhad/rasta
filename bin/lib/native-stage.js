import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const ownerFile = '.rasta-stage-owner.json';
const displacedApp = 'previous-app';

function workerRunning(pid) {
    try { process.kill(pid, 0); return true; }
    catch (error) { return error.code !== 'ESRCH'; }
}

export function createNativeStage(app) {
    const parent = path.dirname(app);
    const host = createHash('sha256').update(app).digest('hex').slice(0, 16);
    const prefix = `.rasta-stage-${host}-`;
    for (const entry of fs.readdirSync(parent, { withFileTypes: true })) {
        if (!entry.isDirectory() || !entry.name.startsWith(prefix)) continue;
        try {
            const staging = path.join(parent, entry.name);
            const info = fs.lstatSync(staging);
            if (!info.isDirectory() || info.uid !== process.getuid()) continue;
            const marker = path.join(staging, ownerFile);
            if (!fs.lstatSync(marker).isFile()) continue;
            const owner = JSON.parse(fs.readFileSync(marker, 'utf8'));
            if (owner.app !== app || !Number.isSafeInteger(owner.pid) || owner.pid <= 0 || workerRunning(owner.pid)) continue;
            // An interrupted swap may have left its only displaced installation here.
            if (fs.lstatSync(path.join(staging, displacedApp), { throwIfNoEntry: false })) continue;
            fs.rmSync(staging, { recursive: true, force: true });
        } catch { /* Leave unknown or inaccessible staging directories for recovery. */ }
    }
    const staging = fs.mkdtempSync(path.join(parent, prefix));
    try { fs.writeFileSync(path.join(staging, ownerFile), JSON.stringify({ app, pid: process.pid }), { flag: 'wx', mode: 0o600 }); }
    catch (error) { fs.rmdirSync(staging); throw error; }
    // Keep the rename on the host volume without presenting a second .app to macOS.
    return { staging, stagedApp: path.join(staging, 'prepared') };
}
