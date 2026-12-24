// Türkçe yedinci tur (tr9-tr16). Bu uygulama için özgün olarak yazılmıştır.
(function(){
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];
const B=(k,c,y)=>window.TBILGI.push([k,c,y,[]]);
[
['“Dinlenmek” sözcüğü “dinle-n-mek” biçiminde [[fiilden fiil]] yapım eki almıştır.',['isimden fiil','fiilden isim','isimden isim']],
['“Taşlık” sözcüğündeki “-lık” eki [[yer]] anlamı katmıştır.',['araç','meslek','küçültme']],
['“Simitçi” sözcüğündeki “-çi” eki [[meslek]] anlamı katmıştır.',['yer','küçültme','araç']],
['“Kuzucuk” sözcüğündeki “-cuk” eki [[küçültme / sevgi]] anlamı katmıştır.',['meslek','yer','olumsuzluk']],
['“Tuzsuz” sözcüğündeki “-suz” eki [[yokluk]] anlamı katmıştır.',['varlık','meslek','yer']],
['“Yazgı, bilgi, sevgi” sözcüklerindeki “-gı, -gi” eki [[fiilden isim]] yapım ekidir.',['isimden isim','isimden fiil','çekim']],
['Çekim ekleri sözcüğe getirildiğinde sözcüğün [[türü değişmez]].',['türü değişir','anlamı tamamen değişir','kökü değişir']],
['Ek-fiil isim soylu sözcüklere geldiğinde onları [[yüklem yapar]] ve yapım eki sayılmaz.',['isim yapar','sıfat yapar','zarf yapar']]
].forEach(x=>B('tr9',x[0],x[1]));
[
['“Kitapçı” sözcüğü [[cins isim]]dir.',['özel isim','topluluk ismi','soyut isim']],
['“Millet, halk, kurul” sözcükleri [[topluluk ismi]]dir.',['özel isim','soyut isim','sıfat']],
['“Dürüstlük, cesaret, hoşgörü” sözcükleri [[soyut isim]]dir.',['somut isim','topluluk ismi','özel isim']],
['Sıfatlar ismi niteleyerek veya belirterek [[sıfat tamlaması]] oluşturur.',['isim tamlaması','edat öbeği','bağlaç']],
['“İlk, son” sözcükleri sıra bildirdiğinde [[sıra sayı sıfatı]] gibi kullanılır; “ilk ders” gibi.',['belgisiz sıfat','soru sıfatı','işaret sıfatı']],
['“Öteki, beriki” sözcükleri bir ismin önünde kullanıldığında [[işaret sıfatı]]dır.',['sayı sıfatı','niteleme sıfatı','soru sıfatı']],
['“Her, bütün, tüm” sözcükleri ismin önünde [[belgisiz sıfat]] olarak kullanılır.',['sayı sıfatı','işaret sıfatı','niteleme sıfatı']],
['“Kaçıncı” sözcüğü [[soru sıfatı]]dır; “Kaçıncı sıradasın?” gibi.',['sayı sıfatı','işaret sıfatı','zarf']],
['Zincirleme isim tamlamasında tamlayan da bir isim tamlaması olabilir; “okulun bahçe kapısı” gibi.',['yalnız sıfat','zarf','fiil']].map((v,i)=>i===0?'Zincirleme isim tamlamasında tamlanan da bir [[isim tamlaması]] olabilir; “okulun bahçe kapısı” gibi.':v),
['Takısız isim tamlaması aynı zamanda [[niteleme ilişkisi]] taşır; “altın yüzük” gibi.',['sahiplik ilişkisi','yer ilişkisi','zaman ilişkisi']]
].forEach(x=>B('tr10',x[0],x[1]));
[
['“Bu, şu, o” işaret zamirleri çoğul eki alınca [[bunlar, şunlar, onlar]] olur.',['buler, şuler, oler','bular, şular, olar','bunlır, şunlır, onlır']],
['Belgisiz zamirler kişi veya nesneyi [[belirsiz olarak]] karşılar.',['kesin olarak','sayı ile','işaret ederek']],
['“Kimse” sözcüğü olumsuz cümlelerde [[belgisiz zamir]] olarak kullanılır.',['kişi zamiri','soru zamiri','işaret zamiri']],
['“Gece, gündüz, sabah” sözcükleri ek almadan fiili zaman bakımından belirtince [[zaman zarfı]] olur.',['isim','sıfat','edat']],
['“Gece” sözcüğü “Gece çok soğuktu.” cümlesinde [[isim]] olarak kullanılmıştır.',['zaman zarfı','sıfat','edat']],
['Edatlar çekim eki [[almaz]].',['alır','yalnız çoğul eki alır','yalnız iyelik eki alır']]
].forEach(x=>B('tr11',x[0],x[1]));
[
['Fiiller anlamlarına göre [[iş, oluş ve durum]] fiilleri olarak ayrılır.',['geçmiş, şimdi, gelecek','olumlu, olumsuz','kök, gövde']],
['Nesne alabilen ve bir işi anlatan fiillere [[iş fiili]] denir; “yazmak, kesmek” gibi.',['oluş fiili','durum fiili','ek-fiil']],
['Kendiliğinden gerçekleşen değişimleri anlatan fiillere [[oluş fiili]] denir; “büyümek, sararmak” gibi.',['iş fiili','durum fiili','yardımcı fiil']],
['Öznenin durumunu anlatan, nesne almayan fiillere [[durum fiili]] denir; “uyumak, oturmak” gibi.',['iş fiili','oluş fiili','ettirgen fiil']],
['Bir fiilin hem çatı eki hem kip eki alması mümkündür; çatı ekleri [[kip eklerinden önce]] gelir.',['kip eklerinden sonra','kişi eklerinden sonra','hiç gelmez']],
['“Yazdırılmak” fiilinde hem [[ettirgen hem edilgen]] çatı eki vardır.',['yalnız işteş','yalnız dönüşlü','hiç çatı eki']],
['“Uyumak” fiili geçişsiz olduğu için [[nesne almaz]].',['nesne alır','sözde özne alır','dönüşlüdür']],
['Kişi ekleri; zamir kökenli kişi ekleri, iyelik kökenli kişi ekleri ve [[emir kipinin kişi ekleri]] olarak üçe ayrılır.',['çatı ekleri','hâl ekleri','yapım ekleri']]
].forEach(x=>B('tr12',x[0],x[1]));
[
['Fiilimsiler kip ve kişi eki almadığı için [[çekimli fiil]] sayılmaz.',['isim','bağlaç','ünlem']],
['Sıfat-fiil ekleri: [[-an, -ası, -maz, -ar, -dık, -acak, -mış]].',['-ma, -mak, -ış','-ıp, -arak, -ınca','-lık, -cı, -lı']],
['İsim-fiil ekleri: [[-ma, -mak, -ış]].',['-an, -acak, -dık','-ıp, -ken, -alı','-ca, -cı, -lık']],
['Zarf-fiil ekleri: [[-ıp, -arak, -madan, -ınca, -dıkça, -ken, -alı, -dığında]] gibi.',['-ma, -mak, -ış','-an, -ası, -mış','-lık, -sız']],
['“Söylediği sözler” öbeğinde “söylediği” [[sıfat-fiil]]dir.',['isim-fiil','zarf-fiil','çekimli fiil']],
['“Gelince haber ver.” cümlesinde “gelince” cümleye [[zaman]] anlamı katar.',['amaç','benzetme','olumsuzluk']],
['“Ağlamaklı” sözcüğünde [[isim-fiil eki üzerine yapım eki]] gelmiştir.',['sıfat-fiil eki','zarf-fiil eki','kip eki']],
['“Uçan kuş” örneğinde sıfat-fiil [[kuşun niteliğini]] belirtir.',['zamanını','sayısını','yerini']],
['“Konuşmak bir sanattır.” cümlesinde isim-fiil [[özne]] görevindedir.',['nesne','yüklem','zarf tümleci']],
['“Ders çalışmadan uyuma.” cümlesinde “çalışmadan” zarf-fiili [[olumsuz durum]] bildirir.',['amaç','sıklık','benzerlik']],
['Fiilimsiler olumsuzluk eki alabilir; ancak [[şahıs (kişi) ekiyle çekimlenmez]].',['şahıs ekiyle çekimlenir','kip eki alır','çatı eki alamaz']],
['“Bilirkişi, uyurgezer” gibi birleşik sözcüklerde [[sıfat-fiil kökenli]] öğeler bulunur.',['zarf-fiil kökenli','bağlaç kökenli','ünlem kökenli']],
['Fiilimsi öbekleri cümlede özne, nesne, tümleç gibi [[ögelerin içinde]] yer alır.',['öge dışında','yalnız yüklemde','bağlaç yerine']],
['“Okuyup yazmak” örneğinde “okuyup” [[zarf-fiil]]dir.',['isim-fiil','sıfat-fiil','çekimli fiil']],
['“Görülmemiş bir olay” öbeğinde “görülmemiş” [[sıfat-fiil]]dir.',['isim-fiil','zarf-fiil','çekimli fiil']]
].forEach(x=>B('tr13',x[0],x[1]));
[
['Yükleme “ne?” sorusu sorulduğunda cevap işi yapan değil, işten etkilenen ise [[belirtisiz nesnedir]].',['öznedir','dolaylı tümleçtir','yüklemdir']],
['“Kuşlar uçar.” cümlesinde “kuşlar” [[öznedir]].',['nesnedir','dolaylı tümleçtir','zarf tümlecidir']],
['“Çay içtim.” cümlesinde “çay” [[belirtisiz nesnedir]].',['öznedir','belirtili nesnedir','zarf tümlecidir']],
['“Çayı içtim.” cümlesinde “çayı” [[belirtili nesnedir]].',['belirtisiz nesnedir','öznedir','dolaylı tümleçtir']],
['“Okuldan geldim.” cümlesinde “okuldan” [[dolaylı tümleçtir]].',['nesnedir','zarf tümlecidir','öznedir']],
['“Hızla koştu.” cümlesinde “hızla” [[zarf tümlecidir]].',['dolaylı tümleçtir','nesnedir','öznedir']],
['“Arkadaşıyla sinemaya gitti.” cümlesinde “arkadaşıyla” [[zarf tümlecidir]] (birliktelik bildirir).',['dolaylı tümleçtir','nesnedir','öznedir']],
['Yüklem isim soylu olduğunda cümle [[isim cümlesi]], fiil olduğunda fiil cümlesidir.',['fiil cümlesi','sıralı cümle','eksiltili cümle']],
['“Ben” zamiri cümlede yazılmasa da kişi ekinden anlaşılıyorsa [[gizli özne]] vardır.',['sözde özne','nesne','zarf tümleci']],
['“Sınıfta kimse yoktu.” cümlesinde “sınıfta” [[dolaylı tümleçtir]].',['zarf tümlecidir','nesnedir','öznedir']],
['“Ödevlerini akşama kadar bitirdi.” cümlesinde “akşama kadar” [[zarf tümlecidir]].',['dolaylı tümleçtir','nesnedir','öznedir']],
['“Kapı açıldı.” cümlesinde “kapı” [[sözde öznedir]].',['gerçek öznedir','nesnedir','dolaylı tümleçtir']],
['“Ona inanıyorum.” cümlesinde “ona” [[dolaylı tümleçtir]].',['nesnedir','öznedir','zarf tümlecidir']]
].forEach(x=>B('tr14',x[0],x[1]));
[
['“Bu iş zor değil.” cümlesi [[olumsuz isim cümlesidir]].',['olumlu fiil cümlesidir','soru cümlesidir','ünlem cümlesidir']],
['“Gelmedi.” cümlesi [[olumsuz fiil cümlesidir]].',['olumlu isim cümlesidir','soru cümlesidir','ünlem cümlesidir']],
['“Evde kimse yok.” cümlesi [[olumsuz isim cümlesidir]].',['olumlu fiil cümlesidir','soru cümlesidir','devrik cümledir']],
['“Gelmez olur mu?” cümlesi [[biçimce olumsuz soru, anlamca olumlu]] bir cümledir.',['tamamen olumsuz','tamamen olumlu düz','ünlem cümlesi']],
['“Ne çok kitabın var!” cümlesi [[ünlem]] cümlesidir.',['soru','olumsuz','şart']],
['“Kim bilir?” cümlesi [[cevap beklenmeyen (sözde) soru]] cümlesi olabilir.',['gerçek soru','emir','şart']],
['Birleşik cümlelerde temel cümle [[yüklemi taşıyan ana yargıdır]].',['yan cümledir','bağlaçtır','fiilimsi öbeğidir']],
['Yan cümle, temel cümlenin bir ögesi olarak [[onu tamamlar]].',['bağımsızdır','ondan ayrıdır','ünlemdir']],
['“Hava güzel olursa pikniğe gideriz.” cümlesinde temel cümle [[“pikniğe gideriz”]] bölümüdür.',['“hava güzel olursa”','“hava”','“olursa”']],
['Sıralı cümlelerde her cümle [[kendi yüklemine]] sahiptir.',['tek bir yükleme','hiç yükleme','fiilimsiye'],],
['“Ne aradı ne sordu.” cümlesi [[bağlı ve anlamca olumsuz]] bir cümledir.',['basit ve olumlu','iç içe','şartlı']],
['Kurallı cümlede yüklem [[sondadır]].',['baştadır','ortadadır','yoktur']],
['Devrik cümlede yüklem [[sonda değildir]].',['sondadır','yoktur','iki kez geçer']],
['Eksiltili cümle soruları genellikle [[üç nokta]] ile biten cümleleri sorar.',['iki nokta','virgül','kesme']]
].forEach(x=>B('tr15',x[0],x[1]));
[
['Gereksiz sözcük sorularında cümleden çıkarıldığında [[anlam kaybı olmayan]] sözcük aranır.',['anlamı bozan','yüklem olan','özne olan']],
['“Ufak küçük bir hediye aldı.” cümlesinde [[“ufak” ile “küçük” aynı anlamdadır]].',['çatı uyumsuzdur','yüklem eksiktir','tamlama bozuktur']],
['“Sonuçta en son o kazandı.” cümlesinde [[“sonuçta” ve “en son” fazlalık oluşturur]].',['çatı uyumsuzdur','nesne eksiktir','tamlama bozuktur']],
['“Fiyatlar ucuz” yerine “fiyatlar düşük” denmelidir; bu [[sözcüğün yanlış anlamda kullanılmasıdır]].',['gereksiz sözcüktür','çatı uyumsuzluğudur','tamlama yanlışıdır']],
['“Yaşlı bir adam ve kadın” ifadesinde “yaşlı” sözcüğünün kime ait olduğu belirsizdir; bu [[anlam belirsizliği]] yaratır.',['gereksiz sözcük','çatı uyumsuzluğu','yazım hatası']],
['“Okul müdürü öğretmenleri ve öğrencilerin başarısını övdü.” cümlesinde [[tamlama/ek uyumsuzluğu]] vardır.',['gereksiz sözcük','mantık hatası','yazım hatası']],
['“Herkes kendi görüşünü söylediler.” cümlesinde [[özne-yüklem uyumsuzluğu]] vardır; “söyledi” olmalıdır.',['gereksiz sözcük','çatı uyumsuzluğu','tamlama yanlışı']],
['Topluluk isimleri özne olduğunda yüklem genellikle [[tekil]] olur; “Halk meydanda toplandı.” gibi.',['çoğul','olumsuz','soru'],],
['“Ödevini zamanında teslim etmeyi ve sınava çalışmayı unutma.” cümlesinde anlatım bozukluğu [[yoktur]].',['vardır','çatı uyumsuzluğudur','gereksiz sözcüktür']],
['“Bu konudaki görüşlerinizi bekliyor ve teşekkür ederiz.” cümlesinde [[kişi uyumsuzluğu]] vardır; “bekliyor, teşekkür ediyoruz” biçiminde düzeltilmelidir.',['tamlama yanlışı','gereksiz sözcük','mantık hatası']],
['“Elinden gelen tüm yardımı esirgemedi.” cümlesinde anlatım bozukluğu [[yoktur]].',['vardır','gereksiz sözcüktür','çatı uyumsuzluğudur']],
['“Bilgisayarın ekranı ve klavyesini temizledi.” cümlesinde “ekranı” sözcüğü [[“ekranını” olmalıdır]].',['“ekran” olmalıdır','çıkarılmalıdır','doğrudur'],],
['“Bu romanı okumadan önce özetini okumuştum.” cümlesinde anlatım bozukluğu [[yoktur]].',['vardır','gereksiz sözcüktür','mantık hatasıdır']],
['“Ben de katılıyorum, ancak yine de farklı düşünüyorum.” cümlesinde [[anlamca çelişki]] vardır.',['tamlama yanlışı','yazım hatası','çatı uyumsuzluğu']],
['“Kar yağışı nedeniyle okullar tatil edildi.” cümlesinde anlatım bozukluğu [[yoktur]].',['vardır','gereksiz sözcüktür','çatı uyumsuzluğudur']],
].forEach(x=>B('tr16',x[0],x[1]));
window.TSORU.push(
['tr9',9,'“Simitçi, kuzucuk, taşlık” sözcüklerindeki yapım ekleri sırasıyla hangi anlamları katmıştır?',['Meslek – küçültme – yer','Yer – meslek – küçültme','Küçültme – yer – meslek','Meslek – yer – küçültme','Yokluk – meslek – yer'],0,'-çi meslek, -cuk küçültme, -lık yer bildirir.'],
['tr9',10,'Aşağıdaki sözcüklerin hangisi isimden fiil yapım eki almıştır?',['Sararmak','Dinlenmek','Okunmak','Görüşmek','Yazdırmak'],0,'Sarı (isim) + -ar (isimden fiil) + -mak.'],
['tr10',9,'“Her öğrenci kendi sırasına oturdu.” cümlesindeki “her” sözcüğü hangi türdendir?',['Belgisiz sıfat','Sayı sıfatı','İşaret sıfatı','Zamir','Zarf'],0,'“Her” ismin önünde belirsiz olarak belirtme yapar.'],
['tr10',10,'Aşağıdakilerden hangisi soyut bir isimdir?',['Hoşgörü','Masa','Ağaç','Taş','Rüzgâr'],0,'Duyularla algılanamayan bir kavramdır.'],
['tr11',9,'“Gece çok soğuktu.” ve “Gece yola çıktık.” cümlelerindeki “gece” sözcükleri sırasıyla hangi türdendir?',['İsim – zarf','Zarf – isim','Sıfat – zarf','İsim – sıfat','Zarf – edat'],0,'İlkinde özne (isim), ikincisinde fiili zaman bakımından niteleyen zarftır.'],
['tr12',9,'Aşağıdaki fiillerden hangisi oluş fiilidir?',['Sararmak','Yazmak','Uyumak','Kesmek','Oturmak'],0,'Kendiliğinden gerçekleşen bir değişimi anlatır.'],
['tr12',10,'“Yazdırılmak” fiilinde hangi çatı ekleri vardır?',['Ettirgen ve edilgen','İşteş ve dönüşlü','Yalnız edilgen','Yalnız ettirgen','Dönüşlü ve edilgen'],0,'Yaz-dır (ettirgen) -ıl (edilgen) -mak.'],
['tr13',9,'Aşağıdaki cümlelerin hangisinde sıfat-fiil yoktur?',['Okuyup yazmayı öğrendi.','Görülmemiş bir olaydı.','Söylediği sözler doğruydu.','Uçan kuşlara baktı.','Gelecek hafta sınav var.'],0,'“Okuyup” zarf-fiil, “yazmayı” isim-fiildir.'],
['tr13',10,'“Konuşmak bir sanattır.” cümlesindeki fiilimsinin türü ve görevi hangisidir?',['İsim-fiil, özne','Sıfat-fiil, nesne','Zarf-fiil, zarf tümleci','İsim-fiil, nesne','Sıfat-fiil, özne'],0,'“Konuşmak” -mak ekli isim-fiil ve cümlenin öznesidir.'],
['tr13',9,'“Ders çalışmadan uyuma.” cümlesindeki zarf-fiil hangi anlamı katmıştır?',['Olumsuz durum','Amaç','Zaman sıklığı','Benzetme','Koşul'],0,'“-madan” eylemin yapılmadığı durumu bildirir.'],
['tr13',8,'“Gelince haber ver.” cümlesindeki fiilimsi hangi ögenin içindedir?',['Zarf tümleci','Özne','Nesne','Dolaylı tümleç','Yüklem'],0,'“Ne zaman haber ver?” sorusunun cevabıdır.'],
['tr14',9,'“Arkadaşıyla sinemaya gitti.” cümlesinde “arkadaşıyla” hangi ögedir?',['Zarf tümleci','Dolaylı tümleç','Nesne','Özne','Yüklem'],0,'“Kiminle gitti?” sorusuna cevap verir; birliktelik bildirir.'],
['tr14',10,'Aşağıdaki cümlelerin hangisinde sözde özne vardır?',['Kapı açıldı.','Kapıyı açtım.','Kapı açık.','Kapıya baktım.','Kapıdan girdim.'],0,'Edilgen yüklemde işi yapan belli değildir.'],
['tr14',8,'“Ona inanıyorum.” cümlesinde “ona” hangi ögedir?',['Dolaylı tümleç','Nesne','Özne','Zarf tümleci','Yüklem'],0,'Yönelme hâl ekli, “kime?” sorusunun cevabıdır.'],
['tr15',9,'“Hava güzel olursa pikniğe gideriz.” cümlesinin temel cümlesi hangisidir?',['Pikniğe gideriz','Hava güzel olursa','Hava','Olursa','Güzel'],0,'Yan cümle şart bildirir; ana yargı “pikniğe gideriz”dir.'],
['tr15',10,'“Gelmez olur mu?” cümlesi için hangisi doğrudur?',['Biçimce olumsuz soru, anlamca olumlu yargı bildirir.','Gerçek soru cümlesidir.','Olumsuz yargı bildirir.','İsim cümlesidir.','Emir cümlesidir.'],0,'Kesinlikle geleceği vurgulanır.'],
['tr15',8,'“Evde kimse yok.” cümlesi için hangisi doğrudur?',['Olumsuz isim cümlesidir.','Olumlu fiil cümlesidir.','Soru cümlesidir.','Devrik cümledir.','Sıralı cümledir.'],0,'Yüklem “yok” isim soylu ve olumsuz anlamlıdır.'],
['tr16',9,'“Herkes kendi görüşünü söylediler.” cümlesindeki bozukluk nedir?',['Özne-yüklem uyumsuzluğu','Gereksiz sözcük','Çatı uyumsuzluğu','Tamlama yanlışlığı','Mantık hatası'],0,'“Herkes” tekil yüklem ister: söyledi.']
);
})();
