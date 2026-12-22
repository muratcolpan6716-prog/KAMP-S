// Geometri g14 — Noktanın ve Doğrunun Analitik İncelenmesi. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr,gcd}=GENH;
const dg=(m,n)=>{if(m===0)return `y = ${n}`;const mm=Number.isInteger(m)?(m===1?'':m===-1?'−':fmt(m)):`(${fr(...frac(m))})`;return `y = ${mm}x${n===0?'':n<0?' − '+fmt(-n):' + '+fmt(n)}`};
const frac=x=>{for(let d=1;d<20;d++){const n=Math.round(x*d);if(Math.abs(n/d-x)<1e-9)return [n,d]}return [x,1]};
TBILGI.push(
['g14','A(x₁, y₁) ve B(x₂, y₂) arasındaki uzaklık [[√((x₂ − x₁)² + (y₂ − y₁)²)]]dir.',['(x₂ − x₁) + (y₂ − y₁)','√(x₁x₂ + y₁y₂)','(x₂ − x₁)²'],['uzaklık formülü']],
['g14','AB doğru parçasının orta noktası [[((x₁ + x₂)/2, (y₁ + y₂)/2)]]dir.',['(x₁ + x₂, y₁ + y₂)','((x₂ − x₁)/2, (y₂ − y₁)/2)','(x₁x₂, y₁y₂)'],['koordinat ortalaması']],
['g14','A ve B’den geçen doğrunun eğimi [[(y₂ − y₁)/(x₂ − x₁)]]dir.',['(x₂ − x₁)/(y₂ − y₁)','(y₂ + y₁)/(x₂ + x₁)','y₂y₁/x₂x₁'],['düşey değişim/yatay değişim']],
['g14','Eğim, doğrunun x ekseniyle pozitif yönde yaptığı açının [[tanjantıdır]].',['sinüsüdür','kosinüsüdür','kotanjantıdır'],['tan α']],
['g14','y = mx + n doğrusunun eğimi [[m]]dir.',['n','−m','1/m'],['m']],
['g14','ax + by + c = 0 doğrusunun eğimi [[−a/b]]dir.',['a/b','−b/a','c/b'],['−a/b']],
['g14','y = k biçimindeki yatay doğruların eğimi [[0]]dır.',['1','tanımsız','k'],['sıfır']],
['g14','y eksenine paralel doğruların eğimi [[tanımsızdır]].',['0’dır','1’dir','−1’dir'],['yoktur']],
['g14','Paralel doğruların eğimleri [[eşittir]].',['çarpımı −1’dir','toplamı 0’dır','farkı 1’dir'],['aynıdır']],
['g14','Dik kesişen doğruların eğimleri çarpımı [[−1]]dir.',['1','0','tanımsız'],['eksi bir']],
['g14','Eğimi m olan ve (x₁, y₁)’den geçen doğrunun denklemi [[y − y₁ = m(x − x₁)]]dir.',['y + y₁ = m(x + x₁)','y = mx₁ + y₁','x − x₁ = m(y − y₁)'],['nokta–eğim']],
['g14','Eksenleri (a, 0) ve (0, b) noktalarında kesen doğrunun denklemi [[x/a + y/b = 1]]dir.',['x/b + y/a = 1','ax + by = 1','x + y = a + b'],['eksen kesişim biçimi']],
['g14','Orijinden geçen doğruların denklemi [[y = mx]] biçimindedir.',['y = m','x = m','y = x + m'],['n = 0']],
['g14','y = x doğrusu [[birinci açıortay]] olarak adlandırılır.',['ikinci açıortay','x ekseni','y ekseni'],['1. açıortay']],
['g14','y = −x doğrusu [[ikinci açıortay]] olarak adlandırılır.',['birinci açıortay','x ekseni','y ekseni'],['2. açıortay']],
['g14','(x₀, y₀) noktasının ax + by + c = 0 doğrusuna uzaklığı [[|ax₀ + by₀ + c|/√(a² + b²)]]dir.',['(ax₀ + by₀ + c)/(a + b)','|ax₀ + by₀|','√(x₀² + y₀²)'],['nokta–doğru uzaklığı']],
['g14','Paralel ax + by + c₁ = 0 ve ax + by + c₂ = 0 doğruları arasındaki uzaklık [[|c₁ − c₂|/√(a² + b²)]]dir.',['|c₁ + c₂|/√(a² + b²)','|c₁ − c₂|','(c₁ − c₂)/(a + b)'],['paralel uzaklık']],
['g14','İki doğrunun kesim noktası, denklemlerinin [[ortak çözümüdür]].',['farkıdır','toplamıdır','çarpımıdır'],['sistem çözümü']],
['g14','İki doğrunun eğimleri farklıysa doğrular [[bir noktada kesişir]].',['paraleldir','çakışıktır','kesişmez'],['tek noktada kesişir']],
['g14','Eğimleri ve y kesenleri aynı olan doğrular [[çakışıktır]].',['paraleldir','diktir','kesişir'],['aynı doğru']],
['g14','Bir noktanın x eksenine göre simetriği (x, y) → [[(x, −y)]] biçimindedir.',['(−x, y)','(−x, −y)','(y, x)'],['y işaret değiştirir']],
['g14','Bir noktanın y eksenine göre simetriği (x, y) → [[(−x, y)]] biçimindedir.',['(x, −y)','(−x, −y)','(y, x)'],['x işaret değiştirir']],
['g14','Bir noktanın orijine göre simetriği (x, y) → [[(−x, −y)]] biçimindedir.',['(x, −y)','(−x, y)','(y, x)'],['iki koordinat değişir']],
['g14','Bir noktanın y = x doğrusuna göre simetriği (x, y) → [[(y, x)]] biçimindedir.',['(−y, −x)','(x, −y)','(−x, y)'],['yer değiştirir']],
['g14','AB’yi A’dan itibaren m : n oranında içten bölen nokta [[((nx₁ + mx₂)/(m + n), (ny₁ + my₂)/(m + n))]]dir.',['((mx₁ + nx₂)/(m + n), …)','(x₁ + x₂, y₁ + y₂)','((x₁ + x₂)/2, …)'],['ağırlıklı ortalama']],
['g14','Paralelkenarın köşeleri A, B, C, D ise A + C = [[B + D]]dir (koordinatça).',['A + B','C − D','2B'],['köşegen ortaları çakışık']],
['g14','Üç noktanın doğrusal olması için herhangi iki çiftin eğimleri [[eşit]] olmalıdır.',['çarpımı −1','toplamı 0','farklı'],['aynı']],
['g14','Eğimi pozitif olan doğru soldan sağa [[yükselir]].',['alçalır','yatay gider','dikey gider'],['artan']],
['g14','Eğimi negatif olan doğru soldan sağa [[alçalır]].',['yükselir','yatay gider','dikey gider'],['azalan']],
['g14','y = mx + n doğrusunun y eksenini kestiği nokta [[(0, n)]]dir.',['(n, 0)','(m, n)','(0, m)'],['y keseni']]
);
TSORU.push(
['g14',5,'A(2, −1) ve B(8, 7) noktaları arasındaki uzaklık kaç birimdir?',['8','9','10','12','14'],2,'√(36 + 64) = 10.',10],
['g14',5,'A(−3, 5) ve B(7, −1) noktalarını birleştiren doğru parçasının orta noktasının koordinatları toplamı kaçtır?',['2','3','4','5','6'],2,'(2, 2) ⇒ 4.',4],
['g14',5,'A(1, 4) ve B(5, 12) noktalarından geçen doğrunun eğimi kaçtır?',['1/2','1','2','3','4'],2,'8/4 = 2.',2],
['g14',6,'3x − 2y + 6 = 0 doğrusunun eğimi kaçtır?',['−3/2','−2/3','2/3','3/2','3'],3,'y = (3/2)x + 3 ⇒ 3/2.',3/2],
['g14',6,'Eğimi −2 olan ve (3, 1) noktasından geçen doğrunun y eksenini kestiği noktanın ordinatı kaçtır?',['−5','5','6','7','8'],3,'y − 1 = −2(x − 3) ⇒ y = −2x + 7 ⇒ 7.',7],
['g14',6,'y = 4x − 1 doğrusuna dik olan doğrunun eğimi kaçtır?',['−4','−1/4','1/4','1','4'],1,'m₁·m₂ = −1 ⇒ −1/4.',-1/4],
['g14',7,'Eksenleri (6, 0) ve (0, −4) noktalarında kesen doğrunun denklemi hangisidir?',['2x − 3y = 12','3x − 2y = 12','2x + 3y = 12','3x + 2y = 12','x − y = 10'],0,'x/6 + y/(−4) = 1 ⇒ 2x − 3y = 12.'],
['g14',7,'(2, 3) noktasının 3x + 4y − 8 = 0 doğrusuna uzaklığı kaç birimdir?',['1','2','3','4','5'],1,'|6 + 12 − 8|/5 = 2.',2],
['g14',8,'2x + y = 7 ve x − y = 2 doğrularının kesim noktasının apsisi ile ordinatının çarpımı kaçtır?',['1','2','3','4','6'],2,'Taraf tarafa toplayınca 3x = 9 ⇒ x = 3, y = 1 ⇒ çarpım 3.',3],
['g14',8,'(a, 2), (3, 5) ve (5, 9) noktaları doğrusal olduğuna göre a kaçtır?',['1','1,5','2','2,5','3'],1,'Eğim (9 − 5)/2 = 2 ⇒ (5 − 2)/(3 − a) = 2 ⇒ a = 1,5.',1.5],
['g14',8,'3x + 4y − 2 = 0 ile 3x + 4y + 13 = 0 doğruları arasındaki uzaklık kaç birimdir?',['2','3','4','5','15'],1,'|−2 − 13|/5 = 3.',3],
['g14',8,'(4, 1) noktasından geçen ve 2x − 3y + 5 = 0 doğrusuna paralel olan doğrunun y keseni kaçtır?',['−5/3','−4/3','5/3','5','7/3'],0,'Eğim 2/3: y − 1 = (2/3)(x − 4) ⇒ y = (2/3)x − 5/3.',-5/3],
['g14',9,'ABCD paralelkenarında A(1, 2), B(6, 3) ve C(8, 7)’dir. D noktasının koordinatları toplamı kaçtır?',['7','8','9','10','11'],2,'A + C = B + D ⇒ D = (1 + 8 − 6, 2 + 7 − 3) = (3, 6) ⇒ 3 + 6 = 9.',9],
['g14',9,'A(1, 1) noktasının y = x + 2 doğrusuna göre simetriği olan noktanın koordinatları toplamı kaçtır?',['0','1','2','3','4'],2,'y = x + 2 doğrusuna göre simetri: (x, y) → (y − 2, x + 2) ⇒ (−1, 3) ⇒ toplam 2.',2],
['g14',9,'A(−2, 1) ve B(7, 7) noktalarını birleştiren doğru parçasını A’dan itibaren 1 : 2 oranında bölen noktanın ordinatı kaçtır?',['2','3','4','5','6'],1,'A + (B − A)/3 = (−2 + 3, 1 + 2) = (1, 3) ⇒ 3.',3],
['g14',9,'y = (m − 1)x + 3 ve y = (2m + 1)x − 4 doğruları dik olduğuna göre m’nin alabileceği değerlerin toplamı kaçtır?',['−1/2','−1','0','1/2','1'],3,'(m − 1)(2m + 1) = −1 ⇒ 2m² − m = 0 ⇒ m = 0 ya da m = 1/2 ⇒ toplam 1/2.',1/2],
['g14',10,'x/4 + y/3 = 1 doğrusu ile koordinat eksenleri arasında kalan üçgenin alanı kaç birimkaredir?',['6','7','10','12','24'],0,'Dik kenarlar 4 ve 3 ⇒ 6.',6],
['g14',10,'Köşeleri A(0, 0), B(8, 0), C(2, 6) olan üçgende C’den AB’ye inen yüksekliğin denklemi hangisidir?',['x = 2','y = 6','y = 3x','x = 8','y = x + 4'],0,'AB x ekseni üzerinde ⇒ yükseklik dikey: x = 2.'],
['g14',10,'(3, 4) noktasının orijine uzaklığı ile x + y = 7 doğrusuna uzaklığının toplamı kaçtır?',['5','6','7','8','5 + √2'],0,'Orijine 5; doğruya |3 + 4 − 7|/√2 = 0 ⇒ toplam 5.',5]
);
OZET.push(['g14','Nokta ve Doğrunun Analitik İncelenmesi',[
 'Uzaklık √(Δx² + Δy²); orta nokta koordinatların ortalaması; m : n bölen nokta ağırlıklı ortalama.',
 'Eğim m = Δy/Δx = tan α; ax + by + c = 0’da m = −a/b. Yatay doğru m = 0, dikey doğru eğim tanımsız.',
 'Doğru denklemleri: y − y₁ = m(x − x₁); y = mx + n; x/a + y/b = 1.',
 'Paralel: eğimler eşit. Dik: eğimler çarpımı −1. Kesim noktası: denklemleri ortak çöz.',
 'Nokta–doğru uzaklığı |ax₀ + by₀ + c|/√(a² + b²); paralel doğrular arası |c₁ − c₂|/√(a² + b²).',
 'Simetri: x eksenine (x, −y), y eksenine (−x, y), orijine (−x, −y), y = x’e (y, x).',
 'Paralelkenarda A + C = B + D; doğrusallıkta eğimler eşit.'],
 'Doğru denklemi istenen sorularda önce eğimi, sonra geçtiği bir noktayı bul.',
 [[SK.grafik({aralik:[-2,7,-2,7],fonks:[{f:x=>2*x-2,ad:'y = 2x − 2',adx:3.6},{f:x=>-x/2+4.5,r:'#dc2626',ad:'dik doğru',adx:5.8}],nokta:[[1,0,'A'],[3,4,'B']]}),'Dik doğruların eğimleri çarpımı −1’dir']]]);
const TR=[[3,4,5],[6,8,10],[5,12,13],[8,15,17],[4,3,5],[12,5,13]];
GEN.ekle({
 g14a:()=>{const [p,q,r]=P(TR);const x1=R(-6,6),y1=R(-6,6),s=P([1,-1]),t=P([1,-1]);return SN(r,[p+q,r+1,r*r,Math.abs(p-q)+r].filter((x,i,a)=>x!==r&&a.indexOf(x)===i),'g14',1,`A(${x1}, ${y1}) ve B(${x1+s*p}, ${y1+t*q}) noktaları arasındaki uzaklık kaç birimdir?`,`√(${p}² + ${q}²) = <b>${r}</b>.`)},
 g14b:()=>{const mx=R(-5,5),my=R(-5,5),dx=R(1,6),dy=R(-6,6);const v=mx+my;return SN(v,[mx-my,2*v,v+1,mx*my].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g14',1,`A(${mx-dx}, ${my-dy}) ve B(${mx+dx}, ${my+dy}) noktalarını birleştiren doğru parçasının orta noktasının koordinatları toplamı kaçtır?`,`Orta nokta (${mx}, ${my}) ⇒ <b>${v}</b>.`)},
 g14c:()=>{const x1=R(-5,5),y1=R(-5,5),dx=R(1,6),dy=R(-8,8);if(!dy)return null;const d=fr(dy,dx);return Object.assign(S(d,[fr(dx,dy),fr(-dy,dx),fr(dy+1,dx),fr(dy,dx+1)].filter((x,i,a)=>x!==d&&a.indexOf(x)===i),'g14',1,`A(${x1}, ${y1}) ve B(${x1+dx}, ${y1+dy}) noktalarından geçen doğrunun eğimi kaçtır?`,`Δy/Δx = ${dy}/${dx} = <b>${d}</b>.`),{kontrol:dy/dx})},
 g14d:()=>{const a=R(-6,6),b=R(-6,6),c=R(-9,9);if(!a||!b)return null;const d=fr(-a,b);return Object.assign(S(d,[fr(a,b),fr(-b,a),fr(b,a),fr(-c,b)||'0'].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i),'g14',1,`${a}x ${b<0?'− '+(-b):'+ '+b}y ${c<0?'− '+(-c):c?'+ '+c:''} = 0 doğrusunun eğimi kaçtır?`.replace(/^1x/,'x').replace(/^-1x/,'−x').replace(/^-/,'−'),`m = −a/b = <b>${d}</b>.`),{kontrol:-a/b})},
 g14e:()=>{const m=R(-5,5),x1=R(-4,4),y1=R(-6,6);if(!m)return null;const n=y1-m*x1;return SN(n,[y1+m*x1,-n,m,n+m].filter((x,i,a)=>x!==n&&a.indexOf(x)===i),'g14',2,`Eğimi ${m} olan ve (${x1}, ${y1}) noktasından geçen doğrunun y eksenini kestiği noktanın ordinatı kaçtır?`,`y − ${y1} = ${m}(x − ${x1}) ⇒ x = 0: y = ${y1} − ${m*x1} = <b>${n}</b>.`.replace(/− -/g,'+ '))},
 g14f:()=>{const p=R(-6,6),q=R(1,5);if(!p)return null;const d=fr(-q,p);return Object.assign(S(d,[fr(q,p),fr(p,q),fr(-p,q),'1'].filter((x,i,a)=>x!==d&&a.indexOf(x)===i),'g14',1,`y = ${fr(p,q)}x ${P(['+','−'])} ${R(1,9)} doğrusuna dik olan doğrunun eğimi kaçtır?`.replace('y = 1x','y = x'),`m₁·m₂ = −1 ⇒ m₂ = <b>${d}</b>.`),{kontrol:-q/p})},
 g14g:()=>{const [p,q,r]=P(TR);const a=p,b=q;const x0=R(-5,5),y0=R(-5,5),D=r*R(0,4);const c=P([1,-1])*D-a*x0-b*y0;return SN(D/r,[D,D/r+1,Math.abs(a*x0+b*y0),(D+r)/r].filter((x,i,ar)=>x!==D/r&&ar.indexOf(x)===i),'g14',2,`(${x0}, ${y0}) noktasının ${a}x + ${b}y ${c<0?'− '+(-c):c?'+ '+c:''} = 0 doğrusuna uzaklığı kaç birimdir?`,`|${a}·${x0} + ${b}·${y0} ${c<0?'− '+(-c):'+ '+c}|/√(${a*a} + ${b*b}) = ${D}/${r} = <b>${D/r}</b>.`)},
 g14h:()=>{const x=R(-5,5),y=R(-5,5),a=R(1,4),b=R(-3,3),c=R(1,4),d=R(-3,3);if(!b||!d||a*d===b*c)return null;const e1=a*x+b*y,e2=c*x+d*y;const ask=P(['toplam','çarpım']);const v=ask==='toplam'?x+y:x*y;return SN(v,[ask==='toplam'?x*y:x+y,x-y,v+1,-v].filter((z,i,ar)=>z!==v&&ar.indexOf(z)===i),'g14',2,`${a===1?'':a}x ${b<0?'− '+(b===-1?'':-b):'+ '+(b===1?'':b)}y = ${e1} ve ${c===1?'':c}x ${d<0?'− '+(d===-1?'':-d):'+ '+(d===1?'':d)}y = ${e2} doğrularının kesim noktasının koordinatlarının ${ask==='toplam'?'toplamı':'çarpımı'} kaçtır?`,`Ortak çözüm (${x}, ${y}) ⇒ <b>${v}</b>.`)},
 g14i:()=>{const a=R(1,4),b=R(1,4),c1=R(-15,15),k=R(1,4);const [p,q,r]=P(TR);const C1=c1,C2=c1+P([1,-1])*k*r;return SN(k,[k*r,k+1,Math.abs(C1-C2)/(p+q)|0||k+2,r].filter((x,i,ar)=>x!==k&&ar.indexOf(x)===i),'g14',2,`${p}x + ${q}y ${C1<0?'− '+(-C1):C1?'+ '+C1:''} = 0 ile ${p}x + ${q}y ${C2<0?'− '+(-C2):C2?'+ '+C2:''} = 0 doğruları arasındaki uzaklık kaç birimdir?`,`|${C1} − (${C2})|/√(${p*p} + ${q*q}) = ${k*r}/${r} = <b>${k}</b>.`)},
 g14j:()=>{const ax=R(-4,4),ay=R(-4,4),bx=R(-4,8),by=R(-4,8),cx=R(-4,8),cy=R(-4,8);const dx=ax+cx-bx,dy=ay+cy-by;const v=dx+dy;return SN(v,[bx+by,ax+cx+ay+cy,v+1,dx*dy].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g14',2,`ABCD paralelkenarında A(${ax}, ${ay}), B(${bx}, ${by}) ve C(${cx}, ${cy})’dir. D noktasının koordinatları toplamı kaçtır?`.replace(/\)’dir/,') noktalarıdır'),`A + C = B + D ⇒ D = (${dx}, ${dy}) ⇒ <b>${v}</b>.`)},
 g14k:()=>{const a=R(2,10),b=R(2,10);const s1=P([1,-1]),s2=P([1,-1]);const v=a*b/2;if(!Number.isInteger(v*2))return null;return SN(v,[a*b,a+b,v+1,(a+b)/2].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g14',2,`x/${s1>0?a:'(−'+a+')'} + y/${s2>0?b:'(−'+b+')'} = 1 doğrusu ile koordinat eksenleri arasında kalan üçgenin alanı kaç birimkaredir?`,`Eksen kesişimleri ${s1*a} ve ${s2*b} ⇒ alan ${a}·${b}/2 = <b>${fmt(v)}</b>.`)},
 g14l:()=>{const ax=R(-5,5),ay=R(-5,5),dx=3*R(1,3),dy=3*R(-3,3);const m=P([1,2]),n=3-m;const px=ax+dx*m/3,py=ay+dy*m/3;const ask=P(['x','y']);const v=ask==='x'?px:py;return SN(v,[ask==='x'?ax+dx*n/3:ay+dy*n/3,ask==='x'?ax+dx/2:ay+dy/2,v+1,v-1].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g14',3,`A(${ax}, ${ay}) ve B(${ax+dx}, ${ay+dy}) noktalarını birleştiren doğru parçasını A’dan itibaren ${m} : ${n} oranında bölen noktanın ${ask==='x'?'apsisi':'ordinatı'} kaçtır?`,`P = A + (${m}/3)(B − A) = (${fmt(px)}, ${fmt(py)}) ⇒ <b>${fmt(v)}</b>.`)}
});
})();
