// Türkçe dördüncü tur (tr9-tr16): bilgi kartları ve sorular. Bu uygulama için özgün olarak yazılmıştır.
(function(){
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];
const B=(k,c,y)=>window.TBILGI.push([k,c,y,[]]);
[
['“Başarısızlık” sözcüğü “başar-ı-sız-lık” biçiminde [[üç]] yapım eki almıştır.',['bir','iki','beş']],
['Bir sözcüğün türünü değiştirmeden anlamını değiştiren yapım eklerine örnek olarak [[“-lık” (kitaplık)]] verilebilir.',['“-de” (evde)','“-ler” (evler)','“-in” (evin)']],
['Kök ile gövde aynı olan sözcükler [[basit yapılıdır]]; yalnız çekim eki alabilir.',['türemiştir','birleşiktir','ikilemedir']],
['“Sevinç” sözcüğü “sev-in-ç” biçiminde [[fiil kökünden]] türemiştir.',['isim kökünden','sıfat kökünden','edat kökünden']],
['Birleşik sözcükler [[kalıplaşma, anlam kaynaşması veya ses düşmesi]] yoluyla oluşur.',['yalnız çekim ekiyle','yalnız yapım ekiyle','yalnız ikilemeyle']],
['İyelik ekleri ismin [[kime ait olduğunu]] bildirir; “kitabım, kitabın” gibi.',['nerede olduğunu','ne zaman olduğunu','kaç tane olduğunu']],
['İlgi eki (-ın, -in) belirtili isim tamlamasında [[tamlayana]] gelir.',['tamlanana','sıfata','fiile']],
['Eşitlik eki “-ca, -ce” isimlere gelerek [[gibi, göre, kadar]] anlamları katar.',['çokluk','olumsuzluk','soru']],
['Vasıta (araç) eki “-la, -le” ismin [[“ile”]] edatının kaynaşmış biçimidir.',['“için”','“gibi”','“kadar”']],
['Bir sözcükte yapım ekleri her zaman çekim eklerinden [[önce]] gelir.',['sonra','arada rastgele','hiçbir zaman'],],
['“Güzelleşmek” sözcüğünde “-leş” eki [[isimden fiil]] yapım ekidir.',['fiilden isim','isimden isim','fiilden fiil']],
['“Okunaklı” sözcüğünde “oku-n-ak-lı” biçiminde [[üç]] yapım eki vardır.',['bir','iki','dört']]
].forEach(x=>B('tr9',x[0],x[1]));
[
['Soyut isimler duyu organlarıyla [[algılanamayan]] kavramları karşılar; “sevgi, umut” gibi.',['algılanan','dokunulan','görülen']],
['Bazı isimler hem somut hem soyut anlamda kullanılabilir; “ışık” sözcüğü “Odaya ışık girdi.” cümlesinde [[somut]] anlamdadır.',['soyut','terim','mecaz']],
['Çoğul eki (-lar, -ler) her zaman çokluk bildirmez; “Ahmetler bize geldi.” örneğinde [[aile/topluluk]] anlamı katar.',['saygı dışı küçümseme','soru','olumsuzluk']],
['“Hocam, efendim” gibi saygı bildiren kullanımlarda çoğul eki [[saygı]] anlamı da katabilir; “Annemler geldi.” gibi.',['olumsuzluk','soru','zaman']],
['Sıfatlar karşılaştırma için [[“daha, en”]] gibi sözcüklerle derecelendirilir.',['“ve, ile”','“bu, şu”','“mi, mı”']],
['Niteleme sıfatları ismin [[nasıl]] olduğunu, belirtme sıfatları ise ismi işaret, sayı veya soruyla belirtir.',['nerede','ne zaman','kimin']],
['Sıra sayı sıfatları [[-ıncı, -inci]] ekleriyle yapılır; “üçüncü kat” gibi.',['-ar, -er','-lık','-ca']],
['Üleştirme sayı sıfatları [[-ar, -er]] ekleriyle yapılır; “ikişer kalem” gibi.',['-ıncı','-lık','-ca']],
['Kesir sayı sıfatlarına örnek olarak [[“yarım, çeyrek, üçte bir”]] verilebilir.',['“ikişer, üçer”','“birinci, ikinci”','“bazı, birkaç”']],
['Zincirleme isim tamlamasında [[en az üç]] isim bulunur.',['yalnız iki','tek','hiç']],
['Ters (devrik) isim tamlamasında tamlanan [[tamlayandan önce]] gelir; “Gözüm, senin gözlerin” gibi.',['tamlayandan sonra','hiç bulunmaz','iki kez gelir']],
].forEach(x=>B('tr10',x[0],x[1]));
[
['Zamirler [[hâl ve çoğul gibi çekim ekleri]] alabilir; “bize, sizden, onları” gibi.',['hiçbir ek','yalnız kip ekleri','yalnız çatı ekleri']],
['İlgi zamiri “-ki”, kendinden önceki isim tamlamasının [[tamlananı yerine]] kullanılır; “Benim kitabım eski, seninki yeni.” gibi.',['tamlayanı yerine','yüklem yerine','sıfat yerine']],
['“Biraz, epey, oldukça” sözcükleri [[miktar zarfı]] olarak kullanılabilir.',['zaman zarfı','yer-yön zarfı','soru zarfı']],
['“Hızlı” sözcüğü “Hızlı araba geçti.” cümlesinde sıfat, “Hızlı koştu.” cümlesinde [[zarf]]tır.',['sıfat','zamir','edat']],
['Edatlar tek başına anlam taşımaz, [[cümle içinde]] anlam kazanır.',['tek başına','cümle dışında','sözlükte yalnız'],],
['“Dolayı, ötürü, başka, beri” edatları kendinden önceki sözcüğün [[ayrılma hâli eki]] almasını ister.',['yönelme hâli eki','iyelik eki','çoğul eki']],
['“Göre, karşı, doğru, dek” edatları kendinden önceki sözcüğün [[yönelme hâli eki]] almasını ister.',['ayrılma hâli eki','ilgi eki','çoğul eki']],
['“Hem...hem” bağlacı cümleye [[birliktelik, beraberlik]] anlamı katar.',['seçenek','olumsuzluk','karşıtlık']],
['“Ya da, veya, yahut” bağlaçları [[seçenek]] bildirir.',['neden','karşıtlık','sonuç']],
['“Bile, dahi” sözcükleri cümleye [[pekiştirme]] anlamı katar.',['olumsuzluk','soru','koşul']],
['“Ah, of, eyvah, hey” sözcükleri [[ünlem]]dir.',['bağlaç','edat','zarf']],
['Ünlemler cümle dışı unsur olup cümlenin [[ögesi sayılmaz]].',['öznesi sayılır','yüklemi sayılır','nesnesi sayılır']]
].forEach(x=>B('tr11',x[0],x[1]));
[
['Haber kipleri fiilin [[zamanını]] bildirir.',['dileğini','yalnız kişisini','çatısını']],
['Emir kipinin ikinci tekil kişisinde [[ek bulunmaz]]; “Gel!” gibi.',['-sın eki bulunur','-alım eki bulunur','-se eki bulunur']],
['Dilek-şart kipi [[-sa, -se]] ekiyle yapılır.',['-malı','-a','-sın']],
['Ek-fiilin olumsuzu [[“değil”]] sözcüğüyle yapılır.',['-ma eki','-sız eki','-mez eki']],
['Ek-fiilin geniş zamanı [[-dır, -dir]] ekidir.',['-dı','-mış','-sa']],
['Birleşik fiiller yapı bakımından [[yardımcı fiille kurulanlar, kurallı birleşik fiiller ve anlamca kaynaşmış birleşik fiiller]] olarak ayrılır.',['yalnız yardımcı fiilli','yalnız kurallı','yalnız deyimleşmiş']],
['Kurallı birleşik fiillere örnek olarak [[yeterlilik (yazabilmek), tezlik (yazıvermek), sürerlik (yazadurmak) ve yaklaşma (düşeyazmak)]] verilebilir.',['yalnız yardımcı fiilli olanlar','fiilimsiler','ikilemeler']],
['Yeterlilik fiilinin olumsuzu [[-ama, -eme]] ekiyle yapılır; “yazamamak” gibi.',['-abil','-ıver','-adur']],
['Fiilde kişi ekleri fiilin [[kim tarafından]] yapıldığını gösterir.',['ne zaman','nerede','nasıl']],
['Anlamca kaynaşmış birleşik fiillere örnek [[“vazgeçmek, öngörmek”]] verilebilir.',['“yazabilmek”','“yardım etmek”','“okuyuvermek”']],
['Çatı ekleri [[yapım eki]] olarak kabul edilir.',['çekim eki','kip eki','kişi eki']]
].forEach(x=>B('tr12',x[0],x[1]));
[
['İsim-fiiller [[iyelik ve hâl ekleri]] alabilir; “okumayı, gelişini” gibi.',['kip ekleri','şahıs ekli kip','yalnız çatı ekleri']],
['Sıfat-fiiller ismi niteleyerek [[sıfat]] görevi üstlenir.',['zarf','bağlaç','ünlem']],
['Zarf-fiiller yüklemi [[zaman, durum veya koşul]] bakımından niteler.',['ad bakımından','sayı bakımından','renk bakımından']],
['“-madan, -meden” zarf-fiil eki eylemin [[yapılmadığı durumu]] bildirir.',['yapıldığı anı','amacını','sürekliliğini']],
['“-dıkça” zarf-fiili [[sürekli tekrarlanan ilişki]] bildirir; “Okudukça öğreniyor.” gibi.',['tek seferlik eylem','olumsuzluk','soru']],
['“-ip” zarf-fiili iki eylemi [[“ve” anlamıyla]] bağlar; “Gelip gitti.” gibi.',['“ama” anlamıyla','“çünkü” anlamıyla','“ya da” anlamıyla']],
['Fiilimsiler olumsuzluk eki [[alabilir]]; “gelmeyen, okumamak” gibi.',['alamaz','yalnız kişi ekiyle alır','yalnız kip ekiyle alır']],
['“-esi” ekli sıfat-fiil [[istek veya beddua]] anlamı taşıyabilir; “kör olası” gibi.',['zaman','sayı','yer']],
['“Yazmak, gelmek” gibi -mak ekli sözcükler sözlükte fiilin [[mastar (yalın)]] hâlini gösterir.',['çekimli hâlini','geçmiş zamanını','emir kipini']],
['“Gülen yüz” örneğindeki “gülen” sıfat-fiili [[-an, -en]] ekiyle oluşmuştur.',['-dık','-acak','-mış']],
['Zarf-fiil eki “-ınca” eylemin [[gerçekleştiği anı]] bildirir; “Gelince ara.” gibi.',['amacını','nedenini sadece','olumsuzluğunu']]
].forEach(x=>B('tr13',x[0],x[1]));
[
['Yüklem çekimli bir fiil veya ek-fiil almış [[isim soylu]] bir sözcük olabilir.',['yalnız fiilimsi','yalnız bağlaç','yalnız edat']],
['Özne, yükleme [[“kim?” veya “ne?”]] sorusu sorularak bulunur.',['“nerede?”','“ne zaman?”','“nasıl?”']],
['Nesne aranırken “ne?” sorusunun cevabı özneyle karıştırılmamalı; önce [[özne]] bulunmalıdır.',['dolaylı tümleç','zarf tümleci','yüklem']],
['“-den, -e, -de” hâl eklerini alan ve yer bildiren ögeler genellikle [[dolaylı tümleç]] olur.',['nesne','özne','yüklem']],
['Hâl eki alsa da zaman bildiren ögeler [[zarf tümleci]] olur; “Akşama gelirim.” gibi.',['dolaylı tümleç','nesne','özne']],
['Edat öbekleri cümlede çoğunlukla [[zarf tümleci]] görevinde bulunur.',['özne','nesne','yüklem']],
['Cümlede tek başına yüklem bulunabilir; [[“Geldim.”]] cümlesi yalnız yüklemden oluşur (özne gizlidir).',['“Ben geldim.”','“Ben eve geldim.”','“Dün geldim.”']],
['Yüklemi edilgen olan cümlelerde [[nesne bulunmaz]].',['nesne her zaman bulunur','özne her zaman bulunur','yüklem bulunmaz']],
['Söz öbekleri bölünmeden [[tek bir öge]] olarak alınır.',['iki öge','öge dışı','ayrı yüklemler'],],
['Ara sözler ve ara cümleler [[açıkladıkları ögenin]] içinde değerlendirilir.',['ayrı bir öge olarak','yüklem olarak','öge dışı olarak']],
['Yükleme “neyi, kimi?” sorusuyla bulunan ögeye [[belirtili nesne]] denir.',['belirtisiz nesne','özne','dolaylı tümleç']]
].forEach(x=>B('tr14',x[0],x[1]));
[
['Anlamına göre cümleler [[olumlu, olumsuz, soru ve ünlem]] cümleleri olarak ayrılır.',['basit ve birleşik','kurallı ve devrik','isim ve fiil']],
['Yapısına göre cümleler [[basit, birleşik, sıralı ve bağlı]] cümleler olarak ayrılır.',['olumlu ve olumsuz','isim ve fiil','kurallı ve devrik']],
['Yükleminin yerine göre cümleler [[kurallı ve devrik]] olarak ayrılır.',['basit ve birleşik','olumlu ve olumsuz','isim ve fiil']],
['Fiilimsi içeren cümleler [[girişik birleşik cümle]] olarak kabul edilir.',['basit cümle','sıralı cümle','bağlı cümle']],
['Biçimce soru ama anlamca olumlu yargı bildiren cümleye [[sözde soru (retorik soru)]] denir; “Kim sevmez baharı?” gibi.',['gerçek soru','emir cümlesi','şart cümlesi']],
['“Geliyor musun?” cümlesi [[gerçek soru]] cümlesidir; cevap beklenir.',['sözde soru','ünlem cümlesi','emir cümlesi']],
['Sıralı cümleler [[ortak ögeli veya ortak ögesiz]] olabilir.',['yalnız ortak ögeli','yalnız ortak ögesiz','hiç ögeli olmayan']],
['Bağlı cümlelerde bağlaç cümleleri birleştirir; bağlaç [[öge sayılmaz]].',['özne sayılır','nesne sayılır','yüklem sayılır']],
['Şiirlerde ve konuşma dilinde [[devrik]] cümleler sıkça kullanılır.',['yalnız kurallı','hiç','yalnız eksiltili değil'],],
['Eksiltili cümleler genellikle [[üç nokta]] ile biter.',['nokta','iki nokta','kesme']],
['“Ne güzel bir gün!” cümlesi [[ünlem cümlesi]]dir.',['soru cümlesi','olumsuz cümle','şart cümlesi']]
].forEach(x=>B('tr15',x[0],x[1]));
[
['Aynı anlamdaki yabancı ve Türkçe sözcüklerin birlikte kullanılması [[gereksiz sözcük]] hatasıdır; “en optimum” gibi.',['çatı uyumsuzluğu','tamlama yanlışlığı','sözcük sırası']],
['“Sebebi … -dır” yerine “sebebi … -dığı içindir” denmesi [[gereksiz sözcük / mantık]] hatasıdır.',['çatı uyumsuzluğu','yazım hatası','noktalama hatası']],
['“Belki” ile “kesinlikle” sözcüklerinin bir arada kullanılması [[anlamca çelişki]] doğurur.',['tamlama yanlışlığı','çatı uyumsuzluğu','öge eksikliği']],
['Deyimlerin anlamına uygun olmayan yerde kullanılması [[deyim yanlışlığı]] olarak anlatım bozukluğudur.',['yazım hatası','noktalama hatası','tamlama hatası']],
['Ek-fiil eksikliği, ortak kullanılan isim yükleminin cümlelerden birinde [[ek-fiil almamasından]] kaynaklanır.',['çoğul eki almamasından','iyelik eki almamasından','yapım eki almamasından']],
['Nesne eksikliği, ortak nesnenin yüklemlerden birine [[uymamasından]] kaynaklanır.',['uymasından','çoğul olmasından','kısa olmasından']],
['“Bu konuyu araştırmak ve bilgi edinmek istiyorum.” cümlesinde [[anlatım bozukluğu yoktur]].',['nesne eksikliği vardır','çatı uyumsuzluğu vardır','gereksiz sözcük vardır']],
['“Öğrenciler sınıfa girdi ve sessizce oturdular.” cümlesinde [[tekillik-çoğulluk uyumsuzluğu]] vardır.',['çatı uyumsuzluğu','gereksiz sözcük','tamlama yanlışı']],
['Ekin yanlış kullanılması (hâl eki, iyelik eki) [[ek yanlışlığı]] doğurur; “Onu güvenirim.” yerine “Ona güvenirim.” olmalıdır.',['gereksiz sözcük','çatı uyumsuzluğu','deyim yanlışlığı']],
['“Karşılıklı birbirimizi anladık.” cümlesinde “karşılıklı” sözcüğü [[gereksizdir]].',['zorunludur','öznedir','yüklemdir']],
['Anlatım bozukluğu sorularında önce [[yüklemler ve ortak ögeler]] incelenmelidir.',['yalnız noktalama','yalnız yazım','hece sayısı']]
].forEach(x=>B('tr16',x[0],x[1]));
window.TSORU.push(
['tr9',8,'“Güzelleşmek” sözcüğündeki eklerin sırasıyla türü hangisidir?',['İsimden fiil yapım eki – mastar eki','Fiilden isim yapım eki – çekim eki','İsimden isim yapım eki – çekim eki','Fiilden fiil yapım eki – mastar eki','Çekim eki – yapım eki'],0,'Güzel + -leş (isimden fiil) + -mek.'],
['tr9',9,'Aşağıdaki sözcüklerin hangisinde eşitlik eki vardır?',['Çocukça','Çocuklar','Çocuğun','Çocukta','Çocuktan'],0,'“-ca” eki “çocuğa yakışır biçimde” anlamı katar.'],
['tr9',10,'Aşağıdakilerin hangisinde yapım eki çekim ekinden sonra gelmiştir?',['Hiçbirinde; yapım ekleri her zaman önce gelir.','Kitaplık','Gözlükçü','Evler','Yolcular'],0,'Türkçede yapım ekleri çekim eklerinden önce gelir.'],
['tr10',8,'“Herkese üçer kalem dağıtıldı.” cümlesindeki sayı sıfatının türü hangisidir?',['Üleştirme sayı sıfatı','Asıl sayı sıfatı','Sıra sayı sıfatı','Kesir sayı sıfatı','Belgisiz sıfat'],0,'“-er” eki ile üleştirme bildirir.'],
['tr10',9,'“Ahmetler bu yaz köye gidecek.” cümlesindeki çoğul eki hangi anlamı katmıştır?',['Aile','Çokluk (birden fazla Ahmet)','Saygı','Abartma','Küçümseme'],0,'Ahmet ve ailesi kastedilmektedir.'],
['tr10',10,'“Okulumuzun spor salonunun kapısı” tamlaması hangisidir?',['Zincirleme isim tamlaması','Belirtisiz isim tamlaması','Takısız isim tamlaması','Sıfat tamlaması','Ters tamlama'],0,'Okulumuzun spor salonu + kapısı: tamlayanı tamlama olan zincirleme yapı.'],
['tr11',8,'“Akşamdan beri seni bekliyoruz.” cümlesindeki “beri” edatı kendinden önceki sözcükte hangi eki istemiştir?',['Ayrılma hâli eki','Yönelme hâli eki','Bulunma hâli eki','İlgi eki','İyelik eki'],0,'“Beri” edatı -den ekli sözcükle kullanılır.'],
['tr11',9,'Aşağıdaki cümlelerin hangisinde “hızlı” sözcüğü zarf olarak kullanılmıştır?',['Merdivenleri hızlı çıktı.','Hızlı tren yola çıktı.','Hızlı bir okuyucudur.','En hızlısı oydu.','Hızlı arabalar tehlikelidir.'],0,'Fiili (çıktı) nasıl sorusuyla nitelemiştir.'],
['tr11',10,'“Benim fikrim farklı, seninki daha mantıklı.” cümlesindeki “seninki” sözcüğü hangi türdendir?',['İlgi zamiri almış zamir','Sıfat','Zarf','Edat','Bağlaç'],0,'“-ki” ilgi zamiri “fikir” sözcüğünün yerini tutar.'],
['tr12',8,'“Bu soruyu ben de çözebilirim.” cümlesindeki fiil hangi kurallı birleşik fiil türüdür?',['Yeterlilik','Tezlik','Sürerlik','Yaklaşma','Anlamca kaynaşmış'],0,'“-abil” yeterlilik bildirir.'],
['tr12',9,'Aşağıdaki cümlelerin hangisinde ek-fiil kullanılmıştır?',['O zamanlar çok mutluyduk.','Akşam eve geldik.','Yarın gideceğiz.','Kitabı okuyorum.','Erken kalktı.'],0,'“Mutlu” ismine ek-fiil (-y-dı) getirilerek yüklem yapılmıştır.'],
['tr12',10,'Aşağıdaki fiillerden hangisi anlamca kaynaşmış birleşik fiildir?',['Vazgeçmek','Yardım etmek','Yazabilmek','Gidivermek','Kabul olmak'],0,'“Vaz” ve “geçmek” anlamca kaynaşmıştır.'],
['tr13',8,'“Gelmeyen öğrencilerin adı yazıldı.” cümlesindeki fiilimsi hangisidir?',['Gelmeyen (olumsuz sıfat-fiil)','Öğrencilerin','Adı','Yazıldı','Hiçbiri'],0,'Olumsuzluk eki almış sıfat-fiildir.'],
['tr13',9,'“Okudukça yeni şeyler öğreniyordu.” cümlesindeki zarf-fiil hangi anlamı katmıştır?',['Sürekli tekrarlanan ilişki','Tek seferlik eylem','Amaç','Olumsuzluk','Benzetme'],0,'“-dıkça” eylemler arasında sürekli tekrar ilişkisi kurar.'],
['tr14',8,'“Yarına kadar ödevini bitirmelisin.” cümlesindeki “yarına kadar” hangi ögedir?',['Zarf tümleci','Dolaylı tümleç','Nesne','Özne','Yüklem'],0,'Zaman bildirir; edat öbeğidir.'],
['tr14',9,'Aşağıdaki cümlelerin hangisinde nesne yoktur?',['Mektup dün postaya verildi.','Mektubu dün postaya verdim.','Bir mektup yazdım.','Mektupları okudu.','Kardeşine mektup gönderdi.'],0,'Edilgen yüklemli cümlede nesne bulunmaz; “mektup” sözde öznedir.'],
['tr15',8,'“Kim istemez mutlu olmayı?” cümlesi için hangisi doğrudur?',['Biçimce soru, anlamca olumlu yargı bildirir.','Gerçek soru cümlesidir.','Olumsuz cümledir.','Emir cümlesidir.','Kurallı cümledir.'],0,'Herkesin mutlu olmak istediği anlatılır; sözde soru ve devriktir.'],
['tr15',9,'“Ben okula gittim, o ise evde kaldı.” cümlesi yapısına göre hangisidir?',['Ortak ögesiz sıralı cümle','Ortak ögeli sıralı cümle','Bağlı cümle','Şartlı birleşik cümle','Basit cümle'],0,'İki cümlenin ortak ögesi yoktur, virgülle sıralanmıştır.'],
['tr16',8,'“Bu durumu ona güvendiğim için söyledim ve sırrımı paylaştım.” cümlesinde hangi bozukluk vardır?',['Anlatım bozukluğu yoktur.','Gereksiz sözcük','Çatı uyumsuzluğu','Özne-yüklem uyumsuzluğu','Ek yanlışlığı'],0,'Cümlede anlam ve yapı uyumludur.'],
['tr16',9,'“Arkadaşlarımı çok seviyorum ve sık sık görüşürüz.” cümlesindeki bozukluğun nedeni nedir?',['Ortak nesnenin ikinci yükleme uymaması (“arkadaşlarımla” olmalı)','Gereksiz sözcük','Çatı uyumsuzluğu','Mantık hatası','Yazım hatası'],0,'“Arkadaşlarımı görüşürüz” denemez; “onlarla” gibi bir tümleç gerekir.'],
['tr16',10,'“Toplantıda alınan kararlar herkese bildirildi ve uygulamaya geçtik.” cümlesindeki bozukluk aşağıdakilerin hangisinde de vardır?',['Kitap okundu ve tartıştık.','Kitabı okudum ve tartıştım.','Kitap okundu ve tartışıldı.','Kitabı okuyup tartıştık.','Kitap okunup tartışıldı.'],0,'İkisinde de edilgen ve etken yüklemler bağlanarak çatı uyumsuzluğu oluşmuştur.']
);
})();
