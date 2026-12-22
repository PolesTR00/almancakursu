/* Almanca A1.1, modül 4. Biçim açıklaması: README.md. İçerik özgündür, kitaptan metin kopyalanmaz. */
addLessons("a11", [
{ n: 10, tr: "Yolculuk ve ulaşım",
  book: {"kb":[57,60],"ab":[78,83],"test":82,"voc":83},
  can: [
    "İstasyon anonsunu anlamak",
    "Yolda telefonla haber vermek",
    "Kalkış ve varış saatini söylemek",
    "Ayrılabilen fiiller"
  ],
  gram: [
    {"h":"Ayrılabilen fiil: ön ek cümlenin sonuna gider","p":"einsteigen (binmek) çekilirken ikiye bölünür: çekimli kısım ikinci sırada, ön ek en sonda.","t":[["1","2","orta","son"],["Ich","steige","jetzt","ein."],["Der Zug","kommt","um neun Uhr","an."],["Rufst","du","mich heute","an?"]],"tip":"Cümlenin sonunu duymadan fiili kesinleştirme: Ich steige ... ein (biniyorum), aus (iniyorum), um (aktarma yapıyorum)."},
    {"h":"können ve möchte ile bölünmez","p":"Kıskacın sonunda mastar tek parça durur: Ich kann dich abholen. Ich möchte hier aussteigen."},
    {"h":"nehmen ve fahren","p":"İkisinde de du ve er/sie değişir.","t":[["","nehmen","fahren"],["ich","nehme","fahre"],["du","nimmst","fährst"],["er/sie","nimmt","fährt"],["wir","nehmen","fahren"]]}
  ],
  map: [
    [0,1,2,9],
    [3,["c","Ich möchte hier ___. (inmek)","aussteigen|steige aus|aus steigen","möchte ile tek parça"]],
    [4,7]
  ],
  words: `
der Zug|Züge|tren|Der Zug kommt um neun an.
die U-Bahn|U-Bahnen|metro|Ich nehme die U-Bahn.
die Straßenbahn|Straßenbahnen|tramvay|Die Straßenbahn fährt um acht ab.
der Bus|Busse|otobüs|Der Bus fährt gleich ab.
das Taxi|Taxis|taksi|Er nimmt ein Taxi.
das Auto|Autos|araba|Das Auto ist neu.
das Fahrrad|Fahrräder|bisiklet|Ich habe ein Fahrrad.
das Flugzeug|Flugzeuge|uçak|Das Flugzeug kommt um zehn an.
der Bahnhof|Bahnhöfe|tren garı|Ich bin am Bahnhof.
der Flughafen|Flughäfen|havalimanı|Der Flughafen ist groß.
die Haltestelle|Haltestellen|durak|Wo ist die Haltestelle?
das Gleis|Gleise|peron|Der Zug fährt von Gleis drei ab.
der Koffer|Koffer|bavul|Mein Koffer ist schwarz.
das Gepäck||bagaj|Hast du viel Gepäck?
die Fahrkarte|Fahrkarten|bilet|Ich brauche eine Fahrkarte.
die Ankunft|Ankünfte|varış|Ankunft: zehn Uhr zwanzig.
die Abfahrt|Abfahrten|kalkış|Abfahrt: neun Uhr dreißig.
einsteigen||binmek|Ich steige jetzt ein.
aussteigen||inmek|Wir steigen hier aus.
umsteigen||aktarma yapmak|Sie steigen in Köln um.
ankommen||varmak|Wann kommst du an?
abfahren||kalkmak (araç)|Der Bus fährt um zehn ab.
abholen||gidip almak, karşılamak|Kannst du mich abholen?
anrufen||telefonla aramak|Ich rufe dich an.
einkaufen||alışveriş yapmak|Am Samstag kaufe ich ein.
fernsehen||televizyon izlemek|Er sieht oft fern.
mitbringen||yanında getirmek|Bringst du Brot mit?
aufstehen||yataktan kalkmak|Ich stehe um sieben auf.
nehmen||almak; (araca) binmek|Nimmst du ein Taxi?
fahren||(araçla) gitmek, sürmek|Er fährt nach Berlin.
`,
  phr: [
    ["Wo bist du gerade? – Ich bin noch am Bahnhof.","Şu an neredesin? – Hâlâ gardayım."],
    ["Ich steige jetzt ein.","Şimdi biniyorum."],
    ["Wann kommst du an? – Um halb sechs.","Ne zaman varıyorsun? – Beş buçukta."],
    ["Kannst du mich bitte abholen?","Beni alabilir misin lütfen?"],
    ["Der Zug hat zehn Minuten Verspätung.","Trenin on dakika rötarı var."],
    ["Achtung, der Zug fährt gleich ab.","Dikkat, tren birazdan kalkıyor."]
  ],
  dlg: { t: "Trende telefon", l: [
    ["Deniz","Hallo Lena! Ich bin am Bahnhof. Ich steige jetzt ein.","Merhaba Lena! Gardayım. Şimdi biniyorum."],
    ["Lena","Super! Wann kommst du in Köln an?","Süper! Köln’e ne zaman varıyorsun?"],
    ["Deniz","Um zwanzig vor sechs.","Altıya yirmi kala."],
    ["Lena","Fährt der Zug direkt?","Tren direkt mi gidiyor?"],
    ["Deniz","Nein, ich steige in Bonn um.","Hayır, Bonn’da aktarma yapıyorum."],
    ["Lena","Hast du viel Gepäck?","Çok bagajın var mı?"],
    ["Deniz","Ja, zwei Koffer. Kannst du mich bitte abholen?","Evet, iki bavul. Beni alabilir misin lütfen?"],
    ["Lena","Ja, klar. Ich nehme das Auto.","Tabii. Arabayı alırım."],
    ["Deniz","Danke! Ich rufe dich in Bonn an.","Teşekkürler! Bonn’da seni ararım."]
  ],
    q: [
      ["Deniz saat kaçta varıyor?","5.40|6.20|6.40"],
      ["Nerede aktarma yapıyor?","Bonn’da|Köln’de|Berlin’de"],
      ["Lena neyle geliyor?","Arabayla|Taksiyle|Metroyla"]
    ] },
  pron: { h: "Ayrılabilen fiilde vurgu", p: "Vurgu her zaman ön ektedir. Fiil bölününce ön ek cümle sonunda yine vurgulu kalır.", w: [
    ["einsteigen","EINsteigen"],
    ["Ich steige jetzt ein.","sonda EIN"],
    ["ankommen","ANkommen"],
    ["Wann kommst du an?","sonda AN"],
    ["abholen","ABholen"],
    ["Ich rufe dich an.","sonda AN"]
  ] },
  wr: {"p":"Trenle geliyorsun. Arkadaşına mesaj yaz: şimdi biniyorsun, kaçta varıyorsun, seni alabilir mi?","m":"Hallo Lena! Ich steige jetzt ein. Der Zug kommt um halb sechs in Köln an. Kannst du mich bitte abholen? Ich habe zwei Koffer. Bis dann!"},
  ex: [
    ["c","Ich steige jetzt ___. (biniyorum)","ein|aus|um",""],
    ["c","Der Zug ___ um neun Uhr ___. (varıyor)","kommt … an|ankommt … –|kommt … aus","Ön ek sona gider."],
    ["c","Wann ___ du ___? (kalkıyorsun)","stehst … auf|aufstehst … –|steht … auf",""],
    ["c","Ich kann dich ___.","abholen|hole ab|geholt ab","können ile bölünmez."],
    ["c","Er ___ ein Taxi.","nimmt|nehmt|nehmen","e → i"],
    ["c","Rufst du mich heute Abend ___?","an|auf|ab","anrufen"],
    ["c","Wir steigen in Köln ___. (aktarma)","um|ein|mit",""],
    ["c","Du ___ nach Berlin.","fährst|fahrst|fahrt","a → ä"],
    ["o","Otobüs saat onda kalkıyor.","Der Bus fährt um zehn Uhr ab.","Um zehn Uhr fährt der Bus ab",""],
    ["o","Burada iniyorum.","Ich steige hier aus.","Hier steige ich aus",""],
    ["o","Cumartesi alışveriş yapıyorum.","Am Samstag kaufe ich ein.","Ich kaufe am Samstag ein",""],
    ["w","Seni (telefonla) arıyorum.","Ich rufe dich an",""],
    ["w","Tren ne zaman varıyor?","Wann kommt der Zug an",""]
  ],
  sc: "Trenle yoldasın ve seni karşılayacak arkadaşınla telefonda konuşuyorsun. Nerede olduğunu, ne zaman varacağını söylüyor, seni almasını istiyorsun."
},
{ n: 11, tr: "Günün akışı ve geçmiş zaman",
  book: {"kb":[61,64],"ab":[84,89],"test":88,"voc":89},
  can: [
    "Bugün ne yaptığını anlatmak",
    "Perfekt (haben)",
    "Zaman aralığı söylemek"
  ],
  gram: [
    {"h":"Perfekt = haben + ge-...-t / ge-...-en","p":"Konuşma dilinin geçmiş zamanı. haben ikinci sırada çekilir, Partizip en sonda kalır ve hiç değişmez.","t":[["1","2","orta","son"],["Ich","habe","gestern Deutsch","gelernt."],["Hast","du","schon","gegessen?"]]},
    {"h":"Partizip nasıl kurulur?","p":"Dört kalıp yeter. Düzensizleri karttan ezberle.","t":[["Kalıp","Mastar","Partizip"],["ge-...-t","machen","gemacht"],["ge-...-en","lesen","gelesen"],["ayrılan: ön ek + ge","einkaufen","eingekauft"],["-ieren, be-, ver-: ge yok","telefonieren","telefoniert"]],"tip":"Kök -t ile bitiyorsa: arbeiten → gearbeitet."},
    {"h":"Sık düzensizler","p":"Bunlar günlük konuşmanın yarısını kaplar.","t":[["Mastar","Partizip"],["essen","gegessen"],["trinken","getrunken"],["schreiben","geschrieben"],["sprechen","gesprochen"],["sehen","gesehen"],["schlafen","geschlafen"],["treffen","getroffen"]]},
    {"h":"von ... bis, ab","p":"von neun bis fünf (Uhr) = dokuzdan beşe kadar. ab acht Uhr = saat sekizden itibaren."}
  ],
  map: [
    [1,8],
    [0,3,7,["c","Ich habe viel ___. (arbeiten)","gearbeitet|gearbeit|arbeitet","Kök -t: araya e"]],
    [2,6,["c","Hast du gut ___? (schlafen)","geschlafen|geschlaft|schlafen",""]],
    [4,5]
  ],
  words: `
das Frühstück|Frühstücke|kahvaltı|Das Frühstück ist um acht.
frühstücken||kahvaltı yapmak (hat gefrühstückt)|Ich habe schon gefrühstückt.
lernen||öğrenmek, çalışmak (hat gelernt)|Ich habe Deutsch gelernt.
kaufen||satın almak (hat gekauft)|Wir haben Brot gekauft.
aufräumen||toplamak, düzenlemek (hat aufgeräumt)|Ich habe das Zimmer aufgeräumt.
telefonieren||telefonda konuşmak (hat telefoniert)|Sie hat lange telefoniert.
schlafen||uyumak (hat geschlafen)|Hast du gut geschlafen?
sehen||görmek, izlemek (hat gesehen)|Ich habe einen Film gesehen.
treffen||buluşmak (hat getroffen)|Ich habe Freunde getroffen.
duschen||duş almak (hat geduscht)|Er hat schon geduscht.
putzen||temizlemek (hat geputzt)|Ich habe das Bad geputzt.
vergessen||unutmak (hat vergessen)|Ich habe den Termin vergessen.
das Zimmer|Zimmer|oda|Das Zimmer ist klein.
die Wohnung|Wohnungen|daire, ev|Die Wohnung ist schön.
die Zeitung|Zeitungen|gazete|Ich habe die Zeitung gelesen.
die Hausaufgabe|Hausaufgaben|ev ödevi|Hast du die Hausaufgaben gemacht?
der Kurs|Kurse|kurs|Der Kurs beginnt um sieben.
die Stunde|Stunden|saat (süre)|Ich habe zwei Stunden gelernt.
die Minute|Minuten|dakika|Zehn Minuten, bitte!
gestern||dün|Gestern habe ich gearbeitet.
schon||artık, çoktan|Hast du schon gegessen?
früh||erken|Ich habe früh gefrühstückt.
spät||geç|Es ist schon spät.
dann||sonra, ardından|Dann habe ich gekocht.
von ... bis||-den -e kadar|Ich arbeite von neun bis fünf.
ab||-den itibaren|Ab acht Uhr habe ich Zeit.
viel||çok (miktar)|Ich habe viel gearbeitet.
lange||uzun süre|Hast du lange geschlafen?
`,
  phr: [
    ["Was hast du heute gemacht?","Bugün ne yaptın?"],
    ["Am Vormittag habe ich gearbeitet.","Öğleden önce çalıştım."],
    ["Dann habe ich eingekauft und gekocht.","Sonra alışveriş yapıp yemek pişirdim."],
    ["Hast du schon gegessen?","Yemek yedin mi?"],
    ["Ich habe die Hausaufgaben noch nicht gemacht.","Ödevleri henüz yapmadım."],
    ["Ich arbeite von neun bis sechs.","Dokuzdan altıya kadar çalışıyorum."]
  ],
  dlg: { t: "Akşam telefonu", l: [
    ["Lena","Hallo Deniz! Was hast du heute gemacht?","Merhaba Deniz! Bugün ne yaptın?"],
    ["Deniz","Ich habe von neun bis fünf gearbeitet. Dann habe ich eingekauft.","Dokuzdan beşe kadar çalıştım. Sonra alışveriş yaptım."],
    ["Lena","Hast du schon gegessen?","Yemek yedin mi?"],
    ["Deniz","Ja, ich habe Suppe gekocht. Und du?","Evet, çorba pişirdim. Ya sen?"],
    ["Lena","Ich habe lange geschlafen und dann das Zimmer aufgeräumt.","Uzun uyudum, sonra odayı topladım."],
    ["Deniz","Hast du auch gelernt?","Ders de çalıştın mı?"],
    ["Lena","Nein, ich habe einen Film gesehen. Hast du die Hausaufgaben gemacht?","Hayır, film izledim. Ödevleri yaptın mı?"],
    ["Deniz","Oh nein! Die Hausaufgaben habe ich vergessen!","Olamaz! Ödevleri unuttum!"]
  ],
    q: [
      ["Deniz saat kaça kadar çalıştı?","5|9|6"],
      ["Lena neyi topladı?","Odayı|Ofisi|Bavulu"],
      ["Deniz neyi unuttu?","Ödevleri|Randevuyu|Alışverişi"]
    ] },
  pron: { h: "Perfekt’te vurgu", p: "Cümlede nesne varsa vurgu nesnede, yoksa Partizip’tedir. habe hafif söylenir. ge- eki hiç vurgulanmaz.", w: [
    ["Ich habe gearbeitet.","geARbeitet"],
    ["Ich habe Deutsch gelernt.","DEUTSCH gelernt"],
    ["Hast du schon gegessen?","geGESsen"],
    ["Ich habe einen Film gesehen.","einen FILM"],
    ["Ich habe eingekauft.","EINgekauft"]
  ] },
  wr: {"p":"Bugün ne yaptığını sabahtan akşama dört cümleyle anlat (Perfekt).","m":"Heute habe ich um acht Uhr gefrühstückt. Dann habe ich von neun bis fünf gearbeitet. Am Abend habe ich Deutsch gelernt. Dann habe ich einen Film gesehen."},
  ex: [
    ["c","Ich habe gestern Deutsch ___.","gelernt|lernt|gelernen","ge- + lern + -t"],
    ["c","Was ___ du heute gemacht?","hast|bist|habt",""],
    ["c","Wir haben Pizza ___.","gegessen|gegesst|geessen",""],
    ["c","Er hat das Zimmer ___.","aufgeräumt|geaufräumt|aufräumt","Ayrılan fiilde ge ortada."],
    ["c","Ich arbeite ___ neun ___ fünf Uhr.","von … bis|ab … von|um … am",""],
    ["c","___ acht Uhr habe ich Zeit. (-den itibaren)","Ab|Bis|Am",""],
    ["c","Habt ihr die E-Mail ___?","geschrieben|geschreibt|schreiben",""],
    ["c","Sie hat zwei Stunden ___.","telefoniert|getelefoniert|telefonieren","-ieren → ge yok"],
    ["o","Dün bir film izledim.","Ich habe gestern einen Film gesehen.","Gestern habe ich einen Film gesehen",""],
    ["o","Kahvaltı yaptın mı artık?","Hast du schon gefrühstückt?","",""],
    ["o","Ekmek aldık.","Wir haben Brot gekauft.","",""],
    ["w","Çok çalıştım (iş).","Ich habe viel gearbeitet",""],
    ["w","Kahve içtim.","Ich habe Kaffee getrunken|Ich habe einen Kaffee getrunken",""]
  ],
  sc: "Akşam bir arkadaşınla telefonda konuşuyorsun. Bugün sabahtan akşama ne yaptığınızı birbirinize anlatıyorsunuz (Perfekt, haben)."
},
{ n: 12, tr: "Bayramlar, mevsimler ve gezi",
  book: {"kb":[65,68],"ab":[90,95],"test":94,"voc":95},
  can: [
    "Yaptığın geziyi anlatmak",
    "Perfekt (sein)",
    "Ay ve mevsimleri kullanmak"
  ],
  gram: [
    {"h":"Hareket varsa sein","p":"Bir yerden bir yere gitme (fahren, gehen, fliegen, kommen) ya da durum değişikliği (aufstehen) varsa Perfekt haben ile değil sein ile kurulur. bleiben, passieren ve sein fiilleri de sein alır.","t":[["Mastar","Perfekt"],["fahren","ist gefahren"],["gehen","ist gegangen"],["fliegen","ist geflogen"],["kommen","ist gekommen"],["ankommen","ist angekommen"],["aufstehen","ist aufgestanden"],["bleiben","ist geblieben"],["passieren","ist passiert"]],"tip":"Soru sor: “Yer değiştirdim mi?” Evetse sein. Ich habe geschlafen (yer değişmedi), ich bin gefahren (değişti)."},
    {"h":"im + ay ve mevsim","p":"Zaman edatları tamamlandı.","t":[["Edat","Ne için","Örnek"],["um","saat","um acht Uhr"],["am","gün, günün bölümü","am Montag"],["im","ay, mevsim","im Juli, im Sommer"]]},
    {"h":"nach, in die, zu","p":"Şehir ve artikelsiz ülke: nach Berlin, nach Deutschland. Artikelli ülke: in die Türkei, in die Schweiz. nach Hause = eve doğru, zu Hause = evde."}
  ],
  map: [
    [0,1,6,7],
    [3,4,10],
    [8,11,["c","Ich bin ___. (evdeyim)","zu Hause|nach Hause|in Hause","Yer: zu Hause, yön: nach Hause"]]
  ],
  words: `
der Januar||ocak|Im Januar ist es kalt.
der Februar||şubat|Im Februar fahre ich Ski.
der März||mart|Im März beginnt der Frühling.
der April||nisan|Im April habe ich Geburtstag.
der Mai||mayıs|Im Mai ist es schön.
der Juni||haziran|Im Juni fahren wir nach Izmir.
der Juli||temmuz|Im Juli habe ich Urlaub.
der August||ağustos|Im August ist es heiß.
der September||eylül|Im September beginnt der Kurs.
der Oktober||ekim|Im Oktober sind wir nach München gefahren.
der November||kasım|Im November arbeite ich viel.
der Dezember||aralık|Weihnachten ist im Dezember.
der Frühling||ilkbahar|Der Frühling ist schön.
der Sommer||yaz|Im Sommer schwimme ich oft.
der Herbst||sonbahar|Im Herbst reise ich gern.
der Winter||kış|Im Winter ist es kalt.
das Fest|Feste|bayram, kutlama|Das Fest beginnt um acht.
der Geburtstag|Geburtstage|doğum günü|Ich habe im Mai Geburtstag.
Weihnachten||Noel|Frohe Weihnachten!
Silvester||yılbaşı gecesi|Was machst du an Silvester?
der Urlaub|Urlaube|tatil, izin|Ich habe im Juli Urlaub.
die Reise|Reisen|yolculuk|Gute Reise!
fliegen||uçmak (ist geflogen)|Wir sind nach Berlin geflogen.
bleiben||kalmak (ist geblieben)|Ich bin zu Hause geblieben.
passieren||olmak, gerçekleşmek (ist passiert)|Was ist passiert?
feiern||kutlamak (hat gefeiert)|Wir haben zusammen gefeiert.
zu Hause||evde|Ich bin zu Hause.
nach Hause||eve (doğru)|Ich gehe nach Hause.
letztes Jahr||geçen yıl|Letztes Jahr bin ich nach Wien gefahren.
`,
  phr: [
    ["Was ist denn hier passiert?","Burada ne oldu böyle?"],
    ["Im Sommer sind wir in die Türkei geflogen.","Yazın Türkiye’ye uçtuk."],
    ["Wann hast du Geburtstag? – Im April.","Doğum günün ne zaman? – Nisanda."],
    ["Wir sind drei Tage geblieben.","Üç gün kaldık."],
    ["Ich bin heute früh aufgestanden.","Bugün erken kalktım."],
    ["Herzlichen Glückwunsch zum Geburtstag!","Doğum günün kutlu olsun!"]
  ],
  dlg: { t: "Tatil dönüşü", l: [
    ["Kollege","Hallo Elif! Hast du Urlaub gemacht?","Merhaba Elif! Tatil yaptın mı?"],
    ["Elif","Ja! Wir sind im Juli nach Wien gefahren.","Evet! Temmuzda Viyana’ya gittik."],
    ["Kollege","Seid ihr geflogen?","Uçakla mı gittiniz?"],
    ["Elif","Nein, wir haben den Zug genommen.","Hayır, trene bindik."],
    ["Kollege","Wie lange seid ihr geblieben?","Ne kadar kaldınız?"],
    ["Elif","Fünf Tage. Wir haben viel gesehen und gut gegessen.","Beş gün. Çok yer gördük ve iyi yemek yedik."],
    ["Kollege","Und wo ist deine Tasche?","Peki çantan nerede?"],
    ["Elif","Oh, die Tasche habe ich im Zug vergessen!","Ah, çantayı trende unuttum!"]
  ],
    q: [
      ["Ne zaman gittiler?","Temmuzda|Haziranda|Ağustosta"],
      ["Neyle gittiler?","Trenle|Uçakla|Arabayla"],
      ["Çanta nerede kaldı?","Trende|Otelde|Kafede"]
    ] },
  pron: { h: "r harfi: a’ya yaklaşan r", p: "Hece sonundaki r, Türkçe r gibi titretilmez; zayıf bir a gibi duyulur. Kelime başındaki r boğazdan gelir.", w: [
    ["der Winter","Vinta gibi"],
    ["der Sommer","Zoma gibi"],
    ["wir","via gibi"],
    ["die Uhr","ua gibi"],
    ["die Reise","başta boğazdan r"],
    ["im Frühling","f’den sonra boğazdan r"]
  ] },
  wr: {"p":"Yaptığın bir geziyi anlat: ne zaman, nereye, ne kadar kaldın, ne yaptın (haben ve sein).","m":"Im August bin ich nach Izmir gefahren. Ich bin eine Woche geblieben. Ich habe viel geschlafen und gut gegessen. Am Sonntag bin ich nach Hause gekommen."},
  ex: [
    ["c","Wir ___ nach Berlin gefahren.","sind|haben|seid","Hareket → sein"],
    ["c","Ich ___ im Hotel geschlafen.","habe|bin|hat","Yer değişmiyor → haben"],
    ["c","Was ist ___?","passiert|gepassiert|passieren","-ieren → ge yok"],
    ["c","___ Juli habe ich Urlaub.","Im|Am|Um","Ay → im"],
    ["c","___ Montag komme ich.","Am|Im|Um","Gün → am"],
    ["c","Sie ist um zehn Uhr ___.","angekommen|geankommen|ankommt",""],
    ["c","Er ___ zu Hause geblieben.","ist|hat|sind","bleiben → sein"],
    ["c","___ du gestern früh aufgestanden?","Bist|Hast|Ist",""],
    ["o","Yazın Türkiye’ye uçtuk.","Im Sommer sind wir in die Türkei geflogen.","Wir sind im Sommer in die Türkei geflogen",""],
    ["o","Dün erken geldi (o, erkek).","Er ist gestern früh gekommen.","Gestern ist er früh gekommen",""],
    ["o","Mayısta doğum günüm var.","Im Mai habe ich Geburtstag.","Ich habe im Mai Geburtstag",""],
    ["w","Eve gittim.","Ich bin nach Hause gegangen|Ich bin nach Hause gefahren","Yön: nach Hause"],
    ["w","Ağustosta Berlin’e gittik (arabayla).","Im August sind wir nach Berlin gefahren|Wir sind im August nach Berlin gefahren",""]
  ],
  sc: "Tatilden yeni döndün. İş arkadaşın nereye, ne zaman, nasıl gittiğini ve ne yaptığını soruyor (Perfekt, haben ve sein)."
}
]);
