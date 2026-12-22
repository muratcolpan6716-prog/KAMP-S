// Matematik m32 — Logaritma Fonksiyonu, Özellikleri, Denklem ve Eşitsizlikler. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;const sp=n=>'<sup>'+n+'</sup>';
TBILGI.push(
['m32','f(x) = aˣ fonksiyonunun tersine [[a tabanında logaritma]] fonksiyonu denir.',['üstel fonksiyon','karekök fonksiyonu','rasyonel fonksiyon'],['logaritma']],
['m32','aˣ = b ise x = [[logₐb]]dir.',['log_b a','b/a','aᵇ'],['log a tabanında b']],
['m32','logₐx ifadesinin tanımlı olması için x > 0, a > 0 ve [[a ≠ 1]] olmalıdır.',['a = 1','a < 0','x < 0'],['taban birden farklı']],
['m32','logₐ1 = [[0]]dır.',['1','a','tanımsız'],['sıfır']],
['m32','logₐa = [[1]]dir.',['0','a','a²'],['bir']],
['m32','logₐ(x·y) = logₐx + [[logₐy]]dir.',['logₐx·logₐy','logₐ(x + y)','y·logₐx'],['log y']],
['m32','logₐ(x/y) = logₐx − [[logₐy]]dir.',['logₐx/logₐy','logₐ(x − y)','logₐ(y/x)'],['log y']],
['m32','logₐ(xⁿ) = [[n·logₐx]]dir.',['(logₐx)ⁿ','logₐ(nx)','logₐx + n'],['n log x']],
['m32','log_(aᵐ) xⁿ = [[(n/m)·logₐx]]dir.',['(m/n)·logₐx','n·m·logₐx','logₐx/(nm)'],['n/m log']],
['m32','Taban değiştirme kuralı: logₐb = [[log_c b / log_c a]]dır.',['log_c a / log_c b','log_c(b/a)','log_c b − log_c a'],['oranı']],
['m32','logₐb · log_b a = [[1]]dir.',['0','a·b','logₐ(ab)'],['bir']],
['m32','a^(logₐx) = [[x]]tir.',['a','logₐx','1'],['x']],
['m32','10 tabanındaki logaritmaya [[onluk (bayağı) logaritma]] denir ve log x ile gösterilir.',['doğal logaritma','ikilik logaritma','üstel'],['bayağı logaritma']],
['m32','e tabanındaki logaritmaya [[doğal logaritma]] denir ve ln x ile gösterilir.',['onluk logaritma','bayağı logaritma','ikilik logaritma'],['ln']],
['m32','ln e = [[1]]dir.',['0','e','10'],['bir']],
['m32','f(x) = logₐx fonksiyonunun tanım kümesi [[(0, ∞)]] aralığıdır.',['R','[0, ∞)','(1, ∞)'],['pozitif gerçekler']],
['m32','f(x) = logₐx fonksiyonunun grafiği x eksenini [[(1, 0)]] noktasında keser.',['(0, 1)','(a, 0)','(0, 0)'],['(1,0)']],
['m32','a > 1 ise logₐx fonksiyonu [[artandır]].',['azalandır','sabittir','periyodiktir'],['artan']],
['m32','0 < a < 1 ise logₐx fonksiyonu [[azalandır]].',['artandır','sabittir','çifttir'],['azalan']],
['m32','logₐx ile aˣ grafikleri [[y = x doğrusuna]] göre simetriktir.',['x eksenine','y eksenine','orijine'],['y = x’e']],
['m32','Logaritma fonksiyonunun grafiğinde [[y ekseni]] düşey asimptottur.',['x ekseni','y = 1 doğrusu','x = 1 doğrusu'],['x = 0']],
['m32','a > 1 iken logₐx > logₐy eşitsizliği [[x > y > 0]] ile denktir.',['0 < x < y','x = y','x·y < 0'],['yön korunur']],
['m32','0 < a < 1 iken logₐx > logₐy eşitsizliği [[0 < x < y]] ile denktir.',['x > y > 0','x = y','x + y < 0'],['yön değişir']],
['m32','Logaritmik denklemlerde bulunan kökler, logaritmanın [[tanımlı olma koşullarıyla]] kontrol edilmelidir.',['grafikle','türevle','limitle'],['tanım şartlarıyla']],
['m32','log 2 ≈ 0,301 ise log 20 ≈ [[1,301]]dir.',['0,602','3,01','2,301'],['1 + log 2']],
['m32','Bir pozitif sayının onluk logaritmasının tam kısmı, sayının basamak sayısının [[1 eksiğidir]] (sayı ≥ 1 için).',['1 fazlasıdır','kendisidir','iki katıdır'],['basamak sayısı − 1']],
['m32','2ˣ = 7 denkleminin çözümü [[x = log₂7]]dir.',['x = 7/2','x = log₇2','x = 7²'],['log 2 tabanında 7']],
['m32','Deprem büyüklüğü, ses düzeyi (desibel) ve pH gibi ölçekler [[logaritmik]] ölçeklerdir.',['doğrusal','üstel değil karesel','periyodik'],['log ölçek']],
['m32','pH = −log[H⁺] olduğundan [H⁺] 10 kat artarsa pH [[1 azalır]].',['1 artar','10 azalır','değişmez'],['bir azalır']],
['m32','logₐx = logₐy ise (tanımlı olmak koşuluyla) [[x = y]]dir.',['x = −y','x·y = 1','x + y = a'],['eşit']]
);
TSORU.push(
['m32',5,'log₂32 + log₃(1/9) toplamı kaçtır?',['1','2','3','4','7'],2,'5 + (−2) = 3.',3],
['m32',5,'log 25 + log 4 toplamı kaçtır?',['1','2','10','29','100'],1,'log 100 = 2.',2],
['m32',5,'log₃(x − 1) = 2 denklemini sağlayan x değeri kaçtır?',['7','8','9','10','11'],3,'x − 1 = 9 ⇒ x = 10.',10],
['m32',6,'log₂3 = a olduğuna göre log₂24 ifadesinin a türünden eşiti hangisidir?',['3a','a + 3','a + 8','3a + 1','8a'],1,'24 = 8·3 ⇒ 3 + a.'],
['m32',6,'f(x) = log₅(2x − 6) fonksiyonunun en geniş tanım kümesi hangisidir?',['(3, ∞)','[3, ∞)','(6, ∞)','(−∞, 3)','R − {3}'],0,'2x − 6 > 0 ⇒ x > 3.'],
['m32',6,'log₄8 ifadesinin değeri kaçtır?',['2/3','1','3/2','2','3'],2,'log_(2²)2³ = 3/2.',3/2],
['m32',7,'log₂5 · log₅8 çarpımı kaçtır?',['2','3','4','5','8'],1,'Taban değiştirme: log₂8 = 3.',3],
['m32',7,'3^(log₃7) + log₂(log₃81) toplamı kaçtır?',['8','9','10','11','12'],1,'7 + log₂4 = 7 + 2 = 9.',9],
['m32',8,'log x + log(x − 3) = 1 denkleminin çözüm kümesi hangisidir?',['{−2}','{5}','{−2, 5}','{2, 5}','∅'],1,'x(x − 3) = 10 ⇒ x = 5 ya da −2; x > 3 olmalı ⇒ {5}.'],
['m32',8,'log 2 = 0,30 ve log 3 = 0,48 olduğuna göre log 72 kaçtır?',['1,26','1,56','1,74','1,86','2,16'],3,'72 = 8·9 ⇒ 3·0,30 + 2·0,48 = 0,90 + 0,96 = 1,86.',1.86],
['m32',8,'log₂(x − 1) < 3 eşitsizliğini sağlayan kaç tam sayı vardır?',['6','7','8','9','10'],1,'0 < x − 1 < 8 ⇒ 1 < x < 9 ⇒ 2, …, 8 ⇒ 7 tam sayı.',7],
['m32',8,'2ˣ = 5 ve 5ʸ = 16 olduğuna göre x·y çarpımı kaçtır?',['2','3','4','5','8'],2,'x = log₂5, y = log₅16 ⇒ xy = log₂16 = 4.',4],
['m32',9,'Aşağıda f(x) = log_a(x + b) fonksiyonunun grafiği verilmiştir.'+SK.grafik({aralik:[-2,8,-3,3],fonks:[{f:x=>x>-1?Math.log(x+1)/Math.log(2):NaN,ad:'f',adx:6.5}],dogru:[[[-1,-3],[-1,3]]],nokta:[[0,0,'O'],[3,2,'(3, 2)']]})+'Grafiğin düşey asimptotu x = −1 olduğuna göre f(7) kaçtır?',['2','3','4','6','8'],1,'Asimptot x = −1 ⇒ b = 1. f(3) = log_a4 = 2 ⇒ a = 2. f(7) = log₂8 = 3.',3],
['m32',9,'(log₂x)² − 5log₂x + 6 = 0 denkleminin kökleri çarpımı kaçtır?',['5','6','12','32','64'],3,'log₂x = 2 ya da 3 ⇒ x = 4, 8 ⇒ çarpım 32.',32],
['m32',9,'5^(2x) = 3 olduğuna göre 25^(x+1) ifadesinin değeri kaçtır?',['15','28','45','75','78'],3,'25^(x+1) = 25·5^(2x) = 75.',75],
['m32',9,'2^(x+1) = 3^x denkleminin çözümü aşağıdakilerden hangisidir?',['log₂3','log_(3/2)2','log_(2/3)3','log₃2','1/log₂3'],1,'Her iki yanın logaritması: (x + 1)log 2 = x log 3 ⇒ x(log 3 − log 2) = log 2 ⇒ x = log 2/log(3/2) = log_(3/2)2.'],
['m32',10,'2^40 sayısı kaç basamaklıdır? (log 2 ≈ 0,301)',['11','12','13','14','40'],2,'log 2⁴⁰ = 40·0,301 = 12,04 ⇒ tam kısım 12 ⇒ 13 basamak.',13],
['m32',10,'Bir çözeltinin pH değeri 3’ten 5’e çıkmıştır. Hidrojen iyonu derişimi bu süreçte kaç kat azalmıştır?',['2','10','20','100','1000'],3,'pH 2 birim arttı ⇒ [H⁺] 10² = 100 kat azaldı.',100],
['m32',10,'log₃(x + 2) ≥ log₃(2x − 4) eşitsizliğini sağlayan tam sayıların toplamı kaçtır?',['9','12','15','18','21'],3,'Tanım için 2x − 4 > 0 ⇒ x > 2. Taban 3 > 1 olduğundan x + 2 ≥ 2x − 4 ⇒ x ≤ 6. Tam sayılar 3, 4, 5, 6 ⇒ toplam 18.',18]
);
OZET.push(['m32','Logaritma',[
 'aˣ = b ⇔ x = logₐb (b > 0, a > 0, a ≠ 1). logₐ1 = 0, logₐa = 1, a^(logₐx) = x.',
 'Kurallar: çarpımın logu toplam, bölümün logu fark, kuvvet öne çarpan olarak gelir; tabandaki kuvvet paydaya iner.',
 'Taban değiştirme: logₐb = log b/log a; logₐb·log_b c = logₐc; logₐb·log_b a = 1.',
 'Grafik: tanım (0, ∞), (1, 0)’dan geçer, y ekseni asimptot; a > 1 artan, 0 < a < 1 azalan; aˣ ile y = x’e göre simetrik.',
 'Denklem: logları eşitle ya da üstel biçime çevir; kökleri tanım koşuluyla kontrol et. (log x)² içeren denklemde t = log x.',
 'Eşitsizlik: önce tanım koşulu; taban > 1 yön korunur, taban < 1 yön değişir.',
 'Basamak sayısı: ⌊log N⌋ + 1. pH, desibel, deprem ölçekleri logaritmiktir.'],
 'Logaritmik denklemde bulduğun her kökü, logaritmanın içini pozitif yapıp yapmadığına göre kontrol et.',
 [[SK.grafik({aralik:[-2,6,-2,6],fonks:[{f:x=>2**x,ad:'2ˣ',adx:2.2},{f:x=>x>0?Math.log2(x):NaN,r:'#dc2626',ad:'log₂x',adx:5.2},{f:x=>x,r:'#9ca3af',ad:'y = x',adx:4.6}]}),'Üstel ve logaritma fonksiyonları y = x doğrusuna göre simetriktir']]]);
GEN.ekle({
 m32a:()=>{const b1=P([2,3,5]),e1=R(1,b1===2?6:4),b2=P([2,3,4]),e2=-R(1,3);const v=e1+e2;return SN(v,[e1-e2,e1*e2,v+1,b1**e1/b1].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'m32',1,`log${sub(b1)}${b1**e1} + log${sub(b2)}(1/${b2**(-e2)}) toplamı kaçtır?`,`${e1} + (${e2}) = <b>${v}</b>.`)},
 m32b:()=>{const pairs=[[25,4,2],[50,2,2],[5,20,2],[125,8,3],[2,500,3],[40,25,3],[250,4,3],[200,5,3],[8,125,3],[20,5,2]];const [a,b,v]=P(pairs);return SN(v,[v+1,v-1,Math.round(Math.log10(a+b)*10)/10===v?v+2:10,a+b].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m32',1,`log ${a} + log ${b} toplamı kaçtır?`,`log(${a}·${b}) = log ${a*b} = <b>${v}</b>.`)},
 m32c:()=>{const b=P([2,3,5]),k=R(-4,5),e=R(1,b===2?5:3);const x=b**e+k;return SN(x,[b**e,x+b,e+k,b*e+k].filter((v,i,a)=>v!==x&&a.indexOf(v)===i),'m32',1,`log${sub(b)}(x ${k<0?'+ '+(-k):'− '+k}) = ${e} denklemini sağlayan x değeri kaçtır?`.replace('(x − 0)','x'),`x ${k<0?'+ '+(-k):'− '+k} = ${b}${sp(e)} = ${b**e} ⇒ <b>x = ${x}</b>.`)},
 m32d:()=>{const b=2,m=P([3,5,7]);const k=R(1,4);const N=m*2**k;const dg=`a + ${k}`;return S(dg,[`${k}a`,`a + ${N}`,`${k}a + 1`,`${N/m}a`].filter(x=>x!==dg),'m32',2,`log₂${m} = a olduğuna göre log₂${N} ifadesinin a türünden eşiti hangisidir?`,`${N} = ${2**k}·${m} ⇒ ${k} + a = <b>${dg}</b>.`)},
 m32e:()=>{const T=P([[4,8,2,3,2],[8,4,3,2,2],[9,27,2,3,3],[27,9,3,2,3],[4,32,2,5,2],[16,8,4,3,2],[25,125,2,3,5],[8,16,3,4,2],[32,4,5,2,2],[16,32,4,5,2]]);const [A,B,m,n]=T;const d=fr(n,m);return Object.assign(S(d,[fr(m,n),fr(n,m*2),fr(n+1,m),fr(n*2,m+1)].filter((x,i,a)=>x!==d&&a.indexOf(x)===i),'m32',1,`log${sub(A)}${B} ifadesinin değeri kaçtır?`,`Ortak tabana çevir: ${n}/${m} = <b>${d}</b>.`),{kontrol:n/m})},
 m32f:()=>{const a=P([2,3,5,7]),b=P([3,5,7,11]);if(a===b)return null;const e=R(2,5),c=a**e;if(c>2000)return null;return SN(e,[e+1,b,e-1,e*2],'m32',2,`log${sub(a)}${b} · log${sub(b)}${c} çarpımı kaçtır?`,`Taban değiştirme: log${sub(a)}${c} = <b>${e}</b>.`)},
 m32g:()=>{const L=[[2,4,2,3],[2,4,3,2],[2,8,4,5],[2,8,6,4],[2,8,7,3],[2,16,12,6],[2,16,8,7],[3,9,6,3],[3,9,8,2],[3,3,2,1],[10,5,3,1],[10,20,15,2],[10,25,21,2],[10,50,48,2],[5,5,4,1],[5,25,20,3]];const [b,x,d,e]=P(L);const other=d-x;return S(`{${x}}`,[`{${other}}`,`{${other}, ${x}}`,`{${x}, ${x+d}}`,'∅'],'m32',3,`log${b===10?'':sub(b)} x + log${b===10?'':sub(b)}(x − ${d}) = ${e} denkleminin çözüm kümesi hangisidir?`,`x(x − ${d}) = ${b**e} ⇒ x = ${x} ya da x = ${other}; logaritma için x > ${d} olmalı ⇒ <b>{${x}}</b>.`)},
 m32h:()=>{const b=P([2,3]),k=R(-3,4),e=R(2,4);// log_b(x - k) < e -> k < x < k + b^e ; count integers
  const n=b**e-1;return SN(n,[n+1,b**e,n-1,e].filter((v,i,a)=>v!==n&&a.indexOf(v)===i),'m32',2,`log${sub(b)}(x ${k<0?'+ '+(-k):'− '+k}) < ${e} eşitsizliğini sağlayan kaç tam sayı vardır?`.replace('(x − 0)','x'),`0 < x ${k<0?'+ '+(-k):'− '+k} < ${b**e} ⇒ ${k} < x < ${k+b**e} ⇒ <b>${n}</b> tam sayı.`)},
 m32i:()=>{const a=P([2,3]),p=R(1,3),q=p+R(1,2);const x1=a**p,x2=a**q;const v=x1*x2;return SN(v,[x1+x2,p*q,p+q,a**(p*q)].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m32',3,`(log${sub(a)}x)² − ${p+q}log${sub(a)}x + ${p*q} = 0 denkleminin kökleri çarpımı kaçtır?`,`log${sub(a)}x = ${p} ya da ${q} ⇒ x = ${x1}, ${x2} ⇒ <b>${v}</b>.`)},
 m32j:()=>{const e=P([20,30,40,50,60,64,100]);const L=P([[2,0.301],[3,0.477]]);const val=e*L[1];const n=Math.floor(val)+1;return SN(n,[n-1,n+1,e,Math.round(val)].filter((x,i,a)=>x!==n&&a.indexOf(x)===i),'m32',3,`${L[0]}${sp(e)} sayısı kaç basamaklıdır? (log ${L[0]} ≈ ${String(L[1]).replace('.',',')})`,`log ${L[0]}${sp(e)} = ${e}·${String(L[1]).replace('.',',')} ≈ ${String(+val.toFixed(2)).replace('.',',')} ⇒ tam kısım ${n-1} ⇒ <b>${n}</b> basamak.`)},
 m32k:()=>{const p1=R(2,6),dp=R(1,3);const v=10**dp;return SN(v,[dp,10*dp,v/10||2,v*10],'m32',2,`Bir çözeltinin pH değeri ${p1}’ten ${p1+dp}’e çıkmıştır. Hidrojen iyonu derişimi bu süreçte kaç kat azalmıştır?`.replace(/(\d)’ten/,'$1 değerinden').replace(/(\d+)’e çıkmıştır/,'$1 değerine çıkmıştır'),`pH ${dp} birim arttı ⇒ [H⁺] 10${sp(dp)} = <b>${v}</b> kat azaldı.`)},
 m32l:()=>{const a=P([2,3,5]),c=R(2,6);const v=c;// a^x = m , m^y = a^c -> xy = c
  const m=P([3,5,7,10,11].filter(z=>z!==a));return SN(v,[c+1,m,c*2,a].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m32',3,`${a}ˣ = ${m} ve ${m}ʸ = ${a**c} olduğuna göre x·y çarpımı kaçtır?`,`x = log${sub(a)}${m}, y = log${sub(m)}${a**c} ⇒ xy = log${sub(a)}${a**c} = <b>${c}</b>.`)}
});
function sub(n){return '<sub>'+n+'</sub>'}
})();
