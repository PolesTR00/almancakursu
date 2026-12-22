# Almanca kursu

Statik, çevrimdışı çalışan web uygulaması. Yapı, ders biçimi ve yeni kitap ekleme adımları `README.md` içinde; önce onu oku.

- Kullanıcıyla Türkçe konuş. Site herkese açık: kitap metni, görseli ve ders başlıkları kopyalanmaz, içerik özgün yazılır.
- `index.html` ve `sw.js` elle değiştirilmez: `node tools/check.js && python3 tools/build.py https://polestr00.github.io/almancakursu`.
- Yayınlanmış kurs `id`, ders `n` ve kelimelerin Almancası değişmez; kullanıcı kayıtları bunlara bağlı.
