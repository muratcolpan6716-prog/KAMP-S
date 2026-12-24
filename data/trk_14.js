// Türkçe yedinci tur (tr1-tr8). Bu uygulama için özgün olarak yazılmıştır.
(function(){
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];
const B=(k,c,y)=>window.TBILGI.push([k,c,y,[]]);
const p=t=>'<span class="siir">'+t+'</span><br>';
[
['“Şaşırmak, hayret etmek” anlamı bildiren cümlelere [[şaşma]] cümlesi denir.',['tanım','öneri','koşul']],
['“Görünen köy kılavuz istemez” gibi kalıplaşmış sözlerle desteklenen yargılar genellikle [[genelleme]] bildirir.',['tahmin','pişmanlık','olasılık']],
['“Birçok, çoğu, genellikle” sözcükleri cümleye [[genelleme]] anlamı katar.',['kesinlik','pişmanlık','olumsuzluk']],
['Bir durumun ardından gelen olayı bildiren “sonra, ardından” sözcükleri [[zaman sırası]] kurar.',['neden','karşıtlık','amaç']],
['Bir kişinin söylediğini başka birine aktarmaya [[dolaylı anlatım]] denir.',['doğrudan anlatım','betimleme','tanım']],
['Bir sözü değiştirmeden tırnak içinde aktarmaya [[doğrudan anlatım]] denir.',['dolaylı anlatım','özetleme','yorumlama']],
['“Haklı olabilirsin ama ben farklı düşünüyorum.” cümlesinde [[kibar bir karşı çıkış]] vardır.',['övgü','tanım','pişmanlık']],
['“Söz uçar, yazı kalır.” anlayışını destekleyen cümleler [[yazılı belgenin kalıcılığını]] vurgular.',['konuşmanın üstünlüğünü','sesin önemini','unutkanlığı']]
].forEach(x=>B('tr2',x[0],x[1]));
[
['Mektup türünde anlatım genellikle [[ikinci kişiye seslenerek]] yapılır.',['üçüncü kişili','tamamen nesnel','yalnız betimleyici']],
['Günlük (günce) türünde yazar [[günü gününe yaşadıklarını]] yazar.',['başkasının hayatını','bilimsel bulguları','geleceğe dair planları yalnız']],
['Haber metinlerinde anlatım [[nesnel ve bilgilendirici]] olmalıdır.',['öznel ve duygusal','lirik','destansı']],
['Sohbet türünde yazar okurla [[karşılıklı konuşur gibi]] samimi bir dil kullanır.',['resmî bir dil','bilimsel terimler','yalnız diyalog']],
['Eleştiri türünde bir eserin [[olumlu ve olumsuz yönleri]] değerlendirilir.',['yalnız olumlu yönleri','yalnız özeti','yalnız yazarın hayatı']],
['Tiyatro metinleri büyük ölçüde [[diyaloglarla]] ilerler.',['betimlemelerle','istatistiklerle','tanımlarla']],
['Masal ve hikâyelerde ağır basan anlatım biçimi [[öyküleme]]dir.',['tartışma','açıklama','tanımlama']],
['Ders kitaplarında ağır basan anlatım biçimi [[açıklama]]dır.',['öyküleme','lirik anlatım','destansı anlatım']],
['Bir metinde “Bazıları … der; ancak …” yapısı varsa metinde [[tartışmacı]] anlatım vardır.',['betimleyici','öyküleyici','lirik']],
['Bir metinde yalnızca bir mekânın görünüşü anlatılıyorsa [[betimleme]] ağır basar.',['tartışma','açıklama','öyküleme']],
['Okuru bir eyleme yönlendiren reklam metinlerinde [[ikna edici (tartışmacı)]] öğeler bulunur.',['tamamen nesnel','yalnız betimleyici','yalnız öyküleyici']]
].forEach(x=>B('tr3',x[0],x[1]));
[
['“Bu parçanın başlığı ne olabilir?” sorusunda [[konuyu kapsayan kısa ifade]] seçilir.',['en uzun cümle','yazarın adı','yayın yılı']],
['Paragrafta tekrar eden anahtar sözcükler genellikle [[konuyu]] gösterir.',['yazarın yaşını','paragraf uzunluğunu','yayın yerini']],
['Yazar bir görüşü örneklerle destekliyorsa o görüş genellikle [[ana düşüncedir]].',['yan bilgidir','konu dışıdır','başlık değildir hiç']],
['“Değinilmemiştir / sözü edilmemiştir” sorularında seçenekleri metinle [[tek tek karşılaştırmak]] gerekir.',['tahmin etmek','ilk seçeneği seçmek','uzun seçeneği seçmek']],
['Paragrafta karşılaştırılan iki durumdan yazarın [[olumlu bahsettiği]] genellikle savunduğu durumdur.',['olumsuz bahsettiği','hiç bahsetmediği','örnek verdiği yalnız']],
['Paragraf sorularında seçenekteki yargı metinden [[daha genel veya daha dar]] olmamalıdır.',['her zaman daha genel','her zaman daha dar','metinden bağımsız']],
['Yazarın “umut” taşıdığı metinlerde [[geleceğe dair olumlu beklenti]] bulunur.',['geçmişe öfke','bilgi eksikliği','sayısal veri']],
['Yazarın “yakınma” bildirdiği metinlerde [[hoşnutsuzluk]] dile getirilir.',['sevinç','övgü','tanım']],
['Ana düşünce soruları “asıl anlatılmak istenen, vurgulanmak istenen” gibi ifadelerle [[sorulur]].',['sorulmaz','yalnız yazımla ilgilidir','noktalama sorusudur']],
['Yardımcı düşünce soruları genellikle “aşağıdakilerden hangisine [[değinilmiştir]]” gibi ifadelerle sorulur.',['değinilmemiştir zorunlu','tanımlanmıştır','yazılmıştır']],
['Paragrafta yazar kendi görüşünü “bence, kanımca” olmadan da [[değerlendirici sözcüklerle]] belli edebilir.',['yalnız rakamlarla','yalnız tarihle','hiçbir şekilde']],
['Bilimsel metinlerde ana düşünce genellikle [[bir bulgu veya sonuç]] olarak ifade edilir.',['bir duygu','bir şiir dizesi','bir deyim']]
].forEach(x=>B('tr4',x[0],x[1]));
[
['Paragrafın sonuç bölümünde genellikle [[varılan yargı]] bildirilir.',['ilk soru','yeni konu','örnek yalnız']],
['“Böylece, sonuçta, nihayet” ifadeleri [[sonuç]] bildirir.',['giriş','karşıtlık','neden']],
['“Bununla birlikte, yine de” ifadeleri [[karşıtlık]] bildirir.',['sonuç','benzerlik','neden']],
['“Aynı şekilde, benzer biçimde” ifadeleri [[benzerlik]] bildirir.',['karşıtlık','neden','sonuç']],
['“Mesela, sözgelişi, örneğin” ifadeleri [[örnekleme]] yapıldığını gösterir.',['sonuç','tanım','karşıtlık']],
['“Yani, başka bir deyişle” ifadeleri [[açıklama veya yeniden ifade]] bildirir.',['karşıtlık','neden','zaman']],
['Paragraf tamamlama sorularında boşluktan önceki ve sonraki cümlenin [[konusu ve bağlayıcısı]] dikkate alınır.',['harf sayısı','noktalama türü yalnız','ilk sözcüğün uzunluğu']],
['Sıralama sorularında zamir ve bağlaç içeren cümleler genellikle [[başa gelemez]].',['başa gelir','sona gelemez','hiç yer alamaz']],
['Paragrafın akışını bozan cümle bazen konuyla ilgili ama [[farklı bir boyuta geçen]] cümledir.',['en kısa','en uzun','ilk'],],
['Paragrafta ikinci paragrafın başlayacağı cümle genellikle [[yeni bir düşünce birimini]] başlatır.',['bir örneği sürdürür','ilk düşünceyi tekrarlar','bağlaçla önceki cümleye bağlanır mutlaka'],],
['Bir paragrafta yer değiştirmesi gereken iki cümle, aralarındaki [[mantıksal sırayla]] belirlenir.',['harf sırasıyla','uzunluğuyla','ilk sözcüğüyle']],
['Giriş cümlesi okurda [[merak uyandıracak veya konuyu tanıtacak]] nitelikte olmalıdır.',['konuyu sonlandıracak','yalnız örnek verecek','yalnız soru soracak']]
].forEach(x=>B('tr5',x[0],x[1]));
[
['Türkçede sözcük sonunda [[b, c, d, g]] ünsüzleri genellikle bulunmaz.',['p, ç, t, k','m, n, r','l, s, ş']],
['Bazı tek heceli sözcükler ünsüz yumuşamasına [[uğrar]]; “dip → dibi, uç → ucu” gibi.',['hiç uğramaz','yalnız fiillerde uğrar','yalnız özel adlarda uğrar']],
['Ünlü daralması en çok [[“-yor” eki]] öncesinde görülür.',['çoğul eki','iyelik eki','hâl eki']],
['“Oyna- → oynuyor” örneğinde [[ünlü daralması]] vardır.',['ünlü düşmesi','türeme','benzeşme']],
['Ünsüz benzeşmesi sonucu oluşan sertleşme [[yazıda gösterilir]]; “kitapta, gitti” gibi.',['yazıda gösterilmez','yalnız şiirde gösterilir','yalnız özel adlarda gösterilir']],
['Ünlü düşmesine uğrayan sözcüklere örnek [[“ağız, burun, oğul, alın”]] verilebilir.',['“kitap, kalem”','“saat, şiir”','“göz, el”']],
['Kaynaştırma ünsüzleri, iki ünlünün [[yan yana gelmesini önler]].',['yan yana gelmesini sağlar','ünlüyü düşürür','sözcüğü kısaltır']],
['Ünsüz türemesi genellikle Arapçadan alınmış [[tek heceli]] sözcüklerde görülür; “his, af, zan” gibi.',['çok heceli','Türkçe kökenli','fiil kökenli']],
['Ünlü türemesi pekiştirme sıfatlarında ve bazı sözcüklerde görülür; “dümdüz, sapasağlam” örneklerinde [[pekiştirme]] amacı vardır.',['küçültme','olumsuzluk','soru']]
].forEach(x=>B('tr6',x[0],x[1]));
[
['“Bir şey” ve “birşey” yazımlarından [[ayrı yazılanı]] doğrudur.',['bitişik yazılanı','ikisi de','hiçbiri']],
['“Yalnız” ve “yanlış” sözcükleri “yalın” ve “yanılmak” sözcükleriyle [[ilişkilendirilerek]] doğru yazılabilir.',['karıştırılarak','çıkarılarak','birleştirilerek']],
['“Tabi” (bağlı) ile “tabii” (elbette) sözcükleri [[farklı anlamlıdır]].',['aynı anlamlıdır','aynı yazılır','zıt yazılır']],
['“Kafi, hala, adet” gibi bazı sözcüklerde düzeltme işareti (^) [[anlam ayrımı için]] kullanılır; “hâlâ, âdet” gibi.',['süs için','yalnız şiirde','yalnız özel adlarda']],
['“Hala” (babanın kız kardeşi) ile “hâlâ” (henüz) sözcükleri [[düzeltme işaretiyle]] ayırt edilir.',['kesmeyle','tırnakla','büyük harfle']],
['“Kar” (yağış) ile “kâr” (kazanç) sözcükleri [[düzeltme işaretiyle]] ayırt edilir.',['kesmeyle','tırnakla','çizgiyle']],
['Sayılarla yazılan saatlerde ekler [[kesmeyle ayrılır]]; “14.30’da” gibi.',['kesmesiz bitişir','çizgiyle ayrılır','tırnakla ayrılır']],
['Yabancı özel adlarda ekler [[okunuşa göre]] getirilir; “Shakespeare’e” gibi.',['yazılışa göre','rastgele','hiç getirilmez']]
].forEach(x=>B('tr7',x[0],x[1]));
[
['Hitap sözcüğü cümle sonunda gelirse önüne [[virgül]] konur; “Gel buraya, oğlum.” gibi.',['nokta','iki nokta','kesme']],
['Uzun özne ile yüklemi ayırmak ve okumayı kolaylaştırmak için özneden sonra [[virgül]] konabilir.',['iki nokta','kesme','tırnak']],
['“Ah, ne güzel bir gün!” cümlesinde [[ünlemden sonra virgül]] kullanılmıştır.',['ünlemden sonra iki nokta','soru işareti','kesme']],
['Ayraç içindeki açıklama cümle sonunda yer alıyorsa nokta [[ayraçtan sonra]] konur.',['ayraçtan önce','hiç konmaz','ayraç içinde iki kez'],],
['Yan yana gelen ve aynı türden sayıları ayırmak için [[virgül]] kullanılır; “3, 5, 7” gibi.',['nokta','kesme','iki nokta']],
['Kitap, dergi adlarına gelen ekler [[kesmeyle ayrılır]]; “Çalıkuşu’nu” gibi.',['kesmesiz yazılır','çizgiyle ayrılır','büyük harfle yazılır yalnız']],
['Bir sözün kesildiğini, yarıda kaldığını göstermek için [[üç nokta]] kullanılır.',['iki nokta','nokta','ünlem']],
['“Ne dedin, gelmiyor musun?” cümlesinde soru işareti [[cümle sonuna]] konur.',['cümle başına','her sözcüğe','hiçbir yere']],
['Dilekçe ve resmî yazılarda tarih genellikle [[sağ üst köşeye]] yazılır.',['sol alt köşeye','ortaya','imzanın altına'],],
['Akademik metinlerde kısaltmaların açılımı ilk geçtiği yerde [[ayraç içinde]] verilir.',['tırnak içinde','iki noktadan sonra','dipnotta zorunlu']],
['Bir cümlede birden fazla soru varsa her soru cümlesinin sonuna [[ayrı soru işareti]] konur.',['tek soru işareti','ünlem','nokta']],
['Satır sonunda bölünen sözcük alt satırda [[kısa çizgi olmadan]] devam eder.',['çizgiyle başlar','kesmeyle başlar','iki noktayla başlar']]
].forEach(x=>B('tr8',x[0],x[1]));
const PA=p('Mahallemizin bakkalı Hasan amca, her sabah dükkânını aynı saatte açardı. Çocuklara şeker verir, yaşlıların alışverişini evlerine kadar taşırdı. Büyük marketler açıldıktan sonra dükkânı yavaş yavaş boşaldı. Geçen yıl kepenklerini son kez indirdiğinde bütün mahalle oradaydı.');
window.TSORU.push(
['tr1',9,'“Pabucu dama atılmak” deyimi aşağıdaki cümlelerin hangisinde doğru kullanılmıştır?',['Yeni teknoloji gelince eski telefonların pabucu dama atıldı.','Ayakkabısını çatıya fırlattı.','Yeni ayakkabılar aldı.','Pabuçlarını kapıda bıraktı.','Dama çıkıp güneşlendi.'],0,'Deyim gözden düşmek, önemini yitirmek anlamındadır.'],
['tr3',9,PA+'Bu parçada ağır basan anlatım biçimi hangisidir?',['Öyküleme','Tartışma','Açıklama','Tanımlama','Betimleme yalnız'],0,'Bakkalın hikâyesi zaman içinde anlatılmıştır.'],
['tr3',10,'Aşağıdakilerden hangisi tartışmacı anlatımın özelliği değildir?',['Olayları zaman sırasıyla anlatması','Karşıt görüşe yer vermesi','Kanıtlara başvurması','Okuru ikna etmeyi amaçlaması','Yazarın görüşünü savunması'],0,'Olay anlatımı öykülemenin özelliğidir.'],
['tr3',8,'Bir eserin olumlu ve olumsuz yönlerini değerlendiren yazı türü hangisidir?',['Eleştiri','Anı','Günlük','Masal','Biyografi'],0,'Eleştiride eser değerlendirilir.'],
['tr5',8,'“Bununla birlikte” ifadesiyle başlayan bir cümle önceki cümleyle hangi ilişkiyi kurar?',['Karşıtlık','Neden','Sonuç','Benzerlik','Zaman'],0,'Önceki düşünceye rağmen farklı bir durumu bildirir.'],
['tr5',9,'(I) Kuşlar göç ederken yönlerini bulmak için çeşitli ipuçlarından yararlanır. (II) Bazıları Güneş’in konumunu, bazıları yıldızları kullanır. (III) Dünya’nın manyetik alanını algılayabilen türler de vardır. (IV) Göçmen kuşların bir kısmı binlerce kilometre yol alır. (V) Bu yetenekler sayesinde her yıl aynı bölgelere dönebilirler.<br>Bu paragrafta düşünce akışını bozan cümle hangisidir?',['IV','I','II','III','V'],0,'Paragraf yön bulma yollarını anlatır; uzaklık bilgisi konudan sapar.'],
['tr5',10,'Aşağıdaki cümleler sıralandığında baştan ikinci cümle hangisi olur?<br>(I) Bu yüzden her gün az da olsa yazmayı alışkanlık edindim. (II) Yazmak, düşüncelerimi düzenlemenin en iyi yolu oldu. (III) Zamanla yazdıklarım bir kitaba dönüştü. (IV) Eskiden aklımdaki fikirler dağınık ve bulanıktı.',['II','IV','I','III','Belirlenemez'],0,'Sıra: IV – II – I – III.'],
['tr5',9,'Paragrafta boş bırakılan yere hangisi getirilmelidir?<br>Eskiden mahallelerde herkes birbirini tanırdı. ----. Günümüzde ise aynı apartmanda oturanlar bile birbirinin adını bilmiyor.',['Komşular dertlerini paylaşır, bayramlarda birbirini ziyaret ederdi','Apartmanlar çok yüksektir','Şehirler büyüdükçe trafik artar','Bayramlar her yıl kutlanır','Mahalleler değişmez'],0,'Eski komşuluğu anlatan ve “Günümüzde ise” karşıtlığına zemin hazırlayan cümle gerekir.'],
['tr5',8,'Aşağıdaki cümlelerden hangisi bir paragrafın giriş cümlesi olmaya en uygundur?',['Uyku, sağlığımız için beslenme kadar önemlidir.','Bu nedenle erken yatmaya özen göstermeliyiz.','Örneğin yetersiz uyku dikkat dağınıklığına yol açar.','Ayrıca bağışıklık sistemini de zayıflatır.','Kısacası uyku ihmal edilmemelidir.'],0,'Bağlayıcı ifade içermeyen genel bir yargıdır.'],
['tr6',9,'“Oynuyor” sözcüğünde hangi ses olayı vardır?',['Ünlü daralması','Ünlü düşmesi','Ünsüz yumuşaması','Ünsüz türemesi','Ünsüz benzeşmesi'],0,'Oyna- + -yor: “a” ünlüsü “u”ya daralmıştır.'],
['tr6',10,'Aşağıdaki sözcüklerin hangisinde tek heceli olduğu hâlde ünsüz yumuşaması görülür?',['Dibi','Topu','Saçı','Otu','Atı'],0,'Dip → dibi: tek heceli sözcükte yumuşama vardır.'],
['tr7',8,'Aşağıdaki cümlelerin hangisinde düzeltme işaretinin kullanımı anlamı değiştirmiştir?',['Hâlâ seni bekliyorum.','Kitap okumayı severim.','Yarın görüşürüz.','Okula gidiyorum.','Bahçede oynadık.'],0,'“Hâlâ” (henüz) ile “hala” (babanın kız kardeşi) düzeltme işaretiyle ayrılır.'],
['tr7',9,'Aşağıdaki cümlelerin hangisinde “tabii” ve “tabi” sözcüklerinden biri yanlış kullanılmıştır?',['Tabi ki seninle geleceğim.','Tabii ki seninle geleceğim.','Bu kurala herkes tabidir.','Doğal (tabii) güzellikleri gezdik.','Kanunlara tabi olmalıyız.'],0,'“Elbette” anlamında “tabii” yazılmalıdır.'],
['tr7',10,'Aşağıdaki cümlelerin hangisinde yabancı özel ada getirilen ekin yazımı doğrudur?',['Shakespeare’i okudum.','Shakespeare’yi okudum.','Shakespearei okudum.','Shakespeare-i okudum.','Shakespeareyi okudum.'],0,'Okunuşa (şekspir) göre ek “-i” olur ve kesmeyle ayrılır.'],
['tr8',8,'“Gel buraya ( ) oğlum.” cümlesinde ayraçla gösterilen yere hangi işaret getirilmelidir?',['Virgül','Nokta','İki nokta','Kesme','Soru işareti'],0,'Cümle sonundaki hitaptan önce virgül konur.'],
['tr8',9,'Aşağıdaki cümlelerin hangisinde kesme işareti yanlış kullanılmıştır?',['Kitap’ı masaya bıraktı.','Çalıkuşu’nu okudum.','Ankara’dan döndük.','Saat 14.30’da gel.','Atatürk’ün sözleri.'],0,'Cins isim olan “kitap”a gelen ek kesmeyle ayrılmaz.'],
['tr8',10,'Aşağıdaki cümlelerin hangisinde üç nokta sözün yarıda kaldığını göstermek için kullanılmıştır?',['“Ben aslında sana şunu söylemek istiyordum ki…” dedi ve sustu.','Elma, armut, kiraz… her şey vardı.','Yıllar geçti…','Bu kadar mı…','Sevgi, saygı, hoşgörü…'],0,'Konuşma yarıda kesilmiştir.'],
['tr8',9,'Ayraç içindeki açıklama cümlenin sonundaysa nokta nereye konur?',['Ayraçtan sonra','Ayraçtan önce','Ayracın içine','Hiç konmaz','Hem içine hem dışına'],0,'Ayraç cümlenin parçasıdır; nokta en sona konur.'],
['tr8',8,'“3, 5, 7 ve 9 tek sayılardır.” cümlesinde virgüller hangi amaçla kullanılmıştır?',['Eş görevli sayıları ayırmak için','Ondalık için','Hitap için','Ara söz için','Sıralı cümleleri ayırmak için'],0,'Aynı türden sözcük ve sayılar virgülle ayrılır.']
);
})();
