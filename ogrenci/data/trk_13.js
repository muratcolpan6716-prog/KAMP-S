// Türkçe altıncı tur: zayıf konular (tr4, tr9-tr16). Bu uygulama için özgün olarak yazılmıştır.
(function(){
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];
const B=(k,c,y)=>window.TBILGI.push([k,c,y,[]]);
const p=t=>'<span class="siir">'+t+'</span><br>';
[
['Ana düşünce, paragrafın [[tamamından]] çıkarılan sonuçtur; tek bir cümlenin ayrıntısı değildir.',['yalnız ilk cümlesinden','yalnız bir örnekten','başlıktan']],
['Paragrafta yazar okura bir öğüt veriyorsa ana düşünce çoğunlukla [[bu öğüttür]].',['bir örnektir','bir tanımdır','bir sayıdır']],
['Yazarın bir duruma bakışı olumluysa tutumu [[destekleyici]], olumsuzsa eleştireldir.',['tarafsız her zaman','ilgisiz','belirsiz']],
['Paragrafta “asıl, önemli olan, gerçekte” gibi ifadeler [[ana düşünceye]] işaret eder.',['örneğe','tanıma','yan bilgiye']],
['Bir paragrafta yazarın “özlem” duyduğu anlaşılıyorsa [[geçmişe ait bir durum]] olumlu anlatılmıştır.',['geleceğe ait plan','bilimsel bilgi','sayısal veri']],
['Paragrafta “sözü edilen” bir kavram sorulduğunda metinde [[açıkça veya zamirle anılan]] kavram aranır.',['hiç geçmeyen','genel kültürden bilinen','başka metindeki']],
['Paragraf yorumlama sorularında [[metinde yazmayan ama metinle çelişmeyen]] doğru çıkarımlar da kabul edilir.',['metinle çelişen','metne tamamen yabancı','yazarın biyografisine dayanan'],],
['Yazarın amacı “bilgilendirmek” ise metin genellikle [[açıklayıcı]] anlatımla yazılmıştır.',['lirik','destansı','tartışmacı yalnız']]
].forEach(x=>B('tr4',x[0],x[1]));
[
['“Yazıcı” sözcüğünün kökü [[“yaz-” fiilidir]].',['“yazı” ismidir','“yaz” mevsimidir','“yazıcı”nın kendisidir']],
['“Görüş” sözcüğü “gör-” fiiline [[“-üş”]] eki getirilerek türetilmiştir.',['“-lük”','“-ci”','“-li”']],
['“Sulu, susuz, sucu” sözcüklerinin ortak kökü [[“su”]] ismidir.',['“sula-”','“suç”','“sus-”']],
['“Yolcu” sözcüğü [[“yol” ismine “-cu” isimden isim yapım eki]] getirilerek türemiştir.',['“yol-” fiiline','“yolcu” köküne','çekim ekiyle']],
['Hâl eki almış sözcüklere örnek [[“evde, okula, kitabı”]] verilebilir.',['“evli, okullu”','“kitapçı”','“yazı”']],
['“Arkadaşlarımızdan” sözcüğünde [[çoğul, iyelik ve ayrılma hâli]] ekleri vardır.',['yalnız yapım ekleri','yalnız çoğul eki','iki yapım eki']],
['Türemiş sözcüklerde gövde, çekim ekleri gelmeden önceki [[en son yapım ekine kadar]] olan bölümdür.',['ilk harfe kadar','kök ile aynı her zaman','çekim ekiyle birlikte'],],
['Bir sözcükteki yapım ekleri sözcüğün [[anlamını veya türünü]] değiştirir.',['yalnız kişisini','yalnız zamanını','yalnız sayısını']]
].forEach(x=>B('tr9',x[0],x[1]));
[
['“Güzel” sözcüğü “Güzel bir gün” örneğinde [[sıfat]], “Güzel konuştu.” örneğinde zarftır.',['zarf','zamir','edat']],
['“İyi” sözcüğü “İyiler kazanır.” cümlesinde [[adlaşmış sıfat]]tır.',['sıfat','zarf','bağlaç']],
['Somut ve soyut ayrımı [[isimlerde]] yapılır.',['bağlaçlarda','edatlarda','ünlemlerde']],
['“Ankara’nın havası” örneği [[belirtili isim tamlaması]]dır.',['belirtisiz','takısız','sıfat tamlaması']],
['“Ankara havası” örneği [[belirtisiz isim tamlaması]]dır.',['belirtili','takısız','sıfat tamlaması']],
['“Bakır tencere” örneği [[takısız isim tamlaması]]dır.',['belirtili','belirtisiz','zincirleme']],
['Pekiştirme sıfatlarında ön ek alan sıfat [[“m, p, r, s”]] seslerinden biriyle pekiştirilir; “kapkara, sapsarı, masmavi” gibi.',['“a, e, ı”','“k, g, ğ”','“l, n, y”']],
['“Kırmızımsı, yeşilimtırak” sıfatları renk anlamını [[azaltır]].',['pekiştirir','değiştirmez','olumsuz yapar']]
].forEach(x=>B('tr10',x[0],x[1]));
[
['“Kim, ne, nere” zamirleri ek alarak soru sorduğunda [[soru zamiri]] olur; “Kime verdin?” gibi.',['soru sıfatı','soru zarfı','edat']],
['“Nasıl” sözcüğü “Nasıl gittin?” cümlesinde [[soru zarfı]]dır.',['soru sıfatı','soru zamiri','bağlaç']],
['“Nasıl” sözcüğü “Nasıl bir ev istiyorsun?” cümlesinde [[soru sıfatı]]dır.',['soru zarfı','soru zamiri','edat']],
['“Çok” sözcüğü “Çok kitap okur.” cümlesinde [[sıfat]], “Çok okur.” cümlesinde zarftır.',['zarf','zamir','edat']],
['Edat öbekleri cümlede [[zarf tümleci veya sıfat]] görevinde bulunabilir.',['yalnız özne','yalnız yüklem','öge dışı']],
['“Bile” sözcüğü “Bunu çocuk bile bilir.” cümlesinde [[pekiştirme]] görevi üstlenir.',['olumsuzluk','soru','koşul']],
['“Oysa, hâlbuki” bağlaçları [[karşıtlık]] bildirir.',['neden','sonuç','koşul']],
['“Madem, mademki” bağlaçları cümleye [[neden-koşul]] anlamı katar.',['karşıtlık','benzerlik','zaman']]
].forEach(x=>B('tr11',x[0],x[1]));
[
['“Gelmişti” sözcüğünde [[öğrenilen geçmiş zamanın hikâyesi]] vardır.',['görülen geçmiş zamanın rivayeti','gelecek zamanın hikâyesi','şimdiki zaman']],
['“Okuyormuş” sözcüğünde [[şimdiki zamanın rivayeti]] vardır.',['geniş zamanın hikâyesi','gelecek zamanın şartı','emir kipi']],
['“Yazarsa” sözcüğünde [[geniş zamanın şartı]] vardır.',['dilek-şart kipi','gelecek zaman','gereklilik']],
['“Gelse” sözcüğünde [[dilek-şart kipi]] vardır.',['geniş zamanın şartı','emir kipi','gelecek zaman']],
['Fiilin anlamca zamanını gösteren kipe [[haber (bildirme) kipi]] denir.',['dilek kipi','çatı','kişi eki']],
['Dilek kipleri fiile [[istek, gereklilik, şart ve emir]] anlamı katar.',['zaman','kişi','çatı']],
['“Yıkanmak” fiili bağlama göre [[dönüşlü veya edilgen]] olabilir.',['yalnız işteş','yalnız ettirgen','fiilimsi']],
['“Okutmak” fiilinde “-t” eki fiile [[ettirgenlik]] anlamı katar.',['edilgenlik','dönüşlülük','işteşlik']]
].forEach(x=>B('tr12',x[0],x[1]));
[
['“Okumak” sözcüğü cümlede “Okumak güzeldir.” örneğinde [[isim-fiil]], “Okumaya başladı.” örneğinde de isim-fiildir.',['zarf-fiil','sıfat-fiil','çekimli fiil']],
['“Okunan kitaplar” öbeğindeki “okunan” [[sıfat-fiil]]dir.',['isim-fiil','zarf-fiil','çekimli fiil']],
['“Okuyunca anladı.” cümlesindeki “okuyunca” [[zarf-fiil]]dir.',['isim-fiil','sıfat-fiil','çekimli fiil']],
['“Okumadan” sözcüğü [[olumsuz anlam taşıyan zarf-fiildir]].',['isim-fiildir','sıfat-fiildir','çekimli fiildir']],
['“Gidiş, geliş, bakış” sözcükleri “-ış” ekli [[isim-fiillerdir]]; bazıları kalıcı isim olabilir.',['sıfat-fiillerdir','zarf-fiillerdir','bağlaçlardır']],
['“-meksizin” zarf-fiil eki [[“-madan”]] anlamındadır.',['“-ınca”','“-arak”','“-dıkça”']],
['“-cesine” zarf-fiil eki [[benzetme]] anlamı katar; “Koşarcasına yürüdü.” gibi.',['olumsuzluk','koşul','amaç']],
['“-mış” ekli sıfat-fiil “pişmiş yemek” örneğinde [[tamamlanmış durum]] bildirir.',['gelecek','emir','istek']]
].forEach(x=>B('tr13',x[0],x[1]));
[
['“Annem bana bir kitap aldı.” cümlesinde “bana” [[dolaylı tümleçtir]].',['nesnedir','öznedir','zarf tümlecidir']],
['“Kitabı okudum.” cümlesinde “kitabı” [[belirtili nesnedir]].',['belirtisiz nesnedir','dolaylı tümleçtir','öznedir']],
['“Dün okula gitmedim.” cümlesinde “dün” [[zarf tümlecidir]].',['dolaylı tümleçtir','nesnedir','öznedir']],
['“Sınav kolaydı.” cümlesinin yüklemi [[isim soylu]] bir sözcüktür.',['fiil','fiilimsi','bağlaç']],
['“Babamın aldığı kitap çok güzel.” cümlesinin öznesi [[“Babamın aldığı kitap”]] öbeğidir.',['“Babam”','“kitap” yalnız','“güzel”']],
['“Saat beşte buluşalım.” cümlesinde “saat beşte” [[zarf tümlecidir]]; çünkü zaman bildirir.',['dolaylı tümleçtir','nesnedir','öznedir']],
['Bir cümlede birden fazla zarf tümleci [[bulunabilir]].',['bulunamaz','yalnız bir tane bulunur','hiç bulunmaz']],
['Yüklemi “var, yok” olan cümlelerde özne bulunurken [[nesne bulunmaz]].',['nesne bulunur','yüklem bulunmaz','özne bulunmaz']]
].forEach(x=>B('tr14',x[0],x[1]));
[
['“Gel, otur, dinle.” cümlesi [[ortak ögeli sıralı cümle]]dir (gizli özne ortaktır).',['basit cümle','bağlı cümle','şartlı cümle']],
['“Ben çalışıyorum ama o oynuyor.” cümlesi [[bağlı cümle]]dir.',['sıralı cümle','basit cümle','iç içe cümle']],
['“Okula giderken arkadaşımı gördüm.” cümlesi [[girişik birleşik cümle]]dir.',['basit cümle','sıralı cümle','bağlı cümle']],
['“Çalışırsan başarırsın.” cümlesi [[şartlı birleşik cümle]]dir.',['ki’li birleşik','sıralı','bağlı']],
['“Bilirsin ki seni çok severim.” cümlesi [[ki’li birleşik cümle]]dir.',['şartlı birleşik','sıralı','basit']],
['Yüklemi çekimli fiil olan cümle [[fiil cümlesidir]], yüklemi isim olan cümle isim cümlesidir.',['isim cümlesidir','eksiltili cümledir','devrik cümledir']],
['“Gidiyor musun yoksa kalıyor musun?” cümlesi [[soru anlamlı bağlı cümle]]dir.',['basit cümle','ünlem cümlesi','olumsuz cümle']],
['Eksiltili cümlelerde yüklem [[söylenmez]], okura bırakılır.',['iki kez söylenir','başa alınır','değişmez']]
].forEach(x=>B('tr15',x[0],x[1]));
[
['“Konferansa yaklaşık yüz kişi civarında katıldı.” cümlesinde [[gereksiz sözcük]] vardır.',['çatı uyumsuzluğu','yüklem eksikliği','tamlama yanlışlığı']],
['“Bu konuya birlikte beraber karar verelim.” cümlesinde [[“birlikte” ve “beraber” aynı anlamdadır]].',['çatı uyumsuzdur','yüklem eksiktir','tamlama bozuktur']],
['“O, hem çalışkan hem de başarısızdır.” cümlesinde [[bağlaç kullanımı]] anlamla uyumsuzdur.',['yüklem','özne','nesne'],],
['“Şehre giden yolların bakımı yapılması gerekiyor.” cümlesinde [[tamlama eksikliği]] vardır; “bakımının” olmalıdır.',['gereksiz sözcük','çatı uyumsuzluğu','mantık hatası']],
['“Kesinlikle sanırım haklısın.” cümlesinde [[anlamca çelişen]] sözcükler kullanılmıştır.',['eş anlamlı','zıt anlamlı olmayan','terim'],],
['“İyileşmesi için ilaçlarını düzenli içmesi lazım ve dinlenmeli.” cümlesinde [[yüklemler arasında yapı uyumsuzluğu]] vardır.',['gereksiz sözcük yalnız','tamlama hatası','mantık hatası'],],
['“Dünkü maçta takımımız rakibini yendi ve şampiyon oldu.” cümlesinde anlatım bozukluğu [[yoktur]].',['vardır','çatı uyumsuzluğudur','gereksiz sözcüktür']],
['“Gerçekten doğru olan şey” ifadesinde “gerçekten” ile “doğru” [[anlamca yakın olduğu için fazlalık]] oluşturabilir.',['zorunludur','zıttır','terimdir']]
].forEach(x=>B('tr16',x[0],x[1]));
const PA=p('Annemin mutfağı, evimizin en sıcak yeriydi. Sabahları taze ekmek kokusu bütün odalara yayılır, kışın sobanın üstünde kaynayan çaydanlık hiç susmazdı. Şimdi o evde başkaları oturuyor. Ama ne zaman taze ekmek kokusu duysam, kendimi yeniden o mutfakta buluyorum.');
window.TSORU.push(
['tr4',9,PA+'Bu parçada yazarın duygusu aşağıdakilerden hangisidir?',['Özlem','Öfke','Korku','Kıskançlık','Şaşkınlık'],0,'Yazar çocukluğunun geçtiği mutfağı özlemle anar.'],
['tr4',10,PA+'Bu parçadan aşağıdakilerin hangisine ulaşılamaz?',['Yazar evini bilerek terk ettiği için pişmandır.','Kokular yazara geçmişi hatırlatır.','Yazarın çocukluk evinde şimdi başkaları yaşamaktadır.','Mutfak, evin sevilen bir yeriydi.','Kışın sobada çay demlenirdi.'],0,'Parçada yazarın evi bilerek terk ettiğine ya da pişmanlığına dair bilgi yoktur.'],
['tr9',9,'“Arkadaşlarımızdan” sözcüğündeki eklerin dizilişi aşağıdakilerden hangisidir?',['Çoğul eki – iyelik eki – ayrılma hâl eki','İyelik eki – çoğul eki – ayrılma hâl eki','Yapım eki – çoğul eki – iyelik eki','Ayrılma eki – çoğul eki – iyelik eki','Çoğul eki – ayrılma eki – iyelik eki'],0,'Arkadaş-lar-ımız-dan.'],
['tr9',10,'Aşağıdakilerden hangisinin gövdesi yanlış verilmiştir?',['Gözlükçüler → gözlük','Yolcular → yolcu','Bilgiler → bilgi','Kitaplığımız → kitaplık','Sevgimiz → sevgi'],0,'“Gözlükçüler” sözcüğünün gövdesi “gözlükçü”dür.'],
['tr10',9,'Aşağıdaki tamlamalardan hangisi belirtisiz isim tamlamasıdır?',['Ankara havası','Ankara’nın havası','Bakır tencere','Güzel hava','Temiz hava'],0,'Tamlayan eksiz, tamlanan iyelik eklidir.'],
['tr10',10,'“Masmavi gökyüzü, yeşilimtırak bir su” ifadelerindeki sıfatlarla ilgili hangisi doğrudur?',['İlki anlamı pekiştirmiş, ikincisi anlamı azaltmıştır.','İkisi de anlamı pekiştirmiştir.','İkisi de anlamı azaltmıştır.','İkisi de belgisiz sıfattır.','İkisi de sayı sıfatıdır.'],0,'Masmavi pekiştirmeli, yeşilimtırak küçültmeli sıfattır.'],
['tr11',9,'“Nasıl” sözcüğü aşağıdaki cümlelerin hangisinde sıfat olarak kullanılmıştır?',['Nasıl bir yer arıyorsun?','Nasıl geldin?','Nasılsın?','Bunu nasıl yaptın?','Nasıl da güzel konuşuyor!'],0,'Bir ismin (yer) önünde onu sorarak belirtir.'],
['tr11',10,'“Madem bu kadar istiyorsun, gidelim.” cümlesindeki bağlaç hangi anlamı katmıştır?',['Neden-koşul','Karşıtlık','Benzerlik','Olumsuzluk','Seçenek'],0,'“Madem” bir durumu gerekçe ve koşul olarak sunar.'],
['tr12',9,'“Okuyormuş” sözcüğünde hangi birleşik zaman vardır?',['Şimdiki zamanın rivayeti','Geniş zamanın rivayeti','Gelecek zamanın hikâyesi','Görülen geçmiş zamanın şartı','Öğrenilen geçmiş zamanın hikâyesi'],0,'Oku-yor-muş: şimdiki zaman + rivayet.'],
['tr12',10,'Aşağıdaki fiillerin hangisi ettirgen çatılıdır?',['Okutmak','Okunmak','Okuşmak','Okumak','Okunaklı'],0,'“-t” eki işin başkasına yaptırıldığını gösterir.'],
['tr13',9,'“Koşarcasına merdivenleri çıktı.” cümlesindeki zarf-fiil hangi anlamı katmıştır?',['Benzetme','Koşul','Amaç','Olumsuzluk','Süreklilik'],0,'“-casına” eki “koşar gibi” anlamı verir.'],
['tr13',10,'Aşağıdaki cümlelerin hangisinde isim-fiil vardır?',['Yürüyüşe çıkmayı çok severim.','Yürüyen adam durdu.','Yürürken düştü.','Yürüyerek geldi.','Yürüdükçe yoruldu.'],0,'“Çıkmayı” -ma ekli isim-fiildir (ayrıca yürüyüş de -üş eklidir).'],
['tr14',9,'“Babamın aldığı kitap çok ilginçti.” cümlesinin öznesi hangisidir?',['Babamın aldığı kitap','Babam','Kitap','Çok ilginç','Aldığı'],0,'Sıfat-fiil öbeği özneyi niteler; öbek bütünüyle öznedir.'],
['tr14',10,'Aşağıdaki cümlelerin hangisinde dolaylı tümleç yoktur?',['Saat beşte buluşalım.','Okula erken gitti.','Masada kitap var.','Bana bir mektup yazdı.','Evden çıktı.'],0,'“Saat beşte” zaman bildirdiği için zarf tümlecidir.'],
['tr15',9,'“Gel, otur, dinle.” cümlesi yapısına göre hangisidir?',['Ortak ögeli sıralı cümle','Bağlı cümle','Basit cümle','Şartlı birleşik cümle','Ki’li birleşik cümle'],0,'Üç yüklemin gizli öznesi ortaktır.'],
['tr15',10,'Aşağıdaki cümlelerden hangisi ki’li birleşik cümledir?',['Bilirsin ki seni çok severim.','Seni çok severim.','Seni sevdiğimi bilirsin.','Seni severim ama söylemem.','Sevseydim söylerdim.'],0,'“Ki” bağlacı iki cümleyi birleştirmiştir.'],
['tr15',9,'“Okula giderken arkadaşımı gördüm.” cümlesi yapısına göre hangisidir?',['Girişik birleşik cümle','Sıralı cümle','Bağlı cümle','Basit cümle','Şartlı birleşik cümle'],0,'“Okula giderken” zarf-fiil öbeği yan cümledir.'],
['tr16',9,'“Şehre giden yolların bakımı yapılması gerekiyor.” cümlesindeki bozukluk nasıl giderilir?',['“bakımı” yerine “bakımının” yazılarak','“giden” çıkarılarak','“yolların” yerine “yollar” yazılarak','“gerekiyor” yerine “gerekir” yazılarak','“şehre” çıkarılarak'],0,'“Bakımının yapılması” tamlaması kurulmalıdır.'],
['tr16',10,'Aşağıdaki cümlelerin hangisinde anlatım bozukluğu yoktur?',['Dünkü maçta takımımız rakibini yendi ve şampiyon oldu.','Konferansa yaklaşık yüz kişi civarında katıldı.','Bu konuya birlikte beraber karar verelim.','Kesinlikle sanırım haklısın.','Hem çok çalıştı hem de sınavı kaybetti.'],0,'Diğerlerinde gereksiz sözcük, çelişki ve bağlaç hatası vardır.']
);
})();
