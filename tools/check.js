// Kurs içeriği denetimi: node tools/check.js
const fs = require("fs"), path = require("path"), vm = require("vm"), root = path.join(__dirname, "..");
const ctx = vm.createContext({}); const run = f => vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
run("courses/index.js"); const COURSES = vm.runInContext("COURSES", ctx), DATA = vm.runInContext("DATA", ctx); let bad = 0;
const err = (...a) => { bad++; console.log("HATA", ...a); }, uniq = s => new Set(s.split("|")).size === s.split("|").length;
const bag = s => s.replace(/^~/, "").toLowerCase().replace(/[.?!,]/g, "").split(" ").sort().join(" ");
for (const C of COURSES) {
  C.files.forEach(f => run(`courses/${C.id}/${f}.js`)); const D = DATA[C.id], ns = D.map(L => L.n), used = C.modules.flatMap(M => M.ls);
  if (new Set(ns).size !== ns.length) err(C.id, "ders numarası tekrar ediyor"); if ([...used].sort().join() !== [...ns].sort().join()) err(C.id, "modül-ders eşleşmesi", used, ns);
  for (const L of D) {
    const at = C.id + " L" + L.n, q = e => { if (!["c", "o", "w"].includes(e[0])) err(at, "tip", e); if (e[0] === "c" && (e[2].split("|").length !== 3 || !uniq(e[2]))) err(at, "şık", e); if (e[0] === "o") (e[3] || "").split("|").filter(Boolean).forEach(a => bag(a) !== bag(e[2]) && err(at, "alternatif", e)); };
    for (const k of ["tr", "can", "gram", "map", "words", "phr", "dlg", "pron", "wr", "ex", "sc"]) if (!L[k]) err(at, "eksik alan", k);
    if (L.map.length !== L.gram.length) err(at, "map/gram sayısı"); L.map.flat().forEach((x, i) => typeof x === "number" && !L.ex[x] && err(at, "map sırası", x)); L.map.forEach(m => m.forEach(x => Array.isArray(x) && q(x))); L.ex.forEach(q);
    L.gram.forEach(g => g.t && g.t.some(r => r.length !== g.t[0].length) && err(at, "tablo sütunu", g.h));
    const seen = {}; L.words.trim().split("\n").forEach(r => { const p = r.split("|"); if (p.length !== 4 || !p[0] || !p[2] || !p[3]) err(at, "kelime satırı", r); if (seen[p[0]]) err(at, "kelime tekrarı", p[0]); seen[p[0]] = 1; });
    L.dlg.q.forEach(x => (x[1].split("|").length !== 3 || !uniq(x[1])) && err(at, "diyalog sorusu", x)); if (!L.dlg.l.every(x => x.length === 3)) err(at, "diyalog satırı");
  }
  console.log(C.id, D.length, "ders,", D.reduce((a, L) => a + L.words.trim().split("\n").length, 0), "kelime");
}
console.log(bad ? bad + " hata" : "sorun yok"); process.exit(bad ? 1 : 0);
