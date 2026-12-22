/* Almanca A1.1, modül 1. Biçim açıklaması: README.md. İçerik özgündür, kitaptan metin kopyalanmaz. */
addLessons("a11", [
{ n: 1, tr: "Tanışma",
  book: {"kb":[9,12],"ab":[6,11],"test":10,"voc":11},
  can: [
    "Selam verip vedalaşmak",
    "Adını ve nereli olduğunu söylemek",
    "Hâl hatır sormak",
    "Adını harf harf kodlamak"
  ],
  gram: [
    {"h":"Fiil kişiye göre çekilir","p":"Türkçedeki gibi: gel-iyorum, gel-iyorsun. Almancada farkı şu: özneyi (ich, du ...) atamazsın, hep söylersin.","t":[["","kommen","heißen","sein"],["ich","komme","heiße","bin"],["du","kommst","heißt","bist"],["er/sie","kommt","heißt","ist"],["Sie (resmî)","kommen","heißen","sind"]],"tip":"Ezber kalıbı: ich -e, du -st, er/sie -t, Sie -en. Yalnızca sein (olmak) tamamen düzensizdir."},
    {"h":"Cümlede fiil 2. sıradadır","p":"Türkçede fiil sondadır, Almancada ise ikinci sırada durur. Soru kelimesi başa gelince de fiil yine ikincidir.","t":[["1","2 (fiil)","devamı"],["Ich","komme","aus Ankara."],["Woher","kommst","du?"],["Wie","heißen","Sie?"]]},
    {"h":"wer, wie, woher","p":"wer = kim, wie = nasıl, woher = nereden. Dikkat: isim sorarken Almanca “ne” değil “nasıl” der: Wie heißt du?"},
    {"h":"aus der Türkei","p":"Ülke adları genelde artikelsizdir: aus Deutschland, aus Österreich. Türkei ve Schweiz ise die alır; aus ile kullanınca die, der olur: aus der Türkei, aus der Schweiz."},
    {"h":"Okunuş: Türkçeden farklı harfler","p":"Almanca yazıldığı gibi okunur, yalnız şu eşleşmeleri öğrenmen gerekir.","t":[["Yazılış","Okunuş","Örnek"],["ei","ay","heißen"],["ie","uzun i","Sie"],["eu / äu","oy","Deutsch"],["z","ts","zwei"],["w","v","wer"],["v","çoğunlukla f","Vater"],["s + sesli","z","Sie"],["ß","s","heißen"],["st- / sp-","şt / şp","Stuhl"],["sch","ş","Schweiz"]]}
  ],
  map: [
    [0,1,5],
    [7,9],
    [2,3],
    [4,8],
    [["c","“heißen” nasıl okunur?","haysın|heyisen|hiyşen","ei = ay, ß = s"],["c","“zwei” nasıl okunur?","tsvay|zvey|zivey","z = ts, w = v, ei = ay"],["c","“Deutsch” nasıl okunur?","doyç|döyç|deutş","eu = oy"]]
  ],
  words: `
der Name|Namen|ad, isim|Mein Name ist Deniz.
das Land|Länder|ülke|Das Land ist schön.
die Frau|Frauen|kadın, bayan|Das ist Frau Kaya.
der Herr|Herren|bay, bey|Guten Tag, Herr Müller!
der Tag|Tage|gün|Guten Tag!
der Morgen|Morgen|sabah|Guten Morgen!
der Abend|Abende|akşam|Guten Abend!
die Nacht|Nächte|gece|Gute Nacht!
die Türkei||Türkiye|Ich komme aus der Türkei.
die Schweiz||İsviçre|Er kommt aus der Schweiz.
Deutschland||Almanya|Sie kommt aus Deutschland.
Österreich||Avusturya|Ich komme aus Österreich.
heißen||adı ... olmak|Ich heiße Deniz.
kommen||gelmek|Woher kommst du?
sein||olmak|Ich bin Deniz.
buchstabieren||harf harf söylemek|Buchstabieren Sie bitte!
wer||kim|Wer ist das?
wie||nasıl|Wie geht's?
woher||nereden|Woher kommen Sie?
aus||-den, -dan (köken)|Ich komme aus Ankara.
gut||iyi|Danke, sehr gut.
danke||teşekkürler|Gut, danke. Und dir?
bitte||lütfen; rica ederim|Wie bitte?
auch||de, da (dahi)|Ich komme auch aus Ankara.
und||ve|Und wie heißt du?
`,
  phr: [
    ["Guten Tag! Wie heißen Sie?","İyi günler! Adınız ne? (resmî)"],
    ["Ich heiße Deniz. Und du?","Adım Deniz. Ya sen?"],
    ["Freut mich.","Memnun oldum."],
    ["Wie geht es Ihnen?","Nasılsınız? (resmî)"],
    ["Wie geht's dir?","Nasılsın?"],
    ["Sehr gut, danke. Und Ihnen?","Çok iyi, teşekkürler. Siz?"],
    ["Es geht.","Eh işte, idare eder."],
    ["Auf Wiedersehen! Tschüs!","Hoşça kalın! Hoşça kal!"]
  ],
  dlg: { t: "Kursta ilk gün", l: [
    ["Lena","Hallo! Ich bin Lena. Wie heißt du?","Merhaba! Ben Lena. Adın ne?"],
    ["Deniz","Hallo, Lena! Ich heiße Deniz.","Merhaba Lena! Adım Deniz."],
    ["Lena","Woher kommst du, Deniz?","Nerelisin Deniz?"],
    ["Deniz","Ich komme aus der Türkei, aus Ankara. Und du?","Türkiye’denim, Ankara’dan. Ya sen?"],
    ["Lena","Ich komme aus Österreich. Wie geht's dir?","Avusturyalıyım. Nasılsın?"],
    ["Deniz","Sehr gut, danke. Und dir?","Çok iyi, teşekkürler. Sen?"],
    ["Lena","Auch gut. Oh, das ist Frau Berger. Guten Morgen!","Ben de iyiyim. A, bu Bayan Berger. Günaydın!"],
    ["Frau Berger","Guten Morgen! Wie heißen Sie?","Günaydın! Adınız ne?"],
    ["Deniz","Ich heiße Deniz Kaya.","Adım Deniz Kaya."],
    ["Frau Berger","Freut mich, Herr Kaya.","Memnun oldum Bay Kaya."]
  ],
    q: [
      ["Lena nereli?","Avusturya|Almanya|İsviçre"],
      ["Deniz nasılmış?","Çok iyi|İdare eder|Kötü"],
      ["Frau Berger, Deniz’e nasıl hitap ediyor?","Resmî (Sie)|Samimi (du)|Yalnız ismiyle"]
    ] },
  pron: { h: "Cümle ezgisi", p: "Düz cümlede ve wer, wie, woher ile başlayan soruda ses cümlenin sonunda aşağı iner. Soru olduğu için sesi yükseltme.", w: [
    ["Ich heiße Deniz.","sonda aşağı"],
    ["Woher kommst du?","sonda aşağı"],
    ["Wie heißen Sie?","sonda aşağı"],
    ["Ich komme aus der Türkei.","sonda aşağı"]
  ] },
  wr: {"p":"Kendini üç cümleyle tanıt ve karşındakine bir soru sor.","m":"Hallo! Ich heiße Deniz. Ich komme aus der Türkei, aus Ankara. Mir geht es gut. Und du? Woher kommst du?"},
  ex: [
    ["c","Ich ___ Mehmet.","heiße|heißt|heißen","ich → -e"],
    ["c","Woher ___ du?","kommst|komme|kommt","du → -st"],
    ["c","___ heißt du?","Wie|Wer|Woher","İsim sorarken “wie” kullanılır."],
    ["c","___ ist das? – Das ist Frau Kaya.","Wer|Wie|Woher","Cevap bir kişi, o hâlde “kim”."],
    ["c","Ich komme aus ___. (Türkiye)","der Türkei|Türkei|die Türkei","Türkei ve Schweiz artikel alır, aus’tan sonra der olur."],
    ["c","Und Sie? Wie ___ Sie?","heißen|heißt|heiße","Resmî Sie → -en"],
    ["c","Wie geht es ___? (Nasılsınız?)","Ihnen|dir|Sie","Resmî: Ihnen, samimi: dir."],
    ["o","Nereden geliyorsun?","Woher kommst du?","","Soru kelimesi 1, fiil 2, özne 3."],
    ["o","Almanya’dan geliyorum.","Ich komme aus Deutschland.","Aus Deutschland komme ich",""],
    ["o","Bu, Bay Müller.","Das ist Herr Müller.","",""],
    ["w","Adım Ali.","Ich heiße Ali|Ich bin Ali|Mein Name ist Ali",""],
    ["w","Avusturya’dan geliyorum.","Ich komme aus Österreich","Österreich artikelsiz: aus Österreich."]
  ],
  sc: "Kursun ilk günü. Karşındaki kişiyle tanışıyorsun: selamlaşma, isim, memleket, hâl hatır."
},
{ n: 2, tr: "Meslek ve kişisel bilgiler",
  book: {"kb":[13,16],"ab":[12,17],"test":16,"voc":17},
  extra: [100,100],
  can: [
    "Mesleğini ve iş yerini söylemek",
    "Nerede oturduğunu söylemek",
    "Medeni hâl, yaş ve çocuk bilgisi vermek",
    "1–100 arası sayılar"
  ],
  gram: [
    {"h":"Tüm kişilerle çekim","p":"L1’deki tabloya çoğullar eklenir. wir ve sie/Sie her zaman mastar gibidir, ezberlemen gereken tek yeni ek ihr -t.","t":[["","wohnen","arbeiten","haben","sein"],["ich","wohne","arbeite","habe","bin"],["du","wohnst","arbeitest","hast","bist"],["er/sie","wohnt","arbeitet","hat","ist"],["wir","wohnen","arbeiten","haben","sind"],["ihr","wohnt","arbeitet","habt","seid"],["sie/Sie","wohnen","arbeiten","haben","sind"]],"tip":"Kök -t veya -d ile bitiyorsa araya e girer: du arbeitest, er arbeitet."},
    {"h":"als, bei, in","p":"als + meslek (artikelsiz), bei + firma, in + şehir.","t":[["Kalıp","Örnek","Türkçesi"],["als","als Ingenieur","mühendis olarak"],["bei","bei Bosch","Bosch’ta"],["in","in Ankara","Ankara’da"]]},
    {"h":"nicht: olumsuzluk","p":"nicht = değil. Olumsuzladığı şeyin önüne gelir: Ich bin nicht verheiratet. Ich wohne nicht in Köln."},
    {"h":"Kadın mesleği: -in","p":"Lehrer → Lehrerin, Ingenieur → Ingenieurin. Bazen sesli harf de değişir: Arzt → Ärztin. Meslek söylerken ein kullanılmaz: Ich bin Lehrer."},
    {"h":"Sayılar tersten okunur","p":"21’den sonra önce birler, sonra onlar söylenir: 47 = sieben-und-vierzig (yedi ve kırk).","t":[["1–12","13–19","Onluklar"],["eins, zwei, drei, vier","dreizehn, vierzehn","zwanzig, dreißig"],["fünf, sechs, sieben, acht","fünfzehn, sechzehn","vierzig, fünfzig"],["neun, zehn, elf, zwölf","siebzehn, achtzehn","sechzig, siebzig"],["","neunzehn","achtzig, neunzig"]],"tip":"Telefon numarası yazarken şaşırmamak için Tekrar bölümündeki Sayılar alıştırmasını yap."}
  ],
  map: [
    [0,1,4,7],
    [2,3,10],
    [5,9],
    [6,["c","Frau Kaya ist ___. (öğretmen)","Lehrerin|Lehrer|eine Lehrer","Kadın: -in"]],
    [8,["c","21 = ?","einundzwanzig|zwanzigeins|zwölf","ein-und-zwanzig"],["c","sechsundachtzig = ?","86|68|816","sechs = 6 birler, achtzig = 80 onlar"]]
  ],
  words: `
der Beruf|Berufe|meslek|Was sind Sie von Beruf?
die Arbeit|Arbeiten|iş|Die Arbeit ist interessant.
die Firma|Firmen|firma|Die Firma ist in Köln.
der Ingenieur|Ingenieure|mühendis|Ich arbeite als Ingenieur.
der Arzt|Ärzte|doktor (erkek)|Er ist Arzt.
die Ärztin|Ärztinnen|doktor (kadın)|Sie ist Ärztin.
der Lehrer|Lehrer|öğretmen|Herr Weber ist Lehrer.
der Student|Studenten|üniversite öğrencisi|Ich bin Student.
der Schüler|Schüler|okul öğrencisi|Mein Bruder ist Schüler.
der Verkäufer|Verkäufer|satıcı|Er arbeitet als Verkäufer.
der Kellner|Kellner|garson|Der Kellner kommt aus Wien.
der Friseur|Friseure|kuaför|Er ist Friseur.
der Mechatroniker|Mechatroniker|mekatronik teknisyeni|Ich bin Mechatroniker.
das Kind|Kinder|çocuk|Ich habe ein Kind.
das Jahr|Jahre|yıl|Ich bin dreißig Jahre alt.
die Stadt|Städte|şehir|Die Stadt ist groß.
arbeiten||çalışmak|Ich arbeite bei Siemens.
wohnen||oturmak, ikamet etmek|Wir wohnen in Ankara.
leben||yaşamak|Er lebt allein.
haben||sahip olmak|Habt ihr Kinder?
machen||yapmak|Was machen Sie beruflich?
verheiratet||evli|Bist du verheiratet?
ledig||bekâr|Ich bin ledig.
geschieden||boşanmış|Sie ist geschieden.
allein||yalnız|Ich lebe allein.
zusammen||birlikte|Wir leben zusammen.
nicht||değil|Ich bin nicht verheiratet.
`,
  phr: [
    ["Was machen Sie beruflich?","Ne iş yapıyorsunuz?"],
    ["Ich arbeite als Ingenieur bei Bosch.","Bosch’ta mühendis olarak çalışıyorum."],
    ["Ich mache eine Ausbildung.","Meslek eğitimi alıyorum."],
    ["Wo wohnst du?","Nerede oturuyorsun?"],
    ["Wie alt sind Sie?","Kaç yaşındasınız?"],
    ["Ich bin ledig und habe keine Kinder.","Bekârım ve çocuğum yok."],
    ["Meine Telefonnummer ist ...","Telefon numaram ..."]
  ],
  dlg: { t: "Seminerde", l: [
    ["Tom","Guten Tag! Mein Name ist Tom Fischer.","İyi günler! Adım Tom Fischer."],
    ["Elif","Freut mich. Ich bin Elif Demir.","Memnun oldum. Ben Elif Demir."],
    ["Tom","Was machen Sie beruflich, Frau Demir?","Ne iş yapıyorsunuz Bayan Demir?"],
    ["Elif","Ich bin Ingenieurin. Ich arbeite bei Bosch. Und Sie?","Mühendisim. Bosch’ta çalışıyorum. Siz?"],
    ["Tom","Ich arbeite als Lehrer in Köln.","Köln’de öğretmen olarak çalışıyorum."],
    ["Elif","Wohnen Sie auch in Köln?","Köln’de mi oturuyorsunuz?"],
    ["Tom","Nein, ich wohne nicht in Köln. Ich wohne in Bonn.","Hayır, Köln’de oturmuyorum. Bonn’da oturuyorum."],
    ["Elif","Sind Sie verheiratet?","Evli misiniz?"],
    ["Tom","Ja, und wir haben zwei Kinder. Und Sie?","Evet, iki çocuğumuz var. Siz?"],
    ["Elif","Ich bin ledig und lebe allein.","Bekârım ve yalnız yaşıyorum."]
  ],
    q: [
      ["Elif’in mesleği ne?","Mühendis|Öğretmen|Doktor"],
      ["Tom nerede oturuyor?","Bonn|Köln|Berlin"],
      ["Tom’un kaç çocuğu var?","İki|Bir|Hiç yok"]
    ] },
  pron: { h: "Kelime vurgusu", p: "Almanca kelimelerde vurgu çoğunlukla ilk hecededir. Yabancı kökenli meslek adlarında ise sona kayar. Büyük harfli heceyi güçlü söyle.", w: [
    ["arbeiten","AR-bei-ten"],
    ["Lehrer","LEH-rer"],
    ["Student","Stu-DENT"],
    ["Ingenieur","In-ge-ni-EUR"],
    ["Friseur","Fri-SEUR"],
    ["verheiratet","ver-HEI-ra-tet"]
  ] },
  wr: {"p":"Kısa bir profil yaz: ad, meslek, şehir, yaş, medeni hâl.","m":"Ich heiße Elif Demir. Ich bin Ingenieurin und arbeite bei Bosch. Ich wohne in Ankara. Ich bin dreißig Jahre alt. Ich bin ledig und habe keine Kinder."},
  ex: [
    ["c","Was ___ Sie beruflich?","machen|macht|mache","Resmî Sie → -en"],
    ["c","Er ___ als Kellner.","arbeitet|arbeit|arbeiten","Kök -t ile bitiyor: araya e girer."],
    ["c","Ich arbeite ___ Siemens.","bei|als|in","Firma adı → bei"],
    ["c","Ich arbeite ___ Ingenieur.","als|bei|in","Meslek → als"],
    ["c","Wir ___ in Ankara.","wohnen|wohnt|wohne","wir → mastar hâli"],
    ["c","Ich bin ___ verheiratet. (değilim)","nicht|kein|nein","Sıfatı nicht olumsuzlar."],
    ["c","Ayşe ist ___. (doktor)","Ärztin|Arzt|Ärzte","Kadın: Ärztin"],
    ["c","___ ihr Kinder?","Habt|Haben|Hast","ihr → habt"],
    ["c","47 = ?","siebenundvierzig|vierundsiebzig|vierzigundsieben","Önce birler: sieben-und-vierzig"],
    ["o","Köln’de oturmuyorum.","Ich wohne nicht in Köln.","",""],
    ["o","Bosch’ta mühendis olarak çalışıyorum.","Ich arbeite als Ingenieur bei Bosch.","Ich arbeite bei Bosch als Ingenieur",""],
    ["w","30 yaşındayım.","Ich bin dreißig Jahre alt|Ich bin 30 Jahre alt|Ich bin dreißig|Ich bin 30","Yaş için haben değil sein kullanılır."],
    ["w","Evliyim ve iki çocuğum var.","Ich bin verheiratet und habe zwei Kinder|Ich bin verheiratet und ich habe zwei Kinder|Ich bin verheiratet und habe 2 Kinder",""]
  ],
  sc: "Bir seminerde yeni biriyle tanışıyorsun. Meslek, iş yeri, şehir, yaş, medeni hâl ve telefon numarası konuşuyorsunuz."
},
{ n: 3, tr: "Aile ve diller",
  book: {"kb":[17,20],"ab":[18,23],"test":22,"voc":23},
  can: [
    "Aileni tanıtmak",
    "Evet/hayır sorusu sormak",
    "ja, nein ve doch ile cevap vermek",
    "Konuştuğun dilleri söylemek"
  ],
  gram: [
    {"h":"mein / dein: benim / senin","p":"Türkçedeki -im/-in eki yerine ayrı kelime gelir ve ismin artikeline uyar. die ve çoğul için sonuna -e eklenir.","t":[["Artikel","benim","senin"],["der Vater","mein Vater","dein Vater"],["das Kind","mein Kind","dein Kind"],["die Mutter","meine Mutter","deine Mutter"],["die Eltern (çoğul)","meine Eltern","deine Eltern"]]},
    {"h":"Evet/hayır sorusu: fiil başa","p":"Türkçedeki mi/mı yoktur. Fiili başa alman yeter: Du sprichst Deutsch. → Sprichst du Deutsch?"},
    {"h":"ja, nein, doch","p":"Soru olumsuzsa ve sen aksini söylüyorsan “ja” değil “doch” dersin. Türkçedeki “yoo, evliyim” gibi.","t":[["Soru","Cevap"],["Bist du verheiratet?","Ja. / Nein."],["Bist du nicht verheiratet?","Doch, ich bin verheiratet."],["Bist du nicht verheiratet?","Nein, ich bin ledig."]]},
    {"h":"sprechen: e → i","p":"Bazı fiillerde yalnız du ve er/sie için kökteki sesli değişir.","t":[["ich","du","er/sie","wir","ihr","sie/Sie"],["spreche","sprichst","spricht","sprechen","sprecht","sprechen"]]}
  ],
  map: [
    [0,1,2,9],
    [8,12],
    [3,4],
    [5,6]
  ],
  words: `
die Familie|Familien|aile|Meine Familie lebt in Ankara.
der Vater|Väter|baba|Mein Vater heißt Kemal.
die Mutter|Mütter|anne|Das ist meine Mutter.
pl Eltern||anne baba|Meine Eltern wohnen in Mersin.
der Sohn|Söhne|oğul|Ist das dein Sohn?
die Tochter|Töchter|kız evlat|Meine Tochter ist drei Jahre alt.
der Bruder|Brüder|erkek kardeş|Mein Bruder ist Student.
die Schwester|Schwestern|kız kardeş|Hast du eine Schwester?
pl Geschwister||kardeşler|Ich habe zwei Geschwister.
der Großvater|Großväter|büyükbaba, dede|Mein Großvater ist achtzig.
die Großmutter|Großmütter|büyükanne|Meine Großmutter lebt allein.
der Opa|Opas|dede|Opa kommt aus Konya.
die Oma|Omas|nine, babaanne, anneanne|Oma spricht kein Englisch.
pl Großeltern||büyükanne ve büyükbaba|Meine Großeltern leben zusammen.
der Enkel|Enkel|erkek torun|Er hat einen Enkel.
die Enkelin|Enkelinnen|kız torun|Meine Enkelin heißt Ela.
der Mann|Männer|adam; koca|Das ist mein Mann.
der Freund|Freunde|erkek arkadaş|Das ist mein Freund Ali.
die Freundin|Freundinnen|kız arkadaş|Meine Freundin heißt Elif.
das Foto|Fotos|fotoğraf|Das Foto ist schön.
die Sprache|Sprachen|dil|Welche Sprachen sprichst du?
sprechen||konuşmak|Sprichst du Deutsch?
Türkisch||Türkçe|Meine Muttersprache ist Türkisch.
ein bisschen||biraz|Ich spreche ein bisschen Deutsch.
doch||yoo, aksine (olumsuz soruya)|Doch, das ist mein Bruder.
`,
  phr: [
    ["Wer ist das? – Das ist mein Bruder.","Bu kim? – Bu benim erkek kardeşim."],
    ["Ist das deine Tochter?","Bu senin kızın mı?"],
    ["Das sind meine Eltern.","Bunlar benim annemle babam."],
    ["Welche Sprachen sprechen Sie?","Hangi dilleri konuşuyorsunuz?"],
    ["Ich spreche Türkisch und ein bisschen Deutsch.","Türkçe ve biraz Almanca konuşuyorum."],
    ["Meine Muttersprache ist Türkisch.","Ana dilim Türkçe."]
  ],
  dlg: { t: "Aile fotoğrafları", l: [
    ["Lena","Wer ist das? Ist das dein Vater?","Bu kim? Baban mı?"],
    ["Deniz","Nein, das ist mein Opa. Er heißt Ahmet und ist achtzig.","Hayır, bu dedem. Adı Ahmet, seksen yaşında."],
    ["Lena","Und das? Sind das deine Geschwister?","Ya bunlar? Kardeşlerin mi?"],
    ["Deniz","Ja, das sind mein Bruder Can und meine Schwester Ela.","Evet, erkek kardeşim Can ve kız kardeşim Ela."],
    ["Lena","Spricht deine Schwester Deutsch?","Kız kardeşin Almanca konuşuyor mu?"],
    ["Deniz","Ja, sie spricht Deutsch und Englisch. Sie wohnt in Berlin.","Evet, Almanca ve İngilizce konuşuyor. Berlin’de oturuyor."],
    ["Lena","Und dein Bruder? Spricht er nicht Deutsch?","Ya erkek kardeşin? Almanca konuşmuyor mu?"],
    ["Deniz","Doch, aber nur ein bisschen.","Yoo konuşuyor, ama yalnızca biraz."]
  ],
    q: [
      ["Fotoğraftaki Ahmet kim?","Deniz’in dedesi|Deniz’in babası|Deniz’in kardeşi"],
      ["Ela nerede oturuyor?","Berlin|Ankara|Köln"],
      ["Can Almanca konuşuyor mu?","Biraz konuşuyor|Hiç konuşmuyor|Çok iyi konuşuyor"]
    ] },
  pron: { h: "Soruda ezgi", p: "Fiille başlayan evet/hayır sorusunda ses sonda yukarı çıkar. Soru kelimesiyle başlayanda aşağı iner.", w: [
    ["Ist das dein Vater?","sonda yukarı"],
    ["Sprichst du Deutsch?","sonda yukarı"],
    ["Wer ist das?","sonda aşağı"],
    ["Wie heißt deine Schwester?","sonda aşağı"],
    ["Bist du verheiratet?","sonda yukarı"]
  ] },
  wr: {"p":"Ailenden iki kişiyi tanıt: kim, adı, yaşı, nerede oturuyor, hangi dili konuşuyor.","m":"Das ist meine Schwester. Sie heißt Ela und ist dreißig Jahre alt. Sie wohnt in Berlin und spricht Deutsch. Das ist mein Vater. Er spricht nur Türkisch."},
  ex: [
    ["c","Das ist ___ Mutter. (benim)","meine|mein|meinen","die Mutter → meine"],
    ["c","Ist das ___ Bruder? (senin)","dein|deine|mein","der Bruder → dein"],
    ["c","Das sind ___ Eltern. (benim)","meine|mein|dein","Çoğul → meine"],
    ["c","Bist du nicht verheiratet? – ___, ich bin verheiratet.","Doch|Ja|Nein","Olumsuz soruya olumlu cevap: doch"],
    ["c","Ist das deine Schwester? – ___, das ist meine Freundin.","Nein|Doch|Ja",""],
    ["c","Er ___ Deutsch und Türkisch.","spricht|sprecht|sprechen","e → i: er spricht"],
    ["c","___ du Englisch?","Sprichst|Sprechst|Spricht","du sprichst"],
    ["c","Das ist mein Vater. ___ heißt Kemal.","Er|Sie|Es",""],
    ["o","Türkçe konuşuyor musun?","Sprichst du Türkisch?","","Evet/hayır sorusunda fiil başta."],
    ["o","Bu benim kız kardeşim.","Das ist meine Schwester.","",""],
    ["o","Biraz Almanca konuşuyorum.","Ich spreche ein bisschen Deutsch.","",""],
    ["w","Bunlar benim çocuklarım.","Das sind meine Kinder","Çoğulda “Das sind”."],
    ["w","Bu senin oğlun mu?","Ist das dein Sohn",""]
  ],
  sc: "Telefonundaki aile fotoğraflarını bir arkadaşına gösteriyorsun. Kim olduklarını, ne iş yaptıklarını ve hangi dilleri konuştuklarını anlatıyorsun."
}
]);
