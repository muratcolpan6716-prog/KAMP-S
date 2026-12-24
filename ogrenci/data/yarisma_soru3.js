// KAMPÜS — Genel Kültür Yarışması ek soru havuzu: Matematik, Geometri ve Edebiyat. Bu uygulama için özgün olarak yazılmıştır.
// Biçim: [kategori, zorluk(1-4), soru, [doğru, yanlış, yanlış, yanlış], kısa açıklama]
window.YARISMA_SORU=window.YARISMA_SORU||[];
YARISMA_SORU.push(
// ---------- MATEMATİK ----------
['mat',1,'En küçük asal sayı kaçtır?',['2','1','3','0'],'1 asal değildir; yalnız iki pozitif böleni olan en küçük sayı 2’dir.'],
['mat',1,'Hem çift hem asal olan tek sayı hangisidir?',['2','4','6','0'],'2 dışındaki tüm çift sayılar 2’ye bölünür, asal olamaz.'],
['mat',1,'0! (sıfır faktöriyel) kaça eşittir?',['1','0','Tanımsız','10'],'Tanım gereği 0! = 1 kabul edilir.'],
['mat',1,'Bir sayının sıfırıncı kuvveti (sayı sıfırdan farklıyken) kaçtır?',['1','0','Sayının kendisi','−1'],'a⁰ = 1 (a ≠ 0).'],
['mat',1,'√144 kaçtır?',['12','14','11','72'],'12 · 12 = 144.'],
['mat',1,'Yüzde 25, hangi kesre eşittir?',['1/4','1/5','2/5','1/3'],'25/100 = 1/4.'],
['mat',1,'Bir düzineyi oluşturan nesne sayısı kaçtır?',['12','10','6','20'],'Düzine 12 tanedir.'],
['mat',1,'Roma rakamlarıyla “L” hangi sayıyı gösterir?',['50','100','5','500'],'L = 50, C = 100, D = 500.'],
['mat',1,'1’den 10’a kadar olan doğal sayıların toplamı kaçtır?',['55','50','45','100'],'10·11/2 = 55.'],
['mat',1,'Bir küme hiç eleman içermiyorsa bu kümeye ne ad verilir?',['Boş küme','Evrensel küme','Sonlu küme','Alt küme'],'Eleman içermeyen kümeye boş küme denir.'],
['mat',1,'i² ifadesinin değeri nedir? (i: sanal birim)',['−1','1','i','0'],'Sanal birimin tanımı gereği i² = −1.'],
['mat',1,'log 100 (10 tabanında) kaçtır?',['2','10','1','100'],'10² = 100.'],
['mat',2,'π sayısının yaklaşık değeri hangisidir?',['3,14','2,72','1,41','1,62'],'π ≈ 3,14159…'],
['mat',2,'Doğal logaritmanın tabanı olan e sayısı yaklaşık kaçtır?',['2,72','3,14','1,41','1,73'],'e ≈ 2,71828…'],
['mat',2,'Altın oran yaklaşık kaçtır?',['1,618','1,414','2,718','3,141'],'Altın oran (1 + √5)/2 ≈ 1,618’dir.'],
['mat',2,'Fibonacci dizisinde 1, 1, 2, 3, 5, 8’den sonra gelen terim hangisidir?',['13','11','12','16'],'Her terim önceki iki terimin toplamıdır: 5 + 8 = 13.'],
['mat',2,'“Cebir” kelimesi hangi matematikçinin eserinin adından gelir?',['Harezmî','Ömer Hayyam','Uluğ Bey','Ali Kuşçu'],'Harezmî’nin “el-Cebr ve’l-Mukabele” adlı eserinden gelir.'],
['mat',2,'“Algoritma” kelimesi hangi bilginin adından türemiştir?',['Harezmî','Biruni','İbn Sina','Farabi'],'Harezmî adının Latince söylenişinden (Algoritmi) türemiştir.'],
['mat',2,'İkilik (binary) sistemde 1010 sayısının onluk karşılığı kaçtır?',['10','12','8','5'],'8 + 2 = 10.'],
['mat',2,'Bir üçgenin iç açıları toplamı kaç derecedir?',['180','360','90','270'],'Düzlemde her üçgende iç açılar toplamı 180°’dir.'],
['mat',2,'5 kişi düz bir sıraya kaç farklı biçimde dizilebilir?',['120','25','60','24'],'5! = 120.'],
['mat',2,'Bir zar atıldığında asal sayı gelme olasılığı kaçtır?',['1/2','1/3','2/3','1/6'],'Asal sayılar 2, 3, 5 ⇒ 3/6 = 1/2.'],
['mat',2,'f(x) = x² fonksiyonunun grafiğine ne ad verilir?',['Parabol','Hiperbol','Çember','Doğru'],'İkinci dereceden fonksiyonların grafiği paraboldür.'],
['mat',2,'Türev, bir fonksiyonun bir noktadaki neyini verir?',['Anlık değişim hızını','Toplam alanını','Ortalama değerini','Köklerini'],'Türev, teğetin eğimi yani anlık değişim hızıdır.'],
['mat',2,'sin 30° kaçtır?',['1/2','√3/2','√2/2','1'],'Özel açı değeridir: sin 30° = 1/2.'],
['mat',2,'Ardışık iki doğal sayının çarpımı her zaman nasıl bir sayıdır?',['Çift','Tek','Asal','Tam kare'],'Biri mutlaka çifttir, çarpım çift olur.'],
['mat',2,'Bir sayının %20 fazlasının %20 eksiği, sayının yüzde kaçıdır?',['%96','%100','%104','%80'],'1,2 · 0,8 = 0,96.'],
['mat',3,'Kenarları 3, 4 ve 5 birim olan üçgen hangi teoremin bilinen örneğidir?',['Pisagor','Tales','Öklid','Menelaus'],'3² + 4² = 5² eşitliği dik üçgeni gösterir.'],
['mat',3,'1’den 100’e kadar kaç asal sayı vardır?',['25','20','30','24'],'100’den küçük 25 asal sayı vardır.'],
['mat',3,'Bir polinomun (x − a) ile bölümünden kalan neye eşittir?',['P(a)','P(0)','P(−a)','a'],'Kalan teoremi: kalan P(a)’dır.'],
['mat',3,'“Olasılık hesabı”nın temellerini mektuplaşarak atan iki matematikçi kimlerdir?',['Pascal ve Fermat','Newton ve Leibniz','Euler ve Gauss','Descartes ve Galois'],'Şans oyunları üzerine yazışmaları olasılık kuramının başlangıcı sayılır.'],
['mat',3,'Türev ve integral hesabını birbirinden bağımsız geliştiren iki bilim insanı kimlerdir?',['Newton ve Leibniz','Pascal ve Fermat','Euler ve Bernoulli','Gauss ve Riemann'],'İkisi de 17. yüzyılda kalkülüsü geliştirdi.'],
['mat',3,'Koordinat sistemini (kartezyen) matematiğe kazandıran düşünür kimdir?',['Descartes','Pascal','Fermat','Newton'],'“Kartezyen” adı Descartes’ın Latince adından gelir.'],
['mat',3,'Gauss’un çocukken hızla bulduğu söylenen 1 + 2 + … + 100 toplamı kaçtır?',['5050','5000','10 100','4950'],'100·101/2 = 5050.'],
['mat',3,'log₂ 64 kaçtır?',['6','8','5','32'],'2⁶ = 64.'],
['mat',3,'İki zar birlikte atıldığında en olası toplam hangisidir?',['7','6','8','12'],'Toplamı 7 olan 6 farklı durum vardır, en fazladır.'],
['mat',3,'Sonsuz geometrik dizi 1 + 1/2 + 1/4 + … toplamı kaçtır?',['2','1','Sonsuz','3/2'],'a/(1 − r) = 1/(1/2) = 2.'],
['mat',3,'∫ (1/x) dx sonucu hangisidir?',['ln|x| + c','1/x² + c','x + c','−1/x² + c'],'1/x’in ilkeli doğal logaritmadır.'],
['mat',3,'Bir kümenin 5 elemanı varsa kaç alt kümesi vardır?',['32','25','10','31'],'2⁵ = 32 alt küme.'],
['mat',3,'Mutlak değeri 3’ten küçük kaç tam sayı vardır?',['5','6','7','3'],'−2, −1, 0, 1, 2 ⇒ 5 tam sayı.'],
['mat',3,'(1 + i)² ifadesinin sonucu nedir?',['2i','2','0','1 + 2i'],'1 + 2i + i² = 2i.'],
['mat',3,'lim (x→0) sin x / x limitinin değeri kaçtır?',['1','0','Sonsuz','π'],'Temel trigonometrik limittir.'],
['mat',4,'e^(iπ) + 1 = 0 eşitliği hangi matematikçinin adıyla anılır?',['Euler','Gauss','Fermat','Riemann'],'Euler özdeşliği beş temel sabiti birleştirir.'],
['mat',4,'“Fermat’nın Son Teoremi” yaklaşık 350 yıl sonra kim tarafından ispatlanmıştır?',['Andrew Wiles','Grigori Perelman','Terence Tao','John Nash'],'Wiles ispatı 1994’te tamamladı.'],
['mat',4,'Sıfır rakamını hesaplamalarda kullanan ve Avrupa’ya Hint-Arap rakamlarını tanıtmada etkili olan eser hangi bilginin çalışmalarına dayanır?',['Harezmî','Ömer Hayyam','Biruni','Cabir'],'Harezmî’nin hesap kitabı Latinceye çevrilerek etkili oldu.'],
['mat',4,'Üçüncü dereceden denklemleri geometrik yöntemlerle çözen Selçuklu dönemi bilgini kimdir?',['Ömer Hayyam','Harezmî','Uluğ Bey','Takiyüddin'],'Ömer Hayyam kübik denklemleri konikler yardımıyla çözdü.'],
['mat',4,'10! sayısının sonunda kaç tane sıfır vardır?',['2','1','3','10'],'Çarpanlar arasında iki tane 5 bulunur ⇒ 2 sıfır.'],
['mat',4,'1’den 100’e kadar olan sayılardan kaç tanesi 3’e ya da 5’e bölünür?',['47','53','33','50'],'33 + 20 − 6 = 47.'],
['mat',4,'Bir kare matrisin tersinin olması için determinantı ne olmamalıdır?',['Sıfır','Bir','Negatif','Pozitif'],'Determinantı sıfır olan matrisin tersi yoktur.'],
['mat',4,'x² + 1 = 0 denkleminin gerçek sayılarda kaç kökü vardır?',['0','1','2','Sonsuz'],'x² = −1 gerçek sayılarda sağlanmaz.'],
['mat',4,'Kenar sayısı 10 olan bir çokgenin köşegen sayısı kaçtır?',['35','45','40','20'],'10·7/2 = 35.'],
['mat',4,'İkilik sistemde 8 bit ile kaç farklı değer gösterilebilir?',['256','255','128','64'],'2⁸ = 256.'],
// ---------- GEOMETRİ ----------
['geo',1,'Bir karenin kaç simetri ekseni vardır?',['4','2','8','1'],'İki köşegen ve iki orta dikme: 4 eksen.'],
['geo',1,'Dik açı kaç derecedir?',['90','180','45','60'],'Dik açı 90°’dir.'],
['geo',1,'Kenarları eşit olan üçgene ne ad verilir?',['Eşkenar üçgen','İkizkenar üçgen','Dik üçgen','Çeşitkenar üçgen'],'Üç kenarı eşit olan üçgen eşkenardır.'],
['geo',1,'Bir dairenin çevresi hangi formülle bulunur?',['2πr','πr²','πd²','4πr²'],'Çevre 2πr’dir.'],
['geo',1,'Altı yüzü de kare olan cisme ne ad verilir?',['Küp','Prizma','Piramit','Silindir'],'Küpün 6 eş kare yüzü vardır.'],
['geo',1,'Bir dörtgenin iç açıları toplamı kaç derecedir?',['360','180','540','270'],'Dörtgen iki üçgene bölünür: 2·180 = 360.'],
['geo',1,'Çemberin merkezinden geçen en uzun kirişe ne ad verilir?',['Çap','Yarıçap','Yay','Teğet'],'Çap, en uzun kiriştir.'],
['geo',1,'Paralel doğruların eğimleri nasıldır?',['Eşittir','Çarpımı −1’dir','Toplamı 0’dır','Tanımsızdır'],'Paralel doğruların eğimleri aynıdır.'],
['geo',2,'Düzgün altıgenin bir iç açısı kaç derecedir?',['120','108','135','150'],'(6 − 2)·180/6 = 120.'],
['geo',2,'Düzlemi boşluksuz kaplayabilen düzgün çokgenlerden biri hangisidir?',['Düzgün altıgen','Düzgün beşgen','Düzgün sekizgen','Düzgün yedigen'],'Eşkenar üçgen, kare ve düzgün altıgen düzlemi kaplar.'],
['geo',2,'Arı peteklerinin hücre biçimi hangi çokgene benzer?',['Altıgen','Beşgen','Sekizgen','Kare'],'Altıgen, en az malzemeyle en çok alanı kaplar.'],
['geo',2,'Kenarı a olan karenin köşegeni ne kadardır?',['a√2','2a','a√3','a/2'],'Pisagor: √(a² + a²) = a√2.'],
['geo',2,'“Elementler” adlı ünlü geometri eserinin yazarı kimdir?',['Öklid','Pisagor','Arşimet','Tales'],'Öklid’in Elementler’i yüzyıllarca ders kitabı olarak okundu.'],
['geo',2,'Kürenin hacmini ve yüzey alanını ilk kez hesapladığı bilinen Antik Çağ bilgini kimdir?',['Arşimet','Öklid','Platon','Pisagor'],'Arşimet, küre ile silindir ilişkisini buldu.'],
['geo',2,'Çapı gören çevre açı kaç derecedir?',['90','180','45','60'],'Yarım çemberi gören çevre açı diktir.'],
['geo',2,'Bir eşkenar üçgenin her bir iç açısı kaç derecedir?',['60','90','45','120'],'180/3 = 60.'],
['geo',2,'Koni hacmi, aynı taban ve yükseklikteki silindir hacminin kaçta kaçıdır?',['1/3','1/2','2/3','1/4'],'V = πr²h/3.'],
['geo',3,'Piramitlerin yüksekliğini gölge yardımıyla ölçtüğü anlatılan Antik Çağ düşünürü kimdir?',['Tales','Arşimet','Pisagor','Öklid'],'Tales benzer üçgenlerden yararlandı.'],
['geo',3,'Bir çokgende köşe sayısı 8 ise bir köşeden kaç köşegen çizilebilir?',['5','6','8','20'],'n − 3 = 5.'],
['geo',3,'Kenar uzunlukları 5, 12, 13 olan üçgen nasıl bir üçgendir?',['Dik üçgen','Eşkenar üçgen','Geniş açılı üçgen','İkizkenar üçgen'],'5² + 12² = 13².'],
['geo',3,'Bir üçgenin kenarortaylarının kesim noktasına ne ad verilir?',['Ağırlık merkezi','İç teğet merkezi','Diklik merkezi','Çevrel merkez'],'Kenarortaylar ağırlık merkezinde kesişir.'],
['geo',3,'Ağırlık merkezi kenarortayı köşeden itibaren hangi oranda böler?',['2 : 1','1 : 1','3 : 1','1 : 2'],'Köşe tarafı iki kat uzundur.'],
['geo',3,'Yarıçapı 2 katına çıkan kürenin hacmi kaç katına çıkar?',['8','4','2','6'],'Hacim yarıçapın küpüyle orantılıdır.'],
['geo',3,'Bir noktanın orijin etrafında 180° döndürülmesi hangi yansımaya eşittir?',['Orijine göre yansıma','x eksenine göre yansıma','y eksenine göre yansıma','y = x doğrusuna göre yansıma'],'(x, y) → (−x, −y).'],
['geo',3,'Kirişler dörtgeninde karşılıklı açıların toplamı kaç derecedir?',['180','360','90','270'],'Karşılıklı açılar bütünlerdir.'],
['geo',3,'Küpün cisim köşegeni, kenar a cinsinden nedir?',['a√3','a√2','2a','3a'],'√(a² + a² + a²) = a√3.'],
['geo',3,'Euler’in çokyüzlü formülüne göre K − A + Y kaça eşittir?',['2','0','1','4'],'Dışbükey çokyüzlülerde köşe − ayrıt + yüz = 2.'],
['geo',4,'Mimar Sinan’ın kubbelerinde kullanılan ve yükü dağıtan geometrik eleman hangisidir?',['Kemer ve yarım kubbe','Piramit','Silindir sütun dizisi','Küp gövde'],'Yarım kubbeler ve kemerler ana kubbenin yükünü dağıtır.'],
['geo',4,'Bir üçgende iç açıortaylar hangi noktada kesişir?',['İç teğet çemberin merkezinde','Çevrel çemberin merkezinde','Ağırlık merkezinde','Diklik merkezinde'],'Açıortaylar kenarlara eşit uzaklıktaki noktada buluşur.'],
['geo',4,'Bir çemberde aynı yayı gören merkez açı, çevre açının kaç katıdır?',['2','1','3','1/2'],'Merkez açı = yay, çevre açı = yay/2.'],
['geo',4,'Benzerlik oranı 1/3 olan iki benzer cismin hacimleri oranı kaçtır?',['1/27','1/9','1/3','1/6'],'Hacim oranı benzerlik oranının küpüdür.'],
['geo',4,'Kenarı 2 birim olan düzgün altıgenin alanı kaç birimkaredir?',['6√3','4√3','12','3√3'],'6 eşkenar üçgen: 6·(4√3/4) = 6√3.'],
['geo',4,'Dışından bir noktadan çembere çizilen iki teğet parçasının uzunlukları için ne söylenebilir?',['Eşittir','Biri diğerinin iki katıdır','Toplamları çapa eşittir','Diktir'],'Dış noktadan çizilen teğet parçaları eş uzunluktadır.'],
['geo',4,'Koordinat düzleminde A(1, 2) ve B(4, 6) noktaları arası uzaklık kaç birimdir?',['5','7','√7','25'],'√(3² + 4²) = 5.'],
// ---------- EDEBİYAT (ek) ----------
['edb',1,'Türk edebiyatında “Divan” adı verilen eserler neyi içerir?',['Bir şairin şiirlerinin toplandığı kitabı','Tarihî olayları','Masalları','Halk türkülerini'],'Divan, şairin şiirlerini bir araya getiren eserdir.'],
['edb',1,'Nasreddin Hoca fıkraları hangi edebî türe girer?',['Halk edebiyatı (anonim)','Divan edebiyatı','Tanzimat romanı','Servetifünun hikâyesi'],'Fıkralar halk arasında sözlü olarak yaşar.'],
['edb',1,'Dede Korkut hikâyeleri hangi gelenekten gelir?',['Destan-halk hikâyesi geleneği','Divan geleneği','Tanzimat geleneği','Cumhuriyet romanı'],'Oğuz boylarının destansı hikâyeleridir.'],
['edb',2,'Gazel ve kaside hangi edebiyat geleneğinin nazım şekilleridir?',['Divan edebiyatı','Halk edebiyatı','Tanzimat edebiyatı','Cumhuriyet edebiyatı'],'Her ikisi de aruzla yazılan Divan nazım şekilleridir.'],
['edb',2,'Koşma, semai ve varsağı hangi edebiyatın nazım şekilleridir?',['Âşık (halk) edebiyatı','Divan edebiyatı','Servetifünun','Fecriati'],'Hece ölçüsüyle söylenen âşık tarzı şiir biçimleridir.'],
['edb',2,'Türk edebiyatında Batılı anlamda ilk romanların yazıldığı dönem hangisidir?',['Tanzimat','Servetifünun','Millî Edebiyat','Fecriati'],'Roman türü Tanzimat döneminde edebiyatımıza girdi.'],
['edb',2,'Benzetme yoluyla bir varlığın özelliğini başka bir varlığa aktarma sanatına ne denir?',['Teşbih','Tezat','Tekrir','Telmih'],'Teşbih benzetme sanatıdır.'],
['edb',3,'Hece, aruz ve serbest ölçü arasında “aruz” neye dayanır?',['Hecelerin açık-kapalı oluşuna','Hece sayısına','Uyak düzenine','Dize sayısına'],'Aruz, açık ve kapalı hecelerin belli kalıplarda dizilişidir.'],
['edb',3,'Edebiyatımızda “Millî Edebiyat” akımı hangi dil anlayışını savunmuştur?',['Sade, konuşulan Türkçeyi','Ağır Osmanlıcayı','Yalnız Arapçayı','Fransızca terimleri'],'“Yeni Lisan” hareketiyle sade dil benimsendi.'],
['edb',3,'Bir şiirde dize sonlarındaki ses benzerliğine ne ad verilir?',['Uyak (kafiye)','Ölçü','Nakarat','Durak'],'Dize sonlarındaki ses benzerliği uyaktır.'],
['edb',3,'Tiyatroda oyunun bölümlerine ne ad verilir?',['Perde','Dize','Bent','Beyit'],'Tiyatro eserleri perde ve sahnelerden oluşur.'],
['edb',4,'İki dizeden oluşan ve Divan şiirinin temel birimi olan yapı hangisidir?',['Beyit','Dörtlük','Bent','Kıta'],'Beyit iki dizeden oluşan birimdir.'],
['edb',4,'Bir edebî akım olarak “Romantizm” hangi öğeyi ön plana çıkarır?',['Duygu ve hayal gücünü','Akıl ve kuralları','Bilimsel gözlemi','Biçim mükemmelliğini'],'Romantizm klasisizmin kurallarına tepki olarak duyguyu öne çıkardı.'],
['edb',4,'Gerçekçilik (realizm) akımının temel ilkesi nedir?',['Gözleme dayalı, yansız anlatım','Olağanüstü olaylar','Yalnız şiir yazımı','Antik mitolojiye dönüş'],'Realist yazar olayları gözleme dayanarak nesnel biçimde anlatır.']

,['edb',2,'“Kaldırımlar” şiiri hangi şairimize aittir?',['Necip Fazıl Kısakürek','Orhan Veli Kanık','Faruk Nafiz Çamlıbel','Cahit Sıtkı Tarancı'],'Kaldırımlar, Necip Fazıl’ın şehirdeki yalnız insanı anlatan ünlü şiiridir.']
,['edb',2,'Şeyhî’nin eşeğin başından geçenleri anlattığı mizahi mesnevisi hangisidir?',['Harnâme','Hüsn ü Aşk','Hayriyye','Leyla ile Mecnun'],'Harnâme, Şeyhî’nin toplumu eleştiren mizahi mesnevisidir.']
,['edb',1,'Dede Korkut Hikâyelerinde her bir hikâyeye ne ad verilir?',['Boy','Bap','Fasıl','Bent'],'Dede Korkut hikâyelerinin her birine boy denir.']
,['edb',2,'Namık Kemal’in özgürlük düşüncesini işlediği ünlü kasidesi hangisidir?',['Hürriyet Kasîdesi','Su Kasidesi','Makber','Terkib-i Bent'],'Hürriyet Kasîdesi, Tanzimat’ın yeni düşüncelerini eski bir biçimle anlatır.']
,['edb',1,'Çalıkuşu romanının yazarı kimdir?',['Reşat Nuri Güntekin','Halide Edip Adıvar','Yakup Kadri Karaosmanoğlu','Peyami Safa'],'Çalıkuşu, Reşat Nuri Güntekin’in Feride’yi anlatan romanıdır.']
,['edb',3,'Birkaç cümleden oluşan çok kısa ve yoğun hikâyelere ne ad verilir?',['Küçürek hikâye','Novella','Destan','Fabl'],'Küçürek hikâye, kısa kısa öykü olarak da bilinir.']
,['edb',3,'Gazelde şairin mahlasının geçtiği son beyte ne ad verilir?',['Makta','Matla','Beytü’l-gazel','Hüsn-i matla'],'Gazelin son beyti makta, ilk beyti matladır.']
,['edb',3,'İslamiyet öncesi dönemde sığır törenlerinde söylenen, doğa ve aşk konulu şiirlere ne denir?',['Koşuk','Sagu','Sav','Gazel'],'Koşuk; sagu ise yas törenlerinde söylenir.']
,['edb',2,'Mevlana’nın “Aslan ve Av Hayvanları” hikâyesi hangi türe girer?',['Fabl','Destan','Gazel','Roman'],'Hayvanların konuştuğu ve ders veren hikâyeler fabldır.']
,['edb',3,'Yalnızca seslerle dinleyiciye ulaşan tiyatroya ne ad verilir?',['Radyo tiyatrosu','Pandomim','Orta oyunu','Opera'],'Radyo tiyatrosunda dekor ve görüntü yoktur.']
,['edb',2,'“Huzur” romanı hangi yazarımıza aittir?',['Ahmet Hamdi Tanpınar','Sait Faik Abasıyanık','Sabahattin Ali','Oğuz Atay'],'Huzur, Ahmet Hamdi Tanpınar’ın İstanbul’da geçen romanıdır.']
,['edb',3,'Falih Rıfkı Atay’ın gezi yazısı türündeki eseri hangisidir?',['Bizim Akdeniz','Beş Şehir','Bir Devrin Romanı','Kuyucaklı Yusuf'],'Bizim Akdeniz, Falih Rıfkı Atay’ın gezi yazılarıdır.']
,['edb',4,'Cengiz Aytmatov hangi Türk boyundan bir yazardır?',['Kırgız','Kazak','Özbek','Azerbaycan Türkü'],'Cengiz Aytmatov Kırgız Türküdür; Beyaz Gemi onun eseridir.']
,['edb',3,'Halk edebiyatında mani kaçlı hece ölçüsüyle söylenir?',['7’li','8’li','11’li','14’lü'],'Mani 7’li hece ölçüsüyle söylenen dörtlüktür.']
,['edb',4,'Aşağıdakilerden hangisi Beş Hececiler’den biri değildir?',['Necip Fazıl Kısakürek','Faruk Nafiz Çamlıbel','Halit Fahri Ozansoy','Enis Behiç Koryürek'],'Beş Hececiler: Faruk Nafiz, Enis Behiç, Halit Fahri, Yusuf Ziya, Orhan Seyfi.']

,['din',1,'İslam’ın iman esaslarından biri aşağıdakilerden hangisidir?',['Meleklere iman','Oruç tutmak','Zekât vermek','Hacca gitmek'],'Oruç, zekât ve hac ibadettir; meleklere iman bir iman esasıdır.']
,['din',1,'Vahyi peygamberlere ileten melek hangisidir?',['Cebrail','Mikail','İsrafil','Azrail'],'Cebrail vahiy meleğidir.']
,['din',1,'Zebur hangi peygambere indirilmiştir?',['Hz. Davud','Hz. Musa','Hz. İsa','Hz. İbrahim'],'Zebur Hz. Davud’a indirilmiştir.']
,['din',2,'Peygamberlerin günahtan korunmuş olmasına ne denir?',['İsmet','Fetanet','Sıdk','Tebliğ'],'Fetanet zekâ, sıdk doğruluk, tebliğ iletmedir.']
,['din',1,'Aşağıdakilerden hangisi hem malî hem bedenî bir ibadettir?',['Hac','Namaz','Oruç','Zekât'],'Hac hem mal hem beden ile yapılır.']
,['din',2,'Zekât genellikle malın kaçta biri olarak verilir?',['Kırkta biri','Onda biri','Yarısı','Yüzde biri'],'Zekât çoğunlukla malın kırkta biridir.']
,['din',2,'Su bulunamadığında temiz toprakla yapılan temizliğe ne ad verilir?',['Teyemmüm','Gusül','Abdest','İstinca'],'Teyemmüm, suyun bulunmadığı ya da kullanılamadığı durumlarda yapılır.']
,['din',2,'Başkasındaki nimetin onda kalmasını isteyip aynısını kendisi için de dilemeye ne denir?',['Gıpta','Haset','Kibir','Riya'],'Gıptada nimetin elden çıkması istenmez.']
,['din',3,'Evrendeki düzen ve amaçtan yola çıkan Allah’ın varlığı delili hangisidir?',['Teleolojik delil','Ontolojik delil','Kozmolojik delil','Dinî tecrübe delili'],'Düzen (nizam) delili teleolojik delildir.']
,['din',3,'Allah’ın başlangıcının olmaması hangi sıfatla ifade edilir?',['Kıdem','Beka','Vahdaniyet','Tekvin'],'Kıdem ezelîlik, beka ebedîliktir.']
,['din',2,'Esmâ-i Hüsnâ’dan “Gaffar” ne anlama gelir?',['Günahları çokça bağışlayan','Rızık veren','Her şeyi gören','Yoktan yaratan'],'Gaffar çok bağışlayan demektir.']
,['din',1,'Hz. Muhammed’e gençliğinde verilen “güvenilir” anlamındaki lakap hangisidir?',['el-Emîn','Sıddîk','Fârûk','Zinnureyn'],'Dürüstlüğü nedeniyle el-Emîn denilmiştir.']
,['din',2,'Mekkeli muhacirlere kucak açan Medineli Müslümanlara ne denir?',['Ensar','Muhacir','Tâbiûn','Ashab-ı Suffe'],'Ensar yardım eden Medinelilerdir.']
,['din',3,'Hz. Muhammed’in Kur’an’ı açıklama görevine ne ad verilir?',['Tebyin','Tebliğ','Teşri','Temsil'],'Tebyin açıklamadır.']
,['din',2,'Hz. Muhammed’in görünüşünü ve ahlakını anlatan eserlere ne denir?',['Hilye','Naat','Mevlid','Mersiye'],'Hilye, Hz. Muhammed’in vasıflarını anlatır.']
,['din',3,'Maturidilik mezhebi hangi tür mezheptir?',['İtikadi','Fıkhi','Tasavvufi','Siyasi'],'Maturidilik inanç esaslarıyla ilgili itikadi mezheptir.']
,['din',2,'Hanefi mezhebinin kurucusu kimdir?',['Ebu Hanife','İmam Şafii','Malik bin Enes','Ahmed bin Hanbel'],'Hanefiliğin kurucusu İmam-ı Azam Ebu Hanife’dir.']
,['din',2,'Gerekli çabayı gösterdikten sonra sonucu Allah’a bırakmaya ne denir?',['Tevekkül','Gaflet','Dalalet','Kanaat'],'Tevekkül çalışmadan sonra Allah’a güvenmektir.']
,['din',3,'Ahirette amellerin tartılmasına ne ad verilir?',['Mizan','Sırat','Haşir','Ba’s'],'Mizan terazi demektir.']
,['din',3,'İnsanın seçme ve tercih gücüne ne denir?',['Cüzî irade','Küllî irade','Ecel','Kaza'],'Küllî irade Allah’ın iradesidir.']
,['din',2,'İslamiyet’i kabul eden ilk Türk devleti hangisidir?',['Karahanlılar','Göktürkler','Uygurlar','Hazarlar'],'Karahanlılar X. yüzyılda İslam’ı kabul etmiştir.']
,['din',3,'Divan-ı Hikmet kimin eseridir?',['Ahmed Yesevi','Yunus Emre','Mevlana','Hacı Bektaş Veli'],'Divan-ı Hikmet, Ahmed Yesevi’nin hikmetlerinden oluşur.']
,['din',3,'Ahilik teşkilatının kurucusu olarak bilinen şahsiyet kimdir?',['Ahi Evran','Hacı Bayram Veli','Sarı Saltuk','Akşemseddin'],'Ahi Evran esnaf ahlakını düzenleyen Ahiliğin öncüsüdür.']
,['din',4,'Kadirilik yolunun kurucusu kimdir?',['Abdulkadir Geylani','Bahaeddin Nakşibend','Ahmed er-Rifai','Ahmed Yesevi'],'Kadirilik adını Abdulkadir Geylani’den alır.']
,['din',3,'Alevilik-Bektaşilikte saz ve semah eşliğinde yapılan toplu ayine ne denir?',['Cem','Sema','Hatim','Vakfe'],'Cem ayini Alevilik-Bektaşiliğin temel ibadetlerindendir.']
,['din',3,'Budizmde kurtuluş hâline ne ad verilir?',['Nirvana','Karma','Samsara','Teslis'],'Nirvana acılardan ve yeniden doğum döngüsünden kurtuluştur.']
,['din',3,'Yahudilikte haftalık dinlenme ve ibadet gününe ne ad verilir?',['Şabat','Paskalya','Noel','Diwali'],'Şabat cumartesi günüdür.']
,['din',4,'Tanrı’nın evreni yaratıp ona müdahale etmediğini ve vahyi reddeden görüş hangisidir?',['Deizm','Teizm','Ateizm','Agnostisizm'],'Deizm yaratıcıyı kabul eder, vahyi reddeder.']
,['din',3,'Tıp alanındaki “el-Kanun” adlı eseriyle tanınan bilgin kimdir?',['İbn Sina','Harezmi','Farabi','İbn Heysem'],'el-Kanun fi’t-Tıb İbn Sina’nındır.']
,['din',4,'Fatih Sultan Mehmet’in İstanbul’da kurduğu medreselere ne ad verilir?',['Sahn-ı Seman','Nizamiye','Beytü’l-Hikme','Darülfünun'],'Sahn-ı Seman fetihten sonra kuruldu.']

,['kim',1,'Periyodik sistemde 8A grubu elementlerine ne ad verilir?',['Soy gazlar','Halojenler','Alkali metaller','Toprak alkali metaller'],'8A grubu kararlı elektron dizilimli soy gazlardır.']
,['kim',2,'Ametal atomları arasında elektronların ortaklaşa kullanılmasıyla oluşan bağa ne denir?',['Kovalent bağ','İyonik bağ','Metalik bağ','Hidrojen bağı'],'H₂O ve CH₄’teki bağlar kovalenttir.']
,['kim',2,'Normal koşullarda 1 mol gaz kaç litre hacim kaplar?',['22,4','11,2','24,5','1'],'0 °C ve 1 atm’de 1 mol gaz 22,4 L’dir.']
,['kim',3,'Proton sayısı aynı, nötron sayısı farklı atomlara ne denir?',['İzotop','İzoton','İzobar','İzomer'],'İzotoplar aynı elementin farklı kütle numaralı atomlarıdır.']
,['kim',3,'Katının doğrudan gaz hâline geçmesine ne denir?',['Süblimleşme','Buharlaşma','Erime','Kırağılaşma'],'Naftalin ve kuru buz süblimleşir.']
,['kim',2,'pH değeri 7’den küçük olan çözeltiler nasıldır?',['Asidik','Bazik','Nötr','Tuzlu'],'25 °C’de pH < 7 asidiktir.']
,['kim',4,'Tepkimenin aktifleşme enerjisini düşürüp hızını artıran maddeye ne denir?',['Katalizör','İnhibitör','Tampon','İndikatör'],'Katalizör ΔH’yi değiştirmez, yalnızca hızı artırır.']
,['kim',3,'–OH fonksiyonel grubu taşıyan organik bileşiklere ne ad verilir?',['Alkol','Eter','Ester','Aldehit'],'Etanol bir alkoldür.']
,['kim',4,'Modern kimyanın kurucusu kabul edilen ve kütlenin korunumunu ortaya koyan bilim insanı kimdir?',['Lavoisier','Dalton','Mendeleyev','Bohr'],'Antoine Lavoisier kütlenin korunumu yasasını ortaya koymuştur.']
,['kim',3,'Metallerin çevreyle tepkimeye girerek aşınmasına ne denir?',['Korozyon','Elektroliz','Galvanizleme','Damıtma'],'Demirin paslanması bir korozyon örneğidir.']
,['biy',1,'Hücrede enerji üreten organel hangisidir?',['Mitokondri','Ribozom','Golgi','Lizozom'],'Oksijenli solunum mitokondride gerçekleşir.']
,['biy',1,'Proteinlerin yapı birimi nedir?',['Amino asit','Glikoz','Nükleotit','Yağ asidi'],'Proteinler amino asitlerden oluşur.']
,['biy',2,'DNA’da adenin bazının karşısına hangi baz gelir?',['Timin','Sitozin','Guanin','Urasil'],'A–T ve G–C eşleşir; urasil RNA’da bulunur.']
,['biy',2,'Sınıflandırmanın en küçük birimi hangisidir?',['Tür','Cins','Aile','Takım'],'En küçük birim türdür.']
,['biy',3,'Kan şekerini düşüren hormon hangisidir?',['İnsülin','Glukagon','Adrenalin','Tiroksin'],'İnsülin pankreastan salgılanır.']
,['biy',3,'Böbreğin yapı ve görev birimi nedir?',['Nefron','Alveol','Nöron','Villus'],'İdrar nefronlarda oluşur.']
,['biy',2,'Bitkilerde suyu kökten yaprağa taşıyan iletim dokusu hangisidir?',['Odun borusu (ksilem)','Soymuk borusu (floem)','Epidermis','Kambiyum'],'Ksilem su ve mineralleri taşır.']
,['biy',4,'Mayoz bölünmede homolog kromozomlar arasında parça değişimine ne denir?',['Krossing over','Mutasyon','Replikasyon','Transkripsiyon'],'Krossing over kalıtsal çeşitliliği artırır.']
,['biy',3,'Fotosentezde açığa çıkan oksijen hangi maddenin parçalanmasından gelir?',['Su','Karbondioksit','Glikoz','Klorofil'],'Işık tepkimelerinde su parçalanır.']
,['biy',4,'Kalıtımın temel ilkelerini bezelyelerle açıklayan bilim insanı kimdir?',['Mendel','Darwin','Morgan','Watson'],'Gregor Mendel kalıtım biliminin kurucusudur.']

,['fiz',1,'Kuvvetin SI birimi nedir?',['Newton','Joule','Watt','Pascal'],'Kuvvet newton (N) ile ölçülür.']
,['fiz',1,'Sesin boşlukta yayılmamasının nedeni nedir?',['Mekanik dalga olması','Elektromanyetik dalga olması','Çok hızlı olması','Enine dalga olması'],'Ses titreşecek madde gerektiren mekanik bir dalgadır.']
,['fiz',2,'Işığın boşluktaki hızı yaklaşık kaç km/s’dir?',['300 000','340','30 000','3 000 000'],'Işık hızı yaklaşık 3·10⁵ km/s’dir.']
,['fiz',2,'Hidrolik fren hangi ilkeye göre çalışır?',['Pascal','Arşimet','Bernoulli','Newton’un 3. yasası'],'Kapalı kaptaki sıvı basıncı her yöne aynen iletir.']
,['fiz',2,'Sıvıya batan cisme etki eden kaldırma kuvvetini açıklayan bilim insanı kimdir?',['Arşimet','Pascal','Torricelli','Galileo'],'Arşimet ilkesi: kaldırma kuvveti yer değiştiren sıvının ağırlığına eşittir.']
,['fiz',1,'Elektrik akımının birimi nedir?',['Amper','Volt','Ohm','Coulomb'],'Akım amperle ölçülür.']
,['fiz',2,'Miyop göz kusuru hangi mercekle düzeltilir?',['Kalın kenarlı','İnce kenarlı','Silindirik','Prizma'],'Miyopta ıraksak (kalın kenarlı) mercek kullanılır.']
,['fiz',3,'Suyun en yoğun olduğu sıcaklık kaç °C’dir?',['+4','0','100','−4'],'Su +4 °C’de en büyük özkütleye sahiptir.']
,['fiz',3,'Açık hava basıncını ilk kez ölçen bilim insanı kimdir?',['Torricelli','Pascal','Newton','Bernoulli'],'Torricelli cıvalı barometre deneyini yaptı.']
,['fiz',2,'Ampermetre devreye nasıl bağlanır?',['Seri','Paralel','Çapraz','Bağlanmaz'],'Akımı ölçmek için ampermetre seri bağlanır.']
,['fiz',3,'Hızı iki katına çıkan bir cismin kinetik enerjisi kaç katına çıkar?',['4','2','8','Değişmez'],'Kinetik enerji hızın karesiyle orantılıdır.']
,['fiz',3,'Fiber optik kablolar hangi optik olaya dayanır?',['Tam yansıma','Kırınım','Dağınık yansıma','Soğurulma'],'Işık kablo içinde tam yansımayla ilerler.']
,['fiz',2,'Temel kuvvetlerden en zayıfı hangisidir?',['Kütle çekim','Elektromanyetik','Güçlü nükleer','Zayıf nükleer'],'Kütle çekimi en zayıf temel kuvvettir.']
,['fiz',3,'Termos şişesinin iç yüzeyinin parlak olması ısının hangi yolla kaybını önler?',['Işıma','İletim','Konveksiyon','Buharlaşma'],'Parlak yüzey ışımayı geri yansıtır.']
,['fiz',4,'Sabit makara hangi kazancı sağlar?',['Yalnız kuvvetin yönünü değiştirir','Kuvveti yarıya indirir','İşten kazanç sağlar','Yoldan kazanç sağlar'],'Sabit makarada kuvvet kazancı 1’dir; yalnızca yön değişir.']
,['fiz',4,'Çukur aynanın odağına konan lambadan çıkan ışınlar aynadan nasıl yansır?',['Asal eksene paralel','Odaktan geçerek','Merkezden geçerek','Dağınık'],'Farlar bu ilkeyle çalışır.']
,['fiz',3,'Sesin inceliği-kalınlığı hangi niceliğe bağlıdır?',['Frekans','Genlik','Hız','Dalga boyunun genliğe oranı'],'Sesin yüksekliği frekansa bağlıdır.']
,['fiz',4,'Bir yayın uzamasının uygulanan kuvvetle doğru orantılı olduğunu ifade eden yasa hangisidir?',['Hooke yasası','Ohm yasası','Pascal ilkesi','Coulomb yasası'],'Dinamometreler Hooke yasasına göre çalışır.']
,['fiz',2,'Bir cismin hareket durumunu korumak istemesine ne denir?',['Eylemsizlik','İvme','Momentum','Tork'],'Newton’un birinci yasası eylemsizlik ilkesidir.']
,['fiz',3,'Paralel bağlı özdeş dirençlerde eşdeğer direnç nasıl değişir?',['Direnç sayısına bölünür','Direnç sayısıyla çarpılır','Değişmez','Sıfır olur'],'n özdeş direnç paralelde R/n olur.']
);