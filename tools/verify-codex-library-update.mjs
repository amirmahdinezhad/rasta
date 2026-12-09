// Exercise the installed manager's unchanged update code using a signed local
// candidate in an isolated home. No installed app is staged, quit or replaced.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const [zip, report] = process.argv.slice(2);
if (!path.isAbsolute(zip || '') || !path.isAbsolute(report || '')) throw Error('Provide absolute candidate ZIP and report paths.');
const stage = fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-codex-library-'));
const previousHome = process.env.ARTL_CODEX_STATE_HOME;
const previousTarget = process.env.ARTL_TARGET;
const oldRuntime = '/Applications/Rasta.app/Contents/Resources/runtime';
const load = (root, name) => import(pathToFileURL(path.join(root, 'bin/lib', name)).href);
const hash = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const read = file => JSON.parse(fs.readFileSync(file));
const run = (file, args) => execFileSync(file, args, { encoding: 'utf8', stdio: 'pipe' });
try {
    const delivered = read(path.join(path.dirname(zip), 'local-build-verification.json'));
    assert.equal(hash(zip), delivered.manager.sha256);
    run('/usr/bin/codesign', ['--verify', '--deep', '--strict', '/Applications/Rasta.app']);
    run('/usr/bin/ditto', ['-x', '-k', zip, stage]);
    const candidateApp = path.join(stage, 'Rasta.app');
    run('/usr/bin/codesign', ['--verify', '--deep', '--strict', candidateApp]);
    const candidate = path.join(candidateApp, 'Contents/Resources/runtime');
    const config = read(path.join(candidate, 'bin/manager-config.json'));
    const envelope = (config.localTestFeeds || config.bundledFeeds).codex;
    const installedConfig = read(path.join(oldRuntime, 'bin/manager-config.json'));
    const { scanConnections, checkConnection, downloadConnection, cachedConnection,
        inspectConnectionRuntime, selectConnectionRuntime, managerPaths } = await load(oldRuntime, 'manager.js');
    const { downloadArtifact, verifyReleaseEnvelope } = await load(oldRuntime, 'update-feed.js');
    const { connectionEngineId } = await load(oldRuntime, 'connection-engine.js');
    // Read existing receipts before isolating state; preserve the previous connection.
    const existing = scanConnections({ id: 'codex' })[0];
    assert.equal(existing.installed, true, 'Keep the previous Codex connection installed for this check.');
    const before = {
        hostArchive: hash(path.join(existing.app, 'Contents/Resources/app.asar')),
        rendererArchive: hash(path.join(existing.app, 'Contents/Resources/webview.asar')),
        connection: hash(path.join(path.dirname(existing.app), 'ChatGPT (with Rasta).app/Contents/Resources/connection.json')),
    };
    const manifest = verifyReleaseEnvelope(envelope, installedConfig.publicKey, 'darwin-arm64', 'codex');
    assert.equal(manifest.libraryArtifact.engine, connectionEngineId(oldRuntime));
    const bytes = fs.readFileSync(path.join(candidate, '../library-packages/codex.zip'));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), manifest.libraryArtifact.sha256);
    process.env.ARTL_CODEX_STATE_HOME = path.join(stage, 'home');
    process.env.ARTL_TARGET = 'codex';
    let feeds = 0, downloads = 0;
    const check = id => checkConnection(id, { config: installedConfig, fetcher: async url => {
        assert.equal(String(url), 'https://github.com/amirmahdinezhad/rasta/releases/latest/download/rasta-release.json');
        feeds++;
        return Response.json(envelope);
    } });
    const phases = [];
    const selected = await selectConnectionRuntime('codex', existing, 'install', {
        check,
        download: (id, options) => downloadConnection(id, { ...options, engineSource: oldRuntime,
            publish: event => phases.push(event.phase),
            download: (artifact, destination, options) => {
                downloads++;
                assert.equal(artifact.sha256, manifest.libraryArtifact.sha256, 'Reuse the installed shared engine.');
                return downloadArtifact(artifact, destination, { ...options, fetcher: async url => {
                    assert.equal(String(url), manifest.libraryArtifact.url);
                    return new Response(bytes);
                } });
            } }),
    });
    assert.equal(feeds, 1); assert.equal(downloads, 1);
    assert.equal(selected.plan.supported, true, 'The unchanged manager must probe the new package using its own older wrapper.');
    assert.equal(selected.plan.compatibility.compatible, true);
    assert.equal(cachedConnection('codex').sha256, manifest.libraryArtifact.sha256);
    assert.equal(inspectConnectionRuntime(existing.runtime, 'codex', existing.app).supported, false);
    const online = await check('codex');
    assert.equal(online.manifest.libraryArtifact.sha256, manifest.libraryArtifact.sha256);
    // A repeat consumes the verified cache instead of extracting a second app.
    await selectConnectionRuntime('codex', existing, 'install', { check,
        download: () => { throw Error('The matching verified cache must be reused.'); } });
    const paths = managerPaths();
    assert.deepEqual(fs.readdirSync(paths.cache), ['codex']);
    assert.equal(hash(path.join(existing.app, 'Contents/Resources/app.asar')), before.hostArchive);
    assert.equal(hash(path.join(existing.app, 'Contents/Resources/webview.asar')), before.rendererArchive);
    assert.equal(hash(path.join(path.dirname(existing.app), 'ChatGPT (with Rasta).app/Contents/Resources/connection.json')), before.connection);
    fs.mkdirSync(path.dirname(report), { recursive: true });
    fs.writeFileSync(report, JSON.stringify({ managerVersion: installedConfig.version,
        previousConnectionVersion: existing.version, hostVersion: existing.hostVersion,
        packageVersion: manifest.agentVersion, compactPackageBytes: bytes.length,
        compactPackageSha256: manifest.libraryArtifact.sha256, sharedEngineReused: true,
        unchangedInstalledManagerCode: true, oldProbeRejected: true, newProbeSupported: true,
        signedFeedCheck: true, refresh: true, digestMatchedCacheReuse: true, phases,
        installedHostAndConnectionPreserved: true, nativeLaunchAndAcceptance: 'pending owner',
        networkMode: 'Injected responses using exact signed candidate envelope and compact ZIP; no public feed changed.',
        cleanup: 'Extracted candidate, isolated state, verified cache and engine removed in finally.' }, null, 2) + '\n');
    console.log('Installed Rasta verified the signed Codex update, reused its engine and cache, and accepted the candidate policy.');
} finally {
    if (previousHome === undefined) delete process.env.ARTL_CODEX_STATE_HOME; else process.env.ARTL_CODEX_STATE_HOME = previousHome;
    if (previousTarget === undefined) delete process.env.ARTL_TARGET; else process.env.ARTL_TARGET = previousTarget;
    fs.rmSync(stage, { recursive: true, force: true });
}
