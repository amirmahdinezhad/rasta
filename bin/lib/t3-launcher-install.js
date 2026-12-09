import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import * as asar from '@electron/asar';
import { readNativeState, restoreNative, verifyOfficialBundle, verifyInstalledNative } from './codex-native.js';
import { resolveGoogleApp } from './google-apps.js';
import { resolveT3App } from './t3.js';
import { resolveCodexApp } from './codex.js';
import { resolveDesktopApp } from './desktop-apps.js';
import { targetDefinition } from './targets.js';
import { removeAutomaticConnection } from './claude-automation.js';

export const launcherTargets = Object.freeze(['t3', 'codex', 'opencode', 'zcode', 'grokbot', 'antigravity', 'claude']);
export function readerCompatibility(bundle, config, policy = {}) {
    const inspector = bundle.target === 'claude' && config.claudeInspector === true;
    if (config.launcherTarget !== bundle.target || !inspector) return null;
    const blocked = [...(config.blockedAppVersions || []), ...(policy?.blockedAppVersions || [])].includes(bundle.version);
    return { compatible: !blocked, tested: false, status: blocked ? 'incompatible' : 'unverified',
        message: blocked ? 'This app version is blocked by the signed compatibility policy.'
            : 'Connects inside Claude automatically after one-time Developer Mode and macOS Accessibility setup.' };
}
const idOf = bundle => bundle.target || 'codex';
function hostPlist(bundle) {
    return JSON.parse(execFileSync('/usr/bin/plutil', ['-convert', 'json', '-o', '-', path.join(bundle.app, 'Contents/Info.plist')], { encoding: 'utf8' }));
}

export function launcherName(bundle) {
    const plist = hostPlist(bundle);
    const name = plist.CFBundleDisplayName || plist.CFBundleName || targetDefinition(idOf(bundle)).name;
    if (typeof name !== 'string' || !name.trim() || /[\x00-\x1f/:]/.test(name) || name === '.' || name === '..')
        throw Error('Invalid host application name.');
    return name + ' (with Rasta)';
}

export function launcherIcon(bundle) {
    const icon = hostPlist(bundle).CFBundleIconFile;
    if (typeof icon !== 'string' || !icon || path.basename(icon) !== icon || /[\\/\x00]/.test(icon))
        throw Error('The host application has no valid original icon.');
    const resources = fs.realpathSync(path.join(bundle.app, 'Contents/Resources'));
    const file = fs.realpathSync(path.join(resources, icon.endsWith('.icns') ? icon : icon + '.icns'));
    if (path.dirname(file) !== resources || !fs.statSync(file).isFile()) throw Error('Invalid host application icon.');
    return file;
}
export function launcherDockIcon(bundle) {
    if (idOf(bundle) !== 'codex') return null;
    const name = hostPlist(bundle).CodexAppIconBaseName;
    if (!name) return null;
    if (typeof name !== 'string' || path.basename(name) !== name || /[\\/\x00]/.test(name))
        throw Error('Invalid host Dock icon name.');
    const resources = fs.realpathSync(path.join(bundle.app, 'Contents/Resources'));
    const file = path.join(resources, name + '.png');
    if (!fs.existsSync(file)) return null;
    if (fs.lstatSync(file).isSymbolicLink() || !fs.statSync(file).isFile()) throw Error('Invalid host Dock icon.');
    return file;
}
const identifier = bundle => 'dev.rasta.' + idOf(bundle) + '.launcher';

export function resolveLauncherHost(id, app) {
    if (!launcherTargets.includes(id) || !path.isAbsolute(app)) throw Error('Unknown launcher connection.');
    if (id === 'antigravity') return resolveGoogleApp(id, app);
    if (id === 't3') return resolveT3App(app);
    if (id === 'codex') return resolveCodexApp(app);
    return resolveDesktopApp(id, app);
}
const run = (file, args) => execFileSync(file, args, { stdio: 'pipe' });
const launcherPath = bundle => path.join(idOf(bundle) === 'claude' ? path.join(support(bundle), 'helpers') : path.dirname(bundle.app), launcherName(bundle) + '.app');
const receiptPath = launcher => path.join(launcher, 'Contents/Resources/connection.json');
const support = bundle => path.join(process.env.ARTL_CODEX_STATE_HOME || os.homedir(), 'Library/Application Support', targetDefinition(idOf(bundle)).support);
const runtimes = bundle => path.join(support(bundle), 'ui-runtimes');
const verifyLauncher = (launcher, bundle) => run('/usr/bin/codesign', ['--verify', '--strict', '--test-requirement', `=identifier "${identifier(bundle)}"`, launcher]);

const externalReceiptPath = bundle => path.join(support(bundle), 'launcher-connection.json');
function externalReceipt(bundle, launcher) {
    const file = externalReceiptPath(bundle), stat = fs.lstatSync(file);
    if (!stat.isFile() || stat.isSymbolicLink() || stat.uid !== process.getuid() || (stat.mode & 0o077) || stat.size > 16384
        || fs.realpathSync(path.dirname(file)) !== fs.realpathSync(support(bundle)))
        throw Error('Invalid Claude connection receipt permissions.');
    const receipt = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (![2, 3].includes(receipt.schema) || (receipt.schema === 3 && receipt.connectionMode !== 'manager') || receipt.target !== 'claude' || receipt.app !== bundle.app || receipt.launcher !== launcher
        || !ownsRuntime(bundle, receipt.runtime) || !/^\d+\.\d+\.\d+$/.test(receipt.agentVersion))
        throw Error('The Claude connection receipt belongs to another installation.');
    return receipt;
}
function saveExternalReceipt(bundle, receipt) {
    const file = externalReceiptPath(bundle);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const temporary = file + '.' + randomUUID() + '.tmp';
    try {
        fs.writeFileSync(temporary, JSON.stringify(receipt), { mode: 0o600, flag: 'wx' });
        fs.renameSync(temporary, file);
    } finally { fs.rmSync(temporary, { force: true }); }
}
function launcherDigest(directory) {
    const hash = createHash('sha256');
    function visit(folder) {
        for (const name of fs.readdirSync(folder).sort()) {
            const file = path.join(folder, name), stat = fs.lstatSync(file);
            if (stat.isSymbolicLink()) throw Error('A connection launcher must not contain redirected files.');
            hash.update(path.relative(directory, file));
            if (stat.isDirectory()) visit(file);
            else if (stat.isFile()) { hash.update(String(stat.mode & 0o777)); hash.update(fs.readFileSync(file)); }
            else throw Error('Invalid connection launcher file.');
        }
    }
    visit(directory);
    return hash.digest('hex');
}

function ownsRuntime(bundle, runtime) {
    if (typeof runtime !== 'string' || !path.isAbsolute(runtime) || path.normalize(runtime) !== runtime) return false;
    const expected = runtimes(bundle);
    const parent = path.dirname(runtime);
    if (parent !== expected && !(fs.existsSync(parent) && fs.existsSync(expected) && fs.realpathSync(parent) === fs.realpathSync(expected)))
        return false;
    // A missing runtime can be repaired or removed. Never execute a redirected runtime.
    return !fs.existsSync(runtime) || path.dirname(fs.realpathSync(runtime)) === fs.realpathSync(parent);
}

function verifyManager(app) {
    if (!path.isAbsolute(app) || path.basename(app) !== 'Rasta.app' || !fs.lstatSync(app).isDirectory()) throw Error('Invalid Rasta app.');
    run('/usr/bin/codesign', ['--verify', '--strict', '-R', '=identifier "dev.rasta.manager"', app]);
}

export function t3LauncherReceipt(bundle) {
    if (idOf(bundle) === 'claude' && fs.existsSync(externalReceiptPath(bundle))) {
        const file = externalReceiptPath(bundle), stat = fs.lstatSync(file);
        if (!stat.isFile() || stat.isSymbolicLink() || stat.uid !== process.getuid() || (stat.mode & 0o077) || stat.size > 16384)
            throw Error('Invalid Claude connection receipt permissions.');
        const value = JSON.parse(fs.readFileSync(file));
        if (value.schema === 3) {
            const receipt = externalReceipt(bundle, value.launcher);
            verifyManager(receipt.launcher);
            return receipt;
        }
    }
    if (!launcherTargets.includes(idOf(bundle))) return null;
    const candidates = [...new Set([launcherPath(bundle), ...(idOf(bundle) === 'claude' ? [path.join(path.dirname(bundle.app), launcherName(bundle) + '.app')] : []), path.join(path.dirname(bundle.app), targetDefinition(idOf(bundle)).name + ' with Rasta.app')])];
    const existing = candidates.filter(file => fs.existsSync(file));
    if (existing.length > 1) throw Error('Multiple connection launchers exist. Remove the duplicate before preparing again.');
    const launcher = existing[0];
    if (!launcher) return null;
    if (!fs.lstatSync(launcher).isDirectory()) throw Error('The launcher path is occupied.');
    verifyLauncher(launcher, bundle);
    let receipt = JSON.parse(fs.readFileSync(receiptPath(launcher), 'utf8'));
    if (idOf(bundle) === 'claude' && receipt.schema === 2 && receipt.externalReceipt === true) receipt = externalReceipt(bundle, launcher);
    if (receipt.target !== idOf(bundle) || receipt.app !== bundle.app || !ownsRuntime(bundle, receipt.runtime) || !/^\d+\.\d+\.\d+$/.test(receipt.agentVersion))
        throw Error('The existing launcher belongs to another installation.');
    return { ...receipt, launcher };
}

function fingerprint(bundle) {
    asar.uncache(bundle.archive);
    return createHash('sha256').update(asar.getRawHeader(bundle.archive).headerString).digest('hex');
}

// A managed patch may be replaced only by its own matching, publisher-signed backup.
function officialSource(bundle) {
    const state = readNativeState(bundle, { support: support(bundle), state: path.join(support(bundle), 'codex-native.json') });
    if (state?.headerHash === fingerprint(bundle)) {
        verifyInstalledNative(bundle);
        const official = resolveLauncherHost(idOf(bundle), state.backup);
        if (!official || official.version !== bundle.version) throw Error('The verified publisher backup must match the installed version.');
        verifyOfficialBundle(official);
        return { official, restore: true };
    }
    verifyOfficialBundle(bundle);
    return { official: bundle, restore: false };
}

export function stageT3Launcher(bundle, config) {
    if (!launcherTargets.includes(idOf(bundle)) || !ownsRuntime(bundle, config.runtime) || !fs.existsSync(config.runtime))
        throw Error('The launcher runtime must belong to this connection.');
    const { restore, official } = officialSource(bundle);
    if (idOf(bundle) === 'claude' && process.env.ARTL_MANAGER_APP) {
        if (restore) throw Error('Restore the original signed Claude app before connecting it through Rasta.');
        const launcher = process.env.ARTL_MANAGER_APP;
        verifyManager(launcher);
        const previous = t3LauncherReceipt(bundle);
        fs.mkdirSync(support(bundle), { recursive: true });
        const staging = fs.mkdtempSync(path.join(support(bundle), '.rasta-manager-'));
        return { staging, launcher, bundle, restore, liveAttach: !restore, managerConnection: true,
            previousLauncher: previous?.connectionMode === 'manager' ? null : previous?.launcher,
            externalReceipt: { schema: 3, connectionMode: 'manager', target: 'claude', app: bundle.app, launcher,
                runtime: config.runtime, agentVersion: config.agentVersion },
            officialHash: fingerprint(official), installedHash: fingerprint(bundle) };
    }
    const launcher = launcherPath(bundle);
    t3LauncherReceipt(bundle);
    fs.mkdirSync(path.dirname(launcher), { recursive: true });
    const staging = fs.mkdtempSync(path.join(path.dirname(launcher), '.rasta-' + idOf(bundle) + '-launcher-'));
    try {
        const name = launcherName(bundle);
        const stagedApp = path.join(staging, name + '.app');
        const contents = path.join(stagedApp, 'Contents');
        fs.mkdirSync(path.join(contents, 'MacOS'), { recursive: true });
        fs.mkdirSync(path.join(contents, 'Resources'));
        fs.copyFileSync(path.join(config.runtime, 'rasta-ui'), path.join(contents, 'MacOS', name));
        fs.copyFileSync(launcherIcon(official), path.join(contents, 'Resources', 'Host.icns'));
        const dockIcon = launcherDockIcon(official);
        if (dockIcon) fs.copyFileSync(dockIcon, path.join(contents, 'Resources', 'HostDock.png'));
        const connection = { target: idOf(bundle), app: bundle.app, runtime: config.runtime, agentVersion: config.agentVersion };
        const external = idOf(bundle) === 'claude' ? { ...connection, schema: 2, launcher } : null;
        fs.writeFileSync(receiptPath(stagedApp), JSON.stringify(external
            ? { schema: 2, target: 'claude', externalReceipt: true } : connection));
        const plist = path.join(contents, 'Info.plist');
        // A shared host bundle ID did not merge Dock tiles in native testing.
        // Keep launch routing independent from the publisher's application.
        fs.writeFileSync(plist, JSON.stringify({ CFBundleIdentifier: identifier(bundle), CFBundleExecutable: name,
            CFBundleName: name, CFBundleDisplayName: name, CFBundlePackageType: 'APPL',
            CFBundleShortVersionString: config.agentVersion, CFBundleVersion: config.agentVersion, CFBundleIconFile: 'Host.icns',
            LSMinimumSystemVersion: '13.5', LSUIElement: true }));
        run('/usr/bin/plutil', ['-convert', 'xml1', plist]);
        run('/usr/bin/codesign', ['--force', '--sign', '-', '--identifier', identifier(bundle), '--options', 'runtime', stagedApp]);
        verifyLauncher(stagedApp, bundle);
        return { staging, stagedApp, launcher, bundle, restore, externalReceipt: external, liveAttach: idOf(bundle) === 'claude' && !restore,
            officialHash: fingerprint(official), installedHash: fingerprint(bundle) };
    } catch (error) {
        fs.rmSync(staging, { recursive: true, force: true });
        throw error;
    }
}

export function commitT3Launcher(stage) {
    const { bundle, launcher, stagedApp, staging } = stage;
    const current = resolveLauncherHost(idOf(bundle), bundle.app);
    if (!current || current.version !== bundle.version || fingerprint(current) !== stage.installedHash)
        throw Error('The host changed after preparation. Prepare the launcher again.');
    const { restore, official } = officialSource(current);
    if (restore !== stage.restore || fingerprint(official) !== stage.officialHash) throw Error('The publisher-signed source changed after preparation.');
    if (stage.managerConnection) {
        verifyManager(launcher);
        const receipt = t3LauncherReceipt(current);
        const previous = stage.previousLauncher;
        if ((receipt?.connectionMode === 'manager' ? null : receipt?.launcher || null) !== (previous || null))
            throw Error('The Claude connection changed after preparation.');
        const backup = previous ? path.join(staging, path.basename(previous)) : null;
        if (previous) fs.renameSync(previous, backup);
        try { saveExternalReceipt(bundle, stage.externalReceipt); }
        catch (error) { if (previous) fs.renameSync(backup, previous); throw error; }
        if (backup) fs.rmSync(backup, { recursive: true });
        return;
    }
    verifyLauncher(stagedApp, bundle);
    const receipt = t3LauncherReceipt(current);
    if (launcherPath(current) !== launcher) throw Error('The host name changed after preparation. Prepare the launcher again.');
    const external = stage.externalReceipt;
    const file = external ? externalReceiptPath(bundle) : null;
    const oldExternal = file && fs.existsSync(file) ? externalReceipt(bundle, receipt?.launcher || launcher) : null;
    const reusable = external && receipt?.launcher === launcher && launcherDigest(launcher) === launcherDigest(stagedApp);
    const previous = receipt && !reusable ? path.join(staging, 'rollback', path.basename(receipt.launcher)) : null;
    if (previous) { fs.mkdirSync(path.dirname(previous), { recursive: true }); fs.renameSync(receipt.launcher, previous); }
    let placed = false, saved = false;
    try {
        if (!reusable) { fs.renameSync(stagedApp, launcher); placed = true; }
        if (external) { saveExternalReceipt(bundle, external); saved = true; }
        if (restore) restoreNative(current);
        stage.reusedLauncher = Boolean(reusable);
    } catch (error) {
        if (saved) {
            if (oldExternal) saveExternalReceipt(bundle, oldExternal);
            else fs.rmSync(file, { force: true });
        }
        if (placed) fs.renameSync(launcher, stagedApp);
        if (previous) fs.renameSync(previous, receipt.launcher);
        throw error;
    }
    if (previous) fs.rmSync(path.dirname(previous), { recursive: true, force: true });
}

export function removeT3Launcher(bundle) {
    const receipt = t3LauncherReceipt(bundle);
    if (idOf(bundle) === 'claude') removeAutomaticConnection(bundle.app);
    if (!receipt) return false;
    if (idOf(bundle) === 'claude' && fs.existsSync(externalReceiptPath(bundle))) {
        externalReceipt(bundle, receipt.launcher);
        fs.rmSync(externalReceiptPath(bundle));
    }
    if (receipt.connectionMode !== 'manager') fs.rmSync(receipt.launcher, { recursive: true });
    return true;
}
