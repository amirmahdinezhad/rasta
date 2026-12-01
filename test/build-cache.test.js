import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { cachedBuild, pruneCache } from '../tools/build-cache.mjs';
import { cleanupLocalWork, replaceLocalCandidate } from '../tools/build-workspace.mjs';

test('shared products reuse exact inputs; source, architecture and tampering invalidate them', t => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-cache-test-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    fs.writeFileSync(path.join(root, 'source'), 'first');
    let builds = 0;
    const build = architecture => cachedBuild({ root, kind: 'fixture', inputs: ['source'], parameters: { architecture },
        build(folder) { builds++; fs.writeFileSync(path.join(folder, 'product'), fs.readFileSync(path.join(root, 'source'))); } });
    const first = build('arm64');
    assert.equal(first.hit, false);
    assert.equal(build('arm64').hit, true);
    assert.equal(builds, 1);
    fs.writeFileSync(path.join(first.directory, 'product'), 'tampered');
    assert.equal(build('arm64').hit, false);
    assert.equal(fs.readFileSync(path.join(first.directory, 'product'), 'utf8'), 'first');
    assert.equal(build('x86_64').hit, false);
    fs.writeFileSync(path.join(root, 'source'), 'second');
    assert.equal(build('arm64').hit, false);
    assert.equal(builds, 4);
    pruneCache(path.join(root, '.cache/build'), { maxEntries: 1 });
    assert.equal(fs.readdirSync(path.join(root, '.cache/build')).length, 1);
});

test('failed or changing-input builds cannot publish a reusable cache entry', t => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-cache-fail-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    fs.writeFileSync(path.join(root, 'source'), 'before');
    const options = { root, kind: 'fixture', inputs: ['source'] };
    assert.throws(() => cachedBuild({ ...options, build(folder) {
        fs.writeFileSync(path.join(folder, 'partial'), 'partial'); throw Error('compile failed');
    } }), /compile failed/);
    assert.throws(() => cachedBuild({ ...options, build(folder) {
        fs.writeFileSync(path.join(folder, 'partial'), 'partial'); fs.writeFileSync(path.join(root, 'source'), 'after');
    } }), /inputs changed/);
    assert.deepEqual(fs.readdirSync(path.join(root, '.cache/build')), []);
});

test('two packaging runs clean extracted apps and test state while preserving deliverables and source', t => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-workspace-test-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    for (let i = 0; i < 2; i++) {
        for (const name of ['Rasta.app', 'Rasta Setup.app', 'verified', 'test-home']) {
            fs.mkdirSync(path.join(root, name)); fs.writeFileSync(path.join(root, name, 'temporary'), 'fixture');
        }
        fs.writeFileSync(path.join(root, 'current.zip'), 'signed delivery');
        fs.writeFileSync(path.join(root, 'claude-full.zip'), 'duplicate full runtime');
        fs.writeFileSync(path.join(root, 'claude-library.zip'), 'duplicate compact runtime');
        fs.writeFileSync(path.join(root, 'source.js'), 'source');
        cleanupLocalWork(root, ['Rasta.app', 'Rasta Setup.app'], ['claude-full.zip', 'claude-library.zip']);
        assert.deepEqual(fs.readdirSync(root).sort(), ['current.zip', 'source.js']);
    }
    assert.throws(() => cleanupLocalWork(root, ['../source.js']), /Invalid/);
    assert.throws(() => cleanupLocalWork(root, [], ['current.zip']), /Invalid/);
    assert.equal(fs.readFileSync(path.join(root, 'source.js'), 'utf8'), 'source');
});


test('verified local pair replaces in place twice and restores previous files on a failed rename', t => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-delivery-replace-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const staged = path.join(root, 'staged'), output = path.join(root, 'output');
    fs.mkdirSync(staged); fs.mkdirSync(output);
    const names = ['Rasta-Local-Test-1.0.0-darwin-arm64.dmg', 'Rasta-Local-Test-1.0.0-darwin-arm64.zip', 'local-build-verification.json'];
    for (const value of ['first', 'second']) {
        for (const name of names) fs.writeFileSync(path.join(staged, name), value);
        replaceLocalCandidate(staged, output, names);
        assert.deepEqual(fs.readdirSync(output).sort(), [...names].sort());
        for (const name of names) assert.equal(fs.readFileSync(path.join(output, name), 'utf8'), value);
    }
    for (const name of names) fs.writeFileSync(path.join(staged, name), 'rejected');
    assert.throws(() => replaceLocalCandidate(staged, output, names, { rename(from, to) {
        if (from === path.join(staged, names[1])) throw Error('Simulated placement failure');
        fs.renameSync(from, to);
    } }), /Simulated/);
    assert.deepEqual(fs.readdirSync(output).sort(), [...names].sort());
    for (const name of names) assert.equal(fs.readFileSync(path.join(output, name), 'utf8'), 'second');
    assert.throws(() => replaceLocalCandidate(staged, output, ['../other.zip']), /Invalid/);
});
