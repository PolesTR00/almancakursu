# Almanca kursu: çevrimdışı çalışan web uygulaması

Canlı adres: https://polestr00.github.io/almancakursu/

Yapı: `index.src.html` (kabuk), `js/` (core: kayıt/ses, run: alıştırma, views: ekranlar), `courses/` (kurs paketleri), `tools/` (kontrol ve derleme).
Uygulama kodu hiçbir kitaba bağlı değildir. Ders sayısı, modüller ve numaralar kurs kaydından okunur.

## Yeni kitap ekleme (örnek: A1.2)

1. `courses/a12/` altına modül dosyalarını yaz: `m5.js`, `m6.js` ... Her dosya `addLessons("a12", [ ...dersler ])` çağırır. Biçim `courses/a11/m1.js` ile aynıdır.
2. `courses/index.js` içindeki `COURSES` dizisine kaydı ekle: `id, name, title, book, keyPage, files, modules`.
   Lektion numarası kitaptaki numaradır, 1'den başlaması gerekmez. Modül numarası (`m`) kurs içinde tekil olmalı.
3. `node tools/check.js` ile içeriği denetle, `python3 tools/build.py https://polestr00.github.io/almancakursu` ile `index.html` ve `sw.js` üret.
4. `main` dalına gönder. GitHub Pages siteyi kendiliğinden yeniler. Link ve kullanıcıların kaydı değişmez.

`id`, ders numarası (`n`) ve kelimelerin Almancası kayıt anahtarıdır: yayınlandıktan sonra değiştirilirse kullanıcı o kaydı kaybeder.

## Ders alanları

- `n, tr`: ders numarası ve Türkçe başlık. `can`: kazanımlar.
- `book`: kitap sayfaları `kb` (Kursbuch), `ab` (Arbeitsbuch), `test`, `voc`. İsteğe bağlı; yalnız kitabı olduğunu işaretleyene görünür.
- `gram`: `{h başlık, p açıklama, t tablo (ilk satır başlık), tip}`. `map`: her gram başlığından sonra sorulacaklar; sayı = `ex` sırası, dizi = yeni soru.
- `words`: satır başına `artikel Kelime|çoğul|Türkçe|örnek cümle`. Yalnız çoğul kelimede artikel yerine `pl`.
- `phr`: `[Almanca, Türkçe]`. `dlg`: `{t, l: [[kim, Almanca, Türkçe]], q: [[soru, "doğru|yanlış|yanlış"]]}`.
- `pron`: `{h, p, w: [[Almanca, ipucu]]}`. `wr`: `{p görev, m örnek cevap}`. `sc`: serbest konuşma sahnesi.
- `ex`: `["c", soru, "doğru|yanlış|yanlış", not]`, `["o", Türkçe, "Almanca cümle", "başka doğru sıra|...", not]`, `["w", Türkçe, "cevap|cevap", not]`.
  `o` cümlesinde ilk kelime isimse başına `~` koy (büyük harf korunur).
- `extra`: ders testine eklenen `100` (sayı üst sınırı) ya da `"clock"`.

## İçerik kuralı

Kitaptan yalnız konu sırası ve sayfa numarası alınır. Açıklama, diyalog, örnek ve alıştırmalar özgün yazılır; kitap metni, görseli ve ders başlıkları kopyalanmaz, çünkü site herkese açıktır.

Yazı tipi Barlow, SIL Open Font License 1.1 (`fonts/OFL.txt`).
