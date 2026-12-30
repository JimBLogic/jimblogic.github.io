import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read = f => readFileSync(f,'utf8');
const home = read('app/page.tsx');
const card = read('app/CyberDailyLogCase.tsx');
const lab = read('app/labs/LabPage.tsx');
const professional = read('app/ProfessionalEvidence.tsx');
const copy = JSON.parse(card.slice(card.indexOf('const copy = ') + 'const copy = '.length, card.indexOf(' as const;')));
const langs = ['en','es','ca'];
const expected = {
 en: { labels: ['Problem','Decision','Verified outcome'], decision: /collection date.*archive confirmation.*source health/, limit: /Leaving the sample is not remediation.*not a SIEM/, method: /historical Python.*native Sites.*emulated.*not physical-device/ },
 es: { labels: ['Problema','Decisión','Resultado verificado'], decision: /fecha de recopilación.*confirmación del archivo.*estado de las fuentes/, limit: /Salir de la muestra no equivale a remediación.*no un SIEM/, method: /histórico de Python.*panel nativo de Sites.*emulados.*no pruebas en dispositivos físicos/ },
 ca: { labels: ['Problema','Decisió','Resultat verificat'], decision: /data de recopilació.*confirmació de l’arxiu.*estat de les fonts/, limit: /Sortir de la mostra no equival a remediació.*no un SIEM/, method: /històric de Python.*tauler natiu de Sites.*emulats.*no proves en dispositius físics/ }
};
test('dated proof case distinguishes problem, decision, observation and limits in every language',()=>{
 assert.deepEqual(Object.keys(copy),langs);
 for(const l of langs){
  const c=copy[l], e=expected[l];
  assert.deepEqual(c.labels,e.labels);
  assert.equal(c.items.length,3);
  assert.match(c.items[1],e.decision,l);
  assert.match(c.items[2],/2026 · v72: 211 .* 20 .*Chromium/,l);
  assert.match(c.limit,e.limit,l);
  assert.match(c.method,e.method,l);
  for(const field of ['title','live','proof','advanced']) assert.ok(c[field].trim(),l+': '+field);
 }
});
test('release links are pinned and localized, with Catalan using English evidence',()=>{
 const base='https://github.com/JimBLogic/CyberDailyLog/blob/0e90b93f9122a352812c462317f3fc82ecfb8371/docs/sites-release-2026-12-30-v72';
 for(const [l,suffix] of [['en','.md'],['es','.es.md'],['ca','.md']]) assert.ok(card.includes(l+': "'+base+suffix+'"'),l);
 assert.match(card,/href=\{cyberDailyRelease\[language\]\} target="_blank" rel="noopener noreferrer"/);
 assert.match(card,/href="https:\/\/cyberdailylog\.jimblogic\.chatgpt\.site\/" target="_blank" rel="noopener noreferrer"/);
 assert.match(copy.ca.proof,/anglès/);
});
test('all recruiter routes lead to case, proof, CV and optional homelab in that order',()=>{
 const steps=[...home.matchAll(/steps:\s*\[([\s\S]*?)\n      \],\n    \},\n    work:/g)];
 assert.equal(steps.length,3);
 for(const [i,[,body]] of steps.entries()){
  const lines=body.trim().split('\n').map(s=>s.trim());
  assert.equal(lines.length,4);
  for(const [n,target] of [['01','"#flagship-case"'],['02','cyberDailyRelease.'+langs[i]],['03','links.cv'],['04','links.homelab']]){
   const line=lines[Number(n)-1];
   assert.ok(line.startsWith('["'+n+'",'),line);
   assert.ok(line.endsWith(target+'],')||line.endsWith(target+']'),line);
  }
 }
 assert.match(home,/id=\{project.index === "01" \? "flagship-case" : undefined\}\s*tabIndex=\{project.index === "01" \? -1 : undefined\}/);
 const nav=home.slice(home.indexOf('className="proof-path"'),home.indexOf('className="section work-section"'));
 assert.ok(nav.includes('target={/^[/#]/.test(href) ? undefined : "_blank"}'));
 assert.ok(nav.includes('rel={/^[/#]/.test(href) ? undefined : "noopener noreferrer"}'));
 assert.match(home,/cv: "\/documents\/Jaime-Ramsden-de-Frutos-CV\.pdf"/);
});
test('simple case is shown outside closed advanced disclosures on home and lab',()=>{
 assert.match(home,/project.index === "01" \? <CyberDailyLogCase language=\{language\}/);
 assert.match(lab,/<CyberDailyLogCase language=\{language\}/);
 for(const source of [card,professional,lab,home]){
  assert.doesNotMatch(source,/<details\b[^>]*\bopen(?:=|\s|>)/);
 }
 assert.match(card,/<\/div>\s*<details><summary>\{t.advanced\}/);
 assert.match(card,/headingLevel = "h4"/);
 assert.match(lab,/headingLevel="h2"/);
});
test('original project sequence remains and the new case contains only public evidence URLs',()=>{
 const lists=[...home.matchAll(/cards: \[([\s\S]*?)\n      \],\n    \},\n    capabilities:/g)];
 assert.equal(lists.length,3);
 for(const [,body] of lists){
  const titles=[...body.matchAll(/          title: "([^"]+)"/g)].map(m=>m[1]);
  assert.equal(titles.length,6);
  assert.equal(titles[0],'CyberDailyLog');
  assert.equal(titles[5],'SatsIsfactory');
 }
 const links=[...card.matchAll(/https:\/\/[^"\s]+/g)].map(m=>m[0]);
 assert.equal(links.length,4);
 for(const url of links){
  const u=new URL(url);
  assert.ok(u.hostname==='cyberdailylog.jimblogic.chatgpt.site'||(u.hostname==='github.com'&&u.pathname.startsWith('/JimBLogic/CyberDailyLog/blob/')),url);
  assert.equal(u.search,''); assert.equal(u.username,''); assert.equal(u.password,'');
 }
 assert.doesNotMatch(card,/mailto:|\/Users\/|\/home\/|libfile_|access_token|private.key|@pm\.me|@gmail\.com/i);
});
