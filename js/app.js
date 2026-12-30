// Ansichten und Navigation. Daten und Beziehungen: core.js. Schaustücke: schaustueck.js. Landkarte: graph.js. Druckkarten: cards.js und cardsui.js.
const VIEWS = {start: 'Beispiele', vergleich: 'Vergleichen', karte: 'Landkarte', karten: 'Karten drucken'};
// Frühere Adressen bleiben gültig. Adressen der Methoden (#user-stories) stehen als QR-Code auf den gedruckten Karten.
const ALT = {kategorien: 'start', landkarte: 'start', suche: 'start', methoden: 'start'};
const main = document.getElementById('main'), nav = document.getElementById('nav'), qi = document.getElementById('q');
const NM = M.filter(m => !isTool(m)), TL = M.filter(isTool);
const LET = {verstehen: 'V', ermitteln: 'E', spezifizieren: 'S', bewerten: 'B', planen: 'P', absichern: 'A', werkzeug: 'W'};
const byNr = (a, b) => 'VESBPAW'.indexOf(a.nr[0]) - 'VESBPAW'.indexOf(b.nr[0]) || a.nr.localeCompare(b.nr), WAND = NM.slice().sort(byNr);
// Zwölf verschiedene Schaustücke für den ersten Blick, der Rest über Filter, Suche oder «Alle zeigen»
const ERSTE = ['user-stories', 'value-vs-effort', 'interview', 'customer-journey-map', 'fragebogen', 'zustandsdiagramm', 'five-whys', 'entscheidungstabelle', 'wireframes', 'stakeholder', 'story-mapping', 'abnahmetest'];
const STAT = {entwurf: 'Entwurf, fachlich nicht geprüft', geprueft: 'Geprüft', veroeffentlicht: 'Veröffentlicht'};
const name = id => esc(plain(BY[id].n)), kurz = id => esc(BY[id].kz || plain(BY[id].n));
const pv = k => `style="--cc:var(--p-${k});--cf:var(--pf-${k});--ct:var(--pt-${k})"`, badge = k => `<span class="rb" aria-hidden="true">${LET[k]}</span>`;
let view = 'start', art = '', alle = false, paar = ['user-stories', 'use-cases'], toolsOn = false, ergOn = false, panelId = null;

function readHash() {
  let h = ''; try { h = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
  if (BY[h]) return {m: h};
  const p = h.match(/^vergleich-(.+)--(.+)$/), ok = x => BY[x] && !isTool(BY[x]);
  if (p && ok(p[1]) && ok(p[2]) && p[1] !== p[2]) return {v: 'vergleich', p: [p[1], p[2]]};
  return {v: VIEWS[h] ? h : ALT[h] || 'start'};
}
const SCROLL = {};
let shown = '';
function go(h) { if (location.hash.slice(1) === h) return render(); try { location.hash = h; } catch (e) { render(); } }
function renderNav(cur) {
  nav.innerHTML = Object.entries(VIEWS).map(([k, n]) => `<a href="#${k}"${cur === k ? ' aria-current="page"' : ''}>${n}${k === 'karten' && KS.sel.size ? `<span class="cnt" aria-label="${KS.sel.size} ausgewählt">${KS.sel.size}</span>` : ''}</a>`).join('');
}
const stueck = (m, lage) => `<li><button data-m="${m.id}">${Schau.html(m)}<h3>${esc(plain(m.n))}</h3>${lage ? `<small>${esc(m.sb[0])}</small>` : ''}</button></li>`;

/* Start: die Wand */
function wandListe() {
  let r = WAND.filter(m => (!art || Schau.passt(m, art)) && pass(m));
  if (F.q) r.sort((x, y) => SR.get(y.id).score - SR.get(x.id).score);
  const erst = !alle && !art && !filtered();
  if (erst) r = ERSTE.map(id => BY[id]);
  return {r, erst};
}
function vStart() {
  const {r, erst} = wandListe(), sel = (id, lbl, o, cur) => `<select data-w="${id}" aria-label="${lbl}"${cur ? ' class="an"' : ''}><option value="">${lbl}</option>${Object.entries(o).map(([k, n]) => `<option value="${k}"${cur === k ? ' selected' : ''}>${n}</option>`).join('')}</select>`;
  const tl = TL.filter(m => !F.q || SR.has(m.id));
  return `<section class="wand"><div class="in"><h1>Was willst du am Schluss vor dir haben?</h1>
    <p class="fall">Ein Skiverleih, samstags um halb neun, die Schlange reicht bis zur Tür. An diesem einen Fall zeigt jede der ${NM.length} Methoden ihr ausgefülltes Ergebnis.</p>
    <div class="fl" role="group" aria-label="Filter"><button data-art="" aria-pressed="${!art}">Alles</button>${Object.entries(Schau.ARTEN).map(([k, [n]]) => `<button data-art="${k}" aria-pressed="${art === k}">${n}</button>`).join('')}${sel('ph', 'Phase', PHN, [...F.ph][0])}${sel('zeit', 'Zeit', ZEIT, [...F.zeit][0])}</div>
    <p class="stand" role="status">${F.q ? `${r.length} ${r.length === 1 ? 'Methode' : 'Methoden'} zu «${esc(F.q)}»` : erst ? `${r.length} von ${NM.length} Beispielen` : `${r.length} ${r.length === 1 ? 'Beispiel' : 'Beispiele'}`}</p>
    ${r.length ? `<ul class="wd">${r.map(m => stueck(m)).join('')}</ul>` : '<p class="empty">Dazu gibt es keine Methode. Nimm einen Filter weg oder versuch ein anderes Wort.</p>'}
    ${erst ? `<button class="btn mehr" data-alle>Alle ${NM.length} Beispiele zeigen</button>` : art || filtered() ? '<button class="btn mehr" data-reset>Filter und Suche aufheben</button>' : ''}</div></section>
  ${tl.length ? `<section class="wz"><div class="in"><h2>Werkzeuge</h2><ul>${tl.map(m => `<li><button data-m="${m.id}"><b>${esc(m.n)}</b>${esc(m.kt)}</button></li>`).join('')}</ul></div></section>` : ''}`;
}

/* Vergleich */
const satz = (a, b) => { const v = VERGLEICHE.find(v => (v.a === a && v.b === b) || (v.a === b && v.b === a)); return v ? v.satz : ''; };
// Womit man eine Methode vergleichen kann: zuerst Paare mit Entscheidungssatz, dann Alternativen aus dem Katalog
function kandidaten(id) {
  const o = new Map();
  VERGLEICHE.forEach(v => { if (v.a === id) o.set(v.b, v.satz); else if (v.b === id) o.set(v.a, v.satz); });
  NB[id].alternative.forEach(([k, why]) => { if (!o.has(k)) o.set(k, why); });
  return [...o];
}
const partner = id => { const k = kandidaten(id); if (k.length) return k[0][0]; const g = NM.filter(m => m.ph === BY[id].ph && m.id !== id); return (g.find(m => m.sb[1] === BY[id].sb[1]) || g[0]).id; };
function vVergleich() {
  const [a, b] = paar.map(id => BY[id]), li = x => x.map(y => `<li>${esc(y)}</li>`).join('');
  const opt = cur => PH.map(p => `<optgroup label="${p.n}">${WAND.filter(m => m.ph === p.k).map(m => `<option value="${m.id}"${m.id === cur ? ' selected' : ''}>${esc(plain(m.n))}</option>`).join('')}</optgroup>`).join('');
  const z = (t, f) => `<div class="paar z">${[a, b].map((m, i) => `<div class="s${i ? ' b' : ''}"><h2>${t}</h2>${f(m)}</div>`).join('')}</div>`;
  const kand = kandidaten(a.id), grund = (kand.find(k => k[0] === b.id) || [])[1], urteil = satz(a.id, b.id) || (grund ? grund : 'Diese zwei lösen verschiedene Aufgaben. Sie ersetzen sich nicht.'), mehr = kand.filter(k => k[0] !== b.id).slice(0, 6);
  return `<h1 class="skip">Zwei Methoden vergleichen</h1><div class="paar">${[a, b].map((m, i) => `<div class="s${i ? ' b' : ''}"><label for="p${i}">${i ? 'oder' : 'Nimm'}</label><select id="p${i}" data-p="${i}">${opt(m.id)}</select><p class="lage">${esc(m.sb[0])}</p>${Schau.html(m)}<button class="btn" data-m="${m.id}">Artikel öffnen</button></div>`).join('')}</div>
  <section class="urteil"><div class="in"><p>${esc(urteil)}</p>${mehr.length ? `<div class="fg"><span>${kurz(a.id)} auch vergleichen mit</span>${mehr.map(k => `<button class="pill" data-vs="${a.id}--${k[0]}">${kurz(k[0])}</button>`).join('')}</div>` : ''}</div></section>
  ${z('Nimm das, wenn', m => `<ul>${li(m.gw)}</ul>`)}${z('Lass es', m => `<p>${esc(m.bn)}</p>`)}${z('Zeit', m => `<p>${esc(m.aufwand)}</p>`)}${z('So geht es', m => `<ol>${li(m.ks)}</ol>`)}${z('Am Beispiel gelungen, weil', m => `<p>${esc(m.sb[3])}</p>`)}
  <section class="zweifel"><div class="in"><h2>Häufige Zweifel</h2><ul>${VERGLEICHE.map(v => `<li><button data-vs="${v.a}--${v.b}"><b>${kurz(v.a)} oder ${kurz(v.b)}?</b><span>${esc(v.satz)}</span></button></li>`).join('')}</ul></div></section>`;
}

/* Wissenslandkarte */
function vKarte() {
  const pill = (attr, val, on, txt) => `<button class="pill" aria-pressed="${on}" ${attr}="${val}">${txt}</button>`;
  return `<div class="in"><div class="ph1"><h1>Wissenslandkarte</h1><p>Farbe zeigt die Phase, Form den Typ. Antippen wählt, Doppelklick öffnet, Ziehen verschiebt. Zoom mit Strg und Mausrad oder zwei Fingern.</p></div>
  <div class="maptools"><span class="lbl">Phase</span>${PH.map(p => pill('data-kph', p.k, F.ph.has(p.k), `<i class="dot" ${pv(p.k)}></i>${p.n}`)).join('')}</div>
  <div class="maptools"><span class="lbl">Lernpfad</span>${PFADE.map((p, i) => `<button class="pill" data-path="${i}">${esc(p.n)}</button>`).join('')}<span class="sp"></span>${pill('data-tools', '', toolsOn, 'Werkzeuge')}${pill('data-erg', '', ergOn, 'Ergänzt-Linien')}<button class="pill" data-z="in" aria-label="Vergrössern">+</button><button class="pill" data-z="out" aria-label="Verkleinern">−</button><button class="pill" data-z="fit">Einpassen</button><button class="pill" data-z="reset">Neu anordnen</button></div>
  <div class="mapgrid"><div id="graph" class="graph"></div><aside id="panel" class="panel"></aside></div>
  <div class="legend"><div class="lg"><span class="lbl">Typ</span>${Object.keys(FORMS).map(f => `<span class="leg">${icon(f, 'werkzeug', 18)}${FORMS[f]}</span>`).join('')}</div></div></div>`;
}
function panelHtml(id) {
  if (!id) return `<h3>Nichts ausgewählt</h3><p class="empty">Tippe eine Methode an. Hier stehen dann ihre Vorgänger, Nachfolger und Werkzeuge.</p>`;
  const m = BY[id], nb = NB[id];
  return `<div ${cc(m)}><span class="lbl">${m.nr} · ${isTool(m) ? 'Werkzeug' : PHN[m.ph]}</span><h3>${esc(plain(m.n))}</h3><p>${esc(m.k)}</p>
  <button class="pill act" data-m="${m.id}">Methode öffnen</button>
  ${Object.keys(REL).filter(r => nb[r].length).map(r => `<div class="rg"><h4>${REL[r]}</h4>${nb[r].map(x => chip(x[0])).join('')}</div>`).join('')}</div>`;
}
function mountKarte() {
  const g = document.getElementById('graph'); if (!g) return;
  const show = id => { panelId = id; document.getElementById('panel').innerHTML = panelHtml(id); };
  Graph.mount(g, {onSelect: show, onOpen: id => go(id)});
  Graph.setErg(ergOn);
  Graph.setTools(toolsOn);
  if (panelId && BY[panelId] && (toolsOn || !isTool(BY[panelId]))) Graph.select(panelId); else panelId = null;
  show(panelId);
}

/* Artikel */
function toolLink(name) { const t = TOOLBYNAME[norm(name)]; return t ? `<button class="tl" data-m="${t.id}">${esc(name)}</button>` : `<span>${esc(name)}</span>`; }
// Einordnung: Davor/Danach/Alternative mit Obergrenzen, eigene Einträge der Autorin zuerst, dann nach Verbreitung
const CAP = {vorher: 2, danach: 3, alternative: 2};
function einordnung(m) {
  const nb = NB[m.id], own = m.li ? m.li.map(x => x[0]) : [];
  const rank = ([to]) => { const i = own.indexOf(to); return i >= 0 ? i : 100 - DEG[to]; };
  return Object.keys(CAP).map(k => ({k, all: nb[k].length, a: nb[k].slice().sort((x, y) => rank(x) - rank(y)).slice(0, CAP[k])})).filter(g => g.a.length);
}
const noThen = s => s.replace(/:\s*dann [^.]*$/, '').replace(/\s*dann [^.]*$/, '');


let ioMode = 'l';
function ioBlock(m, mode) {
  const io = m.io, ul = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`, li = a => `<ul class="rules">${a.map(x => `<li>${esc(x.t)}</li>`).join('')}</ul>`;
  const col = (t, b, c) => `<div class="sc ${c || ''}"><h4>${t}</h4>${b}</div>`, items = a => `<ul>${a.map(x => `<li>${esc(x.t)}${x.to ? `<div>${chip(x.to)}</div>` : ''}</li>`).join('')}</ul>`;
  const body = mode === 's' ? `<div class="sipoc">${col('Lieferanten', ul(io.lf))}${col('Eingaben', items(io.in))}<div class="sc mid"><b>${esc(plain(m.n))}</b></div>${col('Ergebnisse', items(io.out))}${col('Konsumenten', ul(io.ko))}</div>`
    : `<div class="two"><div class="rg"><h3>Du brauchst</h3>${li(io.in)}</div><div class="rg"><h3>Du erhältst</h3>${li(io.out)}</div></div>`;
  return `<div class="rv"><div class="seg" role="group" aria-label="Darstellung"><button aria-pressed="${mode === 'l'}" data-iov="l">Liste</button><button aria-pressed="${mode === 's'}" data-iov="s">Tabelle (SIPOC)</button></div></div>${body}`;
}
const kaddTxt = id => KS.sel.has(id) ? 'In der Druckauswahl ✓' : 'Karte zur Druckauswahl';
const liste = a => `<ul class="zeilen">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`, punkte = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
const auf = (t, b, cls) => `<details><summary>${t}</summary><div${cls ? ` class="${cls}"` : ''}>${b}</div></details>`;
function vDetail(id) {
  const m = BY[id], t = isTool(m), e = t ? {} : Object.fromEntries(einordnung(m).map(x => [x.k, x.a])), kand = t ? [] : kandidaten(id);
  const g = !t && m.vis && VIS[m.vis] ? VIS[m.vis]() : (typeof KV !== 'undefined' && KV[m.id] ? KV[m.id]() : '');
  const reihe = (h, a) => a && a.length ? `<div class="in"><h2>${h}</h2><ul class="wd reihe">${a.map(x => stueck(BY[x[0]], 1)).join('')}</ul></div>` : '';
  const mates = (t ? TL : WAND).slice().sort(byNr), i = mates.indexOf(m), pn = (x, l) => x ? `<button data-m="${x.id}"><small>${l}</small><b>${esc(plain(x.n))}</b></button>` : '<span></span>';
  const knoepfe = `<div class="fg">${kand.length ? `<button class="btn or" data-vs="${id}--${kand[0][0]}">Vergleichen</button>` : ''}<button class="btn" aria-pressed="${KS.sel.has(id)}" data-kadd="${id}">${kaddTxt(id)}</button><button class="btn" data-fs="${id}">Factsheet drucken (A4)</button></div>`;
  return `<section class="held"><div class="in"><button class="zu" data-back>Zurück zu den Beispielen</button><div class="g${t ? ' solo' : ''}">
    ${t ? '' : `<div><p class="lage">${esc(m.sb[0])}</p>${Schau.html(m)}</div>`}
    <div><h1>${esc(plain(m.n))}</h1><p class="lead">${esc(m.k)}</p>${t ? '' : `<p class="ge"><b>Das Beispiel ist gelungen, weil</b>${esc(m.sb[3])}</p>`}
    <p class="fakt">${t ? esc(m.t) + ', unterstützt ' + m.sp.length + ' Methoden' : `${PHN[m.ph]} · ${esc(m.aufwand)} · ${MODE[m.m]}`}</p>${knoepfe}</div></div></div></section>
  <section class="weg"><div class="in g"><div><h2>${t ? 'Dafür setzt man es ein' : 'So kommst du dorthin'}</h2>${t ? liste(m.ab) : `<ol class="schritte">${m.ab.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`}</div>
    <div><h2>Passt, wenn</h2>${liste(m.wa)}<h2>Lass es</h2>${liste(m.wn.map(noThen))}</div></div></section>
  ${kand.length ? `<section class="vgl"><div class="in"><h2>Diese oder eine andere?</h2><ul>${kand.slice(0, 5).map(([k, why]) => `<li><button data-vs="${id}--${k}"><b>${name(k)}</b><span>${esc(why)}</span><u>Vergleichen</u></button></li>`).join('')}</ul></div></section>` : ''}
  ${e.vorher || e.danach ? `<section class="na">${reihe('Das lag vorher auf dem Tisch', e.vorher)}${reihe('Das wird daraus', e.danach)}</section>` : ''}
  <section class="mehrz"><div class="in"><h2>Mehr dazu</h2>
    ${auf('Wofür', `<p>${esc(m.zw)}</p>`)}${t ? '' : auf('Vorbereitung und Material', punkte(m.vb))}${auf(t ? 'Grenzen' : 'Regeln', punkte(m.re))}
    ${t ? auf('Unterstützte Methoden', `<div class="fg">${NB[id].unterstuetzt.map(x => chip(x[0])).join('')}</div>`, 'weit') : auf('In der Praxis', `<p>${esc(m.pr)}</p><p>${esc(m.em)}</p>`) + auf('Was du brauchst und was du erhältst', `<div id="iosec">${ioBlock(m, ioMode)}</div>`, 'weit') + (m.tools.length ? auf('Werkzeuge', `<p>${m.tools.map(toolLink).join(', ')}</p>`) : '')}
    ${g ? auf('Schema', `<div class="vis">${g}</div>`) : ''}
    ${m.nr ? auf('Karte, vorne und hinten', `<div class="pair"><figure>${Cards.front(m)}<figcaption>Vorderseite</figcaption></figure><figure>${Cards.back(m)}<figcaption>Rückseite</figcaption></figure></div>`, 'weit') : ''}
    ${auf('Quellen und Status', `${punkte(m.qu)}<p class="hint">Autor, Titel und Jahr wurden im Dezember 2026 mit Verlags- und Katalogeinträgen abgeglichen, einzelne Angaben sind noch offen. Status: ${STAT[m.s]}.${t ? '' : ' Der Skiverleih und seine Zahlen sind erfunden.'}</p>`)}
    <p style="margin-top:20px"><button class="btn" data-show="${id}">Alle Beziehungen auf der Landkarte</button></p>
    <nav class="pn" aria-label="Blättern">${pn(mates[i - 1], 'Zurück')}${pn(mates[i + 1], 'Weiter')}</nav></div></section>`;
}

function render() {
  const h = readHash();
  if (h.v) view = h.v;
  if (h.p) paar = h.p;
  const key = h.m || view, same = key === shown;
  renderNav(h.m ? 'start' : view);
  Graph.unmount();
  main.innerHTML = h.m ? vDetail(h.m) : view === 'vergleich' ? vVergleich() : view === 'karte' ? vKarte() : view === 'karten' ? vKarten() : vStart();
  document.title = (h.m ? plain(BY[h.m].n) + ' · ' : view === 'start' ? '' : VIEWS[view] + ' · ') + 'Methodenkatalog RE und BA';
  if (!h.m && view === 'karte') mountKarte();
  if (!h.m && view === 'karten') ksScale();
  if (!same) { const from = shown; shown = key; window.scrollTo(0, BY[from] && !h.m ? SCROLL[key] || 0 : 0); }
}
window.addEventListener('scroll', () => { if (!BY[shown]) SCROLL[shown] = window.scrollY; }, {passive: true});
function refilter() {
  const a = document.activeElement, at = a && main.contains(a) ? [...a.attributes].find(x => /^data-(art|w|kph|tools|erg|p)$/.test(x.name)) : null;
  render();
  if (at) { const n = main.querySelector(`[${at.name}="${at.value}"]`); if (n) n.focus({preventScroll: true}); }
}
const flip = (set, v) => set.has(v) ? set.delete(v) : set.add(v);
document.addEventListener('click', e => {
  const t = e.target.closest('[data-m],[data-art],[data-alle],[data-reset],[data-vs],[data-kph],[data-tools],[data-erg],[data-z],[data-path],[data-show],[data-fs],[data-iov],[data-back],[data-skip]');
  if (!t) return;
  const d = t.dataset, has = x => t.hasAttribute(x);
  if (has('data-skip')) { e.preventDefault(); main.focus(); }
  else if (d.m) { if (e.target.closest('#panel') && !t.classList.contains('act')) { Graph.select(d.m); panelId = d.m; document.getElementById('panel').innerHTML = panelHtml(d.m); } else { if (t.tagName === 'A') e.preventDefault(); go(d.m); } }
  else if (has('data-art')) { art = d.art; if (!d.art) alle = true; refilter(); }
  else if (has('data-alle')) { alle = true; const n = ERSTE.length; render(); main.querySelectorAll('.wd button')[n].focus({preventScroll: true}); }
  else if (has('data-reset')) { setQuery(''); qi.value = ''; art = ''; F.ph.clear(); F.zeit.clear(); F.form.clear(); F.cat.clear(); F.mode = 'alle'; render(); window.scrollTo(0, 0); }
  else if (d.vs) { const same = shown === 'vergleich'; go('vergleich-' + d.vs); if (same) window.scrollTo(0, 0); }
  else if (d.kph) { flip(F.ph, d.kph); refilter(); }
  else if (d.iov) { ioMode = d.iov; document.getElementById('iosec').innerHTML = ioBlock(BY[shown], ioMode); document.querySelector(`[data-iov="${ioMode}"]`).focus(); }
  else if (has('data-erg')) { ergOn = !ergOn; refilter(); }
  else if (has('data-tools')) { toolsOn = !toolsOn; refilter(); }
  else if (d.z) ({in: Graph.zoomIn, out: Graph.zoomOut, fit: Graph.fit, reset: Graph.reset})[d.z]();
  else if (d.path !== undefined) { Graph.setPath(PFADE[+d.path].s); document.getElementById('graph').scrollIntoView({block: 'center'}); }
  else if (d.fs) ksPrint(() => [{f: Factsheet.fit(BY[d.fs]), b: ''}]);
  else if (d.show) { panelId = d.show; if (isTool(BY[panelId])) toolsOn = true; go('karte'); }
  else if (has('data-back')) go('start');
});
document.addEventListener('change', e => {
  const d = e.target.dataset;
  if (d.w) { const s = F[d.w]; s.clear(); if (e.target.value) s.add(e.target.value); refilter(); }
  else if (d.p) { const n = +d.p, x = paar.slice(); x[n] = e.target.value; if (x[0] === x[1]) x[1 - n] = partner(x[n]); go(`vergleich-${x.join('--')}`); setTimeout(() => { const s = document.getElementById('p' + n); if (s) s.focus({preventScroll: true}); }, 30); }
});
const sug = document.getElementById('sug');
let sugI = -1, sugIds = [];
function closeSug() { sug.hidden = true; sugI = -1; qi.setAttribute('aria-expanded', 'false'); }
function openSug(res) {
  sugIds = res.slice(0, 8).map(x => x.id);
  if (!F.q) return closeSug();
  sug.innerHTML = sugIds.length ? sugIds.map((id, i) => { const m = BY[id], sn = snippet(SR.get(id)); return `<button class="sg" role="option" data-sg="${id}" aria-selected="${i === sugI}" ${cc(m)}>${icon(m.f, phk(m), 16)}<span><b>${hl(plain(m.n))}</b>${sn ? `<small>${esc(sn.n)}: ${sn.h}</small>` : `<small>${esc(CAT[m.c].n)}</small>`}</span></button>`; }).join('') + `<button class="sg all" data-sall>Alle ${res.length} Treffer anzeigen</button>` : `<p class="sg none">Nichts gefunden. Anderes Wort oder weniger Wörter versuchen.</p>`;
  sug.hidden = false; qi.setAttribute('aria-expanded', 'true');
}
function runSearch(open) {
  const res = setQuery(qi.value.trim()).map(x => x.m);
  if ((view === 'karte' || view === 'start') && !readHash().m) refilter();
  if (open) openSug(res);
}
qi.addEventListener('input', () => { sugI = -1; runSearch(true); });
qi.addEventListener('focus', () => { if (F.q) runSearch(true); });
qi.addEventListener('keydown', e => {
  const n = sugIds.length;
  if (e.key === 'ArrowDown' && n) { e.preventDefault(); sugI = (sugI + 1) % n; }
  else if (e.key === 'ArrowUp' && n) { e.preventDefault(); sugI = (sugI - 1 + n) % n; }
  else if (e.key === 'Enter') { e.preventDefault(); if (sugI >= 0 && sugIds[sugI]) { const id = sugIds[sugI]; closeSug(); go(id); } else if (F.q) { closeSug(); go('start'); } return; }
  else if (e.key === 'Escape') { if (!sug.hidden) closeSug(); else { qi.value = ''; qi.blur(); runSearch(false); } return; }
  else return;
  sug.querySelectorAll('.sg[data-sg]').forEach((b, i) => b.setAttribute('aria-selected', i === sugI));
});
sug.addEventListener('mousedown', e => e.preventDefault());
document.addEventListener('click', e => {
  const t = e.target.closest('[data-sg],[data-sall]');
  if (t) { closeSug(); if (t.dataset.sg) go(t.dataset.sg); else { go('start'); } }
  else if (!e.target.closest('.search')) closeSug();
});
document.addEventListener('keydown', e => {
  if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test((e.target.tagName || '')) && !e.ctrlKey && !e.metaKey) { e.preventDefault(); qi.focus(); qi.select(); }
});
document.getElementById('foot').textContent = `${NM.length} Methoden, ${TL.length} Werkzeuge, ${M.filter(m => m.nr).length} Karten`;
{ const n = M.filter(m => m.s === 'entwurf').length; document.getElementById('fstat').textContent = n === M.length ? 'Alle Einträge sind Entwürfe, fachlich noch nicht geprüft' : n ? `${n} Einträge sind noch Entwürfe` : ''; }
window.addEventListener('hashchange', render);
render();
