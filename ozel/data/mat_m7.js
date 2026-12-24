// Matematik m7 — Gerçek Sayı Aralıkları ve Eşitsizlikler. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;
TBILGI.push(
['m7','a < x < b koşulunu sağlayan gerçek sayıların kümesine [[açık aralık]] denir ve (a, b) ile gösterilir.',['kapalı aralık','yarı açık aralık','boş küme'],['açık aralık']],
['m7','a ≤ x ≤ b koşulunu sağlayan sayıların kümesi [[kapalı aralık]] olup [a, b] ile gösterilir.',['açık aralık','sonsuz aralık','tam sayı aralığı'],['kapalı aralık']],
['m7','[a, b) aralığı a’yı içerir, b’yi [[içermez]].',['içerir','iki kez içerir','sonsuz kez içerir'],['kapsamaz']],
['m7','Sayı doğrusunda içi dolu nokta sınırın aralığa [[dâhil]] olduğunu gösterir.',['dâhil olmadığını','sonsuz olduğunu','negatif olduğunu'],['ait']],
['m7','Sayı doğrusunda içi boş nokta sınırın aralığa [[dâhil olmadığını]] gösterir.',['dâhil olduğunu','tam sayı olduğunu','pozitif olduğunu'],['ait olmadığını']],
['m7','x > a koşulu aralık olarak [[(a, ∞)]] biçiminde yazılır.',['[a, ∞)','(−∞, a)','(−∞, a]'],['(a, +∞)']],
['m7','Sonsuzluk sembolü bir sayı olmadığı için yanında her zaman [[açık parantez]] kullanılır.',['köşeli parantez','dolu nokta','eşit işareti'],['normal parantez']],
['m7','İki aralığın kesişimi, her iki aralıkta da bulunan sayıların [[ortak kısmıdır]].',['birleşimidir','farkıdır','tümleyenidir'],['ortak bölgesidir']],
['m7','İki aralığın birleşimi, aralıklardan [[en az birinde]] bulunan sayıların kümesidir.',['her ikisinde','hiçbirinde','yalnız birincisinde'],['herhangi birinde']],
['m7','[a, b] aralığında (a ve b tam sayı) [[b − a + 1]] tane tam sayı vardır.',['b − a','b − a − 1','b + a'],['b eksi a artı bir']],
['m7','(a, b) açık aralığında (a ve b tam sayı) [[b − a − 1]] tane tam sayı vardır.',['b − a','b − a + 1','b + a − 1'],['b eksi a eksi bir']],
['m7','Bir eşitsizliğin her iki tarafına aynı sayı eklendiğinde eşitsizlik [[yön değiştirmez]].',['yön değiştirir','eşitliğe döner','geçersiz olur'],['bozulmaz']],
['m7','Eşitsizliğin her iki tarafı pozitif bir sayıyla çarpılırsa yön [[değişmez]].',['değişir','tersine döner','kaybolur'],['aynı kalır']],
['m7','Eşitsizliğin her iki tarafı negatif bir sayıyla çarpılır ya da bölünürse yön [[değişir]].',['değişmez','sıfırlanır','iki kat artar'],['ters döner']],
['m7','Aynı yönlü iki eşitsizlik taraf tarafa [[toplanabilir]].',['çıkarılabilir','bölünebilir','çarpılamaz ve toplanamaz'],['toplanır']],
['m7','Eşitsizlikler taraf tarafa [[çıkarılamaz]]; önce ikinci eşitsizlik −1 ile çarpılıp toplanır.',['her zaman çıkarılır','bölünür','çarpılır'],['doğrudan çıkarılmaz']],
['m7','a < x < b ve c < y < d ise x − y aralığı [[(a − d, b − c)]] olur.',['(a − c, b − d)','(a + c, b + d)','(c − a, d − b)'],['(a−d , b−c)']],
['m7','İşaretleri belirsiz aralıklarda x·y çarpımının sınırları, uç noktaların [[dört çarpımı]] karşılaştırılarak bulunur.',['toplamı','farkı','ortalaması'],['tüm çarpımları']],
['m7','x² ifadesinin en küçük değeri, x’in aralığı 0’ı içeriyorsa [[0]]dır.',['1','uç noktaların karesi','negatif'],['sıfır']],
['m7','a > 0 ve b > 0 için a < b ise 1/a [[>]] 1/b olur.',['<','=','≤'],['büyüktür']],
['m7','0 < a < 1 ise a² < a < √a sıralaması [[doğrudur]].',['yanlıştır','tersidir','tanımsızdır'],['geçerlidir']],
['m7','a > 1 ise √a < a < a² sıralaması [[doğrudur]].',['yanlıştır','tersidir','belirsizdir'],['geçerlidir']],
['m7','Birinci dereceden bir bilinmeyenli eşitsizlik ax + b > 0 biçimindedir ve çözüm kümesi bir [[aralıktır]].',['tek sayıdır','boş kümedir her zaman','iki sayıdır'],['aralık']],
['m7','x ≤ 3 ve x > −1 koşulları birlikte [[(−1, 3]]] aralığını verir.',['[−1, 3)','(−1, 3)','[−1, 3]'],['−1 hariç 3 dâhil']],
['m7','Çözüm kümesi tüm gerçek sayılar olan eşitsizliklere [[her zaman doğru]] eşitsizlik denir.',['çelişkili','tanımsız','boş'],['özdeş']],
['m7','Hiçbir x değeri için sağlanmayan eşitsizliğin çözüm kümesi [[boş küme]]dir.',['R','{0}','tam sayılar'],['∅']],
['m7','Gerçek hayatta “en az” ifadesi [[≥]] sembolüyle gösterilir.',['≤','<','>'],['büyük eşit']],
['m7','“En fazla” ifadesi eşitsizlikte [[≤]] sembolüyle gösterilir.',['≥','>','<'],['küçük eşit']],
['m7','“Den fazla” ifadesi [[>]] sembolüyle, sınır dâhil edilmeden gösterilir.',['≥','≤','<'],['büyüktür']],
['m7','−3 ≤ x < 2 eşitsizliğini sağlayan tam sayıların toplamı [[−5]]tir.',['−3','0','−6'],['eksi beş']],
['m7','Kesirli eşitsizliklerde paydalar pozitifse her taraf paydaların [[EKOK’u]] ile çarpılarak kesirden kurtulunur.',['EBOB’u','toplamı','farkı'],['ortak katı']],
['m7','2x + 3 > 0 ve x < 5 şartlarını birlikte sağlayan x’ler [[(−3/2, 5)]] aralığındadır.',['(−3/2, 5]','(3/2, 5)','[−3/2, 5)'],['−1,5 ile 5 arası (uçlar hariç)']]
);
const nd=(a,b,l,r)=>SK.sayiDogrusu({aralik:[Math.min(a,-1)-1,b+1],tara:[[a,b]],isaret:[[a,'',!l],[b,'',!r]]});
TSORU.push(
['m7',5,'[−2, 5) aralığında kaç tane tam sayı vardır?',['5','6','7','8','9'],2,'−2 dâhil, 5 hariç: −2, −1, 0, 1, 2, 3, 4 ⇒ 7 tam sayı.',7],
['m7',5,'3x − 5 < 2x + 4 eşitsizliğini sağlayan en büyük x tam sayısı kaçtır?',['7','8','9','10','11'],1,'3x − 2x < 4 + 5 ⇒ x < 9 ⇒ en büyük tam sayı 8.',8],
['m7',5,'−3 ≤ 2x + 1 < 7 eşitsizliğini sağlayan x tam sayılarının toplamı kaçtır?',['−2','−1','0','1','3'],2,'−4 ≤ 2x < 6 ⇒ −2 ≤ x < 3 ⇒ x ∈ {−2, −1, 0, 1, 2}, toplam 0.',0],
['m7',6,'A = [−1, 4] ve B = (2, 7] olduğuna göre A ∩ B aşağıdakilerden hangisidir?',['[−1, 7]','(2, 4]','[2, 4]','(2, 4)','[−1, 2)'],1,'Ortak kısım 2’den büyük (2 hariç), 4’e kadar (4 dâhil): (2, 4].'],
['m7',6,'x ∈ [−3, 2] olduğuna göre 2x − 1 ifadesinin bulunduğu aralık hangisidir?',['[−7, 3]','[−5, 3]','(−7, 3)','[−6, 4]','[−7, 1]'],0,'−6 ≤ 2x ≤ 4 ⇒ −7 ≤ 2x − 1 ≤ 3.'],
['m7',6,'−2 < x < 3 ve 1 < y < 4 olduğuna göre x − y ifadesinin bulunduğu aralık hangisidir?',['(−3, −1)','(−6, 2)','(−1, 7)','(−3, 2)','(−6, −1)'],1,'−4 < −y < −1. Taraf tarafa toplanır: −6 < x − y < 2.'],
['m7',7,'2 ≤ x ≤ 5 olduğuna göre x² + 1 ifadesinin alabileceği en büyük ve en küçük değerlerin toplamı kaçtır?',['26','29','31','34','36'],2,'x pozitif aralıkta ⇒ 4 ≤ x² ≤ 25 ⇒ 5 ≤ x² + 1 ≤ 26. Toplam 5 + 26 = 31.',31],
['m7',7,'(x − 3)/2 ≥ (x + 1)/3 eşitsizliğini sağlayan en küçük x tam sayısı kaçtır?',['9','10','11','12','13'],2,'Her iki taraf 6 ile çarpılır: 3x − 9 ≥ 2x + 2 ⇒ x ≥ 11.',11],
['m7',8,'x ve y gerçek sayılardır.<br>−4 < x < 2<br>−1 < y < 3<br>olduğuna göre x · y çarpımının alabileceği en büyük tam sayı değeri kaçtır?',['3','4','5','6','11'],2,'Uç çarpımlar: (−4)(−1) = 4, (−4)(3) = −12, 2(−1) = −2, 2·3 = 6 ⇒ −12 < x·y < 6. En büyük tam değer 5.',5],
['m7',8,'a < 0 < b ve |a| > |b| olduğuna göre aşağıdakilerden hangisi <u>kesinlikle</u> doğrudur?',['a + b > 0','a + b < 0','a · b > 0','b − a < 0','a² < b²'],1,'Negatif sayının mutlak değeri daha büyük olduğundan toplam negatiftir: a + b < 0.'],
['m7',8,'A = (−∞, 3) ve B = [−1, ∞) olduğuna göre A ∩ B aralığında kaç tam sayı vardır?',['3','4','5','6','Sonsuz'],1,'A ∩ B = [−1, 3) ⇒ −1, 0, 1, 2 ⇒ 4 tam sayı.',4],
['m7',8,'x bir pozitif tam sayıdır. 1/x > 1/5 olduğuna göre x’in alabileceği değerlerin toplamı kaçtır?',['6','10','15','14','5'],1,'Pozitif sayılarda 1/x > 1/5 ⇒ x < 5 ⇒ x ∈ {1, 2, 3, 4}, toplam 10.',10],
['m7',9,'x ∈ (−3, 5] ve y ∈ [−2, 4) olduğuna göre x² − y ifadesinin alabileceği en büyük tam sayı değeri kaçtır?',['21','23','25','27','29'],3,'x² en çok 25 (x = 5 dâhil), −y en çok 2 (y = −2 dâhil) ⇒ en büyük değer 25 + 2 = 27.',27],
['m7',9,'Bir taksinin açılış ücreti 30 TL, kilometre başına ücret 12 TL’dir. Bir yolcunun ödediği ücret en az 150 TL, en fazla 210 TL olduğuna göre yolcu tam sayı olarak kaç farklı kilometre yol gitmiş olabilir?',['5','6','7','10','15'],1,'150 ≤ 30 + 12k ≤ 210 ⇒ 120 ≤ 12k ≤ 180 ⇒ 10 ≤ k ≤ 15 ⇒ 6 farklı değer.',6],
['m7',9,'−1 < (3 − 2x)/5 ≤ 3 eşitsizliğini sağlayan kaç tane x tam sayısı vardır?',['8','9','10','11','12'],2,'−5 < 3 − 2x ≤ 15 ⇒ −8 < −2x ≤ 12 ⇒ −6 ≤ x < 4 (−2 ile bölünce yön değişir) ⇒ −6, …, 3: 10 tam sayı.',10],
['m7',9,'x ve y tam sayılardır.<br>2 < x < 7<br>−3 < y < 4<br>olduğuna göre x − 2y ifadesinin alabileceği en büyük değer kaçtır?',['8','9','10','11','12'],2,'x en büyük 6, y en küçük −2 ⇒ 6 − 2(−2) = 10.',10],
['m7',9,'Aşağıdaki sayı doğrusunda taranarak gösterilen aralık, verilen eşitsizliklerden hangisinin çözüm kümesidir?'+nd(-2,3,true,false),['−5 ≤ 2x − 1 < 5','−5 < 2x − 1 ≤ 5','−3 ≤ x + 1 < 2','−4 < 2x ≤ 6','−2 < x ≤ 3'],0,'Taranan bölge [−2, 3). −5 ≤ 2x − 1 < 5 ⇒ −4 ≤ 2x < 6 ⇒ −2 ≤ x < 3 ✓.'],
['m7',10,'0 < a < 1 < b olduğuna göre aşağıdakilerden hangisinin değeri en büyüktür?',['a','a · b','b / a','a / b','a²'],2,'b > 1 ve 0 < a < 1 ⇒ b/a > b > a·b. Ayrıca a/b < a ve a² < a. En büyük b/a.'],
['m7',10,'x ve y pozitif tam sayılardır. 3x + 4y < 30 eşitsizliğini sağlayan kaç farklı (x, y) ikilisi vardır?',['24','26','28','30','32'],2,'y = 1: x ≤ 8 (8); y = 2: x ≤ 7 (7); y = 3: x ≤ 5 (5); y = 4: x ≤ 4 (4); y = 5: x ≤ 3 (3); y = 6: x ≤ 1 (1). Toplam 28.',28]
);
OZET.push(['m7','Gerçek Sayı Aralıkları ve Eşitsizlikler',[
 'Aralıklar: (a, b) açık, [a, b] kapalı, [a, b) ve (a, b] yarı açık; ∞ yanında her zaman parantez. Dolu nokta dâhil, boş nokta hariç.',
 'Tam sayı adedi: [a, b] → b − a + 1, (a, b) → b − a − 1, yarı açık → b − a.',
 'Kesişim: ortak kısım; birleşim: en az birinde olanlar.',
 'Kurallar: sayı ekleme ve pozitifle çarpma yönü değiştirmez; negatifle çarpma/bölme yönü çevirir.',
 'Taraf tarafa toplama yapılır; çıkarma için ikinci eşitsizlik −1 ile çarpılıp toplanır: x − y ∈ (a − d, b − c).',
 'Çarpım ve kare: uç değerlerin tüm çarpımları karşılaştırılır; aralık 0’ı içeriyorsa x²’nin en küçük değeri 0.',
 'Sözel ifadeler: en az ≥, en fazla ≤, den fazla >, den az <.'],
 'Negatif bir sayıyla çarpıp böldüğünde eşitsizliğin yönünü çevirmeyi unutma.',
 [[SK.sayiDogrusu({aralik:[-4,5],tara:[[-2,3]],isaret:[[-2,'−2'],[3,'3',true]]}),'[−2, 3) aralığı: −2 dâhil (dolu), 3 hariç (boş)']]]);
GEN.ekle({
 m7a:()=>{const a=R(-6,2),b=R(a+2,a+10);const tip=P(['[]','()','[)','(]']);const v=b-a+1-(tip[0]==='('?1:0)-(tip[1]===')'?1:0);return SN(v,[v+1,v-1,b-a+1===v?v+2:b-a+1,b-a+2],'m7',1,`${tip[0]}${fmt(a)}, ${b}${tip[1]} aralığında kaç tane tam sayı vardır?`,`${tip[0]==='['?'Sol uç dâhil':'Sol uç hariç'}, ${tip[1]===']'?'sağ uç dâhil':'sağ uç hariç'} ⇒ <b>${v}</b> tam sayı.`)},
 m7b:()=>{const a=R(2,6),c=R(1,a-1),b=R(-9,9),d=R(-9,9);const k=(d-b)/(a-c);const sinir=Math.ceil(k)-1===k-1&&Number.isInteger(k)?k-1:Math.floor(k);const v=Number.isInteger(k)?k-1:Math.floor(k);return SN(v,[v+1,v-1,v+2,-v===v?v+3:-v],'m7',1,`${a}x ${b<0?'− '+(-b):'+ '+b} < ${c}x ${d<0?'− '+(-d):'+ '+d} eşitsizliğini sağlayan en büyük x tam sayısı kaçtır?`,`${a-c}x < ${d-b} ⇒ x < ${fr(d-b,a-c)} ⇒ en büyük tam sayı <b>${v}</b>.`)},
 m7c:()=>{const a=R(2,4),b=R(-5,5),x1=R(-5,0),x2=R(x1+2,x1+7);const L=a*x1+b,U=a*x2+b;let top=0;for(let x=x1;x<x2;x++)top+=x;return SN(top,[top+x2,top-x1,top+1,x2+x1],'m7',2,`${fmt(L)} ≤ ${a}x ${b<0?'− '+(-b):'+ '+b} < ${fmt(U)} eşitsizliğini sağlayan x tam sayılarının toplamı kaçtır?`,`${b<0?'Her tarafa '+(-b)+' eklenir':'Her taraftan '+b+' çıkarılır'}, sonra ${a}’ya bölünür: ${fmt(x1)} ≤ x < ${fmt(x2)}. Tam sayıların toplamı <b>${fmt(top)}</b>.`)},
 m7d:()=>{const a=R(-6,0),b=R(a+2,a+7),c=R(-3,2),d=R(c+2,c+6);const dogru=`(${fmt(a-d)}, ${fmt(b-c)})`;return S(dogru,[`(${fmt(a-c)}, ${fmt(b-d)})`,`(${fmt(a+c)}, ${fmt(b+d)})`,`[${fmt(a-d)}, ${fmt(b-c)}]`,`(${fmt(c-b)}, ${fmt(d-a)})`].filter(x=>x!==dogru),'m7',2,`${fmt(a)} < x < ${fmt(b)} ve ${fmt(c)} < y < ${fmt(d)} olduğuna göre x − y ifadesinin bulunduğu aralık hangisidir?`,`${fmt(-d)} < −y < ${fmt(-c)}. Taraf tarafa toplanır: <b>${fmt(a-d)} < x − y < ${fmt(b-c)}</b>.`)},
 m7e:()=>{const a=R(-5,-1),b=R(1,5),c=R(-4,-1),d=R(1,5);const L=[a*c,a*d,b*c,b*d];const mx=Math.max(...L);const v=mx-1;return SN(v,[mx,v-1,Math.min(...L)+1,a*c],'m7',3,`${fmt(a)} < x < ${b} ve ${fmt(c)} < y < ${d} olduğuna göre x · y çarpımının alabileceği en büyük tam sayı değeri kaçtır?`,`Uç çarpımlar: ${L.map(fmt).join(', ')} ⇒ ${fmt(Math.min(...L))} < xy < ${mx}. Uçlar dâhil olmadığından en büyük tam değer <b>${v}</b>.`)},
 m7f:()=>{const x1=R(1,4),x2=R(x1+1,x1+5);const v=x2*x2+1+x1*x1+1;return SN(v,[x2*x2+1,x2*x2+x1*x1,v+2,(x1+x2)**2],'m7',2,`${x1} ≤ x ≤ ${x2} olduğuna göre x² + 1 ifadesinin alabileceği en büyük ve en küçük değerlerin toplamı kaçtır?`,`Pozitif aralıkta kare artar: ${x1*x1+1} ≤ x² + 1 ≤ ${x2*x2+1} ⇒ toplam <b>${v}</b>.`)},
 m7g:()=>{const a=R(10,60),b=P([5,8,10,12,15]);const k1=R(5,15),k2=R(k1+2,k1+9);const v=k2-k1+1;return SN(v,[v-1,v+1,k2-k1,k2],'m7',2,`Bir otoparkın giriş ücreti ${a} TL, saatlik ücreti ${b} TL’dir. Bir sürücünün ödediği ücret en az ${a+b*k1} TL, en fazla ${a+b*k2} TL olduğuna göre araç tam saat olarak kaç farklı süre park etmiş olabilir?`,`${a+b*k1} ≤ ${a} + ${b}t ≤ ${a+b*k2} ⇒ ${k1} ≤ t ≤ ${k2} ⇒ <b>${v}</b> farklı değer.`)},
 m7h:()=>{const a=R(2,4),b=R(4,8),c=R(15,40);let n=0;for(let y=1;y<50;y++)for(let x=1;x<50;x++)if(a*x+b*y<c)n++;if(n<3||n>60)return null;return SN(n,[n+1,n-1,n+2,n-2],'m7',3,`x ve y pozitif tam sayılardır. ${a}x + ${b}y < ${c} eşitsizliğini sağlayan kaç farklı (x, y) ikilisi vardır?`,`y = 1, 2, … değerleri için x’in alabileceği değerler ayrı ayrı sayılır ve toplanır: <b>${n}</b>.`)},
 m7i:()=>{const a=R(-4,0),b=R(1,5);const dogru=`[${fmt(2*a-1)}, ${2*b-1}]`;return S(dogru,[`[${fmt(2*a+1)}, ${2*b+1}]`,`(${fmt(2*a-1)}, ${2*b-1})`,`[${fmt(2*a)}, ${2*b}]`,`[${fmt(a-1)}, ${b-1}]`],'m7',1,`x ∈ [${fmt(a)}, ${b}] olduğuna göre 2x − 1 ifadesinin bulunduğu aralık hangisidir?`,`${fmt(2*a)} ≤ 2x ≤ ${2*b} ⇒ <b>${fmt(2*a-1)} ≤ 2x − 1 ≤ ${2*b-1}</b>.`)},
 m7j:()=>{const p=R(2,4),q=p+1;const a=R(1,6),b=R(1,6);// (x-a)/p >= (x+b)/q => q(x-a) >= p(x+b) => x >= qa+pb
  const v=q*a+p*b;return SN(v,[v-1,v+1,q*a-p*b,p*a+q*b===v?v+2:p*a+q*b],'m7',2,`(x − ${a})/${p} ≥ (x + ${b})/${q} eşitsizliğini sağlayan en küçük x tam sayısı kaçtır?`,`Her iki taraf ${p*q} ile çarpılır: ${q}x − ${q*a} ≥ ${p}x + ${p*b} ⇒ x ≥ <b>${v}</b>.`)}
});
})();
