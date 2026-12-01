// Opt-in adapter for the official T3 desktop theme on machines using the native theme trial.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { deflateSync } from 'node:zlib';
import { pathToFileURL } from 'node:url';

const begin = '/* Rasta Reading begins */';
const end = '/* Rasta Reading ends */';
const oldFontTheme = 'd9b9f0fc39107140107ec88f1ce35a5be3546ba3e0e49200510a119bfe72a49b';
const cssLimit = 100000;
const markdown = ':is([data-message-role="assistant"], [data-user-message-bubble]) .chat-markdown';
const editor = '.composer-tiptap[contenteditable="true"], .composer-tiptap [contenteditable="true"]';
const prose = `${markdown} :is(p, h1, h2, h3, h4, h5, h6, li, blockquote, th, td), :is(${editor}) > p`;
const hash = value => createHash('sha256').update(value).digest('hex');

// WOFF stores the original OpenType tables losslessly and fits more imported faces within T3's CSS limit.
function webFont(sfnt) {
    const count = sfnt.readUInt16BE(4);
    const header = Buffer.alloc(44 + count * 20);
    header.write('wOFF');
    sfnt.copy(header, 4, 0, 4);
    header.writeUInt16BE(count, 12);
    header.writeUInt16BE(1, 20);
    const blocks = [header];
    let offset = header.length, originalSize = 12 + count * 16;
    for (let i = 0; i < count; i++) {
        const source = 12 + i * 16, dest = 44 + i * 20;
        const start = sfnt.readUInt32BE(source + 8), size = sfnt.readUInt32BE(source + 12);
        if (start + size > sfnt.length || size > 2 * 1024 * 1024) throw Error('Invalid OpenType table.');
        const table = sfnt.subarray(start, start + size);
        const packed = deflateSync(table);
        const bytes = packed.length < table.length ? packed : table;
        sfnt.copy(header, dest, source, source + 4);
        header.writeUInt32BE(offset, dest + 4);
        header.writeUInt32BE(bytes.length, dest + 8);
        header.writeUInt32BE(size, dest + 12);
        sfnt.copy(header, dest + 16, source + 4, source + 8);
        const padding = (4 - bytes.length % 4) % 4;
        blocks.push(bytes, Buffer.alloc(padding));
        offset += bytes.length + padding;
        originalSize += Math.ceil(size / 4) * 4;
    }
    header.writeUInt32BE(offset, 8);
    header.writeUInt32BE(originalSize, 16);
    return Buffer.concat(blocks);
}

function postScriptName(sfnt) {
    const count = sfnt.readUInt16BE(4);
    for (let i = 0; i < count; i++) {
        const entry = 12 + 16 * i;
        if (sfnt.toString('ascii', entry, entry + 4) !== 'name') continue;
        const at = sfnt.readUInt32BE(entry + 8), strings = at + sfnt.readUInt16BE(at + 4);
        for (let j = 0; j < sfnt.readUInt16BE(at + 2); j++) {
            const record = at + 6 + 12 * j, platform = sfnt.readUInt16BE(record);
            if (sfnt.readUInt16BE(record + 6) !== 6 || ![0, 1, 3].includes(platform)) continue;
            const start = strings + sfnt.readUInt16BE(record + 10);
            const bytes = sfnt.subarray(start, start + sfnt.readUInt16BE(record + 8));
            const name = new TextDecoder(platform === 1 ? 'macintosh' : 'utf-16be').decode(bytes);
            if (/^[A-Za-z0-9_.+-]{1,127}$/.test(name)) return name;
        }
    }
    return null;
}

function readingCSS(reading, source) {
    if (!reading.isRTL) return '';
    const direction = reading.forceRTL
        ? 'direction: rtl; unicode-bidi: isolate; text-align: right;'
        : 'unicode-bidi: plaintext; text-align: start;';
    return `@font-face { font-family: "Rasta T3 Reading"; src: ${source}; font-display: swap; }
${markdown}, ${editor}, ${prose} {
  font-family: "Rasta T3 Reading", var(--font-sans, sans-serif) !important;
  font-size: ${reading.fs}px !important;
  line-height: ${reading.lh} !important;
}
${prose} { ${direction} }
${markdown} :is(code, pre, .chat-markdown-codeblock), :is(${editor}) :is(code, pre) {
  direction: ltr; unicode-bidi: isolate;
}
${markdown} :is(pre, .chat-markdown-codeblock), :is(${editor}) pre { text-align: left; }`;
}

function managedParts(css) {
    const start = css.indexOf(begin), finish = css.indexOf(end);
    if (start >= 0 && finish > start && css.lastIndexOf(begin) === start && css.lastIndexOf(end) === finish)
        return [css.slice(0, start), css.slice(finish + end.length)];
    if (hash(css) === oldFontTheme) return ['', ''];
    throw Error('The Rasta RTL theme has unrecognized CSS. Its contents were preserved.');
}

export async function makeThemeSync({ runtime, support, themeFile }) {
    const load = name => import(pathToFileURL(path.join(runtime, 'bin/lib', name)));
    const [{ fontPreferences }, { readingDefaults, readingPreferences }, { saveJSON }] = await Promise.all([
        load('font-preferences.js'), load('reading-preferences.js'), load('gui-runtime.js'),
    ]);
    const assets = path.join(runtime, 'bin/assets');
    const readingFile = path.join(support, 'reading-preferences.json');
    const preferences = path.join(support, 'font-preferences.json');
    const directory = path.join(support, 'custom-fonts');
    let cachedId, cachedFace;
    return function sync() {
        // Removal of either side must not recreate the owner's files.
        if (!fs.existsSync(themeFile) || !fs.existsSync(support)) return;
        const original = fs.readFileSync(themeFile, 'utf8');
        const theme = JSON.parse(original);
        const [before, after] = managedParts(theme.css ?? '');
        const reading = readingPreferences(readingFile) || readingDefaults;
        let contents = '', oversized = false;
        if (reading.isRTL) {
            const { selected, active } = fontPreferences({ preferences, directory });
            if (selected !== cachedId) {
                const custom = active && Buffer.from(active.data, 'base64');
                const bytes = custom ? webFont(custom) : fs.readFileSync(path.join(assets, 'Vazir-Regular.woff2'));
                const type = custom ? 'woff' : 'woff2';
                cachedFace = {
                    data: `url("data:font/${type};base64,${bytes.toString('base64')}") format("${type}")`,
                    local: custom && postScriptName(custom),
                    license: custom ? '' : '\n/* ' + fs.readFileSync(path.join(assets, 'Vazir-OFL.txt'), 'utf8').trim() + ' */',
                };
                cachedId = selected;
            }
            contents = readingCSS(reading, cachedFace.data) + cachedFace.license;
            if ((before + after + begin + end + contents).length + 2 > cssLimit) {
                // A large imported face may already be installed on this Mac.
                oversized = true;
                if (!cachedFace.local) throw Error('This font exceeds the T3 theme limit and has no local PostScript name.');
                contents = readingCSS(reading, `local("${cachedFace.local}")`);
            }
        }
        const css = before + begin + '\n' + contents + '\n' + end + after;
        if (css.length > cssLimit) throw Error('This theme exceeds the T3 custom CSS limit.');
        if (css !== theme.css) {
            if (fs.readFileSync(themeFile, 'utf8') !== original) throw Error('Theme changed during synchronization.');
            saveJSON(themeFile, { ...theme, css });
        }
        return { oversized };
    };
}

export function watchReading(support, sync, report = console.error, onRemoval = () => {}) {
    let timer, closed = false;
    const run = () => {
        clearTimeout(timer);
        if (closed) return;
        if (!fs.existsSync(support)) { close(); onRemoval(); return; }
        try { sync(); } catch (error) { report(error.message); }
    };
    // Watch the directory because Rasta saves both preference files by atomic rename.
    const watcher = fs.watch(support, (_event, name) => {
        if (!name || !fs.existsSync(support) || ['reading-preferences.json', 'font-preferences.json', 'custom-fonts'].includes(name)) {
            clearTimeout(timer);
            timer = setTimeout(run, 45);
        }
    });
    const close = () => { closed = true; clearTimeout(timer); watcher.close(); };
    watcher.on('error', error => { report(error.message); close(); process.exitCode = 1; });
    run();
    return close;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const support = path.join(os.homedir(), 'Library/Application Support/Rasta T3');
    const themeFile = path.join(os.homedir(), '.t3/userdata/themes/rasta-rtl.json');
    const runtime = path.dirname(process.execPath);
    if (fs.existsSync(support)) {
        const sync = await makeThemeSync({ runtime, support, themeFile });
        watchReading(support, sync);
    }
}
