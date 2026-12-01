import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { performance } from 'node:perf_hooks';

// Cache only reproducible compiler/UI products, never apps, credentials or feeds.
export function filesIn(directory) {
    if (!fs.existsSync(directory)) return [];
    return fs.readdirSync(directory).sort().flatMap(name => {
        const file = path.join(directory, name), stat = fs.lstatSync(file);
        if (stat.isSymbolicLink()) throw Error(`Build cache does not accept symlinks: ${file}`);
        if (name.endsWith('.app')) throw Error('Application bundles do not belong in the build cache.');
        return stat.isDirectory() ? filesIn(file) : [file];
    });
}
const sha = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const inventory = directory => filesIn(directory).map(file => ({ name: path.relative(directory, file), sha256: sha(file) }));
function valid(directory) {
    try {
        if (fs.lstatSync(directory).isSymbolicLink()) return false;
        const manifest = JSON.parse(fs.readFileSync(path.join(directory, 'manifest.json')));
        return manifest.length > 0 && JSON.stringify(manifest) === JSON.stringify(inventory(path.join(directory, 'artifact')));
    } catch { return false; }
}
export function pruneCache(directory, { maxBytes = 128 * 1024 * 1024, maxEntries = 24 } = {}) {
    const entries = fs.readdirSync(directory).filter(name => /^[a-z-]+-[a-f0-9]{64}$/.test(name)).map(name => {
        const file = path.join(directory, name);
        const stat = fs.lstatSync(file);
        return { file, time: stat.mtimeMs, size: stat.isDirectory() && !stat.isSymbolicLink()
            ? filesIn(file).reduce((sum, f) => sum + fs.statSync(f).size, 0) : 0 };
    }).sort((a, b) => b.time - a.time);
    let size = 0;
    for (let i = 0; i < entries.length; i++) {
        size += entries[i].size;
        if (i >= maxEntries || size > maxBytes) fs.rmSync(entries[i].file, { recursive: true, force: true });
    }
}
export function cachedBuild({ root, directory = path.join(root, '.cache/build'), kind, inputs, parameters = {}, build }) {
    if (!/^[a-z-]+$/.test(kind)) throw Error('Invalid build cache kind.');
    const started = performance.now();
    const key = () => {
        const hash = createHash('sha256').update(JSON.stringify({ schema: 1, parameters }));
        for (const file of [...new Set(inputs)].sort()) {
            const full = path.resolve(root, file);
            hash.update(JSON.stringify([file, fs.existsSync(full) ? sha(full) : null]));
        }
        return hash.digest('hex');
    };
    fs.mkdirSync(directory, { recursive: true, mode: 0o700 });
    if (fs.lstatSync(directory).isSymbolicLink()) throw Error('Build cache root must not be a symlink.');
    const fingerprint = key(), entry = path.join(directory, `${kind}-${fingerprint}`);
    const hit = valid(entry);
    if (!hit) {
        fs.rmSync(entry, { recursive: true, force: true });
        const stage = fs.mkdtempSync(path.join(directory, '.building-'));
        try {
            const output = path.join(stage, 'artifact');
            fs.mkdirSync(output);
            build(output);
            if (key() !== fingerprint) throw Error('Build inputs changed during compilation; retry from stable source.');
            const manifest = inventory(output);
            if (!manifest.length) throw Error('Build produced no cacheable files.');
            fs.writeFileSync(path.join(stage, 'manifest.json'), JSON.stringify(manifest));
            try { fs.renameSync(stage, entry); }
            catch (error) { if (!['EEXIST', 'ENOTEMPTY'].includes(error.code) || !valid(entry)) throw error; }
        } finally { fs.rmSync(stage, { recursive: true, force: true }); }
    }
    const now = new Date(); fs.utimesSync(entry, now, now);
    const seconds = (performance.now() - started) / 1000;
    console.log(`[build] ${kind}: ${hit ? 'cache hit' : 'built'} (${seconds.toFixed(3)}s)`);
    // Prune older entries, while retaining the entry being consumed by the caller.
    pruneCache(directory);
    return { directory: path.join(entry, 'artifact'), hit, seconds };
}
