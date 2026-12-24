// Türkçe beşinci tur (tr1-tr8). Bu uygulama için özgün olarak yazılmıştır.
(function(){
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];
const B=(k,c,y)=>window.TBILGI.push([k,c,y,[]]);
const p=t=>'<span class="siir">'+t+'</span><br>';
[
['“Ağır” sözcüğü “ağır yük” örneğinde [[gerçek]], “ağır söz” örneğinde mecaz anlamdadır.',['mecaz','terim','yan']],
['“Soğuk” sözcüğü “soğuk karşılama” örneğinde [[mecaz]] anlamdadır.',['gerçek','terim','yan']],
['“Kök” sözcüğü matematikte “karekök” örneğinde [[terim]] anlamdadır.',['mecaz','yan','deyim']],
['“Yüz” sözcüğünün “yüz lira” ve “yüzü güldü” kullanımları [[eş sesli]] sözcüklere örnektir.',['eş anlamlı','zıt anlamlı','yakın anlamlı']],
['“Siyah” ile “kara” [[eş anlamlı]] sözcüklerdir.',['zıt anlamlı','eş sesli','yansıma']],
['“Cesur” ile “korkak” [[zıt anlamlı]] sözcüklerdir.',['eş anlamlı','eş sesli','yakın anlamlı']],
['“Gürül gürül, mırıl mırıl” örnekleri [[yansıma]] sözcüklerden oluşan ikilemelerdir.',['zıt anlamlı ikileme','deyim','terim']],
['“Çoluk çocuk, eş dost” gibi biri anlamlı biri anlamca yakın sözcüklerden oluşan yapılar [[ikileme]]dir.',['deyim','atasözü','terim']],
['Bir sözcüğün olumsuz anlamını hafifletmek için başka bir sözcük kullanmak [[örtmece]] olarak adlandırılır.',['abartma','ironi','tezat']],
['Bir varlığı çok küçük ya da çok büyük göstermeye [[abartma (mübalağa)]] denir.',['örtmece','kişileştirme','ad aktarması']],
['“Gözü açık” deyimi [[uyanık, kolay aldatılamayan]] kişiler için kullanılır.',['uykusuz','gözlüklü','hasta']],
['“İpe un sermek” deyimi [[bir işi yapmamak için bahaneler uydurmak]] anlamındadır.',['ekmek yapmak','çamaşır asmak','yardım etmek']],
['“Kulağına küpe olmak” deyimi [[bir olaydan ders almak]] anlamındadır.',['takı takmak','kulak ağrısı çekmek','dikkatsiz olmak']],
['“Yerden göğe kadar haklı olmak” deyimi [[tamamen haklı olmak]] anlamındadır.',['haksız olmak','yarı haklı olmak','tartışmak']],
['“Bin dereden su getirmek” deyimi [[türlü bahaneler ileri sürmek]] anlamındadır.',['su taşımak','çok çalışmak','yolculuk yapmak']]
].forEach(x=>B('tr1',x[0],x[1]));
[
['“Bence, bana göre, kanımca” ifadeleri yargının [[öznel]] olduğunu gösterir.',['nesnel','bilimsel','kesin']],
['Ölçülebilir, kanıtlanabilir yargılar [[nesnel]] yargılardır.',['öznel','duygusal','tahmine dayalı']],
['“Sanki dünyanın bütün yükü onun omuzlarındaydı.” cümlesinde [[benzetme ve abartma]] vardır.',['tanım','koşul','tezat']],
['“Bu romanı okurken zamanın nasıl geçtiğini anlamadım.” cümlesinde [[dolaylı övgü]] vardır.',['yergi','koşul','pişmanlık']],
['“Ne kadar çalışırsa çalışsın, sonuç değişmiyor.” cümlesinde [[yakınma]] anlamı vardır.',['övgü','tanım','öneri']],
['“Okul yolu uzun olduğu için erken çıkıyor.” cümlesinde [[neden-sonuç]] ilişkisi vardır.',['amaç-sonuç','koşul-sonuç','karşılaştırma']],
['“Hastalanmamak için kalın giyindi.” cümlesinde [[amaç-sonuç]] ilişkisi vardır.',['neden-sonuç','koşul-sonuç','tanım']],
['“Erken yatarsan dinç uyanırsın.” cümlesinde [[koşul-sonuç]] ilişkisi vardır.',['neden-sonuç','amaç-sonuç','benzetme']],
['Cümlede anlatılanın önceden bilinip bilinmediğini sezdiren yapılar [[örtülü anlam]] oluşturur.',['tanım','terim','nesnellik']],
['Bir durumun gerçekleşmeyeceğini düşünerek dile getirilen beklentiye [[umutsuzluk]] denir.',['umut','övgü','kesinlik']]
].forEach(x=>B('tr2',x[0],x[1]));
[
['Açıklayıcı anlatımda genellikle [[geniş zaman]] kipi kullanılır.',['emir kipi','gereklilik kipi','istek kipi']],
['Betimleyici anlatımda [[sıfatlar]] ve duyulara seslenen ayrıntılar yoğun kullanılır.',['bağlaçlar','soru ekleri','sayılar yalnız']],
['Tartışmacı anlatımda genellikle [[karşıt görüşe yer verilir]].',['karşıt görüş yok sayılır','yalnız betimleme yapılır','olay anlatılır']],
['Öyküleyici anlatımda [[olay ve hareket]] ön plandadır.',['yalnız tanım','yalnız sayısal veri','yalnız soru']],
['Düşünceyi geliştirme yollarından [[tanımlama]], bir kavramın ne olduğunu açıklar.',['örnekleme','benzetme','karşılaştırma']],
['İstatistik bilgiler, düşünceyi [[sayısal verilerle]] destekler.',['betimlemeyle','tanık göstermeyle','öykülemeyle']],
['Bir uzmanın veya ünlü bir kişinin sözünün aktarılması [[tanık gösterme]]dir.',['örnekleme','tanımlama','betimleme']],
['Benzetme, düşünceyi [[somutlaştırmak]] amacıyla kullanılır.',['soyutlaştırmak','gizlemek','karmaşıklaştırmak']],
['Karşılaştırmada iki kavramın [[benzer ve farklı yönleri]] ortaya konur.',['yalnız tanımı','yalnız sayısı','yalnız rengi']],
['Bir metinde birden fazla anlatım biçimi kullanılabilir; soruda [[ağır basan]] anlatım biçimi aranır.',['ilk geçen','son geçen','en kısa']]
].forEach(x=>B('tr3',x[0],x[1]));
[
['Ana düşünce genellikle yazarın [[vurguladığı, üzerinde durduğu]] yargıdır.',['ilk cümlede geçen sözcük','en uzun cümle','başlık harfi']],
['Paragraftaki örnekler, ana düşünceyi [[somutlaştırmak]] için kullanılır.',['çürütmek','gizlemek','değiştirmek']],
['“Yazara göre” ifadesi soruda yazarın [[kendi görüşünün]] arandığını gösterir.',['başkalarının görüşünün','sözlük anlamının','genel kültürün']],
['Paragrafta “bazı insanlar, kimileri” ile başlayan görüş çoğunlukla [[yazarın karşı çıktığı]] görüştür.',['yazarın savunduğu','ana düşünce olan','başlık olan']],
['Ana düşünceyi bulurken metnin [[tamamını kapsayan]] seçenek tercih edilir.',['yalnız bir ayrıntıyı içeren','metinde geçmeyen','en kısa']],
['Paragrafın başlığı genellikle [[konuyu]] yansıtır.',['ana düşünceyi değil yazarı','tarihi','yeri']],
['Yardımcı düşünceler ana düşünceyi [[desteklemek]] için kullanılır.',['çürütmek','gizlemek','değiştirmek']],
['“Bu parçada aşağıdakilerden hangisine değinilmemiştir?” sorusunda metinde [[bulunmayan]] bilgi aranır.',['bulunan','başlık olan','tanımlanan']],
['Yazarın amacı sorularında [[metnin neden yazıldığı]] sorulur.',['metnin uzunluğu','yazarın yaşı','metnin yayın yılı']],
['Paragrafın konusu tek sözcük veya kısa bir [[sözcük öbeği]] ile ifade edilebilir.',['uzun paragraf','şiir','soru cümlesi']]
].forEach(x=>B('tr4',x[0],x[1]));
[
['Giriş cümlesi “bu, şu, o” gibi göndergeler ile [[başlamaz]].',['başlar','zorunlu olarak başlar','yalnız onlarla başlar']],
['“Ayrıca, üstelik, bunun yanında” ifadeleri cümleler arasında [[ekleme]] ilişkisi kurar.',['karşıtlık','neden','sonuç']],
['“Çünkü, zira” ile başlayan cümle önceki cümlenin [[nedenini]] açıklar.',['sonucunu','karşıtını','örneğini']],
['“Bu yüzden, bu nedenle” ile başlayan cümle önceki cümlenin [[sonucunu]] bildirir.',['nedenini','karşıtını','tanımını']],
['“Önce, sonra, en sonunda” gibi ifadeler [[zaman sırası]] bildirir.',['karşıtlık','neden','benzerlik']],
['Paragraf bütünlüğü için cümleler arasında [[anlam ve dil bağı]] bulunmalıdır.',['yalnız ses benzerliği','yalnız uyak','yalnız aynı uzunluk']],
['Konu bütünlüğü, paragraftaki tüm cümlelerin [[aynı konuya hizmet etmesidir]].',['farklı konulara dağılmasıdır','aynı sözcükle başlamasıdır','aynı uzunlukta olmasıdır']],
['Sıralama sorularında genellikle önce [[giriş]] cümlesi, sonra onu takip eden cümle bulunur.',['sonuç','en uzun','soru']],
['Bağlayıcı ifade taşımayan, genel bir yargı bildiren cümle [[giriş cümlesi]] olmaya uygundur.',['sonuç cümlesi','ara cümle','örnek cümlesi']],
['“Yani, demek ki” ifadeleri önceki düşünceyi [[açıklar veya özetler]].',['reddeder','sorgular','değiştirir']]
].forEach(x=>B('tr5',x[0],x[1]));
[
['Türkçe sözcüklerde “o, ö” ünlüleri genellikle yalnızca [[ilk hecede]] bulunur.',['son hecede','her hecede','hiçbir hecede']],
['“-yor” ekindeki “o” bu kuralın [[istisnasıdır]].',['kuralıdır','türemesidir','benzeşmesidir']],
['Türkçe sözcüklerde “ğ” sesi sözcük başında [[bulunmaz]].',['bulunur','zorunlu olarak bulunur','yalnız fiillerde bulunur']],
['Ses düşmesi olayına “küçük + cük → küçücük” örneğinde [[ünsüz düşmesi]] örnek verilebilir.',['ünlü düşmesi','türeme','benzeşme']],
['“Alçak + cık → alçacık” örneğinde [[ünsüz düşmesi]] vardır.',['ünlü türemesi','yumuşama','benzeşme']],
['Bazı sözcüklerde ses türemesi görülür; “sıcak → sımsıcak” örneğinde pekiştirme için [[m ünsüzü]] türemiştir.',['p ünsüzü','r ünsüzü','s ünsüzü']],
['“Kar + ı → karı” örneğinde ses olayı [[yoktur]].',['yumuşama vardır','türeme vardır','düşme vardır']],
['Ünsüz benzeşmesi, “f, s, t, k, ç, ş, h, p” sert ünsüzlerinden sonra gelen [[c, d, g]] seslerinde görülür.',['a, e, ı','m, n, r','l, y, v']],
['Kaynaştırma ünsüzü “n”, genellikle [[üçüncü kişi iyelik ekinden sonra]] gelir; “evini” gibi.',['çoğul ekinden sonra','kök ünlüsünden önce','yalnız fiillerde']],
['“İki, yedi” gibi sayı adlarına gelen üleştirme ekinde “ş” kaynaştırma ünsüzü görülür; “ikişer” gibi.',['y','s','n']].map((v,i)=>i===0?'“İki, yedi” gibi sayılara gelen üleştirme ekinde [[“ş” kaynaştırma ünsüzü]] görülür; “ikişer” gibi.':v)
].forEach(x=>B('tr6',x[0],x[1]));
[
['Yer adlarında “Köy, Dağ, Deniz” gibi tür bildiren sözcükler [[büyük harfle]] başlar; “Ağrı Dağı” gibi.',['küçük harfle','kesmeyle','tırnakla']],
['Millet, boy ve oymak adları [[büyük harfle]] başlar; “Türk, Oğuz” gibi.',['küçük harfle','kesmeyle','çizgiyle']],
['Dinî ve kutsal kavramları bildiren özel adlar [[büyük harfle]] başlar.',['küçük harfle','kesmeyle','çizgiyle']],
['Kitap, dergi ve gazete adları [[her sözcüğü büyük harfle]] yazılır.',['tamamen küçük','yalnız ilk sözcüğü büyük','tamamen büyük'],],
['“Yazdırmak, yaptırmak” gibi ettirgen fiiller [[bitişik]] yazılır.',['ayrı','kesmeyle','çizgiyle']],
['Ünvan kısaltması “Dr., Prof.” gibi sözcüklerin sonunda [[nokta]] bulunur.',['virgül','kesme','çizgi']],
['Ölçü birimlerinin kısaltmalarında (kg, cm, m) [[nokta konmaz]].',['nokta konur','kesme konur','çizgi konur']],
['Para birimi kısaltması “TL”ye gelen ekler okunuşa göre [[“TL’den, TL’ye”]] biçiminde yazılır.',['“TLden”','“TL-den”','“TLye”']],
['“Ve, veya, yahut” bağlaçlarından önce ve sonra [[virgül konmaz]].',['virgül konur zorunlu','iki nokta konur','nokta konur']],
['“Mı, mi” soru eki kendinden önceki sözcüğün [[ünlüsüne uyar]]; “geldin mi, okul mu” gibi.',['ünlüsüne uymaz','hep “mi” olur','hep “mu” olur']]
].forEach(x=>B('tr7',x[0],x[1]));
[
['Kısa çizgi, ekleri ve kökleri göstermek için [[dil bilgisi çalışmalarında]] kullanılır; “gel-” gibi.',['şiirde','tarihte','alıntıda'],],
['Kesme işareti, kısaltmalara getirilen [[ekleri ayırmak]] için kullanılır; “AB’ye” gibi.',['kökleri birleştirmek','cümle bitirmek','soru sormak']],
['Sayılara getirilen ekler [[kesmeyle ayrılır]]; “2026’da” gibi.',['kesmesiz yazılır','çizgiyle ayrılır','tırnakla ayrılır']],
['Üç nokta, kaba ve uygunsuz sözcüklerin [[yerine]] kullanılabilir.',['başına','sonuna her zaman','hiçbir yerinde']],
['Ayraç içinde kullanılan soru işareti [[bilgi eksikliğini]] gösterir.',['sevinci','alayı','vurguyu']],
['Ayraç içinde kullanılan ünlem işareti [[alay veya küçümseme]] bildirir.',['bilgi eksikliği','soru','sıralama']],
['Tırnak içindeki alıntının sonunda yer alan noktalama işareti [[tırnağın içinde]] kalır.',['tırnağın dışında','hiç kullanılmaz','iki kez kullanılır']],
['Bir sözcüğün özel anlamda kullanıldığını göstermek için [[tek tırnak]] kullanılabilir.',['ayraç','kesme','çizgi']],
['Yazar adı ile eser adı arasında [[virgül]] kullanılabilir; kaynak gösterirken yaygındır.',['ünlem','soru işareti','üç nokta']],
['Matematiksel işlemlerde bölme işareti olarak [[iki nokta]] kullanılabilir; “10 : 2 = 5” gibi.',['virgül','kesme','tırnak']]
].forEach(x=>B('tr8',x[0],x[1]));
const PA=p('Yaşlı ağaç, köyün meydanında yüz yıldır duruyordu. Gövdesi kalın, kabuğu çatlak çatlaktı. Yazın gölgesinde köylüler dinlenir, çocuklar dallarına salıncak kurardı. Bir gün belediye yolu genişletmek için ağacı kesmeye karar verdi. Köylüler toplanıp itiraz etti; yol ağacın etrafından dolaştırıldı.');
const PB=p('Okuma alışkanlığı kazandırmak için çocuklara kitap seçerken onların ilgisini dikkate almak gerekir. Zorla okutulan bir kitap, çocuğun okumaya karşı soğumasına yol açabilir. Oysa kendi seçtiği bir kitabı okuyan çocuk, okumayı bir ödev değil bir keyif olarak görür. Bu nedenle ebeveynler, çocuklarını kütüphaneye götürüp kitaplarını kendilerinin seçmesine izin vermelidir.');
window.TSORU.push(
['tr1',9,'“İpe un sermek” deyimi aşağıdaki cümlelerin hangisinde doğru kullanılmıştır?',['Ödevini yapmamak için hep ipe un serer, türlü bahaneler bulurdu.','Annem çamaşırları ipe serdi.','Fırıncı unu çuvala koydu.','Hemen yardıma koştu.','Görevini zamanında bitirdi.'],0,'Deyim bir işi yapmamak için bahane uydurmak anlamındadır.'],
['tr1',10,'Aşağıdaki cümlelerin hangisinde altı çizili sözcük terim anlamıyla kullanılmamıştır?',['Bu konuda bizim de <u>kök</u> salmış alışkanlıklarımız var.','Sayının karekökünü hesapla.','Fiil <u>kökü</u>ne yapım eki getirildi.','Bu işlemde <u>kök</u> alma kuralı uygulandı.','Denklemin <u>kökleri</u> bulundu.'],0,'“Kök salmak” yerleşmek anlamında mecazdır; diğerleri matematik, dil bilgisi ve biyoloji terimidir.'],
['tr2',9,'“Bu romanı okurken zamanın nasıl geçtiğini anlamadım.” cümlesinde aşağıdakilerden hangisi vardır?',['Dolaylı övgü','Yakınma','Pişmanlık','Koşul','Tanım'],0,'Romanın çok sürükleyici olduğu dolaylı olarak övülmüştür.'],
['tr2',10,'Aşağıdaki cümlelerden hangisi nesnel bir yargı bildirir?',['Su, deniz seviyesinde 100 °C’de kaynar.','Çay en güzel içecektir.','Bu şarkı çok hüzünlü.','Kışın sıcak çorba içmek harikadır.','Bu yemek biraz tuzsuz olmuş.'],0,'Bilimsel olarak kanıtlanabilir bir yargıdır.'],
['tr3',8,PA+'Bu parçada aşağıdaki anlatım biçimlerinden hangileri birlikte kullanılmıştır?',['Öyküleme ve betimleme','Tartışma ve açıklama','Yalnız tartışma','Yalnız açıklama','Tanımlama ve tartışma'],0,'Ağacın görünüşü betimlenmiş, köylülerin itirazı öykülenmiştir.'],
['tr3',9,PB+'Bu parçada kullanılan düşünceyi geliştirme yolu hangisidir?',['Karşılaştırma','Tanık gösterme','Sayısal verilerden yararlanma','Benzetme','Tanımlama'],0,'Zorla okutulan kitap ile çocuğun kendi seçtiği kitap karşılaştırılmıştır.'],
['tr4',9,PB+'Bu parçanın ana düşüncesi aşağıdakilerden hangisidir?',['Çocuğa okuma sevgisi kazandırmak için kitap seçiminde onun ilgisi gözetilmelidir.','Çocuklar hiç kitap okumamalıdır.','Kütüphaneler çocuklar için tehlikelidir.','Ebeveynler kitapları kendileri seçmelidir.','Okumak bir ödevdir.'],0,'Parça, çocuğun ilgisinin dikkate alınmasını savunur.'],
['tr4',10,PA+'Bu parçadan aşağıdakilerin hangisi çıkarılamaz?',['Köylülerin itirazı sonuçsuz kalmıştır.','Ağaç köylüler için önemlidir.','Ağaç çok yaşlıdır.','Çocuklar ağaçta oyun oynamıştır.','Belediye ağacı kesmekten vazgeçmiştir.'],0,'Yol ağacın etrafından dolaştırıldığına göre itiraz sonuç vermiştir.'],
['tr5',9,'Aşağıdaki cümlelerin hangisi bir paragrafın ilk cümlesi olamaz?',['Bu nedenle çevre bilinci küçük yaşta kazandırılmalıdır.','Çevre kirliliği çağımızın en önemli sorunlarından biridir.','Her yıl milyonlarca ton plastik denizlere karışıyor.','Doğa, insanlığın ortak mirasıdır.','Geri dönüşüm hayatımızın bir parçası olmalıdır.'],0,'“Bu nedenle” önceki bir cümleye bağlanmayı gerektirir.'],
['tr6',9,'“Küçücük” sözcüğünde hangi ses olayı vardır?',['Ünsüz düşmesi','Ünlü düşmesi','Ünsüz yumuşaması','Ünlü daralması','Kaynaştırma'],0,'Küçük + -cük: “k” ünsüzü düşmüştür.'],
['tr7',9,'Aşağıdaki cümlelerin hangisinde yazım yanlışı vardır?',['Bu ürün 50 TLye satılıyor.','Paketi 3 kg geldi.','Prof. Dr. Ayşe Hanım konuştu.','Kitabı 2026’da yazdı.','Ağrı Dağı’na tırmandık.'],0,'Kısaltmaya gelen ek kesmeyle ayrılmalıdır: TL’ye.'],
['tr8',9,'“Bu kitabı (!) beş dakikada bitirdiğini söylüyor.” cümlesinde ayraç içindeki ünlem işareti hangi amaçla kullanılmıştır?',['Alay ve inanmama','Sevinç','Bilgi eksikliği','Soru sorma','Sıralama'],0,'Ayraç içindeki ünlem alay veya küçümseme bildirir.']
);
})();
