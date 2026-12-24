// Matematik m35 — Türev: Tanım ve Türev Alma Kuralları. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;const sp=n=>'<sup>'+n+'</sup>';
const pol=cs=>{const n=cs.length-1;let o='';cs.forEach((c,i)=>{const d=n-i;if(!c)return;const ab=Math.abs(c);const co=(ab===1&&d>0)?'':ab;const v=d===0?'':d===1?'x':'x'+['','','²','³','⁴','⁵'][d];o+=(o?(c<0?' − ':' + '):(c<0?'−':''))+co+v;});return o||'0'};
const der=cs=>{const n=cs.length-1;return cs.slice(0,-1).map((c,i)=>c*(n-i))};const ev=(cs,x)=>cs.reduce((s,c)=>s*x+c,0);
TBILGI.push(
['m35','f′(a) = lim(h→0) [f(a + h) − f(a)]/h limitine f’nin a noktasındaki [[türevi]] denir.',['integrali','limiti','ortalaması'],['türev']],
['m35','Türev, fonksiyonun bir noktadaki [[anlık değişim hızını]] verir.',['ortalama değerini','toplamını','alanını'],['anlık değişim oranını']],
['m35','f′(a), grafiğe x = a noktasında çizilen teğetin [[eğimine]] eşittir.',['uzunluğuna','alanına','y kesenine'],['eğimi']],
['m35','Sabit fonksiyonun türevi [[0]]dır.',['1','sabitin kendisi','x'],['sıfır']],
['m35','(xⁿ)′ = [[n·xⁿ⁻¹]]dir.',['xⁿ⁻¹','n·xⁿ','(n − 1)xⁿ'],['n x üzeri n−1']],
['m35','(c·f)′ = [[c·f′]]tür.',['c′·f','c + f′','f′'],['c f′']],
['m35','(f ± g)′ = [[f′ ± g′]]dür.',['f′·g′','f·g′','f′/g′'],['türevlerin toplamı']],
['m35','Çarpımın türevi (f·g)′ = [[f′·g + f·g′]]dür.',['f′·g′','f′·g − f·g′','f·g′'],['f′g + fg′']],
['m35','Bölümün türevi (f/g)′ = [[(f′·g − f·g′)/g²]]dir.',['(f′·g + f·g′)/g²','f′/g′','(f·g′ − f′·g)/g²'],['(f′g − fg′)/g²']],
['m35','Zincir kuralı: [f(g(x))]′ = f′(g(x)) · [[g′(x)]]tir.',['g(x)','f′(x)','f(g′(x))'],['iç türev']],
['m35','(g(x))ⁿ ifadesinin türevi [[n·(g(x))ⁿ⁻¹·g′(x)]]tir.',['n·(g(x))ⁿ⁻¹','(g′(x))ⁿ','n·g′(x)'],['zincir kuralı']],
['m35','(√x)′ = [[1/(2√x)]]tir.',['2√x','1/√x','√x/2'],['1/(2√x)']],
['m35','(sin x)′ = [[cos x]]tir.',['−cos x','sin x','−sin x'],['kosinüs']],
['m35','(cos x)′ = [[−sin x]]tir.',['sin x','cos x','−cos x'],['eksi sinüs']],
['m35','(tan x)′ = [[1 + tan²x]] = 1/cos²x’tir.',['1 − tan²x','cot x','−1/sin²x'],['sec²x']],
['m35','(eˣ)′ = [[eˣ]]tir.',['x·eˣ⁻¹','1','e'],['kendisi']],
['m35','(aˣ)′ = [[aˣ·ln a]]dır.',['x·aˣ⁻¹','aˣ','ln a'],['aˣ ln a']],
['m35','(ln x)′ = [[1/x]]tir.',['ln x','x','1/ln x'],['bir bölü x']],
['m35','(logₐx)′ = [[1/(x·ln a)]]dır.',['1/x','ln a/x','x·ln a'],['1/(x ln a)']],
['m35','Bir fonksiyonun bir noktada türevli olması için o noktada [[sürekli]] olması gerekir.',['süreksiz','sabit','tanımsız'],['sürekli']],
['m35','Sürekli olan her fonksiyon [[türevli olmayabilir]]; örneğin |x| fonksiyonu x = 0’da türevsizdir.',['türevlidir','sabittir','artandır'],['türevsiz olabilir']],
['m35','Grafikte sivri uç (kırılma) bulunan noktada fonksiyon [[türevsizdir]].',['türevlidir','süreksizdir','sabittir'],['türevi yoktur']],
['m35','f′′(x), f′(x)’in türevidir ve [[ikinci türev]] olarak adlandırılır.',['ters türev','integral','limit'],['ikinci mertebe türev']],
['m35','x = a noktasındaki teğetin denklemi [[y − f(a) = f′(a)(x − a)]]dır.',['y − a = f(a)(x − f′(a))','y = f′(a)x','y − f′(a) = f(a)(x − a)'],['nokta–eğim denklemi']],
['m35','Normal doğrusu teğete [[dik]] olan doğrudur; eğimi −1/f′(a)’dır.',['paralel','çakışık','teğet'],['dik']],
['m35','Konum fonksiyonunun türevi [[hız]], hızın türevi ivmedir.',['ivme','yol','zaman'],['hız']],
['m35','Kapalı fonksiyonlarda türev, her iki tarafın x’e göre türevi alınarak bulunur; buna [[kapalı türev]] denir.',['parçalı türev','integral','limit'],['örtük türev']],
['m35','|f(x)| fonksiyonu f(x) = 0 olan ve f′ ≠ 0 olan noktalarda [[türevsizdir]].',['türevlidir','süreksizdir','sabittir'],['sivri uç oluşur']],
['m35','Parçalı fonksiyonun kritik noktada türevli olması için fonksiyon sürekli ve [[sağ ile sol türevler eşit]] olmalıdır.',['sağ türev sıfır','sol türev sonsuz','fonksiyon sabit'],['tek yönlü türevler eşit']],
['m35','(1/x)′ = [[−1/x²]]dir.',['1/x²','−1/x','ln x'],['eksi bir bölü x kare']]
);
TSORU.push(
['m35',5,'f(x) = 4x³ − 5x² + 7x − 2 olduğuna göre f′(1) kaçtır?',['5','7','9','11','14'],2,'f′(x) = 12x² − 10x + 7 ⇒ 12 − 10 + 7 = 9.',9],
['m35',5,'f(x) = (2x + 1)⁴ olduğuna göre f′(0) kaçtır?',['1','4','6','8','16'],3,'f′(x) = 4(2x + 1)³·2 ⇒ f′(0) = 8.',8],
['m35',5,'f(x) = x²·sin x olduğuna göre f′(π) kaçtır?',['−π²','−2π','0','π²','2π'],0,'f′ = 2x sin x + x² cos x ⇒ 0 + π²·(−1) = −π².'],
['m35',6,'f(x) = (3x − 1)/(x + 2) olduğuna göre f′(0) kaçtır?',['−7/4','−1/2','3/2','7/4','3'],3,'f′ = (3(x + 2) − (3x − 1))/(x + 2)² = 7/(x + 2)² ⇒ 7/4.',7/4],
['m35',6,'f(x) = √(x² + 9) olduğuna göre f′(4) kaçtır?',['1/5','2/5','4/5','1','8/5'],2,'f′ = x/√(x² + 9) ⇒ 4/5.',4/5],
['m35',6,'f(x) = e^(2x) + ln x olduğuna göre f′(1) ifadesinin eşiti hangisidir?',['e² + 1','2e² + 1','2e + 1','e² − 1','2e²'],1,'f′ = 2e^(2x) + 1/x ⇒ 2e² + 1.'],
['m35',7,'f(x) = x³ − 2x eğrisinin x = 2 noktasındaki teğetinin denklemi hangisidir?',['y = 10x − 16','y = 10x − 4','y = 12x − 20','y = 8x − 12','y = 10x + 4'],0,'f(2) = 4, f′(x) = 3x² − 2 ⇒ f′(2) = 10 ⇒ y − 4 = 10(x − 2) ⇒ y = 10x − 16.'],
['m35',7,'f(x) = sin²(3x) olduğuna göre f′(π/12) kaçtır?',['1','3/2','2','3','6'],3,'f′ = 2sin 3x·cos 3x·3 = 3sin 6x ⇒ 3sin(π/2) = 3.',3],
['m35',8,'f(x) = { x² + a, x < 1 ise; bx − 1, x ≥ 1 ise } fonksiyonu x = 1’de türevli olduğuna göre a + b kaçtır?',['0','1','2','3','4'],2,'Türevler: 2x ve b ⇒ b = 2. Süreklilik: 1 + a = b − 1 = 1 ⇒ a = 0. Toplam 2.',2],
['m35',8,'Bir cismin t saniyedeki konumu s(t) = t³ − 6t² + 9t metredir. Cismin hızının sıfır olduğu anlardaki ivmelerinin toplamı kaçtır?',['−6','0','6','12','18'],1,'v = 3t² − 12t + 9 = 0 ⇒ t = 1, 3. a = 6t − 12 ⇒ −6 ve 6 ⇒ toplam 0.',0],
['m35',8,'f(x) = ln(x² + 1) olduğuna göre f′(1) kaçtır?',['0','1/2','1','2','ln 2'],2,'f′ = 2x/(x² + 1) ⇒ 2/2 = 1.',1],
['m35',8,'f(g(x)) = x² + 3x, g(x) = 2x − 1 olduğuna göre f′(1) kaçtır?',['5/2','3','7/2','5','7'],0,'Zincir: f′(g(x))·2 = 2x + 3. g(x) = 1 ⇒ x = 1 ⇒ f′(1)·2 = 5 ⇒ 5/2.',5/2],
['m35',9,'Aşağıda f fonksiyonunun grafiği verilmiştir.'+SK.grafik({aralik:[-1,7,-1,5],dogru:[[[0,1],[2,4]],[[2,4],[4,2]],[[4,2],[6,2]]],nokta:[[2,4,'A'],[4,2,'B']]})+'Buna göre f′(1) + f′(3) + f′(5) toplamı kaçtır?',['−1','−1/2','0','1/2','1'],3,'Eğimler: (0,1)-(2,4): 3/2; (2,4)-(4,2): −1; (4,2)-(6,2): 0 ⇒ 3/2 − 1 + 0 = 1/2.',1/2],
['m35',9,'f(x) = x³ + ax² + b fonksiyonunun grafiğine x = 1 noktasında çizilen teğet y = 5x − 2 doğrusu olduğuna göre a·b kaçtır?',['−2','−1','0','1','2'],3,'Teğet noktası (1, 3): 1 + a + b = 3. Eğim f′(1) = 3 + 2a = 5 ⇒ a = 1, b = 1 ⇒ a·b = 1.',1],
['m35',9,'x² + xy + y² = 7 eğrisinin (1, 2) noktasındaki teğetinin eğimi kaçtır?',['−5/4','−4/5','−1/2','4/5','5/4'],1,'2x + y + xy′ + 2yy′ = 0 ⇒ 2 + 2 + y′(1 + 4) = 0 ⇒ y′ = −4/5.',-4/5],
['m35',9,'f(x) = |x² − 4| fonksiyonunun türevsiz olduğu noktaların apsisleri toplamı kaçtır?',['−4','−2','0','2','4'],2,'x² − 4 = 0 ⇒ x = ±2 (sivri uç) ⇒ toplam 0.',0],
['m35',10,'f(x) = x·e^x olduğuna göre f′′(0) kaçtır?',['0','1','2','e','2e'],2,'f′ = eˣ(1 + x), f′′ = eˣ(2 + x) ⇒ 2.',2],
['m35',10,'Bir kenarı x cm olan kare levha ısıtılınca kenarı her saniye 0,2 cm uzamaktadır. Kenar 10 cm olduğu anda alanın değişim hızı kaç cm²/sn’dir?',['2','4','10','20','40'],1,'A = x² ⇒ dA/dt = 2x·dx/dt = 2·10·0,2 = 4.',4],
['m35',10,'f(x) = x³ − 3x² + 4 eğrisine çizilen teğetlerden eğimi en küçük olanın eğimi kaçtır?',['−4','−3','−1','0','3'],1,'f′ = 3x² − 6x; en küçük değeri x = 1’de: 3 − 6 = −3.',-3]
);
OZET.push(['m35','Türev ve Türev Alma Kuralları',[
 'Tanım: f′(a) = lim(h→0)[f(a + h) − f(a)]/h; teğetin eğimi, anlık değişim hızı.',
 'Kurallar: sabit → 0; xⁿ → nxⁿ⁻¹; c·f → c·f′; toplam → toplam; çarpım f′g + fg′; bölüm (f′g − fg′)/g².',
 'Zincir: (f∘g)′ = f′(g(x))·g′(x); [g(x)]ⁿ → n[g(x)]ⁿ⁻¹g′(x); √u → u′/(2√u).',
 'Özel: sin → cos, cos → −sin, tan → 1 + tan², eˣ → eˣ, aˣ → aˣ ln a, ln x → 1/x.',
 'Teğet: y − f(a) = f′(a)(x − a). Normal eğimi −1/f′(a).',
 'Türevlilik: süreklilik gerekir; sivri uç ve dikey teğette türev yoktur. Parçalı fonksiyonda süreklilik + sağ türev = sol türev.',
 'Fizik: konumun türevi hız, hızın türevi ivme. Kapalı türev: iki tarafın türevi, y′ yalnız bırakılır.'],
 'Zincir kuralında iç fonksiyonun türevini çarpmayı unutma.',
 [[SK.grafik({aralik:[-1,4,-2,6],fonks:[{f:x=>x*x,ad:'y = x²',adx:2.3},{f:x=>2*x-1,r:'#dc2626',ad:'teğet',adx:3.2}],nokta:[[1,1,'(1, 1)']]}),'y = x² eğrisine (1, 1)’de çizilen teğetin eğimi f′(1) = 2']]]);
GEN.ekle({
 m35a:()=>{const cs=[R(1,5),R(-6,6),R(-8,8),R(-9,9)];const a=R(-3,3);const v=ev(der(cs),a);return SN(v,[ev(cs,a),ev(der(cs),-a),v+cs[2],ev(der(cs),a+1)].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m35',1,`f(x) = ${pol(cs)} olduğuna göre f′(${a}) kaçtır?`,`f′(x) = ${pol(der(cs))} ⇒ f′(${a}) = <b>${v}</b>.`)},
 m35b:()=>{const a=R(1,4),b=R(-4,4),n=R(2,5),x0=R(-1,2);const v=n*(a*x0+b)**(n-1)*a;if(Math.abs(v)>5000)return null;return SN(v,[n*(a*x0+b)**(n-1),(a*x0+b)**n,v*a||v+1,v/n*(n-1)].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m35',1,`f(x) = (${a===1?'':a}x ${b<0?'− '+(-b):b?'+ '+b:''})${sp(n)} olduğuna göre f′(${x0}) kaçtır?`.replace(' )',')'),`f′(x) = ${n}(${a}x ${b<0?'− '+(-b):'+ '+b})${sp(n-1)}·${a} ⇒ f′(${x0}) = <b>${v}</b>.`)},
 m35c:()=>{const a=R(1,5),b=R(-6,6),c=R(1,3),d=R(-5,5);if(a*d===b*c)return null;const x0=R(-2,3);if(c*x0+d===0)return null;const num=a*d-b*c,den=(c*x0+d)**2;const dd=fr(num,den);return Object.assign(S(dd,[fr(-num,den),fr(a,c),fr(num,c*x0+d),fr(num+1,den)].filter((x,i,ar)=>x!==dd&&ar.indexOf(x)===i),'m35',2,`f(x) = (${a===1?'':a}x ${b<0?'− '+(-b):b?'+ '+b:''})/(${c===1?'':c}x ${d<0?'− '+(-d):d?'+ '+d:''}) olduğuna göre f′(${x0}) kaçtır?`.replace(/ \)/g,')'),`f′(x) = (${a}·(${c}x + ${d}) − ${c}·(${a}x + ${b}))/(${c}x + ${d})² = ${num}/(${c}x + ${d})² ⇒ <b>${dd}</b>.`.replace(/\+ -/g,'− ')),{kontrol:num/den})},
 m35d:()=>{const tr=P([[3,4,5],[4,3,5],[5,12,13],[12,5,13],[6,8,10],[8,6,10],[8,15,17]]);const [x0,k,h]=tr;const dd=fr(x0,h);return Object.assign(S(dd,[fr(k,h),fr(1,2*h),fr(x0,k),fr(h,x0)].filter((x,i,a)=>x!==dd&&a.indexOf(x)===i),'m35',2,`f(x) = √(x² + ${k*k}) olduğuna göre f′(${x0}) kaçtır?`,`f′(x) = x/√(x² + ${k*k}) ⇒ ${x0}/${h} = <b>${dd}</b>.`),{kontrol:x0/h})},
 m35e:()=>{const cs=[1,R(-4,4),R(-5,5),R(-6,6)];const a=R(-2,3);const y0=ev(cs,a),m=ev(der(cs),a),n=y0-m*a;const L=(mm,nn)=>`y = ${mm===0?'':mm===1?'x':mm===-1?'−x':mm+'x'}${mm===0?nn:nn<0?' − '+(-nn):nn?' + '+nn:''}`;const d=L(m,n);return S(d,[L(m,y0),L(m,-n),L(y0,n),L(m+1,n-a)].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i),'m35',2,`f(x) = ${pol(cs)} eğrisinin x = ${a} noktasındaki teğetinin denklemi hangisidir?`,`f(${a}) = ${y0}, f′(${a}) = ${m} ⇒ y − ${y0} = ${m}(x − ${a}) ⇒ <b>${d}</b>.`.replace(/− -/g,'+ '))},
 m35f:()=>{const c=R(-1,2),b=R(-4,5);// x^2 + a (x<c), b x + q (x>=c). differentiable: 2c = b ; continuity c^2 + a = b c + q -> choose q, then a
  const B=2*c,q=R(-5,5);const a=B*c+q-c*c;return SN(a+B,[a-B,a,B,a+B+1].filter((x,i,ar)=>x!==a+B&&ar.indexOf(x)===i),'m35',3,`f(x) = { x² + a, x < ${c} ise; bx ${q<0?'− '+(-q):q?'+ '+q:''}, x ≥ ${c} ise } fonksiyonu x = ${c} noktasında türevli olduğuna göre a + b kaçtır?`,`Türev eşitliği: 2·${c} = b ⇒ b = ${B}. Süreklilik: ${c*c} + a = ${B*c} ${q<0?'− '+(-q):'+ '+q} ⇒ a = ${a} ⇒ <b>${a+B}</b>.`)},
 m35g:()=>{const p=R(1,3),q=p+R(1,3);// s = t^3 - 3(p+q)/2 t^2 + 3pq t ; v=3t^2-3(p+q)t+3pq zeros p,q ; a = 6t - 3(p+q) => sum = 6(p+q) - 6(p+q) = 0 ; ask a at q maybe
  const ask=P(['toplam','büyük']);const ap=6*p-3*(p+q),aq=6*q-3*(p+q);const v=ask==='toplam'?ap+aq:aq;if((3*(p+q))%2)return null;const B=3*(p+q)/2,C=3*p*q;return SN(v,[ap,aq+ap+1,3*(q-p)===v?v+3:3*(q-p),-aq].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m35',3,`Bir cismin t saniyedeki konumu s(t) = t³ − ${B}t² + ${C}t metredir. Cismin hızının sıfır olduğu anlardaki ivmelerin${ask==='toplam'?' toplamı':'den büyük olanı'} kaçtır?`,`v = 3t² − ${2*B}t + ${C} = 0 ⇒ t = ${p}, ${q}. a = 6t − ${2*B} ⇒ ${ap} ve ${aq} ⇒ <b>${v}</b>.`)},
 m35h:()=>{const a=R(1,3),b=R(-3,3),c=R(1,5);// f(g(x)) = x^2 + c x, g = a x + b, f'(k)?
  const x0=R(-2,3);const k=a*x0+b;const num=2*x0+c;const dd=fr(num,a);return Object.assign(S(dd,[fr(num,1),fr(a,num||1),fr(num+a,a),fr(num,2*a)].filter((x,i,ar)=>x!==dd&&ar.indexOf(x)===i),'m35',3,`f(g(x)) = x² ${c<0?'− '+(-c):'+ '+c}x ve g(x) = ${a===1?'':a}x ${b<0?'− '+(-b):b?'+ '+b:''} olduğuna göre f′(${k}) kaçtır?`.replace(' olduğuna','olduğuna').replace('olduğuna',' olduğuna'),`f′(g(x))·${a} = 2x + ${c}; g(x) = ${k} ⇒ x = ${x0} ⇒ f′(${k}) = ${num}/${a} = <b>${dd}</b>.`),{kontrol:num/a})},
 m35i:()=>{const a=R(1,9),b=R(1,9);const L=[[`sin ${a}x`,`${a}cos ${a}x`],[`cos ${a}x`,`−${a}sin ${a}x`],[`e^(${a}x)`,`${a}e^(${a}x)`],[`ln(${a}x)`,`1/x`],[`ln(x² + ${b})`,`2x/(x² + ${b})`],[`√(${a}x)`,`${a}/(2√(${a}x))`],[`tan ${a}x`,`${a}(1 + tan²${a}x)`]];const k=R(0,L.length-1);const [f,d]=L[k];const yanlis=L.filter((_,i)=>i!==k).map(x=>x[1]).sort(()=>Math.random()-.5).slice(0,2).concat([d.replace(String(a),String(a+1)),d.startsWith('−')?d.slice(1):'−'+d]);return S(d,yanlis.filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i).slice(0,4),'m35',1,`f(x) = ${f} olduğuna göre f′(x) aşağıdakilerden hangisidir?`.replace(/1x/g,'x'),`Zincir kuralı ile <b>f′(x) = ${d}</b>.`.replace(/1x/g,'x'))},
 m35j:()=>{const p=R(-4,4),q=R(1,5);// |x^2 - (p^2 + ...)| choose roots r1, r2
  const r1=R(-5,5),r2=R(-5,5);if(r1===r2)return null;const s=r1+r2;const B=-(r1+r2),C=r1*r2;return SN(s,[r1*r2,-s,s+1,Math.abs(r1)+Math.abs(r2)].filter((x,i,a)=>x!==s&&a.indexOf(x)===i),'m35',2,`f(x) = |x² ${B<0?'− '+(-B)+'x':B?'+ '+B+'x':''} ${C<0?'− '+(-C):C?'+ '+C:''}| fonksiyonunun türevsiz olduğu noktaların apsisleri toplamı kaçtır?`.replace(/ \|/,'|'),`Mutlak değerin içi x = ${r1} ve x = ${r2}’de sıfır olur ve işaret değiştirir; bu noktalarda sivri uç oluşur ⇒ <b>${s}</b>.`)},
 m35k:()=>{const x0=P([2,4,5,6,8,10,12,15,20]),dx=P([0.1,0.2,0.3,0.5]);const v=+(2*x0*dx).toFixed(2);return Object.assign(S(String(v).replace('.',','),[String(+(x0*dx).toFixed(2)).replace('.',','),String(x0*x0),String(+(4*x0*dx).toFixed(2)).replace('.',','),String(+(2*dx).toFixed(2)).replace('.',',')],'m35',3,`Bir kenarı x cm olan kare levha ısıtılınca kenarı her saniye ${String(dx).replace('.',',')} cm uzamaktadır. Kenar ${x0} cm olduğu anda alanın değişim hızı kaç cm²/sn’dir?`,`A = x² ⇒ dA/dt = 2x·dx/dt = 2·${x0}·${String(dx).replace('.',',')} = <b>${String(v).replace('.',',')}</b>.`),{kontrol:v})},
 m35l:()=>{const a=R(-3,3),c=R(-5,5);// f = x^3 - 3a x^2 + c x + d ; f' = 3x^2 - 6a x + c ; min at x=a : -3a^2 + c
  const v=c-3*a*a;const d=R(-5,5);return SN(v,[c,v-3,-3*a*a,c-a].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m35',3,`f(x) = ${pol([1,-3*a,c,d])} eğrisine çizilen teğetlerden eğimi en küçük olanın eğimi kaçtır?`,`f′(x) = ${pol([3,-6*a,c])}; bu parabolün en küçük değeri x = ${a}’de: <b>${v}</b>.`.replace(/(-?\d+)’de/,'$1 noktasında'))}
});
})();
