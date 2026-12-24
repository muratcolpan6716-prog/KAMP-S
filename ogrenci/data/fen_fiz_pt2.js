// Fizik pt2 — Hareket ve Kuvvet (ek içerik). Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
window.TBILGI.push(
['pt2','Bir cismin seçilen bir referans noktasına göre yerine [[konum]] denir.',['yer değiştirme','sürat','yol'],['konum']],
['pt2','İlk konumdan son konuma çizilen vektöre [[yer değiştirme]] denir.',['alınan yol','sürat','konum'],['yer değiştirme']],
['pt2','Alınan yol skaler, yer değiştirme ise [[vektörel]] bir büyüklüktür.',['skaler','birimsiz','türetilmemiş'],['vektörel']],
['pt2','Başladığı yere geri dönen bir koşucunun yer değiştirmesi [[sıfırdır]].',['parkur uzunluğuna eşittir','iki katıdır','negatif sonsuzdur'],['sıfır']],
['pt2','Toplam yer değiştirmenin toplam zamana oranına [[ortalama hız]] denir.',['ortalama sürat','ivme','anlık hız'],['ortalama hız']],
['pt2','Toplam yolun toplam zamana oranına [[ortalama sürat]] denir.',['ortalama hız','ivme','momentum'],['ortalama sürat']],
['pt2','Eşit zaman aralıklarında eşit yer değiştirme yapan cismin hareketine [[düzgün doğrusal hareket]] denir.',['düzgün hızlanan hareket','serbest düşme','çembersel hareket'],['sabit hızlı hareket']],
['pt2','Sabit hızlı harekette konum-zaman grafiği [[eğik bir doğrudur]].',['yatay bir doğrudur','paraboldür','dikey bir doğrudur'],['doğrusal']],
['pt2','Sabit hızlı harekette hız-zaman grafiği [[zaman eksenine paralel]] bir doğrudur.',['eğik','parabol','dikey'],['yatay']],
['pt2','Hızı düzgün artan cismin hareketine [[düzgün hızlanan hareket]] denir.',['düzgün yavaşlayan hareket','sabit hızlı hareket','durgunluk'],['sabit ivmeli']],
['pt2','Düzgün hızlanan harekette hız-zaman grafiği [[eğimi pozitif bir doğrudur]].',['yatay doğrudur','eğimi negatif doğrudur','çemberdir'],['artan doğru']],
['pt2','Sabit ivmeli harekette son hız [[v = v₀ + a·t]] bağıntısıyla bulunur.',['v = v₀ − t / a','v = a / t','v = v₀ · a · t'],['v0+at']],
['pt2','İvme-zaman grafiğinin altında kalan alan [[hız değişimini]] verir.',['yer değiştirmeyi','konumu','kuvveti'],['Δv']],
['pt2','Hız ve ivme vektörleri zıt yönlü ise cisim [[yavaşlar]].',['hızlanır','sabit hızla gider','durur ve kalır'],['yavaşlar']],
['pt2','Bir cismin hareket durumunu korumak istemesine [[eylemsizlik]] denir.',['ivme','sürtünme','tepki'],['atalet']],
['pt2','Duran otobüs aniden hareket edince yolcuların geriye doğru savrulması [[eylemsizlik]] ile açıklanır.',['etki-tepki','kütle çekimi','sürtünmenin artması'],['eylemsizlik']],
['pt2','Kuvvetin SI birimi [[newton]]dur.',['joule','watt','pascal'],['N']],
['pt2','Bir cisme etki eden kuvvetler dengelenmişse cisim [[dengededir]]; durur ya da sabit hızla hareket eder.',['mutlaka hızlanır','mutlaka yavaşlar','çembersel hareket yapar'],['denge']],
['pt2','Kütlesi sabit bir cisme etki eden net kuvvet iki katına çıkarsa ivmesi [[iki katına çıkar]].',['yarıya iner','dört katına çıkar','değişmez'],['2 kat']],
['pt2','Aynı net kuvvet uygulandığında kütle iki katına çıkarsa ivme [[yarıya iner]].',['iki katına çıkar','değişmez','dört katına çıkar'],['yarı']],
['pt2','Masa üzerinde duran kitaba masanın uyguladığı dik kuvvete [[tepki (normal) kuvveti]] denir.',['sürtünme kuvveti','kütle çekimi','kaldırma kuvveti'],['normal kuvvet']],
['pt2','Etki-tepki kuvvetleri [[farklı cisimlere]] etki ettiği için birbirini dengelemez.',['aynı cisme','hiçbir cisme','yalnız Dünya’ya'],['farklı cisim']],
['pt2','Roketin gazları geriye püskürtüp ileri gitmesi [[etki-tepki]] yasasıyla açıklanır.',['eylemsizlik','yer çekimi','sürtünme'],['Newton 3']],
['pt2','Kinetik sürtünme kuvveti [[fs = k · N]] bağıntısıyla hesaplanır.',['fs = k / N','fs = N / k','fs = k · m · v'],['kN']],
['pt2','Sürtünme katsayısı yüzeylerin [[cinsine ve pürüzlülüğüne]] bağlıdır.',['temas alanına','cismin hızına','cismin rengine'],['yüzey cinsi']],
['pt2','Sürtünme kuvveti cismin yüzeye temas eden [[alanından bağımsızdır]].',['alanıyla doğru orantılıdır','alanıyla ters orantılıdır','alanının karesine bağlıdır'],['alana bağlı değil']],
['pt2','Kış lastikleri ve yollara kum serpilmesi [[sürtünmeyi artırmak]] içindir.',['sürtünmeyi azaltmak','ağırlığı azaltmak','hızı artırmak'],['tutunma']],
['pt2','Makinelerde yağlama yapılması [[sürtünmeyi azaltmak]] içindir.',['sürtünmeyi artırmak','ısıyı artırmak','kütleyi azaltmak'],['aşınmayı önlemek']],
['pt2','Ay’daki yer çekimi ivmesi Dünya’dakinin yaklaşık [[altıda biridir]].',['iki katıdır','onda biridir','aynısıdır'],['1/6']],
['pt2','Yeryüzünden uzaklaştıkça yer çekimi ivmesi [[azalır]].',['artar','değişmez','iki katına çıkar'],['küçülür']],
['pt2','Konum-zaman grafiği zaman eksenine paralel olan cisim [[durmaktadır]].',['sabit hızla gitmektedir','hızlanmaktadır','yavaşlamaktadır'],['duruyor']],
['pt2','Hız-zaman grafiğinde grafiğin zaman ekseninin altına geçmesi cismin [[yön değiştirdiğini]] gösterir.',['durduğunu','hızlandığını kesin olarak','ivmesinin sıfır olduğunu'],['ters yön']],
['pt2','Bir aracın 72 km/h hızı [[20 m/s]]ye eşittir.',['72 m/s','7,2 m/s','2 m/s'],['20']],
['pt2','Dinamometre, yay uzamasının uygulanan kuvvetle [[doğru orantılı]] olması ilkesine göre çalışır.',['ters orantılı','ilgisiz','karesel'],['Hooke']],
['pt2','Doğadaki temel kuvvetlerden elektromanyetik kuvvet, sürtünme ve [[tepki kuvvetinin]] de kaynağıdır.',['kütle çekiminin','nükleer kuvvetin','radyoaktivitenin'],['normal kuvvet']]
);
const H1=FZ.g({x:'t (s)',y:'v (m/s)',xmax:8,ymax:20,xadim:2,yadim:5,cizgiler:[{p:[[0,0],[4,20],[8,20]],r:'#2563eb'}],kesik:[[4,20]]});
const H2=FZ.g({x:'t (s)',y:'x (m)',xmax:6,ymax:30,xadim:2,yadim:10,cizgiler:[{p:[[0,0],[2,20],[4,20],[6,0]],r:'#dc2626'}],kesik:[[2,20],[4,20]]});
const H3=FZ.g({x:'t (s)',y:'v (m/s)',xmax:6,ymax:12,ymin:-6,xadim:2,yadim:6,cizgiler:[{p:[[0,12],[4,0],[6,-6]],r:'#16a34a'}]});
window.TSORU.push(
['pt2',5,'Aşağıdakilerden hangisi vektörel bir büyüklüktür?',['Yer değiştirme','Alınan yol','Sürat','Zaman','Kütle'],0,'Yer değiştirmenin yönü vardır; yol ve sürat skalerdir.'],
['pt2',5,'Bir koşucu 400 m’lik dairesel pisti bir tur koşup başladığı yere dönüyor. Koşucunun yer değiştirmesi ve aldığı yol sırasıyla kaç m’dir?',['0 – 400','400 – 0','400 – 400','200 – 400','0 – 200'],0,'Başlangıca döndüğü için yer değiştirme sıfır, alınan yol 400 m’dir.'],
['pt2',6,'108 km/h hızla giden bir aracın hızı kaç m/s’dir?',['30','108','10,8','36','300'],0,'108 / 3,6 = 30 m/s.',30],
['pt2',6,'Durgun hâlden 2 m/s² sabit ivmeyle hızlanan bir aracın 5 s sonundaki hızı kaç m/s olur?',['10','7','2,5','25','5'],0,'v = a·t = 2 · 5 = 10 m/s.',10],
['pt2',7,'Hız-zaman grafiği verilen cismin 0–8 s aralığındaki yer değiştirmesi kaç m’dir?'+H1,['120','160','80','40','200'],0,'Alan = üçgen (4·20/2 = 40) + dikdörtgen (4·20 = 80) = 120 m.',120],
['pt2',7,'Hız-zaman grafiği verilen cismin 0–4 s aralığındaki ivmesi kaç m/s²dir?'+H1,['5','4','20','10','0'],0,'a = Δv/Δt = 20/4 = 5 m/s². 4–8 s arasında ivme sıfırdır.',5],
['pt2',8,'Konum-zaman grafiği verilen cisimle ilgili aşağıdakilerden hangisi <u>yanlıştır</u>?'+H2,['2–4 s aralığında sabit hızla hareket etmektedir.','0–2 s aralığında hızı 10 m/s’dir.','4–6 s aralığında başlangıç noktasına doğru dönmektedir.','6. saniyede başlangıç noktasındadır.','0–6 s aralığında yer değiştirmesi sıfırdır.'],0,'2–4 s arasında konum değişmediği için cisim durmaktadır.'],
['pt2',8,'Hız-zaman grafiği verilen cisimle ilgili aşağıdakilerden hangisi doğrudur?'+H3,['4. saniyede yön değiştirmiştir.','0–4 s aralığında hızlanmaktadır.','İvmesi sürekli değişmektedir.','6. saniyede başlangıç noktasındadır.','4–6 s aralığında yavaşlamaktadır.'],0,'Hız 4. saniyede sıfır olup işaret değiştirmiştir; cisim yön değiştirmiştir. İvme sabit −3 m/s²dir.'],
['pt2',7,'Sürtünmesiz yatay düzlemde durmakta olan 2 kg ve 3 kg kütleli iki bitişik kutuya yatay 20 N kuvvet uygulanıyor. Sistemin ivmesi kaç m/s²dir?',['4','10','6,7','20','2'],0,'a = F / (m₁ + m₂) = 20 / 5 = 4 m/s².',4],
['pt2',8,'Ağırlığı 50 N olan bir kutu yatay zeminde, kinetik sürtünme katsayısı 0,2 iken sabit hızla çekiliyor. Uygulanan yatay kuvvet kaç N’dir?',['10','50','0','25','2,5'],0,'Sabit hızda net kuvvet sıfır: F = fs = k·N = 0,2 · 50 = 10 N.',10],
['pt2',8,'Masa üzerinde duran bir kitap için “Kitabın ağırlığı ile masanın kitaba uyguladığı tepki kuvveti etki-tepki çiftidir.” yargısı neden yanlıştır?',['İkisi de aynı cisme (kitaba) etki eder.','Büyüklükleri farklıdır.','Yönleri aynıdır.','Tepki kuvveti yoktur.','Ağırlık skalerdir.'],0,'Etki-tepki çiftleri farklı cisimlere etki eder; kitabın ağırlığının tepkisi kitabın Dünya’yı çekmesidir.'],
['pt2',9,'I. Ani fren yapan otobüste yolcuların öne savrulması<br>II. Kürek çeken sandalın ilerlemesi<br>III. Halıyı silkeleyince tozların düşmesi<br>Yukarıdakilerden hangileri eylemsizlikle açıklanır?',['I ve III','Yalnız I','Yalnız II','I ve II','I, II ve III'],0,'Sandalın ilerlemesi etki-tepkiyle açıklanır; diğer ikisi eylemsizliktir.'],
['pt2',9,'Aynı yüzeyde, aynı cinsten yapılmış bir tuğla önce geniş yüzü, sonra dar yüzü üzerinde çekiliyor. Sürtünme kuvvetleri için ne söylenebilir?',['Eşittir.','Geniş yüzde daha büyüktür.','Dar yüzde daha büyüktür.','Geniş yüzde sıfırdır.','Hız artınca iki katına çıkar.'],0,'Sürtünme kuvveti temas alanına bağlı değildir; tepki kuvveti ve yüzey cinsi aynıdır.'],
['pt2',9,'Kütlesi 60 kg olan bir astronotun Ay’daki ağırlığı yaklaşık kaç N’dir? (Dünya’da g = 10 m/s², Ay’da g Dünya’nın 1/6’sı)',['100','600','60','10','360'],0,'g(Ay) ≈ 10/6 m/s²; G = 60 · 10/6 = 100 N.',100],
['pt2',10,'K ve L araçları aynı anda aynı noktadan aynı yöne hareket ediyor. K sabit 10 m/s hızla, L ise durgun hâlden 2 m/s² ivmeyle hareket ediyor. L, K’ye kaçıncı saniyede yetişir?',['10','5','20','2','15'],0,'10t = ½·2·t² ⇒ t = 10 s.',10],
['pt2',10,'Düz bir yolda hareket eden bir cisme etki eden net kuvvet sıfırdır. Bu cisimle ilgili aşağıdakilerden hangisi kesinlikle doğrudur?',['İvmesi sıfırdır.','Durmaktadır.','Hareket etmektedir.','Hızı artmaktadır.','Üzerine hiç kuvvet etki etmemektedir.'],0,'Net kuvvet sıfırsa ivme sıfırdır; cisim duruyor da olabilir, sabit hızla gidiyor da.'],
['pt2',10,'Kütleleri m ve 2m olan X ve Y cisimlerine eşit büyüklükte net kuvvetler uygulanıyor. X’in ivmesi a ise Y’nin ivmesi kaç a olur?',['1/2','2','1','4','1/4'],0,'a = F/m; kütle iki katı olduğunda ivme yarıya iner.']
);
window.OZET.push(['pt2','Hareket ve Kuvvet',['Yol (skaler) ≠ yer değiştirme (vektörel); ortalama hız = Δx/Δt, ortalama sürat = yol/t.','x–t eğimi = hız · v–t eğimi = ivme, v–t alanı = yer değiştirme · a–t alanı = Δv.','Sabit ivmeli: v = v₀ + at, x = v₀t + ½at².','Newton: eylemsizlik · F = m·a · etki-tepki (farklı cisimlere).','Sürtünme fs = k·N; yüzey cinsine bağlı, temas alanına bağlı değil. 1 m/s = 3,6 km/h.'],'v–t grafiği eksenin altına geçerse cisim yön değiştirmiştir.',[[FZ.g({x:'t',y:'v',xmax:6,ymax:12,xadim:2,yadim:4,cizgiler:[{p:[[0,4],[6,4]],r:'#2563eb',ad:'sabit hız'},{p:[[0,0],[6,12]],r:'#dc2626',ad:'hızlanan'}]}),'Hız-zaman grafiğinde eğim ivmeyi, alan yer değiştirmeyi verir.']]]);
