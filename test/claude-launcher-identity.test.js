import test, { mock } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import childProcess, { execFileSync, spawnSync } from 'node:child_process';
import { syncBuiltinESMExports } from 'node:module';
import { createHash } from 'node:crypto';
import { buildNative } from '../tools/shared-build.mjs';
import { nativeFixture } from './helpers/native-fixture.js';
import { resolveDesktopApp } from '../bin/lib/desktop-apps.js';
import { stageT3Launcher, commitT3Launcher, t3LauncherReceipt, removeT3Launcher } from '../bin/lib/t3-launcher-install.js';

const digest = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const run = childProcess.execFileSync;

test('Claude repair updates external state twice without replacing signed launcher; rollback and ownership stay enforced', { skip: process.platform !== 'darwin' }, async t => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-claude-reinstall-'));
    const previous = process.env.ARTL_CODEX_STATE_HOME;
    process.env.ARTL_CODEX_STATE_HOME = root;
    t.after(() => {
        mock.restoreAll(); syncBuiltinESMExports();
        if (previous === undefined) delete process.env.ARTL_CODEX_STATE_HOME; else process.env.ARTL_CODEX_STATE_HOME = previous;
        fs.rmSync(root, { recursive: true, force: true });
    });
    // Only the fixture publisher requirement is modeled. Launcher signing, resource seals and verification are real.
    mock.method(childProcess, 'execFileSync', (file, args, options) => {
        if (file === '/usr/bin/codesign' && args.some(arg => typeof arg === 'string' && arg.includes('anchor apple generic'))) return '';
        return run(file, args, options);
    });
    syncBuiltinESMExports();
    const fixture = await nativeFixture(path.join(root, 'host'), '6.28899.6', true, 'claude');
    const info = path.join(fixture.app, 'Contents/Info.plist');
    const metadata = JSON.parse(run('/usr/bin/plutil', ['-convert', 'json', '-o', '-', info], { encoding: 'utf8' }));
    fs.writeFileSync(info, JSON.stringify({ ...metadata, CFBundleIconFile: 'Original.icns' }));
    run('/usr/bin/plutil', ['-convert', 'xml1', info]);
    fs.writeFileSync(path.join(fixture.app, 'Contents/Resources/Original.icns'), 'original Claude icon');
    const bundle = resolveDesktopApp('claude', fixture.app);
    const hostBefore = digest(bundle.archive);
    const support = path.join(root, 'Library/Application Support/Rasta Claude');
    const external = path.join(support, 'launcher-connection.json');
    const runtime = name => {
        const folder = path.join(support, 'ui-runtimes', name); fs.mkdirSync(folder, { recursive: true });
        fs.copyFileSync('/usr/bin/true', path.join(folder, 'rasta-ui'));
        return folder;
    };
    const helper = path.join(root, 'native-helper'); buildNative('RastaPackageTool.swift', helper, 'arm64');
    const firstRuntime = runtime('first'); fs.copyFileSync(helper, path.join(firstRuntime, 'rasta-ui'));
    const config = { runtime: firstRuntime, agentVersion: '1.0.0' };
    const first = stageT3Launcher(bundle, config); commitT3Launcher(first);
    fs.rmSync(first.staging, { recursive: true });
    const executable = path.join(first.launcher, 'Contents/MacOS', path.basename(first.launcher, '.app'));
    const identity = () => { const info = spawnSync('/usr/bin/codesign', ['-d', '-r-', '--verbose=4', first.launcher], { encoding: 'utf8' });
        return (info.stdout + info.stderr).match(/^CDHash=(.+)$/m)[1]; };
    const initial = { hash: digest(executable), inode: fs.statSync(executable).ino, appInode: fs.statSync(first.launcher).ino };
    const codeHash = identity(), observations = [{ install: 'first', codeHash }];
    const seal = digest(path.join(first.launcher, 'Contents/_CodeSignature/CodeResources'));
    assert.deepEqual(JSON.parse(fs.readFileSync(path.join(first.launcher, 'Contents/Resources/connection.json'))), { schema: 2, target: 'claude', externalReceipt: true });
    for (const name of ['second', 'third']) {
        const folder = runtime(name); fs.copyFileSync(helper, path.join(folder, 'rasta-ui'));
        const next = stageT3Launcher(bundle, { ...config, runtime: folder }); commitT3Launcher(next);
        assert.equal(next.reusedLauncher, true); assert.equal(identity(), codeHash); observations.push({ install: name, codeHash: identity() });
        assert.deepEqual({ hash: digest(executable), inode: fs.statSync(executable).ino, appInode: fs.statSync(next.launcher).ino }, initial);
        assert.equal(digest(path.join(next.launcher, 'Contents/_CodeSignature/CodeResources')), seal);
        assert.equal(t3LauncherReceipt(bundle).runtime, path.join(support, 'ui-runtimes', name));
        assert.equal(fs.statSync(external).mode & 0o777, 0o600);
        run('/usr/bin/codesign', ['--verify', '--strict', next.launcher]);
        fs.rmSync(next.staging, { recursive: true });
    }
    console.log('Repeated native-helper identity:', JSON.stringify(observations));
    const prior = fs.readFileSync(external, 'utf8');
    const failedRuntime = runtime('failed'); fs.copyFileSync(helper, path.join(failedRuntime, 'rasta-ui'));
    const failure = stageT3Launcher(bundle, { ...config, runtime: failedRuntime });
    const rename = fs.renameSync;
    mock.method(fs, 'renameSync', (from, to) => {
        if (to === external) throw Error('Simulated receipt replacement failure');
        return rename(from, to);
    });
    assert.throws(() => commitT3Launcher(failure), /Simulated receipt/);
    fs.renameSync.mock.restore();
    assert.equal(fs.readFileSync(external, 'utf8'), prior);
    assert.equal(fs.statSync(executable).ino, initial.inode);
    fs.rmSync(failure.staging, { recursive: true });
    fs.chmodSync(external, 0o644); assert.throws(() => t3LauncherReceipt(bundle), /permissions/); fs.chmodSync(external, 0o600);
    const original = JSON.parse(prior);
    fs.writeFileSync(external, JSON.stringify({ ...original, launcher: '/Other.app' }));
    assert.throws(() => t3LauncherReceipt(bundle), /another installation/);
    fs.writeFileSync(external, prior);
    const outside = path.join(root, 'redirected.json'); fs.renameSync(external, outside); fs.symlinkSync(outside, external);
    assert.throws(() => t3LauncherReceipt(bundle), /permissions/);
    fs.unlinkSync(external); fs.renameSync(outside, external);
    // A legacy embedded receipt migrates once to the same fixed sealed identity.
    const embedded = path.join(first.launcher, 'Contents/Resources/connection.json');
    fs.writeFileSync(embedded, JSON.stringify({ target: 'claude', app: bundle.app, runtime: config.runtime, agentVersion: '1.0.0' }));
    run('/usr/bin/codesign', ['--force', '--sign', '-', '--options', 'runtime', first.launcher]);
    assert.equal(t3LauncherReceipt(bundle).runtime, config.runtime);
    const migration = stageT3Launcher(bundle, config); commitT3Launcher(migration);
    assert.equal(migration.reusedLauncher, false); assert.equal(identity(), codeHash);
    fs.rmSync(migration.staging, { recursive: true });
    // A failed changed-helper placement restores both previous signed app and external state.
    const rollbackRuntime = runtime('rollback'); fs.copyFileSync('/bin/echo', path.join(rollbackRuntime, 'rasta-ui'));
    const rollback = stageT3Launcher(bundle, { ...config, runtime: rollbackRuntime });
    const oldState = fs.readFileSync(external, 'utf8'), oldInode = fs.statSync(executable).ino;
    let rollbackNameVerified = false;
    mock.method(fs, 'renameSync', (from, to) => {
        if (from === first.launcher) {
            assert.equal(path.basename(to), path.basename(first.launcher), 'rollback must not rename permission entries to Previous');
            rollbackNameVerified = true;
        }
        if (to === external) throw Error('Simulated receipt failure after app placement');
        return rename(from, to);
    });
    assert.throws(() => commitT3Launcher(rollback), /Simulated receipt/);
    fs.renameSync.mock.restore();
    assert.equal(rollbackNameVerified, true);
    assert.equal(fs.readFileSync(external, 'utf8'), oldState);
    assert.equal(identity(), codeHash); assert.equal(fs.statSync(executable).ino, oldInode);
    fs.rmSync(rollback.staging, { recursive: true });
    // Existing Applications launchers migrate into the per-user helper directory, with rollback.
    const adjacent = path.join(path.dirname(bundle.app), path.basename(first.launcher));
    const currentExternal = JSON.parse(fs.readFileSync(external));
    fs.renameSync(first.launcher, adjacent);
    fs.writeFileSync(external, JSON.stringify({ ...currentExternal, launcher: adjacent }));
    assert.equal(t3LauncherReceipt(bundle).launcher, adjacent);
    const relocated = stageT3Launcher(bundle, config);
    mock.method(fs, 'renameSync', (from, to) => {
        if (to === external) throw Error('Simulated migration receipt failure');
        return rename(from, to);
    });
    assert.throws(() => commitT3Launcher(relocated), /migration receipt/);
    fs.renameSync.mock.restore();
    assert.equal(fs.existsSync(adjacent), true);
    assert.equal(fs.existsSync(first.launcher), false);
    assert.equal(t3LauncherReceipt(bundle).launcher, adjacent);
    commitT3Launcher(relocated);
    assert.equal(path.dirname(relocated.launcher), path.join(support, 'helpers'));
    assert.equal(fs.existsSync(adjacent), false);
    assert.equal(t3LauncherReceipt(bundle).launcher, first.launcher);
    assert.equal(identity(), codeHash);
    assert.equal(digest(bundle.archive), hostBefore);
    fs.rmSync(relocated.staging, { recursive: true });
    // A changed native helper must be installed, never mislabeled as preserving the old authorization.
    const changedRuntime = runtime('changed'); fs.copyFileSync('/bin/echo', path.join(changedRuntime, 'rasta-ui'));
    const changed = stageT3Launcher(bundle, { ...config, runtime: changedRuntime }); commitT3Launcher(changed);
    assert.equal(changed.reusedLauncher, false); assert.notEqual(digest(executable), initial.hash);
    fs.rmSync(changed.staging, { recursive: true });
    assert.equal(removeT3Launcher(bundle), true); assert.equal(fs.existsSync(external), false);
    assert.equal(digest(bundle.archive), hostBefore);
});

test('native Claude receipt reader rejects redirected, stale-owner and exposed external state', { skip: process.platform !== 'darwin' }, t => {
    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-native-receipt-')));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const app = path.join(root, 'Applications/Claude (with Rasta).app');
    const resources = path.join(app, 'Contents/Resources'); fs.mkdirSync(resources, { recursive: true });
    fs.writeFileSync(path.join(app, 'Contents/Info.plist'), JSON.stringify({ CFBundleIdentifier: 'dev.rasta.claude.launcher', CFBundlePackageType: 'APPL', CFBundleExecutable: 'helper' }));
    run('/usr/bin/plutil', ['-convert', 'xml1', path.join(app, 'Contents/Info.plist')]);
    fs.writeFileSync(path.join(resources, 'connection.json'), JSON.stringify({ schema: 2, target: 'claude', externalReceipt: true }));
    const support = path.join(root, 'Library/Application Support/Rasta Claude'); fs.mkdirSync(support, { recursive: true });
    const file = path.join(support, 'launcher-connection.json');
    const receipt = { schema: 2, target: 'claude', launcher: app, app: path.join(root, 'Applications/Claude.app'), runtime: path.join(support, 'ui-runtimes/current'), agentVersion: '1.0.0' };
    fs.mkdirSync(receipt.app, { recursive: true }); fs.mkdirSync(receipt.runtime, { recursive: true });
    fs.writeFileSync(file, JSON.stringify(receipt), { mode: 0o600 });
    const main = path.join(root, 'main.swift'), binary = path.join(root, 'check');
    fs.writeFileSync(main, `import Foundation\ndo { let data = try launcherConnectionData(bundle: Bundle(path: CommandLine.arguments[1])!, home: URL(fileURLWithPath: CommandLine.arguments[2])); print(String(decoding: data, as: UTF8.self)) } catch { fputs(error.localizedDescription + "\\n", stderr); exit(20) }\n`);
    run('/usr/bin/xcrun', ['swiftc', '-swift-version', '5', main, path.resolve('native/ClaudeAutoConnect.swift'), '-o', binary], { stdio: 'pipe' });
    const check = () => spawnSync(binary, [app, root], { encoding: 'utf8', timeout: 3000 });
    const first = check(); assert.equal(first.status, 0, first.stderr);
    assert.equal(JSON.parse(first.stdout).runtime, receipt.runtime);
    fs.chmodSync(file, 0o644); assert.equal(check().status, 20); fs.chmodSync(file, 0o600);
    fs.writeFileSync(file, JSON.stringify({ ...receipt, launcher: '/Other.app' })); assert.equal(check().status, 20);
    fs.writeFileSync(file, JSON.stringify({ ...receipt, runtime: path.join(root, 'foreign') })); assert.equal(check().status, 20);
    fs.writeFileSync(file, JSON.stringify(receipt)); const other = file + '.other'; fs.renameSync(file, other); fs.symlinkSync(other, file); assert.equal(check().status, 20);
    fs.unlinkSync(file); fs.renameSync(other, file);
    // Legacy embedded receipts remain readable for migration without touching installed bundles.
    fs.writeFileSync(path.join(resources, 'connection.json'), JSON.stringify({ target: 'claude', app: receipt.app, runtime: receipt.runtime }));
    assert.equal(JSON.parse(check().stdout).app, receipt.app);
});
