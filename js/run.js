/* Soru üretimi ve tam ekran alıştırma akışı. */

/* ---------- Sayı ve saat ---------- */
const EIN = ["null", "eins", "zwei", "drei", "vier", "fünf", "sechs", "sieben", "acht", "neun", "zehn", "elf", "zwölf", "dreizehn", "vierzehn", "fünfzehn", "sechzehn", "siebzehn", "achtzehn", "neunzehn"];
const ZEHN = ["", "", "zwanzig", "dreißig", "vierzig", "fünfzig", "sechzig", "siebzig", "achtzig", "neunzig"];
function num(n, end = true) {
  if (n < 20) return n === 1 && !end ? "ein" : EIN[n];
  if (n < 100) return (n % 10 ? (n % 10 === 1 ? "ein" : EIN[n % 10]) + "und" : "") + ZEHN[n / 10 | 0];
  if (n < 1000) return (n < 200 ? "" : num(n / 100 | 0, false)) + "hundert" + (n % 100 ? num(n % 100) : "");
  return (n < 2000 ? "" : num(n / 1000 | 0, false)) + "tausend" + (n % 1000 ? num(n % 1000) : "");
}
function clock(h, m) {
  const H = x => EIN[(x + 11) % 12 + 1], n = H(h + 1), c = H(h);
  return m === 0 ? (c === "eins" ? "ein" : c) + " Uhr" : m < 15 ? `${EIN[m]} nach ${c}` : m === 15 ? `Viertel nach ${c}` : m === 20 ? `zwanzig nach ${c}` : m === 25 ? `fünf vor halb ${n}`
    : m === 30 ? `halb ${n}` : m === 35 ? `fünf nach halb ${n}` : m === 40 ? `zwanzig vor ${n}` : m === 45 ? `Viertel vor ${n}` : `${EIN[60 - m]} vor ${n}`;
}
const face = (h, m) => {
  const p = (a, r) => [60 + r * Math.sin(a), 60 - r * Math.cos(a)].map(x => x.toFixed(1)).join(" "), t = Math.PI * 2;
  return `<svg viewBox="0 0 120 120" width="190" height="190" style="display:block;margin:0 auto 18px" role="img" aria-label="Saat kadranı"><circle cx="60" cy="60" r="56" fill="var(--sig)"/><circle cx="60" cy="60" r="50" fill="#fff"/>${[...Array(12)].map((_, i) => `<path d="M${p(t * i / 12, 46)}L${p(t * i / 12, i % 3 ? 42 : 37)}" stroke="#17150e" stroke-width="${i % 3 ? 2 : 4}"/>`).join("")}<path d="M60 60L${p(t * (h % 12 + m / 60) / 12, 25)}" stroke="#17150e" stroke-width="6" stroke-linecap="round"/><path d="M60 60L${p(t * m / 60, 39)}" stroke="#17150e" stroke-width="4" stroke-linecap="round"/><circle cx="60" cy="60" r="4" fill="#c71f37"/></svg>`;
};

/* ---------- Sorular ---------- */
const isN = w => /^(der|das|die)$/.test(w.art);
const qArt = w => ({ k: "art", w, id: w.id });
const qEar = (t, tr) => ({ k: "w", ear: t, q: "Duyduğunu yaz", a: [t], tr });
const qWord = w => ({ k: "w", q: w.tr, hint: w.art ? "Artikeliyle birlikte yaz" : "Almancasını yaz", a: [plain(w)], id: w.id, n: w.ex });
const qMean = (w, pool) => ({ k: "c", q: plain(w), sayq: 1, o: [w.tr, ...shuf(pool.filter(x => x.tr !== w.tr)).slice(0, 2).map(x => x.tr)], n: w.ex, id: w.id, tr: 1 });
const conv = e => e[0] === "c" ? { k: "c", q: e[1], o: e[2].split("|"), n: e[3] }
  : e[0] === "o" ? { k: "o", q: e[1], s: e[2], alt: (e[3] || "").split("|").filter(Boolean), n: e[4] }
  : { k: "w", q: e[1], hint: "Almancasını yaz", a: e[2].split("|"), n: e[3] };
const qNum = max => {
  const n = max > 1000 && Math.random() < .4 ? (1 + Math.random() * (max / 50 | 0) | 0) * 50 : 1 + Math.random() * max | 0;
  return hasAudio() ? { k: "num", say: num(n), q: "Duyduğun sayıyı rakamla yaz", a: String(n) } : { k: "num", q: num(n), a: String(n) };
};
const qClk = () => {
  const h = 1 + Math.random() * 12 | 0, m = (Math.random() * 12 | 0) * 5, r = clock(h, m), o = new Set;
  for (const [a, b] of shuf([[h + 11, m], [h, (60 - m) % 60], [h + 1, m], [h, (m + 30) % 60], [h + 2, m]])) { const x = clock((a + 11) % 12 + 1, b); if (x !== r) o.add(x); }
  return { k: "c", html: face(h, m), q: "Wie spät ist es?", o: [r, ...[...o].slice(0, 2)], n: `${h}.${String(m).padStart(2, 0)} = ${r}` };
};
function lessonQuiz(n) {
  const L = LM[n], extra = [...shuf(L.w.filter(isN)).slice(0, 4).map(qArt), ...shuf(L.w).slice(0, 2).map(qWord),
    ...(hasAudio() ? shuf(L.phr.filter(p => p[0].length < 34)).slice(0, 2).map(p => qEar(p[0], p[1])) : []),
    ...(L.extra || []).map(x => x === "clock" ? qClk() : qNum(+x))], h = L.ex.map(conv);
  return [...shuf(h.filter(x => x.k === "c")), ...shuf([...h.filter(x => x.k !== "c"), ...extra])];
}
const bigTest = (ls, a, b, c, d) => {
  const ws = ls.flatMap(n => LM[n].w);
  return shuf([...ls.flatMap(n => shuf(LM[n].ex).slice(0, a).map(conv)), ...shuf(ws.filter(isN)).slice(0, b).map(qArt), ...shuf(ws).slice(0, c).map(qWord),
    ...ls.flatMap(n => d && hasAudio() ? shuf(LM[n].phr.filter(p => p[0].length < 36)).slice(0, d).map(p => qEar(p[0], p[1])) : [])]);
};

/* ---------- Alıştırma ekranı ---------- */
let R = null;
function start(items, o = {}) {
  if (!items.length) return toast("Burada henüz çalışacak bir şey yok.");
  pl++; R = { items: [...items], i: 0, tot: items.filter(q => q.k !== "info").length, first: 0, done: 0, miss: [], o };
  $("#run").hidden = false; document.body.style.overflow = "hidden"; history.pushState({ V, les, r: 1 }, ""); next();
}
function endRun() { // geri tuşu ya da kapat düğmesi
  pl++; const a = R?.after; $("#run").hidden = true; document.body.style.overflow = ""; R = null; if (TTS) speechSynthesis.cancel(); draw(); a && a();
}
const closeRun = after => { if (R) R.after = after; history.back(); };

function next() {
  pl++; const F = $("#foot"), B = $("#body"); F.className = ""; F.innerHTML = ""; B.scrollTop = 0;
  $("#bar i").style.width = 100 * R.done / R.items.length + "%"; $("#say").textContent = Math.min(R.i + 1, R.items.length) + " / " + R.items.length;
  if (R.i >= R.items.length) return finish();
  const q = R.items[R.i];
  ({ info: showInfo, card: showCard, art: showArt, c: showChoice, o: showOrder, w: showWrite, num: showWrite })[q.k](q, B, F);
}
function showInfo(q, B, F) {
  B.innerHTML = q.html; F.innerHTML = '<button class="btn wide">' + (q.btn || "Anladım") + "</button>";
  F.querySelector("button").onclick = () => { q.end && q.end(); R.done++; R.i++; next(); }; q.init && q.init();
}
function showArt(q, B) {
  B.innerHTML = `<p class="mut">Artikeli hangisi?</p><p class="q" style="font-size:34px">${esc(q.w.w)}</p><p class="mut" style="margin:-12px 0 24px">${esc(q.w.tr)}</p><div class="three"><button class="der">der</button><button class="das">das</button><button class="die">die</button></div>`;
  $$(".three button").forEach(b => b.onclick = () => {
    const ok = b.textContent === q.w.art; $$(".three button").forEach(x => { x.disabled = true; x.classList.toggle("fade", x.textContent !== q.w.art); });
    say(plain(q.w)); verdict(ok, plain(q.w) + (q.w.pl ? `, die ${q.w.pl}` : ""), q.w.ex);
  });
}
function showChoice(q, B) {
  const o = shuf(q.o);
  B.innerHTML = (q.html || "") + `<div class="row" style="align-items:start"><p class="q grow">${esc(q.q)}</p>${q.sayq ? spk(q.q) : ""}</div><div class="opt">${o.map(x => `<button>${esc(x)}</button>`).join("")}</div>`;
  if (q.sayq && hasAudio()) say(q.q);
  $$(".opt button").forEach((b, i) => b.onclick = () => {
    const ok = o[i] === q.o[0]; $$(".opt button").forEach((x, j) => { x.disabled = true; if (o[j] === q.o[0]) x.className = "r"; }); if (!ok) b.className = "f";
    let f = q.o[0];
    if (/___/.test(q.q)) { const p = q.o[0].split(" … "); let c = 0; f = q.q.replace(/___/g, () => p[c++] ?? p[0]).replace(/ ?\([^)]*\)/g, ""); say(f); }
    verdict(ok, f, q.n);
  });
}
function showOrder(q, B, F) {
  const keep = q.s[0] === "~", s = q.s.replace(/^~/, ""), words = s.replace(/[.?!]$/, "").split(" ");
  if (!keep) words[0] = words[0][0].toLowerCase() + words[0].slice(1);
  let pool = shuf(words.map((w, i) => ({ w, i }))), ans = [], lock = false;
  B.innerHTML = `<p class="mut">Cümleyi kur</p><p class="q">${esc(q.q)}</p><div class="tiles ans" aria-label="Cevabın"></div><div class="tiles pool" aria-label="Kelimeler"></div>`;
  F.innerHTML = '<button class="btn wide" disabled>Kontrol et</button>';
  const paint = () => {
    for (const [el, a, b] of [[$(".ans"), ans, pool], [$(".pool"), pool, ans]]) {
      el.innerHTML = a.map(x => `<button>${esc(x.w)}</button>`).join("");
      [...el.children].forEach((e, i) => e.onclick = () => { if (lock) return; b.push(...a.splice(i, 1)); paint(); });
    }
    F.querySelector("button").disabled = pool.length > 0;
  };
  paint();
  F.querySelector("button").onclick = () => { lock = true; const g = norm(ans.map(x => x.w).join(" ")); const ok = [s, ...q.alt].some(x => norm(x) === g); say(s); verdict(ok, s, q.n); };
}
const KEYS = '<div class="keys">' + ["ä", "ö", "ü", "ß"].map(c => `<button type="button">${c}</button>`).join("") + "</div>";
const bindKeys = T => $$(".keys button").forEach(b => b.onclick = () => { const s = T.selectionStart ?? T.value.length; T.setRangeText(b.textContent, s, T.selectionEnd ?? s, "end"); T.dispatchEvent(new Event("input")); T.focus(); });
function showWrite(q, B, F) {
  const isNum = q.k === "num", au = q.ear || q.say;
  B.innerHTML = `<p class="mut">${esc(q.hint || (au ? "Dinle" : "Rakamla yaz"))}</p><p class="q">${esc(q.q)}</p>${au ? `<div class="row" style="margin-bottom:16px"><button class="btn sig" id="d1">Dinle</button><button class="btn line" id="d2">Yavaş dinle</button></div>` : ""}<input class="in" id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" ${isNum ? 'inputmode="numeric"' : 'lang="de"'} aria-label="Cevabın">${isNum ? "" : KEYS}`;
  F.innerHTML = '<div class="row"><button class="btn line" id="pas">Bilmiyorum</button><button class="btn grow" id="chk">Kontrol et</button></div>';
  const I = $("#ans"); bindKeys(I);
  if (au) { $("#d1").onclick = () => say(au); $("#d2").onclick = () => say(au, 1); say(au); }
  const go = pas => {
    if (I.disabled) return; const v = I.value; if (!pas && !v.trim()) return I.focus(); I.disabled = true;
    if (isNum) return verdict(!pas && v.replace(/\D/g, "") === q.a, q.a + " = " + (q.say || q.q), "");
    const hit = q.a.find(x => norm(x) === norm(v)), near = !hit && q.a.find(x => flat(x) === flat(v)); if (!q.ear) say(hit || near || q.a[0]);
    const caps = hit && hit.replace(/[.,!?]/g, "") !== v.trim().replace(/[.,!?]/g, "").replace(/\s+/g, " ");
    verdict(!pas && !!(hit || near), hit || near || q.a[0], [near ? "ä, ö, ü harflerine dikkat: anlamı değiştirebilir." : caps ? "Yazılışa bak: isimler ve cümle başı büyük harfle yazılır." : "", q.n, q.tr].filter(Boolean).join(" "));
  };
  $("#chk").onclick = () => go(); $("#pas").onclick = () => go(1);
  I.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); go(); } };
  if (matchMedia("(hover:hover)").matches) I.focus();
}
function verdict(ok, ans, note) {
  const q = R.items[R.i], F = $("#foot"); count();
  if (!q.re) { if (ok) R.first++; else R.miss.push(q.tr === 1 ? q.q + " " + ans : ans); }
  if (q.id && S.cards[q.id] && !ok) grade(q.id, 0); else save();
  if (!ok && (q.re || 0) < 2) R.items.push({ ...q, re: (q.re || 0) + 1 });
  R.done++; F.className = ok ? "ok" : "no";
  F.innerHTML = `<div class="row"><div class="grow"><b>${ok ? "Doğru" : "Doğrusu"}</b><p style="font-size:18px">${esc(ans)}</p>${note ? `<p class="sm">${esc(note)}</p>` : ""}</div>${q.tr === 1 ? "" : spk(ans.replace(/^\d+ = /, ""))}</div><button class="btn wide" id="nx" style="margin-top:12px">Devam</button>`;
  $("#nx").onclick = () => { R.i++; next(); }; $("#nx").focus({ preventScroll: true });
}
function showCard(q, B, F) {
  const w = q.w; B.innerHTML = `<div class="card"><p class="mut">Almancasını yüksek sesle söyle</p><p class="big">${esc(w.tr)}</p></div>`; F.innerHTML = '<button class="btn wide" id="gos">Göster</button>';
  $("#gos").onclick = () => {
    say(plain(w));
    B.innerHTML = `<div class="card"><p class="mut">${esc(w.tr)}</p><div class="row"><p class="big">${full(w)}</p>${spk(plain(w))}</div>${w.pl ? `<p>çoğul: <span class="die">die</span> ${esc(w.pl)}</p>` : ""}<div class="row"><p style="font-size:18px">${esc(w.ex)}</p>${spk(w.ex)}</div></div>`;
    F.innerHTML = '<div class="row"><button class="btn line grow" data-g="0">Bilemedim</button><button class="btn line grow" data-g="1">Zor</button><button class="btn sig grow" data-g="2">Bildim</button></div>';
    $$("[data-g]").forEach(b => b.onclick = () => { const g = +b.dataset.g; grade(w.id, g); if (!q.re && g) R.first++; if (!g && (q.re || 0) < 3) R.items.push({ ...q, re: (q.re || 0) + 1 }); R.done++; R.i++; next(); });
  };
}
function finish() {
  const p = R.tot ? Math.round(100 * R.first / R.tot) : 100, m = R.o.done ? R.o.done(p) || "" : "", miss = [...new Set(R.miss)].slice(0, 8); $("#say").textContent = "";
  $("#body").innerHTML = `<div class="stack" style="padding-top:8vh"><h1>${R.tot ? `İlk denemede %${p}` : "Tamamlandı"}</h1><p style="font-size:18px">${esc(m || `${R.tot} sorudan ${R.first} tanesini ilk seferde bildin.`)}</p>${miss.length ? `<h3 style="margin-top:12px">Bunlara tekrar bak</h3>${miss.map(x => `<div class="wd"><b>${esc(x)}</b></div>`).join("")}` : ""}</div>`;
  $("#foot").innerHTML = '<button class="btn sig wide">Bitir</button>'; $("#foot button").onclick = () => closeRun(R.o.after);
}
