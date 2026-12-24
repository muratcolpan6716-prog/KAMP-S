// Matematik m36 — Türevin Uygulamaları: Artan-Azalan, Ekstremum, Optimizasyon. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;
const pol=cs=>{const n=cs.length-1;let o='';cs.forEach((c,i)=>{const d=n-i;if(!c)return;const ab=Math.abs(c);const co=(ab===1&&d>0)?'':ab;const v=d===0?'':d===1?'x':'x'+['','','²','³','⁴'][d];o+=(o?(c<0?' − ':' + '):(c<0?'−':''))+co+v;});return o||'0'};
const ev=(cs,x)=>cs.reduce((s,c)=>s*x+c,0);
TBILGI.push(
['m36','Bir aralıkta f′(x) > 0 ise f bu aralıkta [[artandır]].',['azalandır','sabittir','süreksizdir'],['artan']],
['m36','Bir aralıkta f′(x) < 0 ise f bu aralıkta [[azalandır]].',['artandır','sabittir','tanımsızdır'],['azalan']],
['m36','Bir aralıkta f′(x) = 0 ise f bu aralıkta [[sabittir]].',['artandır','azalandır','periyodiktir'],['sabit']],
['m36','f′(x) = 0 olan ya da f′’nün tanımsız olduğu iç noktalara [[kritik nokta]] denir.',['büküm noktası','asimptot','kök'],['kritik']],
['m36','f′ bir noktada işaret değiştirerek + dan − ye geçiyorsa o noktada [[yerel maksimum]] vardır.',['yerel minimum','büküm noktası','asimptot'],['yerel en büyük']],
['m36','f′ bir noktada − den + ya geçiyorsa o noktada [[yerel minimum]] vardır.',['yerel maksimum','büküm','süreksizlik'],['yerel en küçük']],
['m36','f′(a) = 0 olup f′ işaret değiştirmiyorsa x = a’da [[ekstremum yoktur]].',['maksimum vardır','minimum vardır','asimptot vardır'],['yerel ekstremum yok']],
['m36','İkinci türev testinde f′(a) = 0 ve f′′(a) < 0 ise x = a’da [[yerel maksimum]] vardır.',['yerel minimum','büküm','süreksizlik'],['maksimum']],
['m36','İkinci türev testinde f′(a) = 0 ve f′′(a) > 0 ise x = a’da [[yerel minimum]] vardır.',['yerel maksimum','büküm','asimptot'],['minimum']],
['m36','f′′(x) > 0 olan aralıkta grafik [[yukarı doğru bükeydir (konkav yukarı)]].',['aşağı doğru bükeydir','doğrusaldır','azalandır'],['dışbükey']],
['m36','f′′(x) < 0 olan aralıkta grafik [[aşağı doğru bükeydir]].',['yukarı doğru bükeydir','artandır','sabittir'],['içbükey']],
['m36','Grafiğin bükeyliğinin değiştiği noktaya [[büküm (dönüm) noktası]] denir.',['kritik nokta','tepe noktası','asimptot'],['dönüm noktası']],
['m36','Kapalı [a, b] aralığında sürekli fonksiyonun mutlak ekstremumları [[kritik noktalarda ya da uç noktalarda]] bulunur.',['yalnız uç noktalarda','yalnız köklerde','yalnız büküm noktalarında'],['kritik ve uç noktalarda']],
['m36','Kapalı aralıkta sürekli bir fonksiyonun mutlaka bir en büyük ve bir en küçük değeri [[vardır]].',['yoktur','olmayabilir','sonsuzdur'],['bulunur']],
['m36','Üçüncü dereceden bir polinomun [[en az bir]] büküm noktası vardır.',['hiç','iki','sonsuz'],['tam bir']],
['m36','f(x) = ax³ + bx² + cx + d fonksiyonunun büküm noktasının apsisi [[−b/(3a)]]dır.',['−b/(2a)','b/(3a)','−c/(3a)'],['−b/3a']],
['m36','Bir fonksiyonun R’de artan olması için f′(x) ≥ 0 olmalı ve f′ yalnız [[tek tek noktalarda]] sıfır olabilir.',['bir aralıkta','her yerde','hiçbir yerde'],['ayrık noktalarda']],
['m36','f(x) = ax³ + bx² + cx + d’nin R’de artan olması için a > 0 ve f′’nün diskriminantı [[Δ ≤ 0]] olmalıdır.',['Δ > 0','Δ ≥ 1','a < 0'],['diskriminant pozitif olmamalı']],
['m36','Optimizasyon problemlerinde önce büyüklük [[tek değişkenli bir fonksiyon]] olarak yazılır.',['iki denklem','bir eşitsizlik','bir dizi'],['tek değişkene indirgenir']],
['m36','Optimizasyonda fonksiyonun türevi sıfıra eşitlenerek [[en büyük ya da en küçük]] değerin aday noktaları bulunur.',['ortalama','toplam','limit'],['ekstremum']],
['m36','Grafikte f′’nün grafiği verildiğinde f′’nün x eksenini kestiği noktalar f’nin [[kritik noktalarıdır]].',['kökleridir','asimptotlarıdır','büküm noktalarıdır'],['ekstremum adayları']],
['m36','f′’nün grafiğinde f′’nün yerel ekstremum noktaları, f’nin [[büküm noktalarıdır]].',['kökleridir','yerel ekstremumlarıdır','asimptotlarıdır'],['dönüm noktaları']],
['m36','Hız fonksiyonunun sıfır olduğu ve işaret değiştirdiği anlarda cisim [[yön değiştirir]].',['durmadan ilerler','hızlanır','ivme sıfırdır'],['geri döner']],
['m36','Türevden yararlanarak f(x) = 0 denkleminin kök sayısı, yerel ekstremum değerlerinin [[işaretlerine]] bakılarak incelenebilir.',['toplamına','çarpımı sıfırsa yalnız','türevine'],['işaret durumuna']],
['m36','Çevresi sabit dikdörtgenlerden alanı en büyük olan [[karedir]].',['ince dikdörtgendir','yamuk','üçgendir'],['kare']],
['m36','Alanı sabit dikdörtgenlerden çevresi en küçük olan [[karedir]].',['ince dikdörtgendir','paralelkenar','eşkenar dörtgen'],['kare']],
['m36','Bir fonksiyonun yerel maksimum değeri, mutlak maksimum değerinden [[büyük olamaz]].',['büyük olmak zorundadır','her zaman eşittir','küçük olamaz'],['fazla olamaz']],
['m36','x² + y² sabit iken x·y çarpımı [[x = y]] durumunda en büyük olur (x, y > 0).',['x = 0','y = 2x','x = −y'],['eşit olunca']],
['m36','Bir kutunun hacmini en büyük yapan ölçü, hacim fonksiyonunun [[türevini sıfır yapan]] uygun değerdir.',['kökü olan','en küçük','tanımsız yapan'],['kritik']],
['m36','f′′(a) = 0 olması x = a’nın büküm noktası olması için [[yeterli değildir]]; f′′ işaret değiştirmelidir.',['yeterlidir','gereksizdir','her zaman doğrudur'],['yetmez']]
);
TSORU.push(
['m36',5,'f(x) = x³ − 12x + 5 fonksiyonunun azalan olduğu en geniş aralık hangisidir?',['(−∞, −2)','(−2, 2)','(2, ∞)','(−4, 4)','(0, 2)'],1,'f′ = 3x² − 12 < 0 ⇒ −2 < x < 2.'],
['m36',5,'f(x) = x² − 6x + 1 fonksiyonunun yerel minimum değeri kaçtır?',['−9','−8','−5','1','3'],1,'f′ = 2x − 6 = 0 ⇒ x = 3 ⇒ f(3) = 9 − 18 + 1 = −8.',-8],
['m36',5,'f(x) = 2x³ − 3x² − 12x fonksiyonunun yerel maksimum noktasının apsisi kaçtır?',['−2','−1','0','1','2'],1,'f′ = 6x² − 6x − 12 = 6(x − 2)(x + 1); işaret + − + ⇒ x = −1’de maksimum.',-1],
['m36',6,'f(x) = x³ − 6x² + 4x − 1 fonksiyonunun büküm noktasının apsisi kaçtır?',['1','2','3','4','6'],1,'f′′ = 6x − 12 = 0 ⇒ x = 2.',2],
['m36',6,'f(x) = x³ − 3x fonksiyonunun [0, 2] aralığındaki en büyük değeri kaçtır?',['0','1','2','3','4'],2,'Kritik x = 1: f(1) = −2. Uçlar f(0) = 0, f(2) = 2 ⇒ en büyük 2.',2],
['m36',6,'f(x) = x³ + mx² + 3x fonksiyonu R’de artan olduğuna göre m’nin alabileceği kaç tam sayı değeri vardır?',['3','4','5','6','7'],4,'f′ = 3x² + 2mx + 3; Δ = 4m² − 36 ≤ 0 ⇒ −3 ≤ m ≤ 3 ⇒ 7 tam sayı.',7],
['m36',7,'Toplamları 20 olan iki pozitif sayının çarpımı en çok kaçtır?',['64','75','96','100','400'],3,'x(20 − x) en büyük x = 10’da: 100.',100],
['m36',7,'f(x) = x⁴ − 8x² fonksiyonunun yerel minimum değerlerinin toplamı kaçtır?',['−32','−16','−8','0','16'],0,'f′ = 4x³ − 16x = 4x(x² − 4) ⇒ x = ±2’de minimum: f(±2) = 16 − 32 = −16 ⇒ toplam −32.',-32],
['m36',8,'Aşağıda f′ fonksiyonunun grafiği verilmiştir.'+SK.grafik({aralik:[-3,5,-4,4],fonks:[{f:x=>0.5*(x+2)*(x-1)*(x-3)*-1,ad:'f′',adx:4.3}],nokta:[[-2,0,'−2'],[1,0,'1'],[3,0,'3']]})+'Buna göre f fonksiyonunun yerel maksimum noktalarının apsisleri toplamı kaçtır?',['−2','1','2','3','4'],1,'f′ işareti: x < −2’de +, (−2, 1)’de −, (1, 3)’te +, x > 3’te −. + → − geçişleri x = −2 ve x = 3 ⇒ toplam 1.',1],
['m36',8,'Kenar uzunluğu 12 cm olan kare biçimli bir kartonun köşelerinden eşit kareler kesilip kenarlar katlanarak üstü açık bir kutu yapılacaktır. Kutunun hacminin en büyük olması için kesilen karelerin bir kenarı kaç cm olmalıdır?',['1','2','3','4','6'],1,'V = x(12 − 2x)²; V′ = (12 − 2x)(12 − 6x) = 0 ⇒ x = 2 (x = 6 olamaz).',2],
['m36',8,'f(x) = x³ − 3x² + k fonksiyonunun yerel maksimum değeri 5 olduğuna göre yerel minimum değeri kaçtır?',['−1','0','1','2','3'],2,'f′ = 3x² − 6x ⇒ x = 0 maksimum, x = 2 minimum. f(0) = k = 5 ⇒ f(2) = 8 − 12 + 5 = 1.',1],
['m36',8,'Bir cismin t saniyedeki konumu s(t) = t³ − 9t² + 24t metredir. Cisim ilk kez kaçıncı saniyede yön değiştirir?',['1','2','3','4','6'],1,'v = 3t² − 18t + 24 = 3(t − 2)(t − 4) ⇒ ilk işaret değişimi t = 2.',2],
['m36',9,'f(x) = x³ + ax² + bx fonksiyonunun büküm noktası (1, −2) olduğuna göre a + b kaçtır?',['−3','−2','−1','0','1'],0,'f′′ = 6x + 2a = 0 ve x = 1 ⇒ a = −3. Nokta eğri üzerinde: 1 − 3 + b = −2 ⇒ b = 0. a + b = −3.',-3],
['m36',9,'y = 6 − x² parabolü ile x ekseni arasına, bir kenarı x ekseni üzerinde olan bir dikdörtgen yerleştirilecektir. Dikdörtgenin alanı en çok kaç birimkaredir?',['4√2','8','8√2','12','16'],2,'Köşe (x, 6 − x²): A = 2x(6 − x²); A′ = 12 − 6x² = 0 ⇒ x = √2 ⇒ A = 2√2·4 = 8√2.'],
['m36',9,'f(x) = x³ − 3x + m denkleminin üç farklı gerçek kökü olması için m hangi aralıkta olmalıdır?',['(−2, 2)','(−∞, −2)','(2, ∞)','[−2, 2]','(0, 2)'],0,'Yerel maks f(−1) = 2 + m > 0, yerel min f(1) = −2 + m < 0 ⇒ −2 < m < 2.'],
['m36',9,'f(x) = (x − 2)²(x + 1) fonksiyonunun yerel ekstremum değerlerinin toplamı kaçtır?',['0','2','4','6','8'],2,'f′ = (x − 2)(3x) ⇒ x = 0 (maks: 4) ve x = 2 (min: 0) ⇒ toplam 4.',4],
['m36',10,'Hacmi 16π cm³ olan kapaklı silindir biçimli bir kutunun yüzey alanının en küçük olması için taban yarıçapı kaç cm olmalıdır?',['1','2','3','4','8'],1,'h = 16/r²; A = 2πr² + 2πrh = 2πr² + 32π/r. A′ = 4πr − 32π/r² = 0 ⇒ r³ = 8 ⇒ r = 2.',2],
['m36',10,'A(3, 0) noktasının y = √x eğrisine en yakın noktasının apsisi kaçtır?',['1','3/2','2','5/2','3'],3,'Eğri üzerindeki nokta (x, √x): uzaklığın karesi d² = (x − 3)² + x. Türev 2(x − 3) + 1 = 0 ⇒ x = 5/2.',5/2],
['m36',10,'f(x) = x·e^(−x) fonksiyonunun en büyük değeri kaçtır?',['1/e²','1/e','1','e','2/e'],1,'f′ = e^(−x)(1 − x) = 0 ⇒ x = 1 (maks) ⇒ f(1) = 1/e.']
);
OZET.push(['m36','Türevin Uygulamaları',[
 'Artan–azalan: f′ > 0 artan, f′ < 0 azalan. Kritik nokta: f′ = 0 ya da tanımsız.',
 'Ekstremum: f′ + → − ise yerel maksimum, − → + ise yerel minimum; işaret değişmezse ekstremum yok. İkinci türev testi: f′′ < 0 maks, f′′ > 0 min.',
 'Bükeylik: f′′ > 0 yukarı bükey, f′′ < 0 aşağı bükey; işaret değişen yer büküm noktası. Kübikte büküm x = −b/(3a).',
 'Kapalı aralıkta mutlak ekstremum: kritik noktaları ve uç noktaları karşılaştır.',
 'R’de artan kübik: a > 0 ve f′’nün Δ ≤ 0.',
 'f′ grafiği: x eksenini kestiği yerler f’nin kritik noktaları; f′’nün tepe/çukur noktaları f’nin büküm noktaları.',
 'Optimizasyon: büyüklüğü tek değişkene indir, türevi sıfırla, uygun kökü seç ve kontrol et. Kök sayısı: yerel ekstremum değerlerinin işaretlerine bak.'],
 'f′ grafiği verilen sorularda f’nin değil f′’nün grafiğine bakıldığını unutma: f′’nün işareti f’nin artış/azalışını söyler.',
 [[SK.grafik({aralik:[-3,3,-4,5],fonks:[{f:x=>x*x*x-3*x,ad:'f',adx:2.1}],nokta:[[-1,2,'maks'],[1,-2,'min'],[0,0,'büküm']]}),'f(x) = x³ − 3x: yerel maksimum, yerel minimum ve büküm noktası']]]);
GEN.ekle({
 m36a:()=>{const p=R(1,5),s=P([1,-1]);// f = x^3 - 3p^2 x + c ; decreasing (-p, p)
  const c=R(-6,6);const dd=`(${-p}, ${p})`;return S(dd,[`(−∞, ${-p})`,`(${p}, ∞)`,`(${-p*p}, ${p*p})`,`(0, ${p})`],'m36',1,`f(x) = ${pol([1,0,-3*p*p,c])} fonksiyonunun azalan olduğu en geniş aralık hangisidir?`,`f′ = 3x² − ${3*p*p} < 0 ⇒ <b>${-p} < x < ${p}</b>.`)},
 m36b:()=>{const a=P([1,2,3]),r=R(-5,5),k=R(-9,9);const b=-2*a*r,c=a*r*r+k;return SN(k,[c,r,k+a,-k].filter((x,i,ar)=>x!==k&&ar.indexOf(x)===i),'m36',1,`f(x) = ${pol([a,b,c])} fonksiyonunun yerel minimum değeri kaçtır?`,`f′ = ${2*a}x ${b<0?'− '+(-b):b?'+ '+b:''} = 0 ⇒ x = ${r} ⇒ f(${r}) = <b>${k}</b>.`)},
 m36c:()=>{const p=R(-4,3),q=p+R(1,5),ask=P(['maksimum','minimum']);// f' = 3(x-p)(x-q) -> f = x^3 - 3/2(p+q)x^2 + 3pq x ; need integer coefficients: (p+q) even
  if((p+q)%2)return null;const v=ask==='maksimum'?p:q;return SN(v,[ask==='maksimum'?q:p,p+q,-v,v+1].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'m36',2,`f(x) = ${pol([1,-3*(p+q)/2,3*p*q,0])} fonksiyonunun yerel ${ask} noktasının apsisi kaçtır?`,`f′ = 3(x ${p<0?'+ '+(-p):p?'− '+p:''})(x ${q<0?'+ '+(-q):q?'− '+q:''}); işaret + − + ⇒ ${ask==='maksimum'?'küçük kökte maksimum':'büyük kökte minimum'} ⇒ <b>x = ${v}</b>.`.replace(/\(x \)/g,'x'))},
 m36d:()=>{const a=P([1,2,-1]),r=R(-4,4),c=R(-8,8),d=R(-5,5);const b=-3*a*r;return SN(r,[-r,b,r+1,c].filter((x,i,ar)=>x!==r&&ar.indexOf(x)===i),'m36',1,`f(x) = ${pol([a,b,c,d])} fonksiyonunun büküm noktasının apsisi kaçtır?`,`f′′ = ${6*a}x ${2*b<0?'− '+(-2*b):2*b?'+ '+2*b:''} = 0 ⇒ <b>x = ${r}</b>.`)},
 m36e:()=>{const k=R(1,4),L=R(0,1)*-k,U=R(k+1,k+3);// f = x^3 - 3k^2 x on [L,U]
  const f=x=>x**3-3*k*k*x;const cands=[L,U,k];if(-k>=L)cands.push(-k);const vals=cands.map(f);const mx=Math.max(...vals),mn=Math.min(...vals);const ask=P(['büyük','küçük']);const v=ask==='büyük'?mx:mn;return SN(v,[ask==='büyük'?mn:mx,f(U),f(k),f(L)].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'m36',2,`f(x) = x³ − ${3*k*k}x fonksiyonunun [${L}, ${U}] aralığındaki en ${ask} değeri kaçtır?`,`Kritik noktalar x = ±${k}. Aralıktaki adaylar: ${cands.map(x=>`f(${x}) = ${f(x)}`).join(', ')} ⇒ <b>${v}</b>.`)},
 m36f:()=>{const c=P([3,12,27,48]);const k=Math.sqrt(c/3);const n=2*k+1;// f' = 3x^2 + 2 m x + c ; Δ = 4m^2 - 12c ≤ 0 → |m| ≤ sqrt(3c)
  const M=Math.sqrt(3*c);if(!Number.isInteger(M))return null;const v=2*M+1;return SN(v,[v-2,2*M,M,v+2],'m36',3,`f(x) = x³ + mx² + ${c}x fonksiyonu R’de artan olduğuna göre m’nin alabileceği kaç tam sayı değeri vardır?`,`f′ = 3x² + 2mx + ${c}; Δ = 4m² − ${12*c} ≤ 0 ⇒ −${M} ≤ m ≤ ${M} ⇒ <b>${v}</b> tam sayı.`)},
 m36g:()=>{const T=2*R(4,25);const v=(T/2)**2;return SN(v,[T*T/2,v-1,T*(T/2-1),T*2].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'m36',1,`Toplamları ${T} olan iki pozitif sayının çarpımı en çok kaçtır?`,`x(${T} − x) en büyük x = ${T/2}’de ⇒ <b>${v}</b>.`.replace(/(\d+)’de/,'$1 iken'))},
 m36h:()=>{const k=R(1,5);const v=-2*(k**4);// f = x^4 - 2k^2 x^2 ; minima at ±k value -k^4
  return SN(v,[-(k**4),0,k**4,-4*(k**4)].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'m36',2,`f(x) = x⁴ − ${2*k*k}x² fonksiyonunun yerel minimum değerlerinin toplamı kaçtır?`,`f′ = 4x(x² − ${k*k}) ⇒ x = ±${k}’de minimum, değer ${-(k**4)} ⇒ toplam <b>${v}</b>.`)},
 m36i:()=>{const a=P([6,9,12,15,18,24,30]);const x=a/6;const V=x*(a-2*x)**2;return SN(x,[a/4,a/3,a/2,x+1].filter((v,i,ar)=>v!==x&&ar.indexOf(v)===i),'m36',2,`Kenar uzunluğu ${a} cm olan kare biçimli bir kartonun köşelerinden eşit kareler kesilip kenarlar katlanarak üstü açık bir kutu yapılacaktır. Kutunun hacminin en büyük olması için kesilen karelerin bir kenarı kaç cm olmalıdır?`,`V = x(${a} − 2x)²; V′ = (${a} − 2x)(${a} − 6x) = 0 ⇒ x = ${a}/6 = <b>${x}</b> (x = ${a/2} kutu oluşturmaz).`)},
 m36j:()=>{const r=R(1,3),M=R(-3,8);// f = x^3 - 3r x^2 + k ; max at 0 value k, min at 2r value -4r^3 + k
  const k=M;const v=k-4*r**3;return SN(v,[k,-v,k-r**3,k-2*r].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'m36',3,`f(x) = x³ − ${3*r}x² + k fonksiyonunun yerel maksimum değeri ${M} olduğuna göre yerel minimum değeri kaçtır?`,`f′ = 3x(x − ${2*r}) ⇒ x = 0 maksimum, x = ${2*r} minimum. k = ${M} ⇒ f(${2*r}) = ${8*r**3} − ${12*r**3} + ${M} = <b>${v}</b>.`)},
 m36k:()=>{const p=R(1,3),q=p+R(1,4);if((p+q)%2)return null;const B=3*(p+q)/2,C=3*p*q;return SN(p,[q,p+q,B,p*q].filter((x,i,a)=>x!==p&&a.indexOf(x)===i),'m36',2,`Bir cismin t saniyedeki konumu s(t) = t³ − ${2*B/2*1}t² + ${C}t metredir. Cisim ilk kez kaçıncı saniyede yön değiştirir?`.replace(`− ${2*B/2*1}t²`,`− ${B}t²`),`v = 3t² − ${2*B}t + ${C} = 3(t − ${p})(t − ${q}); hız ilk kez t = ${p}’de işaret değiştirir ⇒ <b>${p}</b>.`.replace(/(\d)’de/,'$1 anında'))},
 m36l:()=>{const k=P([1,2,3,4]);const c=3*k*k;// f = x^3 - 3k^2 x + m: three roots iff -2k^3 < m < 2k^3
  const L=2*k**3;const dd=`(${-L}, ${L})`;return S(dd,[`(−∞, ${-L})`,`(${L}, ∞)`,`[${-L}, ${L}]`,`(0, ${L})`],'m36',3,`f(x) = x³ − ${c}x + m denkleminin üç farklı gerçek kökü olması için m hangi aralıkta olmalıdır?`,`Yerel maks f(−${k}) = ${L} + m > 0, yerel min f(${k}) = −${L} + m < 0 ⇒ <b>${-L} < m < ${L}</b>.`)}
});
})();
