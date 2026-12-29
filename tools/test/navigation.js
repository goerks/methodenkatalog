// Prüft Bedienung und Orientierung: Ansichten, alte Adressen, Fragen, Register, Filter, Suche, Zurück, Karten vorne/hinten, Seitenbreite.
// Aufruf: NODE_PATH=$(npm root -g) node tools/test/navigation.js
const {chromium} = require('playwright'); const path = require('path'), assert = require('assert');
const URL = 'file://' + path.resolve(__dirname, '../../index.html');
const T = {
  async 'Alte Adressen führen zur Methodenliste'(p) {
    for (const [h, g] of [['kategorien', 'kat'], ['landkarte', 'phase'], ['suche', 'az']]) { await p.goto('about:blank'); await p.goto(URL + '#' + h); assert.equal(await p.getAttribute(`[data-grp="${g}"]`, 'aria-pressed'), 'true', h); }
  },
  async 'Alle Methodenseiten zeigen ihre Phase im Register'(p) {
    await p.goto(URL);
    const bad = await p.evaluate(() => M.filter(m => { const d = document.createElement('div'); d.innerHTML = vDetail(m.id); const on = [...d.querySelectorAll('.reg [aria-pressed="true"]')].map(b => b.dataset.reg).join(); return on !== (isTool(m) ? '' : m.ph) || !d.querySelector('h1') || d.querySelectorAll('.pair .kcard').length !== 2; }).map(m => m.id));
    assert.deepEqual(bad, []);
  },
  async 'Fragen auf der Startseite wechseln die Vorschläge'(p) {
    await p.goto(URL); await p.click('[data-lf="5"]');
    assert.equal(await p.locator('.lfp .card').count(), 3); await p.click('.lfp [data-m="moscow"]'); assert.match(await p.textContent('h1'), /MoSCoW/);
  },
  async 'Filter, Register und Zurücksetzen'(p) {
    await p.goto(URL + '#methoden'); const all = await p.locator('.card').count(); assert.equal(all, 92);
    await p.click('[data-reg="planen"]'); assert.equal(await p.locator('.card').count(), 7);
    await p.check('[data-fz="halb"]'); assert.ok(await p.locator('.card').count() < 7);
    await p.click('[data-reset]'); assert.equal(await p.locator('.card').count(), 92);
  },
  async 'Suche, Vorschlag und Trefferliste'(p) {
    await p.goto(URL); await p.fill('#q', 'kano'); assert.ok(await p.locator('[data-sg="kano"]').isVisible());
    await p.click('[data-sall]'); assert.ok(await p.locator('.card[data-m="kano"]').isVisible());
  },
  async 'Zurück führt an die gleiche Stelle der Liste'(p) {
    await p.goto(URL + '#methoden'); await p.evaluate(() => window.scrollTo(0, 2500)); await p.waitForTimeout(150);
    await p.locator('.card[data-m="bpmn"]').click(); await p.waitForTimeout(150); assert.ok(await p.evaluate(() => scrollY) < 5);
    const y = await p.evaluate(() => SCROLL.methoden); await p.goBack(); await p.waitForTimeout(200); assert.ok(y > 500 && Math.abs(await p.evaluate(() => scrollY) - y) < 5);
  },
  async 'Karten: Set, Rückseiten, Druckbogen mit zwei Seiten'(p) {
    await p.goto(URL); await p.click('[data-setgo="workshop-koffer"]'); assert.equal(await p.locator('.ksel.on').count(), 14);
    await p.click('[data-kside="r"]'); assert.ok(await p.locator('.ksel .qr, .ksel svg').count() > 0); assert.equal(await p.locator('.ksel.on').count(), 14);
    assert.equal(await p.textContent('.nav .cnt'), '14');
    await p.evaluate(() => { window.print = () => {}; }); await p.click('[data-kprint]'); assert.equal(await p.locator('#printroot .pg').count(), 4);
  },
  async 'Lernpfad öffnet die Landkarte'(p) { await p.goto(URL); await p.click('[data-path="0"]'); assert.ok(await p.locator('#graph svg').isVisible()); },
  async 'Keine Seite ist breiter als das Fenster'(p) {
    for (const w of [340, 390, 820, 1024, 1440]) { await p.setViewportSize({width: w, height: 850}); for (const h of ['start', 'methoden', 'karte', 'karten', 'entscheidungstabelle', 'user-stories', 'jira']) { await p.goto(URL + '#' + h); await p.waitForTimeout(60); const o = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); assert.ok(o <= 0, `${h} bei ${w}: +${o}px`); } }
  }
};
(async () => {
  const b = await chromium.launch(); let bad = 0;
  await Promise.all(Object.entries(T).map(async ([n, f]) => {
    const c = await b.newContext({viewport: {width: 1280, height: 900}}), p = await c.newPage(), err = []; p.setDefaultTimeout(8000); p.on('pageerror', x => err.push(String(x)));
    try { await f(p); assert.deepEqual(err, []); console.log('ok    ', n); } catch (e) { bad++; console.log('FEHLER', n, '\n      ', String(e.message).split('\n').slice(0, 4).join(' ')); }
    await c.close();
  }));
  await b.close(); process.exit(bad ? 1 : 0);
})();
