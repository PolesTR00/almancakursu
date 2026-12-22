/* Ortak yardımcılar, kurs yükleme, kayıt, ses ve mikrofon. */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuf = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const day = (d = new Date()) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, 0) + "-" + String(d.getDate()).padStart(2, 0);
const dnum = () => { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const zz = ms => new Promise(r => setTimeout(r, ms));
const norm = s => s.replace(/İ/g, "i").toLowerCase().replace(/ı/g, "i").replace(/[.,!?;:…’'–]/g, "").replace(/ß/g, "ss").replace(/\s+/g, " ").trim();
const flat = s => norm(s).replace(/ae|ä/g, "a").replace(/oe|ö/g, "o").replace(/ue|ü/g, "u");

const SPK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 9v6h4l5 4V5L8 9zM16 9c1.500 1.700 1.500 4.300 0 6M18.500 6c3.300 3.500 3.300 8.500 0 12"/></svg>';
const MIC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/></svg>';
const TICK = '<span class="tick"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="3"><path d="M2 8l4 4 8-9"/></svg></span>';
const spk = t => `<button class="spk" data-say="${esc(t)}" aria-label="Dinle: ${esc(t)}">${SPK}</button>`;
const mic = t => canMic() ? `<button class="spk" data-mic="${esc(t)}" aria-label="Söyle: ${esc(t)}">${MIC}</button>` : "";
const artc = w => w.art === "pl" ? "die" : w.art;
const full = w => w.art ? `<span class="${artc(w)}">${artc(w)}</span> ${esc(w.w)}` : esc(w.w);
const plain = w => (w.art ? artc(w) + " " : "") + w.w;

let tt;
function toast(m) {
  const e = $("#toast"); e.textContent = m; e.hidden = false;
  clearTimeout(tt); tt = setTimeout(() => e.hidden = true, 4600);
}

/* ---------- Kayıt: yalnız bu cihazda, kurs başına ayrı ---------- */
const PRE = "almanca:", INT = [0, 1, 3, 7, 16, 35];
const rd = (k, d) => { try { return JSON.parse(localStorage.getItem(PRE + k)) || d; } catch { return d; } };
let warned = false;
const put = (k, v) => {
  try { localStorage.setItem(PRE + k, JSON.stringify(v)); }
  catch { if (!warned) { warned = true; toast("Bu tarayıcı kayda izin vermiyor; gizli sekmedeysen normal sekmede aç."); } }
};
const blank = () => ({ v: 1, cards: {}, steps: {}, days: {}, wr: {}, set: { cls: 0, pace: 1, kit: 0, t: 0 } });
function merge(a, b) {
  const o = JSON.parse(JSON.stringify(a));
  for (const k in b.cards || {}) if (!o.cards[k] || b.cards[k][2] > o.cards[k][2]) o.cards[k] = b.cards[k];
  for (const k in b.steps || {}) if (!o.steps[k] || b.steps[k][1] > o.steps[k][1]) o.steps[k] = b.steps[k];
  for (const k in b.wr || {}) if (!o.wr[k] || b.wr[k][1] > o.wr[k][1]) o.wr[k] = b.wr[k];
  for (const k in b.days || {}) o.days[k] = Math.max(o.days[k] || 0, b.days[k]);
  if ((b.set?.t || 0) > (o.set.t || 0)) o.set = { ...o.set, ...b.set };
  return o;
}
const save = () => put(C.id, S);

/* ---------- Kurs yükleme ---------- */
let G = { course: COURSES[0].id, ses: "auto", ...rd("ayar", {}) };
let C, S = blank(), LESSONS = [], LM = {}, WORDS = [], SEQ = [];
const script = src => new Promise((ok, no) => { const e = document.createElement("script"); e.src = src; e.onload = ok; e.onerror = no; document.head.append(e); });
async function loadCourse(id) {
  C = COURSES.find(c => c.id === id) || COURSES[0];
  if (!DATA[C.id]) for (const f of C.files) await script(`courses/${C.id}/${f}.js`);
  LESSONS = DATA[C.id].sort((a, b) => a.n - b.n);
  for (const L of LESSONS) L.w = L.w || L.words.trim().split("\n").map(r => {
    const [head, pl, tr, ex] = r.split("|"), m = head.match(/^(der|das|die|pl) (.+)$/), w = m ? m[2] : head;
    return { id: L.n + ":" + w, n: L.n, art: m ? m[1] : "", w, pl: pl || "", tr, ex: ex || "" };
  });
  LM = Object.fromEntries(LESSONS.map(L => [L.n, L]));
  WORDS = LESSONS.flatMap(L => L.w);
  SEQ = [...C.modules.flatMap(M => [...M.ls, "m" + M.m]), "son"];
  G.course = C.id; put("ayar", G);
  S = merge(blank(), rd(C.id, {}));
}

/* ---------- İlerleme ---------- */
const step = (n, k) => S.steps[n + k]?.[0] || 0, setStep = (n, k, v) => { S.steps[n + k] = [v, Date.now()]; save(); };
const passed = n => step(n, "x") >= 80, any = n => ["g", "w", "d", "s", "x", "b"].some(k => step(n, k));
const isL = u => typeof u === "number", modOf = u => C.modules.find(M => "m" + M.m === u);
const unit = () => SEQ.find(u => !passed(u)) || "son";
const cur = () => { const u = unit(); return isL(u) ? u : u === "son" ? LESSONS.at(-1).n : modOf(u).ls.at(-1); };
const upto = () => LESSONS.filter(L => L.n <= cur());
const uname = u => isL(u) ? `Lektion ${u}, ${LM[u].tr}` : u === "son" ? "Bitirme sınavı" : `Modul ${modOf(u).m} tekrarı`;
const dates = () => { const o = {}; let i = 0; for (const u of SEQ) if (!passed(u)) { if (u !== "son") i++; const d = new Date; d.setDate(d.getDate() + Math.max(0, Math.ceil(i / S.set.pace) - 1)); o[u] = d; } return o; };
const due = () => { const d = dnum(); return WORDS.filter(w => S.cards[w.id] && S.cards[w.id][1] <= d); };
const fresh = n => LM[n].w.filter(w => !S.cards[w.id]);
const count = () => { const k = day(); S.days[k] = (S.days[k] || 0) + 1; };
function grade(id, ok) {
  const c = S.cards[id] || [0, 0, 0], b = ok === 2 ? Math.min(5, c[0] + 1) : ok === 1 ? Math.max(1, c[0]) : 0;
  S.cards[id] = [b, dnum() + INT[b], Date.now()]; count(); save();
}

/* ---------- Ses: cihazın kendi Almanca sesi, internetsiz de çalışır ---------- */
const TTS = "speechSynthesis" in window;
let voices = [], listed = false;
function pickVoices() {
  if (!TTS) return;
  const all = speechSynthesis.getVoices(); listed = all.length > 0;
  voices = all.filter(v => /^de/i.test(v.lang)).sort((a, b) => b.localService - a.localService);
}
pickVoices(); if (TTS) speechSynthesis.addEventListener?.("voiceschanged", () => { pickVoices(); if (typeof drawVoices === "function") drawVoices(); });
const hasAudio = () => TTS && (voices.length > 0 || !listed);
function say(t, slow) {
  t = t.replace(/ …? ?/g, " ").replace(/\(.*?\)/g, "");
  if (!hasAudio()) { toast("Bu cihazda Almanca ses yok. Plan ayarındaki ses notuna bak."); return Promise.resolve(); }
  return new Promise(ok => {
    const u = new SpeechSynthesisUtterance(t), v = voices.find(x => x.name === G.ses) || voices[0];
    u.lang = v ? v.lang.replace("_", "-") : "de-DE"; if (v) u.voice = v; u.rate = slow ? .6 : .9;
    u.onend = u.onerror = ok; setTimeout(ok, 3000 + t.length * (slow ? 190 : 130));
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  });
}
let pl = 0;
async function playAll(ls) {
  const k = ++pl;
  for (let i = 0; i < ls.length; i++) {
    if (k !== pl) return;
    $$(".dl").forEach((e, j) => e.classList.toggle("on", j === i)); await say(ls[i][1]); await zz(300);
  }
  if (k === pl) $$(".dl").forEach(e => e.classList.remove("on"));
}

/* ---------- Mikrofon: tarayıcının konuşma tanıması, internet ister ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const canMic = () => !!SR && navigator.onLine;
function listen() {
  return new Promise((ok, no) => {
    const r = new SR(); r.lang = "de-DE"; r.interimResults = false; r.maxAlternatives = 3;
    r.onresult = e => ok([...e.results[0]].map(a => a.transcript)); r.onerror = e => no(e.error); r.onend = () => no("empty"); r.start();
  });
}
function compare(t, alts) {
  let best = null;
  for (const a of alts) {
    const h = norm(a).split(" "), m = t.split(/\s+/).filter(w => norm(w)).map(w => { const i = h.indexOf(norm(w)); if (i >= 0) h.splice(i, 1); return [w, i >= 0]; });
    const r = m.filter(x => x[1]).length / m.length; if (!best || r > best.r) best = { r, m, a };
  }
  return best;
}
async function hear(t) {
  try { speechSynthesis?.cancel(); } catch {}
  try {
    const b = compare(t, await listen());
    return `<p class="heard">${b.r === 1 ? "<b>Tam anlaşıldı.</b>" : b.m.map(([w, ok]) => ok ? esc(w) : `<u>${esc(w)}</u>`).join(" ")}<span class="sm mut">Duyulan: ${esc(b.a)}${b.r < 1 ? ". Altı çizili kelimeler anlaşılmadı." : ""}</span></p>`;
  } catch (e) {
    return `<p class="heard sm">${e === "not-allowed" || e === "service-not-allowed" ? "Mikrofona izin verilmedi. Tarayıcı ayarından izin verebilirsin." : e === "network" ? "Konuşma kontrolü internet ister." : "Ses duyulmadı. Düğmeye basıp hemen konuş."}</p>`;
  }
}
