// Fizik pt5 — Basınç, Akışkanlar ve Kaldırma Kuvveti (ek içerik). Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
window.TBILGI.push(
['pt5','Basıncın SI birimi [[pascal (Pa)]]dır; 1 Pa = 1 N/m².',['newton','joule','bar dışı birim'],['Pa']],
['pt5','Aynı ağırlıktaki cisim için temas yüzeyi küçüldükçe katı basıncı [[artar]].',['azalır','değişmez','sıfırlanır'],['büyür']],
['pt5','Kar ayakkabılarının geniş tabanlı olması basıncı [[azaltmak]] içindir.',['artırmak','sabitlemek','sıfırlamak'],['düşürmek']],
['pt5','Bıçak ve iğne uçlarının sivri olması basıncı [[artırmak]] içindir.',['azaltmak','dengelemek','yok etmek'],['yükseltmek']],
['pt5','Katılar üzerine uygulanan kuvveti, sıvılar ise basıncı [[aynen iletir]].',['yarıya indirerek iletir','hiç iletmez','iki katına çıkarır'],['iletir']],
['pt5','Hidrolik fren ve hidrolik kriko [[Pascal ilkesine]] göre çalışır.',['Arşimet ilkesine','Bernoulli ilkesine','Hooke yasasına'],['Pascal']],
['pt5','Hidrolik sistemde küçük pistona uygulanan kuvvet, büyük pistonda [[alanlar oranında büyür]].',['alanlar oranında küçülür','aynı kalır','sıfırlanır'],['F₂/F₁ = A₂/A₁']],
['pt5','Birbirine bağlı kaplarda aynı sıvının serbest yüzeyleri [[aynı yatay seviyede]] bulunur.',['farklı seviyelerde','kabın şekline göre farklı','genişliğe göre farklı'],['bileşik kaplar']],
['pt5','Barajların alt kısmının daha kalın yapılması, sıvı basıncının [[derinlikle artması]] nedeniyledir.',['derinlikle azalması','yüzeyde en büyük olması','sıfır olması'],['derinlik']],
['pt5','Sıvıya batan cisim, batan hacmi kadar sıvının yerini değiştirir ve sıvı cisme [[yukarı yönlü]] kaldırma kuvveti uygular.',['aşağı yönlü','yatay','yönsüz'],['yukarı']],
['pt5','Kaldırma kuvveti [[Fk = V(batan) · d(sıvı) · g]] bağıntısıyla hesaplanır.',['Fk = m · g','Fk = d(cisim) · V · g','Fk = P · A'],['Vdg']],
['pt5','Kaldırma kuvveti cismin özkütlesine değil, [[batan hacmine ve sıvının özkütlesine]] bağlıdır.',['cismin kütlesine','cismin rengine','kabın şekline'],['batan hacim']],
['pt5','Özkütlesi sıvınınkine eşit olan cisim sıvı içinde [[askıda]] kalır.',['yüzer','batar','erir'],['askıda']],
['pt5','Özkütlesi sıvınınkinden büyük olan cisim [[batar]].',['yüzer','askıda kalır','havada kalır'],['dibe çöker']],
['pt5','Yüzen cisimde batan hacmin toplam hacme oranı [[d(cisim) / d(sıvı)]]ye eşittir.',['d(sıvı) / d(cisim)','m / V','g / d'],['oran']],
['pt5','Gemilerin yüzebilmesi gövdelerinin [[ortalama özkütlesinin sudan küçük olmasıyla]] açıklanır.',['demirden yapılmasıyla','ağır olmasıyla','motorla'],['ortalama özkütle']],
['pt5','Denizaltılar tanklarına su alıp boşaltarak [[ortalama özkütlelerini]] değiştirir ve batıp çıkar.',['hacimlerini sıfıra','renklerini','sıcaklıklarını'],['özkütle']],
['pt5','Bir yüzücü tuzlu deniz suyunda tatlı suya göre [[daha kolay yüzer]], çünkü deniz suyunun özkütlesi büyüktür.',['daha zor yüzer','hiç yüzemez','aynı yüzer'],['kolay yüzer']],
['pt5','Gazlar da cisimlere kaldırma kuvveti uygular; sıcak hava balonu bu nedenle [[yükselir]].',['batar','sabit kalır','dağılır'],['yükselir']],
['pt5','Açık hava basıncı deniz seviyesinde yaklaşık [[76 cmHg]]dir.',['10 cmHg','100 cmHg','760 cmHg'],['1 atm']],
['pt5','Açık hava basıncını ölçen araca [[barometre]] denir.',['manometre','dinamometre','termometre'],['barometre']],
['pt5','Kapalı kaplardaki gazların basıncını ölçen araca [[manometre]] denir.',['barometre','higrometre','altimetre'],['manometre']],
['pt5','Pipetle meyve suyu içerken sıvıyı yukarı iten [[açık hava basıncıdır]].',['sıvı basıncı','kaldırma kuvveti','yüzey gerilimi'],['atmosfer basıncı']],
['pt5','Kapalı kaptaki gazın sıcaklığı artırılırsa basıncı [[artar]].',['azalır','değişmez','sıfırlanır'],['büyür']],
['pt5','Akışkanın dar kesitten geçerken hızının artmasına [[süreklilik]] ilkesi denir.',['Pascal','Arşimet','Hooke'],['A·v sabit']],
['pt5','Uçak kanadının üst yüzeyinde hava daha hızlı aktığı için basınç azalır ve [[kaldırma kuvveti]] oluşur.',['sürtünme kuvveti','ağırlık','merkezcil kuvvet'],['kaldırma']],
['pt5','Rüzgârlı havada çatıların uçması, çatı üzerinde hızlı esen havanın [[basıncı düşürmesiyle]] açıklanır.',['basıncı artırmasıyla','ısıtmasıyla','soğutmasıyla'],['Bernoulli']],
['pt5','Hızlı geçen trenin yakınında durmak tehlikelidir; çünkü trenle insan arasındaki hava hızlanır ve basınç [[azalır]].',['artar','değişmez','iki katına çıkar'],['düşer']],
['pt5','Kan basıncını ölçen alet [[tansiyon aleti (sfigmomanometre)]]dir.',['barometre','termometre','ampermetre'],['tansiyon aleti']],
['pt5','Kulak zarı ağrısının uçakta iniş ve kalkışta artması [[dış basıncın hızla değişmesinden]] kaynaklanır.',['sıcaklığın sabit kalmasından','ses dalgasının yokluğundan','kaldırma kuvvetinden'],['basınç değişimi']]
);
const B1=FZ.kap({kaplar:[{x:30,gen:60,sivi:100,ad:'K'},{x:115,gen:60,sivi:100,ad:'L'},{x:200,gen:60,sivi:100,ad:'M'}],noktalar:[[60,90,'X'],[145,120,'Y'],[230,140,'Z']]});
window.TSORU.push(
['pt5',5,'Ağırlığı 600 N olan bir kişi 0,03 m²’lik toplam ayak tabanıyla zemine basıyor. Zemine uyguladığı basınç kaç Pa’dır?',['20000','18','6000','2000','200'],0,'P = F/A = 600 / 0,03 = 20 000 Pa.',20000],
['pt5',6,'Aşağıdakilerden hangisinde basınç azaltılmaya çalışılmıştır?',['Tırların çok tekerlekli olması','Çivinin ucunun sivri yapılması','Bıçağın bilenmesi','Raptiyenin ucunun ince olması','Kramponların dişli olması'],0,'Tekerlek sayısı arttıkça temas yüzeyi büyür, basınç azalır.'],
['pt5',7,'Aynı sıvıyla aynı yüksekliğe kadar doldurulmuş kaplarda X, Y ve Z noktaları gösterilmiştir.'+B1+'Bu noktalardaki sıvı basınçları arasındaki ilişki hangisidir?',['PZ > PY > PX','PX > PY > PZ','PX = PY = PZ','PY > PX > PZ','PZ > PX > PY'],0,'Sıvı basıncı derinliğe bağlıdır; en derindeki Z, en sığdaki X’tir.'],
['pt5',7,'Su yüzeyinden 5 m derinlikteki bir noktada suyun yaptığı basınç kaç Pa’dır? (dsu = 1000 kg/m³, g = 10 m/s²)',['50000','5000','500','200','2000'],0,'P = h·d·g = 5 · 1000 · 10 = 50 000 Pa.',50000],
['pt5',8,'Bir hidrolik krikoda küçük pistonun alanı 10 cm², büyük pistonun alanı 500 cm²’dir. Küçük pistona 40 N uygulanırsa büyük piston kaç N’luk yükü dengeleyebilir?',['2000','200','12500','50','400'],0,'F₂ = F₁ · A₂/A₁ = 40 · 50 = 2000 N.',2000],
['pt5',8,'Hacmi 200 cm³ olan bir cisim tamamen suya batırılıyor. Cisme etki eden kaldırma kuvveti kaç N’dir? (dsu = 1 g/cm³, g = 10 m/s²)',['2','20','0,2','200','1'],0,'Yer değiştiren su 200 g = 0,2 kg; Fk = 0,2 · 10 = 2 N.',2],
['pt5',8,'Özkütlesi 0,6 g/cm³ olan tahta bir blok suda yüzüyor. Bloğun hacminin yüzde kaçı su içindedir? (dsu = 1 g/cm³)',['60','40','100','30','6'],0,'Batan oran = d(cisim)/d(sıvı) = 0,6 ⇒ %60.',60],
['pt5',9,'Aynı cisim sırasıyla tatlı su, tuzlu su ve zeytinyağına bırakılıyor ve üçünde de yüzüyor. Cisme etki eden kaldırma kuvvetleri için ne söylenebilir?',['Üçünde de eşittir.','Tuzlu suda en büyüktür.','Zeytinyağında en büyüktür.','Tatlı suda en küçüktür.','Karşılaştırılamaz.'],0,'Yüzen cisimde kaldırma kuvveti cismin ağırlığına eşittir; batan hacimler farklı olur.'],
['pt5',9,'Demirden yapılmış bir geminin suda yüzebilmesinin temel nedeni aşağıdakilerden hangisidir?',['Gövdenin içi boş olduğu için ortalama özkütlesinin sudan küçük olması','Demirin özkütlesinin sudan küçük olması','Suyun yüzey gerilimi','Geminin motorlu olması','Deniz suyunun sıcak olması'],0,'Gövde içindeki hava nedeniyle geminin ortalama özkütlesi suyunkinden küçüktür.'],
['pt5',9,'I. Uçak kanadının kaldırma kuvveti<br>II. Hidrolik fren<br>III. Rüzgârda şemsiyenin ters dönmesi<br>Yukarıdakilerden hangileri Bernoulli ilkesiyle açıklanır?',['I ve III','Yalnız II','I ve II','II ve III','I, II ve III'],0,'Hidrolik fren Pascal ilkesine; diğer ikisi hızlı akışın basıncı düşürmesine dayanır.'],
['pt5',8,'Bir öğrenci dağın eteğinden zirvesine çıkarken yanındaki barometrenin gösterdiği değer için ne söylenebilir?',['Azalır.','Artar.','Değişmez.','Önce artar sonra azalır.','Sıfır olur.'],0,'Yükseklik arttıkça üstteki hava sütunu azalır; açık hava basıncı düşer.'],
['pt5',10,'Bir cisim havada dinamometreye asıldığında 30 N, tamamen suya batırıldığında 20 N gösteriyor. Cismin hacmi kaç cm³’tür? (dsu = 1 g/cm³, g = 10 m/s²)',['1000','2000','3000','100','500'],0,'Fk = 30 − 20 = 10 N ⇒ yer değiştiren su 1 kg = 1000 cm³ ⇒ V = 1000 cm³.',1000],
['pt5',10,'Yukarıdaki cismin özkütlesi kaç g/cm³’tür?',['3','2','1,5','0,3','30'],0,'Kütle = 30 N / 10 = 3 kg = 3000 g; d = 3000 / 1000 = 3 g/cm³.',3],
['pt5',10,'Musluktan akan suyun aşağıya doğru incelmesi aşağıdakilerden hangisiyle açıklanır?',['Hızı arttıkça kesitin daralması (süreklilik)','Suyun genleşmesi','Yüzey geriliminin artması','Kaldırma kuvveti','Suyun buharlaşması'],0,'Düşen suyun hızı artar; debi sabit kalacağı için kesit alanı küçülür.'],
['pt5',10,'Bir pipetle içecek içerken pipetin içindeki sıvının yükselmesini sağlayan nedir?',['Pipet içindeki basıncın azalıp açık hava basıncının sıvıyı itmesi','Sıvının kaldırma kuvveti','Yüzey gerilimi','Pipetin kılcallığı','Sıvının genleşmesi'],0,'Emme pipet içindeki basıncı düşürür; dışarıdaki açık hava basıncı sıvıyı yukarı iter.'],
['pt5',9,'Su dolu bir kabın içinde askıda duran bir cisme aşağıdakilerden hangisi doğru şekilde uygulanabilir?',['Cismin özkütlesi suyunkine eşittir.','Cismin özkütlesi sudan küçüktür.','Kaldırma kuvveti ağırlıktan büyüktür.','Kaldırma kuvveti sıfırdır.','Cisim mutlaka dibe çökecektir.'],0,'Askıda kalan cisimde özkütleler eşit, kaldırma kuvveti ağırlığa eşittir.']
);
window.OZET.push(['pt5','Basınç ve Kaldırma Kuvveti',['Katı: P = F/A (yüzey küçülünce basınç artar).','Sıvı: P = h·d·g; kabın şeklinden bağımsız. Bileşik kaplarda aynı seviye.','Pascal: kapalı kapta basınç her yöne iletilir (hidrolik: F₂/F₁ = A₂/A₁).','Arşimet: Fk = V(batan)·d(sıvı)·g; yüzen/askıda cisimde Fk = G. Batan oran = d(cisim)/d(sıvı).','Açık hava basıncı 76 cmHg; yükseldikçe azalır. Bernoulli: hız ↑ basınç ↓.'],'Kaldırma kuvveti cismin kütlesine değil, batan hacme bağlıdır.',[[FZ.kap({kaplar:[{x:110,gen:70,sivi:110,ad:'sıvı'}],noktalar:[[145,70,'h₁'],[145,130,'h₂']],yazi:[[60,60,'P küçük'],[60,130,'P büyük']]}),'Derine inildikçe sıvı basıncı artar.']]]);
