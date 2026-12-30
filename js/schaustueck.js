// Zeichnet das Schaustück (ausgefülltes Beispiel) einer Methode. Daten: Feld sb = [Lage, Form, Inhalt, Gelungen weil] aus build.mjs, «!» am Anfang hebt hervor.
const Schau = (() => {
const h=s=>s[0]==='!'?`<mark>${esc(s.slice(1))}</mark>`:esc(s);
const Z={
 q:d=>`<div class="q">${d.map(([w,t],i)=>`<p class="${w===d[0][0]?'':'r'}"><b>${esc(w)}</b>${esc(t.replace(/^!/,''))}</p>`).join('')}</div>`,
 l:d=>`<ol class="l">${d.map(x=>`<li>${h(x)}</li>`).join('')}</ol>`,
 t:([k,...r])=>`<table><thead><tr>${k.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${r.map(z=>`<tr>${z.map(x=>`<td>${x?h(x):''}</td>`).join('')}</tr>`).join('')}</tbody></table>`,
 f:d=>`<dl>${d.map(([a,b])=>`<dt>${h(a)}</dt><dd>${h(b)}</dd>`).join('')}</dl>`,
 w:d=>`<ol class="wg">${d.map(x=>`<li class="${x[0]==='!'?'h ':''}${x[0]==='?'?'f':/^!?(Ja|Nein): /.test(x)?'n':''}">${esc(x.replace(/^[!?]/,''))}</li>`).join('')}</ol>`,
 m:d=>`<div class="vf">${d.map(([a,b])=>`<div><b>${esc(a)}</b>${b.map(h).join('<br>')}</div>`).join('')}</div>`,
 b:([r,k])=>`<div class="bm"><b class="r">${esc(r)}</b><ul>${k.map(([a,b])=>`<li><b>${h(a)}</b><ul>${b.map(x=>`<li>${h(x)}</li>`).join('')}</ul></li>`).join('')}</ul></div>`,
 c:d=>`<pre>${esc(d)}</pre>`,
 r:d=>`<ul class="bk">${d.map(([a,v,t])=>`<li><span>${esc(a)}</span><b>${esc(t)}</b><i style="--v:${v}%"></i></li>`).join('')}</ul>`,
 s:({a,m:n})=>`<div class="sq"><div class="a">${a.map(x=>`<span>${esc(x)}</span>`).join('')}</div>${n.map(([i,j,t])=>`<p><span class="${j<i?'b':''}" style="grid-column:${2*Math.min(i,j)+2}/${2*Math.max(i,j)+2}">${h(t)}</span></p>`).join('')}</div>`,
 o:({c,r})=>{const k=r.map(([a,b])=>`<span><b>${esc(a)}</b>${esc(b)}</span>`),n=r.length/2;return `<div class="st"><div>${k.slice(0,n).join('')}</div><b class="c">${esc(c)}</b><div>${k.slice(n).join('')}</div></div>`},
 k:({k,r})=>`<div class="kl">${k.map(([n,a])=>`<div><b>${esc(n)}</b>${a.map(x=>`<span>${esc(x)}</span>`).join('')}</div>`).join('')}</div><p class="kr">${r.map(esc).join('<br>')}</p>`,
 z:d=>`<ul class="zs">${d.map(([a,e,b])=>`<li><b>${esc(a)}</b><em>${h(e)}</em><b>${esc(b)}</b></li>`).join('')}</ul>`,
 d:d=>`<div class="hy">${d.map(x=>`<p class="${x[0]==='#'?'k':x[0]==='['?'bt':''}">${esc(x.replace(/^#/,'').replace(/^\[(.*)\]$/,'$1'))}</p>`).join('')}</div>`
};
const ARTEN = {bild: ['Ein Bild', 'wmbsokzd'], tabelle: ['Eine Tabelle', 't'], liste: ['Eine Liste', 'l'], text: ['Einen Text', 'fc'], zahl: ['Eine Zahl', 'r'], gespraech: ['Ein Gespräch', 'q']};
const html = m => `<div class="e">${Z[m.sb[1]](m.sb[2])}</div>`;
return {html, ARTEN, passt: (m, a) => ARTEN[a][1].includes(m.sb[1])};
})();
