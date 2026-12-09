#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';

const base = process.argv[2] ?? 'http://127.0.0.1:4173/rs2b2t-api-docs/';
const chromePath = process.argv[3] ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const port = 9222;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'rs2b2t-browser-'));
const chrome = spawn(chromePath, [
  '--headless=new',
  '--disable-gpu',
  '--no-first-run',
  '--no-default-browser-check',
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${tmp}`,
  'about:blank'
], { stdio: 'ignore' });

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

async function waitForChrome() {
  for (let i = 0; i < 50; i++) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (response.ok) return;
    } catch {}
    await wait(200);
  }
  throw new Error('Chrome remote debugging did not start');
}

await waitForChrome();
const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
const pageTarget = targets.find(t => t.type === 'page');
if (!pageTarget) throw new Error('no page target');
const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  ws.onopen = resolve;
  ws.onerror = reject;
});

let nextId = 1;
const pending = new Map();
let currentErrors = [];
ws.onmessage = event => {
  const message = JSON.parse(event.data);
  if (message.id && pending.has(message.id)) {
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) reject(new Error(JSON.stringify(message.error)));
    else resolve(message.result);
    return;
  }
  if (message.method === 'Runtime.exceptionThrown') {
    currentErrors.push({ type: 'exception', text: message.params.exceptionDetails?.text ?? 'exception' });
  }
  if (message.method === 'Log.entryAdded' && message.params.entry.level === 'error') {
    currentErrors.push({ type: 'log', text: message.params.entry.text });
  }
  if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') {
    currentErrors.push({ type: 'console', text: message.params.args.map(a => a.value ?? a.description ?? '').join(' ') });
  }
};

function send(method, params = {}) {
  const id = nextId++;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}
async function evaluate(expression) {
  const result = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true, userGesture: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text ?? 'evaluate failed');
  return result.result.value;
}
async function waitReady() {
  for (let i = 0; i < 40; i++) {
    const state = await evaluate('document.readyState');
    if (state === 'complete') return;
    await wait(250);
  }
}
async function navigate(url, waitMs = 1500) {
  currentErrors = [];
  await send('Page.navigate', { url });
  await waitReady();
  await wait(waitMs);
  return evaluate(`({
    title: document.title,
    h1: document.querySelector('h1')?.textContent ?? null,
    navLinks: document.querySelectorAll('.VPNavBar a').length,
    tables: document.querySelectorAll('table').length,
    copyButtons: document.querySelectorAll('button.copy').length,
    explorerRows: document.querySelectorAll('.game-explorer tbody tr').length,
    explorerStatus: document.querySelector('.game-explorer__status')?.textContent ?? null,
    dark: document.documentElement.classList.contains('dark'),
    resources: performance.getEntriesByType('resource').map(e => e.name)
  })`);
}
async function screenshot(file) {
  const result = await send('Page.captureScreenshot', { format: 'png', fromSurface: true });
  fs.mkdirSync('research', { recursive: true });
  fs.writeFileSync(path.join('research', file), Buffer.from(result.data, 'base64'));
}

await send('Runtime.enable');
await send('Log.enable');
await send('Page.enable');
await send('Network.enable');

const report = { base, pages: {}, data: {}, errors: {}, screenshots: [] };

report.pages.home = await navigate(base);
report.errors.home = currentErrors;

report.pages.api = await navigate(`${base}api/reference/`);
report.errors.api = currentErrors;

report.pages.guide = await navigate(`${base}guide/`);
report.errors.guide = currentErrors;

report.pages.gameItems = await navigate(`${base}game/items`, 7000);
report.errors.gameItems = currentErrors;
report.data.gameItemsLoaded = report.pages.gameItems.resources.some(name => name.includes('/data/game/items.json'));

report.pages.gameLocs = await navigate(`${base}game/locs`, 15000);
report.errors.gameLocs = currentErrors;
report.data.gameLocsLoaded = report.pages.gameLocs.resources.some(name => name.includes('/data/game/locs.json'));

report.locsCoordinates = await evaluate(`(async () => {
  const rows = [...document.querySelectorAll('.game-explorer tbody tr')];
  const row = rows.find(r => Number(r.children[5]?.textContent) > 0) ?? rows[0];
  const button = row?.querySelector('button');
  if (!button) return { clicked: false };
  button.click();
  await new Promise(r => setTimeout(r, 8000));
  return {
    clicked: true,
    rowId: row?.children[0]?.textContent ?? null,
    spawnCell: row?.children[5]?.textContent ?? null,
    text: document.querySelector('.game-explorer__coords')?.textContent?.slice(0, 120) ?? null,
    requests: performance.getEntriesByType('resource').map(e => e.name).filter(name => name.includes('loc-locations'))
  };
})()`);

report.pages.gameResources = await navigate(`${base}game/resources`, 5000);
report.errors.gameResources = currentErrors;

report.pages.ai = await navigate(`${base}ai/`);
report.errors.ai = currentErrors;

report.pages.code = await navigate(`${base}guide/bot-lifecycle`);
report.errors.code = currentErrors;

report.data.llmsApi = await evaluate(`fetch('${base}ai/llms-api.txt', { method: 'HEAD' }).then(r => r.status)`);
report.data.example = await evaluate(`fetch('${base}examples/beginner/logging-bot.ts', { method: 'HEAD' }).then(r => r.status)`);
report.data.itemsJson = await evaluate(`fetch('${base}data/game/items.json', { method: 'HEAD' }).then(r => ({ status: r.status, length: r.headers.get('content-length') }))`);

// Search interaction.
report.pages.guide.resources = undefined;
try {
  const search = await evaluate(`(async () => {
    const button = document.querySelector('.VPNavBarSearch button, .DocSearch-Button, button[aria-label="Search"]');
    if (!button) return { opened: false, reason: 'no search button' };
    button.click();
    await new Promise(r => setTimeout(r, 1500));
    const input = document.querySelector('input[type="search"], .DocSearch-Input, .local-search input, input');
    if (!input) return { opened: true, input: false };
    input.focus();
    input.value = 'Execution';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    await new Promise(r => setTimeout(r, 1200));
    return { opened: true, input: true, hits: document.querySelectorAll('.DocSearch-Hit, .result, li').length };
  })()`);
  report.search = search;
  report.errors.search = currentErrors;
} catch (error) {
  report.search = { error: String(error) };
}

await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
await navigate(base);
await screenshot('browser-desktop.png');
report.screenshots.push('research/browser-desktop.png');

await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
await navigate(base);
await screenshot('browser-mobile.png');
report.screenshots.push('research/browser-mobile.png');

await evaluate(`document.querySelector('.VPSwitchAppearance')?.click()`);
await wait(800);
report.dark = await evaluate(`({
  dark: document.documentElement.classList.contains('dark'),
  cardBackground: getComputedStyle(document.querySelector('.VPFeature') ?? document.body).backgroundColor,
  cardTitle: getComputedStyle(document.querySelector('.VPFeature h2') ?? document.body).color
})`);
await screenshot('browser-dark.png');
report.screenshots.push('research/browser-dark.png');

fs.mkdirSync('research', { recursive: true });
fs.writeFileSync('research/browser-audit.json', JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({ pages: Object.keys(report.pages), data: report.data, search: report.search, errors: Object.fromEntries(Object.entries(report.errors).map(([k, v]) => [k, v.length])) }, null, 2));

ws.close();
chrome.kill();
process.exit(0);








