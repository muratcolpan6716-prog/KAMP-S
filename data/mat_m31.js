// Matematik m31 — Üstel Fonksiyon, Üstel Denklem ve Eşitsizlikler. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;const sp=n=>'<sup>'+n+'</sup>';
TBILGI.push(
['m31','a > 0 ve a ≠ 1 olmak üzere f(x) = aˣ biçimindeki fonksiyonlara [[üstel fonksiyon]] denir.',['logaritma fonksiyonu','polinom fonksiyon','rasyonel fonksiyon'],['üstel']],
['m31','Üstel fonksiyonda taban a için [[a > 0 ve a ≠ 1]] koşulu aranır.',['a < 0','a = 1','a = 0'],['pozitif ve birden farklı']],
['m31','f(x) = aˣ fonksiyonunun tanım kümesi [[R]]dir.',['(0, ∞)','[0, ∞)','R − {0}'],['tüm gerçek sayılar']],
['m31','f(x) = aˣ fonksiyonunun görüntü kümesi [[(0, ∞)]] aralığıdır.',['R','[0, ∞)','(1, ∞)'],['pozitif gerçek sayılar']],
['m31','f(x) = aˣ grafiği y eksenini daima [[(0, 1)]] noktasında keser.',['(1, 0)','(0, a)','(1, a)'],['(0,1)']],
['m31','a > 1 ise f(x) = aˣ fonksiyonu [[artandır]].',['azalandır','sabittir','periyodiktir'],['artan']],
['m31','0 < a < 1 ise f(x) = aˣ fonksiyonu [[azalandır]].',['artandır','sabittir','tektir'],['azalan']],
['m31','Üstel fonksiyonun grafiği x eksenini [[kesmez]]; x ekseni yatay asimptottur.',['iki noktada keser','orijinde keser','bir noktada keser'],['kesişmez']],
['m31','f(x) = aˣ ile g(x) = (1/a)ˣ grafikleri [[y eksenine]] göre simetriktir.',['x eksenine','orijine','y = x doğrusuna'],['y eksenine']],
['m31','Üstel fonksiyon [[birebir ve örtendir]] (değer kümesi (0, ∞) alındığında).',['sabittir','çifttir','periyodiktir'],['bijektif']],
['m31','aˣ = aʸ (a > 0, a ≠ 1) ise [[x = y]]dir.',['x = −y','x·y = 1','x + y = 0'],['üsler eşit']],
['m31','Üstel denklemlerde tabanlar [[eşitlenerek]] üsler karşılaştırılır.',['toplanarak','bölünerek','silinerek'],['aynı tabana getirilerek']],
['m31','a > 1 iken aˣ > aʸ eşitsizliği [[x > y]] eşitsizliğine denktir.',['x < y','x = y','x·y > 0'],['yön korunur']],
['m31','0 < a < 1 iken aˣ > aʸ eşitsizliği [[x < y]] eşitsizliğine denktir.',['x > y','x = y','x + y > 0'],['yön değişir']],
['m31','e sayısı yaklaşık olarak [[2,718]] değerindedir.',['3,14','1,618','2,236'],['2,72']],
['m31','f(x) = eˣ fonksiyonuna [[doğal üstel fonksiyon]] denir.',['ters fonksiyon','logaritma','birim fonksiyon'],['e tabanlı üstel']],
['m31','Bileşik faizde n yıl sonra para A·(1 + r)ⁿ olur; bu bir [[üstel büyüme]] modelidir.',['doğrusal büyüme','periyodik değişim','sabit değişim'],['üstel artış']],
['m31','Yarı ömrü T olan maddenin t süre sonra kalan miktarı A₀·(1/2)^(t/T) ile bulunur; bu [[üstel azalma]] modelidir.',['doğrusal azalma','sabit kalma','periyodik artış'],['üstel sönüm']],
['m31','Her saatte iki katına çıkan bakteri sayısı [[2ⁿ]] çarpanıyla artar.',['2n','n²','n + 2'],['iki üzeri n']],
['m31','4ˣ − 3·2ˣ + 2 = 0 gibi denklemlerde [[2ˣ = t]] dönüşümü yapılır.',['x = t','4 = t','3 = t'],['değişken değiştirme']],
['m31','Dönüşümde t = aˣ için yalnız [[t > 0]] olan kökler kabul edilir.',['t < 0','t = 0','t ≤ 0'],['pozitif kökler']],
['m31','f(x) = aˣ + b grafiğinin yatay asimptotu [[y = b]] doğrusudur.',['y = a','x = b','y = 0'],['y = b']],
['m31','f(x) = a^(x − h) grafiği aˣ grafiğinin [[h birim sağa]] ötelenmişidir.',['h birim sola','h birim yukarı','h birim aşağı'],['sağa h birim']],
['m31','Üstel fonksiyon artanken artış hızı da zamanla [[büyür]].',['küçülür','sabit kalır','sıfırlanır'],['artar']],
['m31','aˣ·aʸ = [[a^(x + y)]] özelliği üstel ifadelerde kullanılır.',['a^(xy)','a^(x − y)','(2a)^(x+y)'],['üsler toplanır']],
['m31','(aˣ)ʸ = [[a^(xy)]]dir.',['a^(x + y)','aˣ + aʸ','a^(x/y)'],['üsler çarpılır']],
['m31','2^(x+1) = 2ˣ·[[2]] biçiminde ayrılabilir.',['1','x','2ˣ'],['iki']],
['m31','a⁰ = [[1]]dir (a ≠ 0).',['0','a','tanımsız'],['bir']],
['m31','a > 1 için x büyüdükçe aˣ değeri [[sınırsız artar]].',['sıfıra yaklaşır','1’e yaklaşır','sabit kalır'],['sonsuza gider']],
['m31','0 < a < 1 için x büyüdükçe aˣ değeri [[sıfıra yaklaşır]].',['sınırsız artar','1’e eşit olur','negatif olur'],['0’a yaklaşır']]
);
TSORU.push(
['m31',5,'2^(x − 1) = 32 denklemini sağlayan x değeri kaçtır?',['4','5','6','7','16'],2,'2^(x − 1) = 2⁵ ⇒ x − 1 = 5 ⇒ x = 6.',6],
['m31',5,'9ˣ = 27 denklemini sağlayan x değeri kaçtır?',['2/3','1','3/2','2','3'],2,'3^(2x) = 3³ ⇒ x = 3/2.',3/2],
['m31',5,'f(x) = 3ˣ + 2 fonksiyonunun görüntü kümesi aşağıdakilerden hangisidir?',['(0, ∞)','(2, ∞)','[2, ∞)','(3, ∞)','R'],1,'3ˣ > 0 ⇒ f(x) > 2.'],
['m31',6,'(1/2)^(x + 3) = 8ˣ denklemini sağlayan x değeri kaçtır?',['−3/2','−3/4','−1/2','3/4','3/2'],1,'2^(−x − 3) = 2^(3x) ⇒ −x − 3 = 3x ⇒ x = −3/4.',-3/4],
['m31',6,'Aşağıdaki fonksiyonlardan hangisi azalandır?',['f(x) = 2ˣ','f(x) = (3/2)ˣ','f(x) = (0,4)ˣ','f(x) = 5ˣ','f(x) = eˣ'],2,'Taban 0 ile 1 arasında olan üstel fonksiyon azalandır.'],
['m31',6,'3^(x+2) − 3^x = 72 denklemini sağlayan x değeri kaçtır?',['1','2','3','4','9'],1,'3ˣ(9 − 1) = 72 ⇒ 3ˣ = 9 ⇒ x = 2.',2],
['m31',7,'4ˣ − 6·2ˣ + 8 = 0 denkleminin kökleri toplamı kaçtır?',['1','2','3','4','6'],2,'t = 2ˣ: t² − 6t + 8 = 0 ⇒ t = 2, 4 ⇒ x = 1, 2 ⇒ toplam 3.',3],
['m31',7,'2^(3x − 1) < 16 eşitsizliğini sağlayan en büyük tam sayı x kaçtır?',['0','1','2','3','4'],1,'3x − 1 < 4 ⇒ x < 5/3 ⇒ en büyük tam sayı 1.',1],
['m31',8,'(1/3)^(2x − 1) ≥ 1/27 eşitsizliğini sağlayan pozitif tam sayıların toplamı kaçtır?',['1','2','3','6','10'],2,'Taban 1’den küçük ⇒ yön değişir: 2x − 1 ≤ 3 ⇒ x ≤ 2 ⇒ 1 + 2 = 3.',3],
['m31',8,'Bir bakteri kolonisi her 20 dakikada iki katına çıkmaktadır. Başlangıçta 500 bakteri varsa 2 saat sonra kaç bakteri olur?',['6000','16 000','32 000','64 000','128 000'],2,'2 saatte 6 kez ikiye katlanır ⇒ 500·2⁶ = 32 000.',32000],
['m31',8,'Yarı ömrü 5 yıl olan radyoaktif bir maddenin 320 gramı 25 yıl sonra kaç grama düşer?',['5','10','20','40','64'],1,'25/5 = 5 yarı ömür ⇒ 320/2⁵ = 10.',10],
['m31',8,'f(x) = 2^(x−1) − 4 fonksiyonunun grafiğinin x eksenini kestiği noktanın apsisi kaçtır?',['1','2','3','4','5'],2,'2^(x−1) = 4 ⇒ x − 1 = 2 ⇒ x = 3.',3],
['m31',9,'Aşağıda f(x) = a·bˣ fonksiyonunun grafiği verilmiştir.'+SK.grafik({aralik:[-2,4,-1,9],fonks:[{f:x=>2*2**x,ad:'f',adx:1.7}],nokta:[[0,2,'(0, 2)'],[1,4,''],[2,8,'(2, 8)']]})+'Buna göre f(3) kaçtır?',['10','12','14','16','24'],3,'f(0) = a = 2; f(2) = 2b² = 8 ⇒ b = 2. f(3) = 2·8 = 16.',16],
['m31',9,'5^(2x) − 26·5^x + 25 = 0 denkleminin kökleri çarpımı kaçtır?',['0','1','2','25','26'],0,'t = 5ˣ: t² − 26t + 25 = 0 ⇒ t = 1, 25 ⇒ x = 0, 2 ⇒ çarpım 0.',0],
['m31',9,'2ˣ = 3 olduğuna göre 8^(x+1) ifadesinin değeri kaçtır?',['24','54','108','216','27'],3,'8^(x+1) = 8·(2ˣ)³ = 8·27 = 216.',216],
['m31',9,'Bir bankaya yıllık %10 bileşik faizle yatırılan 20 000 TL, 2 yıl sonunda kaç TL olur?',['22 000','24 000','24 200','24 400','26 620'],2,'20 000·1,1² = 20 000·1,21 = 24 200.',24200],
['m31',10,'3ˣ + 3^(−x) = 4 olduğuna göre 9ˣ + 9^(−x) ifadesinin değeri kaçtır?',['8','12','14','16','18'],2,'Kare alınır: 9ˣ + 2 + 9^(−x) = 16 ⇒ 14.',14],
['m31',10,'f(x) = 2ˣ ve g(x) = 8 − x fonksiyonlarının grafiklerinin kesim noktasının apsisi hangi aralıktadır?',['0 < x < 1','1 < x < 2','2 < x < 3','3 < x < 4','4 < x < 5'],2,'x = 2’de 2ˣ = 4 < 6, x = 3’te 2ˣ = 8 > 5 ⇒ kesim 2 < x < 3 aralığındadır.'],
['m31',10,'Bir ilacın kandaki miktarı her saat bir önceki saatin %80’ine düşmektedir. 250 mg alınan ilacın miktarı kaçıncı saatin sonunda ilk kez 130 mg’ın altına düşer?',['2','3','4','5','6'],1,'250 → 200 → 160 → 128 ⇒ 3. saatin sonunda 128 < 130.',3]
);
OZET.push(['m31','Üstel Fonksiyon, Üstel Denklem ve Eşitsizlikler',[
 'f(x) = aˣ (a > 0, a ≠ 1). Tanım R, görüntü (0, ∞); y eksenini (0, 1)’de keser, x ekseni asimptot.',
 'a > 1 artan, 0 < a < 1 azalan. aˣ ile (1/a)ˣ y eksenine göre simetrik.',
 'Denklem: tabanları eşitle, üsleri eşitle. Ortak çarpan al (3^(x+2) − 3ˣ = 8·3ˣ). İkinci dereceye dönüyorsa t = aˣ (t > 0).',
 'Eşitsizlik: taban > 1 ise yön korunur, 0 < taban < 1 ise yön değişir.',
 'Modeller: bileşik faiz A(1 + r)ⁿ; ikiye katlanma A·2^(t/T); yarı ömür A·(1/2)^(t/T).',
 'Öteleme: a^(x − h) + k: sağa h, yukarı k; yatay asimptot y = k.'],
 'Tabanı 1’den küçük üstel eşitsizlikte yön değiştirmeyi unutma.',
 [[SK.grafik({aralik:[-3,3,-1,6],fonks:[{f:x=>2**x,ad:'2ˣ',adx:2.3},{f:x=>0.5**x,r:'#dc2626',ad:'(1/2)ˣ',adx:-2.6}],nokta:[[0,1,'(0, 1)']]}),'Artan ve azalan üstel fonksiyonlar y eksenine göre simetriktir']]]);
GEN.ekle({
 m31a:()=>{const b=P([2,3,5]),k=R(-3,5),e=R(1,b===2?6:3);const x=e-k;return SN(x,[e,e+k,x+1,b**e===x?x-1:b**e].filter((v,i,a)=>v!==x&&a.indexOf(v)===i),'m31',1,`${b}^(x ${k<0?'+ '+(-k):k?'− '+k:''}) = ${b**e} denklemini sağlayan x değeri kaçtır?`.replace('^(x )','ˣ'),`${b**e} = ${b}${sp(e)} ⇒ x ${k<0?'+ '+(-k):k?'− '+k:''} = ${e} ⇒ <b>x = ${x}</b>.`)},
 m31b:()=>{const T=P([[4,8,2,3],[9,27,2,3],[8,4,3,2],[27,9,3,2],[4,32,2,5],[25,125,2,3],[8,16,3,4],[16,8,4,3],[32,4,5,2],[9,243,2,5]]);const [A,B,p,q]=T;const d=fr(q,p);return Object.assign(S(d,[fr(p,q),fr(q,2*p),fr(q+1,p),fr(q,p+1)].filter((x,i,a)=>x!==d&&a.indexOf(x)===i),'m31',1,`${A}ˣ = ${B} denklemini sağlayan x değeri kaçtır?`,`Ortak taban: ${p}x = ${q} ⇒ <b>x = ${d}</b>.`),{kontrol:q/p})},
 m31c:()=>{const b=P([2,3]),k=P([1,2,3]),m=R(1,4);const c=b**k-1;const v=c*b**m;return SN(m,[m+1,k,m+k,b**m],'m31',2,`${b}^(x+${k}) − ${b}ˣ = ${v} denklemini sağlayan x değeri kaçtır?`,`${b}ˣ(${b**k} − 1) = ${v} ⇒ ${b}ˣ = ${b**m} ⇒ <b>x = ${m}</b>.`)},
 m31d:()=>{const b=P([2,3]),p=R(0,3),q=R(1,4);if(p===q)return null;const sum=p+q;const S1=b**p+b**q,P1=b**(p+q);return SN(sum,[S1,P1,p*q,sum+1].filter((v,i,a)=>v!==sum&&a.indexOf(v)===i),'m31',2,`${b*b}ˣ − ${S1}·${b}ˣ + ${P1} = 0 denkleminin kökleri toplamı kaçtır?`,`t = ${b}ˣ: t² − ${S1}t + ${P1} = 0 ⇒ t = ${b**p}, ${b**q} ⇒ x = ${p}, ${q} ⇒ <b>${sum}</b>.`)},
 m31e:()=>{const a=P([1,2,3]),b=R(-2,3),e=R(2,5);// 2^(a x + b) < 2^e -> x < (e-b)/a ; largest integer
  const lim=(e-b)/a;const v=Number.isInteger(lim)?lim-1:Math.floor(lim);return SN(v,[v+1,v-1,e,Math.ceil(lim)+1].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m31',2,`2^(${a===1?'':a}x ${b<0?'− '+(-b):b?'+ '+b:''}) < ${2**e} eşitsizliğini sağlayan en büyük tam sayı x kaçtır?`.replace(' )',')'),`${a}x ${b<0?'− '+(-b):'+ '+b} < ${e} ⇒ x < ${fr(e-b,a)} ⇒ en büyük tam sayı <b>${v}</b>.`)},
 m31f:()=>{const N=P([100,200,300,400,500,1000]),T=P([10,15,20,30]),H=P([1,2,3]);const n=H*60/T;const v=N*2**n;if(v>2e6)return null;return SN(v,[N*2*n,N*n,v/2,v*2],'m31',2,`Bir bakteri kolonisi her ${T} dakikada iki katına çıkmaktadır. Başlangıçta ${N} bakteri varsa ${H} saat sonra kaç bakteri olur?`,`${H*60}/${T} = ${n} katlanma ⇒ ${N}·2${sp(n)} = <b>${v.toLocaleString('tr-TR')}</b>.`)},
 m31g:()=>{const T=P([2,3,4,5,6,8,10]),n=R(2,6),m0=P([1,3,5,10])*2**n;const v=m0/2**n;return SN(v,[v*2,v/2,m0/n,m0-n*T].filter((x,i,a)=>x!==v&&x>0&&a.indexOf(x)===i),'m31',2,`Yarı ömrü ${T} yıl olan radyoaktif bir maddenin ${m0} gramı ${n*T} yıl sonra kaç grama düşer?`,`${n*T}/${T} = ${n} yarı ömür ⇒ ${m0}/2${sp(n)} = <b>${v}</b> g.`)},
 m31h:()=>{const k=P([3,4,5,6,7]);const v=k*k-2;return SN(v,[k*k,k*k+2,2*k,v-2],'m31',3,`2ˣ + 2^(−x) = ${k} olduğuna göre 4ˣ + 4^(−x) ifadesinin değeri kaçtır?`,`Kare: 4ˣ + 2 + 4^(−x) = ${k*k} ⇒ <b>${v}</b>.`)},
 m31i:()=>{const b=P([2,3,5]),c=R(2,5),k=P([1,2,3]),m=P([2,4,8,9,27]);// b^x = c ; (b^k)^(x+1) = b^k * c^k
  const v=b**k*c**k;return SN(v,[b*c**k,c**k,(b*c)**(k+1),v*b].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'m31',3,`${b}ˣ = ${c} olduğuna göre ${b**k}^(x+1) ifadesinin değeri kaçtır?`,`${b**k}^(x+1) = ${b**k}·(${b}ˣ)${sp(k)} = ${b**k}·${c**k} = <b>${v}</b>.`)},
 m31j:()=>{const A=P([10000,20000,50000,100000]),r=P([10,20,50]),n=P([2,3]);const v=Math.round(A*(1+r/100)**n);return SN(v,[A*(1+r*n/100),Math.round(A*(1+r/100)**(n-1)),v+A/10,Math.round(A*(1+r/100)**(n+1))].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'m31',2,`Bir bankaya yıllık %${r} bileşik faizle yatırılan ${A.toLocaleString('tr-TR')} TL, ${n} yıl sonunda kaç TL olur?`,`${A}·(1 + ${r/100})${sp(n)} = <b>${v.toLocaleString('tr-TR')}</b> TL.`.replace(/\./g,(m)=>m))},
 m31k:()=>{const a=P([1,2,3,4]),b=P([2,3]),n=R(1,3);// f(x)=a b^x through (0,a),(n, a b^n); ask f(n+1)
  const v=a*b**(n+1);return SN(v,[a*b**n+a,a*b**(n+2),a*(n+1)*b,v-a].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m31',3,`f(x) = a·bˣ fonksiyonunun grafiği (0, ${a}) ve (${n}, ${a*b**n}) noktalarından geçmektedir. Buna göre f(${n+1}) kaçtır?`,`f(0) = a = ${a}; ${a}·b${sp(n)} = ${a*b**n} ⇒ b = ${b} ⇒ f(${n+1}) = <b>${v}</b>.`)}
});
})();
