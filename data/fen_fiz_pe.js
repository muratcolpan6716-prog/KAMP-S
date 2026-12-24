// AYT Fizik dördüncü tur (pa1-pa10). Bu uygulama için özgün olarak yazılmıştır. g = 10 m/s².
(function(){
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];
const B=(k,c,y)=>window.TBILGI.push([k,c,y,[]]);
[
['Konum zamanla değişiyorsa cisim [[harekete]] sahiptir; hareket her zaman bir referansa göre tanımlanır.',['dengeye','kütleye','yüke']],
['Ortalama hız, toplam yer değiştirmenin [[toplam süreye]] oranıdır.',['toplam yola','kütleye','ivmeye']],
['Hız-zaman grafiğinin eğimi [[ivmeyi]] verir.',['konumu','kuvveti','enerjiyi']],
['Hız-zaman grafiğinin altında kalan alan [[yer değiştirmeyi]] verir.',['ivmeyi','kuvveti','gücü']],
['Düzgün hızlanan harekette son hız [[v = v₀ + a·t]] bağıntısıyla bulunur.',['v = v₀ − t','v = a/t','v = v₀·a·t']],
['Düzgün hızlanan harekette yer değiştirme [[x = v₀t + ½at²]] bağıntısıyla bulunur.',['x = at','x = v₀/t','x = ½v₀t²']],
['Hızı sabit olan cismin ivmesi [[sıfırdır]].',['sabit ve sıfırdan büyüktür','sürekli artar','g’ye eşittir']],
['Yavaşlayan harekette ivme ile hız [[zıt yönlüdür]].',['aynı yönlüdür','diktir','ilgisizdir']]
].forEach(x=>B('pa1',x[0],x[1]));
[
['Kuvvetin SI birimi [[newton (N)]]dur; 1 N = 1 kg·m/s².',['joule','watt','pascal']],
['Bir cismin hareket durumunu değiştirmeye karşı gösterdiği direnç [[eylemsizlik]] olarak adlandırılır ve kütleyle ölçülür.',['sürtünme','ağırlık','momentum']],
['Otobüs aniden fren yaptığında yolcuların öne savrulması [[eylemsizlikle]] açıklanır.',['sürtünmeyle','yer çekimiyle','manyetizmayla']],
['Masada duran kitaba etki eden net kuvvet [[sıfırdır]].',['ağırlığına eşittir','iki katıdır','yukarı yönlüdür']],
['Sürtünme kuvveti her zaman cismin hareketine veya hareket eğilimine [[zıt yöndedir]].',['aynı yöndedir','diktir','yukarı yöndedir']],
['Sürtünme katsayısı yüzeylerin [[cinsine]] bağlıdır, birimsizdir.',['alanına','hızına','kütleye']],
['Yatay düzlemde F kuvvetiyle itilen ve sabit hızla giden cisimde sürtünme kuvveti [[F’ye eşittir]].',['sıfırdır','F’nin iki katıdır','F’den büyüktür']],
['Paraşütçü açılan paraşütle [[hava direncini artırarak]] yavaşlar.',['ağırlığını artırarak','kütlesini azaltarak','yer çekimini değiştirerek']],
['Kütlesi m olan cismin ağırlığı [[G = m·g]] ile bulunur.',['G = m/g','G = g/m','G = m + g']],
['Makaralı sistemlerde ip kütlesiz ve sürtünmesizse ipin her noktasındaki gerilme [[eşittir]].',['farklıdır','sıfırdır','sürekli artar']]
].forEach(x=>B('pa2',x[0],x[1]));
[
['Atış hareketlerinde hava direnci önemsenmezse cisme yalnızca [[yer çekimi kuvveti]] etki eder.',['sürtünme kuvveti','tepki kuvveti','manyetik kuvvet']],
['Yatay atışta atış hızı iki katına çıkarılırsa menzil [[iki katına]] çıkar.',['dört katına','yarıya','değişmez']],
['Düşey aşağı atılan cismin hızı [[v = v₀ + g·t]] bağıntısıyla artar.',['v = v₀ − g·t','v = g/t','v = v₀/g']],
['Düşey yukarı atılan cismin hızı [[v = v₀ − g·t]] bağıntısıyla azalır.',['v = v₀ + g·t','v = gt²','v = v₀·g']],
['Eğik atışta menzil [[v₀²·sin2θ/g]] bağıntısıyla bulunur.',['v₀²/g·cosθ','v₀·sinθ/g','2v₀/g']],
['Eğik atışta tepe noktasında cismin hızı [[yatay hız bileşenine]] eşittir.',['sıfıra','ilk hıza','düşey bileşene']],
['Eğik atışta aynı yükseklikteki iki noktada cismin hız büyüklükleri [[eşittir]].',['farklıdır','sıfırdır','iki kattır']],
['Hava direnci cismin hızı ve [[kesit alanı]] arttıkça artar.',['kütlesi azaldıkça','rengi koyulaştıkça','yüksekliği arttıkça']]
].forEach(x=>B('pa3',x[0],x[1]));
[
['Serbest düşen cismin potansiyel enerjisi [[kinetik enerjiye]] dönüşür.',['ısıya tamamen','kütleye','elektriğe']],
['Yatay düzlemde hareket eden cisme etki eden ağırlık kuvveti [[iş yapmaz]].',['pozitif iş yapar','negatif iş yapar','en büyük işi yapar']],
['Momentumun SI birimi [[kg·m/s]]dir.',['N/m','J/s','kg/m']],
['İtme ile momentum değişiminin birimi [[aynıdır]] (N·s = kg·m/s).',['farklıdır','tersidir','karesidir']],
['Duvara çarpıp aynı hızla geri dönen topun momentum değişimi [[2mv]] kadardır.',['sıfır','mv','mv/2']],
['Esnek çarpışmada eşit kütleli cisimlerden duran cisme çarpan cisim [[durur]], diğeri onun hızıyla gider.',['geri döner','yapışır','hızlanır']]
].forEach(x=>B('pa4',x[0],x[1]));
[
['Aynı noktaya etki eden kuvvetlerin bileşkesi sıfırsa cisim [[öteleme dengesindedir]].',['dönme hareketi yapar','ivmelenir','yalnız döner']],
['Çubuğu bir noktadan asarak dengelemek için asma noktası [[ağırlık merkezi]] olmalıdır.',['bir uç','dörtte bir','herhangi bir nokta']],
['Bileşik cisimlerin ağırlık merkezi, parçaların ağırlık merkezlerinin [[ağırlıklarla orantılı ortalamasıdır]].',['basit ortalamasıdır','toplamıdır','farkıdır']],
['Bir levhadan parça kesilirse ağırlık merkezi kesilen parçanın [[ters yönüne]] kayar.',['aynı yönüne','merkezine','dışına']],
['Kararlı dengede cisim hafifçe itildiğinde [[eski konumuna döner]].',['devrilir','yeni konumda kalır','hızlanır']],
['Kararsız dengede cisim hafifçe itildiğinde [[devrilir]].',['eski konumuna döner','yerinde kalır','yükselir']],
['Farksız (nötr) dengede itilen cisim [[yeni konumunda dengede kalır]]; yuvarlanan küre gibi.',['devrilir','eski yerine döner','havalanır']],
['Makas, pense ve tahterevalli [[birinci sınıf kaldıraç]] örnekleridir; destek ortadadır.',['ikinci sınıf','üçüncü sınıf','makara']],
['El arabası ve ceviz kıracağı [[ikinci sınıf kaldıraç]] örnekleridir; yük ortadadır.',['birinci sınıf','üçüncü sınıf','çıkrık']],
['Cımbız ve maşa [[üçüncü sınıf kaldıraç]] örnekleridir; kuvvet ortadadır.',['birinci sınıf','ikinci sınıf','vida']],
['Vida, sarmal biçiminde sarılmış bir [[eğik düzlemdir]].',['makaradır','kaldıraçtır','çıkrıktır']],
['Basit makinelerde sürtünme varsa verim [[%100’den küçüktür]].',['%100’dür','%100’den büyüktür','sıfırdır'],]
].forEach(x=>B('pa5',x[0],x[1]));
[
['Elektroskobun yaprakları [[aynı cins yükle]] yüklendiğinde açılır.',['zıt yükle','yüksüz kalınca','topraklanınca']],
['Elektrik alan içinde hareket ettirilen yüke yapılan iş, potansiyel farkı ile [[yükün çarpımına]] eşittir.',['yükün karesine','uzaklığa','süreye']],
['Eş potansiyel yüzeyler elektrik alan çizgilerine [[diktir]].',['paraleldir','zıttır','teğettir']],
['Yüklü parçacık düzgün elektrik alanında [[sabit ivmeli]] hareket yapar.',['sabit hızlı','çembersel','duran']],
['Katot ışın tüpünde elektronlar [[elektrik alanla hızlandırılır]].',['manyetik alanla durdurulur','ısıyla soğutulur','sesle yönlendirilir']]
].forEach(x=>B('pa6',x[0],x[1]));
[
['Pusula iğnesi küçük bir [[mıknatıstır]].',['iletkendir','yalıtkandır','kondansatördür']],
['Manyetik alandaki akım taşıyan tele etki eden kuvvet [[F = B·I·L]] ile bulunur (dik durumda).',['F = B/I·L','F = I/B','F = BL/I']],
['Bobindeki sarım sayısı artırılırsa oluşan manyetik alan [[artar]].',['azalır','değişmez','sıfırlanır']],
['Elektrik zili, hoparlör ve vinçler [[elektromıknatıs]] ilkesiyle çalışır.',['fotoelektrik','füzyon','kırınım']],
['Jeneratör [[elektromanyetik indüksiyon]] ilkesiyle elektrik üretir.',['fotoelektrik olay','füzyon','kırınım']],
['Alternatif akımda akımın yönü ve büyüklüğü [[periyodik olarak değişir]].',['sabit kalır','hiç değişmez','sürekli artar']],
['Kapalı bir devrede manyetik akı değişmiyorsa indüksiyon akımı [[oluşmaz]].',['en büyüktür','sürekli artar','iki katına çıkar']],
['Öz-indüksiyon, bobindeki akım değişiminin [[kendi üzerinde]] emk oluşturmasıdır.',['başka devrede','toprakta','kondansatörde']]
].forEach(x=>B('pa7',x[0],x[1]));
[
['Merkezcil kuvvet ayrı bir kuvvet değildir; [[çembersel hareketi sağlayan net kuvvettir]].',['sürtünmeye zıt kuvvettir','her zaman yer çekimidir','merkezkaç kuvvetidir']],
['Çamaşır makinesinin sıkma programında su, [[eylemsizlik]] nedeniyle delikten dışarı çıkar.',['merkezcil kuvvet artışı','manyetizma','kaldırma kuvveti']],
['Basit harmonik harekette ivme, uzanımla [[doğru orantılı ve zıt yönlüdür]].',['ters orantılıdır','aynı yönlüdür','ilişkisizdir']],
['Basit sarkacın periyodu yer çekimi ivmesi arttıkça [[azalır]].',['artar','değişmez','sonsuz olur']],
['Ay’a götürülen basit sarkacın periyodu [[artar]].',['azalır','değişmez','sıfırlanır']],
['Yay sabitleri k olan iki özdeş yay paralel bağlanırsa eşdeğer yay sabiti [[2k]] olur.',['k/2','k','k/4']],
['Kütle çekim ivmesi yeryüzünden yukarı çıkıldıkça [[azalır]].',['artar','değişmez','sonsuz olur']],
['Kepler’in üçüncü yasasına göre periyodun karesi, yörünge yarı büyük eksen uzunluğunun [[küpüyle orantılıdır]].',['karesiyle orantılıdır','kendisiyle orantılıdır','tersiyle orantılıdır']],
['Yerden kaçış hızı, cismin [[kütlesinden bağımsızdır]].',['kütlesiyle artar','kütlesiyle azalır','rengine bağlıdır']]
].forEach(x=>B('pa8',x[0],x[1]));
[
['Dalgalar madde değil [[enerji]] taşır.',['kütle','yük','madde']],
['Periyot, bir tam dalganın oluşması için geçen [[süredir]].',['uzaklıktır','yüksekliktir','hızdır']],
['Dalganın hızı yalnızca [[ortamın özelliklerine]] bağlıdır.',['kaynağın frekansına','genliğe','dalga sayısına']],
['Gerilmiş ipte dalga hızı, ipteki gerilme kuvveti arttıkça [[artar]].',['azalır','değişmez','sıfırlanır']],
['Sabit uçtan yansıyan atma [[ters dönerek]] yansır.',['aynı yönde','hiç','iki kat genlikte'],],
['Serbest uçtan yansıyan atma [[ters dönmeden]] yansır.',['ters dönerek','sönerek','hızlanarak']],
['İki atma karşılaşınca birbirinin içinden geçer ve sonra [[şekillerini koruyarak]] yollarına devam eder.',['yok olur','birleşip durur','yön değiştirir'],],
['Tepe ile çukur üst üste gelince [[yıkıcı girişim]] oluşur.',['yapıcı girişim','kırınım','kırılma']],
['Kırılmada dalga normale [[yaklaşıyorsa]] ikinci ortamda yavaşlamıştır.',['uzaklaşıyorsa','paralel gidiyorsa','yansıyorsa']],
['Gökkuşağı, ışığın su damlalarında [[kırılma ve yansıma]] ile renklerine ayrılmasıyla oluşur.',['kırınım ve kutuplanma','yalnız girişim','Doppler olayı']],
['Radyo, mikrodalga, kızılötesi, görünür ışık, morötesi, X ve gama ışınları [[elektromanyetik spektrumu]] oluşturur.',['ses spektrumunu','mekanik dalgaları','deprem dalgalarını']]
].forEach(x=>B('pa9',x[0],x[1]));
[
['Siyah cisim, üzerine düşen tüm ışımayı [[soğuran]] ideal cisimdir.',['yansıtan','geçiren','kıran']],
['Siyah cismin sıcaklığı arttıkça yaydığı ışımanın en şiddetli dalga boyu [[kısalır]].',['uzar','değişmez','sonsuz olur']],
['Elektron mikroskobu, elektronların [[dalga özelliğinden]] yararlanır.',['yük taşımamasından','kütlesizliğinden','renginden']],
['Atomlar yalnızca belirli enerji düzeylerinde bulunabilir; bu durum enerjinin [[kesikli (kuantumlu)]] olduğunu gösterir.',['sürekli','sonsuz','negatif']],
['Hidrojen atomunun çizgi spektrumu, elektronun [[enerji düzeyleri arasında geçiş]] yapmasıyla oluşur.',['çekirdeğe düşmesiyle','atomdan kopmasıyla','nötrona dönüşmesiyle']],
['Kararsız çekirdeklerin kendiliğinden ışıma yapmasına [[radyoaktivite]] denir.',['fotoelektrik','füzyon','kırınım']],
['Alfa ışınlarının giricilik özelliği [[en azdır]]; bir kâğıtla durdurulabilir.',['en fazladır','sonsuzdur','orta düzeydedir']],
['Gama ışınlarının giricilik özelliği [[en fazladır]]; kalın kurşunla zayıflatılır.',['en azdır','sıfırdır','kâğıtla durdurulur']],
['Nükleer santrallerde enerji [[fisyon]] tepkimesiyle elde edilir.',['füzyon','fotoelektrik olay','yanma']],
['Kütle numarası korunur; çekirdek tepkimelerinde toplam [[nükleon sayısı]] değişmez.',['elektron sayısı her zaman','foton sayısı','molekül sayısı']],
['Standart modele göre proton ve nötronlar daha küçük parçacıklar olan [[kuarklardan]] oluşur.',['elektronlardan','fotonlardan','nötrinolardan']]
].forEach(x=>B('pa10',x[0],x[1]));
window.TSORU.push(
['pa1',8,'Durgun hâlden 2 m/s² ivmeyle düzgün hızlanan araç 5 s’de kaç m yol alır?',['25','10','50','20','5'],0,'x = ½at² = ½·2·25 = 25 m.'],
['pa1',9,'20 m/s hızla giden araç fren yaparak 4 m/s² ivmeyle yavaşlıyor. Araç durana kadar kaç m yol alır?',['50','80','100','25','40'],0,'v² = v₀² − 2ax ⇒ 0 = 400 − 8x ⇒ x = 50 m.'],
['pa1',10,'Hız-zaman grafiğinde 0-4 s arasında hız 0’dan 8 m/s’ye düzgün artıyor, 4-6 s arasında sabit kalıyor. 0-6 s arasında alınan yol kaç m’dir?',['32','48','24','16','40'],0,'Üçgen alan 16 m + dikdörtgen 16 m = 32 m.'],
['pa2',8,'5 kg kütleli cisme aynı doğrultuda zıt yönlü 30 N ve 10 N kuvvet etki ediyor. İvme kaç m/s²’dir?',['4','8','2','6','40'],0,'Net kuvvet 20 N; a = 20/5 = 4 m/s².'],
['pa2',9,'Otobüs aniden hareket ettiğinde ayakta duran yolcuların geriye doğru savrulmasının nedeni nedir?',['Eylemsizlik','Sürtünme','Yer çekimi','Etki-tepki','Merkezcil kuvvet'],0,'Yolcunun gövdesi eski durumunu korumak ister.'],
['pa2',10,'Kütlesi 2 kg olan cisim 1 m uzunluğundaki iple tavana asılıdır. İp 30 N gerilmeye dayanabiliyorsa cisme kazandırılabilecek en büyük yukarı ivme kaç m/s²’dir?',['5','15','10','20','2,5'],0,'T − mg = ma ⇒ 30 − 20 = 2a ⇒ a = 5 m/s².'],
['pa3',8,'Aynı yükseklikten 10 m/s ve 20 m/s hızlarla yatay atılan iki cisimden hangisi önce yere düşer?',['İkisi aynı anda düşer.','10 m/s hızla atılan','20 m/s hızla atılan','Kütlesi büyük olan','Kütlesi küçük olan'],0,'Düşme süresi yalnızca yüksekliğe bağlıdır.'],
['pa3',9,'Yatayla 53° açıyla 50 m/s hızla atılan cismin uçuş süresi kaç s’dir? (sin53° = 0,8)',['8','4','10','5','6'],0,'v_y = 40 m/s; t = 2·40/10 = 8 s.'],
['pa3',10,'Yerden yatayla 45° açıyla 20√2 m/s hızla atılan cismin yatay menzili kaç m’dir?',['80','40','160','20','60'],0,'Menzil = v₀²·sin90°/g = 800/10 = 80 m.'],
['pa4',8,'Sürtünmesiz ortamda 5 m yükseklikten serbest bırakılan sarkacın en alt noktadaki hızı kaç m/s’dir?',['10','5','50','25','20'],0,'v = √(2gh) = √100 = 10 m/s.'],
['pa4',9,'1 kg kütleli top duvara 10 m/s hızla dik çarpıp aynı hızla geri dönüyor. Momentum değişiminin büyüklüğü kaç kg·m/s’dir?',['20','10','0','5','100'],0,'Δp = m(v − (−v)) = 2mv = 20.'],
['pa4',10,'Eşit kütleli iki bilyeden biri 4 m/s hızla duran diğerine merkezî ve esnek çarpıyor. Çarpışmadan sonra bilyelerin hızları ne olur?',['Çarpan durur, diğeri 4 m/s ile gider.','İkisi 2 m/s ile birlikte gider.','Çarpan geri döner, diğeri durur.','İkisi de durur.','İkisi 4 m/s ile gider.'],0,'Eşit kütlelerde esnek çarpışmada hızlar değiş tokuş edilir.'],
['pa5',8,'Ceviz kıracağı hangi sınıf kaldıraçtır?',['İkinci sınıf','Birinci sınıf','Üçüncü sınıf','Makara','Çıkrık'],0,'Destek uçta, yük ortada, kuvvet diğer uçtadır.'],
['pa5',9,'Kararlı dengede bulunan bir cisim için hangisi doğrudur?',['Hafifçe itilince eski konumuna döner.','İtilince devrilir.','Her konumda dengede kalır.','Ağırlık merkezi en yüksektedir.','Destek noktası ağırlık merkezinin altındadır her zaman.'],0,'Kararlı dengede potansiyel enerji en küçüktür.'],
['pa5',10,'Verimi %80 olan bir makine ile 400 J’lük faydalı iş yapmak için kaç J enerji harcanmalıdır?',['500','320','480','400','80'],0,'Harcanan = 400/0,8 = 500 J.'],
['pa6',8,'Yüklü bir cisim nötr bir elektroskoba yaklaştırıldığında (dokunmadan) yapraklar için hangisi doğrudur?',['Açılır','Kapanır','Değişmez','Erir','Önce kapanır sonra açılmaz'],0,'Etki ile yükler ayrışır; yapraklar aynı cins yükle yüklenip açılır.'],
['pa6',9,'İki nokta arasındaki potansiyel farkı 12 V’tur. 3 C’luk yükü bu noktalar arasında taşımak için kaç J iş yapılır?',['36','4','15','9','0,25'],0,'W = q·V = 3·12 = 36 J.'],
['pa6',10,'Yıldırımsavarların sivri uçlu yapılmasının nedeni nedir?',['Sivri uçlarda yük yoğunluğunun fazla olması','Sivri uçların yalıtkan olması','Hava akımını kesmesi','Görüntü için','Rüzgârı yönlendirmesi'],0,'Sivri uçlar yük boşalmasını kolaylaştırır.'],
['pa7',8,'Manyetik alanı 0,5 T olan bölgede alana dik konulan 2 m uzunluğundaki telden 3 A akım geçiyor. Tele etki eden kuvvet kaç N’dur?',['3','6','1,5','12','0,75'],0,'F = BIL = 0,5·3·2 = 3 N.'],
['pa7',9,'Bir mıknatıs ortadan ikiye kesilirse ne olur?',['İki kutuplu iki yeni mıknatıs oluşur.','Biri N, diğeri S kutbu olur.','Mıknatıslık kaybolur.','Parçalar birbirini iter.','Yalnızca biri mıknatıs kalır.'],0,'Manyetik tek kutup elde edilemez.'],
['pa7',10,'Jeneratörde bobinin dönme hızı artırılırsa üretilen gerilim nasıl değişir?',['Artar','Azalır','Değişmez','Sıfırlanır','Ters döner'],0,'Akı değişim hızı arttığı için emk artar.'],
['pa8',8,'Basit sarkaç Ay’a götürülürse periyodu nasıl değişir?',['Artar','Azalır','Değişmez','Sıfırlanır','Yarıya iner'],0,'Ay’da g küçüktür; T = 2π√(L/g) artar.'],
['pa8',9,'Yay sabiti 100 N/m olan iki özdeş yay paralel bağlanıp ucuna 4 kg kütle asılıyor. Yayların uzama miktarı kaç m olur?',['0,2','0,4','0,1','2','0,8'],0,'Eşdeğer k = 200 N/m; x = 40/200 = 0,2 m.'],
['pa8',10,'Bir uydunun yörünge yarıçapı artırılırsa yörünge hızı ve periyodu nasıl değişir?',['Hız azalır, periyot artar.','Hız artar, periyot azalır.','İkisi de artar.','İkisi de azalır.','İkisi de değişmez.'],0,'v = √(GM/r) azalır; T artar.'],
['pa9',8,'Gerilmiş bir ipte oluşturulan atma sabit uçtan yansıdığında ne olur?',['Ters dönerek yansır.','Aynı biçimde yansır.','Yok olur.','Hızlanır.','Frekansı değişir.'],0,'Sabit uçta atma ters döner.'],
['pa9',9,'Uzay boşluğunda çalışan bir alıcı, uzaktaki kaynaktan gelen aşağıdaki dalgalardan hangisini algılayamaz?',['Ses','Kızılötesi','Radyo','Morötesi','Gama'],0,'Ses yayılmak için maddesel ortam ister; öbürleri elektromanyetiktir.'],
['pa9',10,'Su dalgası derin ortamdan sığ ortama geçerken normale yaklaşarak kırılıyor. Bu durumda hangisi doğrudur?',['Dalga yavaşlamış ve dalga boyu kısalmıştır.','Dalga hızlanmıştır.','Frekans azalmıştır.','Dalga boyu uzamıştır.','Genlik iki katına çıkmıştır.'],0,'Normale yaklaşma yavaşlamayı gösterir; frekans sabittir.'],
['pa10',8,'Aşağıdaki ışınlardan hangisinin giricilik özelliği en azdır?',['Alfa','Beta','Gama','X ışını','Nötron'],0,'Alfa parçacıkları büyük ve yüklü olduğu için kolay durdurulur.'],
['pa10',9,'Nükleer santrallerde elektrik üretiminde kullanılan çekirdek tepkimesi hangisidir?',['Fisyon','Füzyon','Alfa bozunması','Fotoelektrik olay','Kimyasal yanma'],0,'Uranyum çekirdeklerinin bölünmesinden enerji elde edilir.'],
['pa10',10,'Hidrojen atomunda elektron n = 3’ten n = 2’ye geçerken ne olur?',['Belirli enerjide foton salınır.','Foton soğurulur.','Atom iyonlaşır.','Çekirdek bozunur.','Enerji değişmez.'],0,'Üst düzeyden alt düzeye geçişte enerji farkı kadar foton yayılır.']
);
})();
