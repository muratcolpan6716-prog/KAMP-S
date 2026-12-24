// Türkçe altıncı tur: zayıf konular (tr2-tr8). Bu uygulama için özgün olarak yazılmıştır.
(function(){
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];
const B=(k,c,y)=>window.TBILGI.push([k,c,y,[]]);
const p=t=>'<span class="siir">'+t+'</span><br>';
[
['“Bu kadar emek boşa gitmemeli.” cümlesinde [[gereklilik / istek]] anlamı vardır.',['tanım','pişmanlık','tahmin']],
['“Böyle bir hata ancak acemilerin yapacağı türdendir.” cümlesinde [[küçümseme]] vardır.',['övgü','tanım','olasılık']],
['“Keşke” sözcüğü genellikle cümleye [[dilek veya pişmanlık]] anlamı katar.',['kesinlik','tanım','koşul']],
['Bir yargının neden olduğu sonucu bildiren cümlelerde “-den dolayı, -dığı için” gibi yapılar [[neden]] bildirir.',['amaç','koşul','karşılaştırma']],
['“Yağmur yağmasına rağmen maç oynandı.” cümlesinde [[karşıtlık (beklenmeyen sonuç)]] vardır.',['neden-sonuç','amaç-sonuç','koşul-sonuç']],
['“Daha, en, kadar, gibi” sözcükleri cümlede çoğu zaman [[karşılaştırma]] ilişkisi kurar.',['tanım','pişmanlık','öneri']],
['“Ne yaparsan yap, onu ikna edemezsin.” cümlesinde [[kesinlik ve umutsuzluk]] vardır.',['övgü','tanım','olasılık']],
['“Toplantıya gelmesi gerekirdi.” cümlesinde [[gerçekleşmemiş gereklilik / eleştiri]] vardır.',['övgü','tanım','olasılık']],
['Ünlem cümleleri genellikle [[duygu]] bildirir.',['tanım','bilgi','koşul']],
['“Hiç”, “asla”, “katiyen” sözcükleri olumsuz anlamı [[pekiştirir]].',['zayıflatır','olumluya çevirir','soru yapar']]
].forEach(x=>B('tr2',x[0],x[1]));
[
['Gezi yazıları genellikle [[betimleme ve öyküleme]] ağırlıklıdır.',['tartışma','yalnız tanımlama','istatistik']],
['Makaleler genellikle [[açıklayıcı ve tartışmacı]] anlatım kullanır.',['lirik','destansı','yalnız betimleyici']],
['Fıkra (köşe yazısı) türünde yazar [[güncel bir konuyu kendi görüşüyle]] ele alır.',['tarihî olayları kanıtla','bilimsel deneyleri','şiirsel imgeleri']],
['Deneme türünde yazar bir konuyu [[kesin yargıya varmadan, kendisiyle konuşur gibi]] işler.',['kesin kanıtlarla','istatistikle','diyalogla zorunlu olarak']],
['Anı türünde yazar [[yaşadığı olayları]] anlatır.',['hayal ettiği olayları','bilimsel bulguları','başkalarının şiirlerini']],
['Biyografide yazar [[başka bir kişinin hayatını]] anlatır.',['kendi hayatını','bir şehri','bir bitkiyi']],
['Otobiyografide yazar [[kendi hayatını]] anlatır.',['başkasının hayatını','bir kurumu','bir olayı kurgu olarak']],
['Röportajda yazar [[bir kişiyle görüşerek]] onun görüşlerini aktarır.',['hayal ederek','yalnız gözlemle','istatistikle']],
['Bir metinde “gibi, sanki” sözcükleri sıkça kullanılıyorsa düşünce genellikle [[benzetme]] yoluyla geliştirilmiştir.',['tanık gösterme','sayısal veri','tanımlama']],
['Betimlemede kullanılan ayrıntılar okurun [[duyularına]] seslenir.',['yalnız aklına','bütçesine','sayısal hafızasına']]
].forEach(x=>B('tr3',x[0],x[1]));
[
['Paragraf ikiye bölünürken genellikle konunun veya bakış açısının [[değiştiği]] yerden bölünür.',['aynı kaldığı','ilk cümleden','son cümleden']],
['Bir paragrafta “ilk olarak, ikinci olarak, son olarak” gibi ifadeler [[sıralama]] bildirir.',['karşıtlık','neden','benzerlik']],
['Paragrafta bir cümle kendinden önceki cümlenin [[açıklaması veya devamı]] olmalıdır.',['tamamen bağımsızı','zıttı her zaman','tekrarı']],
['Akışı bozan cümle soruları, genellikle [[konu bütünlüğünü]] bozan cümleyi sorar.',['yazım bütünlüğünü','ses uyumunu','paragraf uzunluğunu']],
['Paragrafın konusu sorulurken [[en kapsayıcı]] seçenek doğrudur.',['en dar','metinde geçmeyen','yalnız bir örneği anlatan']],
['Paragraf sonuna getirilecek cümle, paragrafın [[sonucunu veya ana düşüncesini]] vermelidir.',['yeni bir konuyu','ilk cümlesini tekrar','bir soruyu']],
['“Bunun gibi, buna benzer şekilde” ifadeleri [[benzerlik]] bildirir.',['karşıtlık','neden','zaman']],
['Paragrafta zamir kullanımı, zamirin yerini tuttuğu ismin [[daha önce geçmesini]] gerektirir.',['sonra geçmesini','hiç geçmemesini','başlıkta geçmesini']],
['Paragrafın girişinde genellikle konu [[tanıtılır]].',['sonuçlandırılır','reddedilir','örneklenir yalnız']],
['Paragrafın gelişme bölümünde düşünceler [[açıklanır, örneklendirilir]].',['tanıtılmaz','sonuçlandırılır yalnız','başlık olarak verilir']]
].forEach(x=>B('tr5',x[0],x[1]));
[
['“Bilgisayar” sözcüğü “bil-gi-sa-yar” biçiminde [[dört]] heceye ayrılır.',['üç','beş','iki']],
['Türkçede her hecede [[bir ünlü]] bulunur.',['iki ünlü','hiç ünlü','üç ünsüz zorunlu'],],
['Satır sonunda sözcükler [[hece sınırından]] bölünür.',['rastgele','ünlü ortasından','kökten mutlaka']],
['“Saat, şiir” gibi sözcüklerde iki ünlü yan yana olduğu için [[iki ayrı hece]] oluşur: sa-at, şi-ir.',['tek hece','üç hece','dört hece']],
['Alıntı sözcüklerin sonundaki “k, g” Türkçe eklerle birleşirken genellikle [[“ğ”]] olur; “ahlak → ahlakı” istisnasıyla birlikte.',['“c”','“d”','“b”'],],
['“Renk → rengi” örneğinde “k” ünsüzü [[“g”]] ye dönüşür; çünkü “n” sesinden sonra gelir.',['“ğ”','“c”','“d”']],
['“Kalp → kalbi” örneğinde [[ünsüz yumuşaması]] vardır.',['ünlü düşmesi','türeme','benzeşme']],
['“Gönül → gönlü” örneğinde [[ünlü düşmesi]] vardır.',['ünlü daralması','türeme','benzeşme']],
['“Şehir → şehri” örneğinde [[ünlü düşmesi]] vardır.',['yumuşama','türeme','benzeşme']],
['“Tıp → tıbbı” örneğinde [[ünsüz türemesi ve yumuşama]] birlikte görülür.',['ünlü düşmesi','daralma','kaynaştırma'],]
].forEach(x=>B('tr6',x[0],x[1]));
[
['Bağlaç olan “de” cümleden çıkarıldığında cümle [[anlamca daralır ama bozulmaz]]; ek olan “-de” çıkarılınca cümle bozulur.',['hiç değişmez','tamamen bozulur','soru olur']],
['“Ki” bağlacı cümleden çıkarıldığında genellikle cümle [[bozulmaz]]; “-ki” eki çıkarılınca bozulur.',['bozulur','soru olur','olumsuz olur'],],
['“Hiçbir şey” yazımında “hiçbir” bitişik, “şey” [[ayrı]] yazılır.',['bitişik','kesmeyle','çizgiyle']],
['“Herhangi bir” ifadesinde “herhangi” [[bitişik]] yazılır.',['ayrı','kesmeyle','çizgiyle']],
['“Pek çok” ifadesi [[ayrı]] yazılır.',['bitişik','kesmeyle','çizgiyle']],
['“Art arda, peş peşe” ikilemeleri [[ayrı]] yazılır.',['bitişik','kesmeyle','çizgiyle']],
['“Akşamüstü, öğleüzeri, gündüzün” gibi zaman bildiren birleşik sözcükler [[bitişik]] yazılır.',['ayrı','kesmeyle','çizgiyle']],
['“Bilim insanı, sanat eseri” gibi anlam kaynaşması olmayan tamlamalar [[ayrı]] yazılır.',['bitişik','kesmeyle','çizgiyle']],
['Kısaltmalarda büyük harfle yapılanlara gelen ekler [[son harfin okunuşuna]] göre yazılır.',['ilk harfin okunuşuna','sözcüğün açılımına','rastgele']],
['“Doğu, batı, kuzey, güney” yön adları cümle içinde yön bildiriyorsa [[küçük harfle]] başlar.',['büyük harfle','kesmeyle','tırnakla']]
].forEach(x=>B('tr7',x[0],x[1]));
[
['Virgül, sıfat görevinde kullanılan sayılar ve rakamlardan sonra [[konmaz]]; “2026 yılında” gibi.',['konur','zorunlu konur','iki kez konur']],
['Tarihlerde ay adı yazıyla yazılırsa gün ve ay arasında [[noktalama konmaz]]; “23 Aralık 2026” gibi.',['nokta konur','virgül konur','kesme konur']],
['Bir sözcüğün yazılışını göstermek için [[tırnak işareti]] kullanılabilir.',['kesme','iki nokta','üç nokta']],
['“Vb., vs.” gibi kısaltmalardan sonra [[nokta]] konur.',['virgül','kesme','çizgi']],
['Sayıların ondalık kısmını ayırmak için Türkçede [[virgül]] kullanılır; “3,5” gibi.',['nokta','kesme','iki nokta']],
['Dört basamaktan büyük sayılarda binlikleri ayırmak için [[nokta]] kullanılır; “25.000” gibi.',['virgül','kesme','çizgi']],
['Cümle içinde soru anlamı taşıyan sözden sonra ayraç içinde değil, doğrudan [[soru işareti]] kullanılabilir.',['ünlem','nokta','kesme'],],
['Konuşma çizgisinden sonra [[konuşan kişinin sözleri]] yazılır.',['anlatıcının açıklaması','başlık','kaynak']],
['Üç nokta, sayılamayacak kadar çok örnek bulunduğunda [[örneklerin sonuna]] konabilir.',['başına','ortasına','hiçbir yerine']],
['Kesme işareti, ünlü düşmesi olan şiir dizelerinde [[düşen ünlünün yerine]] konabilir; “N’oldu” gibi.',['eklenen harfin yerine','dize sonuna','başlığa']]
].forEach(x=>B('tr8',x[0],x[1]));
const PA=p('Gece yarısı kar yağmaya başladı. Sabah uyandığımızda bütün bahçe beyaz bir örtüyle kaplanmıştı. Ağaç dalları karın ağırlığıyla eğilmiş, çit direklerinin üstünde küçük kar şapkaları oluşmuştu. Kardeşimle hemen dışarı koşup ilk kardan adamımızı yaptık.');
const PB=p('Bilim insanları uzun süre tek başına çalışan dâhiler olarak düşünüldü. Oysa günümüzde önemli buluşların çoğu, farklı alanlardan gelen araştırmacıların ortak çabasıyla ortaya çıkıyor. Bir biyolog, bir mühendis ve bir bilgisayar uzmanı aynı sorun üzerinde çalıştığında, tek başlarına göremeyecekleri çözümlere ulaşabiliyorlar.');
window.TSORU.push(
['tr2',9,'“Yağmur yağmasına rağmen maç oynandı.” cümlesindeki anlam ilişkisi aşağıdakilerin hangisinde de vardır?',['Çok yorgun olmasına karşın işini bitirdi.','Yorgun olduğu için erken yattı.','Erken yatmak için işini bitirdi.','Yorulursa dinlenir.','Yorgunluktan uyuyakaldı.'],0,'İki cümlede de beklenmeyen sonuç (karşıtlık) vardır.'],
['tr2',10,'“Toplantıya gelmesi gerekirdi.” cümlesinde aşağıdakilerden hangisi vardır?',['Gerçekleşmemiş bir gereklilik ve eleştiri','Övgü','Tanım','Gelecekle ilgili kesin bir bilgi','Tahmin'],0,'Kişinin gelmediği ve bunun eleştirildiği anlaşılır.'],
['tr3',9,PA+'Bu parçada ağır basan anlatım biçimleri hangileridir?',['Betimleme ve öyküleme','Tartışma ve açıklama','Açıklama ve tanımlama','Yalnız tartışma','Yalnız açıklama'],0,'Karla kaplı bahçe betimlenmiş, kardan adam yapma öykülenmiştir.'],
['tr3',10,PB+'Bu parçada düşünceyi geliştirmek için aşağıdakilerden hangisine başvurulmamıştır?',['Sayısal verilerden yararlanma','Karşılaştırma','Örnekleme','Karşıt görüşe yer verme','Genelleme'],0,'Parçada istatistik veya rakam yoktur.'],
['tr3',8,'Bir yazarın kendi yaşadıklarını, tanık olduğu olaylarla birlikte anlattığı tür hangisidir?',['Anı','Biyografi','Makale','Röportaj','Fıkra'],0,'Anı türünde yazar yaşadıklarını anlatır.'],
['tr3',9,'Yazarın bir konuyu kesin yargılara varmadan, samimi bir dille ve kendisiyle konuşur gibi işlediği tür hangisidir?',['Deneme','Makale','Röportaj','Biyografi','Haber'],0,'Denemede kişisel ve samimi bir anlatım vardır.'],
['tr5',8,PB+'Bu parçada “Oysa” ile başlayan cümle aşağıdakilerden hangisini yapmaktadır?',['Önceki yaygın düşünceye karşı yazarın görüşünü ortaya koyar.','Bir örnek verir.','Bir tanım yapar.','Konuyu sonuçlandırır.','Konu dışına çıkar.'],0,'“Oysa” karşıtlık kurarak yazarın asıl görüşünü verir.'],
['tr5',9,'(I) Bambu, dünyanın en hızlı büyüyen bitkilerinden biridir. (II) Bazı türleri bir günde neredeyse bir metre uzayabilir. (III) Bu hızlı büyüme onu yenilenebilir bir yapı malzemesi yapar. (IV) Pandalar besinlerinin çoğunu bambudan karşılar. (V) Günümüzde bambudan ev, köprü ve mobilya yapılmaktadır.<br>Bu paragrafta düşünce akışını bozan cümle hangisidir?',['IV','I','II','III','V'],0,'Paragraf bambunun yapı malzemesi oluşuna odaklanır; pandaların beslenmesi konudan sapar.'],
['tr5',10,'Aşağıdaki cümleler anlamlı bir bütün oluşturacak şekilde sıralandığında sondan ikinci cümle hangisi olur?<br>(I) Sonunda küçük bir tohumdan dev bir ağaç yükselir. (II) Önce toprağın altında kökler sessizce yayılır. (III) Ardından ince bir filiz gün ışığına çıkar. (IV) Yıllar geçtikçe filiz kalınlaşıp gövdeye dönüşür.',['IV','I','II','III','Belirlenemez'],0,'Sıra: II – III – IV – I; sondan ikinci IV’tür.'],
['tr5',9,'Paragrafta boş bırakılan yere hangi cümle getirilmelidir?<br>Teknoloji hayatımızı kolaylaştırıyor. ---- Örneğin saatlerce ekran başında kalmak uyku düzenimizi bozuyor.',['Ancak bazı olumsuz etkileri de göz ardı edilmemeli.','Bu nedenle teknolojiyi hiç kullanmamalıyız.','Teknoloji her yıl gelişiyor.','Telefonlar çok pahalı.','Ekranlar büyüdükçe güzelleşiyor.'],0,'“Örneğin” ile verilen olumsuz örneğe zemin hazırlayan cümle gerekir.'],
['tr6',8,'“Gönlü” sözcüğünde hangi ses olayı vardır?',['Ünlü düşmesi','Ünsüz yumuşaması','Ünlü daralması','Ünsüz türemesi','Ünsüz benzeşmesi'],0,'Gönül → gönlü: ikinci hecedeki ünlü düşmüştür.'],
['tr6',9,'“Rengi” sözcüğündeki ses olayı ile ilgili hangisi doğrudur?',['“k” sesi “n”den sonra geldiği için “g”ye dönüşmüştür.','Ünlü düşmesi vardır.','Ünsüz türemesi vardır.','Kaynaştırma vardır.','Ses olayı yoktur.'],0,'Renk → rengi: n’den sonraki k, g olur.'],
['tr6',10,'Aşağıdaki sözcüklerin hangisinde ünsüz türemesi ve ünsüz yumuşaması birlikte görülür?',['Tıbbı','Hakkı','Kitabı','Şehri','Gönlü'],0,'Tıp → tıbbı: p, b’ye dönüşmüş ve ikizleşmiştir.'],
['tr6',9,'“Saat” sözcüğü kaç heceden oluşur?',['2','1','3','4','5'],0,'Sa-at: her hecede bir ünlü bulunur.'],
['tr7',8,'Aşağıdaki cümlelerin hangisinde “de”nin yazımı yanlıştır?',['Bu konuda bende haklıyım.','Kitap bende kaldı.','Sen de gel.','Evde kimse yok.','O da biliyor.'],0,'Bağlaç olduğu için ayrı yazılmalıdır: Ben de haklıyım.'],
['tr7',9,'Aşağıdaki cümlelerin hangisinde yazım yanlışı vardır?',['Pekçok kişi törene katıldı.','Akşamüstü eve döndük.','Art arda sorular sordu.','Herhangi bir sorun yok.','Hiçbir şey söylemedi.'],0,'“Pek çok” ayrı yazılır.'],
['tr7',10,'Aşağıdaki cümlelerin hangisinde büyük harf kullanımı yanlıştır?',['Evimiz şehrin Doğusunda.','Doğu Anadolu’da kış uzun sürer.','Karadeniz’in kıyıları yeşildir.','Güneydoğu Anadolu Bölgesi sıcaktır.','Batı Trakya’yı gezdik.'],0,'Yön bildiren “doğu” küçük harfle yazılır: şehrin doğusunda.'],
['tr7',9,'Aşağıdaki cümlelerin hangisinde “ki”nin yazımı doğrudur?',['Sanki her şey yolundaymış gibi davrandı.','Duydumki gelmişsin.','Evde ki kitaplar eski.','Öyleki kimse anlamadı.','Bugün ki maç ertelendi.'],0,'“Sanki” kalıplaşmış olduğu için bitişik yazılır.'],
['tr8',8,'Aşağıdaki cümlelerin hangisinde virgül yanlış kullanılmıştır?',['2026, yılında mezun olacağım.','Evet, yarın geliyorum.','Ahmet, bu kitap senin mi?','Çantasına kalem, defter, silgi koydu.','Geldi, oturdu, konuştu.'],0,'Sıfat görevindeki sayıdan sonra virgül konmaz.'],
['tr8',9,'“Kitap 12,5 TL’ye satılıyor; stokta 10.000 adet var.” cümlesindeki virgül ve nokta hangi amaçla kullanılmıştır?',['Virgül ondalık kısmı, nokta binlikleri ayırmak için','Virgül binlikleri, nokta ondalığı ayırmak için','İkisi de cümle sonu için','İkisi de kısaltma için','Virgül sıralama için'],0,'Türkçede ondalık için virgül, binlik için nokta kullanılır.'],
['tr8',10,'Aşağıdaki cümlelerin hangisinde noktalama işareti yanlış kullanılmıştır?',['23 Aralık, 2026 tarihinde toplandık.','Toplantı 23.12.2026 tarihinde yapıldı.','Saat 14.30’da başlayacak.','Prof. Dr. Ali Bey konuştu.','Elma, armut vb. meyveler aldı.'],0,'Ay adı yazıyla yazılan tarihte araya virgül konmaz.'],
['tr8',9,'Konuşma çizgisinden sonra ne yazılır?',['Konuşan kişinin sözleri','Anlatıcının yorumu','Kaynakça','Başlık','Tarih'],0,'Diyaloglarda satır başındaki uzun çizgi konuşmayı başlatır.']
);
})();
