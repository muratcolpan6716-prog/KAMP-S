// Matematik m10 — Birinci Dereceden Denklemler ve Doğrusal Fonksiyonlar. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;const g=o=>SK.grafik(o);
TBILGI.push(
['m10','ax + b = 0 (a ≠ 0) biçimindeki eşitliklere [[birinci dereceden bir bilinmeyenli denklem]] denir.',['ikinci dereceden denklem','eşitsizlik','özdeşlik'],['birinci dereceden denklem']],
['m10','ax + b = 0 denkleminin çözümü [[x = −b/a]]dır.',['x = b/a','x = −a/b','x = a − b'],['−b/a']],
['m10','Denklemi sağlayan değerlerin kümesine [[çözüm kümesi]] denir.',['tanım kümesi','değer kümesi','kesişim'],['çözüm kümesi']],
['m10','ax = b denkleminde a = 0 ve b = 0 ise denklemin [[sonsuz çözümü]] vardır.',['tek çözümü','çözümü yoktur','iki çözümü'],['sonsuz sayıda çözümü']],
['m10','ax = b denkleminde a = 0 ve b ≠ 0 ise çözüm kümesi [[boş küme]]dir.',['R','{0}','{b}'],['∅']],
['m10','Bir denklemin her iki tarafına aynı sayı eklenir ya da sıfırdan farklı aynı sayıyla çarpılırsa çözüm kümesi [[değişmez]].',['değişir','boşalır','iki katına çıkar'],['aynı kalır']],
['m10','Kesirli denklemlerde paydalar [[EKOK’ları]] ile çarpılarak kesirden kurtulunur.',['EBOB’ları','toplamları','farkları'],['ortak katları']],
['m10','f(x) = ax + b biçimindeki fonksiyonlara [[doğrusal fonksiyon]] denir.',['karesel fonksiyon','mutlak değer fonksiyonu','sabit polinom'],['doğrusal']],
['m10','Doğrusal fonksiyonun grafiği bir [[doğrudur]].',['paraboldür','çemberdir','V biçimindedir'],['doğru']],
['m10','f(x) = ax + b doğrusunun eğimi [[a]]dır.',['b','−b/a','a + b'],['x’in katsayısı']],
['m10','f(x) = ax + b doğrusunun y eksenini kestiği noktanın ordinatı [[b]]dir.',['a','−b/a','0'],['sabit terim']],
['m10','f(x) = ax + b doğrusunun x eksenini kestiği nokta [[x = −b/a]]dır.',['x = b','x = a','x = b/a'],['−b/a']],
['m10','Eğim, x’teki değişime karşılık y’deki değişimin oranıdır: m = [[Δy/Δx]].',['Δx/Δy','Δx·Δy','Δy − Δx'],['(y₂ − y₁)/(x₂ − x₁)']],
['m10','a > 0 ise f(x) = ax + b fonksiyonu [[artandır]].',['azalandır','sabittir','tanımsızdır'],['artan']],
['m10','a < 0 ise f(x) = ax + b fonksiyonu [[azalandır]].',['artandır','sabittir','periyodiktir'],['azalan']],
['m10','a = 0 ise f(x) = b fonksiyonuna [[sabit fonksiyon]] denir ve grafiği x eksenine paraleldir.',['birim fonksiyon','doğrusal artan','ters fonksiyon'],['sabit']],
['m10','f(x) = x fonksiyonuna [[birim (özdeşlik) fonksiyon]] denir.',['sabit fonksiyon','sıfır fonksiyonu','mutlak değer'],['birim fonksiyon']],
['m10','İki noktası bilinen doğrusal fonksiyon, eğim ve bir nokta kullanılarak [[tek türlü]] belirlenir.',['iki türlü','belirlenemez','sonsuz türlü'],['tek biçimde']],
['m10','Eğimleri eşit olan farklı doğrular birbirine [[paraleldir]].',['diktir','çakışıktır','kesişir'],['paralel']],
['m10','Eğimleri çarpımı −1 olan doğrular birbirine [[diktir]].',['paraleldir','çakışıktır','aynı doğrudur'],['dik']],
['m10','İki doğrusal fonksiyonun grafiklerinin kesiştiği nokta, iki denklemin [[ortak çözümüdür]].',['farkıdır','toplamıdır','eğimidir'],['ortak çözümü']],
['m10','Gerçek hayatta “sabit ücret + birim başına ücret” modelleri [[doğrusal fonksiyonla]] ifade edilir.',['karesel fonksiyonla','üstel fonksiyonla','mutlak değerle'],['doğrusal modelle']],
['m10','Doğrusal modelde sabit terim [[başlangıç değerini]], eğim değişim hızını gösterir.',['eğimi','son değeri','ortalamayı'],['başlangıç miktarını']],
['m10','Bir doğrusal fonksiyon her birim artışta aynı miktarda değiştiği için değişim oranı [[sabittir]].',['artandır','azalandır','sıfırdır her zaman'],['değişmez']],
['m10','f(x) = ax + b fonksiyonunun grafiği ile eksenler arasında kalan üçgenin alanı [[|b|·|b/a|/2]] ile bulunur.',['|a·b|','|a|/2','b²'],['b²/(2|a|)']],
['m10','Birinci dereceden iki bilinmeyenli denklem sistemi [[yok etme]] ya da yerine koyma yöntemiyle çözülür.',['karekök','çarpanlara ayırma','türev'],['yok etme']],
['m10','ax + by = c ve dx + ey = f sisteminde a/d = b/e ≠ c/f ise sistemin [[çözümü yoktur]].',['sonsuz çözümü vardır','tek çözümü vardır','iki çözümü vardır'],['çözüm kümesi boştur']],
['m10','a/d = b/e = c/f ise iki denklem aynı doğruyu belirtir ve sistemin [[sonsuz çözümü]] vardır.',['çözümü yoktur','tek çözümü','iki çözümü'],['sonsuz sayıda çözümü']],
['m10','Bir doğrusal fonksiyonun tanım kümesi sınırlıysa grafiği [[doğru parçası]] olur.',['ışın','tam doğru','parabol'],['doğru parçası']],
['m10','x eksenine paralel doğruların eğimi [[0]]dır.',['1','tanımsız','−1'],['sıfır']],
['m10','y eksenine paralel doğruların eğimi [[tanımsızdır]] ve bu doğrular fonksiyon belirtmez.',['sıfırdır','1’dir','−1’dir'],['tanımlı değildir']]
);
TSORU.push(
['m10',5,'3(x − 2) − 2(x + 1) = 4 denkleminin çözümü kaçtır?',['4','8','10','12','14'],3,'3x − 6 − 2x − 2 = 4 ⇒ x − 8 = 4 ⇒ x = 12.',12],
['m10',5,'x/3 + x/4 = 14 denklemini sağlayan x değeri kaçtır?',['12','18','21','24','28'],3,'Her iki taraf 12 ile çarpılır: 4x + 3x = 168 ⇒ 7x = 168 ⇒ x = 24.',24],
['m10',5,'f(x) = 2x − 3 doğrusal fonksiyonunun grafiğinin y eksenini kestiği noktanın ordinatı kaçtır?',['−3','−3/2','0','3/2','3'],0,'x = 0 için f(0) = −3.',-3],
['m10',6,'f(x) = ax + b doğrusal fonksiyonu için f(1) = 5 ve f(3) = 11 olduğuna göre f(5) kaçtır?',['14','15','16','17','19'],3,'Eğim (11 − 5)/(3 − 1) = 3. f(1) = 3 + b = 5 ⇒ b = 2. f(5) = 15 + 2 = 17.',17],
['m10',6,'Aşağıda doğrusal f fonksiyonunun grafiği verilmiştir.'+g({aralik:[-2,4,-1,7],fonks:[{f:x=>-2*x+4}],nokta:[[0,4,'(0, 4)'],[2,0,'(2, 0)']]})+'Buna göre f(−1) kaçtır?',['2','4','5','6','8'],3,'Eğim (0 − 4)/(2 − 0) = −2, f(x) = −2x + 4 ⇒ f(−1) = 2 + 4 = 6.',6],
['m10',6,'ax + 3 = 2x + b denkleminin sonsuz sayıda çözümü olduğuna göre a + b kaçtır?',['3','4','5','6','7'],2,'Sonsuz çözüm için katsayılar ve sabitler eşit olmalı: a = 2, b = 3 ⇒ a + b = 5.',5],
['m10',7,'(a − 2)x = b + 1 denkleminin çözüm kümesi boş küme olduğuna göre a kaçtır?',['−1','0','1','2','3'],3,'Çözümsüz olması için x’in katsayısı 0, sağ taraf 0’dan farklı olmalı: a = 2 (ve b ≠ −1).',2],
['m10',7,'Bir sayının 3 katının 5 fazlası, aynı sayının 2 katından 12 fazladır. Bu sayı kaçtır?',['5','6','7','8','17'],2,'3x + 5 = 2x + 12 ⇒ x = 7.',7],
['m10',8,'f doğrusal bir fonksiyondur ve f(2x + 1) = 6x − 1 olduğuna göre f(5) kaçtır?',['9','11','13','14','29'],1,'2x + 1 = 5 ⇒ x = 2 ⇒ f(5) = 6·2 − 1 = 11.',11],
['m10',8,'Bir taksi ücreti gidilen yola göre doğrusal olarak değişmektedir. 5 km için 70 TL, 12 km için 140 TL ödenmektedir. 20 km yol için kaç TL ödenir?',['200','210','220','230','280'],2,'Km başına (140 − 70)/(12 − 5) = 10 TL; açılış 70 − 50 = 20 TL. 20 + 10·20 = 220 TL.',220],
['m10',8,'Aşağıda f(x) = x + 1 ve g(x) = −x + 5 fonksiyonlarının grafikleri verilmiştir.'+g({aralik:[-2,6,-1,6],fonks:[{f:x=>x+1,ad:'f',r:'#1d4ed8'},{f:x=>-x+5,ad:'g',r:'#dc2626',adx:4.3}],nokta:[[2,3,'K(a, b)']]})+'Grafiklerin kesim noktası K(a, b) olduğuna göre a + b kaçtır?',['3','4','5','6','7'],2,'x + 1 = −x + 5 ⇒ x = 2, y = 3 ⇒ a + b = 5.',5],
['m10',8,'f(x) = (3 − k)x + 2 fonksiyonu azalan olduğuna göre k’nin alabileceği en küçük tam sayı değeri kaçtır?',['2','3','4','5','6'],2,'Azalan ⇒ eğim negatif: 3 − k < 0 ⇒ k > 3 ⇒ en küçük tam sayı 4.',4],
['m10',8,'(x − 1)/2 − (x + 1)/3 = 1 denkleminin çözümü kaçtır?',['5','7','9','11','13'],3,'6 ile çarp: 3x − 3 − 2x − 2 = 6 ⇒ x = 11.',11],
['m10',9,'Boyu 20 cm olan bir mum saatte 2 cm, boyu 14 cm olan başka bir mum saatte 0,5 cm erimektedir. İki mum aynı anda yakıldığına göre kaç saat sonra boyları eşit olur?',['2','3','4','5','6'],2,'20 − 2t = 14 − 0,5t ⇒ 6 = 1,5t ⇒ t = 4.',4],
['m10',9,'Doğrusal f fonksiyonunun grafiği y eksenini −2’de kesmektedir ve eğimi 3/2’dir. Grafiğin x eksenini kestiği noktanın apsisi kaçtır?',['2/3','1','4/3','3/2','3'],2,'f(x) = (3/2)x − 2 = 0 ⇒ x = 4/3.',4/3],
['m10',9,'f(x) = −3x/2 + 6 fonksiyonunun grafiği ile koordinat eksenleri arasında kalan üçgensel bölgenin alanı kaç birim karedir?',['6','9','12','18','24'],2,'Eksen kesimleri (4, 0) ve (0, 6) ⇒ alan 4·6/2 = 12.',12],
['m10',9,'600 litre su bulunan bir depodan saatte 40 litre su boşaltılmaktadır. Depoda başlangıçtaki suyun 1/4’ü kaç saat sonra kalır?',['9','10,5','11,25','12','15'],2,'Kalan 150 L ⇒ boşalan 450 L ⇒ 450/40 = 11,25 saat.',11.25],
['m10',10,'x ve y pozitif tam sayılardır. 3x + 4y = 48 denklemini sağlayan kaç farklı (x, y) ikilisi vardır?',['2','3','4','5','6'],1,'4y = 48 − 3x ⇒ x, 4’ün katı olmalı: x = 4 ⇒ y = 9; x = 8 ⇒ y = 6; x = 12 ⇒ y = 3; x = 16 ⇒ y = 0 (pozitif değil). 3 ikili.',3],
['m10',10,'f(x) = ax + b doğrusal fonksiyonu için f(1) = 4 ve f(1) + f(2) + … + f(10) = 175 olduğuna göre f(20) kaçtır?',['55','58','61','64','67'],2,'Toplam: a(1 + … + 10) + 10b = 55a + 10b = 175; a + b = 4 ⇒ 55a + 40 − 10a = 175 ⇒ a = 3, b = 1 ⇒ f(20) = 61.',61]
);
OZET.push(['m10','Birinci Dereceden Denklemler ve Doğrusal Fonksiyonlar',[
 'ax + b = 0 ⇒ x = −b/a. ax = b: a ≠ 0 tek çözüm; a = 0, b = 0 sonsuz çözüm; a = 0, b ≠ 0 çözüm yok.',
 'Kesirli denklem: paydaların EKOK’u ile çarp. Problem: bilinmeyene x de, cümleyi denkleme çevir.',
 'Doğrusal fonksiyon f(x) = ax + b: grafiği doğru; a eğim, b y-kesişimi; x-kesişimi −b/a.',
 'Eğim m = (y₂ − y₁)/(x₂ − x₁). a > 0 artan, a < 0 azalan, a = 0 sabit.',
 'Paralel doğrular: eğimler eşit; dik doğrular: eğimler çarpımı −1. Kesişim noktası: iki denklemin ortak çözümü.',
 'Modelleme: toplam = sabit + birim·miktar (taksi, fatura, mum, depo).',
 'Sistemler: a/d = b/e ≠ c/f çözümsüz; a/d = b/e = c/f sonsuz çözüm.'],
 'Grafikten fonksiyon yazarken önce iki noktadan eğimi bul, sonra bir noktayı yerine koy.',
 [[SK.grafik({aralik:[-2,5,-2,6],fonks:[{f:x=>x+1,ad:'a > 0 (artan)'},{f:x=>-x+4,r:'#dc2626',ad:'a < 0',adx:3.6}]}),'Eğimin işaretine göre artan ve azalan doğrusal fonksiyonlar']]]);
GEN.ekle({
 m10a:()=>{const a=R(2,5),b=R(1,4),c=R(1,9),d=R(1,9),x=R(-5,12);if(a===b)return null;const r=a*(x-c)-b*(x+d);return SN(x,[x+1,x-1,-x,r],'m10',1,`${a}(x − ${c}) − ${b}(x + ${d}) = ${fmt(r)} denkleminin çözümü kaçtır?`,`${a}x − ${a*c} − ${b}x − ${b*d} = ${fmt(r)} ⇒ ${a-b}x = ${fmt(r+a*c+b*d)} ⇒ x = <b>${fmt(x)}</b>.`)},
 m10b:()=>{const p=P([2,3,4,5]),q=P([3,4,5,6]);if(p>=q)return null;const L=p*q;const k=R(1,6);const x=L*k;const top=x/p+x/q;return SN(x,[x/2,x+L,top,x-L||x+2*L],'m10',1,`x/${p} + x/${q} = ${top} denklemini sağlayan x değeri kaçtır?`,`${L} ile çarpılır: ${q}x + ${p}x = ${top*L} ⇒ ${p+q}x = ${top*L} ⇒ x = <b>${x}</b>.`)},
 m10c:()=>{const a=R(-4,5),b=R(-9,9),x1=R(-3,2),x2=x1+R(1,4);if(!a)return null;const y1=a*x1+b,y2=a*x2+b,t=R(3,8);return SN(a*t+b,[a*t-b,a*(t+1)+b,y2+a,a+b+t],'m10',2,`f(x) = ax + b doğrusal fonksiyonu için f(${fmt(x1)}) = ${fmt(y1)} ve f(${fmt(x2)}) = ${fmt(y2)} olduğuna göre f(${t}) kaçtır?`,`Eğim (${fmt(y2)} − ${fmt(y1)})/(${fmt(x2)} − ${fmt(x1)}) = ${fmt(a)}, b = ${fmt(b)} ⇒ f(${t}) = <b>${fmt(a*t+b)}</b>.`)},
 m10d:()=>{const m=P([-3,-2,-1,1,2,3]),b=R(-3,4),x0=R(-2,3);if(!b)return null;const p1=[0,b],xk=-b/m;if(!Number.isInteger(xk)||Math.abs(xk)>4)return null;const v=m*x0+b;return SN(v,[-m*x0+b,m*x0-b,v+m,b-x0],'m10',2,`Aşağıda doğrusal f fonksiyonunun grafiği verilmiştir.${g({aralik:[-5,5,-5,7],fonks:[{f:x=>m*x+b}],nokta:[[0,b,`(0, ${fmt(b)})`],[xk,0,`(${fmt(xk)}, 0)`]]})}Buna göre f(${fmt(x0)}) kaçtır?`,`Eğim (0 − ${fmt(b)})/(${fmt(xk)} − 0) = ${fmt(m)}; f(x) = ${fmt(m)}x ${b<0?'− '+(-b):'+ '+b} ⇒ f(${fmt(x0)}) = <b>${fmt(v)}</b>.`)},
 m10e:()=>{const ac=R(10,50),km=P([5,8,10,12,15]);const a=R(3,8),b=R(a+3,a+10),t=R(b+2,b+15);return SN(ac+km*t,[ac+km*t+km,km*t,ac*t,ac+km*b],'m10',2,`Bir kargo şirketinin ücreti paket ağırlığına göre doğrusal değişmektedir. ${a} kg için ${ac+km*a} TL, ${b} kg için ${ac+km*b} TL ödenmektedir. ${t} kg’lık paket için kaç TL ödenir?`,`Kg başına (${ac+km*b} − ${ac+km*a})/(${b} − ${a}) = ${km} TL, sabit ${ac} TL ⇒ ${ac} + ${km}·${t} = <b>${ac+km*t}</b> TL.`)},
 m10f:()=>{const a=R(1,4),b=R(1,6),x=R(1,5);// f(ax+b) = c x + d with f linear: f(t)=k t + m
  const k=R(-4,5),m=R(-6,6);if(!k)return null;const c=k*a,d=k*b+m;const t=a*x+b;return SN(k*t+m,[c*t+d,k*x+m,c*x,k*t-m||9],'m10',3,`f doğrusal bir fonksiyondur ve f(${a===1?'':a}x + ${b}) = ${fmt(c)}x ${d<0?'− '+(-d):'+ '+d} olduğuna göre f(${t}) kaçtır?`,`${a===1?'':a}x + ${b} = ${t} ⇒ x = ${x}. f(${t}) = ${fmt(c)}·${x} ${d<0?'− '+(-d):'+ '+d} = <b>${fmt(k*t+m)}</b>.`)},
 m10g:()=>{const a1=R(1,4),b1=R(-3,5),a2=-R(1,4),x=R(-1,4);const y=a1*x+b1;const b2=y-a2*x;return SN(x+y,[x-y,x*y,y,x],'m10',2,`f(x) = ${a1===1?'':a1}x ${b1<0?'− '+(-b1):'+ '+b1} ve g(x) = ${a2===-1?'−':fmt(a2)}x ${b2<0?'− '+(-b2):'+ '+b2} fonksiyonlarının grafikleri K(a, b) noktasında kesişmektedir. a + b kaçtır?`,`f(x) = g(x) ⇒ x = ${fmt(x)}, y = ${fmt(y)} ⇒ a + b = <b>${fmt(x+y)}</b>.`)},
 m10h:()=>{const h1=R(18,30),v1=P([2,3,4]),v2=P([0.5,1]);const t=R(2,6);const h2=h1-v1*t+v2*t;if(h2<=0||h2>=h1)return null;return SN(t,[t+1,t-1,(h1-h2)/v1,t+2],'m10',3,`Boyu ${h1} cm olan bir mum saatte ${fmt(v1)} cm, boyu ${fmt(h2)} cm olan başka bir mum saatte ${fmt(v2)} cm erimektedir. Mumlar aynı anda yakıldığına göre kaç saat sonra boyları eşit olur?`,`${h1} − ${fmt(v1)}t = ${fmt(h2)} − ${fmt(v2)}t ⇒ ${fmt(h1-h2)} = ${fmt(v1-v2)}t ⇒ t = <b>${t}</b>.`)},
 m10i:()=>{const a=P([1,2,3,4,6]),b=P([2,3,4,6,8,12]);// y=-(b/a)x+b intercepts (a,0),(0,b)
  const v=a*b/2;return SN(v,[a*b,a+b,v+1,v*2+1],'m10',2,`Bir doğru x eksenini ${a}’de, y eksenini ${b}’de kesmektedir. Bu doğru ile koordinat eksenleri arasında kalan üçgensel bölgenin alanı kaç birim karedir?`,`Dik kenarlar ${a} ve ${b} ⇒ alan ${a}·${b}/2 = <b>${fmt(v)}</b>.`)},
 m10j:()=>{const a=R(2,5),b=R(2,5),c=a*b*R(2,5);let n=0;for(let x=1;x<c;x++){const y=(c-a*x)/b;if(Number.isInteger(y)&&y>0)n++}if(n<1)return null;return SN(n,[n+1,n-1,n+2,c/a],'m10',3,`x ve y pozitif tam sayılardır. ${a}x + ${b}y = ${c} denklemini sağlayan kaç farklı (x, y) ikilisi vardır?`,`x değerleri sırayla denenir; y’nin pozitif tam sayı olduğu durumlar sayılır: <b>${n}</b>.`)},
 m10k:()=>{const k=R(2,8);const v=k+1;return SN(v,[k,k-1,-k,v+1],'m10',2,`f(x) = (${k} − m)x + 5 fonksiyonu azalan olduğuna göre m’nin alabileceği en küçük tam sayı değeri kaçtır?`,`Azalan ⇒ ${k} − m < 0 ⇒ m > ${k} ⇒ en küçük tam sayı <b>${v}</b>.`)}
});
})();
