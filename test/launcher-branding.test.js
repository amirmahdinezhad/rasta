import test, { mock } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import childProcess, { execFileSync } from 'node:child_process';
import { syncBuiltinESMExports } from 'node:module';
import { createHash } from 'node:crypto';
import { nativeFixture } from './helpers/native-fixture.js';
import { buildNative } from '../tools/shared-build.mjs';
import { resolveT3App } from '../bin/lib/t3.js';
import { targets } from '../bin/lib/targets.js';
import { launcherName, launcherIcon, launcherDockIcon, t3LauncherReceipt, removeT3Launcher, stageT3Launcher, commitT3Launcher } from '../bin/lib/t3-launcher-install.js';

const mac = process.platform === 'darwin';

test('Codex launcher services AppKit events while its host is running', { skip: !mac }, async t => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-dock-loop-'));
    const parent = path.join(os.homedir(), 'Library/Application Support/Rasta/ui-runtimes');
    fs.mkdirSync(parent, { recursive: true });
    const runtime = fs.mkdtempSync(path.join(parent, '.dock-loop-test-'));
    let child;
    t.after(async () => {
        if (child && child.exitCode === null) {
            process.kill(-child.pid, 'SIGTERM');
            await new Promise(resolve => child.once('exit', resolve));
        }
        fs.rmSync(runtime, { recursive: true, force: true });
        fs.rmSync(root, { recursive: true, force: true });
    });
    const marker = path.join(root, 'event-loop');
    const source = fs.readFileSync('native/RastaPackageTool.swift', 'utf8');
    const point = '    process.standardError = output\n    try process.run()';
    assert.ok(source.includes(point));
    // Observe the native run loop without adding a test hook to the shipped helper.
    const timer = `    Timer.scheduledTimer(withTimeInterval: 0.15, repeats: false) { _ in try! Data("event-loop".utf8).write(to: URL(fileURLWithPath: ${JSON.stringify(marker)})) }\n`;
    const instrumented = path.join(root, 'main.swift');
    fs.writeFileSync(instrumented, source.replace(point, '    process.standardError = output\n' + timer + '    try process.run()'));
    const app = path.join(root, 'Dock Loop Test.app');
    const contents = path.join(app, 'Contents');
    const executable = path.join(contents, 'MacOS/Test');
    fs.mkdirSync(path.dirname(executable), { recursive: true });
    fs.mkdirSync(path.join(contents, 'Resources'));
    execFileSync('/usr/bin/xcrun', ['swiftc', '-swift-version', '5', '-O', instrumented,
        path.resolve('native/ClaudeAutoConnect.swift'), '-o', executable], { stdio: 'pipe' });
    plist(path.join(contents, 'Info.plist'), {
        CFBundleIdentifier: 'dev.rasta.test.dock-loop', RastaLauncherIdentifier: 'dev.rasta.codex.launcher',
        CFBundleExecutable: 'Test', CFBundlePackageType: 'APPL', LSUIElement: true,
    });
    execFileSync('/usr/bin/sips', ['-s', 'format', 'png',
        '/System/Library/CoreServices/CoreTypes.bundle/Contents/Resources/GenericApplicationIcon.icns',
        '--out', path.join(contents, 'Resources/HostDock.png')], { stdio: 'pipe' });
    fs.writeFileSync(path.join(contents, 'Resources/connection.json'), JSON.stringify({ target: 'codex', app: '/unused-marker.app', runtime }));
    fs.writeFileSync(path.join(runtime, 'node'), '#!/bin/sh\nexec /bin/sleep 8\n', { mode: 0o755 });
    execFileSync('/usr/bin/codesign', ['--force', '--sign', '-', '--identifier', 'dev.rasta.codex.launcher', app], { stdio: 'pipe' });
    child = childProcess.spawn(executable, [], { detached: true, stdio: ['ignore', 'ignore', 'pipe'] });
    let diagnostic = '';
    child.stderr.on('data', bytes => { diagnostic += bytes.toString(); });
    for (let attempt = 0; attempt < 20 && !fs.existsSync(marker) && child.exitCode === null; attempt++) {
        await new Promise(resolve => setTimeout(resolve, 100));
    }
    assert.equal(child.exitCode, null, diagnostic);
    assert.equal(fs.existsSync(marker), true, 'AppKit events must be processed before the host exits.');
});

test('legacy paired test launchers require their own valid signature before dispatch', { skip: !mac }, t => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-dock-dispatch-'));
    const parent = path.join(os.homedir(), 'Library/Application Support/Rasta T3/ui-runtimes');
    fs.mkdirSync(parent, { recursive: true });
    const runtime = fs.mkdtempSync(path.join(parent, '.dock-dispatch-test-'));
    t.after(() => {
        fs.rmSync(runtime, { recursive: true, force: true });
        fs.rmSync(root, { recursive: true, force: true });
    });
    const app = path.join(root, 'Paired.app'), executable = path.join(app, 'Contents/MacOS/Launcher');
    fs.mkdirSync(path.dirname(executable), { recursive: true });
    fs.mkdirSync(path.join(app, 'Contents/Resources'));
    buildNative('RastaPackageTool.swift', executable, process.arch === 'x64' ? 'x86_64' : process.arch);
    // The stub completes without starting a real host or accessing account data.
    fs.copyFileSync('/usr/bin/true', path.join(runtime, 'node'));
    fs.writeFileSync(path.join(app, 'Contents/Resources/connection.json'), JSON.stringify({
        target: 't3', app: path.join(root, 'Unused Host.app'), runtime,
    }));
    const info = path.join(app, 'Contents/Info.plist');
    const metadata = { CFBundleIdentifier: 'dev.rasta.test.paired-host', RastaLauncherIdentifier: 'dev.rasta.t3.launcher',
        CFBundleExecutable: 'Launcher', CFBundlePackageType: 'APPL', LSUIElement: true };
    const sign = () => execFileSync('/usr/bin/codesign', ['--force', '--sign', '-', '--identifier', 'dev.rasta.t3.launcher', app], { stdio: 'pipe' });
    const run = () => childProcess.spawnSync(executable, ['--observe'], { timeout: 5000 }).status;
    plist(info, metadata); sign();
    assert.equal(run(), 0, 'Valid Rasta signing identity must dispatch despite the different Dock identity.');
    plist(info, { ...metadata, RastaLauncherIdentifier: 'dev.rasta.codex.launcher' }); sign();
    assert.equal(run(), 2, 'A marker that disagrees with the signing identity must not dispatch.');
    plist(info, metadata); sign();
    fs.appendFileSync(path.join(app, 'Contents/Resources/connection.json'), ' ');
    assert.equal(run(), 2, 'A broken resource seal must not dispatch.');
});

function plist(file, data) {
    fs.writeFileSync(file, JSON.stringify(data));
    execFileSync('/usr/bin/plutil', ['-convert', 'xml1', file]);
}
function host(root, target, metadata = {}) {
    const app = path.join(root, targets[target].name + '.app');
    const resources = path.join(app, 'Contents/Resources');
    fs.mkdirSync(resources, { recursive: true });
    plist(path.join(app, 'Contents/Info.plist'), { CFBundleName: targets[target].name, CFBundleIconFile: 'Original', ...metadata });
    fs.writeFileSync(path.join(resources, 'Original.icns'), 'original icon bytes');
    return { app, target };
}

test('connection names preserve original names and icons across the full catalog', { skip: !mac }, () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-branding-'));
    try {
        for (const target of Object.keys(targets)) {
            const name = target === 't3' ? 'T3 Code (Beta)' : targets[target].name;
            const bundle = host(root, target, { CFBundleDisplayName: name });
            assert.equal(launcherName(bundle), name + ' (with Rasta)');
            assert.equal(fs.readFileSync(launcherIcon(bundle), 'utf8'), 'original icon bytes');
            assert.equal(launcherIcon(bundle), fs.realpathSync(path.join(bundle.app, 'Contents/Resources/Original.icns')));
        }
    } finally { fs.rmSync(root, { recursive: true, force: true }); }
});

test('Codex launchers use the host runtime Dock icon independently of its Finder icon', { skip: !mac }, () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-dock-branding-'));
    try {
        const bundle = host(root, 'codex', { CodexAppIconBaseName: 'icon-chatgpt' });
        const icon = path.join(bundle.app, 'Contents/Resources/icon-chatgpt.png');
        assert.equal(launcherDockIcon(bundle), null);
        fs.writeFileSync(icon, 'runtime Dock icon');
        assert.equal(launcherDockIcon(bundle), fs.realpathSync(icon));
        assert.notEqual(launcherDockIcon(bundle), launcherIcon(bundle));
        assert.equal(launcherDockIcon({ ...bundle, target: 't3' }), null);
        fs.rmSync(icon);
        const outside = path.join(root, 'outside.png');
        fs.writeFileSync(outside, 'unrelated icon');
        fs.symlinkSync(outside, icon);
        assert.throws(() => launcherDockIcon(bundle), /Invalid host Dock icon/);
        plist(path.join(bundle.app, 'Contents/Info.plist'), { CodexAppIconBaseName: '../outside' });
        assert.throws(() => launcherDockIcon(bundle), /Invalid host Dock icon name/);
    } finally { fs.rmSync(root, { recursive: true, force: true }); }
});

test('unsafe names and redirected original icons are rejected', { skip: !mac }, () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-branding-'));
    try {
        const bundle = host(root, 'codex', { CFBundleDisplayName: '../Other' });
        assert.throws(() => launcherName(bundle), /Invalid host application name/);
        const icon = path.join(bundle.app, 'Contents/Resources/Original.icns');
        fs.rmSync(icon);
        const outside = path.join(root, 'outside.icns');
        fs.writeFileSync(outside, 'unrelated bytes');
        fs.symlinkSync(outside, icon);
        assert.throws(() => launcherIcon(bundle), /Invalid host application icon/);
    } finally { fs.rmSync(root, { recursive: true, force: true }); }
});

test('previous and parenthesized launcher names retain verified discovery and removal', { skip: !mac }, () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-branding-'));
    try {
        const bundle = host(root, 't3', { CFBundleDisplayName: 'T3 Code (Beta)' });
        for (const name of ['T3 Code with Rasta', 'T3 Code (Beta) (with Rasta)']) {
            const launcher = path.join(root, name + '.app');
            fs.mkdirSync(path.join(launcher, 'Contents/MacOS'), { recursive: true });
            fs.mkdirSync(path.join(launcher, 'Contents/Resources'));
            fs.copyFileSync('/usr/bin/true', path.join(launcher, 'Contents/MacOS/Launcher'));
            plist(path.join(launcher, 'Contents/Info.plist'), {
                CFBundleIdentifier: 'dev.rasta.t3.launcher', CFBundleExecutable: 'Launcher', CFBundlePackageType: 'APPL',
            });
            fs.writeFileSync(path.join(launcher, 'Contents/Resources/connection.json'), JSON.stringify({
                target: 't3', app: bundle.app, agentVersion: '1.0.0',
                runtime: path.join(os.homedir(), 'Library/Application Support/Rasta T3/ui-runtimes/branding-test'),
            }));
            execFileSync('/usr/bin/codesign', ['--force', '--sign', '-', launcher], { stdio: 'pipe' });
            assert.equal(t3LauncherReceipt(bundle).launcher, launcher);
            assert.equal(removeT3Launcher(bundle), true);
            assert.equal(fs.existsSync(launcher), false);
            assert.equal(fs.existsSync(bundle.app), true);
        }
    } finally { fs.rmSync(root, { recursive: true, force: true }); }
});


test('updating a previous launcher preserves original branding and rolls back a failed placement', { skip: !mac }, async () => {
    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-branding-update-')));
    const previousHome = process.env.ARTL_CODEX_STATE_HOME;
    const originalExec = childProcess.execFileSync;
    const originalRename = fs.renameSync;
    const digest = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex');
    try {
        process.env.ARTL_CODEX_STATE_HOME = root;
        // Model publisher verification only; real signing and verification of
        // disposable launchers still run. No production verifier is changed.
        mock.method(childProcess, 'execFileSync', (file, args, options) => {
            if (file === '/usr/bin/codesign' && args.some(arg => typeof arg === 'string' && arg.includes('anchor apple generic'))) return '';
            return originalExec(file, args, options);
        });
        syncBuiltinESMExports();
        const fixture = await nativeFixture(path.join(root, 'host'), '0.1.11', true, 't3');
        const info = path.join(fixture.app, 'Contents/Info.plist');
        const metadata = JSON.parse(originalExec('/usr/bin/plutil', ['-convert', 'json', '-o', '-', info], { encoding: 'utf8' }));
        plist(info, { ...metadata, CFBundleDisplayName: 'T3 Code (Beta)', CFBundleIconFile: 'Original.icns' });
        const icon = path.join(fixture.app, 'Contents/Resources/Original.icns');
        fs.writeFileSync(icon, 'publisher icon bytes');
        const bundle = resolveT3App(fixture.app);
        const runtime = path.join(root, 'Library/Application Support/Rasta T3/ui-runtimes/branding');
        fs.mkdirSync(runtime, { recursive: true });
        fs.copyFileSync('/usr/bin/true', path.join(runtime, 'rasta-ui'));
        const config = { runtime, agentVersion: '1.0.0' };
        const hostBefore = [info, bundle.archive, bundle.executable, icon].map(digest);
        const first = stageT3Launcher(bundle, config);
        const legacy = path.join(path.dirname(bundle.app), 'T3 Code with Rasta.app');
        fs.renameSync(first.stagedApp, legacy);
        const legacyDigest = digest(path.join(legacy, 'Contents/Info.plist'));
        fs.rmSync(first.staging, { recursive: true });

        const failed = stageT3Launcher(bundle, config);
        mock.method(fs, 'renameSync', (from, to) => {
            if (from === failed.stagedApp && to === failed.launcher) throw Error('Simulated placement failure');
            return originalRename(from, to);
        });
        syncBuiltinESMExports();
        assert.throws(() => commitT3Launcher(failed), /Simulated placement failure/);
        assert.equal(digest(path.join(legacy, 'Contents/Info.plist')), legacyDigest);
        assert.equal(fs.existsSync(failed.launcher), false);
        fs.renameSync.mock.restore();
        syncBuiltinESMExports();
        fs.rmSync(failed.staging, { recursive: true });

        const stage = stageT3Launcher(bundle, config);
        commitT3Launcher(stage);
        assert.equal(path.basename(stage.launcher), 'T3 Code (Beta) (with Rasta).app');
        assert.equal(fs.existsSync(legacy), false);
        assert.equal(digest(path.join(stage.launcher, 'Contents/Resources/Host.icns')), digest(icon));
        const installed = JSON.parse(originalExec('/usr/bin/plutil', ['-convert', 'json', '-o', '-', path.join(stage.launcher, 'Contents/Info.plist')], { encoding: 'utf8' }));
        assert.equal(installed.CFBundleDisplayName, 'T3 Code (Beta) (with Rasta)');
        assert.equal(installed.CFBundleIconFile, 'Host.icns');
        assert.equal(installed.CFBundleIdentifier, 'dev.rasta.t3.launcher');
        assert.equal(installed.RastaLauncherIdentifier, undefined);
        assert.equal(installed.LSUIElement, true);
        assert.equal(installed.CFBundleURLTypes, undefined);
        originalExec('/usr/bin/codesign', ['--verify', '--strict', '-R', '=identifier "dev.rasta.t3.launcher"', stage.launcher]);
        assert.throws(() => originalExec('/usr/bin/codesign', ['--verify', '-R', '=identifier "dev.rasta.fixture"', stage.launcher], { stdio: 'pipe' }));
        assert.equal(t3LauncherReceipt(bundle).launcher, stage.launcher);
        originalExec('/usr/bin/codesign', ['--verify', '--strict', stage.launcher], { stdio: 'pipe' });
        assert.deepEqual([info, bundle.archive, bundle.executable, icon].map(digest), hostBefore);
        assert.equal(removeT3Launcher(bundle), true);
        assert.deepEqual([info, bundle.archive, bundle.executable, icon].map(digest), hostBefore);
    } finally {
        mock.restoreAll();
        syncBuiltinESMExports();
        if (previousHome === undefined) delete process.env.ARTL_CODEX_STATE_HOME;
        else process.env.ARTL_CODEX_STATE_HOME = previousHome;
        fs.rmSync(root, { recursive: true, force: true });
    }
});
