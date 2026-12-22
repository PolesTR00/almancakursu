/* Kurs kaydı. Yeni kitap eklemek: buraya bir satır + courses/<id>/ altına modül dosyaları (README.md). */
const COURSES = [
  { id: "a11", name: "A1.1", title: "Almanca A1.1", book: "Menschen A1.1 (Hueber)", keyPage: 106,
    files: ["m1", "m2", "m3", "m4"],
    modules: [
      { m: 1, ls: [1, 2, 3], kb: [21, 24], ab: [24, 29] },
      { m: 2, ls: [4, 5, 6], kb: [37, 40], ab: [48, 53] },
      { m: 3, ls: [7, 8, 9], kb: [53, 56], ab: [72, 77] },
      { m: 4, ls: [10, 11, 12], kb: [69, 72], ab: [96, 101] }
    ] }
];
const DATA = {};
const addLessons = (id, list) => { (DATA[id] = DATA[id] || []).push(...list); };
