// Prüft Bedienung: Wand, Filter, Suche, alle Artikel, Vergleich, alte Adressen, Zurück, Karten, Seitenbreite.
// Aufruf: NODE_PATH=$(npm root -g) node tools/test/navigation.js
const {chromium} = require('playwright'); const path = require('path'), assert = require('assert');
const URL = 'file://' + path.resolve(__dirname, '../../index.html');
const wand = p => p.locator('.wand .wd>li').count();
const jedes = async (p, w) => { await p.setViewportSize({width: w, height: 850}); await p.goto(URL); return p.evaluate(async () => {
  const bad = [], warte = () => new Promise(r => setTimeout(r, 3)), el = document.getElementById('main');
  for (const m of M) for (const h of isTool(m) ? [m.id] : [m.id, `vergleich-${m.id}--${partner(m.id)}`]) {
    location.hash = h; await warte(); await warte(); document.querySelectorAll('details').forEach(d => d.open = true);
    if (/undefined|NaN|\[object/.test(el.innerText)) bad.push('Text ' + h);
    if (document.documentElement.scrollWidth > innerWidth) bad.push('Breite ' + h);
    if (h === m.id && (el.querySelector('h1').textContent !== plain(m.n) || el.querySelectorAll('.pair .kcard').length !== 2)) bad.push('Artikel ' + h);
    if (h !== m.id && el.querySelector('#p0').value !== m.id) bad.push('Vergleich ' + h);
    for (const e of el.querySelectorAll('.held .e,.paar .e')) if (e.scrollWidth > e.clientWidth + 2) bad.push('Schaustück ragt heraus ' + h);
  } return bad; }); };
const T = {
  async 'Wand: zwölf, dann alle, Filter und Zurücksetzen'(p) {
    await p.goto(URL); assert.equal(await wand(p), 12); await p.click('[data-alle]'); assert.equal(await wand(p), 82);
    let n = 0; for (const a of ['bild', 'tabelle', 'liste', 'text', 'zahl', 'gespraech']) { await p.click(`[data-art="${a}"]`); n += await wand(p); } assert.equal(n, 82);
    await p.selectOption('[data-w="ph"]', 'planen'); assert.ok(await wand(p) < 7); await p.click('[data-reset]'); await p.selectOption('[data-w="ph"]', 'planen'); assert.equal(await wand(p), 7);
  },
  async 'Suche findet Namen und Wörter im Beispiel'(p) {
    await p.goto(URL); await p.fill('#q', 'kano'); assert.ok(await p.locator('[data-sg="kano"]').isVisible()); await p.fill('#q', 'rüstliste'); assert.ok(await wand(p) > 5); await p.press('#q', 'Escape'); await p.fill('#q', 'xyzxyz'); assert.equal(await wand(p), 0);
  },
  async 'Alte Adressen und QR-Codes gelten weiter'(p) {
    for (const h of ['kategorien', 'landkarte', 'suche', 'methoden']) { await p.goto('about:blank'); await p.goto(URL + '#' + h); assert.equal(await wand(p), 12, h); }
    await p.goto('about:blank'); await p.goto(URL + '#bpmn'); assert.match(await p.textContent('h1'), /BPMN/);
  },
  async 'Vergleich: Knopf im Artikel, Auswahl, Entscheidungssatz'(p) {
    await p.goto(URL + '#moscow'); await p.click('.held [data-vs]'); assert.match(await p.textContent('.urteil p'), /MoSCoW sagt, was fehlen darf/);
    await p.selectOption('#p0', 'kano'); await p.waitForTimeout(60); assert.equal(await p.inputValue('#p0'), 'kano'); assert.match(p.url(), /vergleich-kano--wsjf/);
    await p.selectOption('#p1', 'kano'); await p.waitForTimeout(60); assert.notEqual(await p.inputValue('#p0'), 'kano');
  },
  async 'Zurück führt an die gleiche Stelle der Wand'(p) {
    await p.goto(URL); await p.click('[data-alle]'); await p.evaluate(() => window.scrollTo(0, 1500)); await p.waitForTimeout(150); const y = await p.evaluate(() => scrollY);
    await p.evaluate(() => go('bpmn')); await p.waitForTimeout(150); assert.ok(await p.evaluate(() => scrollY) < 5); await p.goBack(); await p.waitForTimeout(200); assert.ok(Math.abs(await p.evaluate(() => scrollY) - y) < 5);
  },
  async 'Karten: Set, Rückseiten, Druckbogen mit zwei Seiten'(p) {
    await p.goto(URL + '#karten'); await p.click('[data-kset="workshop-koffer"]'); assert.equal(await p.locator('.ksel.on').count(), 14);
    await p.click('[data-kside="r"]'); assert.equal(await p.locator('.ksel.on').count(), 14); assert.equal(await p.textContent('.nav .cnt'), '14');
    await p.evaluate(() => { window.print = () => {}; }); await p.click('[data-kprint]'); await p.waitForSelector('#printroot .pg', {state: 'attached'}); assert.equal(await p.locator('#printroot .pg').count(), 4);
    await p.goto(URL + '#kano'); await p.evaluate(() => { document.getElementById('printroot')?.remove(); window.print = () => { window.gedruckt = document.fonts.check('600 12px "Source Sans 3"'); }; }); await p.click('[data-fs]'); await p.waitForFunction(() => window.gedruckt !== undefined); assert.equal(await p.evaluate(() => window.gedruckt), true); assert.equal(await p.locator('#printroot .fsheet').count(), 1);
  },
  async 'Landkarte: Lernpfad, Phase, Auswahl'(p) { await p.goto(URL + '#karte'); await p.click('[data-path="0"]'); await p.click('[data-kph="planen"]'); assert.ok(await p.locator('#graph svg').isVisible()); await p.goto(URL + '#kano'); await p.click('[data-show]'); await p.waitForTimeout(100); assert.match(await p.textContent('#panel h3'), /Kano/); },
  async 'Alle Artikel und Vergleiche, Desktop'(p) { assert.deepEqual(await jedes(p, 1360), []); },
  async 'Alle Artikel und Vergleiche, Handy'(p) { assert.deepEqual(await jedes(p, 390), []); },
  async 'Keine Ansicht ist breiter als das Fenster'(p) { for (const w of [340, 390, 768, 1024, 1440]) { await p.setViewportSize({width: w, height: 850}); for (const h of ['start', 'vergleich', 'karte', 'karten']) { await p.goto(URL + '#' + h); await p.waitForTimeout(60); const o = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); assert.ok(o <= 0, `${h} bei ${w}: +${o}px`); } } }
};
(async () => {
  const b = await chromium.launch(); let bad = 0;
  await Promise.all(Object.entries(T).map(async ([n, f]) => {
    const c = await b.newContext({viewport: {width: 1280, height: 900}}), p = await c.newPage(), err = []; p.setDefaultTimeout(8000); p.on('pageerror', x => err.push(String(x)));
    try { await f(p); assert.deepEqual(err, []); console.log('ok    ', n); } catch (e) { bad++; console.log('FEHLER', n, '\n      ', String(e.message).split('\n').slice(0, 9).join(' ')); }
    await c.close();
  }));
  await b.close(); process.exit(bad ? 1 : 0);
})();
