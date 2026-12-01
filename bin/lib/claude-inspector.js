import path from 'node:path';
import { realpathSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { boundedText } from './update-feed.js';

export function claudeChatURL(href) {
    try {
        const url = new URL(href);
        return !url.username && !url.password && !url.port
            && (url.origin === 'https://claude.ai' || (url.protocol === 'app:' && url.hostname === 'localhost'))
            && !/^\/(?:login|logout|signup|auth|oauth)(?:\/|$)/.test(url.pathname);
    } catch { return false; }
}

export function claudeProcess(app, { run = execFileSync } = {}) {
    const executable = realpathSync(path.join(app, 'Contents/MacOS/Claude'));
    const rows = run('/bin/ps', ['-axo', 'pid=,comm='], { encoding: 'utf8' }).split('\n');
    const matches = rows.flatMap(row => {
        const match = row.trim().match(/^(\d+)\s+(.+)$/);
        if (!match) return [];
        try { return realpathSync(match[2]) === executable ? [Number(match[1])] : []; } catch { return []; }
    });
    if (matches.length > 1) throw Error('Multiple Claude processes match this app. Quit the duplicate copy, then try again.');
    return matches[0] || null;
}

export async function inspectorEndpoint(pid, { run = execFileSync, fetcher = fetch } = {}) {
    let output;
    try { output = run('/usr/sbin/lsof', ['-nP', '-a', '-p', String(pid), '-iTCP', '-sTCP:LISTEN', '-Fn'], { encoding: 'utf8' }); }
    catch { return null; }
    const ports = [...new Set([...output.matchAll(/^n127\.0\.0\.1:(\d+)$/gm)].map(match => Number(match[1])))];
    for (const port of ports.slice(0, 12)) {
        try {
            const owners = run('/usr/sbin/lsof', ['-nP', '-t', '-iTCP:' + port, '-sTCP:LISTEN'], { encoding: 'utf8' }).trim().split(/\s+/);
            if (owners.length !== 1 || owners[0] !== String(pid)) continue;
            const response = await fetcher('http://127.0.0.1:' + port + '/json/list', { signal: AbortSignal.timeout(1500), redirect: 'error' });
            if (!response.ok) continue;
            const text = await boundedText(response, 64 * 1024);
            const records = JSON.parse(text);
            if (!Array.isArray(records) || records.length !== 1 || records[0].type !== 'node') continue;
            const socket = new URL(records[0].webSocketDebuggerUrl);
            if (socket.protocol !== 'ws:' || socket.hostname !== '127.0.0.1' || Number(socket.port) !== port || socket.username || socket.password) continue;
            return socket.href;
        } catch { /* Other app-owned local listeners are not debugger authorities. */ }
    }
    return null;
}

export async function connectInspector(endpoint) {
    const socket = new WebSocket(endpoint);
    await new Promise((resolve, reject) => {
        const timer = setTimeout(() => { socket.close(); reject(Error('Claude did not open its local debugger.')); }, 3000);
        socket.addEventListener('open', () => { clearTimeout(timer); resolve(); }, { once: true });
        socket.addEventListener('error', () => { clearTimeout(timer); reject(Error('Claude debugger connection failed.')); }, { once: true });
    });
    let next = 0;
    const pending = new Map();
    socket.addEventListener('message', event => {
        if (typeof event.data !== 'string' || event.data.length > 8 * 1024 * 1024) return;
        let result; try { result = JSON.parse(event.data); } catch { return; }
        const request = pending.get(result.id); if (!request) return;
        clearTimeout(request.timer); pending.delete(result.id);
        if (result.error || result.result?.exceptionDetails) request.reject(Error('Claude rejected the Rasta connection.'));
        else request.resolve(result.result?.result?.value);
    });
    socket.addEventListener('close', () => {
        for (const request of pending.values()) { clearTimeout(request.timer); request.reject(Error('Claude closed its debugger.')); }
        pending.clear();
    });
    return {
        evaluate(expression) {
            return new Promise((resolve, reject) => {
                const id = ++next;
                const timer = setTimeout(() => { pending.delete(id); reject(Error('Claude did not finish connecting to Rasta.')); }, 10000);
                pending.set(id, { resolve, reject, timer });
                socket.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, returnByValue: true, awaitPromise: true } }));
            });
        },
        close() { socket.close(); },
    };
}
