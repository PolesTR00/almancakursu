/* Ders adımları, ekranlar, kurulum ve başlatma. */
let V = "bugun", les = 0, range = 0, query = "", rl = 0;

/* ---------- Ders adımları ---------- */
const dlgHtml = (ls, hid) => `<div class="stack" style="gap:4px">${ls.map(x => `<div class="dl ${hid ? "hid" : ""}"><span class="sm mut">${esc(x[0])}</span><div class="row"><p class="grow" lang="de" style="font-size:18px;font-weight:600">${esc(x[1])}</p>${hid ? "" : spk(x[1])}</div>${hid ? "" : `<p class="sm mut">${esc(x[2])}</p>`}</div>`).join("")}</div>`;
const tbl = t => `<div class="scroll"><table><tr>${t[0].map(x => `<th>${esc(x)}</th>`).join("")}</tr>${t.slice(1).map(r => `<tr>${r.map(x => `<td>${esc(x).replace(/(^|\+ )(der|den|das|die)(?= )/g, (m, a, b) => `${a}<b class="${b === "den" ? "der" : b}">${b}</b>`)}</td>`).join("")}</tr>`).join("")}</table></div>`;
const gramHtml = g => `<p>${esc(g.p)}</p>${g.t ? tbl(g.t) : ""}${g.tip ? `<p class="tip">${esc(g.tip)}</p>` : ""}`;
const sayRow = (de, tr) => `<div class="wd">${spk(de)}<div class="grow"><b lang="de">${esc(de)}</b><br><span class="mut">${esc(tr)}</span></div>${mic(de)}</div>`;
const wordRow = w => `<div class="wd">${spk(plain(w))}<div class="grow"><b>${full(w)}</b>${w.pl ? ` <span class="sm mut">die ${esc(w.pl)}</span>` : w.art === "pl" ? ' <span class="sm mut">yalnız çoğul</span>' : ""}<br>${esc(w.tr)}<br><span class="sm mut">${esc(w.ex)}</span></div></div>`;
const pronHtml = n => { const P = LM[n].pron; return `<h2>Telaffuz: ${esc(P.h)}</h2><p style="font-size:18px;margin:8px 0 12px">${esc(P.p)}</p>${P.w.map(w => sayRow(w[0], w[1])).join("")}${canMic() ? '<p class="sm mut" style="margin-top:10px">Mikrofon düğmesi söylediğini kontrol eder; bunun için ses, tarayıcının tanıma servisine gider.</p>' : ""}`; };

const infoDlg = (n, hid, h, p) => ({ k: "info", btn: "Devam", html: `<h2>${esc(h)}</h2><p class="mut" style="margin:6px 0 14px">${esc(p)}</p><button class="btn sig wide" id="oyn" style="margin-bottom:12px">Diyaloğu dinle</button>${dlgHtml(LM[n].dlg.l, hid)}`, init() { $("#oyn").onclick = () => playAll(LM[n].dlg.l); } });
const doGuide = n => { const L = LM[n]; start([infoDlg(n, 0, L.dlg.t, "Bu dersin sonunda bu konuşmayı yapabileceksin. Şimdilik dinle ve Türkçesine bak."), ...L.gram.flatMap((g, i) => [{ k: "info", html: `<div class="stack" style="font-size:18px"><h2>${esc(g.h)}</h2>${gramHtml(g)}</div>` }, ...L.map[i].map(x => conv(typeof x === "number" ? L.ex[x] : x))])],
  { done(p) { setStep(n, "g", 1); return p >= 70 ? "Konuyu kavradın. Sırada kelimeler var." : "Zorlandığın başlığı ders sayfasından bir kez daha oku, sonra kelimelere geç."; } }); };
const doWords = n => { const f = fresh(n); start((f.length ? f.slice(0, 12) : shuf(LM[n].w).slice(0, 12)).map(w => ({ k: "card", w })),
  { done() { const r = fresh(n).length; if (!r) setStep(n, "w", 1); return r ? `Bu dersten ${r} kelime kaldı. Kısa bir aradan sonra devam et.` : "Bu dersin bütün kelimeleri destende. Bundan sonra doğru günde karşına çıkacaklar."; } }); };
const doListen = n => {
  const L = LM[n], au = hasAudio();
  start([infoDlg(n, au, au ? "Önce yalnız dinle" : "Diyaloğu oku", au ? "Yazılar kapalı. İki kez dinle, kim ne diyor anlamaya çalış." : "Bu cihazda ses yok; diyaloğu sesli oku."), ...L.dlg.q.map(q => ({ k: "c", q: q[0], o: q[1].split("|"), tr: 1 })),
    ...(au ? [infoDlg(n, 0, "Şimdi yazısıyla dinle", "Her cümleden sonra durdur ve aynı ezgiyle tekrar et.")] : []), { k: "info", btn: "Hepsini sesli söyledim", html: pronHtml(n) }, ...(au ? shuf(L.dlg.l.filter(x => x[1].length < 40)).slice(0, 2).map(x => qEar(x[1], x[2])) : [])],
    { done() { setStep(n, "d", 1); return "Dinleme ve telaffuz tamam."; } });
};
const copy = (t, m) => navigator.clipboard.writeText(t).then(() => toast(m), () => toast("Kopyalanamadı."));
function doWrite(n) {
  const W = LM[n].wr;
  start([{ k: "info", btn: "Bitir", html: `<h2>Yaz</h2><p style="font-size:18px;margin:8px 0 14px">${esc(W.p)}</p><textarea class="in" id="wtx" rows="6" lang="de" spellcheck="false" aria-label="Almanca metnin"></textarea>${KEYS}<div class="stack" style="margin-top:14px"><button class="btn sig wide" id="wmo">Örnek cevapla karşılaştır</button><button class="btn line wide" id="wai">Yapay zekâya kontrol ettir: metni kopyala</button><div id="wou"></div></div>`,
    init() {
      const T = $("#wtx"); T.value = S.wr[n]?.[0] || ""; T.oninput = () => { S.wr[n] = [T.value, Date.now()]; save(); }; bindKeys(T);
      $("#wmo").onclick = () => { $("#wou").innerHTML = `<div class="tip stack"><div class="row"><p class="grow" lang="de">${esc(W.m)}</p>${spk(W.m)}</div><p class="sm">Kontrol et: fiil ikinci sırada mı, isimler büyük harfli mi, artikeller doğru mu?</p></div>`; };
      $("#wai").onclick = () => copy(`Almanca ${C.name} öğretmenim ol. Görev: ${W.p}\nMetnim:\n${T.value || "(buraya metnini yaz)"}\n\nÖnce düzeltilmiş hâlini yaz, sonra hatalarımı tek tek, kısaca ve Türkçe açıkla.`, "Kopyalandı. Claude’a veya kullandığın yapay zekâya yapıştır.");
    }, end() { if ($("#wtx").value.trim()) setStep(n, "s", 1); } }], { done: () => step(n, "s") ? "Yazın kaydedildi." : "Yazmadan geçtin; istediğin zaman dönebilirsin." });
}
const doQuiz = n => start(lessonQuiz(n), { done(p) { if (p >= step(n, "x")) setStep(n, "x", Math.max(p, 1)); return p >= 80 ? `Lektion ${n} geçildi. Durak dolduruldu.` : "Geçmek için %80 gerekiyor. Dilbilgisine bir daha bak, sonra tekrar dene."; } });
const doMod = u => start(bigTest(modOf(u).ls, 5, 4, 3, 1), { done(p) { if (p >= step(u, "x")) setStep(u, "x", Math.max(p, 1)); return p >= 80 ? `Modul ${modOf(u).m} tamam.` : "Geçmek için %80 gerekiyor. Aşağıdakilere bak, yarın tekrar dene."; } });
const nextCourse = () => COURSES[COURSES.indexOf(C) + 1];
const doFinal = () => start(bigTest(LESSONS.map(L => L.n), 3, 8, 6, 0), { done(p) { if (p >= step("son", "x")) setStep("son", "x", Math.max(p, 1)); return p >= 80 ? `${C.name} bitti, tebrikler.${nextCourse() ? ` Sırada ${nextCourse().name} var.` : ""}` : "Geçmek için %80 gerekiyor. Eksik çıkan konulara dön."; } });
const doDue = () => start(shuf(due()).slice(0, 30).map(w => ({ k: "card", w })), { done: () => { const r = due().length; return r ? `Bugün için ${r} kart daha var.` : "Bugünün tekrarı bitti."; } });
const doBook = u => { setStep(u, "b", step(u, "b") ? 0 : 1); draw(); };
const scope = () => range ? [LM[range]] : upto();
const pool = () => scope().flatMap(L => L.w);
const mixed = () => { const p = pool(); start(shuf([...shuf(scope().flatMap(L => L.ex.map(conv))).slice(0, 9), ...shuf(p.filter(isN)).slice(0, 4).map(qArt), ...shuf(p).slice(0, 4).map(w => qMean(w, p)), ...shuf(p).slice(0, 3).map(qWord)])); };

/* Rol yap: uygulama bir rolü okur, öğrenci diğerini söyler. */
function doRole(n, who) {
  const D = LM[n].dlg;
  start([{ k: "info", btn: "Bitir", html: `<h2>${esc(D.t)}</h2><p class="mut" style="margin:6px 0">Sen ${esc(who)} rolündesin. Türkçesini gör, Almancasını söyle, sonra kontrol et.</p><div class="log" id="rlog"></div>`, init() {
    const box = $("#rlog"), mine = R; let i = 0;
    const add = (cls, h) => { const e = document.createElement("div"); e.className = cls; e.innerHTML = h; box.append(e); e.scrollIntoView({ block: "center", behavior: "smooth" }); return e; };
    const go = async () => {
      if (R !== mine) return; const x = D.l[i++];
      if (!x) return add("tip", "Konuşma bitti. Şimdi rolleri değiştirip tekrar dene.");
      if (x[0] !== who) { add("msg", `<span class="sm mut">${esc(x[0])}</span><div class="row"><b class="grow" lang="de">${esc(x[1])}</b>${spk(x[1])}</div><span class="sm mut">${esc(x[2])}</span>`); if (hasAudio()) await say(x[1]); await zz(300); return go(); }
      const e = add("msg me", `<span class="sm">Sıra sende</span><p style="font-size:18px">${esc(x[2])}</p><div class="row">${canMic() ? '<button class="btn sig grow" data-r="m">Söyle</button>' : ""}<button class="btn line grow" data-r="g">Göster</button></div>`);
      const open = h => { e.innerHTML = `<div class="row"><b class="grow" lang="de">${esc(x[1])}</b>${spk(x[1])}</div><span class="sm mut">${esc(x[2])}</span>${h || ""}<button class="btn wide">Devam</button>`; const b = e.lastElementChild; b.onclick = () => { b.remove(); go(); }; };
      e.querySelector('[data-r="g"]').onclick = () => { open(); say(x[1]); };
      const m = e.querySelector('[data-r="m"]'); if (m) m.onclick = async () => { m.textContent = "Dinliyorum ..."; m.disabled = true; const h = await hear(x[1]); if (R === mine) open(h); };
    }; go();
  } }], { done: () => "Rolü bitirdin. Bir de karşı rolü dene." });
}

/* ---------- Ekranlar ---------- */
const kit = () => !!S.set.kit;
const pages = b => `Kursbuch s. ${b.kb.join("–")}, Arbeitsbuch s. ${b.ab.join("–")}`;
function lsteps(n) {
  const L = LM[n], f = fresh(n).length; return [
    { t: "Konuyu adım adım öğren", s: `${L.gram.length} kısa başlık, her birinden sonra soru`, m: 12, ok: step(n, "g"), f: () => doGuide(n) },
    { t: "Kelimeleri öğren", s: f ? `${f} yeni kelime, 12’şerlik turlar` : "Hepsi destende", m: 10, ok: step(n, "w"), f: () => doWords(n) },
    { t: "Dinle ve söyle", s: `${L.dlg.t}; telaffuz: ${L.pron.h}`, m: 8, ok: step(n, "d"), f: () => doListen(n) },
    { t: "Yaz", s: L.wr.p, m: 5, ok: step(n, "s"), f: () => doWrite(n) },
    { t: "Ders testi", s: passed(n) ? `En iyi sonucun %${step(n, "x")}` : "Geçmek için ilk denemede %80", m: 8, ok: passed(n), f: () => doQuiz(n) },
    ...(kit() && L.book ? [{ t: "Kitapta çöz", s: `${pages(L.book)}. Bitirince dokun.`, m: 20, ok: step(n, "b"), f: () => doBook(n) }] : [])];
}
function plan(u) {
  const d = due().length, a = d ? [{ t: "Kart tekrarı", s: `${Math.min(d, 30)} kelimenin günü geldi`, m: Math.max(2, Math.ceil(Math.min(d, 30) / 6)), f: doDue }] : [];
  if (isL(u)) return [...a, ...lsteps(u)];
  if (u === "son") return [...a, { t: "Bitirme sınavı", s: `${LESSONS.length} Lektion’dan ${LESSONS.length * 3 + 14} soru; geçmek için %80`, m: 20, ok: passed("son"), f: doFinal }];
  const M = modOf(u); return [...a, { t: `Modul ${M.m} testi`, s: `Lektion ${M.ls.join(", ")} karışık; geçmek için %80`, m: 12, ok: passed(u), f: () => doMod(u) },
    ...(kit() && M.kb ? [{ t: "Kitapta tekrar et", s: `${pages(M)}. Bitirince dokun.`, m: 25, ok: step(u, "b"), f: () => doBook(u) }] : [])];
}
const rows = (p, id) => p.map((a, i) => `<li class="${a.ok ? "done" : ""}"><button data-${id}="${i}">${TICK}<span class="grow"><b>${esc(a.t)}</b><span class="sm mut">${esc(a.s)}</span></span><span class="mn sm">${a.m} dk</span></button></li>`).join("");
const sd = d => d.toLocaleDateString("tr", { day: "numeric", month: "short" });

function drawBugun() {
  const u = unit(), n = cur(), c = S.set.cls, N = LESSONS.length, dn = LESSONS.filter(L => passed(L.n)).length, D = dates();
  $("#baslik").textContent = passed("son") ? `${C.name} tamam` : dn === N ? `${N} Lektion bitti, sınav kaldı` : dn ? `${dn} Lektion bitti, ${N - dn} kaldı` : `${C.title}: ${N} ders`;
  $("#sub").textContent = passed("son") ? "Kart tekrarına devam et; kelimeler ancak böyle kalıcı olur." : `Bu tempoda kurs ${D.son.toLocaleDateString("tr", { day: "numeric", month: "long", weekday: "long" })} günü biter.`;
  $("#hat").style.gridTemplateColumns = `repeat(${N},1fr)`;
  $("#hat").innerHTML = LESSONS.map(L => `<button class="${passed(L.n) ? "full" : any(L.n) ? "part" : ""} ${L.n === c ? "cls" : ""} ${L.n === n ? "me" : ""}" data-l="${L.n}" aria-label="Lektion ${L.n}: ${esc(L.tr)}${passed(L.n) ? ", geçildi" : ""}"><i></i>${L.n}</button>`).join("");
  const p = plan(u); $("#gunbas").textContent = uname(u); $("#adim").innerHTML = rows(p, "a");
  $$("[data-a]").forEach(b => b.onclick = () => p[b.dataset.a].f());
  const nx = p.find(a => !a.ok); $("#basla").textContent = nx ? nx.t : "Karışık tekrar yap"; $("#basla").onclick = () => nx ? nx.f() : mixed();
  const K = LM[c]; $("#once").hidden = !K; if (K) { $("#onp").textContent = `Lektion ${c}, ${K.tr}: ${K.gram[0].h}`; $("#onb").onclick = () => doGuide(c); }
  $("#s-kurs").innerHTML = COURSES.map(x => `<option value="${x.id}">${esc(x.name)}</option>`).join(""); $("#s-kurs").value = C.id; $("#l-kurs").hidden = COURSES.length < 2;
  $("#s-cls").innerHTML = '<option value="0">Kursa gitmiyorum</option>' + LESSONS.map(L => `<option value="${L.n}">Lektion ${L.n}</option>`).join(""); $("#s-cls").value = c;
  $("#s-pace").value = S.set.pace; $("#s-kit").checked = kit(); $("#kitad").textContent = C.book; $("#l-kit").hidden = !C.book; drawVoices(); drawInstall();
}
function drawVoices() {
  $("#s-ses").innerHTML = '<option value="auto">Otomatik</option>' + voices.map(v => `<option value="${esc(v.name)}">${esc(v.name.replace(/^(Microsoft|Google|Apple) /, ""))}${v.localService ? "" : " (internetli)"}</option>`).join("");
  $("#s-ses").value = voices.some(v => v.name === G.ses) ? G.ses : "auto";
  $("#sesnot").textContent = !hasAudio() ? "Bu cihazda Almanca ses kurulu değil. Telefonun ayarlarında “metin okuma” bölümünü açıp Almanca ses paketini indir." : voices.length && !voices.some(v => v.localService) ? "Almanca sesin internetli. Çevrimdışı dinlemek için telefonun metin okuma ayarından Almanca paketi indir." : "Ses, cihazının kendi Almanca sesidir.";
}
function drawDersler() {
  const el = $("#v-dersler");
  if (!les) {
    const D = dates(), row = (u, no, t, s, cls) => `<button class="les ${isL(u) ? "" : "mod"} ${passed(u) ? "full" : ""} ${cls || ""}" data-${isL(u) ? "l" : "m"}="${u}"><span class="no">${no}</span><span class="grow"><b style="font-size:18px">${esc(t)}</b><br><span class="sm mut">${esc(s)}</span></span><span class="sm dt">${passed(u) ? "%" + step(u, "x") : sd(D[u])}</span></button>`;
    el.innerHTML = `<div class="hd"><div class="wrap"><h1>${esc(C.name)}, gün gün</h1><p>Sağdaki tarih, seçtiğin tempoya göre bitiş günüdür. Bildiğin dersin testini doğrudan çözüp geçebilirsin.</p></div></div><div class="wrap">${SEQ.map(u => isL(u) ? row(u, u, LM[u].tr, (u === S.set.cls ? "Sınıf burada. " : "") + LM[u].can[0], u === S.set.cls ? "cls" : "") : u === "son" ? row(u, "✓", "Bitirme sınavı", "Bütün derslerden karışık") : row(u, "M" + modOf(u).m, uname(u), `Lektion ${modOf(u).ls[0]}–${modOf(u).ls.at(-1)} karışık test`)).join("")}</div>`; return;
  }
  const L = LM[les], who = [...new Set(L.dlg.l.map(x => x[0]))].slice(0, 2), b = L.book;
  el.innerHTML = `<div class="hd"><div class="wrap"><button class="back" id="bk">← Tüm dersler</button><h1>${L.n}. ${esc(L.tr)}</h1><ul class="can">${L.can.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div></div>
  <div class="wrap"><ul class="steps">${rows(lsteps(L.n), "b")}</ul>
  <div class="jump"><button data-j="gr">Dilbilgisi</button><button data-j="dy">Diyalog</button><button data-j="kl">Kalıplar</button><button data-j="kw">Kelimeler</button>${kit() && b ? '<button data-j="kt">Kitapta</button>' : ""}</div>
  <div class="sec" id="gr"><h2>Dilbilgisi</h2>${L.gram.map(g => `<div class="gr"><h3>${esc(g.h)}</h3>${gramHtml(g)}</div>`).join("")}</div>
  <div class="sec" id="dy"><h2>${esc(L.dlg.t)}</h2><div class="stack" style="margin-bottom:10px"><button class="btn sig wide" id="dya">Diyaloğu dinle</button><div class="row">${who.map(w => `<button class="btn line grow" data-w="${esc(w)}">${esc(w)} ol</button>`).join("")}</div></div>${dlgHtml(L.dlg.l)}</div>
  <div class="sec">${pronHtml(L.n)}</div>
  <div class="sec" id="kl"><h2>Kalıplar</h2><p class="mut">Dinle, duraklat, sesli tekrar et.</p>${L.phr.map(p => sayRow(p[0], p[1])).join("")}</div>
  <div class="sec" id="kw"><h2>${L.w.length} kelime</h2><button class="btn sig wide" id="kbt">Kartlarla çalış</button>${L.w.map(wordRow).join("")}</div>
  ${kit() && b ? `<div class="sec" id="kt"><h2>Kitapta</h2><table><tr><td>Kursbuch</td><td>s. ${b.kb.join("–")}</td></tr><tr><td>Arbeitsbuch</td><td>s. ${b.ab.join("–")}</td></tr><tr><td>Ders testi</td><td>Arbeitsbuch s. ${b.test}${C.keyPage ? `, cevaplar s. ${C.keyPage}’dan itibaren` : ""}</td></tr><tr><td>Kelime listesi</td><td>Arbeitsbuch s. ${b.voc}</td></tr></table></div>` : ""}</div>`;
  const ls = lsteps(L.n); $$("[data-b]").forEach(x => x.onclick = () => ls[x.dataset.b].f());
  $("#bk").onclick = () => history.state?.les ? history.back() : go("dersler"); $$("[data-j]").forEach(x => x.onclick = () => $("#" + x.dataset.j).scrollIntoView({ block: "start" }));
  $("#dya").onclick = () => playAll(L.dlg.l); $$("[data-w]").forEach(x => x.onclick = () => doRole(L.n, x.dataset.w)); $("#kbt").onclick = () => doWords(L.n);
}
function drawTekrar() {
  const d = due().length, deck = Object.keys(S.cards).length, n0 = LESSONS[0].n;
  const T = [["Kartlar", d ? `${d} kart bekliyor` : deck ? "Bugünlük bitti" : "Bir dersin kelimeleriyle başla", () => d ? doDue() : doWords(range || cur())],
    ["der, das, die", "20 isim, hızlı tur", () => start(shuf(pool().filter(isN)).slice(0, 20).map(qArt))],
    ["Dikte", hasAudio() ? "Duy ve yaz" : "Önce ses gerekir", () => hasAudio() ? start(shuf(scope().flatMap(L => L.phr.filter(p => p[0].length < 42))).slice(0, 8).map(p => qEar(p[0], p[1]))) : say("")],
    ["Sayılar 1–100", "Tersten okunan sayılar", () => start([...Array(12)].map(() => qNum(100)))], ["Büyük sayılar", "10.000’e kadar", () => start([...Array(10)].map(() => qNum(10000)))],
    ["Saat", "halb acht = 7.30", () => start([...Array(12)].map(qClk))], ["Kelime yaz", "Türkçeden Almancaya", () => start(shuf(pool()).slice(0, 12).map(qWord))], ["Karışık test", "20 soru, her şeyden", mixed]];
  $("#v-tekrar").innerHTML = `<div class="hd"><div class="wrap"><h1>Tekrar</h1><p>${deck ? `Destende ${deck} kelime var.` : "Kelimeler ders çalıştıkça destene girer."} Bilemediğin ertesi gün, bildiğin giderek seyrek gelir.</p></div></div><div class="wrap"><div class="sec set"><label>Hangi dersler?<select id="rg"><option value="0">${n0}–${cur()} arası</option>${LESSONS.map(L => `<option value="${L.n}">Yalnız Lektion ${L.n}</option>`).join("")}</select></label></div><div class="tools" style="margin-top:14px">${T.map((t, i) => `<button class="tool" data-t="${i}"><b>${esc(t[0])}</b><span class="sm mut">${esc(t[1])}</span></button>`).join("")}</div>
  <div class="sec"><h2>Sözlük</h2><input class="in" id="ara" type="search" placeholder="Almanca veya Türkçe ara" aria-label="Sözlükte ara"><div id="soz"></div></div></div>`;
  $("#rg").value = range; $("#rg").onchange = e => { range = +e.target.value; fill(); }; $$("[data-t]").forEach(b => b.onclick = () => T[b.dataset.t][2]());
  const A = $("#ara"); A.value = query; const fill = () => { query = A.value; const q = flat(query); $("#soz").innerHTML = (q ? WORDS.filter(w => flat(plain(w) + " " + w.tr + " " + w.pl).includes(q)) : LM[range || cur()].w).slice(0, 60).map(wordRow).join("") || '<p class="mut" style="padding:16px 0">Bu kelime listede yok.</p>'; };
  A.oninput = fill; fill();
}
function drawKonus() {
  if (!LM[rl]) rl = cur(); const L = LM[rl], who = [...new Set(L.dlg.l.map(x => x[0]))].slice(0, 2);
  $("#v-konus").innerHTML = `<div class="hd"><div class="wrap"><h1>Konuş</h1><p>Uygulama bir rolü okur, sen diğerini sesli söylersin. İnternetsiz de çalışır.</p></div></div><div class="wrap">
  <div class="sec set"><label>Konuşma<select id="scn">${LESSONS.map(x => `<option value="${x.n}">${x.n}. ${esc(x.dlg.t)}</option>`).join("")}</select></label></div>
  <div class="stack" style="margin-top:14px">${who.map(w => `<button class="btn sig wide" data-w="${esc(w)}">${esc(w)} rolünü ben alayım</button>`).join("")}<p class="sm mut">${SR ? (canMic() ? "Söylediğin, tarayıcının konuşma tanımasıyla kontrol edilir; bunun için internet gerekir." : "Şu an çevrimdışısın: cümleyi söyle, sonra “Göster” ile kendin kontrol et.") : "Bu tarayıcı konuşmayı kontrol edemiyor: cümleyi söyle, sonra “Göster” ile kendin kontrol et."}</p></div>
  <div class="sec"><h2>Serbest konuşma</h2><p style="margin-bottom:12px">${esc(L.sc)}</p><button class="btn line wide" id="kop">Yapay zekâ için konuşma metnini kopyala</button><p class="sm mut" style="margin-top:8px">Kopyalanan metni Claude’a veya kullandığın yapay zekâya yapıştır. Bu bölüm internet ister.</p></div>
  <div class="sec"><h2>İşine yarayacak kalıplar</h2>${L.phr.map(p => sayRow(p[0], p[1])).join("")}</div></div>`;
  $("#scn").value = rl; $("#scn").onchange = e => { rl = +e.target.value; drawKonus(); }; $$("[data-w]").forEach(b => b.onclick = () => doRole(rl, b.dataset.w));
  $("#kop").onclick = () => copy(`Almanca ${C.name} öğrenen Türk bir yetişkinim, Lektion ${rl} düzeyindeyim. Benimle rol yaparak Almanca konuş. Sahne: ${L.sc}\nBildiğim konular: ${LESSONS.filter(x => x.n <= rl).map(x => x.tr).join(", ")}. Daha ileri dilbilgisi kullanma. Her seferinde en fazla iki kısa cümle söyle ve bir soru sor. Hatam varsa önce Türkçe düzelt, sonra konuşmaya devam et. Sen başla.`, "Kopyalandı.");
}
function draw() {
  ({ bugun: drawBugun, dersler: drawDersler, tekrar: drawTekrar, konus: drawKonus })[V]();
  $$("main>section").forEach(s => s.hidden = s.id !== "v-" + V);
  $$("#nav button").forEach(b => b.dataset.v === V ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"));
}
function go(v, n = 0) { if (V !== v || les !== n) history.pushState({ V: v, les: n }, ""); V = v; les = n; draw(); scrollTo(0, 0); }

/* ---------- Kurulum, güncelleme, yedek ---------- */
let bip = null; const alone = () => matchMedia("(display-mode:standalone)").matches || navigator.standalone;
addEventListener("beforeinstallprompt", e => { e.preventDefault(); bip = e; drawInstall(); }); addEventListener("appinstalled", () => { bip = null; drawInstall(); });
function drawInstall() {
  $("#kur").hidden = alone(); $("#kurb").hidden = !bip;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  $("#kurp").textContent = bip ? "Ana ekranına ekle; internet olmadan da açılsın." : ios ? "Safari’de Paylaş düğmesine, sonra “Ana Ekrana Ekle”ye dokun. İlk açılıştan sonra internetsiz çalışır." : "Tarayıcı menüsünden “Ana ekrana ekle” ya da “Uygulamayı yükle”yi seç. Menüde yoksa linki Chrome’da aç.";
}
$("#kurb").onclick = async () => { if (!bip) return; bip.prompt(); await bip.userChoice; bip = null; drawInstall(); };
$("#pay").onclick = async () => { const d = { title: document.title, text: "Türkçe anlatımlı, ücretsiz Almanca kursu", url: location.origin + location.pathname }; try { navigator.share ? await navigator.share(d) : copy(d.url, "Link kopyalandı."); } catch {} };
$("#yed").onclick = () => {
  const o = { app: "almanca", at: new Date().toISOString(), data: {} }; for (const c of COURSES) { const x = c.id === C.id ? S : rd(c.id, null); if (x) o.data[c.id] = x; }
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(o)], { type: "application/json" })); a.download = `almanca-yedek-${day()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
};
$("#ger").onchange = async e => {
  const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  try { const o = JSON.parse(await f.text()); if (o.app !== "almanca") throw 0; for (const c of COURSES) if (o.data[c.id]) { const m = merge(merge(blank(), rd(c.id, {})), o.data[c.id]); put(c.id, m); if (c.id === C.id) S = m; } draw(); toast("Yedek yüklendi; ilerlemenle birleştirildi."); }
  catch { toast("Bu dosya bir kurs yedeği değil."); }
};
function net() { $("#net").textContent = navigator.onLine ? (ready ? "Çevrimdışı kullanıma hazır." : "") : "Çevrimdışısın; kurs çalışmaya devam ediyor."; }
let ready = false;
if ("serviceWorker" in navigator) {
  const had = !!navigator.serviceWorker.controller; let re = false;
  navigator.serviceWorker.register("sw.js").then(reg => {
    const offer = w => { if (!w || !had) return; $("#yeni").hidden = false; $("#yenib").onclick = () => w.postMessage("gec"); };
    if (reg.waiting) offer(reg.waiting);
    reg.addEventListener("updatefound", () => { const w = reg.installing; w.addEventListener("statechange", () => { if (w.state === "installed") offer(w); }); });
    document.addEventListener("visibilitychange", () => { if (!document.hidden) reg.update().catch(() => {}); });
  }).catch(() => {});
  navigator.serviceWorker.ready.then(() => { ready = true; net(); });
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (had && !re) { re = true; location.reload(); } });
}
addEventListener("online", () => { net(); if (!R) draw(); }); addEventListener("offline", () => { net(); if (!R) draw(); });

/* ---------- Olaylar ve başlatma ---------- */
const setOpt = (k, v) => { S.set[k] = v; S.set.t = Date.now(); save(); draw(); };
$("#s-cls").onchange = e => setOpt("cls", +e.target.value); $("#s-pace").onchange = e => setOpt("pace", +e.target.value); $("#s-kit").onchange = e => setOpt("kit", +e.target.checked);
$("#s-ses").onchange = e => { G.ses = e.target.value; put("ayar", G); say("Guten Tag! Wie geht es Ihnen?"); };
$("#s-kurs").onchange = async e => { try { await loadCourse(e.target.value); range = rl = les = 0; draw(); scrollTo(0, 0); } catch { toast("Kurs yüklenemedi. İnternete bağlanıp tekrar dene."); } };
$$("#nav button").forEach(b => b.onclick = () => go(b.dataset.v)); $("#kapat").onclick = () => closeRun();
document.addEventListener("click", async e => {
  const s = e.target.closest("[data-say]"); if (s) { pl++; say(s.dataset.say); return; }
  const m = e.target.closest("[data-mic]");
  if (m) { if (m.disabled) return; m.disabled = true; m.classList.add("rec"); const h = await hear(m.dataset.mic); m.disabled = false; m.classList.remove("rec"); const g = m.parentElement.querySelector(".grow"); if (g) { g.querySelector(".heard")?.remove(); g.insertAdjacentHTML("beforeend", h); } return; }
  const l = e.target.closest("[data-l]"); if (l) return go("dersler", +l.dataset.l);
  const x = e.target.closest("[data-m]"); if (x) x.dataset.m === "son" ? doFinal() : doMod(x.dataset.m);
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && R) closeRun(); });
addEventListener("popstate", e => { const s = e.state || {}; if (R) return s.r ? null : endRun(); if (s.r) return history.back(); V = s.V || "bugun"; les = LM[s.les] ? s.les : 0; draw(); scrollTo(0, 0); });
(async () => {
  try { await loadCourse(G.course); } catch { $("#sub").textContent = "Kurs yüklenemedi. İnternete bağlanıp sayfayı yenile."; return; }
  history.replaceState({ V, les }, ""); draw(); net(); navigator.storage?.persist?.().catch?.(() => {});
})();
