// Matematik m8 — Mutlak Değer ve Mutlak Değer Fonksiyonu. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;
TBILGI.push(
['m8','Bir sayının sayı doğrusunda sıfıra olan uzaklığına o sayının [[mutlak değeri]] denir.',['karesi','tersi','işareti'],['mutlak değeri']],
['m8','Mutlak değer bir uzaklık belirttiği için [[negatif olamaz]].',['pozitif olamaz','her zaman 1’dir','tam sayı olmalıdır'],['sıfırdan küçük olamaz']],
['m8','x ≥ 0 ise |x| = x, x < 0 ise |x| = [[−x]]tir.',['x','0','1/x'],['eksi x']],
['m8','|x| = |−x| eşitliği her x gerçek sayısı için [[doğrudur]].',['yanlıştır','yalnız pozitifler için doğrudur','tanımsızdır'],['geçerlidir']],
['m8','|a − b| ifadesi sayı doğrusunda a ile b arasındaki [[uzaklığı]] gösterir.',['toplamı','orta noktayı','çarpımı'],['mesafeyi']],
['m8','|a · b| = [[|a| · |b|]] eşitliği her zaman doğrudur.',['|a| + |b|','a·b','|a| − |b|'],['|a|·|b|']],
['m8','|a/b| = |a| / |b| eşitliği b ≠ [[0]] için doğrudur.',['1','−1','a'],['sıfır']],
['m8','|a + b| ≤ |a| + |b| eşitsizliğine [[üçgen eşitsizliği]] denir.',['Pisagor bağıntısı','Öklid bağıntısı','benzerlik'],['üçgen eşitsizliği']],
['m8','|a + b| = |a| + |b| eşitliği a ile b [[aynı işaretli]] (ya da biri 0) olduğunda sağlanır.',['zıt işaretli','eşit','tam sayı'],['aynı işaretli']],
['m8','|x|² = [[x²]] eşitliği her x için doğrudur.',['−x²','2x','|2x|'],['x kare']],
['m8','√(x²) ifadesi [[|x|]]e eşittir.',['x','−x','x²'],['x’in mutlak değeri']],
['m8','|x| = a (a > 0) denkleminin çözüm kümesi [[{−a, a}]]dır.',['{a}','{0}','∅'],['−a ve a']],
['m8','|x| = a denkleminde a < 0 ise çözüm kümesi [[boş küme]]dir.',['{a}','{−a, a}','R'],['∅']],
['m8','|x| = 0 denkleminin tek çözümü [[x = 0]]dır.',['x = 1','x = −1','yoktur'],['sıfır']],
['m8','|x − a| = b (b > 0) denkleminin kökleri a − b ve [[a + b]]dir.',['b − a','a·b','−a − b'],['a artı b']],
['m8','|x − a| = b denkleminin köklerinin toplamı her zaman [[2a]]dır.',['2b','a + b','0'],['iki a']],
['m8','|x| < a (a > 0) eşitsizliğinin çözümü [[−a < x < a]]dır.',['x < −a veya x > a','x < a','x > −a'],['(−a, a)']],
['m8','|x| > a (a > 0) eşitsizliğinin çözümü [[x < −a veya x > a]]dır.',['−a < x < a','x > a','x < a'],['(−∞, −a) ∪ (a, ∞)']],
['m8','|x − a| ≤ b eşitsizliği a’ya uzaklığı [[en fazla b]] olan noktaları gösterir.',['en az b','tam olarak b','b’den fazla'],['b’yi aşmayan']],
['m8','|x| < a eşitsizliğinde a ≤ 0 ise çözüm kümesi [[boş küme]]dir.',['R','{0}','(−a, a)'],['∅']],
['m8','|x| > a eşitsizliğinde a < 0 ise çözüm kümesi [[tüm gerçek sayılar]]dır.',['boş küme','{0}','pozitifler'],['R']],
['m8','İç içe mutlak değerde işlem [[içten dışa]] doğru yapılır.',['dıştan içe','soldan sağa','rastgele'],['içeriden başlayarak']],
['m8','Birden çok mutlak değer içeren ifadelerde mutlak değerlerin içini sıfır yapan [[kritik noktalar]] bulunur ve aralıklara göre inceleme yapılır.',['asal noktalar','tepe noktaları','eksen kesimleri'],['kritik değerler']],
['m8','|x − a| + |x − b| (a < b) ifadesinin en küçük değeri [[b − a]]dır.',['a + b','0','a·b'],['iki nokta arası uzaklık']],
['m8','|x − a| + |x − b| ifadesi en küçük değerini x, a ile b arasındayken [[alır]].',['alamaz','x = 0’da alır','sonsuzda alır'],['alır']],
['m8','|x − a| − |x − b| ifadesinin alabileceği en büyük değer [[|a − b|]]dir.',['a + b','2|a − b|','0'],['a ile b arası uzaklık']],
['m8','f(x) = |x| fonksiyonunun grafiği orijinde köşesi olan [[V]] biçimindedir.',['U','düz doğru','yatay çizgi'],['V harfi']],
['m8','f(x) = |x − a| + b grafiğinin köşe (tepe) noktası [[(a, b)]]dir.',['(−a, b)','(b, a)','(a, −b)'],['(a,b)']],
['m8','y = |f(x)| grafiği çizilirken f’nin x ekseninin [[altında kalan]] kısmı yukarıya yansıtılır.',['üstünde kalan','y eksenine yakın','orijinden geçen'],['negatif olan']],
['m8','|x| + |y| = a (a > 0) grafiği köşeleri eksenler üzerinde olan bir [[kare]] belirtir.',['daire','üçgen','elips'],['eşkenar dörtgen (kare)']],
['m8','|x| + |y| = a grafiğinin sınırladığı bölgenin alanı [[2a²]]dir.',['a²','4a²','a²/2'],['2·a²']],
['m8','Bir değerin hedef değerden en fazla d kadar sapabildiği durum [[|x − hedef| ≤ d]] ile modellenir.',['|x + hedef| ≥ d','x − hedef ≤ d','|x| ≤ d'],['|x−h| ≤ d']]
);
const g=o=>SK.grafik(o);
TSORU.push(
['m8',5,'|−7| − |3 − 8| + |−2| · 3 işleminin sonucu kaçtır?',['−4','2','6','8','14'],3,'|−7| = 7, |3 − 8| = 5, |−2|·3 = 6 ⇒ 7 − 5 + 6 = 8.',8],
['m8',5,'|x − 3| = 5 denklemini sağlayan x değerlerinin toplamı kaçtır?',['−2','3','6','8','10'],2,'x − 3 = 5 ⇒ x = 8; x − 3 = −5 ⇒ x = −2. Toplam 6 (köklerin toplamı 2·3).',6],
['m8',5,'|2x − 1| < 5 eşitsizliğini sağlayan kaç tane x tam sayısı vardır?',['3','4','5','6','7'],1,'−5 < 2x − 1 < 5 ⇒ −2 < x < 3 ⇒ −1, 0, 1, 2: 4 tane.',4],
['m8',6,'x < 0 olmak üzere |x| + |−2x| ifadesinin eşiti hangisidir?',['3x','−3x','x','−x','−2x'],1,'x < 0 ⇒ |x| = −x, |−2x| = 2|x| = −2x ⇒ toplam −3x.'],
['m8',6,'|x − 1| ≥ 4 eşitsizliğini <u>sağlamayan</u> kaç tane x tam sayısı vardır?',['5','6','7','8','9'],2,'Sağlamayanlar |x − 1| < 4 olanlar: −3 < x < 5 ⇒ −2, …, 4: 7 tane.',7],
['m8',6,'f(x) = |x − 2| + |x − 6| fonksiyonunun alabileceği en küçük değer kaçtır?',['0','2','4','6','8'],2,'İki nokta arasındaki x’ler için toplam uzaklık sabit ve en küçüktür: 6 − 2 = 4.',4],
['m8',7,'2 < x < 5 olduğuna göre |x − 2| + |x − 5| ifadesinin değeri kaçtır?',['2x − 7','7 − 2x','3','−3','7'],2,'x − 2 > 0 ve x − 5 < 0 ⇒ (x − 2) + (5 − x) = 3.',3],
['m8',7,'Sayı doğrusunda −3 ve 7 noktalarına eşit uzaklıktaki noktanın koordinatı kaçtır?',['1','2','3','4','5'],1,'|x + 3| = |x − 7| ⇒ x, iki noktanın orta noktası: (−3 + 7)/2 = 2.',2],
['m8',8,'|x − 1| + |x + 3| = 10 denklemini sağlayan x değerlerinin toplamı kaçtır?',['−6','−2','0','2','4'],1,'x ≥ 1: 2x + 2 = 10 ⇒ x = 4. x ≤ −3: −2x − 2 = 10 ⇒ x = −6. −3 < x < 1 aralığında toplam 4 olur, 10 değil. Toplam 4 + (−6) = −2.',-2],
['m8',8,'a < b < 0 < c olduğuna göre |a − b| + |b − c| − |c − a| ifadesinin değeri kaçtır?',['0','2a','2b','2c','a + b'],0,'a − b < 0 ⇒ |a − b| = b − a; b − c < 0 ⇒ |b − c| = c − b; c − a > 0 ⇒ |c − a| = c − a. Toplam (b − a) + (c − b) − (c − a) = 0.',0],
['m8',8,'|x − 2| ≤ 3 ve |x + 1| > 2 eşitsizliklerini birlikte sağlayan kaç tane x tam sayısı vardır?',['2','3','4','5','6'],2,'Birinci: −1 ≤ x ≤ 5. İkinci: x > 1 veya x < −3. Ortak: 1 < x ≤ 5 ⇒ 2, 3, 4, 5: 4 tane.',4],
['m8',8,'1 ≤ |x − 4| < 3 eşitsizliğini sağlayan kaç tane x tam sayısı vardır?',['2','3','4','5','6'],2,'|x − 4| ∈ {1, 2} ⇒ x ∈ {2, 3, 5, 6}: 4 tane.',4],
['m8',9,'f(x) = |x + 1| − |x − 3| fonksiyonunun alabileceği en büyük değer kaçtır?',['2','3','4','5','6'],2,'|a| − |b| farkı en çok iki nokta arasındaki uzaklık kadar olur: |3 − (−1)| = 4 (x ≥ 3 için).',4],
['m8',9,'Aşağıda y = |x − 2| − 1 fonksiyonunun grafiği verilmiştir.'+g({aralik:[-1,5,-2,3],fonks:[{f:x=>Math.abs(x-2)-1}],nokta:[[1,0,'A'],[3,0,'B'],[2,-1,'C']]})+'Grafiğin x eksenini kestiği A ve B noktaları ile tepe noktası C’nin oluşturduğu üçgenin alanı kaç birim karedir?',['1/2','1','3/2','2','3'],1,'|x − 2| = 1 ⇒ A(1, 0), B(3, 0); tepe C(2, −1). Taban 2, yükseklik 1 ⇒ alan 1.',1],
['m8',9,'||x − 2| − 3| = 1 denklemini sağlayan x değerlerinin toplamı kaçtır?',['4','6','8','10','12'],2,'|x − 2| − 3 = ±1 ⇒ |x − 2| = 4 veya 2 ⇒ x ∈ {6, −2, 4, 0}. Toplam 8.',8],
['m8',9,'|2x − 6| + (y + 1)² = 0 olduğuna göre x<sup>y</sup> kaçtır?',['−3','−1/3','1/3','3','9'],2,'Toplamları 0 olan negatif olmayan iki terimin her biri 0’dır: x = 3, y = −1 ⇒ 3⁻¹ = 1/3.',1/3],
['m8',9,'Bir serada ideal sıcaklık 22 °C’dir ve sıcaklığın bu değerden sapması en fazla 3 °C olmalıdır. Seranın sıcaklığı tam sayı derece olarak kaç farklı değer alabilir?',['5','6','7','8','9'],2,'|T − 22| ≤ 3 ⇒ 19 ≤ T ≤ 25 ⇒ 7 farklı tam değer.',7],
['m8',10,'Analitik düzlemde |x| + |y| = 3 denklemini sağlayan noktaların sınırladığı bölgenin alanı kaç birim karedir?',['9','12','18','24','36'],2,'Köşeler (±3, 0) ve (0, ±3); köşegenleri 6 olan kare ⇒ alan 6·6/2 = 18.',18],
['m8',10,'|x − a| ≤ b eşitsizliğinin çözüm kümesi [−1, 7] olduğuna göre a · b kaçtır?',['7','10','12','15','21'],2,'a − b = −1 ve a + b = 7 ⇒ a = 3, b = 4 ⇒ a·b = 12.',12]
);
OZET.push(['m8','Mutlak Değer ve Mutlak Değer Fonksiyonu',[
 'Tanım: sıfıra uzaklık. |x| = x (x ≥ 0), |x| = −x (x < 0). |x| ≥ 0, |x| = |−x|, √(x²) = |x|.',
 '|a − b|: a ile b arasındaki uzaklık. |ab| = |a||b|, |a/b| = |a|/|b|, |a + b| ≤ |a| + |b|.',
 'Denklem: |x − a| = b (b > 0) ⇒ x = a ± b, kökler toplamı 2a; b < 0 ⇒ ∅.',
 'Eşitsizlik: |x| < a ⇒ −a < x < a; |x| > a ⇒ x < −a veya x > a.',
 'Kritik noktalar: içleri sıfır yapan değerlere göre aralıklarda işaret incelemesi yapılır. İç içe mutlak değer içten dışa açılır.',
 '|x − a| + |x − b| en küçük değeri |a − b|; |x − a| − |x − b| en büyük değeri |a − b|.',
 'Grafik: y = |x − a| + b, tepesi (a, b) olan V. |x| + |y| = a, alanı 2a² olan kare.'],
 'Mutlak değerin içi negatifse ifadeyi işaretini değiştirerek dışarı al: |x − 5| = 5 − x (x < 5).',
 [[SK.grafik({aralik:[-3,5,-2,4],fonks:[{f:x=>Math.abs(x-1),ad:'y = |x − 1|'}],nokta:[[1,0,'(1, 0)']]}),'y = |x − a| grafiği: tepesi (a, 0) olan V']]]);
GEN.ekle({
 m8a:()=>{const a=R(-9,-1),b=R(1,6),c=R(b+1,12),d=R(-6,-1),k=R(2,4);const v=Math.abs(a)-Math.abs(b-c)+Math.abs(d)*k;return SN(v,[Math.abs(a)+Math.abs(b-c)+Math.abs(d)*k,a-(b-c)+d*k,v-2*Math.abs(d)*k,Math.abs(a)-Math.abs(b-c)-Math.abs(d)*k],'m8',1,`|${fmt(a)}| − |${b} − ${c}| + |${fmt(d)}| · ${k} işleminin sonucu kaçtır?`,`|${fmt(a)}| = ${-a}, |${b} − ${c}| = ${c-b}, |${fmt(d)}|·${k} = ${-d*k} ⇒ <b>${fmt(v)}</b>.`)},
 m8b:()=>{const a=R(-6,8),b=R(1,9);return SN(2*a,[a,2*b,a+b,-2*a===2*a?1:-2*a],'m8',1,`|x ${a<0?'+ '+(-a):'− '+a}| = ${b} denklemini sağlayan x değerlerinin toplamı kaçtır?`,`x = ${fmt(a)} ± ${b} ⇒ ${fmt(a+b)} ve ${fmt(a-b)}; toplam <b>${fmt(2*a)}</b>.`)},
 m8c:()=>{const k=P([1,2,3]),a=R(-5,5),b=R(2,9);// |kx - a| < b
  let n=0;for(let x=-40;x<=40;x++)if(Math.abs(k*x-a)<b)n++;return SN(n,[n+1,n-1,2*b,n+2],'m8',2,`|${k===1?'':k}x ${a<0?'+ '+(-a):'− '+a}| < ${b} eşitsizliğini sağlayan kaç tane x tam sayısı vardır?`,`${-b} < ${k===1?'':k}x ${a<0?'+ '+(-a):'− '+a} < ${b} ⇒ ${fr(a-b,k)} < x < ${fr(a+b,k)} ⇒ <b>${n}</b> tam sayı.`)},
 m8d:()=>{const a=R(-6,2),b=R(a+2,a+12);const v=b-a;return SN(v,[0,a+b===v?v+1:Math.abs(a+b),2*v,v+1],'m8',2,`f(x) = |x ${a<0?'+ '+(-a):'− '+a}| + |x − ${b}| fonksiyonunun alabileceği en küçük değer kaçtır?`,`${fmt(a)} ≤ x ≤ ${b} için toplam uzaklık sabittir: ${b} − (${fmt(a)}) = <b>${v}</b>.`)},
 m8e:()=>{const a=R(-6,2),b=R(a+2,a+12);const v=b-a;return SN(v,[2*v,a+b===v?v+3:Math.abs(a+b),v-1,0],'m8',3,`f(x) = |x ${a<0?'+ '+(-a):'− '+a}| − |x − ${b}| fonksiyonunun alabileceği en büyük değer kaçtır?`,`İki mutlak değerin farkı en çok noktalar arası uzaklık olur: |${b} − (${fmt(a)})| = <b>${v}</b>.`)},
 m8f:()=>{const a=R(-3,3),b=a+R(2,8);const x=P([a+1,Math.floor((a+b)/2),b-1]);const v=b-a;return SN(v,[x-a+x-b,2*x-a-b,a+b,v+2],'m8',1,`${fmt(a)} < x < ${b} olduğuna göre |x ${a<0?'+ '+(-a):'− '+a}| + |x − ${b}| ifadesinin değeri kaçtır?`,`x ${a<0?'+ '+(-a):'− '+a} > 0, x − ${b} < 0 ⇒ (x − (${fmt(a)})) + (${b} − x) = <b>${v}</b>.`)},
 m8g:()=>{const a=R(-6,3),b=R(1,6),c=R(b+1,b+8);// |x-a| = ... solutions of |x-a|+|x-c2|
  const p=R(-5,0),q=R(1,5),t=(q-p)+2*R(1,5);const x1=(t+p+q)/2,x2=(p+q-t)/2;if(!Number.isInteger(x1))return null;return SN(x1+x2,[x1,x2,x1-x2,p+q+1],'m8',3,`|x ${p<0?'+ '+(-p):'− '+p}| + |x − ${q}| = ${t} denklemini sağlayan x değerlerinin toplamı kaçtır?`,`x ≥ ${q}: 2x − ${p+q} = ${t} ⇒ x = ${x1}. x ≤ ${p}: ${p+q} − 2x = ${t} ⇒ x = ${x2}. Aradaki bölgede toplam ${q-p} ≠ ${t}. Toplam <b>${x1+x2}</b>.`)},
 m8h:()=>{const h=R(10,40),d=R(1,6);const v=2*d+1;return SN(v,[2*d,d,v+1,2*d+2],'m8',2,`Bir makinenin ürettiği vidaların uzunluğu ${h} mm olmalı ve bu değerden sapma en fazla ${d} mm olmalıdır. Kabul edilen vidaların uzunluğu tam sayı mm olarak kaç farklı değer alabilir?`,`|L − ${h}| ≤ ${d} ⇒ ${h-d} ≤ L ≤ ${h+d} ⇒ <b>${v}</b> değer.`)},
 m8i:()=>{const a=R(2,9);return SN(2*a*a,[a*a,4*a*a,a*a/2,4*a],'m8',3,`Analitik düzlemde |x| + |y| = ${a} denkleminin sınırladığı bölgenin alanı kaç birim karedir?`,`Köşegenleri ${2*a} olan kare: ${2*a}·${2*a}/2 = <b>${2*a*a}</b>.`)},
 m8j:()=>{const a=R(-4,6),b=R(1,7);return SN(a*b,[a+b,a-b,b-a,a*b+1].filter(x=>x!==a*b),'m8',3,`|x − a| ≤ b eşitsizliğinin çözüm kümesi [${fmt(a-b)}, ${a+b}] olduğuna göre a · b kaçtır?`,`a − b = ${fmt(a-b)}, a + b = ${a+b} ⇒ a = ${fmt(a)}, b = ${b} ⇒ a·b = <b>${fmt(a*b)}</b>.`)},
 m8k:()=>{const a=R(-3,3),b=R(2,5),k=R(1,3);// | |x-a| - b | = k , k<b
  if(k>=b)return null;const sols=[a+b+k,a-b-k,a+b-k,a-b+k];const v=sols.reduce((s,x)=>s+x,0);return SN(v,[2*a,v+2*k,sols[0]+sols[1],v-1],'m8',3,`||x ${a<0?'+ '+(-a):'− '+a}| − ${b}| = ${k} denklemini sağlayan x değerlerinin toplamı kaçtır?`,`|x ${a<0?'+ '+(-a):'− '+a}| = ${b+k} veya ${b-k} ⇒ dört kök: ${sols.map(fmt).join(', ')}. Toplam <b>${fmt(v)}</b>.`)}
});
})();
