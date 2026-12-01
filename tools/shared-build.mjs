import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { cachedBuild, filesIn } from './build-cache.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const directory = path.join(process.env.RASTA_LOCAL_SOURCE || root, '.cache/build');
const moduleInputs = ['tools/build-cache.mjs', 'tools/shared-build.mjs'];
let compiler;
function toolchain() {
    return compiler ||= ['--show-sdk-version', '--show-sdk-path'].map(flag =>
        execFileSync('/usr/bin/xcrun', ['--sdk', 'macosx', flag], { encoding: 'utf8' }).trim()).concat(
            execFileSync('/usr/bin/xcrun', ['swiftc', '--version'], { encoding: 'utf8' }).trim());
}
export function buildNative(source, output, architecture, { optimize = architecture === 'x86_64' ? '-Osize' : '-O' } = {}) {
    const args = ['-sdk', toolchain()[1], '-swift-version', '5', '-target', `${architecture}-apple-macosx13.5`, optimize];
    const sources = [source, ...(['RastaPackageTool.swift', 'RastaManager.swift'].includes(source) ? ['ClaudeAutoConnect.swift'] : [])];
    const artifact = cachedBuild({ root, directory, kind: 'swift', inputs: [...moduleInputs, ...sources.map(file => `native/${file}`)],
        parameters: { args, toolchain: toolchain() }, build(folder) {
            const paths = sources.map(file => path.join(root, 'native', file));
            if (paths.length > 1) {
                const main = path.join(folder, 'main.swift');
                fs.copyFileSync(paths[0], main);
                paths[0] = main;
            }
            execFileSync('/usr/bin/xcrun', ['swiftc', ...args, ...paths, '-o', path.join(folder, 'binary')], { stdio: 'inherit' });
            fs.rmSync(path.join(folder, 'main.swift'), { force: true });
        } });
    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.copyFileSync(path.join(artifact.directory, 'binary'), output);
    fs.chmodSync(output, 0o755);
    return artifact;
}
export function buildUI(mode) {
    if (!['panel', 'native'].includes(mode)) throw Error('Unknown UI build mode.');
    const destination = path.join(root, mode === 'panel' ? 'bin/panel' : 'dist/manager-ui');
    const inputs = [...moduleInputs, 'package.json', 'package-lock.json',
        ...filesIn(path.join(root, 'bin/assets')).filter(file => !file.endsWith('/rasta-ui')).map(file => path.relative(root, file)), 'ui/manager/node_modules/.package-lock.json',
        ...['ui/manager/src', 'bin/lib', 'bin/payloads', 'bin/manager/icons', 'tools/manager-preview'].flatMap(folder => filesIn(path.join(root, folder)).map(file => path.relative(root, file))),
        ...fs.readdirSync(path.join(root, 'ui/manager')).filter(name => /\.(json|ts|html)$/.test(name) || name.startsWith('.env')).map(name => `ui/manager/${name}`)];
    const artifact = cachedBuild({ root, directory, kind: `ui-${mode}`, inputs, parameters: { mode, node: process.version, env: Object.fromEntries(Object.entries(process.env).filter(([key]) => key.startsWith('VITE_') || ['NODE_ENV', 'BROWSERSLIST_ENV'].includes(key)).sort()) }, build(folder) {
        execFileSync('/usr/bin/env', ['npm', '--prefix', path.join(root, 'ui/manager'), 'run', 'build', '--', '--mode', mode], { cwd: root, stdio: 'inherit' });
        fs.cpSync(destination, folder, { recursive: true });
    } });
    fs.rmSync(destination, { recursive: true, force: true });
    fs.cpSync(artifact.directory, destination, { recursive: true });
    return artifact;
}
export function buildIcon(helper, output) {
    const artifact = cachedBuild({ root, directory, kind: 'icon', inputs: [...moduleInputs, 'native/RastaPackageTool.swift'],
        parameters: { toolchain: toolchain() }, build(folder) {
            const set = path.join(folder, 'Rasta.iconset'); fs.mkdirSync(set);
            for (const size of [16, 32, 128, 256, 512]) for (const scale of [1, 2])
                execFileSync(helper, ['--write-icon', path.join(set, `icon_${size}x${size}${scale === 2 ? '@2x' : ''}.png`), String(size * scale)]);
            execFileSync('/usr/bin/iconutil', ['-c', 'icns', '-o', path.join(folder, 'Rasta.icns'), set]);
            fs.rmSync(set, { recursive: true });
        } });
    fs.copyFileSync(path.join(artifact.directory, 'Rasta.icns'), output);
}
