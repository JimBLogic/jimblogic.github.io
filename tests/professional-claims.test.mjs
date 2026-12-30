import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { careerStatus } from '../lib/career-status.ts';

test('all languages distinguish AWS preparation from earned certification', () => {
  for (const language of ['en','es','ca']) {
    const status = careerStatus[language];
    assert.match(status.aws, /AIF-C01/);
    assert.match(status.aws, /CLF-C02/);
    assert.match(status.aws, /29 .*2026/);
    assert.match(status.badge, /SimuLearn.*Skill Builder/);
    assert.match(status.baseline, /progress|curso|curs/);
  }
  assert.match(careerStatus.en.aws, /Neither is an earned AWS certification/);
  assert.match(careerStatus.es.aws, /Ninguna se presenta como certificación AWS obtenida/);
  assert.match(careerStatus.ca.aws, /Cap no es presenta com una certificació AWS obtinguda/);
});

test('published sources do not revive unsupported claims or excluded projects', async () => {
  const files = ['app/page.tsx','app/layout.tsx','app/ProfessionalEvidence.tsx','app/labs/LabPage.tsx','app/certifications/page.tsx','public/llms.txt'];
  for (const file of files) {
    const source = await readFile(file,'utf8');
    assert.doesNotMatch(source, /AIF-C01 (?:is )?scheduled|AIF-C01 (?:está )?programado|AIF-C01 .*programat|Operational build|incident ownership|Ethical Hacker \| AWS Cloud Practitioner/i, file);
    assert.doesNotMatch(source, /aws-sso-sync-okta|auto-ovpn|PrettyGoodIdentity|LOC-AI/, file);
  }
  const home = await readFile('app/page.tsx','utf8');
  assert.match(home, /careerStatus\.en\.aws/);
  assert.match(home, /careerStatus\.es\.aws/);
  assert.match(home, /careerStatus\.ca\.aws/);
  const structured = await readFile('app/layout.tsx','utf8');
  assert.doesNotMatch(structured, /jobTitle:/);
  assert.match(structured, /operational validation in progress/);
});


test('all three project lists keep experimental research last', async () => {
  const home = await readFile('app/page.tsx', 'utf8');
  const cards = [...home.matchAll(/cards: \[([\s\S]*?)\n      \],\n    \},\n    capabilities:/g)];
  assert.equal(cards.length, 3);
  for (const [, list] of cards) {
    const titles = [...list.matchAll(/          title: "([^"]+)"/g)].map((m) => m[1]);
    assert.equal(titles.length, 6);
    assert.equal(titles[0], 'CyberDailyLog');
    assert.equal(titles[3], 'BrangeCycle');
    assert.equal(titles[2], 'Firmware Integrity Baseline');
    assert.equal(titles[5], 'SatsIsfactory');
    assert.match(list, /href: links\.fib(?:Es)?,/);
    assert.match(list, /href: links\.sats/);
    assert.match(list, /secondaryHref: links\.satsEvidence/);
  }
  assert.match(home, /Early-stage research/);
  assert.match(home, /No real funds, product deployment/);
  assert.match(home, /Investigación inicial/);
  assert.match(home, /Recerca inicial/);
});


test('FIB describes the offline comparison and its limits in each language', async () => {
  const home = await readFile('app/page.tsx', 'utf8');
  const cards = [...home.matchAll(/title: "Firmware Integrity Baseline",([\s\S]*?)featured: false,/g)];
  const limits = [
    [/offline/i, /synthetic data/, /No device data is collected/, /pending/, 'fibDemo'],
    [/sin conexión/i, /datos sintéticos/, /No recoge datos del dispositivo/, /pendientes/, 'fibDemoEs'],
    [/sense connexió/i, /dades sintètiques/, /No recull dades del dispositiu/, /pendents/, 'fibDemo'],
  ];
  assert.equal(cards.length, limits.length);
  for (const [i, [, card]] of cards.entries()) {
    const [offline, synthetic, scope, pending, guide] = limits[i];
    for (const pattern of [offline, synthetic, scope, pending]) assert.match(card, pattern);
    assert.ok(card.includes(`secondaryHref: links.${guide},`));
  }
});


test('all three languages distinguish the canonical production and Sites backup links', async () => {
  const home = await readFile('app/page.tsx','utf8');
  const origin = await readFile('lib/portfolio-origin.ts','utf8');
  assert.match(origin, /siteUrl = "https:\/\/jimblogic\.github\.io"/);
  assert.match(origin, /backupUrl = "https:\/\/portfolio\.jimblogic\.chatgpt\.site"/);
  for (const [production, backup] of [
    ['Official portfolio (GitHub Pages)', 'Backup / preview (Sites)'],
    ['Portfolio oficial (GitHub Pages)', 'Alternativa / pruebas (Sites)'],
    ['Portafolis oficial (GitHub Pages)', 'Alternativa / proves (Sites)'],
  ]) {
    assert.ok(home.includes(`production: "${production}"`));
    assert.ok(home.includes(`backup: "${backup}"`));
  }
  assert.ok(home.includes('href={`${siteUrl}/`}'));
  assert.ok(home.includes('href={`${backupUrl}/`}'));
});


test('native section links retain focusable destinations without replacing browser navigation', async () => {
  const home = await readFile('app/page.tsx', 'utf8');
  for (const id of ['main', 'top', 'work', 'capabilities', 'evidence', 'background', 'about', 'contact']) {
    assert.ok(home.includes(`id="${id}" tabIndex={-1}`), id);
  }
  assert.match(home, /<a className="skip-link" href="#main">/);
});
