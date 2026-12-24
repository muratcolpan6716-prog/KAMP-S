// Matematik m6 — Köklü İfadeler. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr,gcd}=GENH;
TBILGI.push(
['m6','ⁿ√a ifadesinde n’ye kökün [[derecesi]] denir.',['tabanı','katsayısı','üssü'],['kök derecesi']],
['m6','Karekökte kök derecesi 2’dir ve genellikle [[yazılmaz]].',['3 yazılır','0 yazılır','iki kez yazılır'],['gösterilmez']],
['m6','Çift dereceli kökün içi [[negatif olamaz]] (gerçek sayılarda).',['pozitif olamaz','sıfır olamaz','tam sayı olmalıdır'],['sıfırdan küçük olamaz']],
['m6','Tek dereceli kökün içi [[negatif olabilir]]; örneğin ³√(−8) = −2.',['negatif olamaz','sıfır olamaz','pozitif olmalıdır'],['negatif de olabilir']],
['m6','√(a²) ifadesi [[|a|]]ya eşittir.',['a','−a','a²'],['a’nın mutlak değeri']],
['m6','ⁿ√(aⁿ) ifadesi n tek ise [[a]]ya eşittir.',['|a|','−a','aⁿ'],['a sayısının kendisine']],
['m6','Köklü ifade üslü biçimde ⁿ√(aᵐ) = [[a^(m/n)]] olarak yazılır.',['a^(n/m)','a^(m·n)','a^(m−n)'],['a üzeri m bölü n']],
['m6','√a · √b = [[√(a·b)]] eşitliği a, b ≥ 0 için geçerlidir.',['√(a + b)','√a + √b','a·√b'],['√(ab)']],
['m6','√a / √b = [[√(a/b)]] (a ≥ 0, b > 0).',['√(a − b)','√a − √b','a/√b'],['√(a/b)']],
['m6','Köklü ifadelerde toplama-çıkarma yalnızca kök içleri [[aynı]] olan terimler arasında yapılır.',['farklı','sıfır','negatif'],['eşit']],
['m6','√a + √b ifadesi genel olarak √(a + b)’ye [[eşit değildir]].',['eşittir','her zaman eşittir','iki katıdır'],['eşit olmaz']],
['m6','a√b ifadesinde a’yı köke almak için [[a²]] kök içindeki sayıyla çarpılır: a√b = √(a²b).',['a','2a','√a'],['a’nın karesi']],
['m6','√50 ifadesi kök dışına çıkarılarak [[5√2]] biçiminde yazılır.',['2√5','25√2','10√5'],['5 kök 2']],
['m6','Paydadaki √a ifadesini yok etmek için pay ve payda [[√a]] ile çarpılır.',['a','a²','1/a'],['kök a']],
['m6','Paydada √a − √b varsa pay ve payda [[√a + √b]] (eşleniği) ile çarpılır.',['√a − √b','a − b','√(ab)'],['eşleniği']],
['m6','(√a + √b)(√a − √b) çarpımı [[a − b]]ye eşittir.',['a + b','√(a − b)','a² − b²'],['a eksi b']],
['m6','√(a ± 2√b) ifadesi, toplamı a ve çarpımı b olan x, y için [[√x ± √y]] biçiminde yazılır (x > y).',['x ± y','√(x ± y)','x·y'],['√x ± √y']],
['m6','√(7 + 4√3) ifadesi [[2 + √3]]e eşittir.',['4 + √3','√7 + 2√3','3 + √2'],['√4 + √3']],
['m6','Köklü sayıları karşılaştırmak için katsayılar [[kök içine]] alınır.',['kök dışına','paydaya','üsse'],['kökün içine']],
['m6','Farklı dereceli kökler karşılaştırılırken kök dereceleri [[eşitlenir]].',['toplanır','silinir','çarpılmaz'],['ortak dereceye getirilir']],
['m6','√2 ≈ 1,41 ve √3 ≈ [[1,73]] değerleri hesaplarda sıkça kullanılır.',['1,41','2,23','1,57'],['1,732']],
['m6','√n sayısı, n tam kare değilse [[irrasyonel]]dir.',['rasyonel','tam sayı','doğal sayı'],['irrasyonel sayı']],
['m6','Bir köklü sayının hangi ardışık tam sayılar arasında olduğu, kök içine en yakın [[tam kareler]] bulunarak belirlenir.',['asal sayılar','tek sayılar','tam küpler'],['tam kare sayılar']],
['m6','√(x − a) ifadesinin tanımlı olması için [[x ≥ a]] olmalıdır.',['x ≤ a','x > 0','x ≠ a'],['x a’ya eşit ya da büyük']],
['m6','Paydada bulunan √(x − a) için tanım şartı [[x > a]]dır.',['x ≥ a','x < a','x ≠ 0'],['x a’dan büyük']],
['m6','ᵐ√(ⁿ√a) ifadesi [[ᵐⁿ√a]]ya eşittir.',['ᵐ⁺ⁿ√a','ᵐ⁻ⁿ√a','a^(m·n)'],['m·n. dereceden kök a']],
['m6','√x + √y = a ve √x − √y = b ise x − y = [[a·b]]dir.',['a + b','a² − b²','a/b'],['ab']],
['m6','Sonsuz iç içe kök √(a + √(a + …)) = x ise x² = [[a + x]] denklemi kurulur.',['a − x','a·x','x − a'],['x + a']],
['m6','0 < a < 1 ise √a sayısı a’dan [[büyüktür]].',['küçüktür','eşittir','negatiftir'],['daha büyüktür']],
['m6','a > 1 ise √a sayısı a’dan [[küçüktür]].',['büyüktür','eşittir','iki katıdır'],['daha küçüktür']],
['m6','Kenarı a olan karenin köşegeni [[a√2]]dir.',['2a','a√3','a/2'],['a kök 2']],
['m6','√(0,0004) ifadesinin değeri [[0,02]]dir.',['0,2','0,002','0,04'],['2/100']],
['m6','³√a · ³√b = [[³√(a·b)]] eşitliği her a, b gerçek sayısı için geçerlidir.',['³√(a + b)','√(ab)','³√a + ³√b'],['küp kök ab']]
);
TSORU.push(
['m6',5,'√50 + √18 − √8 işleminin sonucu kaçtır?',['4√2','5√2','6√2','8√2','√60'],2,'√50 = 5√2, √18 = 3√2, √8 = 2√2 ⇒ 5√2 + 3√2 − 2√2 = 6√2.','6*Math.sqrt(2)'],
['m6',5,'√12 · √3 işleminin sonucu kaçtır?',['3','4','6','2√3','9'],2,'√12 · √3 = √36 = 6.',6],
['m6',5,'a = 2√3, b = 3√2, c = √17 olduğuna göre aşağıdakilerden hangisi doğrudur?',['a < b < c','a < c < b','b < a < c','c < a < b','b < c < a'],1,'Katsayılar köke alınır: a = √12, b = √18, c = √17 ⇒ a < c < b.'],
['m6',6,'6/√3 ifadesinin eşiti aşağıdakilerden hangisidir?',['√3','2√3','3√2','6√3','√2'],1,'Pay ve payda √3 ile çarpılır: 6√3/3 = 2√3.','2*Math.sqrt(3)'],
['m6',6,'³√(−27) + ⁴√16 işleminin sonucu kaçtır?',['−5','−1','1','5','tanımsız'],1,'³√(−27) = −3 (tek dereceli kök negatif olabilir), ⁴√16 = 2 ⇒ −1.',-1],
['m6',6,'√0,09 + √0,16 işleminin sonucu kaçtır?',['0,25','0,5','0,7','0,07','5'],2,'√0,09 = 0,3; √0,16 = 0,4 ⇒ 0,7.',0.7],
['m6',7,'1 / (√3 − √2) ifadesinin eşiti hangisidir?',['√3 − √2','√3 + √2','1','5','√6'],1,'Eşlenikle çarp: (√3 + √2)/(3 − 2) = √3 + √2.','Math.sqrt(3)+Math.sqrt(2)'],
['m6',7,'√(x − 3) + √(5 − x) ifadesini tanımlı yapan kaç tane x tam sayısı vardır?',['1','2','3','4','5'],2,'x − 3 ≥ 0 ve 5 − x ≥ 0 ⇒ 3 ≤ x ≤ 5 ⇒ x ∈ {3, 4, 5}: 3 tane.',3],
['m6',8,'√(7 + 4√3) ifadesinin eşiti aşağıdakilerden hangisidir?',['1 + √3','2 + √3','3 + √2','4 + √3','√7 + 2'],1,'7 + 4√3 = 7 + 2√12. Toplamı 7, çarpımı 12 olan sayılar 4 ve 3 ⇒ √4 + √3 = 2 + √3.','2+Math.sqrt(3)'],
['m6',8,'a = √5 − 2 olduğuna göre a + 1/a toplamı kaçtır?',['4','2√5','√5 + 2','2√5 − 4','5'],1,'1/a = 1/(√5 − 2) = √5 + 2 (eşlenik, payda 5 − 4 = 1). a + 1/a = 2√5.','2*Math.sqrt(5)'],
['m6',8,'x < 0 < y olmak üzere √(x²) + √((y − x)²) ifadesinin eşiti hangisidir?',['y','−y','y − 2x','2x − y','y + 2x'],2,'√(x²) = |x| = −x; y − x > 0 ⇒ √((y − x)²) = y − x. Toplam −x + y − x = y − 2x.'],
['m6',8,'3√2 sayısı aşağıdaki ardışık tam sayılardan hangileri arasındadır?',['2 ile 3','3 ile 4','4 ile 5','5 ile 6','6 ile 7'],2,'3√2 = √18. 16 < 18 < 25 ⇒ 4 < √18 < 5.'],
['m6',8,'√48 − √27 + √75 = a√3 olduğuna göre a kaçtır?',['4','5','6','7','8'],2,'4√3 − 3√3 + 5√3 = 6√3 ⇒ a = 6.',6],
['m6',9,'³√2 · ⁶√2 işleminin sonucu aşağıdakilerden hangisidir?',['⁹√4','√2','³√4','2','⁶√4'],1,'2^(1/3) · 2^(1/6) = 2^(1/3 + 1/6) = 2^(1/2) = √2.','Math.sqrt(2)'],
['m6',9,'(√5 + √3)² − (√5 − √3)² işleminin sonucu kaçtır?',['2√15','4√15','8','16','15'],1,'(a + b)² − (a − b)² = 4ab ⇒ 4·√5·√3 = 4√15.','4*Math.sqrt(15)'],
['m6',9,'√x + √y = 7<br>√x − √y = 1<br>olduğuna göre x − y kaçtır?',['6','7','8','12','49'],1,'x − y = (√x + √y)(√x − √y) = 7 · 1 = 7.',7],
['m6',9,'Kenar uzunluğu √8 cm olan karenin köşegen uzunluğu kaç cm’dir?',['2√2','4','4√2','8','16'],1,'Köşegen = kenar·√2 = √8·√2 = √16 = 4.',4],
['m6',10,'x = √(5 + √(5 + √(5 + …))) olduğuna göre x kaçtır?',['(1 + √21)/2','(1 + √5)/2','√5','5/2','(1 + √20)/2'],0,'x = √(5 + x) ⇒ x² − x − 5 = 0 ⇒ x = (1 + √21)/2 (pozitif kök).','(1+Math.sqrt(21))/2'],
['m6',10,'√(11 − 2√30) ifadesinin eşiti aşağıdakilerden hangisidir?',['√6 − √5','√5 − √6','√11 − √30','6 − √5','√30 − 5'],0,'Toplamı 11, çarpımı 30 olan sayılar 6 ve 5 ⇒ √6 − √5 (büyük önce yazılır, sonuç pozitif olmalı).','Math.sqrt(6)-Math.sqrt(5)']
);
OZET.push(['m6','Köklü İfadeler',[
 'ⁿ√(aᵐ) = a^(m/n). Çift dereceli kökün içi ≥ 0; tek dereceli kökün içi her sayı olabilir.',
 '√(a²) = |a|; ⁿ√(aⁿ) = a (n tek), |a| (n çift).',
 'Çarpma-bölme: √a·√b = √(ab), √a/√b = √(a/b). Toplama: yalnız kök içleri aynıysa (5√2 + 3√2 = 8√2).',
 'Kök dışına çıkarma: √50 = 5√2; içeri alma: a√b = √(a²b). Karşılaştırmada katsayıları içeri al, dereceleri eşitle.',
 'Paydayı rasyonel yapma: √a ile ya da eşlenikle çarp; (√a + √b)(√a − √b) = a − b.',
 'İç içe kök: √(a ± 2√b) = √x ± √y (x + y = a, x·y = b, x > y). Sonsuz kök: x² = a + x.',
 'Tanım: √(x − a) ⇒ x ≥ a; paydada ise x > a. Yaklaşık değerler: √2 ≈ 1,41; √3 ≈ 1,73.'],
 '√a + √b ≠ √(a + b). Toplama ancak benzer köklerde yapılır.',
 [[SK.tablo(['İfade','Eşiti'],[['√8','2√2'],['√12','2√3'],['√18','3√2'],['√27','3√3'],['√32','4√2'],['√48','4√3'],['√50','5√2'],['√75','5√3']]),'Sık kullanılan kök sadeleştirmeleri']]]);
const kok=(k,t)=>k===1?`√${t}`:`${k}√${t}`;
GEN.ekle({
 m6a:()=>{const t=P([2,3,5,6,7]);const a=R(2,5),b=R(2,5),c=R(1,4);const v=a+b-c;if(v<=1)return null;const yz=[kok(a+b+c,t),kok(v+1,t),`${v*t}`,kok(v+2,t)];return Object.assign(S(kok(v,t),yz,'m6',1,`√${a*a*t} + √${b*b*t} − √${c*c*t} işleminin sonucu kaçtır?`,`√${a*a*t} = ${kok(a,t)}, √${b*b*t} = ${kok(b,t)}, √${c*c*t} = ${kok(c,t)} ⇒ <b>${kok(v,t)}</b>.`),{kontrol:v*Math.sqrt(t)})},
 m6b:()=>{const t=P([2,3,5,6,7]),k=R(2,9);return Object.assign(S(`${k}√${t}`,[`${t}√${k}`,`√${k}`,`${k*t}√${t}`,`${k+1}√${t}`],'m6',1,`${k*t}/√${t} ifadesinin eşiti hangisidir?`,`Pay ve payda √${t} ile çarpılır: ${k*t}√${t}/${t} = <b>${k}√${t}</b>.`),{kontrol:k*Math.sqrt(t)})},
 m6c:()=>{const a=R(2,6),b=R(2,6);const t1=P([2,3,5]),t2=P([2,3,5,7]);if(t1===t2)return null;const L=[['a',a*a*t1,`${a}√${t1}`],['b',b*b*t2,`${b}√${t2}`]];const cc=R(5,60);if(cc===L[0][1]||cc===L[1][1]||L[0][1]===L[1][1]||Math.sqrt(cc)%1===0)return null;L.push(['c',cc,`√${cc}`]);const s=L.slice().sort((x,y)=>x[1]-y[1]).map(x=>x[0]).join(' < ');const Y=['a < b < c','a < c < b','b < a < c','b < c < a','c < a < b','c < b < a'].filter(x=>x!==s);return S(s,Y.slice(0,4),'m6',2,`a = ${L[0][2]}, b = ${L[1][2]}, c = ${L[2][2]} olduğuna göre aşağıdakilerden hangisi doğrudur?`,`Katsayılar köke alınır: a = √${L[0][1]}, b = √${L[1][1]}, c = √${cc} ⇒ <b>${s}</b>.`)},
 m6d:()=>{const x=R(2,9),y=R(1,x-1);const a=x+y,b=x*y;if(Math.sqrt(x)%1===0&&Math.sqrt(y)%1===0)return null;const g=s=>Math.sqrt(s)%1===0?String(Math.sqrt(s)):`√${s}`;const dogru=`${g(x)} + ${g(y)}`;return Object.assign(S(dogru,[`${g(a)} + ${g(b)}`,`${g(x)} − ${g(y)}`,`${g(x+1)} + ${g(y)}`,`${g(b)}`].filter(v=>v!==dogru),'m6',3,`√(${a} + 2√${b}) ifadesinin eşiti hangisidir?`,`Toplamı ${a}, çarpımı ${b} olan sayılar ${x} ve ${y} ⇒ <b>${dogru}</b>.`),{kontrol:Math.sqrt(x)+Math.sqrt(y)})},
 m6e:()=>{const a=R(-5,2),b=R(a+2,a+9);const v=b-a+1;return SN(v,[v-1,v+1,b-a,b+a>0?b+a:v+2],'m6',2,`√(x ${a<0?'+ '+(-a):'− '+a}) + √(${b} − x) ifadesini tanımlı yapan kaç tane x tam sayısı vardır?`,`x ≥ ${fmt(a)} ve x ≤ ${b} ⇒ ${fmt(a)} ≤ x ≤ ${b}: <b>${v}</b> tam sayı.`)},
 m6f:()=>{const a=R(3,12),b=R(1,a-1);const v=a*b;return SN(a*b,[a+b,a*a-b*b,a-b,a*b+1].filter(x=>x!==v),'m6',2,`√x + √y = ${a} ve √x − √y = ${b} olduğuna göre x − y kaçtır?`,`x − y = (√x + √y)(√x − √y) = ${a}·${b} = <b>${v}</b>.`)},
 m6g:()=>{const n=R(5,99);if(Math.sqrt(n)%1===0)return null;const k=Math.floor(Math.sqrt(n));const d=`${k} ile ${k+1}`;return S(d,[`${k-1} ile ${k}`,`${k+1} ile ${k+2}`,`${k+2} ile ${k+3}`,`${Math.floor(n/2)} ile ${Math.floor(n/2)+1}`].filter(x=>x!==d),'m6',1,`√${n} sayısı hangi ardışık iki tam sayı arasındadır?`,`${k*k} < ${n} < ${(k+1)*(k+1)} ⇒ <b>${k} < √${n} < ${k+1}</b>.`)},
 m6h:()=>{const a=R(2,9),b=R(2,9);if(a===b)return null;const v=4*Math.sqrt(a*b);const sq=a*b;return Object.assign(S(`4√${sq}`,[`2√${sq}`,`${2*(a+b)}`,`${4*(a+b)}`,`8√${sq}`],'m6',2,`(√${a} + √${b})² − (√${a} − √${b})² işleminin sonucu kaçtır?`,`(x + y)² − (x − y)² = 4xy ⇒ 4·√${a}·√${b} = <b>4√${sq}</b>.`),{kontrol:v})},
 m6i:()=>{const k=R(2,12);return SN(2*k,[k,k+2,4*k,k*k+1],'m6',2,`Kenar uzunluğu √${2*k*k} cm olan karenin köşegen uzunluğu kaç cm’dir?`,`Köşegen = kenar·√2 = √${2*k*k}·√2 = √${4*k*k} = <b>${2*k}</b> cm.`)},
 m6j:()=>{const a=R(2,7),t=P([2,3,5,6,7]);const n=a*a*t;if(n>200)return null;return Object.assign(S(`${a}√${t}`,[`${t}√${a}`,`${a*t}`,`√${a*t}`,`${a*a}√${t}`],'m6',1,`√${n} ifadesinin en sade biçimi hangisidir?`,`${n} = ${a*a}·${t} ⇒ √${n} = <b>${a}√${t}</b>.`),{kontrol:a*Math.sqrt(t)})}
});
})();
