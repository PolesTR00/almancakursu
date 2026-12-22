/* Almanca A1.1, modül 3. Biçim açıklaması: README.md. İçerik özgündür, kitaptan metin kopyalanmaz. */
addLessons("a11", [
{ n: 7, tr: "Hobiler ve yetenekler",
  book: {"kb":[41,44],"ab":[54,59],"test":58,"voc":59},
  can: [
    "Neyi yapabildiğini söylemek",
    "İltifat etmek ve teşekkür etmek",
    "Hobilerden konuşmak",
    "Rica etmek"
  ],
  gram: [
    {"h":"können: -ebilmek","p":"Türkçede ek, Almancada ayrı fiil. ich ile er/sie aynıdır ve ek almaz.","t":[["ich","du","er/sie","wir","ihr","sie/Sie"],["kann","kannst","kann","können","könnt","können"]]},
    {"h":"Cümle kıskacı: asıl fiil en sonda","p":"können ikinci sırada, asıl fiil mastar hâliyle en sonda durur. Aradaki her şey bu ikisinin içine girer. Türkçedeki gibi fiilin sona gitmesi burada işine yarar.","t":[["1","2","orta","son"],["Du","kannst","sehr gut","kochen."],["Ich","kann","leider nicht","schwimmen."],["Kannst","du","Gitarre","spielen?"]]},
    {"h":"Rica: Kannst du ...?","p":"Kannst du das bitte wiederholen? = Bunu tekrar eder misin? Resmî: Können Sie das bitte wiederholen? Derste en çok işine yarayacak cümle budur."},
    {"h":"Ne sıklıkla?","p":"immer (her zaman) – oft (sık) – manchmal (bazen) – nie (asla). Fiilden sonra gelir: Ich koche oft."}
  ],
  map: [
    [0,1,2],
    [3,7,9],
    [4,11],
    [6,["c","Ich koche ___. (bazen)","manchmal|immer|nie",""]]
  ],
  words: `
das Hobby|Hobbys|hobi|Mein Hobby ist Fotografieren.
die Freizeit||boş zaman|Was machst du in der Freizeit?
die Musik||müzik|Ich höre gern Musik.
die Gitarre|Gitarren|gitar|Kannst du Gitarre spielen?
das Klavier|Klaviere|piyano|Sie kann Klavier spielen.
der Film|Filme|film|Der Film ist toll.
das Internet||internet|Ich surfe im Internet.
der Fußball|Fußbälle|futbol; futbol topu|Wir spielen Fußball.
können||-ebilmek|Ich kann gut kochen.
spielen||oynamak; çalmak|Er spielt Tennis.
singen||şarkı söylemek|Du kannst toll singen!
tanzen||dans etmek|Kannst du tanzen?
kochen||yemek pişirmek|Ich koche oft.
backen||hamur işi pişirmek|Oma kann super backen.
malen||resim yapmak|Mein Sohn malt gern.
schwimmen||yüzmek|Ich kann nicht schwimmen.
lesen||okumak (du liest)|Liest du gern?
hören||dinlemek, duymak|Ich höre Musik.
fotografieren||fotoğraf çekmek|Sie fotografiert gern.
Rad fahren||bisiklete binmek|Ich fahre oft Rad.
Ski fahren||kayak yapmak|Kannst du Ski fahren?
Freunde treffen||arkadaşlarla buluşmak|Er trifft gern Freunde.
wiederholen||tekrar etmek|Können Sie das bitte wiederholen?
toll||harika|Du kannst toll tanzen!
gern||severek|Ich lese gern.
oft||sık sık|Ich koche oft.
manchmal||bazen|Manchmal spiele ich Tennis.
nie||asla, hiç|Ich tanze nie.
immer||her zaman|Er hört immer Musik.
leider||maalesef|Leider kann ich nicht singen.
`,
  phr: [
    ["Du kannst wirklich gut kochen!","Gerçekten iyi yemek yapıyorsun!"],
    ["Oh, danke! Das ist nett.","Aa, teşekkürler! Çok naziksin."],
    ["Kannst du Gitarre spielen? – Ja, ein bisschen.","Gitar çalabiliyor musun? – Evet, biraz."],
    ["Was machst du gern in der Freizeit?","Boş zamanında ne yapmayı seversin?"],
    ["Können Sie das bitte wiederholen?","Bunu tekrar eder misiniz lütfen?"],
    ["Kann ich hier rauchen? – Nein, das geht leider nicht.","Burada sigara içebilir miyim? – Maalesef olmaz."],
    ["Kein Problem.","Sorun değil."]
  ],
  dlg: { t: "Partide", l: [
    ["Jonas","Du kannst wirklich toll tanzen!","Gerçekten harika dans ediyorsun!"],
    ["Elif","Oh, danke! Ich tanze sehr gern. Kannst du auch tanzen?","Aa, teşekkürler! Dans etmeyi çok severim. Sen de dans edebiliyor musun?"],
    ["Jonas","Nein, leider nicht. Aber ich kann Gitarre spielen.","Maalesef hayır. Ama gitar çalabiliyorum."],
    ["Elif","Super! Kannst du auch singen?","Süper! Şarkı da söyleyebiliyor musun?"],
    ["Jonas","Ja, ein bisschen. Und was machst du gern in der Freizeit?","Evet, biraz. Peki sen boş zamanında ne yapmayı seversin?"],
    ["Elif","Ich koche oft, und manchmal treffe ich Freunde.","Sık sık yemek yaparım, bazen de arkadaşlarımla buluşurum."],
    ["Jonas","Kannst du Ski fahren?","Kayak yapabiliyor musun?"],
    ["Elif","Nein, ich fahre nie Ski. Aber ich schwimme gern.","Hayır, hiç kayak yapmam. Ama yüzmeyi severim."]
  ],
    q: [
      ["Jonas ne yapabiliyor?","Gitar çalabiliyor|Dans edebiliyor|Kayak yapabiliyor"],
      ["Elif ne sıklıkla yemek yapıyor?","Sık sık|Bazen|Hiç"],
      ["Elif kayak yapıyor mu?","Hiç yapmıyor|Bazen yapıyor|Çok iyi yapıyor"]
    ] },
  pron: { h: "Yer değiştiren vurgu", p: "Aynı cümlede vurguyu değiştirirsen anlam da değişir. Büyük harfli kelimeyi güçlü söyle.", w: [
    ["Kannst du tanzen?","TANzen? (dans etmeyi mi)"],
    ["Kannst du tanzen?","DU? (sen de mi)"],
    ["Ich kann gut kochen.","GUT (iyi pişiririm)"],
    ["Ich kann nicht schwimmen.","NICHT (yüzemem)"]
  ] },
  wr: {"p":"Hobilerini anlat: ne yapmayı seversin, neyi iyi yapabilirsin, neyi yapamazsın.","m":"In der Freizeit höre ich gern Musik. Ich kann gut kochen und ich fahre oft Rad. Leider kann ich nicht Gitarre spielen."},
  ex: [
    ["c","Ich ___ gut kochen.","kann|könne|kannst","ich kann (eksiz)"],
    ["c","___ du Gitarre spielen?","Kannst|Kann|Könnt",""],
    ["c","___ ihr schwimmen?","Könnt|Kannst|Können","ihr könnt"],
    ["c","Er kann sehr gut Ski ___.","fahren|fährt|fahre","Asıl fiil mastar ve sonda."],
    ["c","Frau Weber, ___ Sie das bitte wiederholen?","können|kannst|könnt",""],
    ["c","Du kannst toll tanzen! – ___!","Vielen Dank|Auf Wiedersehen|Tut mir leid",""],
    ["c","Ich tanze ___. (asla)","nie|oft|immer",""],
    ["o","Çok iyi şarkı söyleyebiliyorsun.","Du kannst sehr gut singen.","",""],
    ["o","Almanca konuşabiliyor musun?","Kannst du Deutsch sprechen?","",""],
    ["o","Maalesef yüzemiyorum.","Ich kann leider nicht schwimmen.","Leider kann ich nicht schwimmen",""],
    ["w","Piyano çalabiliyorum.","Ich kann Klavier spielen","Çalgı adı artikelsiz: Klavier spielen."],
    ["w","Bunu tekrar eder misin lütfen?","Kannst du das bitte wiederholen|Kannst du das wiederholen bitte|Kannst du das bitte noch einmal sagen|Kannst du bitte das wiederholen",""]
  ],
  sc: "Bir partide yeni biriyle hobilerden konuşuyorsun. Neleri yapabildiğinizi soruyor, birbirinize iltifat ediyorsunuz."
},
{ n: 8, tr: "Randevu, gün ve saat",
  book: {"kb":[45,48],"ab":[60,65],"test":64,"voc":65},
  extra: ["clock","clock","clock"],
  can: [
    "Buluşma önermek, kabul veya reddetmek",
    "Saati söylemek",
    "Günleri ve günün bölümlerini kullanmak"
  ],
  gram: [
    {"h":"um, am, in der","p":"Türkçede hepsi -de/-da ya da ek almaz; Almancada zaman türüne göre değişir.","t":[["","Ne zaman","Örnek"],["um","saat","um acht Uhr"],["am","gün, günün bölümü","am Montag, am Abend"],["in der","yalnız gece","in der Nacht"]]},
    {"h":"Zaman başa gelirse özne fiilin arkasına geçer","p":"Fiil yerinden kıpırdamaz, hep ikinci sıradadır.","t":[["1","2 (fiil)","3",""],["Ich","gehe","am Samstag","ins Kino."],["Am Samstag","gehe","ich","ins Kino."]]},
    {"h":"halb acht = 7.30","p":"Türk öğrencinin en sık hatası. Almanca “sekizin yarısı” der, yani bir sonraki saati söyler.","t":[["Saat","Günlük dil","Resmî"],["7.00","sieben (Uhr)","sieben Uhr"],["7.15","Viertel nach sieben","sieben Uhr fünfzehn"],["7.30","halb acht","sieben Uhr dreißig"],["7.45","Viertel vor acht","sieben Uhr fünfundvierzig"],["7.50","zehn vor acht","sieben Uhr fünfzig"]]},
    {"h":"morgen ve der Morgen","p":"morgen (küçük harf) = yarın; der Morgen = sabah. “Yarın sabah” için morgen früh denir."}
  ],
  map: [
    [0,1,2],
    [6,10],
    [3,5,["c","10.30 = ?","halb elf|halb zehn|zehn halb","Bir sonraki saat: elf"]],
    [["c","Bis ___! (yarın görüşürüz)","morgen|Morgen früh|der Morgen","Küçük harfle morgen = yarın"],["c","“Yarın sabah” nasıl denir?","morgen früh|morgen Morgen|früh Morgen",""]]
  ],
  words: `
der Montag|Montage|pazartesi|Am Montag arbeite ich.
der Dienstag|Dienstage|salı|Am Dienstag habe ich Zeit.
der Mittwoch|Mittwoche|çarşamba|Am Mittwoch gehe ich ins Kino.
der Donnerstag|Donnerstage|perşembe|Bis Donnerstag!
der Freitag|Freitage|cuma|Am Freitag koche ich.
der Samstag|Samstage|cumartesi|Was machst du am Samstag?
der Sonntag|Sonntage|pazar (günü)|Am Sonntag schlafe ich lange.
das Wochenende|Wochenenden|hafta sonu|Schönes Wochenende!
der Vormittag|Vormittage|öğleden önce|Am Vormittag habe ich einen Termin.
der Mittag|Mittage|öğle|Am Mittag esse ich Suppe.
der Nachmittag|Nachmittage|öğleden sonra|Am Nachmittag habe ich Zeit.
die Zeit|Zeiten|zaman|Hast du Zeit?
die Lust||istek|Ich habe keine Lust.
die Idee|Ideen|fikir|Gute Idee!
das Kino|Kinos|sinema|Gehen wir ins Kino?
das Museum|Museen|müze|Wir gehen ins Museum.
das Theater|Theater|tiyatro|Das Theater beginnt um acht.
das Konzert|Konzerte|konser|Das Konzert ist am Freitag.
das Café|Cafés|kafe|Das Café ist schön.
das Restaurant|Restaurants|restoran|Das Restaurant ist teuer.
das Schwimmbad|Schwimmbäder|yüzme havuzu|Das Schwimmbad ist groß.
die Ausstellung|Ausstellungen|sergi|Die Ausstellung ist interessant.
gehen||gitmek|Ich gehe ins Kino.
beginnen||başlamak|Der Film beginnt um acht.
heute||bugün|Heute habe ich keine Zeit.
morgen||yarın|Morgen komme ich.
vielleicht||belki|Vielleicht am Samstag?
halb||buçuk (bir sonraki saate göre)|Es ist halb acht.
das Viertel|Viertel|çeyrek|Es ist Viertel nach zwei.
`,
  phr: [
    ["Wie spät ist es?","Saat kaç?"],
    ["Hast du am Samstag Zeit?","Cumartesi vaktin var mı?"],
    ["Hast du Lust auf Kino?","Sinemaya ne dersin?"],
    ["Ja, gern! Gute Idee.","Evet, memnuniyetle! İyi fikir."],
    ["Tut mir leid, da kann ich leider nicht.","Üzgünüm, o zaman maalesef olmaz."],
    ["Vielleicht am Sonntag um drei?","Belki pazar günü üçte?"],
    ["Bis dann!","O zaman görüşürüz!"]
  ],
  dlg: { t: "Buluşma ayarlamak", l: [
    ["Lena","Hallo Deniz! Hast du am Freitag Zeit?","Merhaba Deniz! Cuma vaktin var mı?"],
    ["Deniz","Am Freitag kann ich leider nicht. Ich habe einen Termin.","Cuma maalesef olmaz. Randevum var."],
    ["Lena","Und am Samstag? Gehen wir ins Kino?","Ya cumartesi? Sinemaya gidelim mi?"],
    ["Deniz","Ja, gern! Wann beginnt der Film?","Evet, seve seve! Film ne zaman başlıyor?"],
    ["Lena","Um halb acht.","Yedi buçukta."],
    ["Deniz","Gut. Vielleicht trinken wir um sieben einen Kaffee?","Güzel. Belki yedide bir kahve içeriz?"],
    ["Lena","Gute Idee! Das Café ist sehr schön.","İyi fikir! Kafe çok güzel."],
    ["Deniz","Super. Dann bis Samstag um sieben!","Süper. O zaman cumartesi yedide görüşürüz!"]
  ],
    q: [
      ["Deniz cuma neden gelemiyor?","Randevusu var|İsteği yok|Sinemada"],
      ["Film saat kaçta başlıyor?","7.30|8.30|7.00"],
      ["Saat kaçta buluşuyorlar?","7.00|7.30|6.30"]
    ] },
  pron: { h: "Zayıf e", p: "Kelime sonundaki vurgusuz -e çok zayıf söylenir, -en ekinde neredeyse yutulur. Türkçe e gibi açık söyleme.", w: [
    ["heute","son e çok zayıf"],
    ["ich habe","son e çok zayıf"],
    ["gehen","geehn gibi"],
    ["haben","haabn gibi"],
    ["am Abend","ikinci e zayıf"],
    ["Gute Idee!","Gute zayıf, Idee uzun e"]
  ] },
  wr: {"p":"Bir arkadaşının cuma akşamki davetini reddet ve başka bir gün ile saat öner.","m":"Hallo Lena! Am Freitag habe ich leider keine Zeit. Hast du am Samstag Zeit? Gehen wir um acht Uhr ins Kino? Bis dann! Deniz"},
  ex: [
    ["c","Ich komme ___ Montag.","am|um|im","Gün → am"],
    ["c","Der Film beginnt ___ acht Uhr.","um|am|im","Saat → um"],
    ["c","___ Nacht schlafe ich.","In der|Am|Um","Tek istisna: in der Nacht"],
    ["c","7.30 = ?","halb acht|halb sieben|acht halb","Bir sonraki saat söylenir."],
    ["c","10.15 = ?","Viertel nach zehn|Viertel vor zehn|halb zehn",""],
    ["c","8.45 = ?","Viertel vor neun|Viertel nach neun|Viertel vor acht",""],
    ["c","Am Samstag ___ ins Kino.","gehe ich|ich gehe|gehen ich","Fiil 2. sırada, özne arkasında."],
    ["c","Tut mir leid, ich habe ___ Zeit.","keine|kein|nicht","die Zeit → keine"],
    ["o","Bu akşam vaktim yok.","Heute Abend habe ich keine Zeit.","Ich habe heute Abend keine Zeit|Ich habe keine Zeit heute Abend",""],
    ["o","Saat kaç?","Wie spät ist es?","",""],
    ["o","Cumartesi müzeye gidiyoruz.","Am Samstag gehen wir ins Museum.","Wir gehen am Samstag ins Museum",""],
    ["w","Saat beşte vaktin var mı?","Hast du um fünf Uhr Zeit|Hast du um fünf Zeit|Hast du um 5 Uhr Zeit|Hast du um 5 Zeit",""],
    ["w","Cuma günü yüzmeye gidiyorum.","Am Freitag gehe ich schwimmen|Ich gehe am Freitag schwimmen",""]
  ],
  sc: "Bir arkadaşınla hafta sonu için buluşma ayarlıyorsun. Gün, saat ve yer konusunda anlaşmanız gerekiyor; ilk önerine uymuyor."
},
{ n: 9, tr: "Yemek ve davet",
  book: {"kb":[49,52],"ab":[66,71],"test":70,"voc":71},
  can: [
    "Ne sevdiğini söylemek",
    "Bir şey istemek ve ikram etmek",
    "Birleşik isimlerin artikelini bulmak"
  ],
  gram: [
    {"h":"mögen ve möchte","p":"mögen = genel olarak sevmek (Ich mag Käse). möchte = şu an istemek, kibarca (Ich möchte einen Tee).","t":[["","mögen","möchte","essen"],["ich","mag","möchte","esse"],["du","magst","möchtest","isst"],["er/sie","mag","möchte","isst"],["wir","mögen","möchten","essen"],["ihr","mögt","möchtet","esst"],["sie/Sie","mögen","möchten","essen"]]},
    {"h":"möchte de kıskaç kurar","p":"L7’deki können gibi: Ich möchte etwas essen. Fiil açıksa söylemeyebilirsin: Ich möchte einen Kaffee."},
    {"h":"Birleşik isim: artikel son kelimeden","p":"Türkçedeki “elma suyu” gibi, asıl isim sondadır. Artikeli de o belirler.","t":[["Parçalar","Birleşik"],["der Apfel + der Saft","der Apfelsaft"],["die Tomate + die Suppe","die Tomatensuppe"],["der Käse + das Brot","das Käsebrot"]]},
    {"h":"Yiyecekte Akkusativ","p":"Nesne olduğu için der → den/einen: Ich nehme einen Salat. Miktar belirsizse artikel yok: Ich esse Brot. Olumsuzda kein: Ich mag keinen Fisch."}
  ],
  map: [
    [0,1,2],
    [6,9],
    [4,5,["c","das Obst + der Salat = ___ Obstsalat","der|das|die","Son kelime der Salat."]],
    [3,8]
  ],
  words: `
das Essen|Essen|yemek|Das Essen schmeckt gut.
das Brot|Brote|ekmek|Ich esse Brot und Käse.
das Brötchen|Brötchen|küçük ekmek|Zwei Brötchen, bitte.
der Käse||peynir|Magst du Käse?
die Butter||tereyağı|Die Butter ist weich.
das Ei|Eier|yumurta|Ich möchte ein Ei.
die Wurst|Würste|sosis, salam|Ich esse keine Wurst.
das Fleisch||et|Ich mag kein Fleisch.
der Fisch|Fische|balık|Er isst gern Fisch.
der Reis||pirinç, pilav|Reis mit Gemüse, bitte.
die Kartoffel|Kartoffeln|patates|Ich mag Kartoffeln.
die Tomate|Tomaten|domates|Die Tomaten sind rot.
das Gemüse||sebze|Gemüse ist gesund.
das Obst||meyve|Ich esse viel Obst.
der Apfel|Äpfel|elma|Möchtest du einen Apfel?
die Suppe|Suppen|çorba|Die Suppe ist zu salzig.
der Salat|Salate|salata|Ich nehme einen Salat.
der Kuchen|Kuchen|kek, pasta|Der Kuchen schmeckt super.
der Kaffee|Kaffees|kahve|Möchten Sie einen Kaffee?
der Tee|Tees|çay|Ich trinke gern Tee.
die Milch||süt|Kaffee mit Milch, bitte.
das Wasser||su|Ein Wasser, bitte.
der Saft|Säfte|meyve suyu|Der Saft ist süß.
der Zucker||şeker|Ohne Zucker, bitte.
der Hunger||açlık|Ich habe Hunger.
der Durst||susuzluk|Hast du Durst?
essen||yemek (du isst)|Was isst du gern?
trinken||içmek|Was möchten Sie trinken?
mögen||sevmek|Ich mag Tee.
schmecken||tadı ... olmak|Schmeckt das?
etwas||bir şey|Möchtest du etwas trinken?
`,
  phr: [
    ["Was möchten Sie trinken?","Ne içmek istersiniz?"],
    ["Ich möchte bitte einen Tee.","Bir çay istiyorum lütfen."],
    ["Magst du Fisch? – Nein, nicht so gern.","Balık sever misin? – Pek sevmem."],
    ["Guten Appetit! – Danke, ebenfalls.","Afiyet olsun! – Teşekkürler, sana da."],
    ["Das schmeckt sehr gut!","Bunun tadı çok güzel!"],
    ["Möchtest du noch etwas? – Nein, danke. Ich bin satt.","Biraz daha ister misin? – Yok, teşekkürler. Doydum."]
  ],
  dlg: { t: "Akşam yemeği daveti", l: [
    ["Frau Berger","Guten Abend, Deniz! Hast du Hunger?","İyi akşamlar Deniz! Aç mısın?"],
    ["Deniz","Ja, sehr!","Evet, çok!"],
    ["Frau Berger","Möchtest du eine Suppe? Das ist Tomatensuppe.","Çorba ister misin? Domates çorbası."],
    ["Deniz","Ja, gern. Ich mag Tomatensuppe.","Evet, seve seve. Domates çorbasını severim."],
    ["Frau Berger","Isst du auch Fisch?","Balık da yer misin?"],
    ["Deniz","Nein, leider nicht. Ich mag keinen Fisch.","Maalesef hayır. Balık sevmem."],
    ["Frau Berger","Kein Problem. Möchtest du einen Salat mit Käse?","Sorun değil. Peynirli bir salata ister misin?"],
    ["Deniz","Ja, bitte. Und ich möchte ein Wasser.","Evet, lütfen. Bir de su istiyorum."],
    ["Frau Berger","Guten Appetit!","Afiyet olsun!"],
    ["Deniz","Danke, ebenfalls! Die Suppe schmeckt sehr gut.","Teşekkürler, size de! Çorbanın tadı çok güzel."]
  ],
    q: [
      ["Hangi çorba var?","Domates|Patates|Sebze"],
      ["Deniz neyi sevmiyor?","Balığı|Peyniri|Çorbayı"],
      ["Deniz ne içmek istiyor?","Su|Çay|Elma suyu"]
    ] },
  pron: { h: "Birleşik kelimede vurgu", p: "Vurgu ilk kelimede, artikel son kelimede. Birinci parçayı güçlü, ikinciyi hafif söyle.", w: [
    ["der Apfelsaft","APfelsaft"],
    ["die Tomatensuppe","ToMAtensuppe"],
    ["das Käsebrot","KÄsebrot"],
    ["der Obstsalat","OBSTsalat"],
    ["der Apfelkuchen","APfelkuchen"]
  ] },
  wr: {"p":"Ne yemeyi ve içmeyi sevdiğini, neyi sevmediğini yaz. Sonra kendine bir şey ısmarla.","m":"Ich esse gern Reis und Gemüse. Ich mag keinen Fisch. Ich trinke oft Tee. Ich möchte bitte eine Suppe und ein Wasser."},
  ex: [
    ["c","Ich ___ Käse. (genel olarak severim)","mag|möchte|mögen","Genel sevgi → mögen"],
    ["c","___ du einen Kaffee? (ister misin?)","Möchtest|Möchte|Möchtet","du möchtest"],
    ["c","Er ___ gern Fisch.","isst|esst|isse","e → i: er isst"],
    ["c","Ich möchte bitte ___ Tee.","einen|ein|eine","der Tee → einen"],
    ["c","___ Apfelkuchen","der|das|die","Son kelime der Kuchen."],
    ["c","___ Tomatensuppe","die|der|das","Son kelime die Suppe."],
    ["c","Wir möchten etwas ___.","trinken|trinkt|getrunken","Kıskaç: mastar sonda."],
    ["c","Ich habe ___. (açım)","Hunger|hungrig|Durst","Almancada “açlığım var” denir."],
    ["o","Balık sevmem.","Ich mag keinen Fisch.","","der Fisch → keinen"],
    ["o","Bir şey yemek istiyorum.","Ich möchte etwas essen.","",""],
    ["o","Çorbanın tadı güzel mi?","Schmeckt die Suppe gut?","",""],
    ["w","Bir elma suyu istiyorum.","Ich möchte einen Apfelsaft|Ich möchte bitte einen Apfelsaft|Einen Apfelsaft bitte","der Saft → einen Apfelsaft"],
    ["w","Çorba ister misin?","Möchtest du Suppe|Möchtest du eine Suppe|Möchtest du eine Suppe essen|Möchtest du Suppe essen",""]
  ],
  sc: "Bir Alman arkadaşın seni evine yemeğe davet etti. İkram ediyor, neyi sevdiğini soruyor."
}
]);
