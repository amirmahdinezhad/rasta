import fs from 'node:fs';
import path from 'node:path';

// Only delete named generated children; never remove a source copy or its root.
export function cleanupLocalWork(work, apps, archives = []) {
    if (!fs.existsSync(work)) return;
    if (fs.lstatSync(work).isSymbolicLink()) throw Error('Build workspace must not be a symlink.');
    for (const name of [...apps, 'verified', 'test-home']) {
        if (path.basename(name) !== name || !name || (!name.endsWith('.app') && !['verified', 'test-home'].includes(name)))
            throw Error('Invalid temporary build artifact name.');
    }
    for (const name of archives) if (!/^[a-z0-9]+-(?:full|library)\.zip$/.test(name)) throw Error('Invalid intermediate archive name.');
    for (const name of [...apps, 'verified', 'test-home']) fs.rmSync(path.join(work, name), { recursive: true, force: true });
    for (const name of archives) fs.rmSync(path.join(work, name), { force: true });
}

// Publish an already verified local pair together, retaining the old pair if a rename fails.
export function replaceLocalCandidate(staged, output, names, { rename = fs.renameSync } = {}) {
    for (const name of names) {
        if (path.basename(name) !== name || !/^(?:Rasta-Local-Test-[\w.-]+\.(?:dmg|zip)|local-build-verification\.json)$/.test(name))
            throw Error('Invalid local delivery artifact name.');
        for (const folder of [staged, output]) {
            const stat = fs.lstatSync(path.join(folder, name), { throwIfNoEntry: false });
            if ((folder === staged && !stat) || (stat && (!stat.isFile() || stat.isSymbolicLink())))
                throw Error('Local delivery artifacts must be regular files.');
        }
    }
    const backup = fs.mkdtempSync(path.join(output, '.rasta-previous-'));
    const moved = [], placed = [];
    try {
        for (const name of names) if (fs.existsSync(path.join(output, name))) {
            rename(path.join(output, name), path.join(backup, name)); moved.push(name);
        }
        for (const name of names) { rename(path.join(staged, name), path.join(output, name)); placed.push(name); }
    } catch (error) {
        for (const name of placed.reverse()) fs.renameSync(path.join(output, name), path.join(staged, name));
        for (const name of moved.reverse()) fs.renameSync(path.join(backup, name), path.join(output, name));
        throw error;
    } finally {
        // Preserve backups if rollback itself cannot finish; never delete the last working pair.
        if (fs.readdirSync(backup).length === 0 || placed.length === names.length) fs.rmSync(backup, { recursive: true, force: true });
    }
}
