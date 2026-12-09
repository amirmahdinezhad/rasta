import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import * as asar from '@electron/asar';
import { nativeFixture } from './helpers/native-fixture.js';
import { codexRendererArchive } from '../bin/lib/codex.js';
import { hostCompatibility } from '../bin/lib/host-compatibility.js';

test('Codex launcher accepts both renderer layouts and preserves all integrity checks', async t => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-codex-renderer-'));
    try {
        const old = await nativeFixture(path.join(root, 'old'));
        const bundle = await nativeFixture(path.join(root, 'split'), '26.1201.41126', true, 'codex', { splitRenderer: true });
        const renderer = path.join(path.dirname(bundle.archive), 'webview.asar');
        const rendererBytes = fs.readFileSync(renderer), appBytes = fs.readFileSync(bundle.archive);
        const plistFile = path.join(bundle.app, 'Contents/Info.plist'), plistBytes = fs.readFileSync(plistFile);
        const inspect = () => hostCompatibility(bundle, { launcherTarget: 'codex' });
        await t.test('reads the new chat entries without changing either archive', () => {
            assert.equal(codexRendererArchive(old), old.archive);
            assert.equal(hostCompatibility(old, { launcherTarget: 'codex' }).compatible, true);
            assert.equal(codexRendererArchive(bundle), renderer);
            assert.throws(() => asar.extractFile(bundle.archive, 'webview/index.html'));
            assert.equal(inspect().compatible, true);
            assert.equal(inspect().tested, false);
            assert.deepEqual(fs.readFileSync(renderer), rendererBytes);
            assert.deepEqual(fs.readFileSync(bundle.archive), appBytes);
            assert.equal(hostCompatibility(bundle, { launcherTarget: null }).compatible, false, 'legacy native HTML patching stays blocked');
            assert.equal(hostCompatibility(bundle, { launcherTarget: 'codex', blockedVersions: [bundle.version] }).compatible, false);
        });
        await t.test('rejects a replaced renderer header before offering support', async () => {
            const source = path.join(root, 'split/renderer-source/webview/index.html');
            fs.appendFileSync(source, '<p>Changed archive</p>');
            await asar.createPackage(path.join(root, 'split/renderer-source'), renderer);
            try { assert.equal(inspect().code, 'app-verification-failed'); assert.match(inspect().message, /integrity/); }
            finally { fs.writeFileSync(renderer, rendererBytes); }
        });
        await t.test('rejects a missing or redirected renderer instead of falling back', () => {
            fs.renameSync(renderer, renderer + '.held');
            try {
                assert.equal(inspect().code, 'app-verification-failed');
                fs.symlinkSync(renderer + '.held', renderer);
                assert.equal(inspect().code, 'app-verification-failed');
                assert.throws(() => codexRendererArchive(bundle), /Invalid/);
            } finally { fs.rmSync(renderer, { force: true }); fs.renameSync(renderer + '.held', renderer); }
        });
        await t.test('requires the renderer seal as well as native dictionary enforcement', () => {
            const plist = JSON.parse(execFileSync('/usr/bin/plutil', ['-convert', 'json', '-o', '-', plistFile]));
            const write = () => fs.writeFileSync(plistFile, JSON.stringify(plist));
            try {
                const seal = plist.ElectronAsarIntegrity['Resources/webview.asar'];
                delete plist.ElectronAsarIntegrity['Resources/webview.asar']; write();
                assert.equal(inspect().code, 'app-verification-failed');
                plist.ElectronAsarIntegrity['Resources/webview.asar'] = seal;
                plist.ElectronAsarIntegrity['Resources/app.asar'].hash = '0'.repeat(64); write();
                assert.equal(inspect().code, 'app-verification-failed');
            } finally { fs.writeFileSync(plistFile, plistBytes); }
        });
        await t.test('rejects disabled Codex native integrity with a valid split renderer', () => {
            const framework = path.join(bundle.app, 'Contents/Frameworks/Codex Framework.framework/Versions/Current/Codex Framework');
            const original = fs.readFileSync(framework), changed = Buffer.from(original);
            const offset = changed.indexOf(Buffer.from('AGbevlPCksUGKNL8TSn7wGmJEuJsXb2A'));
            assert.ok(offset > 0);
            changed[offset + 32] = 0; changed[offset + 33] = 0; fs.writeFileSync(framework, changed);
            try { assert.equal(inspect().code, 'app-verification-failed'); }
            finally { fs.writeFileSync(framework, original); }
        });
        assert.equal(inspect().compatible, true);
    } finally { fs.rmSync(root, { recursive: true, force: true }); }
});
