// Matematik m34 — Limit ve Süreklilik. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;const L='lim';const lm=(a,ifd)=>`lim<sub>x→${a}</sub> ${ifd}`;
TBILGI.push(
['m34','x değişkeni a’ya yaklaşırken f(x)’in yaklaştığı değere f’nin a noktasındaki [[limiti]] denir.',['türevi','integrali','görüntüsü'],['limit']],
['m34','x’in a’ya soldan yaklaşırken f’nin yaklaştığı değere [[soldan limit]] denir.',['sağdan limit','türev','süreklilik'],['sol limit']],
['m34','Bir noktada limitin var olması için soldan ve sağdan limitlerin [[var ve eşit]] olması gerekir.',['farklı','sonsuz','sıfır'],['eşit']],
['m34','Fonksiyonun a noktasında tanımsız olması, o noktada limitin [[olmadığı anlamına gelmez]].',['olmadığı anlamına gelir','sıfır olduğu anlamına gelir','sonsuz olduğu anlamına gelir'],['yok demek değildir']],
['m34','Polinom fonksiyonlarda limit, x yerine [[a yazılarak]] bulunur.',['0 yazılarak','türev alınarak','integral alınarak'],['doğrudan yerine koyarak']],
['m34','lim [f(x) + g(x)] = lim f(x) + [[lim g(x)]]tir (limitler varsa).',['lim f(x)·g(x)','g(a)','lim f(x)'],['lim g']],
['m34','lim [c·f(x)] = [[c·lim f(x)]]tir.',['c + lim f(x)','lim f(x)','c'],['c lim f']],
['m34','lim [f(x)/g(x)] = lim f(x)/lim g(x) eşitliği için [[lim g(x) ≠ 0]] olmalıdır.',['lim g(x) = 0','lim f(x) = 0','g(a) = 1'],['payda limiti sıfır değil']],
['m34','Yerine koyunca 0/0 çıkan ifadelere [[belirsizlik]] denir.',['süreklilik','türev','tanımsız sonuç kesin'],['belirsiz durum']],
['m34','0/0 belirsizliğinde genellikle [[çarpanlara ayırma ya da eşlenikle çarpma]] yapılır.',['yerine koyma','integral','türevin tersi'],['sadeleştirme']],
['m34','Köklü ifadelerde 0/0 belirsizliği genellikle [[eşlenikle]] çarpılarak giderilir.',['payda ile','kendisiyle','sıfırla'],['eşleniği ile']],
['m34','lim(x→0) sin x / x = [[1]]dir.',['0','sonsuz','π'],['bir']],
['m34','lim(x→0) sin(ax)/(bx) = [[a/b]]dir.',['b/a','ab','0'],['a/b']],
['m34','lim(x→0) tan(ax)/(bx) = [[a/b]]dir.',['b/a','1','0'],['a/b']],
['m34','lim(x→∞) 1/x = [[0]]dır.',['1','∞','tanımsız'],['sıfır']],
['m34','x → ∞ iken rasyonel ifadede pay ve paydanın dereceleri eşitse limit [[baş katsayıların oranıdır]].',['sıfırdır','sonsuzdur','sabit terimlerin oranıdır'],['baş katsayılar oranı']],
['m34','x → ∞ iken payın derecesi paydanınkinden küçükse limit [[0]]dır.',['1','∞','baş katsayılar oranı'],['sıfır']],
['m34','x → ∞ iken payın derecesi paydanınkinden büyükse limit [[±∞]] olur.',['0','1','baş katsayılar oranı'],['sonsuz']],
['m34','f(x) = 1/x fonksiyonu için x → 0⁺ iken limit [[+∞]], x → 0⁻ iken −∞’dur.',['0','1','−∞'],['artı sonsuz']],
['m34','Bir fonksiyonun a noktasında sürekli olması için lim f(x) = [[f(a)]] olmalıdır.',['0','∞','f′(a)'],['f(a)']],
['m34','Süreklilik için f(a) tanımlı, limit var ve bu iki değer [[eşit]] olmalıdır.',['farklı','sıfır','sonsuz'],['aynı']],
['m34','Polinom fonksiyonlar tüm gerçek sayılarda [[süreklidir]].',['süreksizdir','tanımsızdır','sabittir'],['sürekli']],
['m34','Rasyonel fonksiyonlar paydayı sıfır yapan noktalarda [[süreksizdir]].',['süreklidir','sıfırdır','türevlidir'],['kesiklidir']],
['m34','Parçalı fonksiyonlarda süreklilik, kritik noktada [[sağ ve sol limitler ile fonksiyon değeri]] karşılaştırılarak incelenir.',['yalnız fonksiyon değeri','yalnız sol limit','integral'],['üç değerin eşitliği']],
['m34','Grafikte kopukluk ya da sıçrama bulunan noktada fonksiyon [[süreksizdir]].',['süreklidir','sabittir','artandır'],['kesiklidir']],
['m34','|x − a| içeren ifadelerde x = a noktasında [[sağdan ve soldan limit]] ayrı ayrı incelenir.',['yalnız sağdan limit','türev','integral'],['tek yönlü limitler']],
['m34','Tam değer ⟦x⟧ fonksiyonu tam sayı noktalarında [[süreksizdir]].',['süreklidir','tanımsızdır','sıfırdır'],['sıçrama yapar']],
['m34','lim(x→a) f(x) = L ve f sürekli bir g’nin içindeyse lim g(f(x)) = [[g(L)]] olur.',['g(a)','L','f(L)'],['g(L)']],
['m34','Ara değer teoremine göre [a, b]’de sürekli f için f(a) ile f(b) arasındaki her değer [[en az bir kez]] alınır.',['hiç','tam iki kez','sonsuz kez'],['bir kez ya da daha fazla']],
['m34','f(a) ile f(b) ters işaretli ve f [a, b]’de sürekli ise f(x) = 0 denkleminin bu aralıkta [[en az bir kökü]] vardır.',['kökü yoktur','tam iki kökü','sonsuz kökü'],['bir kök']]
);
TSORU.push(
['m34',5,lm(2,'(x³ − 2x + 5)')+' limitinin değeri kaçtır?',['5','7','9','11','13'],2,'8 − 4 + 5 = 9.',9],
['m34',5,lm(3,'(x² − 9)/(x − 3)')+' limitinin değeri kaçtır?',['0','3','6','9','Yoktur'],2,'(x − 3)(x + 3)/(x − 3) = x + 3 ⇒ 6.',6],
['m34',5,lm('∞','(4x² − 1)/(2x² + 3x)')+' limitinin değeri kaçtır?',['0','1/2','1','2','∞'],3,'Dereceler eşit ⇒ 4/2 = 2.',2],
['m34',6,lm(0,'sin 5x / 2x')+' limitinin değeri kaçtır?',['0','2/5','1','5/2','5'],3,'5/2.',5/2],
['m34',6,lm(4,'(√x − 2)/(x − 4)')+' limitinin değeri kaçtır?',['0','1/4','1/2','2','4'],1,'Eşlenikle: 1/(√x + 2) ⇒ 1/4.',1/4],
['m34',6,'f(x) = { 2x + 1, x < 1 ise; x² + a, x ≥ 1 ise } fonksiyonunun x = 1’de limiti olduğuna göre a kaçtır?',['0','1','2','3','4'],2,'Sol limit 3, sağ limit 1 + a ⇒ a = 2.',2],
['m34',7,lm(2,'(x² + x − 6)/(x² − 4)')+' limitinin değeri kaçtır?',['1/2','3/4','1','5/4','3/2'],3,'(x + 3)(x − 2)/((x − 2)(x + 2)) ⇒ 5/4.',5/4],
['m34',7,lm('∞','(3x − 1)/(x² + 5)')+' limitinin değeri kaçtır?',['0','1/5','3','∞','−1/5'],0,'Payın derecesi küçük ⇒ 0.',0],
['m34',8,'Aşağıda f fonksiyonunun grafiği verilmiştir.'+SK.grafik({aralik:[-1,5,-1,5],dogru:[[[-1,1],[2,4]],[[2,1],[5,3]]],nokta:[[2,4,'',true],[2,1,''],[2,2.5,'']]})+'Grafikte x = 2 noktasında sol uç (2, 4) boş, sağ parça (2, 1)’den başlamaktadır ve f(2) = 2,5’tir. Buna göre aşağıdakilerden hangisi doğrudur?',['x = 2’de limit 4’tür.','x = 2’de limit 1’dir.','x = 2’de limit yoktur.','f, x = 2’de süreklidir.','x = 2’de limit 2,5’tir.'],2,'Sol limit 4, sağ limit 1; eşit olmadığından limit yoktur, dolayısıyla süreklilik de yoktur.'],
['m34',8,lm(0,'(1 − cos x)/x²')+' limitinin değeri kaçtır?',['0','1/4','1/2','1','2'],2,'1 − cos x = 2sin²(x/2) yazılır; sin(x/2) ≈ x/2 olduğundan ifade 2·(x/2)²/x² = 1/2 değerine yaklaşır.',1/2],
['m34',8,'f(x) = { (x² − 1)/(x − 1), x ≠ 1 ise; k, x = 1 ise } fonksiyonu x = 1’de sürekli olduğuna göre k kaçtır?',['0','1','2','3','Yoktur'],2,'Limit x + 1 ⇒ 2 ⇒ k = 2.',2],
['m34',8,lm('∞','(√(x² + 6x) − x)')+' limitinin değeri kaçtır?',['0','3','6','√6','∞'],1,'Eşlenikle: 6x/(√(x² + 6x) + x) ⇒ 6/2 = 3.',3],
['m34',9,lm('3⁺','|x − 3|/(x − 3)')+' ile '+lm('3⁻','|x − 3|/(x − 3)')+' değerlerinin farkı (sağdan − soldan) kaçtır?',['−2','−1','0','1','2'],4,'Sağdan 1, soldan −1 ⇒ 2.',2],
['m34',9,lm(0,'tan 3x / sin 6x')+' limitinin değeri kaçtır?',['1/3','1/2','1','2','3'],1,'3/6 = 1/2.',1/2],
['m34',9,'f(x) = (x + 4)/(x² − 5x + 6) fonksiyonunun süreksiz olduğu x değerlerinin toplamı kaçtır?',['−4','1','5','6','9'],2,'Payda (x − 2)(x − 3) ⇒ 2 + 3 = 5.',5],
['m34',9,'f(x) = x³ + x − 5 fonksiyonu için f(x) = 0 denkleminin bir kökü aşağıdaki aralıklardan hangisindedir?',['0 ile 1','1 ile 2','2 ile 3','3 ile 4','−1 ile 0'],1,'f(1) = −3 < 0, f(2) = 5 > 0; f sürekli ⇒ 1 ile 2 arasında kök vardır.'],
['m34',10,lm(1,'(x^5 − 1)/(x − 1)')+' limitinin değeri kaçtır?',['1','4','5','10','Yoktur'],2,'x⁵ − 1 = (x − 1)(x⁴ + x³ + x² + x + 1) ⇒ 5.',5],
['m34',10,lm(2,'(ax² + bx)/(x − 2)')+' = 12 olduğuna göre a + b kaçtır?',['−6','−3','0','3','6'],0,'Payda 0 ⇒ pay da 0: 4a + 2b = 0 ⇒ b = −2a. ax(x − 2)/(x − 2) = ax ⇒ 2a = 12 ⇒ a = 6, b = −12 ⇒ −6.',-6],
['m34',10,'f(x) = { ax + 3, x < 2 ise; 5, x = 2 ise; x² + b, x > 2 ise } fonksiyonu x = 2’de sürekli olduğuna göre a + b kaçtır?',['1','2','3','4','5'],1,'Sol limit 2a + 3 = 5 ⇒ a = 1; sağ limit 4 + b = 5 ⇒ b = 1. Toplam 2.',2]
);
OZET.push(['m34','Limit ve Süreklilik',[
 'Limit: x → a iken f(x)’in yaklaştığı değer. Var olması için sol ve sağ limit var ve eşit olmalı; f(a) gerekmez.',
 'Kurallar: toplam, fark, çarpım, sabit çarpan ve (payda limiti ≠ 0 ise) bölüm limitlere dağılır. Polinomlarda yerine koy.',
 '0/0: çarpanlara ayır, sadeleştir; köklüde eşlenikle çarp. Trigonometrik: sin ax/bx → a/b, tan ax/bx → a/b.',
 'x → ∞: dereceler eşit ⇒ baş katsayılar oranı; pay küçük ⇒ 0; pay büyük ⇒ ±∞.',
 'Süreklilik: f(a) tanımlı, limit var, ikisi eşit. Polinomlar her yerde sürekli; rasyonel fonksiyon paydanın kökünde süreksiz.',
 'Parçalı fonksiyonda kritik noktada sol limit = sağ limit = f(a) koşulunu yaz.',
 'Ara değer: sürekli f için f(a)·f(b) < 0 ise (a, b)’de en az bir kök vardır.'],
 'Limitin var olması fonksiyonun o noktadaki değerine bağlı değildir; süreklilik ise bu değere de bakar.',
 [[SK.grafik({aralik:[-1,5,-1,5],dogru:[[[-1,1],[2,4]],[[2,1],[5,3]]],nokta:[[2,4,'',true],[2,1,'']]}),'x = 2’de sol limit 4, sağ limit 1: limit yoktur']]]);
GEN.ekle({
 m34a:()=>{const a=R(-3,3),c=[R(1,3),R(-4,4),R(-5,5),R(-6,6)];const v=c.reduce((s,k)=>s*a+k,0);return SN(v,[c.reduce((s,k)=>s*(-a)+k,0),c[3],v+1,v-c[0]].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m34',1,`${lm(a,`(${c[0]===1?'':c[0]}x³ ${c[1]<0?'− '+(-c[1]):'+ '+c[1]}x² ${c[2]<0?'− '+(-c[2]):'+ '+c[2]}x ${c[3]<0?'− '+(-c[3]):'+ '+c[3]})`)} limitinin değeri kaçtır?`,`Polinom: x yerine ${a} yazılır ⇒ <b>${v}</b>.`)},
 m34b:()=>{const a=R(-6,6),b=R(-6,6);if(a===b)return null;// (x-a)(x-b)/(x-a) -> a-b
  const v=a-b;const B=-(a+b),C=a*b;return SN(v,[a+b,b-a,0,a].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m34',1,`${lm(a,`(x² ${B<0?'− '+(-B)+'x':B?'+ '+B+'x':''} ${C<0?'− '+(-C):C?'+ '+C:''})/(x ${a<0?'+ '+(-a):a?'− '+a:''})`)} limitinin değeri kaçtır?`.replace('(x )','x'),`Pay (x ${a<0?'+ '+(-a):'− '+a})(x ${b<0?'+ '+(-b):'− '+b}) olarak ayrılır, sadeleşir: x ${b<0?'+ '+(-b):'− '+b} ⇒ <b>${v}</b>.`.replace(/\(x − 0\)/g,'x'))},
 m34c:()=>{const p=R(1,9),q=P([1,2,3,4,5]),dp=P([1,2,3]),dq=P([1,2,3]);const v=dp===dq?fr(p,q):dp<dq?'0':'∞';const deg=n=>['','x','x²','x³'][n];return S(v,[fr(q,p),'0','∞',fr(p,1),fr(p,q)].filter((x,i,a)=>x!==v&&a.indexOf(x)===i).slice(0,4),'m34',1,`${lm('∞',`(${p}${deg(dp)} ${P(['+','−'])} ${R(1,9)})/(${q===1?'':q}${deg(dq)} + ${R(1,9)}x${dq>1?'':''})`)} limitinin değeri kaçtır?`.replace(/\+ (\d)x\)/,'+ $1)'),dp===dq?`Dereceler eşit ⇒ baş katsayılar oranı <b>${v}</b>.`:dp<dq?'Payın derecesi küçük ⇒ <b>0</b>.':'Payın derecesi büyük ve baş katsayılar pozitif ⇒ <b>∞</b>.')},
 m34d:()=>{const a=R(1,9),b=R(1,9),f=P(['sin','tan']);const d=fr(a,b);return Object.assign(S(d,[fr(b,a),'1','0',fr(a*a,b)].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i),'m34',1,`${lm(0,`${f} ${a===1?'':a}x / ${b===1?'':b}x`)} limitinin değeri kaçtır?`,`${f} ax/bx → a/b ⇒ <b>${d}</b>.`),{kontrol:a/b})},
 m34e:()=>{const a=P([1,4,9,16,25]),r=Math.sqrt(a);const d=fr(1,2*r);return Object.assign(S(d,[fr(1,r),fr(r,2),fr(2,r),fr(1,4*r)].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i),'m34',2,`${lm(a,`(√x − ${r})/(x − ${a})`)} limitinin değeri kaçtır?`,`Eşlenikle: 1/(√x + ${r}) ⇒ 1/${2*r} = <b>${d}</b>.`),{kontrol:1/(2*r)})},
 m34f:()=>{const c=R(-2,3),m=R(1,4),n=R(-5,5),p=R(-3,3);// left m x + n at c ; right x^2 + a ; a = m c + n - c^2
  const a=m*c+n-c*c;return SN(a,[a+1,m*c+n,-a,a-c].filter((x,i,ar)=>x!==a&&ar.indexOf(x)===i),'m34',2,`f(x) = { ${m===1?'':m}x ${n<0?'− '+(-n):n?'+ '+n:''}, x < ${c} ise; x² + a, x ≥ ${c} ise } fonksiyonunun x = ${c}’de limiti olduğuna göre a kaçtır?`.replace(/(-?\d+)’de/,'$1 noktasında'),`Sol limit ${m*c+n}, sağ limit ${c*c} + a ⇒ a = <b>${a}</b>.`)},
 m34g:()=>{const a=R(-5,5),b=R(-5,5),c=R(-5,5);if(a===b||a===c||a===-c)return null;// (x-a)(x-b)/((x-a)(x-c)) -> (a-b)/(a-c)
  const d=fr(a-b,a-c);const tri=(r,s)=>{const B=-(r+s),C=r*s;return `x² ${B<0?'− '+(-B)+'x':B?'+ '+B+'x':''} ${C<0?'− '+(-C):C?'+ '+C:''}`};return Object.assign(S(d,[fr(a-c,a-b),fr(b,c)||'1',fr(a+b,a+c)||'2','0'].filter((x,i,ar)=>x&&x!==d&&ar.indexOf(x)===i),'m34',2,`${lm(a,`(${tri(a,b)})/(${tri(a,c)})`)} limitinin değeri kaçtır?`.replace(/ \)/g,')'),`Pay ve payda (x ${a<0?'+ '+(-a):'− '+a}) çarpanıyla sadeleşir ⇒ (${a} − (${b}))/(${a} − (${c})) = <b>${d}</b>.`),{kontrol:(a-b)/(a-c)})},
 m34h:()=>{const a=R(-4,4),b=R(-4,4);// (x^2 - a^2)/(x - a) cont -> k = 2a
  const k=2*a;return SN(k,[a,a*a,0,k+1].filter((x,i,ar)=>x!==k&&ar.indexOf(x)===i),'m34',2,`f(x) = { (x² − ${a*a})/(x ${a<0?'+ '+(-a):'− '+a}), x ≠ ${a} ise; k, x = ${a} ise } fonksiyonu x = ${a} noktasında sürekli olduğuna göre k kaçtır?`.replace('(x − 0)','x'),`x ≠ ${a} için f(x) = x ${a<0?'− '+(-a):'+ '+a} ⇒ limit ${k} ⇒ <b>k = ${k}</b>.`)},
 m34i:()=>{const k=2*R(1,6);return SN(k/2,[k,0,Math.sqrt(k)===Math.floor(Math.sqrt(k))?k+1:k*2,k/4].filter((x,i,ar)=>x!==k/2&&ar.indexOf(x)===i),'m34',3,`${lm('∞',`(√(x² + ${k}x) − x)`)} limitinin değeri kaçtır?`,`Eşlenikle: ${k}x/(√(x² + ${k}x) + x) ⇒ ${k}/2 = <b>${k/2}</b>.`)},
 m34j:()=>{const a=R(-4,4),b=R(-4,4),c=R(-4,4);if(a===b)return null;const s=a+b;const p=R(1,5);return SN(s,[a*b,-s,s+1,a].filter((x,i,ar)=>x!==s&&ar.indexOf(x)===i),'m34',2,`f(x) = (x + ${p})/(x² ${-(a+b)<0?'− '+(a+b):-(a+b)?'+ '+(-(a+b)):''}x ${a*b<0?'− '+(-a*b):a*b?'+ '+a*b:''}) fonksiyonunun süreksiz olduğu x değerlerinin toplamı kaçtır?`.replace(/ x /,' '),`Payda (x ${a<0?'+ '+(-a):'− '+a})(x ${b<0?'+ '+(-b):'− '+b}) ⇒ ${a} + ${b} = <b>${s}</b>.`.replace(/\(x − 0\)/g,'x'))},
 m34k:()=>{const n=R(3,9);return SN(n,[n-1,n+1,1,n*n],'m34',3,`${lm(1,`(x<sup>${n}</sup> − 1)/(x − 1)`)} limitinin değeri kaçtır?`,`x<sup>${n}</sup> − 1 = (x − 1)(x<sup>${n-1}</sup> + … + x + 1) ⇒ ${n} terim ⇒ <b>${n}</b>.`)},
 m34l:()=>{const c=R(1,3),a=R(-3,4),L=R(2,9);const b=L-c*c;const A=(L-R(0,0)-0);// ax+3 left: a c + q = L
  const q=L-a*c;return SN(a+b,[a-b,a*b,L,a+b+1].filter((x,i,ar)=>x!==a+b&&ar.indexOf(x)===i),'m34',3,`f(x) = { ${a===1?'':a===-1?'−':a}x ${q<0?'− '+(-q):'+ '+q}, x < ${c} ise; ${L}, x = ${c} ise; x² + b, x > ${c} ise } fonksiyonu x = ${c}’de sürekli olduğuna göre a + b kaçtır?`.replace(/(\d)’de/,'$1 noktasında').replace(`${a===1?'':a===-1?'−':a}x`,'ax'),`Sol: ${c}a ${q<0?'− '+(-q):'+ '+q} = ${L} ⇒ a = ${a}; sağ: ${c*c} + b = ${L} ⇒ b = ${b} ⇒ <b>${a+b}</b>.`)}
});
})();
