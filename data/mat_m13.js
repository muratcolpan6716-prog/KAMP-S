// Matematik m13 — İşçi, Havuz, Hız ve Hareket Problemleri. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr,gcd}=GENH;
TBILGI.push(
['m13','Bir işi t günde bitiren işçi bir günde işin [[1/t]]’sini yapar.',['t’sini','t/2’sini','2/t’sini'],['1/t kadarını']],
['m13','Birlikte çalışan işçilerin bir günlük iş miktarları [[toplanır]].',['çarpılır','çıkarılır','bölünür'],['toplanır']],
['m13','İşi a ve b günde bitiren iki işçi birlikte işi [[a·b/(a + b)]] günde bitirir.',['(a + b)/2','a + b','a·b'],['ab/(a+b)']],
['m13','Havuzu dolduran musluğun iş miktarı pozitif, boşaltan musluğun iş miktarı [[negatif]] alınır.',['pozitif','sıfır','iki katı'],['eksi']],
['m13','Havuz problemlerinde 1/doldurma − 1/boşaltma ifadesi [[net doldurma hızını]] verir.',['toplam süreyi','havuz hacmini','boşaltma süresini'],['birlikte doldurma hızını']],
['m13','İş = hız (kapasite) × [[süre]] bağıntısı tüm işçi ve havuz problemlerinin temelidir.',['işçi sayısı','yol','alan'],['zaman']],
['m13','Yol = hız × [[zaman]] bağıntısıyla hareket problemleri çözülür.',['ivme','kütle','alan'],['süre']],
['m13','Karşılıklı (birbirine doğru) hareket eden iki aracın karşılaşma süresi = aradaki yol / hızların [[toplamıdır]].',['farkıdır','çarpımıdır','ortalamasıdır'],['toplamı']],
['m13','Aynı yönde hareket eden iki araçtan hızlı olanın yetişme süresi = aradaki yol / hızların [[farkıdır]].',['toplamıdır','çarpımıdır','oranıdır'],['farkı']],
['m13','Ortalama hız = toplam yol / [[toplam zaman]] ile hesaplanır.',['hızların toplamı','hızların ortalaması','ara mesafe'],['toplam süre']],
['m13','Gidişte v₁, dönüşte v₂ hızıyla aynı yol alınırsa ortalama hız [[2v₁v₂/(v₁ + v₂)]] olur.',['(v₁ + v₂)/2','v₁ + v₂','v₁·v₂'],['harmonik ortalama']],
['m13','Ortalama hız, hızların aritmetik ortalamasına genellikle [[eşit değildir]].',['her zaman eşittir','iki katıdır','yarısıdır'],['eşit olmaz']],
['m13','Bir tren bir tünelden geçerken aldığı yol tren boyu + [[tünel boyudur]].',['tren boyudur','tünel boyunun yarısıdır','sıfırdır'],['tünel uzunluğudur']],
['m13','Bir tren bir direğin önünden geçerken yalnızca [[kendi boyu]] kadar yol alır.',['direk boyu','iki katı','sıfır'],['tren uzunluğu']],
['m13','Akıntı yönünde gidişte hız = tekne hızı + [[akıntı hızı]] olur.',['tekne hızı','sıfır','akıntı hızının iki katı'],['akıntının hızı']],
['m13','Akıntıya karşı gidişte hız = tekne hızı − [[akıntı hızı]] olur.',['tekne hızı','sıfır','iki kat akıntı'],['akıntının hızı']],
['m13','Dairesel pistte zıt yönde koşan iki kişi, hızlarının toplamıyla [[pist uzunluğu]] kadar yol aldığında karşılaşır.',['yarım pist','iki pist','sıfır'],['bir tur']],
['m13','Dairesel pistte aynı yönde koşan iki kişiden hızlı olan, diğerine [[bir tur]] fark attığında yanına gelir.',['yarım tur','iki tur','sıfır tur'],['tam tur']],
['m13','Birim dönüşümü: 1 saat = [[60]] dakika = 3600 saniye.',['100','30','24'],['altmış']],
['m13','km/saat cinsinden hız 3,6’ya bölünerek [[m/s]] cinsine çevrilir.',['km/dk','cm/s','m/dk'],['metre/saniye']],
['m13','72 km/saat hız [[20]] m/s’ye eşittir.',['7,2','36','2'],['yirmi']],
['m13','Bir işin bir kısmını bir işçi yapıp kalanını diğeri yaparsa, yapılan iş parçalarının toplamı [[1]]dir.',['0','2','süreler toplamı'],['bir (bütün iş)']],
['m13','Kapasiteleri oranlı işçilerde (biri diğerinin 2 katı hızlı) hızlı olanın süresi diğerinin [[yarısıdır]].',['iki katıdır','aynıdır','dörtte biridir'],['yarısı']],
['m13','Saatte akrep dakikada [[0,5]] derece, yelkovan dakikada 6 derece döner.',['1','6','0,1'],['yarım']],
['m13','Akrep ile yelkovan arasındaki açı her dakikada [[5,5]] derece değişir.',['6','0,5','12'],['beş buçuk']],
['m13','Yürüyen merdiven ve yürüyüş birlikte olduğunda hızlar [[toplanır]].',['çıkarılır','çarpılır','eşitlenir'],['birleşir']],
['m13','Hareket problemlerinde şekil çizmek, yolların ve zamanların [[karşılaştırılmasını]] kolaylaştırır.',['silinmesini','yuvarlanmasını','sıfırlanmasını'],['görülmesini']],
['m13','Farklı zamanlarda yola çıkan araçlarda önce çıkanın aldığı [[yol]] hesaplanır, sonra karşılaşma ya da yetişme formülü uygulanır.',['zaman','hız','alan'],['mesafe']],
['m13','Bir hareketlinin hızı sabitse zaman–yol grafiği [[orijinden geçen doğrudur]].',['paraboldür','yatay doğrudur','dairedir'],['doğrusal']],
['m13','Hız–zaman grafiğinde grafik altındaki alan [[alınan yolu]] verir.',['ivmeyi','hızı','zamanı'],['yer değiştirmeyi']]
);
TSORU.push(
['m13',5,'Ali bir işi tek başına 12 günde, Veli aynı işi tek başına 6 günde bitirebilmektedir. İkisi birlikte bu işi kaç günde bitirir?',['3','4','5','8','9'],1,'1/12 + 1/6 = 3/12 = 1/4 ⇒ 4 gün.',4],
['m13',5,'Saatte 60 km hızla 3 saatte alınan bir yol, saatte 90 km hızla kaç saatte alınır?',['1,5','2','2,5','3','4,5'],1,'Yol 180 km ⇒ 180/90 = 2 saat.',2],
['m13',5,'Boş bir havuzu A musluğu 6 saatte doldurmakta, B musluğu dolu havuzu 12 saatte boşaltmaktadır. Havuz boşken iki musluk birlikte açılırsa havuz kaç saatte dolar?',['4','6','8','10','12'],4,'1/6 − 1/12 = 1/12 ⇒ 12 saat.',12],
['m13',6,'Aynı yolda aynı yöne giden iki araçtan öndeki saatte 40 km, arkadaki saatte 60 km hızla gitmektedir. Aralarında 100 km bulunduğuna göre arkadaki araç öndekine kaç saat sonra yetişir?',['1','2','2,5','4','5'],4,'Hız farkı 20 km/sa ⇒ 100/20 = 5 saat.',5],
['m13',6,'Ali bir işi tek başına 10 günde bitirebilmektedir. Ali 4 gün çalıştıktan sonra ayrılıyor ve kalan işi Veli 9 günde bitiriyor. Veli bu işin tamamını tek başına kaç günde bitirir?',['12','13,5','15','18','20'],2,'Ali 4/10 işi yapar, kalan 6/10’u Veli 9 günde yapar ⇒ tamamı 9·10/6 = 15 gün.',15],
['m13',6,'Bir araç A’dan B’ye saatte 60 km, B’den A’ya saatte 40 km hızla gidip dönüyor. Aracın tüm yolculuktaki ortalama hızı saatte kaç km’dir?',['45','48','50','52','55'],1,'Ortalama hız = 2·60·40/(60 + 40) = 4800/100 = 48 km/sa.',48],
['m13',6+1,'300 m uzunluğundaki bir tren saniyede 20 m hızla 500 m uzunluğundaki bir tünelden tamamen kaç saniyede geçer?',['15','25','30','40','50'],3,'Alınan yol 300 + 500 = 800 m ⇒ 800/20 = 40 s.',40],
['m13',7,'400 m’lik dairesel bir pistte aynı noktadan zıt yönde koşmaya başlayan iki atletin hızları saniyede 3 m ve 5 m’dir. İlk kez kaç saniye sonra karşılaşırlar?',['40','45','50','80','200'],2,'Zıt yön ⇒ hızlar toplanır: 400/(3 + 5) = 50 s.',50],
['m13',8,'A ve B işçileri birlikte bir işi 8 günde bitiriyor. A tek başına aynı işi 12 günde bitirebildiğine göre B tek başına kaç günde bitirir?',['16','18','20','24','30'],3,'1/B = 1/8 − 1/12 = 1/24 ⇒ 24 gün.',24],
['m13',8,'Bir havuzu A musluğu 4 saatte, B musluğu 6 saatte doldurmakta; C musluğu dolu havuzu 12 saatte boşaltmaktadır. Havuz boşken üç musluk birlikte açılırsa havuz kaç saatte dolar?',['2','2,5','3','3,5','4'],2,'1/4 + 1/6 − 1/12 = 3/12 + 2/12 − 1/12 = 4/12 = 1/3 ⇒ 3 saat.',3],
['m13',8,'Bir tekne akıntıya karşı 48 km’yi 4 saatte, akıntı yönünde aynı yolu 2 saatte almaktadır. Akıntının hızı saatte kaç km’dir?',['3','4','5','6','8'],3,'v − a = 12, v + a = 24 ⇒ a = 6 km/sa.',6],
['m13',8,'Aralarında 430 km bulunan A ve B şehirlerinden; A’dan saat 08.00’de saatte 70 km hızla, B’den saat 09.00’da saatte 50 km hızla iki araç birbirine doğru hareket ediyor. Araçlar saat kaçta karşılaşır?',['11.00','11.30','12.00','12.30','13.00'],2,'09.00’a kadar ilk araç 70 km yol alır; kalan 360 km. 360/(70 + 50) = 3 saat ⇒ 12.00.'],
['m13',9,'Bir işçi bir işin 1/3’ünü 4 günde, başka bir işçi aynı işin 1/2’sini 9 günde yapabilmektedir. İki işçi birlikte bu işin tamamını kaç günde bitirir?',['6','6,5','7','7,2','7,5'],3,'Birinci tamamını 12, ikinci 18 günde yapar. 1/12 + 1/18 = 5/36 ⇒ 36/5 = 7,2 gün.',7.2],
['m13',9,'Bir yaya saatte 4 km hızla A noktasından yola çıkıyor. 1 saat sonra aynı noktadan aynı yönde saatte 12 km hızla bir bisikletli yola çıkıyor. Bisikletli yayaya A noktasından kaç km uzaklıkta yetişir?',['4','5','6','8','12'],2,'Yaya 4 km önde; hız farkı 8 km/sa ⇒ 0,5 saatte yetişir. Bisikletli 12·0,5 = 6 km gitmiştir.',6],
['m13',9,'Bir araç bir yolun 1/3’ünü saatte 40 km, kalanını saatte 80 km hızla gidiyor. Aracın bu yoldaki ortalama hızı saatte kaç km’dir?',['50','55','60','64','70'],2,'Yol 3x: süre x/40 + 2x/80 = x/20 ⇒ ortalama 3x ÷ (x/20) = 60 km/sa.',60],
['m13',9,'A ile B bir işi 6 günde, B ile C 10 günde, A ile C ise 7,5 günde bitirmektedir. Üçü birlikte bu işi kaç günde bitirir?',['3','4','5','6','7'],2,'Taraf tarafa toplanır: 2(A + B + C) = 1/6 + 1/10 + 2/15 = 12/30 ⇒ A + B + C = 1/5 ⇒ 5 gün.',5],
['m13',10,'Boş bir havuzu A musluğu 10 saatte, B musluğu 15 saatte doldurmaktadır. İki musluk birlikte açılıyor, 3 saat sonra A kapatılıyor. Havuz, musluklar ilk açıldıktan kaç saat sonra dolar?',['7,5','9','10,5','12','13,5'],2,'3 saatte 3/10 + 3/15 = 1/2 dolar. Kalan 1/2’yi B 7,5 saatte doldurur ⇒ toplam 10,5 saat.',10.5],
['m13',10,'Saat 3.00’ten sonra akrep ile yelkovan ilk kez kaç dakika sonra üst üste gelir?',['15','180/11','16,5','17','200/11'],1,'Başta açı 90°. Açı dakikada 5,5° kapanır ⇒ 90/5,5 = 180/11 dakika.',180/11],
['m13',10,'Bir yürüyen merdivende duran bir kişi yukarı 60 saniyede çıkmaktadır. Merdiven çalışmazken aynı kişi yürüyerek 90 saniyede çıkmaktadır. Merdiven çalışırken kişi de yürürse kaç saniyede çıkar?',['30','36','40','45','75'],1,'1/60 + 1/90 = 5/180 = 1/36 ⇒ 36 s.',36]
);
OZET.push(['m13','İşçi, Havuz, Hız ve Hareket Problemleri',[
 'İş: t günde biten işin 1 günlüğü 1/t; birlikte çalışmada hızlar toplanır. İki kişi: ab/(a + b).',
 'Havuz: dolduran +, boşaltan −. Net hız toplanır; kısmi çalışmada yapılan parçaların toplamı 1.',
 'Hareket: yol = hız × zaman. Karşılaşma: yol/(v₁ + v₂); yetişme: yol/(v₁ − v₂).',
 'Ortalama hız = toplam yol / toplam zaman; gidiş-dönüşte 2v₁v₂/(v₁ + v₂).',
 'Tren: direk → kendi boyu; tünel/köprü → tren + tünel boyu.',
 'Akıntı: yönünde v + a, karşı v − a. Dairesel pist: zıt yön toplam hız, aynı yön hız farkı (1 tur).',
 'Saat: yelkovan 6°/dk, akrep 0,5°/dk; açı 5,5°/dk değişir. Birimler: 1 sa = 60 dk; km/sa ÷ 3,6 = m/s.'],
 'Farklı saatlerde yola çıkanlarda önce erken çıkanın ek yolunu hesapla.',
 [[SK.tablo(['Durum','Formül'],[['Birlikte iş','1/t = 1/a + 1/b'],['Karşılaşma','t = x/(v₁ + v₂)'],['Yetişme','t = x/(v₁ − v₂)'],['Gidiş-dönüş ortalama hız','2v₁v₂/(v₁ + v₂)'],['Tünel','(tren + tünel)/v']]),'Temel formüller']]]);
GEN.ekle({
 m13a:()=>{const a=P([4,6,8,10,12,15,18,20,24,30,36]),b=P([6,8,10,12,15,20,24,30,40,60]);if(a===b)return null;const t=a*b/(a+b);if(!Number.isInteger(t*10))return null;return SN(t,[(a+b)/2,a+b,Math.abs(a-b),t+1],'m13',1,`Bir işi Ayşe tek başına ${a} günde, Elif tek başına ${b} günde bitirebiliyor. İkisi birlikte bu işi kaç günde bitirir?`,`1/${a} + 1/${b} = 1/t ⇒ t = ${a}·${b}/${a+b} = <b>${fmt(t)}</b>.`)},
 m13b:()=>{const a=P([3,4,5,6,8,10,12]),b=P([6,8,10,12,15,20,24,30]);if(b<=a)return null;const t=a*b/(b-a);if(!Number.isInteger(t*10))return null;return SN(t,[a*b/(a+b),b-a,a+b,t*2],'m13',2,`Boş bir havuzu A musluğu ${a} saatte doldurmakta, B musluğu dolu havuzu ${b} saatte boşaltmaktadır. Havuz boşken iki musluk birlikte açılırsa havuz kaç saatte dolar?`,`1/${a} − 1/${b} = 1/t ⇒ t = ${a}·${b}/${b-a} = <b>${fmt(t)}</b>.`)},
 m13c:()=>{const v1=R(4,9)*10,v2=R(v1/10+1,12)*10,t=R(2,6);const x=(v2-v1)*t;return SN(t,[x/(v1+v2),t+1,x/v1,t*2],'m13',1,`Aynı yönde giden iki araçtan öndeki saatte ${v1} km, arkadaki saatte ${v2} km hızla gitmektedir. Aralarında ${x} km bulunduğuna göre arkadaki araç kaç saat sonra yetişir?`,`Hız farkı ${v2-v1} km/sa ⇒ ${x}/${v2-v1} = <b>${t}</b> saat.`)},
 m13d:()=>{const v1=R(4,9)*10,v2=R(3,9)*10,t=R(2,6);const x=(v1+v2)*t;return SN(t,[x/Math.max(v1,v2),t+1,Math.abs(v1-v2)?x/Math.abs(v1-v2):t+3,t-1],'m13',1,`Aralarında ${x} km bulunan iki şehirden aynı anda birbirine doğru saatte ${v1} km ve ${v2} km hızla iki araç yola çıkıyor. Kaç saat sonra karşılaşırlar?`,`Hızlar toplanır: ${x}/(${v1} + ${v2}) = <b>${t}</b> saat.`)},
 m13e:()=>{const L=[[60,40,48],[60,30,40],[90,60,72],[80,120,96],[50,75,60],[40,60,48],[30,70,42],[60,90,72],[45,90,60]];const [a,b,v]=P(L);return SN(v,[(a+b)/2,a+b,v+2,Math.abs(a-b)],'m13',2,`Bir araç A’dan B’ye saatte ${a} km, B’den A’ya saatte ${b} km hızla gidip dönüyor. Tüm yolculuktaki ortalama hızı saatte kaç km’dir?`,`Ortalama hız = 2·${a}·${b}/(${a} + ${b}) = <b>${v}</b> km/sa.`)},
 m13f:()=>{const tr=R(10,40)*10,tu=R(10,60)*10,v=P([10,15,20,25]);const t=(tr+tu)/v;if(!Number.isInteger(t))return null;return SN(t,[tu/v,tr/v,t+5,(tu-tr)/v||t+10],'m13',2,`${tr} m uzunluğundaki bir tren saniyede ${v} m hızla ${tu} m uzunluğundaki bir köprüyü tamamen kaç saniyede geçer?`,`Alınan yol ${tr} + ${tu} = ${tr+tu} m ⇒ ${tr+tu}/${v} = <b>${t}</b> s.`)},
 m13g:()=>{const a=R(2,8),v=R(a+3,20),t1=R(2,5),t2=R(2,6);// downstream (v+a), upstream (v-a)
  const x=(v-a)*t1;const tAkis=x/(v+a);if(!Number.isInteger(tAkis*10))return null;return SN(a,[v,(v+a)/2,a+1,a*2],'m13',3,`Bir tekne akıntıya karşı ${x} km’yi ${t1} saatte, akıntı yönünde aynı yolu ${fmt(tAkis)} saatte almaktadır. Akıntının hızı saatte kaç km’dir?`,`v − a = ${x}/${t1} = ${v-a}, v + a = ${x}/${fmt(tAkis)} = ${v+a} ⇒ a = <b>${a}</b>.`)},
 m13h:()=>{const p=R(10,30),a=P([2,3,4,5]),k=R(4,12)*a;const at=k/a*0+R(2,6);// worker A does 1/a of job? simpler: A alone p days, works d days; B finishes rest in r days -> B alone?
  const d=R(1,p-1);const kalan=(p-d)/p;const r=R(3,20);const B=r/kalan;if(!Number.isInteger(B))return null;return SN(B,[r,B+d,p,B-1],'m13',2,`Ahmet bir işi tek başına ${p} günde bitirebilmektedir. Ahmet ${d} gün çalıştıktan sonra ayrılıyor ve kalan işi Mehmet ${r} günde bitiriyor. Mehmet bu işin tamamını tek başına kaç günde bitirir?`,`Ahmet ${d}/${p} işi yapar; kalan ${fr(p-d,p)}’yi Mehmet ${r} günde yapar ⇒ tamamı ${r} ÷ ${fr(p-d,p)} = <b>${B}</b> gün.`)},
 m13i:()=>{const L=P([200,300,400,500,600]),a=R(2,6),b=R(2,7);if(a===b)return null;const t=L/(a+b);if(!Number.isInteger(t))return null;return SN(t,[L/Math.abs(a-b),t*2,L/a,t+10],'m13',2,`${L} m’lik dairesel bir pistte aynı noktadan zıt yönde koşmaya başlayan iki atletin hızları saniyede ${a} m ve ${b} m’dir. İlk kez kaç saniye sonra karşılaşırlar?`,`Zıt yön ⇒ ${L}/(${a} + ${b}) = <b>${t}</b> s.`)},
 m13j:()=>{const L=P([200,300,400,500,600]),a=R(2,6),b=R(a+1,9);const t=L/(b-a);if(!Number.isInteger(t))return null;return SN(t,[L/(a+b),t/2,L/a,t+20],'m13',3,`${L} m’lik dairesel bir pistte aynı noktadan aynı yönde koşmaya başlayan iki atletin hızları saniyede ${a} m ve ${b} m’dir. Hızlı olan yavaş olana ilk kez kaç saniye sonra tur bindirir?`,`Aynı yön ⇒ bir tur fark: ${L}/(${b} − ${a}) = <b>${t}</b> s.`)},
 m13k:()=>{const a=P([30,40,45,60,90,120]),b=P([60,90,120,180]);if(a===b)return null;const t=a*b/(a+b);if(!Number.isInteger(t))return null;return SN(t,[(a+b)/2,a+b,Math.abs(a-b),t+6],'m13',2,`Bir yürüyen merdivende duran bir kişi yukarı ${a} saniyede çıkmaktadır. Merdiven çalışmazken aynı kişi yürüyerek ${b} saniyede çıkmaktadır. Merdiven çalışırken kişi de yürürse kaç saniyede çıkar?`,`1/${a} + 1/${b} = 1/t ⇒ t = <b>${t}</b> s.`)},
 m13l:()=>{const h=R(1,11),dk=P([0,10,20,30,40,50]);const a=Math.abs(30*h-5.5*dk);const ac=a>180?360-a:a;return SN(ac,[30*h,Math.abs(30*h-6*dk)%360,ac+5,180-ac===ac?ac+10:180-ac],'m13',2,`Saat ${h}.${String(dk).padStart(2,'0')}’da akrep ile yelkovan arasındaki dar ya da geniş açı (180°’den büyük olmayan açı) kaç derecedir?`,`Akrep: ${h}·30 + ${dk}·0,5 = ${fmt(30*h+dk/2)}°, yelkovan: ${dk}·6 = ${dk*6}°. Fark |30·${h} − 5,5·${dk}| = ${fmt(a)}° ⇒ açı <b>${fmt(ac)}°</b>.`,'°')}
});
})();
