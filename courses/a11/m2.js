/* Almanca A1.1, modül 2. Biçim açıklaması: README.md. İçerik özgündür, kitaptan metin kopyalanmaz. */
addLessons("a11", [
{ n: 4, tr: "Mobilya ve fiyatlar",
  book: {"kb":[25,28],"ab":[30,35],"test":34,"voc":35},
  extra: [1000,10000],
  can: [
    "Fiyat sormak ve söylemek",
    "Bir eşyayı beğenip beğenmediğini söylemek",
    "100–1.000.000 arası sayılar",
    "der/das/die ile er/es/sie eşlemesi"
  ],
  gram: [
    {"h":"der, das, die","p":"Türkçede karşılığı yok. Her isim bir artikelle doğar; kelimeyi artikelsiz ezberlemek yarım ezberlemektir. Bu kursta renkler hep aynı: der mavi, das yeşil, die kırmızı.","t":[["Artikel","Örnek","Yerine geçen"],["der","der Tisch","er"],["das","das Bett","es"],["die","die Lampe","sie"],["die (çoğul)","die Stühle","sie"]]},
    {"h":"Artikeli tahmin ettiren ekler","p":"Kesin sonuç vermez ama işini epey kolaylaştırır.","t":[["Ek / grup","Artikel","Örnek"],["-ung, -heit, -keit, -ion, -in","die","die Rechnung"],["-e (çoğu)","die","die Lampe"],["-chen, -um","das","das Brötchen"],["günler, aylar, mevsimler","der","der Montag"],["-er ile biten kişi ve aletler","der","der Drucker"]]},
    {"h":"er / es / sie eşya için de kullanılır","p":"Der Tisch ist schön. Er kostet 90 Euro. Türkçede hepsi “o”; Almancada artikele bakıp seçersin."},
    {"h":"sehr ve zu","p":"sehr = çok (olumlu ya da nötr), zu = fazla (şikâyet). Sehr groß = çok büyük; zu groß = fazla büyük, işime gelmez."},
    {"h":"Büyük sayılar ve fiyat","p":"345 = drei-hundert-fünf-und-vierzig. 2.500 = zwei-tausend-fünf-hundert. 3,50 € = drei Euro fünfzig. Almancada binlik ayıracı nokta, ondalık virgüldür (Türkçedeki gibi)."}
  ],
  map: [
    [["c","___ Stuhl","der|die|das","der Stuhl, die Stühle"],["c","___ Bett","das|der|die","das Bett, die Betten"],["c","___ Lampe","die|der|das","-e ile bitiyor: çoğu die"]],
    [["c","___ Wohnung","die|der|das","-ung → die"],["c","___ Brötchen","das|der|die","-chen → das"],["c","___ Sommer","der|das|die","Mevsim → der"]],
    [0,1,2],
    [4,8],
    [5,6,["c","1.200 = ?","tausendzweihundert|zwölftausend|hundertzwanzig",""]]
  ],
  words: `
der Tisch|Tische|masa|Der Tisch ist schön.
der Stuhl|Stühle|sandalye|Der Stuhl kostet 40 Euro.
die Lampe|Lampen|lamba|Die Lampe ist modern.
der Schrank|Schränke|dolap|Der Schrank ist zu groß.
das Bett|Betten|yatak|Das Bett ist praktisch.
das Sofa|Sofas|kanepe|Das Sofa ist teuer.
der Sessel|Sessel|koltuk|Der Sessel ist sehr schön.
der Teppich|Teppiche|halı|Der Teppich kommt aus der Türkei.
das Bild|Bilder|resim, tablo|Das Bild ist hässlich.
das Regal|Regale|raf|Das Regal ist klein.
pl Möbel||mobilya|Die Möbel sind günstig.
der Preis|Preise|fiyat|Der Preis ist gut.
das Angebot|Angebote|teklif, kampanya|Das ist ein Angebot.
kosten||fiyatı ... olmak|Wie viel kostet das?
teuer||pahalı|Das ist zu teuer.
billig||ucuz|Der Stuhl ist billig.
günstig||uygun fiyatlı|Das ist sehr günstig.
schön||güzel|Das Bild ist schön.
hässlich||çirkin|Die Lampe ist hässlich.
groß||büyük|Der Tisch ist groß.
klein||küçük|Das Bett ist zu klein.
lang||uzun|Das Sofa ist sehr lang.
kurz||kısa|Der Teppich ist kurz.
modern||modern|Die Möbel sind modern.
praktisch||kullanışlı|Das Regal ist praktisch.
sehr||çok|Sehr schön!
zu||fazla, aşırı|Das ist zu groß.
nur||sadece|Er kostet nur 20 Euro.
`,
  phr: [
    ["Wie viel kostet der Tisch?","Masa ne kadar?"],
    ["Er kostet nur 90 Euro.","Sadece 90 avro."],
    ["Das ist aber teuer!","Ama bu pahalı!"],
    ["Das ist günstig.","Bu uygun."],
    ["Wie findest du das Sofa?","Kanepeyi nasıl buluyorsun?"],
    ["Sehr schön, aber zu groß.","Çok güzel ama fazla büyük."],
    ["Brauchen Sie Hilfe?","Yardıma ihtiyacınız var mı?"]
  ],
  dlg: { t: "Mobilya mağazasında", l: [
    ["Verkäufer","Guten Tag! Brauchen Sie Hilfe?","İyi günler! Yardım gerekiyor mu?"],
    ["Lena","Ja, bitte. Wie viel kostet der Tisch?","Evet, lütfen. Masa ne kadar?"],
    ["Verkäufer","Er kostet zweihundertneunundvierzig Euro.","249 avro."],
    ["Lena","Das ist aber teuer!","Ama bu pahalı!"],
    ["Verkäufer","Und der Tisch hier? Er ist klein, aber sehr praktisch. Er kostet nur neunundachtzig Euro.","Ya buradaki masa? Küçük ama çok kullanışlı. Sadece 89 avro."],
    ["Lena","Oh, er ist schön. Und die Lampe?","A, güzelmiş. Ya lamba?"],
    ["Verkäufer","Sie kostet fünfunddreißig Euro. Das ist ein Angebot.","35 avro. Bu bir kampanya."],
    ["Lena","Super! Und die Stühle?","Harika! Ya sandalyeler?"],
    ["Verkäufer","Sie kosten vierzig Euro.","40 avro."]
  ],
    q: [
      ["İlk masa kaç avro?","249|294|229"],
      ["Küçük masa için ne deniyor?","Çok kullanışlı|Çok çirkin|Fazla pahalı"],
      ["Lamba kaç avro?","35|53|40"]
    ] },
  pron: { h: "Uzun ve kısa sesli", p: "Sesliden sonra tek sessiz, h ya da ie varsa uzun; çift sessiz varsa kısa okunur. Türkçede bu ayrım olmadığı için özellikle abart.", w: [
    ["schön","uzun ö"],
    ["das Regal","uzun a: Re-gaal"],
    ["der Stuhl","uzun u: h okunmaz"],
    ["das Bett","kısa e"],
    ["der Teppich","kısa e"],
    ["die Lampe","kısa a"]
  ] },
  wr: {"p":"Bir eşyanı satıyorsun. Üç cümlelik ilan yaz: nasıl, kaç para.","m":"Der Tisch ist modern und praktisch. Er ist nicht zu groß. Er kostet nur fünfzig Euro."},
  ex: [
    ["c","Der Tisch ist schön und ___ kostet nur 90 Euro.","er|es|sie","der → er"],
    ["c","Wie viel kostet die Lampe? – ___ kostet 35 Euro.","Sie|Er|Es","die → sie"],
    ["c","Das Bett ist praktisch, aber ___ ist zu klein.","es|er|sie","das → es"],
    ["c","Wie viel ___ die Stühle?","kosten|kostet|kostest","Çoğul özne → kosten"],
    ["c","900 Euro? Das ist ___ teuer! (fazla)","zu|sehr|nur","Şikâyet → zu"],
    ["c","345 = ?","dreihundertfünfundvierzig|dreihundertvierundfünfzig|dreihundertvierzigfünf",""],
    ["c","4,20 € = ?","vier Euro zwanzig|vier zwanzig Euro|zwanzig Euro vier",""],
    ["c","teuer ↔ ?","billig|groß|schön",""],
    ["o","Dolap çok büyük.","Der Schrank ist sehr groß.","",""],
    ["o","Sandalye ne kadar?","Wie viel kostet der Stuhl?","",""],
    ["w","Kanepe güzel ama fazla pahalı.","Das Sofa ist schön aber zu teuer|Das Sofa ist schön aber es ist zu teuer","aber’den önce virgül gelir."],
    ["w","Lamba modern.","Die Lampe ist modern",""]
  ],
  sc: "Bir mobilya mağazasındasın. Satıcıya fiyat soruyorsun, eşyaları beğenip beğenmediğini söylüyorsun."
},
{ n: 5, tr: "Eşyalar, renk ve malzeme",
  book: {"kb":[29,32],"ab":[36,41],"test":40,"voc":41},
  can: [
    "Bir şeyin Almancasını sormak",
    "Eşyayı renk, şekil ve malzemeyle tarif etmek",
    "ein/eine ve kein/keine kullanmak"
  ],
  gram: [
    {"h":"ein / eine: bir","p":"İlk kez söz ettiğin şeye ein, artık bilinen şeye der/das/die dersin: Das ist ein Buch. Das Buch ist neu.","t":[["","belirli","bir","... değil / yok"],["der","der Schlüssel","ein Schlüssel","kein Schlüssel"],["das","das Buch","ein Buch","kein Buch"],["die","die Brille","eine Brille","keine Brille"],["çoğul","die Taschen","Taschen","keine Taschen"]],"tip":"“Bir”in çoğulu olmaz, bu yüzden çoğulda ein düşer. kein’ın çoğulu vardır: keine."},
    {"h":"kein mi, nicht mi?","p":"İsmi olumsuzluyorsan kein: Das ist kein Buch. Sıfat, fiil veya yer olumsuzlanıyorsa nicht: Das ist nicht schön."},
    {"h":"aus + malzeme","p":"Die Flasche ist aus Glas. = Şişe camdan. Malzeme adı artikelsiz kullanılır: aus Holz, aus Metall, aus Plastik."}
  ],
  map: [
    [0,1,2],
    [4,5,9],
    [6,["c","Der Tisch ist aus ___. (ahşap)","Holz|der Holz|ein Holz","Malzeme artikelsiz"]]
  ],
  words: `
die Brille|Brillen|gözlük|Die Brille ist rund.
der Schlüssel|Schlüssel|anahtar|Das ist mein Schlüssel.
die Tasche|Taschen|çanta|Die Tasche ist braun.
die Uhr|Uhren|saat|Das ist eine Uhr.
das Buch|Bücher|kitap|Das Buch ist neu.
die Flasche|Flaschen|şişe|Die Flasche ist aus Glas.
der Kugelschreiber|Kugelschreiber|tükenmez kalem|Der Kugelschreiber ist blau.
der Bleistift|Bleistifte|kurşun kalem|Das ist kein Bleistift.
das Feuerzeug|Feuerzeuge|çakmak|Ist das ein Feuerzeug?
die Kette|Ketten|kolye, zincir|Die Kette ist aus Metall.
der Fotoapparat|Fotoapparate|fotoğraf makinesi|Der Fotoapparat ist teuer.
das Wort|Wörter|kelime|Wie schreibt man das Wort?
die Farbe|Farben|renk|Die Farbe ist schön.
rot||kırmızı|Die Tasche ist rot.
blau||mavi|Der Stuhl ist blau.
grün||yeşil|Die Flasche ist grün.
gelb||sarı|Der Bleistift ist gelb.
schwarz||siyah|Die Brille ist schwarz.
weiß||beyaz|Das Papier ist weiß.
braun||kahverengi|Der Tisch ist braun.
rund||yuvarlak|Die Uhr ist rund.
eckig||köşeli|Der Tisch ist eckig.
neu||yeni|Das Handy ist neu.
das Holz||ahşap, odun|Der Tisch ist aus Holz.
das Metall||metal|Die Kette ist aus Metall.
das Plastik||plastik|Der Stuhl ist aus Plastik.
das Glas|Gläser|cam; bardak|Das ist aus Glas.
das Papier|Papiere|kâğıt|Das ist aus Papier.
bestellen||sipariş etmek|Ich bestelle die Brille.
`,
  phr: [
    ["Wie heißt das auf Deutsch?","Bunun Almancası ne?"],
    ["Wie schreibt man das?","Bu nasıl yazılır?"],
    ["Noch einmal, bitte.","Bir daha lütfen."],
    ["Das ist kein Kugelschreiber, das ist ein Bleistift.","Bu tükenmez değil, kurşun kalem."],
    ["Die Brille ist schwarz und rund.","Gözlük siyah ve yuvarlak."],
    ["Sie ist aus Plastik.","O, plastikten (die Brille)."]
  ],
  dlg: { t: "Kayıp eşya bürosunda", l: [
    ["Mann","Guten Tag. Meine Tasche ist weg!","İyi günler. Çantam kayıp!"],
    ["Frau","Welche Farbe hat sie?","Ne renk?"],
    ["Mann","Sie ist braun und eckig.","Kahverengi ve köşeli."],
    ["Frau","Ist das die Tasche?","Çanta bu mu?"],
    ["Mann","Nein, das ist keine Tasche. Das ist ein Koffer!","Hayır, bu çanta değil. Bu bir bavul!"],
    ["Frau","Oh, Entschuldigung. Und das hier?","Ah, pardon. Ya bu?"],
    ["Mann","Ja! Das ist meine Tasche.","Evet! Bu benim çantam."],
    ["Frau","Was ist das? Ist das eine Brille?","Bu ne? Gözlük mü?"],
    ["Mann","Ja, das ist meine Brille. Sie ist aus Plastik.","Evet, bu benim gözlüğüm. Plastikten."],
    ["Frau","Und wie heißt das auf Deutsch?","Peki bunun Almancası ne?"],
    ["Mann","Das ist ein Feuerzeug.","Bu bir çakmak."]
  ],
    q: [
      ["Çanta ne renk?","Kahverengi|Siyah|Kırmızı"],
      ["Görevli önce ne gösteriyor?","Bir bavul|Bir çanta|Bir gözlük"],
      ["Gözlük neyden yapılmış?","Plastik|Metal|Cam"]
    ] },
  pron: { h: "Cümle vurgusu", p: "Cümlede yeni olan ya da düzeltilen bilgi vurgulanır. Büyük harfli kelimeyi güçlü söyle.", w: [
    ["Das ist ein Bleistift.","ein BLEIstift"],
    ["Das ist kein Bleistift, das ist ein Kugelschreiber.","ein KUgelschreiber"],
    ["Die Tasche ist nicht schwarz, sie ist braun.","BRAUN"],
    ["Wie heißt das auf Deutsch?","auf DEUTSCH"]
  ] },
  wr: {"p":"Kaybettiğin bir eşyayı tarif et: ne, renk, şekil, malzeme.","m":"Meine Brille ist weg. Sie ist schwarz und rund. Sie ist aus Plastik und ganz neu."},
  ex: [
    ["c","Das ist ___ Brille.","eine|ein|einen","die → eine"],
    ["c","Das ist ___ Schlüssel.","ein|eine|einen","der → ein"],
    ["c","Das ist ein Buch. ___ Buch ist neu.","Das|Der|Ein","Artık bilinen kitap → das Buch"],
    ["c","Das ist kein Kugelschreiber. Das ist ___ Bleistift.","ein|eine|keine",""],
    ["c","Nein, das ist ___ Uhr. (değil)","keine|kein|nicht","İsim + die → keine"],
    ["c","Das sind ___ Taschen. (değil)","keine|kein|nicht","Çoğul → keine"],
    ["c","Die Flasche ist ___ Glas.","aus|von|in",""],
    ["c","Wie ___ man das?","schreibt|schreiben|schreibst","man → er gibi çekilir"],
    ["o","Bunun Almancası ne?","Wie heißt das auf Deutsch?","",""],
    ["o","Bu bir anahtar değil.","Das ist kein Schlüssel.","",""],
    ["w","Bu bir çanta.","Das ist eine Tasche",""],
    ["w","Gözlük siyah ve yuvarlak.","Die Brille ist schwarz und rund|Die Brille ist rund und schwarz",""]
  ],
  sc: "Kayıp eşya bürosundasın. Kaybettiğin eşyayı renk, şekil ve malzemesiyle tarif ediyorsun."
},
{ n: 6, tr: "Ofis ve telefon",
  book: {"kb":[33,36],"ab":[42,47],"test":46,"voc":47},
  can: [
    "Telefonda konuşmaya başlamak ve bitirmek",
    "Neye ihtiyacın olduğunu söylemek",
    "İsimleri çoğul yapmak",
    "Akkusativ (-i hâli)"
  ],
  gram: [
    {"h":"Akkusativ: yalnız der değişir","p":"haben, brauchen, suchen gibi fiillerin nesnesi Akkusativ olur. Rahatlatan kısmı şu: das, die ve çoğul aynı kalır; yalnız der → den.","t":[["","özne","nesne: belirli","nesne: bir","nesne: yok"],["der","der Drucker","den Drucker","einen Drucker","keinen Drucker"],["das","das Handy","das Handy","ein Handy","kein Handy"],["die","die Maus","die Maus","eine Maus","keine Maus"],["çoğul","die Stifte","die Stifte","Stifte","keine Stifte"]],"tip":"Türkçeye çevirip karar verme: “yazıcıya ihtiyacım var” Türkçede -e hâlidir ama brauchen Akkusativ ister. Fiili nesnesiyle ezberle: etwas brauchen."},
    {"h":"Çoğul: artikel hep die","p":"Tek bir kural yok, bu yüzden kelimeyi üçlü ezberle: der Stift, die Stifte.","t":[["Tip","Örnek"],["-e / ¨-e","der Stift → Stifte, der Stuhl → Stühle"],["-(e)n","die Lampe → Lampen, die Rechnung → Rechnungen"],["-er / ¨-er","das Bild → Bilder, das Buch → Bücher"],["-s","das Handy → Handys, das Büro → Büros"],["değişmez","der Drucker → Drucker"]]},
    {"h":"Telefon kalıpları","p":"Açarken ismini söylersin: Kaya, guten Tag. Kapatırken görüşmek değil duyuşmak denir: Auf Wiederhören."}
  ],
  map: [
    [0,1,4,5,8],
    [6,7,["c","die Lampe → zwei ___","Lampen|Lampes|Lampe","-e ile biten die kelimeler: -n"]],
    [["c","Telefonu kapatırken ne dersin?","Auf Wiederhören|Auf Wiedersehen|Gute Nacht","hören = duymak"],["c","Telefonda kendini nasıl tanıtırsın?","Hier ist Deniz Kaya.|Das bin Deniz Kaya.|Er ist Deniz Kaya.",""]]
  ],
  words: `
das Büro|Büros|ofis|Das Büro ist klein.
der Computer|Computer|bilgisayar|Ich brauche einen Computer.
der Laptop|Laptops|dizüstü bilgisayar|Der Laptop ist neu.
der Drucker|Drucker|yazıcı|Wir haben keinen Drucker.
der Bildschirm|Bildschirme|ekran|Der Bildschirm ist groß.
die Maus|Mäuse|fare|Ich suche die Maus.
die Tastatur|Tastaturen|klavye|Die Tastatur ist alt.
das Handy|Handys|cep telefonu|Hast du ein Handy?
das Telefon|Telefone|telefon|Das Telefon ist schwarz.
der Stift|Stifte|kalem|Hast du einen Stift?
der Kalender|Kalender|takvim, ajanda|Ich brauche einen Kalender.
der Termin|Termine|randevu|Ich habe heute einen Termin.
die Rechnung|Rechnungen|fatura, hesap|Ich suche die Rechnung.
das Formular|Formulare|form|Das Formular ist lang.
der Brief|Briefe|mektup|Ich schreibe einen Brief.
die E-Mail|E-Mails|e-posta|Ich schreibe eine E-Mail.
die Nummer|Nummern|numara|Wie ist die Nummer?
der Chef|Chefs|şef, patron|Der Chef ist nicht da.
der Kollege|Kollegen|iş arkadaşı|Mein Kollege heißt Tom.
brauchen||-e ihtiyacı olmak|Ich brauche einen Stift.
suchen||aramak|Was suchst du?
schreiben||yazmak|Schreibst du eine E-Mail?
da||burada, mevcut|Ist Herr Weber da?
alt||eski; yaşlı|Der Drucker ist alt.
`,
  phr: [
    ["Guten Tag, hier ist Deniz Kaya.","İyi günler, ben Deniz Kaya. (telefonda)"],
    ["Ist Herr Weber da?","Bay Weber orada mı?"],
    ["Ich brauche einen Termin.","Bir randevuya ihtiyacım var."],
    ["Hast du einen Stift? – Nein, tut mir leid.","Kalemin var mı? – Yok, kusura bakma."],
    ["Ich suche den Schlüssel.","Anahtarı arıyorum."],
    ["Vielen Dank. Auf Wiederhören!","Çok teşekkürler. İyi günler! (telefonda)"]
  ],
  dlg: { t: "Telefonda", l: [
    ["Frau Keller","Firma Kolb, Keller, guten Tag.","Kolb firması, Keller, iyi günler."],
    ["Deniz","Guten Tag, hier ist Deniz Kaya. Ist Herr Weber da?","İyi günler, ben Deniz Kaya. Bay Weber orada mı?"],
    ["Frau Keller","Nein, er ist heute nicht im Büro.","Hayır, bugün ofiste değil."],
    ["Deniz","Schade. Ich brauche einen Termin.","Yazık. Bir randevuya ihtiyacım var."],
    ["Frau Keller","Kein Problem. Haben Sie einen Stift?","Sorun değil. Kaleminiz var mı?"],
    ["Deniz","Ja, ich habe einen Stift und einen Kalender.","Evet, kalemim ve takvimim var."],
    ["Frau Keller","Gut. Haben Sie auch die Rechnung?","Güzel. Fatura da sizde mi?"],
    ["Deniz","Nein, ich suche die Rechnung noch.","Hayır, faturayı hâlâ arıyorum."],
    ["Frau Keller","Dann schreiben Sie bitte eine E-Mail.","O hâlde lütfen bir e-posta yazın."],
    ["Deniz","Gut, vielen Dank. Auf Wiederhören!","Tamam, çok teşekkürler. İyi günler!"]
  ],
    q: [
      ["Herr Weber nerede?","Bugün ofiste değil|Ofiste|Telefonda konuşuyor"],
      ["Deniz’in neye ihtiyacı var?","Randevuya|Yazıcıya|Kaleme"],
      ["Deniz neyi arıyor?","Faturayı|Takvimi|Telefonu"]
    ] },
  pron: { h: "ü sesi ve u–ü farkı", p: "Türkçe ü ile aynı, burada avantajlısın. Tekil u, çoğulda ü olabilir; duyup ayırt etmen gerekir.", w: [
    ["der Stuhl, die Stühle","u → ü (uzun)"],
    ["das Buch, die Bücher","u → ü (uzun)"],
    ["die Mutter, die Mütter","u → ü (kısa)"],
    ["der Bruder, die Brüder","u → ü (uzun)"],
    ["das Büro","kısa ü, vurgu sonda: Bü-RO"],
    ["fünf","kısa ü"]
  ] },
  wr: {"p":"Bay Weber’e kısa bir e-posta yaz: yazıcıya ihtiyacın var ve randevu istiyorsun.","m":"Guten Tag Herr Weber, ich brauche einen Drucker. Wir haben leider keinen Drucker im Büro. Ich brauche auch einen Termin. Vielen Dank! Deniz Kaya"},
  ex: [
    ["c","Ich brauche ___ Drucker. (bir)","einen|ein|eine","der + Akkusativ → einen"],
    ["c","Ich suche ___ Handy. (belirli)","das|den|die","das değişmez"],
    ["c","Hast du ___ Stift? (bir)","einen|ein|eine","der Stift → einen"],
    ["c","Ich habe heute ___ Termin. (yok)","keinen|kein|keine","der Termin → keinen"],
    ["c","Er sucht ___ Schlüssel. (belirli, tekil)","den|der|das","der → den"],
    ["c","Ich brauche ___ Rechnung. (bir)","eine|einen|ein","die değişmez"],
    ["c","zwei ___ (Handy)","Handys|Handyn|Handies",""],
    ["c","drei ___ (Buch)","Bücher|Buche|Buchs",""],
    ["c","___ Drucker ist alt. (özne)","Der|Den|Einen","Özne Akkusativ olmaz."],
    ["o","Bir bilgisayara ihtiyacım var.","Ich brauche einen Computer.","Einen Computer brauche ich",""],
    ["o","Bugün randevun var mı?","Hast du heute einen Termin?","Hast du einen Termin heute",""],
    ["w","Cep telefonunu arıyorum.","Ich suche das Handy",""],
    ["w","Takvime ihtiyacım yok.","Ich brauche keinen Kalender","der Kalender → keinen"]
  ],
  sc: "Bir firmayı telefonla arıyorsun. Kendini tanıtıyor, birini soruyor ve randevu istiyorsun."
}
]);
