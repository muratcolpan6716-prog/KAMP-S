// Matematik m17 — Fonksiyon Kavramı, Fonksiyon Çeşitleri ve Ters Fonksiyon. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;const g=o=>SK.grafik(o);
TBILGI.push(
['m17','A kümesinin her elemanını B kümesinin yalnız bir elemanıyla eşleyen bağıntıya A’dan B’ye [[fonksiyon]] denir.',['bağıntı olmayan eşleme','dizi','küme'],['fonksiyon']],
['m17','f: A → B fonksiyonunda A kümesine [[tanım kümesi]] denir.',['değer kümesi','görüntü kümesi','evrensel küme'],['tanım kümesi']],
['m17','f: A → B fonksiyonunda B kümesine [[değer kümesi]] denir.',['tanım kümesi','alt küme','tümleyen'],['değer kümesi']],
['m17','Tanım kümesindeki elemanların görüntülerinden oluşan kümeye [[görüntü kümesi]] denir ve f(A) ile gösterilir.',['tanım kümesi','değer kümesi','boş küme'],['görüntü kümesi']],
['m17','Görüntü kümesi, değer kümesinin bir [[alt kümesidir]].',['üst kümesidir','tümleyenidir','elemanıdır'],['alt kümesi']],
['m17','Tanım kümesinde açıkta eleman kalırsa bağıntı [[fonksiyon değildir]].',['fonksiyondur','birebirdir','örtendir'],['fonksiyon belirtmez']],
['m17','Tanım kümesindeki bir eleman iki farklı elemana eşlenirse bağıntı [[fonksiyon değildir]].',['fonksiyondur','sabit fonksiyondur','birim fonksiyondur'],['fonksiyon olmaz']],
['m17','Grafikte y eksenine paralel her doğru grafiği en çok bir noktada kesiyorsa grafik bir [[fonksiyon belirtir]].',['fonksiyon belirtmez','çember belirtir','bağıntı değildir'],['fonksiyondur']],
['m17','s(A) = m ve s(B) = n ise A’dan B’ye tanımlanabilecek fonksiyon sayısı [[nᵐ]]dir.',['mⁿ','m·n','2ᵐⁿ'],['n üzeri m']],
['m17','Farklı elemanların görüntüleri her zaman farklı olan fonksiyona [[birebir]] fonksiyon denir.',['örten','sabit','içine'],['bire bir']],
['m17','Görüntü kümesi değer kümesine eşit olan fonksiyona [[örten]] fonksiyon denir.',['içine','birebir','sabit'],['örten']],
['m17','Değer kümesinde en az bir eleman açıkta kalıyorsa fonksiyon [[içine]] fonksiyondur.',['örten','birim','tek'],['içine']],
['m17','Hem birebir hem örten olan fonksiyonlara [[birebir ve örten]] (eşleme) fonksiyon denir.',['sabit','içine','periyodik'],['eşleme']],
['m17','s(A) = n ise A’dan A’ya tanımlı birebir ve örten fonksiyon sayısı [[n!]]dir.',['nⁿ','2ⁿ','n²'],['n faktöriyel']],
['m17','Tanım kümesinin tüm elemanlarını aynı elemana eşleyen fonksiyona [[sabit fonksiyon]] denir.',['birim fonksiyon','doğrusal fonksiyon','tek fonksiyon'],['sabit']],
['m17','Her elemanı kendisine eşleyen fonksiyona [[birim (özdeşlik) fonksiyon]] denir: I(x) = x.',['sabit fonksiyon','sıfır fonksiyonu','ters fonksiyon'],['birim fonksiyon']],
['m17','f(−x) = f(x) olan fonksiyonlara [[çift fonksiyon]] denir; grafikleri y eksenine göre simetriktir.',['tek fonksiyon','birim fonksiyon','sabit olmayan'],['çift']],
['m17','f(−x) = −f(x) olan fonksiyonlara [[tek fonksiyon]] denir; grafikleri orijine göre simetriktir.',['çift fonksiyon','sabit fonksiyon','periyodik'],['tek']],
['m17','f(x) = x² fonksiyonu bir [[çift]] fonksiyondur.',['tek','birim','birebir'],['çift fonksiyon']],
['m17','f(x) = x³ fonksiyonu bir [[tek]] fonksiyondur.',['çift','sabit','periyodik'],['tek fonksiyon']],
['m17','f fonksiyonunun tersinin olabilmesi için f’nin [[birebir ve örten]] olması gerekir.',['sabit','içine','çift'],['bijektif']],
['m17','f(a) = b ise f⁻¹(b) = [[a]]dır.',['b','1/a','−a'],['a değeri']],
['m17','f(x) = ax + b ise f⁻¹(x) = [[(x − b)/a]]dır.',['(x + b)/a','ax − b','a/(x − b)'],['(x−b)/a']],
['m17','f(x) = (ax + b)/(cx + d) ise f⁻¹(x) = [[(−dx + b)/(cx − a)]]dır.',['(dx − b)/(cx − a)','(ax − b)/(cx + d)','(cx + d)/(ax + b)'],['(−dx+b)/(cx−a)']],
['m17','Bir fonksiyon ile tersinin grafikleri [[y = x doğrusuna]] göre simetriktir.',['x eksenine','y eksenine','orijine'],['y = x’e']],
['m17','(f⁻¹)⁻¹ = [[f]]dir.',['f⁻¹','I','1/f'],['f fonksiyonu']],
['m17','f(x) = x ise f⁻¹(x) = [[x]]tir; birim fonksiyon kendisinin tersidir.',['−x','1/x','0'],['x']],
['m17','Gerçek sayılarda tanımlı fonksiyonlarda paydayı sıfır yapan değerler tanım kümesinden [[çıkarılır]].',['eklenir','iki kez yazılır','değişmez'],['atılır']],
['m17','Parçalı fonksiyonlarda değer hesaplanırken x’in hangi [[aralıkta]] olduğuna bakılır.',['kümede','tabloda','sırada'],['bölgede']],
['m17','f(x) = 3 biçimindeki fonksiyonun grafiği x eksenine [[paralel]] bir doğrudur.',['dik','eğik','çakışık'],['paralel']],
['m17','Bir fonksiyonun grafiğinin x eksenini kestiği noktalarda f(x) = [[0]]dır.',['1','x','tanımsız'],['sıfır']],
['m17','Bir fonksiyonun grafiğinin y eksenini kestiği noktanın ordinatı [[f(0)]]dır.',['f(1)','0','f⁻¹(0)'],['x = 0’daki değer']]
);
TSORU.push(
['m17',5,'f(x) = 3x − 2 olduğuna göre f(2) + f(−1) kaçtır?',['−1','0','1','4','9'],0,'f(2) = 6 − 2 = 4, f(−1) = −3 − 2 = −5 ⇒ 4 + (−5) = −1.',-1],
['m17',5,'A = {1, 2, 3} ve B = {a, b} olduğuna göre A’dan B’ye kaç farklı fonksiyon tanımlanabilir?',['5','6','8','9','12'],2,'s(B)^s(A) = 2³ = 8.',8],
['m17',5,'f(x) = 2x + 6 olduğuna göre f⁻¹(10) kaçtır?',['2','4','8','26','32'],0,'f(a) = 10 ⇒ 2a + 6 = 10 ⇒ a = 2.',2],
['m17',6,'f(x) = (x + 1)/(x − 3) fonksiyonunun en geniş tanım kümesi aşağıdakilerden hangisidir?',['R','R − {−1}','R − {3}','R − {−1, 3}','(3, ∞)'],2,'Paydayı sıfır yapan x = 3 çıkarılır: R − {3}.'],
['m17',6,'f(x + 2) = 3x − 1 olduğuna göre f(5) kaçtır?',['8','11','14','17','20'],0,'x + 2 = 5 ⇒ x = 3 ⇒ f(5) = 9 − 1 = 8.',8],
['m17',6,'Aşağıdaki fonksiyonlardan hangisi çift fonksiyondur?',['f(x) = x³','f(x) = x + 1','f(x) = x² + 4','f(x) = 2x','f(x) = x³ − x'],2,'f(−x) = (−x)² + 4 = x² + 4 = f(x).'],
['m17',7,'f(x) = 4x − 3 olduğuna göre f⁻¹(x) aşağıdakilerden hangisidir?',['(x − 3)/4','(x + 3)/4','4x + 3','1/(4x − 3)','(3 − x)/4'],1,'y = 4x − 3 ⇒ x = (y + 3)/4 ⇒ f⁻¹(x) = (x + 3)/4.'],
['m17',7,'f(x) = x² − 2x olduğuna göre f(a + 1) − f(a − 1) ifadesinin eşiti hangisidir?',['2a','4a','4a − 4','4a + 4','2a − 4'],2,'f(a + 1) = a² − 1, f(a − 1) = a² − 4a + 3 ⇒ fark 4a − 4.'],
['m17',8,'Aşağıda f fonksiyonunun grafiği verilmiştir.'+g({aralik:[-3,5,-2,5],dogru:[[[-2,0],[0,4]],[[0,4],[3,1]],[[3,1],[4,1]]],nokta:[[-2,0,''],[0,4,''],[3,1,''],[4,1,'']]})+'Buna göre f(f(3)) + f(0) kaçtır?',['5','6','7','8','9'],2,'Grafikten f(3) = 1, f(0) = 4. f(1) = 3 (0 ile 3 arasındaki doğru: f(x) = 4 − x). f(f(3)) = f(1) = 3 ⇒ 3 + 4 = 7.',7],
['m17',8,'A = {1, 2, 3, 4} olmak üzere A’dan A’ya tanımlanabilen birebir ve örten fonksiyonların kaç tanesinde f(1) = 2 olur?',['3','4','6','12','24'],2,'f(1) = 2 sabit; kalan 3 eleman kalan 3 değere birebir eşlenir: 3! = 6.',6],
['m17',8,'f(x) = (2x + 1)/(x − 3) fonksiyonunun tersi aşağıdakilerden hangisidir?',['(3x + 1)/(x − 2)','(x − 3)/(2x + 1)','(3x − 1)/(x + 2)','(2x − 1)/(x + 3)','(x + 1)/(2x − 3)'],0,'(ax + b)/(cx + d) ⇒ ters (−dx + b)/(cx − a) = (3x + 1)/(x − 2).'],
['m17',8,'f doğrusal bir fonksiyondur. f(1) = 5 ve f⁻¹(11) = 3 olduğuna göre f(0) kaçtır?',['1','2','3','4','5'],1,'f(3) = 11, f(1) = 5 ⇒ eğim 3 ⇒ f(x) = 3x + 2 ⇒ f(0) = 2.',2],
['m17',9,'f: R → R, f(x) = { x² − 1, x < 2 ise; 3x − 4, x ≥ 2 ise } parçalı fonksiyonu için f(1) + f(3) + f(−2) kaçtır?',['5','6','7','8','9'],3,'f(1) = 0, f(3) = 5, f(−2) = 3 ⇒ 8.',8],
['m17',9,'f(x) = x³ + ax² + bx tek fonksiyon ve f(1) = 4 olduğuna göre b kaçtır?',['1','2','3','4','5'],2,'Tek fonksiyonda çift kuvvetli terimler bulunmaz ⇒ a = 0. f(1) = 1 + b = 4 ⇒ b = 3.',3],
['m17',9,'f(2x − 1) = 6x + 5 olduğuna göre f⁻¹(17) kaçtır?',['2','3','4','5','6'],1,'f(t) için t = 2x − 1 ⇒ x = (t + 1)/2 ⇒ f(t) = 3t + 8. 3t + 8 = 17 ⇒ t = 3.',3],
['m17',9,'s(A) = 3 ve s(B) = 4 olmak üzere A’dan B’ye tanımlanabilen birebir fonksiyonların sayısı kaçtır?',['12','24','36','64','81'],1,'4·3·2 = 24.',24],
['m17',10,'f(x) = (ax − 2)/(x + 3) fonksiyonunun tersi kendisine eşit olduğuna göre a kaçtır?',['−3','−2','2','3','6'],0,'Ters: (−3x − 2)/(x − a). Kendisine eşit olması için −a = 3 ⇒ a = −3.',-3],
['m17',10,'f ve g fonksiyonları için f(x) = 2x + 3 ve f(g(x)) = 4x − 5 olduğuna göre g(3) kaçtır?',['1','2','3','4','5'],1,'2g(x) + 3 = 4x − 5 ⇒ g(x) = 2x − 4 ⇒ g(3) = 2.',2],
['m17',10,'Aşağıdakilerden hangisi R’den R’ye tanımlı birebir ve örten bir fonksiyondur?',['f(x) = x²','f(x) = |x|','f(x) = 2x − 7','f(x) = x² + 1','f(x) = 5'],2,'Doğrusal ve eğimi sıfırdan farklı fonksiyon birebir ve örtendir. x², |x|, x² + 1 birebir değil; sabit fonksiyon örten değildir.']
);
OZET.push(['m17','Fonksiyon Kavramı, Fonksiyon Çeşitleri ve Ters Fonksiyon',[
 'Fonksiyon: tanım kümesinin her elemanı tek bir görüntüye gider; açıkta eleman kalmaz. Dikey doğru testi.',
 'Tanım kümesi A, değer kümesi B, görüntü kümesi f(A) ⊂ B. Fonksiyon sayısı s(B)^s(A).',
 'Türler: birebir (farklı → farklı), örten (f(A) = B), içine, sabit, birim I(x) = x. A’dan A’ya eşleme sayısı n!.',
 'Çift: f(−x) = f(x), y eksenine simetrik; tek: f(−x) = −f(x), orijine simetrik.',
 'Ters: yalnız birebir ve örten fonksiyonların vardır. f(a) = b ⇔ f⁻¹(b) = a. Grafikler y = x’e göre simetrik.',
 'Formüller: f(x) = ax + b ⇒ f⁻¹(x) = (x − b)/a; (ax + b)/(cx + d) ⇒ (−dx + b)/(cx − a).',
 'Değer bulma: f(ax + b) verilirse önce ax + b = istenen değer çözülür. Parçalı fonksiyonda aralığa bakılır.'],
 'f⁻¹(k) soruluyorsa tersi bulmaya gerek yok: f(x) = k denklemini çöz.',
 [[SK.grafik({aralik:[-2,5,-2,5],fonks:[{f:x=>2*x-1,ad:'f'},{f:x=>(x+1)/2,r:'#dc2626',ad:'f⁻¹',adx:4},{f:x=>x,r:'#9ca3af',ad:'y = x',adx:3.4}]}),'f ve f⁻¹ grafikleri y = x doğrusuna göre simetriktir']]]);
GEN.ekle({
 m17a:()=>{const a=R(2,6),b=R(-8,8),x1=R(-4,5),x2=R(-4,5);if(x1===x2)return null;const v=a*x1+b+a*x2+b;return SN(v,[a*(x1+x2)+b,v+2*b,a*x1*x2+b,v-a],'m17',1,`f(x) = ${a}x ${b<0?'− '+(-b):'+ '+b} olduğuna göre f(${fmt(x1)}) + f(${fmt(x2)}) kaçtır?`,`f(${fmt(x1)}) = ${fmt(a*x1+b)}, f(${fmt(x2)}) = ${fmt(a*x2+b)} ⇒ <b>${fmt(v)}</b>.`)},
 m17b:()=>{const m=R(2,4),n=R(2,4);return SN(n**m,[m**n,m*n,2**(m*n),n**m+1].filter(x=>x!==n**m),'m17',1,`s(A) = ${m} ve s(B) = ${n} olduğuna göre A’dan B’ye kaç farklı fonksiyon tanımlanabilir?`,`s(B)^s(A) = ${n}<sup>${m}</sup> = <b>${n**m}</b>.`)},
 m17c:()=>{const a=R(2,7),b=R(-9,9),x=R(-5,6);const c=a*x+b;return SN(x,[c,(c+b)/a===x?x+1:(c+b)/a,a*c+b,x+1],'m17',1,`f(x) = ${a}x ${b<0?'− '+(-b):'+ '+b} olduğuna göre f⁻¹(${fmt(c)}) kaçtır?`,`f(t) = ${fmt(c)} ⇒ ${a}t ${b<0?'− '+(-b):'+ '+b} = ${fmt(c)} ⇒ t = <b>${fmt(x)}</b>.`)},
 m17d:()=>{const k=R(1,5),a=R(2,5),b=R(-6,6),t=R(3,9);const x=t-k;return SN(a*x+b,[a*t+b,a*x-b,a*(t+k)+b,a*x+b+k],'m17',1,`f(x + ${k}) = ${a}x ${b<0?'− '+(-b):'+ '+b} olduğuna göre f(${t}) kaçtır?`,`x + ${k} = ${t} ⇒ x = ${x} ⇒ f(${t}) = ${a}·${x} ${b<0?'− '+(-b):'+ '+b} = <b>${fmt(a*x+b)}</b>.`)},
 m17e:()=>{const a=R(2,6),b=R(-9,9);const d=`(x ${b<0?'+ '+(-b):'− '+b})/${a}`.replace('− 0','');return S(`(x ${b<0?'+ '+(-b):'− '+b})/${a}`,[`(x ${b<0?'− '+(-b):'+ '+b})/${a}`,`${a}x ${b<0?'+ '+(-b):'− '+b}`,`${a}/(x ${b<0?'+ '+(-b):'− '+b})`,`(${b===0?1:fmt(-b)} − x)/${a}`],'m17',2,`f(x) = ${a}x ${b<0?'− '+(-b):'+ '+b} olduğuna göre f⁻¹(x) aşağıdakilerden hangisidir?`,`y = ${a}x ${b<0?'− '+(-b):'+ '+b} ⇒ x = (y ${b<0?'+ '+(-b):'− '+b})/${a} ⇒ <b>f⁻¹(x) = (x ${b<0?'+ '+(-b):'− '+b})/${a}</b>.`)},
 m17f:()=>{const a=R(1,5),b=R(-5,5),c=1,d=R(-6,6);if(a*d-b*c===0||!b||!d)return null;const t=(x,y)=>y===0?'':(y<0?' − ':' + ')+Math.abs(y);const dogru=`(${-d===0?'':(-d===1?'':-d===-1?'−':fmt(-d))}x${t(0,b)})/(x${t(0,-a)})`;const f=`(${a===1?'':a}x${t(0,b)})/(x${t(0,d)})`;return S(dogru,[`(${d===1?'':d===-1?'−':fmt(d)}x${t(0,-b)})/(x${t(0,-a)})`,`(x${t(0,d)})/(${a===1?'':a}x${t(0,b)})`,`(${-d===1?'':-d===-1?'−':fmt(-d)}x${t(0,b)})/(x${t(0,a)})`,`(${a===1?'':a}x${t(0,-b)})/(x${t(0,-d)})`],'m17',3,`f(x) = ${f} fonksiyonunun tersi aşağıdakilerden hangisidir?`,`(ax + b)/(cx + d) ⇒ ters (−dx + b)/(cx − a) ⇒ <b>${dogru}</b>.`)},
 m17g:()=>{const n=R(3,6),k=R(1,2);const f=x=>x<=1?1:x*f(x-1);return SN(f(n-k),[f(n),f(n-1)*n,f(n-k)*k,n**(n-k)],'m17',2,`A = {1, 2, …, ${n}} olmak üzere A’dan A’ya tanımlanabilen birebir ve örten fonksiyonların kaç tanesinde ${k===1?'f(1) = 2':'f(1) = 2 ve f(2) = 1'} olur?`,`${k} eleman sabitlendi; kalan ${n-k} eleman birebir eşlenir: (${n-k})! = <b>${f(n-k)}</b>.`)},
 m17h:()=>{const m=R(2,4),n=R(m,6);let v=1;for(let i=0;i<m;i++)v*=n-i;return SN(v,[n**m,m**n,v/2,v*m],'m17',2,`s(A) = ${m} ve s(B) = ${n} olmak üzere A’dan B’ye tanımlanabilen birebir fonksiyonların sayısı kaçtır?`,`İlk eleman ${n}, ikinci ${n-1}, … seçenek ⇒ <b>${v}</b>.`)},
 m17i:()=>{const a=R(2,4),b=R(-4,4),c=R(2,4),d=R(-6,6);// f(cx+d)= p x + q, f linear f(t)=a t + b => p = a c, q = a d + b; ask f^{-1}(K)
  const p=a*c,q=a*d+b;const t=R(-3,6);const K=a*t+b;return SN(t,[K,(K-q)/p,t+1,a*t],'m17',3,`f(${c}x ${d<0?'− '+(-d):'+ '+d}) = ${p}x ${q<0?'− '+(-q):'+ '+q} olduğuna göre f⁻¹(${fmt(K)}) kaçtır?`,`t = ${c}x ${d<0?'− '+(-d):'+ '+d} ⇒ f(t) = ${a}t ${b<0?'− '+(-b):'+ '+b}. ${a}t ${b<0?'− '+(-b):'+ '+b} = ${fmt(K)} ⇒ t = <b>${fmt(t)}</b>.`)},
 m17j:()=>{const c=R(-2,3),a1=R(-2,3),b1=R(-3,4),a2=R(1,4),b2=R(-6,4);const xs=[R(-4,c-1),R(c,6),R(-4,6)];const f=x=>x<c?a1*x*x+b1:a2*x+b2;const v=xs.reduce((s,x)=>s+f(x),0);return SN(v,[v+1,v-1,v+a2,f(xs[0])+f(xs[1])],'m17',2,`f(x) = { ${a1===1?'':a1===-1?'−':a1}x² ${b1<0?'− '+(-b1):'+ '+b1}, x < ${c} ise; ${a2===1?'':a2}x ${b2<0?'− '+(-b2):'+ '+b2}, x ≥ ${c} ise } parçalı fonksiyonu için f(${fmt(xs[0])}) + f(${fmt(xs[1])}) + f(${fmt(xs[2])}) kaçtır?`,`Her x için uygun parça seçilir: ${xs.map(x=>`f(${fmt(x)}) = ${fmt(f(x))}`).join(', ')} ⇒ toplam <b>${fmt(v)}</b>.`)},
 m17k:()=>{const a=R(2,4),b=R(-5,5),c=R(2,4),d=R(-5,5);// f(x)=a x + b, f(g(x)) = c x + d => g(x) = (c x + d - b)/a
  const x=R(-3,5);const gv=(c*x+d-b)/a;if(!Number.isInteger(gv))return null;return SN(gv,[c*x+d,(c*x+d+b)/a,gv+1,a*x+b],'m17',3,`f(x) = ${a}x ${b<0?'− '+(-b):'+ '+b} ve f(g(x)) = ${c}x ${d<0?'− '+(-d):'+ '+d} olduğuna göre g(${fmt(x)}) kaçtır?`,`${a}g(x) ${b<0?'− '+(-b):'+ '+b} = ${c}x ${d<0?'− '+(-d):'+ '+d}. x = ${fmt(x)}: ${a}g ${b<0?'− '+(-b):'+ '+b} = ${fmt(c*x+d)} ⇒ g(${fmt(x)}) = <b>${fmt(gv)}</b>.`)}
});
})();
