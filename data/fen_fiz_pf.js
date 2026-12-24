// AYT Fizik beşinci tur (pa1-pa10). Bu uygulama için özgün olarak yazılmıştır. g = 10 m/s².
(function(){
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];
const B=(k,c,y)=>window.TBILGI.push([k,c,y,[]]);
[
['Hareket bağıldır; aynı cisim farklı gözlemcilere göre [[farklı hızlarda]] görülebilir.',['her zaman aynı hızda','hiç hareketsiz','sonsuz hızda']],
['Trende oturan yolcu, trene göre [[durgundur]], yere göre hareketlidir.',['hareketlidir','ivmelidir','döner']],
['Vektörlerin toplanmasında [[uç uca ekleme (çokgen)]] yöntemi kullanılabilir.',['çarpma','bölme','türev']],
['Paralelkenar yönteminde bileşke, iki vektörün oluşturduğu paralelkenarın [[köşegenidir]].',['kenarıdır','alanıdır','çevresidir']],
['Bir vektörün büyüklüğü her zaman [[pozitif veya sıfırdır]].',['negatif olabilir','yönlüdür','birimsizdir']],
['Düzgün doğrusal harekette konum-zaman grafiği [[eğimli bir doğrudur]].',['yatay bir doğrudur','paraboldür','çemberdir']],
['Düzgün hızlanan harekette konum-zaman grafiği [[parabol]] biçimindedir.',['doğru','yatay','dikey']],
['Hız-zaman grafiğinde hızın işaret değiştirmesi, cismin [[yön değiştirdiğini]] gösterir.',['durduğunu her zaman','hızlandığını','kütle değiştirdiğini']],
['Aynı anda aynı noktadan zıt yönde başlayan iki aracın arasındaki uzaklık, hızlarının [[toplamı ile zamanın çarpımıdır]].',['farkı ile zamanın çarpımıdır','çarpımıdır','oranıdır']],
['Durgun suya göre hızı v olan kayık, akıntı hızı da v ise akıntıya karşı giderken yere göre [[durur]].',['2v hızla gider','v hızla gider','geri gider']]
].forEach(x=>B('pa1',x[0],x[1]));
[
['Newton’un ikinci yasasına göre aynı kuvvet uygulanan iki cisimden kütlesi büyük olanın ivmesi [[küçüktür]].',['büyüktür','eşittir','sıfırdır']],
['Net kuvvet ile ivme her zaman [[aynı yöndedir]].',['zıt yöndedir','diktir','ilgisizdir']],
['Hızın yönü ile ivmenin yönü [[farklı olabilir]].',['her zaman aynıdır','her zaman zıttır','her zaman diktir']],
['Lastiklerin dişli yapılması [[sürtünmeyi artırmak]] içindir.',['sürtünmeyi azaltmak','ağırlığı azaltmak','hızı sınırlamak']],
['Eğik düzlemde eğim açısı arttıkça cismin kayma ivmesi (sürtünmesiz) [[artar]].',['azalır','değişmez','sıfırlanır']],
['Eğik düzlemde eğim açısı arttıkça yüzeyin tepki kuvveti [[azalır]].',['artar','değişmez','sonsuz olur']],
['Kütle çekim kuvveti her zaman [[çekici]] bir kuvvettir.',['itici','nötr','değişken yönlü']],
['Dinamometre (yaylı kantar) [[kuvveti]] ölçer.',['kütleyi','sıcaklığı','hacmi']]
].forEach(x=>B('pa2',x[0],x[1]));
[
['Atış hareketlerinde yatay ve düşey hareketler [[birbirinden bağımsızdır]].',['birbirine bağlıdır','aynıdır','birbirini yok eder']],
['Uçaktan bırakılan yardım paketi, uçağa göre [[düşey]] bir doğru boyunca düşüyormuş gibi görünür.',['yatay','geriye doğru eğik','yukarı doğru']],
['Uçaktan bırakılan paket, yerdeki gözlemciye göre [[parabolik]] bir yol izler.',['düşey','çembersel','yatay']],
['Düşey atışta cisim 2 s’de tepe noktasına çıkıyorsa atılma hızı [[20 m/s]]’dir.',['10 m/s','40 m/s','5 m/s']],
['Eğik atışta atış açısı 90° olursa hareket [[düşey atış]] olur.',['yatay atış','çembersel hareket','serbest düşme her zaman']],
['Eğik atışta atış açısı 0° olursa (yerden) cisim [[havalanmaz]].',['en uzağa gider','en yükseğe çıkar','çembersel hareket yapar']],
['Su hortumuyla uzağa su fışkırtmak için hortum yaklaşık [[45°]] tutulmalıdır.',['90°','10°','80°']],
['Sporcu uzun atlamada [[yatay hız ve uygun sıçrama açısıyla]] menzilini artırır.',['yalnız kütlesini artırarak','yavaş koşarak','dik sıçrayarak']],
['Yatay atışta yere çarpma açısı, düşey hızın yatay hıza oranının [[arctanjantıdır]].',['toplamıdır','çarpımıdır','farkıdır']]
].forEach(x=>B('pa3',x[0],x[1]));
[
['Kuvvet hareket yönünde ise yapılan iş [[pozitiftir]].',['negatiftir','sıfırdır','tanımsızdır']],
['Bir cismi sabit hızla yukarı kaldıran kuvvetin yaptığı iş [[mgh]] kadardır.',['sıfır','½mv²','mg/h']],
['Güç sabit kalırken iş süresi kısalırsa yapılan iş [[azalır]].',['artar','değişmez','sonsuz olur']],
['Asansör motorunun gücü, yükü [[daha kısa sürede]] kaldırma yeteneğini gösterir.',['daha ağır kaldırma','daha uzun sürede','hiç kaldırmama']],
['Bir sistemde iç kuvvetler momentumu [[değiştirmez]].',['artırır','azaltır','sıfırlar']],
['Tüfek ateşlendiğinde tüfeğin geri tepmesi [[momentumun korunumuyla]] açıklanır.',['enerjinin yok olmasıyla','sürtünmeyle','yer çekimiyle']],
['Esnek olmayan çarpışmada kaybolan kinetik enerji [[ısı, ses ve şekil bozulmasına]] dönüşür.',['tamamen kütleye','momentuma','ışık hızına']],
['Bilardo toplarının çarpışması yaklaşık olarak [[esnek çarpışmaya]] örnektir.',['tamamen esnek olmayan çarpışmaya','patlamaya','füzyona']]
].forEach(x=>B('pa4',x[0],x[1]));
[
['Aynı büyüklükte zıt yönlü ve farklı doğrultulu iki kuvvete [[kuvvet çifti]] denir; cismi döndürür.',['denge kuvveti','sürtünme','tepki kuvveti']],
['Direksiyon çevirmek bir [[kuvvet çifti]] uygulamasıdır.',['öteleme kuvveti','sürtünme kuvveti','kütle çekimi']],
['Yerdeki uzun bir çubuğu bir ucundan kaldırmak, ortasından kaldırmaya göre [[daha az kuvvet]] gerektirir (diğer uç yerde kalarak).',['daha çok kuvvet','aynı kuvvet','hiç kuvvet'],],
['Kaldıraçta destek noktası yüke yaklaştırılırsa gereken kuvvet [[azalır]].',['artar','değişmez','iki katına çıkar']],
['Palanga, sabit ve hareketli makaraların [[birlikte]] kullanıldığı düzenektir.',['ayrı ayrı','hiç','tek başına sabit'],],
['Bisiklette büyük dişliden küçük dişliye zincirle aktarım [[hızdan kazanç]] sağlar.',['kuvvetten kazanç','işten kazanç','enerjiden kazanç']],
['Basit makineler yapılan işi değil, [[kuvveti veya yolu]] değiştirir.',['enerjiyi artırır','işi azaltır','gücü sonsuz yapar']],
['Denge sorularında torklar genellikle [[kuvvetlerden birinin uygulandığı noktaya]] göre alınarak işlem kolaylaştırılır.',['rastgele uzak bir noktaya','her zaman orta noktaya','cisim dışına'],]
].forEach(x=>B('pa5',x[0],x[1]));
[
['İletkenlerde elektronlar [[serbestçe hareket edebilir]].',['hiç hareket edemez','çekirdeğe bağlıdır sıkıca','yok olur']],
['Yalıtkanlarda yükler [[bulundukları yerde kalır]].',['iletken boyunca yayılır','toprağa akar','ışık hızıyla gider']],
['Coulomb sabiti k yaklaşık [[9·10⁹ N·m²/C²]] değerindedir.',['6,67·10⁻¹¹','3·10⁸','1,6·10⁻¹⁹']],
['İki zıt yük arasındaki orta noktada elektrik alan [[sıfır olmaz]] (eşit büyüklükte zıt yükler için).',['sıfırdır','sonsuzdur','yok olur']],
['Eşit ve aynı cins iki yükün tam ortasında bileşke elektrik alan [[sıfırdır]].',['en büyüktür','sonsuzdur','iki kattır']],
['Elektrik potansiyel [[skaler]] bir büyüklüktür.',['vektörel','birimsiz','yönlü']],
['Düzgün elektrik alanda alan çizgileri [[birbirine paralel ve eşit aralıklıdır]].',['kapalı halkalardır','dağınıktır','kesişir']],
['Kondansatör levhaları arasındaki elektrik alan yönü [[pozitif levhadan negatif levhaya]] doğrudur.',['negatiften pozitife','levhalara paralel','yoktur']],
['Kondansatörler fotoğraf makinesi flaşında [[ani enerji boşaltmak]] için kullanılır.',['ışık üretmek doğrudan','ses kaydetmek','soğutma yapmak']]
].forEach(x=>B('pa6',x[0],x[1]));
[
['Manyetik alan çizgileri birbirini [[kesmez]].',['keser','yok eder','iter'],],
['Manyetik alan çizgilerinin sık olduğu yerlerde alan [[daha güçlüdür]].',['daha zayıftır','sıfırdır','yön değiştirir']],
['Elektrik motorunda akım taşıyan bobine manyetik alanda etki eden kuvvetler [[dönme]] oluşturur.',['öteleme','titreşim','ısınma yalnız']],
['Manyetik alanda dik giren elektron ile protonun yörüngeleri [[zıt yönde]] döner.',['aynı yönde','düz','durgun']],
['Manyetik alanda dönen parçacığın yörünge yarıçapı hızla [[artar]].',['azalır','değişmez','sıfırlanır']],
['Kütle spektrometresi, iyonları [[kütle/yük oranlarına]] göre ayırır.',['renklerine','sıcaklıklarına','hacimlerine']],
['Transformatörde ikincil sarım birincilden fazlaysa transformatör [[yükseltici]]dir.',['düşürücü','etkisiz','doğru akım üretir']],
['İdeal transformatörde güç [[korunur]]; birincil ve ikincil güçler eşittir.',['iki katına çıkar','kaybolur','yarıya iner']],
['İndüksiyon ocakları, tencere tabanında [[girdap (Foucault) akımları]] oluşturarak ısıtır.',['statik yük','ses dalgası','nükleer tepkime']]
].forEach(x=>B('pa7',x[0],x[1]));
[
['Düzgün çembersel harekette hız vektörü her an yörüngeye [[teğettir]].',['diktir','merkeze doğrudur','merkezden dışarıdır']],
['Dönme dolapta en alt noktada kişinin görünen ağırlığı [[artar]].',['azalır','sıfırdır','değişmez']],
['Basit sarkacın ipi uzatılırsa frekansı [[azalır]].',['artar','değişmez','sonsuz olur']],
['Saat sarkaçları [[periyodun sabitliği]] ilkesinden yararlanır.',['enerjinin artması','kütlenin azalması','genliğin büyümesi']],
['Basit harmonik harekette uç noktalarda potansiyel enerji [[en büyüktür]].',['sıfırdır','en küçüktür','kinetik enerjiye eşittir her zaman']],
['Uzay istasyonundaki astronotların ağırlıksız görünmesi [[serbest düşme hâlinde]] olmalarındandır.',['yer çekiminin sıfır olmasından','kütlelerinin sıfır olmasından','manyetizmadan']],
['Yerden yükseklik R (Dünya yarıçapı) kadar artarsa yer çekimi ivmesi [[dörtte birine]] iner.',['yarıya','değişmez','iki katına']],
['Kütle çekim sabiti G yaklaşık [[6,67·10⁻¹¹ N·m²/kg²]] değerindedir.',['9·10⁹','3·10⁸','1,6·10⁻¹⁹']]
].forEach(x=>B('pa8',x[0],x[1]));
[
['Ses dalgası, hava moleküllerinin [[sıkışma ve seyrelmesiyle]] yayılır.',['enine titreşimiyle','yer değiştirmesiyle kalıcı','iyonlaşmasıyla']],
['Ekolokasyon, yarasaların [[yansıyan ses dalgalarıyla]] yön bulmasıdır.',['ışıkla','manyetizmayla','kokuyla']],
['Ultrason, insan kulağının duyamayacağı [[yüksek frekanslı]] seslerdir.',['düşük frekanslı','çok gür','elektromanyetik']],
['İnfrases, insan kulağının duyamayacağı [[düşük frekanslı]] seslerdir.',['yüksek frekanslı','ışık','manyetik']],
['Gürültü düzeyi [[desibel (dB)]] ile ölçülür.',['hertz','watt','metre']],
['Havada ses hızı yaklaşık [[340 m/s]]’dir.',['3·10⁸ m/s','34 m/s','3400 m/s']],
['Kırmızıya kayma, kaynağın gözlemciden [[uzaklaştığını]] gösterir.',['yaklaştığını','durduğunu','soğuduğunu']],
['Optik fiber kablolar ışığı [[tam yansıma]] ile iletir.',['kırınım','kutuplanma','soğurma']]
].forEach(x=>B('pa9',x[0],x[1]));
[
['Planck sabiti h yaklaşık [[6,63·10⁻³⁴ J·s]] değerindedir.',['3·10⁸','9·10⁹','6,67·10⁻¹¹']],
['Fotoelektrik olayda eşik frekansı [[metalin türüne]] bağlıdır.',['ışığın şiddetine','süreye','sıcaklığa yalnız']],
['Güneş pilleri ışık enerjisini [[elektrik enerjisine]] dönüştürür.',['ses enerjisine','nükleer enerjiye','kimyasal enerjiye doğrudan']],
['Röntgen (X) ışınları [[yüksek enerjili elektronların]] hedefe çarpmasıyla üretilir.',['ses dalgalarıyla','mıknatısla','sıcak suyla']],
['MR cihazları güçlü [[manyetik alan ve radyo dalgaları]] kullanır.',['X ışınları','gama ışınları','ses dalgaları yalnız']],
['Radyoaktif karbon (C-14) yöntemiyle [[organik kalıntıların yaşı]] belirlenir.',['kayaların rengi','yıldız uzaklığı','deniz derinliği']],
['Yarı ömür, maddenin [[başlangıç miktarından bağımsızdır]].',['başlangıç miktarına bağlıdır','sıcaklıkla değişir','basınçla değişir']],
['Pozitron, elektronun [[karşı parçacığıdır]] (antimaddesi).',['protonun','nötronun','fotonun']],
['Nükleer füzyon için çok [[yüksek sıcaklık ve basınç]] gerekir.',['düşük sıcaklık','vakum ve soğukluk','yalnız ışık']],
['Kütle kusuru, çekirdeği oluşturan parçacıkların toplam kütlesi ile çekirdek kütlesi arasındaki farktır ve [[bağlanma enerjisine]] dönüşür.',['ısıya hiç','sese','ışık hızına']]
].forEach(x=>B('pa10',x[0],x[1]));
window.TSORU.push(
['pa1',9,'Nehrin akıntısı 4 m/s iken, suya göre yine 4 m/s ile akıntının tersine kulaç atan bir yüzücü kıyıdaki gözlemciye göre ne hızla ilerler?',['Sıfır (yerinde kalır)','8 m/s akıntı yönünde','4 m/s akıntıya karşı','Akıntı hızının iki katı','Kendi hızının yarısı'],0,'4 − 4 = 0; yere göre durur.'],
['pa1',10,'Aynı noktadan aynı anda zıt yönde 15 m/s ve 25 m/s hızlarla harekete başlayan iki araç arasındaki uzaklık 10 s sonra kaç m olur?',['400','100','250','150','40'],0,'Bağıl hız 40 m/s; 40·10 = 400 m.'],
['pa1',8,'Konum-zaman grafiği eğimli bir doğru olan cismin hareketi hangisidir?',['Düzgün doğrusal hareket','Düzgün hızlanan hareket','Durgun','Çembersel hareket','Basit harmonik hareket'],0,'Sabit eğim sabit hız demektir.'],
['pa1',9,'Hız-zaman grafiği zaman eksenini kesen bir doğru olan cisim için kesişme anında hangisi doğrudur?',['Cisim anlık olarak durur ve yön değiştirir.','Cisim en hızlıdır.','İvme sıfırdır.','Cisim yok olur.','Kütle değişir.'],0,'Hız sıfırdan geçerek işaret değiştirir.'],
['pa2',8,'Aynı yatay kuvvet uygulanan 2 kg ve 4 kg kütleli cisimlerin ivmeleri oranı (a₁/a₂) kaçtır? (Sürtünme yok.)',['2','1/2','1','4','1/4'],0,'a ∝ 1/m: 4/2 = 2.'],
['pa2',9,'Araba lastiklerinin dişli yapılmasının amacı nedir?',['Sürtünmeyi artırıp kaymayı önlemek','Sürtünmeyi azaltmak','Ağırlığı azaltmak','Hava direncini artırmak','Görünüm için'],0,'Dişler yolla tutunmayı artırır.'],
['pa2',10,'Sürtünmesiz eğik düzlemin eğim açısı artırılırsa cismin ivmesi ve yüzeyin tepki kuvveti nasıl değişir?',['İvme artar, tepki kuvveti azalır.','İkisi de artar.','İkisi de azalır.','İvme azalır, tepki artar.','İkisi de değişmez.'],0,'a = g·sinα artar, N = mg·cosα azalır.'],
['pa2',9,'Dinamometre hangi büyüklüğü ölçer?',['Kuvvet','Kütle','Hacim','Sıcaklık','Basınç'],0,'Yaylı kantar kuvveti (ağırlığı) ölçer.'],
['pa3',8,'Sabit hızla yatay uçan uçaktan bırakılan paket, uçaktaki gözlemciye göre nasıl hareket eder?',['Düşey doğrultuda düşer.','Geriye doğru eğik düşer.','Öne doğru gider.','Yukarı çıkar.','Çembersel döner.'],0,'Paket ile uçağın yatay hızları aynıdır.'],
['pa3',9,'Düşey yukarı atılan cisim 3 s sonra tepe noktasına ulaşıyor. Cisim kaç m yükseğe çıkar?',['45','30','90','15','60'],0,'v₀ = 30 m/s; h = 900/20 = 45 m.'],
['pa3',10,'Aynı hızla 30° ve 60° açılarla yerden atılan iki cismin menzilleri için hangisi doğrudur?',['Eşittir.','30° ile atılanın menzili büyüktür.','60° ile atılanın menzili büyüktür.','30° ile atılanınki iki kattır.','Hesaplanamaz.'],0,'Tümler açılarda menziller eşittir.'],
['pa3',9,'Bahçe hortumuyla en uzağa su ulaştırmak için hortum yatayla hangi açıda tutulmalıdır? (Hava direnci yok.)',['45°','30°','60°','90°','15°'],0,'En büyük menzil 45°’dedir.'],
['pa4',8,'10 kg kütleli cisim sabit hızla 3 m yukarı kaldırılırsa kaldırma kuvvetinin yaptığı iş kaç J’dür?',['300','30','3','100','0'],0,'W = mgh = 10·10·3 = 300 J.'],
['pa4',9,'Tüfek ateşlendiğinde geri tepmesini açıklayan ilke hangisidir?',['Momentumun korunumu','Enerjinin yok olması','Sürtünme','Kütle çekimi','Hooke yasası'],0,'Başlangıçta toplam momentum sıfırdır; mermi ileri, tüfek geri gider.'],
['pa4',10,'Motoru 500 W güçte çalışan vinç 1000 N’luk yükü sabit hızla 10 m yükseğe kaç saniyede çıkarır?',['20','2','50','10','5'],0,'W = 10 000 J; t = 10 000/500 = 20 s.'],
['pa4',9,'Sürtünmeli yatay yolda hareket eden cismin kinetik enerjisi azalıyorsa bu enerji nereye gider?',['Isıya dönüşür.','Kaybolur.','Kütleye dönüşür.','Potansiyel enerjiye dönüşür.','Momentuma dönüşür.'],0,'Sürtünmeyle mekanik enerji ısıya dönüşür.'],
['pa5',8,'Aynı büyüklükte, zıt yönlü ve farklı doğrultulu iki kuvvet bir cisme uygulanırsa cisim ne yapar?',['Döner','Öteleme yapar','Hareketsiz kalır','Hızlanarak ilerler','Kütle kaybeder'],0,'Kuvvet çifti net kuvvet oluşturmaz ama tork oluşturur.'],
['pa5',9,'Hareketli makarayı 3 ip taşıyan bir palangada 600 N’luk yükü dengelemek için kaç N kuvvet gerekir? (Makara ağırlığı önemsiz.)',['200','600','300','1800','100'],0,'Kazanç ip sayısı kadar: 600/3 = 200 N.'],
['pa5',10,'Kaldıraçta destek noktası yüke yaklaştırılırsa hangisi doğrudur?',['Gereken kuvvet azalır, kuvvetin uygulandığı uç daha fazla yol alır.','Gereken kuvvet artar.','İşten kazanç sağlanır.','Kuvvet değişmez.','Yük artar.'],0,'Kuvvet kolu uzar; kuvvetten kazanç yoldan kayıpla sağlanır.'],
['pa5',9,'Basit makineler için hangisi her zaman doğrudur?',['İşten kazanç sağlamazlar.','Kuvvetten kazanç sağlarlar.','Enerji üretirler.','Yoldan kazanç sağlarlar.','Verimleri %100’den büyüktür.'],0,'Basit makineler enerjiyi korur; işten kazanç olmaz.'],
['pa6',8,'Eşit büyüklükte ve aynı cins iki noktasal yükü birleştiren doğrunun tam ortasında elektrik alan kaçtır?',['Sıfır','En büyük değerde','Tek yükün alanının iki katı','Sonsuz','Tek yükün alanının yarısı'],0,'Alanlar eşit ve zıt yönlüdür, birbirini yok eder.'],
['pa6',9,'Aşağıdakilerden hangisi skaler bir büyüklüktür?',['Elektrik potansiyel','Elektrik alan','Elektriksel kuvvet','Manyetik alan','İvme'],0,'Potansiyelin yönü yoktur.'],
['pa6',10,'İki noktasal yük arasındaki uzaklık yarıya indirilip yüklerden biri iki katına çıkarılırsa kuvvet kaç katına çıkar?',['8','4','2','16','1'],0,'2 × 4 = 8 kat.'],
['pa6',9,'Elektronun yükünün büyüklüğü yaklaşık kaç coulomb’dur?',['1,6·10⁻¹⁹','9·10⁹','6,02·10²³','1','3·10⁸'],0,'Temel yük 1,6·10⁻¹⁹ C’dur.'],
['pa7',8,'İdeal bir yükseltici transformatörde hangisi doğrudur?',['İkincil gerilim büyük, ikincil akım küçüktür.','İkincil gerilim ve akım büyüktür.','Güç artar.','Sarım sayıları eşittir.','Doğru akımla çalışır.'],0,'Güç korunduğu için gerilim artarken akım azalır.'],
['pa7',9,'İndüksiyonlu ocaklarda tencerenin ısınmasının nedeni nedir?',['Tencere tabanında oluşan girdap akımları','Ocaktan çıkan alev','Kızılötesi lambalar','Mikrodalgalar','Ses dalgaları'],0,'Değişken manyetik alan metal tabanda akım oluşturur.'],
['pa7',10,'Aynı manyetik alana aynı hızla dik giren proton ve elektron için hangisi doğrudur?',['Zıt yönlerde dönerler; elektronun yörünge yarıçapı daha küçüktür.','Aynı yönde dönerler.','Yarıçapları eşittir.','Proton düz gider.','Elektron durur.'],0,'Zıt yükler zıt yönde sapar; r = mv/qB, elektronun kütlesi küçük.'],
['pa7',9,'Mıknatısın manyetik alanının en güçlü olduğu bölge neresidir?',['Kutuplar','Orta kısım','Yüzeyin her yeri eşit','Mıknatısın içi hiç','Mıknatıstan çok uzak noktalar'],0,'Alan çizgileri kutuplarda yoğunlaşır.'],
['pa8',8,'Dönme dolabın en alt noktasında yolcunun görünen ağırlığı için hangisi doğrudur?',['Gerçek ağırlığından büyüktür.','Gerçek ağırlığından küçüktür.','Sıfırdır.','Gerçek ağırlığına eşittir.','Negatiftir.'],0,'Merkezcil ivme yukarı olduğundan N = mg + mv²/r.'],
['pa8',9,'Uzay istasyonundaki astronotların ağırlıksız hissetmelerinin nedeni nedir?',['İstasyonla birlikte sürekli serbest düşme hâlinde olmaları','Orada yer çekiminin hiç olmaması','Kütlelerinin sıfırlanması','Manyetik alan','Havanın olmaması'],0,'İstasyon ve astronot aynı ivmeyle Dünya’ya doğru düşer.'],
['pa8',10,'Yerden Dünya yarıçapı kadar yükseklikteki bir noktada yer çekimi ivmesi yaklaşık kaç m/s² olur?',['2,5','5','10','20','1'],0,'Uzaklık iki katına çıkınca g dörtte birine iner.'],
['pa8',9,'İpe bağlı dönen taşın ipi koparsa taş hangi doğrultuda gider?',['Kopma anındaki teğet doğrultuda','Merkeze doğru','Merkezden dışarı radyal','Düşey yukarı','Geriye'],0,'Eylemsizlik nedeniyle anlık hız doğrultusunda gider.'],
['pa9',8,'Yarasaların karanlıkta yön bulmasını sağlayan olay hangisidir?',['Ekolokasyon (sesin yansıması)','Fotoelektrik olay','Kırınım','Manyetik alan','Kızılötesi görme'],0,'Yarasalar ultrason yayar, yankıyı algılar.'],
['pa9',9,'Şimşeğin gök gürültüsünden önce algılanmasının nedeni nedir?',['Işığın sesten çok daha hızlı olması','Sesin daha hızlı olması','Gözün kulaktan iyi çalışması','Sesin yansıması','Işığın kırılması'],0,'Işık yaklaşık 3·10⁸ m/s, ses 340 m/s hızla yayılır.'],
['pa9',10,'Optik fiberlerde ışığın kayıpsız iletilmesini sağlayan olay hangisidir?',['Tam yansıma','Kırınım','Kutuplanma','Girişim','Soğurma'],0,'Işık sınır açısından büyük açıyla gelince tamamen yansır.'],
['pa9',9,'Uzak bir galaksinin ışığında kırmızıya kayma gözlenmesi neyi gösterir?',['Galaksinin bizden uzaklaştığını','Galaksinin yaklaştığını','Galaksinin soğuduğunu','Galaksinin durduğunu','Işık hızının değiştiğini'],0,'Doppler etkisiyle dalga boyu uzar.'],
['pa10',8,'C-14 yöntemiyle aşağıdakilerden hangisinin yaşı belirlenebilir?',['Ağaç kalıntısı','Granit kaya','Demir külçe','Deniz suyu','Kum'],0,'Karbon-14 yöntemi organik kalıntılarda kullanılır.'],
['pa10',9,'Güneş pillerinin çalışma ilkesi hangisine dayanır?',['Fotoelektrik etki (fotovoltaik)','Füzyon','Elektromanyetik indüksiyon','Kimyasal yanma','Ses dalgaları'],0,'Işık yarı iletkende elektron hareketine yol açar.'],
['pa10',10,'Yarı ömrü 8 gün olan bir maddenin 64 g’ından kaç gün sonra 4 g kalır?',['32','24','16','40','8'],0,'64 → 32 → 16 → 8 → 4: 4 yarı ömür = 32 gün.'],
['pa10',9,'Elektronun karşı parçacığı hangisidir?',['Pozitron','Proton','Nötron','Foton','Nötrino'],0,'Pozitron elektronla aynı kütleli, zıt yüklüdür.']
);
})();
