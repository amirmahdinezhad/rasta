import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { verifyReleaseEnvelope } from '../bin/lib/update-feed.js';
import { restoreConnectionEngine } from '../bin/lib/connection-engine.js';
import { targetDefinition } from '../bin/lib/targets.js';
import { resolveConnectionApp } from '../bin/lib/resolve-app.js';

const [zip, output] = process.argv.slice(2);
if (!path.isAbsolute(zip || '') || !path.isAbsolute(output || '')) throw Error('Provide absolute manager ZIP and report paths.');
const stage = fs.mkdtempSync(path.join(os.tmpdir(), 'rasta-feed-check-'));
const run = (file, args, options = {}) => execFileSync(file, args, { encoding: 'utf8', ...options });
try {
    run('/usr/bin/ditto', ['-x', '-k', zip, stage]);
    const manager = path.join(stage, 'Rasta.app/Contents/Resources/runtime');
    run('/usr/bin/codesign', ['--verify', '--deep', '--strict', path.join(stage, 'Rasta.app')]);
    const config = JSON.parse(fs.readFileSync(path.join(manager, 'bin/manager-config.json')));
    const feeds = config.localTestFeeds || config.bundledFeeds;
    assert.equal(Object.keys(feeds || {}).length, 7, 'The manager must contain all seven signed Library feeds.');
    const reports = [];
    for (const [id, envelope] of Object.entries(feeds)) {
        const manifest = verifyReleaseEnvelope(envelope, config.publicKey, 'darwin-arm64', id);
        const host = resolveConnectionApp(id, { discoverOnly: true });
        if (!host) { reports.push({ target: id, feedVersion: manifest.agentVersion, result: 'Host not installed; native first-check remains pending' }); continue; }
        const folder = path.join(stage, id);
        const compact = path.join(manager, '../library-packages', id + '.zip');
        run('/usr/bin/ditto', ['-x', '-k', compact, folder]);
        const app = path.join(folder, targetDefinition(id).setup);
        const runtime = path.join(app, 'Contents/Resources/runtime');
        restoreConnectionEngine(runtime, manager);
        run('/usr/bin/codesign', ['--verify', '--deep', '--strict', app]);
        const vendor = path.join(folder, 'vendor'); fs.mkdirSync(vendor);
        const hostCopy = path.join(vendor, path.basename(host.app));
        // Isolated state must not adopt a real user's adjacent launcher receipt.
        run('/bin/cp', ['-cR', host.app, hostCopy]);
        const home = path.join(folder, 'home');
        const script = `
import fs from 'node:fs';import assert from 'node:assert/strict';import {generateKeyPairSync,sign} from 'node:crypto';import {execFileSync} from 'node:child_process';
const runtime=${JSON.stringify(runtime)},app=${JSON.stringify(hostCopy)},target=${JSON.stringify(id)};
const {checkGUIUpdates,releaseConfiguration}=await import(${JSON.stringify(pathToFileURL(path.join(runtime,'bin/lib/gui-updates.js')).href)});
const {guiPaths,saveJSON}=await import(${JSON.stringify(pathToFileURL(path.join(runtime,'bin/lib/gui-runtime.js')).href)});
const cfg={app,runtime,agentVersion:${JSON.stringify(config.version)},flow:'download-launch',setupInstall:false};const paths=guiPaths();saveJSON(paths.config,cfg);
saveJSON(paths.cache,{available:true,release:{agentVersion:'99.0.0'},releaseBuildId:'obsolete-build'});
const status=JSON.parse(execFileSync(process.execPath,[runtime+'/bin/gui-service.js','--rpc','status','--app',app],{encoding:'utf8'}));assert.equal(status.ok,true);assert.equal(status.value.update,null);
const catalog=releaseConfiguration();assert.equal(catalog.libraryUpdatesOnly,true);
const actual=${JSON.stringify(envelope)};
let refreshCount=0;const refresh=feed=>checkGUIUpdates(cfg,{releaseConfig:catalog,arch:'arm64',fetcher:async()=>{refreshCount++;return Response.json(feed)}});
const first=await refresh(actual),again=await refresh(actual);assert.equal(first.releaseError,null);assert.equal(again.releaseError,null);assert.equal(refreshCount,2);
// An already patched host correctly suppresses an offer of the same version.
// Check the authenticated policy too, so both pristine and installed hosts verify the feed.
assert.deepEqual(JSON.parse(fs.readFileSync(paths.support+'/compatibility-policy.json')),actual);
const feedVersion=JSON.parse(Buffer.from(actual.payload,'base64')).agentVersion;assert.equal(feedVersion,${JSON.stringify(config.version)});
if(first.release)assert.equal(first.release.agentVersion,feedVersion);else{assert.equal(first.available,false);assert.equal(first.phase,'up-to-date')}
assert.equal(again.release?.agentVersion,first.release?.agentVersion);
const {privateKey,publicKey}=generateKeyPairSync('ed25519');const trial={...catalog,publicKey:publicKey.export({format:'der',type:'spki'}).subarray(-32).toString('base64')};
const nextParts=${JSON.stringify(config.version)}.split('.').map(Number);nextParts[2]++;const nextVersion=nextParts.join('.');
const asset={url:'https://github.com/amirmahdinezhad/rasta/releases/download/v'+nextVersion+'/trial.zip',size:10,sha256:'a'.repeat(64)};
const signed=(version,library)=>{const payload=Buffer.from(JSON.stringify({schema:1,target,agentVersion:version,supportedAppVersions:[],downloads:{'darwin-arm64':asset},...(library?{libraryDownloads:{'darwin-arm64':{...asset,size:4,url:asset.url.replace('trial.zip','library.zip'),engine:'b'.repeat(64)}}}:{blockedAppVersions:[status.value.appVersion]})}));return{payload:payload.toString('base64'),signature:sign(null,payload,privateKey).toString('base64')}};
const old=signed('99.0.0',false);const check=feed=>checkGUIUpdates(cfg,{releaseConfig:trial,arch:'arm64',fetcher:async()=>Response.json(feed)});
const obsolete=await check(old);assert.equal(obsolete.release,null);const newer=await check(signed(nextVersion,true));assert.equal(newer.release?.agentVersion,nextVersion);if(newer.compatibility.compatible)assert.equal(newer.available,true);
console.log(JSON.stringify({target,hostVersion:status.value.appVersion,feedVersion,firstCheck:true,refresh:true,sameVersionOffered:Boolean(first.release),staleCacheIgnored:true,obsoleteSetupIgnored:true,newerCompatibleOffered:newer.compatibility.compatible?newer.available:null,mode:catalog.claudeInspector?'claude-inspector':catalog.launcherTarget||'native',manualAcceptance:'pending'}));`;
        reports.push(JSON.parse(run(path.join(runtime, 'node'), ['--input-type=module', '-e', script], {
            env: { ...process.env, ARTL_TARGET: id, ARTL_CODEX_STATE_HOME: home }, timeout: 45000,
        })));
        fs.rmSync(folder, { recursive: true, force: true });
        console.log(id + ' first check, Refresh and signed cache policy passed.');
    }
    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.writeFileSync(output, JSON.stringify({ source: 'Exact signed bundled envelopes with injected network responses; no installation rehearsal', reports }, null, 2) + '\n');
} finally { fs.rmSync(stage, { recursive: true, force: true }); }
