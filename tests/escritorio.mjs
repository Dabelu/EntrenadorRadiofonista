// Abre el programa ya compilado y comprueba que funciona y recuerda el progreso.
// Uso: node tests/escritorio.mjs <ejecutable> [arm64|x86_64]
import assert from 'node:assert/strict';
import { chmodSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { _electron } from 'playwright-core';

const [, , exe, arq] = process.argv;
const tmp = mkdtempSync(join(tmpdir(), 'entrenador-'));
let lanza = exe;
if (arq) { lanza = join(tmp, 'lanza.sh'); writeFileSync(lanza, `#!/bin/sh\nexec arch -${arq} "${exe}" "$@"\n`); chmodSync(lanza, 0o755); }
const abre = async () => {
  const app = await _electron.launch({ executablePath: lanza, args: [`--user-data-dir=${join(tmp, 'datos')}`], timeout: 120000 });
  const p = await app.firstWindow(); p.fallos = []; p.on('pageerror', (e) => p.fallos.push(e.message));
  await p.waitForSelector('main:not([hidden])'); return [app, p];
};
const progreso = (p) => p.evaluate(() => { const k = Object.keys(localStorage).find((x) => JSON.parse(localStorage[x])?.q); return k ? Object.keys(JSON.parse(localStorage[k]).q).length : 0; });

let [app, p] = await abre();
const info = await app.evaluate(({ app: a, Menu }) => ({ arq: process.arch, version: a.getVersion(), menu: Menu.getApplicationMenu()?.items.map((i) => i.label) ?? null }));
if (arq) assert.equal(info.arq, arq === 'x86_64' ? 'x64' : arq);
if (process.platform === 'darwin') assert.deepEqual(info.menu?.slice(1), ['Edición', 'Ventana']);
await p.click('#mats [data-t]'); await p.keyboard.press('a'); await p.waitForSelector('#p-exp:not([hidden])');
assert.equal(await progreso(p), 1); assert.deepEqual(p.fallos, []);
await p.waitForTimeout(1500); await app.close();
[app, p] = await abre();
assert.equal(await progreso(p), 1, 'no recuerda el progreso al reabrir');
assert.ok(await p.isVisible('#p-exp'), 'no retoma la práctica a medias');
if (process.env.CAPTURA) await p.screenshot({ path: process.env.CAPTURA });
await app.close();
console.log('bien:', JSON.stringify(info));
