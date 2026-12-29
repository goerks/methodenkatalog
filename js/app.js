// Ansichten und Navigation. Daten und Beziehungen kommen aus core.js, die Landkarte aus graph.js, die Druckkarten aus cards.js und cardsui.js.
const VIEWS = {start: 'Start', methoden: 'Methoden', karte: 'Landkarte', karten: 'Karten drucken'};
// Frühere Adressen bleiben gültig
const ALT = {kategorien: ['methoden', 'kat'], landkarte: ['methoden', 'phase'], suche: ['methoden', 'az']};
let view = 'start', grp = 'phase', frage = 0, toolsOn = false, ergOn = false, panelId = null, sideOn = false;
const main = document.getElementById('main'), nav = document.getElementById('nav'), qi = document.getElementById('q');
const NM = M.filter(m => !isTool(m)), TL = M.filter(isTool);
const LET = {verstehen: 'V', ermitteln: 'E', spezifizieren: 'S', bewerten: 'B', planen: 'P', absichern: 'A', werkzeug: 'W'};
const STAT = {entwurf: 'Entwurf, nicht geprüft', geprueft: 'Geprüft', veroeffentlicht: 'Veröffentlicht'};
const byNr = (a, b) => a.nr.localeCompare(b.nr), byName = (a, b) => plain(a.n).localeCompare(plain(b.n), 'de');
const pv = k => `style="--cc:var(--p-${k});--cf:var(--pf-${k});--ct:var(--pt-${k})"`;
const badge = (k, xl) => `<span class="rb${xl ? ' xl' : ''}" aria-hidden="true">${LET[k]}</span>`;

function readHash() {
  let h = ''; try { h = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
  if (BY[h]) return {m: h};
  if (VIEWS[h]) return {v: h};
  if (ALT[h]) return {v: ALT[h][0], g: ALT[h][1]};
  return {};
}
// Scrollstand je Ansicht merken, damit «Zurück» aus einer Methode an die gleiche Stelle führt
const SCROLL = {};
let shown = '';
function go(h) { if (location.hash.slice(1) === h) return render(); try { location.hash = h; } catch (e) { render(); } }
function renderNav(cur) {
  nav.innerHTML = Object.entries(VIEWS).map(([k, n]) => `<a href="#${k}"${cur === k ? ' aria-current="page"' : ''}>${n}${k === 'karten' && KS.sel.size ? `<span class="cnt" aria-label="${KS.sel.size} ausgewählt">${KS.sel.size}</span>` : ''}</a>`).join('');
}
// Register: sechs Phasen mit dem Buchstaben der Kartennummer. on = Set der aktiven Phasen
function register(on) {
  const one = on.size === 1 ? [...on][0] : '';
  return `<div class="reg" role="group" aria-label="Phasen"${one ? ` style="--rc:var(--p-${one})"` : ''}>${PH.map(p => `<button ${pv(p.k)} data-reg="${p.k}" aria-pressed="${on.has(p.k)}" aria-label="${p.n}, ${NM.filter(m => m.ph === p.k).length} Methoden">${badge(p.k)}<span>${p.n}</span><small>${NM.filter(m => m.ph === p.k).length}</small></button>`).join('')}</div>`;
}
const cardHtml = m => {
  const sn = F.q ? snippet(SR.get(m.id)) : null;
  return `<button class="card" ${cc(m)} data-m="${m.id}"><span class="no">${icon(m.f, phk(m), 16)}${m.nr}</span><h3>${F.q ? hl(plain(m.n)) : esc(plain(m.n))}</h3><p>${sn ? `<span class="found">${sn.n}:</span> ${sn.h}` : esc(m.kt)}</p><span class="ft">${isTool(m) ? esc(m.t) : esc(m.aufwand) + ' · ' + MODE[m.m].toLowerCase()}</span></button>`;
};

/* Start */
function vStart() {
  const lf = FRAGEN.map(([ph, q, t, ids], i) => `<button ${pv(ph)} data-lf="${i}" aria-expanded="${i === frage}">${badge(ph)}${esc(q)}</button>${i === frage ? `<div class="lfp" ${pv(ph)}><p>${esc(t)}</p><ol>${ids.map(id => `<li>${cardHtml(BY[id])}</li>`).join('')}</ol></div>` : ''}`).join('');
  return `<section class="hero"><div class="in"><h1>Welche Methode passt gerade?</h1>
    <p class="sub">${NM.length} Methoden für Requirements Engineering und Business Analyse, klassisch und agil. Wähle die Frage, vor der du stehst.</p>
    <div class="lf">${lf}</div></div></section>
  <div class="in">
    <section class="blk"><h2 class="h2">Sechs Phasen, ein Register</h2><p class="sub">Der Buchstabe zeigt die Phase. Er steht auch auf jeder Karte, zum Beispiel ${esc(BY['user-stories'].nr)} für User Stories.</p>
      <div class="board">${PH.map(p => { const a = NM.filter(m => m.ph === p.k), top = a.slice().sort((x, y) => DEG[y.id] - DEG[x.id]).slice(0, 5); return `<section class="bcol" ${pv(p.k)}>${badge(p.k, 1)}<h3>${p.n}</h3><p>${PZ[p.k]}</p><ul>${top.map(m => `<li><button data-m="${m.id}">${esc(plain(m.n))}</button></li>`).join('')}</ul><button class="lk" data-reg="${p.k}">Alle ${a.length} Methoden</button></section>`; }).join('')}</div></section>
    <section class="blk"><h2 class="h2">Lernpfade</h2><p class="sub">Vier Abfolgen von der ersten bis zur letzten Methode.</p>
      <div class="pfs">${PFADE.map((p, i) => `<div class="pf"><div><h3>${esc(p.n)}</h3><p>${esc(p.d)}</p><button class="lk" data-path="${i}">Auf der Landkarte zeigen</button></div><ol>${p.s.map(id => `<li>${chip(id)}</li>`).join('')}</ol></div>`).join('')}</div></section>
    <div class="blk duo"><section><h2 class="h2">Karten für den Workshop</h2><p class="sub">Jede Methode gibt es als Karte mit Vorder- und Rückseite, 8 Stück pro A4-Blatt. Ein Set legt die passenden Karten in die Druckauswahl.</p><div class="fg">${SETS.map(s => `<button class="pill" data-setgo="${s.id}">${esc(s.n)}</button>`).join('')}</div></section>
      <section><h2 class="h2">Zusammenhänge entdecken</h2><p class="sub">Die Wissenslandkarte zeigt, welche Methode auf welche folgt, was sich ergänzt und welche Werkzeuge helfen.</p><div class="fg"><a class="btn" href="#karte">Landkarte öffnen</a></div></section></div>
  </div>`;
}

/* Methoden: eine Liste, drei Gliederungen */
function vMethoden() {
  const res = M.filter(pass);
  const cnt = f => M.filter(f).length;
  const box = (attr, val, on, txt, n) => `<label><input type="checkbox" ${attr}="${val}"${on ? ' checked' : ''}>${txt}<small>${n}</small></label>`;
  const side = `<div class="side${sideOn ? ' open' : ''}" id="side">
    <fieldset><legend>Wie viel Zeit hast du?</legend>${Object.entries(ZEIT).map(([k, n]) => box('data-fz', k, F.zeit.has(k), n, NM.filter(m => zeit(m) === k).length)).join('')}</fieldset>
    <fieldset><legend>Wie arbeitet ihr?</legend>${[['alle', 'Egal'], ['klassisch', 'Klassisch'], ['agil', 'Agil']].map(([k, n]) => `<label><input type="radio" name="fm" data-fm="${k}"${F.mode === k ? ' checked' : ''}>${n}<small>${k === 'alle' ? M.length : cnt(m => m.m === k || m.m === 'beide')}</small></label>`).join('')}</fieldset>
    <fieldset><legend>Was suchst du?</legend>${Object.keys(FORMS).map(f => box('data-ff', f, F.form.has(f), icon(f, 'werkzeug', 18) + FORMS[f].split(' ')[0], cnt(m => m.f === f))).join('')}</fieldset>
    ${filtered() ? `<div><button class="pill" data-reset>Filter zurücksetzen</button></div>` : ''}</div>`;
  let body;
  const list = a => `<div class="list">${a.map(cardHtml).join('')}</div>`;
  const group = (h, d, a, b, st) => a.length ? `<section class="grp" ${st || ''}><div class="gh">${b || ''}<div><h2>${h}</h2>${d ? `<p>${d}</p>` : ''}</div></div>${list(a)}</section>` : '';
  if (!res.length) body = `<p class="empty">Nichts passt zu dieser Auswahl. Filter lockern oder anderes Wort suchen.</p>`;
  else if (F.q) body = list(res.sort((x, y) => SR.get(y.id).score - SR.get(x.id).score));
  else if (grp === 'az') body = list(res.sort(byName));
  else if (grp === 'kat') body = CATS.map(c => group(c.n, c.d, res.filter(m => m.c === c.k).sort(byName))).join('');
  else body = PH.map(p => group(p.n, PZ[p.k], res.filter(m => phk(m) === p.k).sort(byNr), badge(p.k, 1), pv(p.k))).join('') + group('Werkzeuge', 'Software, die Methoden unterstützt', res.filter(isTool).sort(byNr), badge('werkzeug', 1), pv('werkzeug'));
  return `<div class="in"><div class="ph1"><h1>Methoden</h1></div>${register(F.ph)}
  <div class="mg">${side}<div><div class="mtop"><b role="status">${F.q ? `${res.length} Treffer für «${esc(F.q)}»` : filtered() ? `${res.length} von ${M.length} Einträgen` : `${NM.length} Methoden und ${TL.length} Werkzeuge`}</b>
    <div class="fg"><button class="pill fopen" data-side aria-expanded="${sideOn}" aria-controls="side">Filter</button>${F.q ? '<button class="pill" data-reset>Suche aufheben</button>' : `<div class="seg" role="group" aria-label="Gliederung">${[['phase', 'Phase'], ['kat', 'Kategorie'], ['az', 'A bis Z']].map(([k, n]) => `<button data-grp="${k}" aria-pressed="${grp === k}">${n}</button>`).join('')}</div>`}</div></div>${body}</div></div></div>`;
}

/* Wissenslandkarte */
function vKarte() {
  const n = NM.filter(pass).length, pill = (attr, val, on, txt) => `<button class="pill" aria-pressed="${on}" ${attr}="${val}">${txt}</button>`;
  return `<div class="in"><div class="ph1"><h1>Wissenslandkarte</h1><p>Farbe zeigt die Phase, Form den Typ. Stark vernetzte Methoden liegen in der Mitte.</p></div>${register(F.ph)}
  <div class="maptools"><button class="pill" aria-pressed="${toolsOn}" data-tools>Werkzeuge</button><button class="pill" aria-pressed="${ergOn}" data-erg>Ergänzt-Linien</button><span class="sp"></span>
    <button class="pill" data-z="in" aria-label="Vergrössern">+</button><button class="pill" data-z="out" aria-label="Verkleinern">−</button><button class="pill" data-z="fit">Einpassen</button><button class="pill" data-z="reset">Neu anordnen</button></div>
  <div class="mapgrid"><div id="graph" class="graph"></div><aside id="panel" class="panel"></aside></div>
  <p class="hint">${filtered() ? `${n} von ${NM.length} Methoden passen, die übrigen sind abgeblendet. ` : ''}Antippen wählt, Doppelklick öffnet, Ziehen verschiebt. Zoom mit Strg und Mausrad oder zwei Fingern.</p>
  <div class="legend"><div class="lg"><span class="lbl">Typ</span>${['methode', 'artefakt', 'modell', 'meeting', 'werkzeug'].map(f => `<span class="leg">${icon(f, 'werkzeug', 18)}${FORMS[f]}</span>`).join('')}</div></div>
  <div class="filters"><div class="fg"><span class="lbl">Hervorheben</span>${['methode', 'artefakt', 'modell', 'meeting'].map(f => pill('data-ff', f, F.form.has(f), FORMS[f].split(' ')[0])).join('')}${['klassisch', 'agil'].map(x => pill('data-fm', x, F.mode === x, MODE[x])).join('')}${filtered() ? '<button class="pill" data-reset>Zurücksetzen</button>' : ''}</div>
  <div class="fg"><span class="lbl">Lernpfad</span>${PFADE.map((p, i) => `<button class="pill" data-path="${i}">${esc(p.n)}</button>`).join('')}</div></div></div>`;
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

/* Methodenseite */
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
// Weg: was davor und danach kommt, dazwischen diese Methode
function way(m) {
  const g = Object.fromEntries(einordnung(m).map(x => [x.k, x.a])), side = (a, none) => a ? `<div class="chips">${a.map(x => chip(x[0])).join('')}</div>` : `<small>${none}</small>`;
  return `<section class="way" aria-label="Einordnung"><div><h2>Davor</h2>${side(g.vorher, 'Hier kann ein Vorhaben beginnen.')}</div><i class="ar"></i><div class="now">${icon(m.f, phk(m), 26)}<b>${esc(plain(m.n))}</b></div><i class="ar"></i><div><h2>Danach</h2>${side(g.danach, 'Hier endet der Weg im Katalog.')}</div></section>`;
}
const kaddTxt = id => KS.sel.has(id) ? 'In der Druckauswahl ✓' : 'Karte zur Druckauswahl';
function vDetail(id) {
  const m = BY[id], t = isTool(m), nb = NB[id];
  const g = !t && m.vis && VIS[m.vis] ? VIS[m.vis]() : (typeof KV !== 'undefined' && KV[m.id] ? KV[m.id]() : '');
  const li = a => `<ul class="rules">${a.map(s => `<li>${esc(s)}</li>`).join('')}</ul>`;
  const S = [], sec = (k, h, b) => S.push([k, h, b]);
  sec('wofuer', 'Wofür', `<p class="prose">${esc(m.zw)}</p>`);
  sec('wann', 'Wann einsetzen', `<div class="two"><div class="box yes"><h3>Sinnvoll</h3>${li(m.wa)}</div><div class="box no"><h3>Besser nicht</h3>${li(m.wn.map(noThen))}</div></div>`);
  if (!t) sec('vorbereitung', 'Vorbereitung und Material', li(m.vb));
  sec('ablauf', t ? 'Einsatz' : 'Ablauf', t ? li(m.ab) : `<ol class="steps">${m.ab.map(s => `<li><span>${esc(s)}</span></li>`).join('')}</ol>`);
  sec('regeln', t ? 'Grenzen' : 'Regeln', li(m.re));
  if (m.bsp) sec('beispiel', 'Beispiel', `<div class="box ex"><h3>${esc(m.bsp.t)}</h3><p>${esc(m.bsp.x)}</p></div>`);
  if (!t) { sec('praxis', 'In der Praxis', `<p class="prose">${esc(m.pr)}</p>`); sec('empfehlung', 'Empfehlung', `<p class="prose">${esc(m.em)}</p>`);
    sec('austausch', 'Du brauchst und du erhältst', `<div id="iosec">${ioBlock(m, ioMode)}</div>`); }
  if (t) sec('methoden', 'Unterstützte Methoden', `<div class="fg">${nb.unterstuetzt.map(x => chip(x[0])).join('')}</div>`);
  if (m.nr) sec('karte', 'Karte', `<div class="pair"><figure>${Cards.front(m)}<figcaption>Vorderseite</figcaption></figure><figure>${Cards.back(m)}<figcaption>Rückseite</figcaption></figure></div>`);
  sec('quellen', 'Quellen', `<ul class="src">${m.qu.map(q => `<li>${esc(q)}</li>`).join('')}</ul><p class="hint">Autor, Titel und Jahr wurden im Dezember 2026 mit Verlags- und Katalogeinträgen abgeglichen, einzelne Angaben sind noch offen. Kapitel und Inhalte sind nicht geprüft.</p>`);
  const alt = nb.alternative.length && !t ? einordnung(m).find(x => x.k === 'alternative').a : [];
  const mates = (t ? TL : NM.filter(x => x.ph === m.ph)).slice().sort(byNr), i = mates.indexOf(m), pn = (x, l) => x ? `<button data-m="${x.id}"><small>${l} ${x.nr}</small><b>${esc(plain(x.n))}</b></button>` : '<span></span>';
  const facts = t ? [['Art', m.t], ['Unterstützt', m.sp.length + ' Methoden'], ['Status', STAT[m.s]]] : [['Aufwand', m.aufwand], ['Vorgehen', MODE[m.m]], ['Typ', m.t], ['Status', STAT[m.s]]];
  return `<div class="in" ${cc(m)}>${register(new Set(t ? [] : [m.ph]))}
  <nav class="crumb" aria-label="Pfad"><button class="lk" data-v="methoden">Methoden</button><span aria-hidden="true">/</span><button class="lk" ${t ? 'data-tl' : `data-reg="${m.ph}"`}>${t ? 'Werkzeuge' : PHN[m.ph]}</button><span aria-hidden="true">/</span><span aria-current="page">${esc(plain(m.n))}</span></nav>
  <header class="dh${g ? '' : ' solo'}"><div><span class="no">${icon(m.f, phk(m), 18)}${m.nr} · ${FORMS[m.f]}</span><h1>${esc(plain(m.n))}</h1><p class="lead">${esc(m.k)}</p>
    <div class="fg">${m.nr ? `<button class="btn pri" aria-pressed="${KS.sel.has(m.id)}" data-kadd="${m.id}">${kaddTxt(m.id)}</button>` : ''}<button class="btn" data-fs="${m.id}">Factsheet drucken (A4)</button><button class="btn" data-show="${m.id}">Auf der Landkarte</button></div></div>
    ${g ? `<div class="vis">${g}</div>` : ''}</header>
  <dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  ${t ? '' : way(m)}
  <div class="dg"><div>${S.map(([k, h, b]) => `<section class="sec" id="s-${k}"><h2>${h}</h2>${b}</section>`).join('')}<nav class="pn" aria-label="Blättern">${pn(mates[i - 1], 'Zurück zu')}${pn(mates[i + 1], 'Weiter zu')}</nav></div>
  <aside><nav class="toc" aria-label="Auf dieser Seite"><h2>Auf dieser Seite</h2><ol>${S.map(([k, h]) => `<li><button data-to="s-${k}">${h}</button></li>`).join('')}</ol></nav>
    ${alt.length ? `<section class="alt"><h2>Alternativen</h2>${alt.map(([to, why]) => { const x = BY[to]; return `<button class="rl" ${cc(x)} data-m="${x.id}"><b>${icon(x.f, phk(x), 14)}${esc(plain(x.n))}</b>${why ? `<span>${esc(why)}</span>` : ''}</button>`; }).join('')}</section>` : ''}
    ${!t && m.tools.length ? `<section class="alt"><h2>Werkzeuge</h2><div class="tools">${m.tools.slice(0, 3).map(toolLink).join('')}</div></section>` : ''}
  </aside></div></div>`;
}
// Inhaltsverzeichnis folgt der Leseposition
let spy = null;
function mountToc() {
  if (spy) spy.disconnect(); spy = null;
  const b = [...document.querySelectorAll('[data-to]')]; if (!b.length || !window.IntersectionObserver) return;
  const vis = new Set(), mark = () => { const f = b.find(x => vis.has(x.dataset.to)); if (f) b.forEach(x => x === f ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current')); };
  spy = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? vis.add(e.target.id) : vis.delete(e.target.id)); mark(); }, {rootMargin: '-84px 0px -45% 0px'});
  b.forEach(x => spy.observe(document.getElementById(x.dataset.to)));
}

function render() {
  const h = readHash();
  if (h.v) view = h.v; else if (!h.m) view = 'start';
  if (h.g && shown !== 'methoden') grp = h.g;
  const key = h.m || view, same = key === shown;
  renderNav(h.m ? 'methoden' : view);
  Graph.unmount();
  main.innerHTML = h.m ? vDetail(h.m) : view === 'methoden' ? vMethoden() : view === 'karte' ? vKarte() : view === 'karten' ? vKarten() : vStart();
  document.title = (h.m ? plain(BY[h.m].n) + ' · ' : view === 'start' ? '' : VIEWS[view] + ' · ') + 'Methodenkatalog RE und BA';
  if (!h.m && view === 'karte') mountKarte();
  if (!h.m && view === 'karten') ksScale();
  mountToc();
  if (!same) { const from = shown; shown = key; window.scrollTo(0, BY[from] && !h.m ? SCROLL[key] || 0 : 0); }
}
window.addEventListener('scroll', () => { if (!BY[shown]) SCROLL[shown] = window.scrollY; }, {passive: true});
// Filter ändern: Ansicht neu zeichnen, Fokus auf dem bedienten Element behalten
function refilter() {
  const a = document.activeElement, at = a && main.contains(a) ? [...a.attributes].find(x => /^data-(f|reg|grp|side|tools|erg|lf)/.test(x.name)) : null;
  render();
  if (at) { const n = main.querySelector(`[${at.name}="${at.value}"]`); if (n) n.focus({preventScroll: true}); }
}
const flip = (set, v) => set.has(v) ? set.delete(v) : set.add(v);
document.addEventListener('click', e => {
  const t = e.target.closest('[data-m],[data-v],[data-reg],[data-ff],[data-fz],[data-fm],[data-reset],[data-tools],[data-erg],[data-z],[data-path],[data-show],[data-fs],[data-lf],[data-grp],[data-side],[data-iov],[data-to],[data-setgo],[data-tl],[data-skip]');
  if (!t) return;
  const d = t.dataset, has = x => t.hasAttribute(x);
  if (has('data-skip')) { e.preventDefault(); main.focus(); }
  else if (d.m) { if (e.target.closest('#panel') && !t.classList.contains('act')) { Graph.select(d.m); panelId = d.m; document.getElementById('panel').innerHTML = panelHtml(d.m); } else { if (t.tagName === 'A') e.preventDefault(); go(d.m); } }
  else if (d.v) go(d.v);
  else if (d.reg) { // auf Liste und Landkarte: Filter umschalten, sonst zur Phase springen
    if (!BY[shown] && (view === 'methoden' || view === 'karte')) { const only = F.ph.size === 1 && F.ph.has(d.reg); F.ph.clear(); if (!only) F.ph.add(d.reg); refilter(); }
    else { F.ph.clear(); F.form.clear(); F.zeit.clear(); F.mode = 'alle'; F.ph.add(d.reg); grp = 'phase'; SCROLL.methoden = 0; go('methoden'); }
  }
  else if (has('data-tl')) { F.ph.clear(); F.zeit.clear(); F.mode = 'alle'; F.form.clear(); F.form.add('werkzeug'); SCROLL.methoden = 0; go('methoden'); }
  else if (d.ff) { flip(F.form, d.ff); refilter(); }
  else if (d.fz) { flip(F.zeit, d.fz); refilter(); }
  else if (d.fm) { F.mode = F.mode === d.fm && view === 'karte' ? 'alle' : d.fm; refilter(); }
  else if (has('data-reset')) { setQuery(''); qi.value = ''; F.cat.clear(); F.ph.clear(); F.form.clear(); F.zeit.clear(); F.mode = 'alle'; refilter(); }
  else if (has('data-side')) { sideOn = !sideOn; refilter(); }
  else if (d.grp) { grp = d.grp; refilter(); }
  else if (d.lf) { frage = +d.lf; refilter(); }
  else if (d.iov) { ioMode = d.iov; document.getElementById('iosec').innerHTML = ioBlock(BY[shown], ioMode); document.querySelector(`[data-iov="${ioMode}"]`).focus(); }
  else if (d.to) { const el = document.getElementById(d.to); el.scrollIntoView({behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'}); }
  else if (has('data-erg')) { ergOn = !ergOn; refilter(); }
  else if (has('data-tools')) { toolsOn = !toolsOn; refilter(); }
  else if (d.z) ({in: Graph.zoomIn, out: Graph.zoomOut, fit: Graph.fit, reset: Graph.reset})[d.z]();
  else if (d.path !== undefined) { if (shown !== 'karte') { try { history.pushState(null, '', '#karte'); } catch (x) {} view = 'karte'; render(); } Graph.setPath(PFADE[+d.path].s); document.getElementById('graph').scrollIntoView({block: 'center'}); }
  else if (d.setgo) { SETS.find(s => s.id === d.setgo).s.forEach(id => KS.sel.add(id)); ksSave(); go('karten'); }
  else if (d.fs) ksPrint([{f: Factsheet.fit(BY[d.fs]), b: ''}]);
  else if (d.show) { panelId = d.show; if (isTool(BY[panelId])) toolsOn = true; go('karte'); }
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
  if ((view === 'karte' || view === 'methoden') && !readHash().m) refilter();
  if (open) openSug(res);
}
qi.addEventListener('input', () => { sugI = -1; runSearch(true); });
qi.addEventListener('focus', () => { if (F.q) runSearch(true); });
qi.addEventListener('keydown', e => {
  const n = sugIds.length;
  if (e.key === 'ArrowDown' && n) { e.preventDefault(); sugI = (sugI + 1) % n; }
  else if (e.key === 'ArrowUp' && n) { e.preventDefault(); sugI = (sugI - 1 + n) % n; }
  else if (e.key === 'Enter') { e.preventDefault(); if (sugI >= 0 && sugIds[sugI]) { const id = sugIds[sugI]; closeSug(); go(id); } else if (F.q) { closeSug(); go('methoden'); } return; }
  else if (e.key === 'Escape') { if (!sug.hidden) closeSug(); else { qi.value = ''; qi.blur(); runSearch(false); } return; }
  else return;
  sug.querySelectorAll('.sg[data-sg]').forEach((b, i) => b.setAttribute('aria-selected', i === sugI));
});
sug.addEventListener('mousedown', e => e.preventDefault());
document.addEventListener('click', e => {
  const t = e.target.closest('[data-sg],[data-sall]');
  if (t) { closeSug(); if (t.dataset.sg) go(t.dataset.sg); else { go('methoden'); } }
  else if (!e.target.closest('.search')) closeSug();
});
document.addEventListener('keydown', e => {
  if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test((e.target.tagName || '')) && !e.ctrlKey && !e.metaKey) { e.preventDefault(); qi.focus(); qi.select(); }
});
{ const n = M.filter(m => m.s === 'entwurf').length; document.getElementById('fstat').textContent = n === M.length ? 'Alle Einträge sind Entwürfe, fachlich noch nicht geprüft' : n ? `${n} Einträge sind noch Entwürfe` : ''; }
document.getElementById('foot').textContent = `${NM.length} Methoden, ${TL.length} Werkzeuge, ${M.filter(m => m.nr).length} Karten`;
window.addEventListener('hashchange', render);
render();
