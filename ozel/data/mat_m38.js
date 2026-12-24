// Matematik m38 — Belirli İntegral, Riemann Toplamı ve Alan Hesabı. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;const I=(a,b,f)=>`∫<sub>${a}</sub><sup>${b}</sup> ${f}`;
const pol=cs=>{const n=cs.length-1;let o='';cs.forEach((c,i)=>{const d=n-i;if(!c)return;const ab=Math.abs(c);const co=(ab===1&&d>0)?'':ab;const v=d===0?'':d===1?'x':'x'+['','','²','³','⁴'][d];o+=(o?(c<0?' − ':' + '):(c<0?'−':''))+co+v;});return o||'0'};
const ant=cs=>{const n=cs.length-1;return cs.map((c,i)=>c/(n-i+1)).concat([0])};const ev=(cs,x)=>cs.reduce((s,c)=>s*x+c,0);const defI=(cs,a,b)=>ev(ant(cs),b)-ev(ant(cs),a);
TBILGI.push(
['m38','f, [a, b]’de sürekli ve F, f’nin bir ilkeli ise ∫ₐᵇf(x)dx = [[F(b) − F(a)]]dır.',['F(a) − F(b)','F(a) + F(b)','f(b) − f(a)'],['F(b)−F(a)']],
['m38','Belirli integral ile türev arasındaki ilişkiyi veren teoreme [[integral hesabın temel teoremi]] denir.',['ara değer teoremi','Pisagor teoremi','Rolle teoremi'],['temel teorem']],
['m38','∫ₐᵃf(x)dx = [[0]]dır.',['f(a)','1','a'],['sıfır']],
['m38','∫ₐᵇf(x)dx = [[−∫ᵦₐf(x)dx]] (sınırlar yer değiştirince)dır.',['∫ᵦₐf(x)dx','2∫ₐᵇf(x)dx','0'],['işaret değişir']],
['m38','∫ₐᵇf(x)dx = ∫ₐᶜf(x)dx + [[∫꜀ᵇf(x)dx]]dir.',['∫ₐᵇf(x)dx','∫ᵦ꜀f(x)dx','∫ₐᶜf(x)dx'],['aralık bölünür']],
['m38','f ≥ 0 ise ∫ₐᵇf(x)dx, eğri ile x ekseni arasında kalan [[alanı]] verir.',['çevreyi','eğimi','hacmi'],['alan']],
['m38','f < 0 olan aralıkta ∫ₐᵇf(x)dx değeri [[negatiftir]]; alan için mutlak değeri alınır.',['pozitiftir','sıfırdır','tanımsızdır'],['eksi']],
['m38','Eğri x eksenini kesiyorsa alan, kesim noktalarında [[parçalara ayrılarak]] hesaplanır.',['tek integralle','türevle','limitle'],['bölünerek']],
['m38','İki eğri arasındaki alan ∫ₐᵇ[[[üstteki − alttaki]]]dx ile bulunur.',['alttaki − üstteki','üstteki + alttaki','üstteki · alttaki'],['üst eksi alt']],
['m38','İki eğri arasındaki alanda integral sınırları genellikle eğrilerin [[kesim noktalarıdır]].',['tepe noktalarıdır','asimptotlarıdır','kökleri değildir'],['kesişim apsisleri']],
['m38','Tek fonksiyonun simetrik aralıktaki integrali ∫₋ₐᵃf(x)dx = [[0]]dır.',['2∫₀ᵃf(x)dx','f(a)','a'],['sıfır']],
['m38','Çift fonksiyon için ∫₋ₐᵃf(x)dx = [[2∫₀ᵃf(x)dx]]tir.',['0','∫₀ᵃf(x)dx','−2∫₀ᵃf(x)dx'],['iki katı']],
['m38','d/dx[∫ₐˣf(t)dt] = [[f(x)]]tir.',['F(x)','f(a)','f′(x)'],['f(x)']],
['m38','d/dx[∫ₐ^g(x) f(t)dt] = [[f(g(x))·g′(x)]]tir.',['f(g(x))','f(x)·g(x)','g′(x)'],['zincir kuralıyla']],
['m38','Riemann toplamı, alanın [[dikdörtgenlerin alanları toplamıyla]] yaklaşık hesaplanmasıdır.',['üçgenlerin çevresiyle','dairelerle','tek bir karenin alanıyla'],['dikdörtgenlerle']],
['m38','Riemann toplamında dikdörtgen sayısı arttıkça toplam, belirli integrale [[yaklaşır]].',['uzaklaşır','sıfırlanır','sabit kalır'],['yakınsar']],
['m38','Alt toplam, gerçek alandan [[küçük ya da eşittir]].',['büyüktür','her zaman eşittir','sonsuzdur'],['az']],
['m38','Üst toplam, gerçek alandan [[büyük ya da eşittir]].',['küçüktür','sıfırdır','her zaman eşittir'],['fazla']],
['m38','Hız–zaman grafiği altında kalan alan [[alınan yolu]] verir.',['ivmeyi','zamanı','kuvveti'],['yer değiştirmeyi']],
['m38','∫ₐᵇ k dx = [[k(b − a)]]dır.',['k','kb','k + b − a'],['sabit çarpı uzunluk']],
['m38','∫ₐᵇ|f(x)|dx, f’nin işaret değiştirdiği noktalarda [[aralık bölünerek]] hesaplanır.',['doğrudan','türevle','limitle'],['parçalanarak']],
['m38','y eksenine göre alan hesabında x = g(y) biçiminde yazılıp [[y’ye göre]] integral alınır.',['x’e göre','t’ye göre','sabite göre'],['dy ile']],
['m38','Belirli integralin sonucu bir [[sayıdır]]; integral sabiti c içermez.',['fonksiyondur','kümedir','c içerir'],['gerçek sayı']],
['m38','Değişken değiştirmede belirli integralin sınırları da [[yeni değişkene göre]] değiştirilir.',['olduğu gibi bırakılır','sıfırlanır','iki katına çıkar'],['u’ya göre']],
['m38','f(x) ≤ g(x) ise ∫ₐᵇf(x)dx [[≤]] ∫ₐᵇg(x)dx (a < b)dir.',['≥','=','>'],['küçük eşit']],
['m38','Parçalı fonksiyonun integrali her parça kendi aralığında ayrı ayrı alınarak [[toplanır]].',['çarpılır','bölünür','çıkarılır'],['toplamı alınır']],
['m38','Grafiği verilen fonksiyonun integrali, grafikteki şekillerin (üçgen, yamuk, dikdörtgen) [[işaretli alanları toplamıdır]].',['çevreleri toplamıdır','köşe sayısıdır','kenar uzunluklarıdır'],['alanları']],
['m38','y = x² ve y = x eğrileri arasındaki alan [[1/6]] birimkaredir.',['1/3','1/2','1'],['altıda bir']],
['m38','∫₀^π sin x dx = [[2]]dir.',['0','1','π'],['iki']],
['m38','∫₁ᵉ (1/x)dx = [[1]]dir.',['e','0','e − 1'],['bir']]
);
TSORU.push(
['m38',5,I(1,3,'(2x + 1)dx')+' integralinin değeri kaçtır?',['8','9','10','11','12'],2,'[x² + x]₁³ = 12 − 2 = 10.',10],
['m38',5,I(0,2,'3x² dx')+' integralinin değeri kaçtır?',['4','6','8','12','24'],2,'[x³]₀² = 8.',8],
['m38',5,I(0,'π/2','cos x dx')+' integralinin değeri kaçtır?',['−1','0','1/2','1','π/2'],3,'[sin x]₀^(π/2) = 1.',1],
['m38',6,'∫₀⁴ f(x)dx = 10 ve ∫₂⁴ f(x)dx = 7 olduğuna göre ∫₀² f(x)dx kaçtır?',['−3','3','7','10','17'],1,'10 − 7 = 3.',3],
['m38',6,'y = x² eğrisi, x = 3 doğrusu ve x ekseni arasında kalan alan kaç birimkaredir?',['3','6','9','18','27'],2,'∫₀³x²dx = 27/3 = 9.',9],
['m38',6,I(-2,2,'(x³ + 4x)dx')+' integralinin değeri kaçtır?',['−8','0','8','16','32'],1,'Tek fonksiyon, simetrik aralık ⇒ 0.',0],
['m38',7,'y = 4 − x² parabolü ile x ekseni arasında kalan alan kaç birimkaredir?',['16/3','8','32/3','12','16'],2,'∫₋₂²(4 − x²)dx = [4x − x³/3]₋₂² = (8 − 8/3)·2 = 32/3.',32/3],
['m38',7,'F(x) = ∫₁ˣ (t² + 2t)dt olduğuna göre F′(2) kaçtır?',['4','6','8','10','12'],2,'F′(x) = x² + 2x ⇒ 4 + 4 = 8.',8],
['m38',8,'Aşağıda f fonksiyonunun grafiği verilmiştir.'+SK.grafik({aralik:[-1,7,-3,4],dogru:[[[0,0],[2,3]],[[2,3],[4,3]],[[4,3],[6,-3]]],nokta:[[2,3,''],[4,3,''],[5,0,'5'],[6,-3,'']]})+'Buna göre ∫₀⁶ f(x)dx kaçtır?',['6','7,5','9','10,5','12'],2,'0–2 üçgen 3; 2–4 dikdörtgen 6; 4–5 üçgen 1,5; 5–6 üçgen −1,5 ⇒ 3 + 6 + 1,5 − 1,5 = 9.',9],
['m38',8,'y = x² ve y = 2x eğrileri arasında kalan alan kaç birimkaredir?',['2/3','1','4/3','2','8/3'],2,'Kesim x = 0, 2: ∫₀²(2x − x²)dx = 4 − 8/3 = 4/3.',4/3],
['m38',8,I(1,'e','(2/x)dx')+' + '+I(0,1,'eˣ dx')+' toplamı kaçtır?',['e','e + 1','2e','e − 1','e + 2'],1,'2[ln x]₁ᵉ = 2; [eˣ]₀¹ = e − 1 ⇒ e + 1.'],
['m38',8,'Bir aracın hızı v(t) = 2t + 4 m/sn’dir. Araç t = 1 ile t = 5 saniyeleri arasında kaç metre yol alır?',['24','32','40','48','56'],2,'∫₁⁵(2t + 4)dt = [t² + 4t]₁⁵ = 45 − 5 = 40.',40],
['m38',9,I(0,3,'|x − 2|dx')+' integralinin değeri kaçtır?',['3/2','2','5/2','3','9/2'],2,'∫₀²(2 − x)dx + ∫₂³(x − 2)dx = 2 + 1/2 = 5/2.',5/2],
['m38',9,'y = x³ eğrisi ile x ekseni ve x = −1, x = 2 doğruları arasında kalan toplam alan kaç birimkaredir?',['15/4','4','17/4','9/2','5'],2,'∫₋₁⁰|x³| = 1/4, ∫₀²x³ = 4 ⇒ 17/4.',17/4],
['m38',9,'f(x) = { x + 1, x < 1 ise; 3 − x², x ≥ 1 ise } olduğuna göre ∫₀² f(x)dx kaçtır?',['5/6','7/6','3/2','13/6','7/3'],3,'∫₀¹(x + 1) = 3/2; ∫₁²(3 − x²) = 3 − 7/3 = 2/3 ⇒ 3/2 + 2/3 = 13/6.',13/6],
['m38',9,I(0,1,'2x(x² + 1)³ dx')+' integralinin değeri kaçtır?',['15/4','4','7/2','3','2'],0,'u = x² + 1: ∫₁²u³du = (16 − 1)/4 = 15/4.',15/4],
['m38',10,'y = √x eğrisi, y = x − 2 doğrusu ve x ekseni arasında kalan alan kaç birimkaredir?',['8/3','3','10/3','4','16/3'],2,'y’ye göre: x = y² ile x = y + 2 kesim y = 2. ∫₀²(y + 2 − y²)dy = 2 + 4 − 8/3 = 10/3.',10/3],
['m38',10,'d/dx ∫₀^(x²) √(1 + t) dt ifadesinin x = 2 için değeri kaçtır?',['√5','2√5','4√5','√17','8'],2,'f(x²)·2x = √(1 + x²)·2x ⇒ √5·4 = 4√5.'],
['m38',10,'[0, 2] aralığı 4 eşit parçaya ayrılarak f(x) = x² için sağ uç noktalı Riemann toplamı hesaplanırsa sonuç kaç olur?',['2,5','2,75','3','3,75','4'],3,'Δx = 0,5; uçlar 0,5; 1; 1,5; 2 ⇒ 0,5·(0,25 + 1 + 2,25 + 4) = 0,5·7,5 = 3,75.',3.75]
);
OZET.push(['m38','Belirli İntegral ve Alan',[
 'Temel teorem: ∫ₐᵇf = F(b) − F(a); (∫ₐˣf(t)dt)′ = f(x); üst sınır g(x) ise f(g(x))·g′(x).',
 'Özellikler: aynı sınır → 0; sınırlar yer değişince işaret değişir; aralık bölünebilir; sabit dışarı çıkar.',
 'Simetri: tek fonksiyonda ∫₋ₐᵃ = 0; çift fonksiyonda 2∫₀ᵃ.',
 'Alan: x ekseninin altında kalan kısım negatif çıkar; alan için mutlak değer al ve kesim noktalarından böl.',
 'İki eğri arası: ∫(üstteki − alttaki); sınırlar kesim noktaları. Gerekirse y’ye göre integral.',
 'Riemann toplamı: dikdörtgen alanlarının toplamı; parça sayısı arttıkça integrale yaklaşır.',
 'Grafikten integral: üçgen, yamuk, dikdörtgen alanlarını işaretleriyle topla. Hız grafiği altındaki alan = yol.'],
 'Alan sorularında integral değeri ile alanı karıştırma: eksen altındaki parçanın işaretini düzelt.',
 [[SK.grafik({aralik:[-0.5,3,-0.5,4.5],fonks:[{f:x=>x*x,ad:'y = x²',adx:1.6},{f:x=>2*x,r:'#dc2626',ad:'y = 2x',adx:2.4}],nokta:[[0,0,'O'],[2,4,'(2, 4)']]}),'y = 2x ile y = x² arasındaki alan ∫₀²(2x − x²)dx = 4/3']]]);
GEN.ekle({
 m38a:()=>{const a=R(1,3),b=R(-4,4),L=R(-2,2),U=L+R(1,4);const cs=[2*a,b];const v=defI(cs,L,U);return SN(v,[ev(cs,U)-ev(cs,L),defI(cs,0,U),v+b,-v].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m38',1,`${I(L,U,`(${pol(cs)})dx`)} integralinin değeri kaçtır?`,`[${pol(ant(cs))}] ${L} ile ${U} arasında: ${ev(ant(cs),U)} − (${ev(ant(cs),L)}) = <b>${v}</b>.`)},
 m38b:()=>{const k=R(1,4),U=R(1,3),L=R(0,U-1);const cs=[3*k,0,0];const v=defI(cs,L,U);return SN(v,[3*k*(U*U-L*L),k*U**3,v+k,(U-L)*3*k].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m38',1,`${I(L,U,`${3*k}x² dx`)} integralinin değeri kaçtır?`,`[${k===1?'':k}x³] ⇒ ${k*U**3} − ${k*L**3} = <b>${v}</b>.`)},
 m38c:()=>{const A=R(5,20),B=R(1,A-1),k=P([2,3,4,5,6]);const v=A-B;const c=R(1,k-1);return SN(v,[A+B,B-A,B,A].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m38',1,`∫₀<sup>${k}</sup> f(x)dx = ${A} ve ∫<sub>${c}</sub><sup>${k}</sup> f(x)dx = ${B} olduğuna göre ∫₀<sup>${c}</sup> f(x)dx kaçtır?`,`∫₀^${k} = ∫₀^${c} + ∫_${c}^${k} ⇒ ${A} − ${B} = <b>${v}</b>.`)},
 m38d:()=>{const k=R(1,3),a=R(1,4);const v=k*a**3/3;const d=fr(k*a**3,3);return Object.assign(S(d,[fr(k*a**3,2),fr(k*a*a,1),fr(k*a**3,1),fr(k*a**3,6)].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i),'m38',1,`y = ${k===1?'':k}x² eğrisi, x = ${a} doğrusu ve x ekseni arasında kalan alan kaç birimkaredir?`,`∫₀^${a} ${k===1?'':k}x²dx = ${k*a**3}/3 = <b>${d}</b>.`),{kontrol:v})},
 m38e:()=>{const a=R(1,4),k=P([1,2]);// y = k(a^2 - x^2) area = k*4a^3/3
  const num=4*k*a**3;const d=fr(num,3);return Object.assign(S(d,[fr(num,6),fr(2*k*a**3,3),fr(k*a*a*2*a,1),fr(num,3*2)===d?fr(num,9):fr(num,9)].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i),'m38',2,`y = ${k===1?'':k+'('}${a*a} − x²${k===1?'':')'} parabolü ile x ekseni arasında kalan alan kaç birimkaredir?`,`Kesim x = ±${a}; ∫ ${k===1?'':k+'·'}(${a*a} − x²)dx = <b>${d}</b>.`),{kontrol:num/3})},
 m38f:()=>{const a=R(1,4),b=R(-4,4),c=R(-5,5),x0=R(-2,3);const v=a*x0*x0+b*x0+c;return SN(v,[2*a*x0+b,a*x0*x0+b*x0,v-c,v+a].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m38',2,`F(x) = ∫₁ˣ (${pol([a,b,c]).replace(/x/g,'t')})dt olduğuna göre F′(${x0}) kaçtır?`,`F′(x) = ${pol([a,b,c])} ⇒ F′(${x0}) = <b>${v}</b>.`)},
 m38g:()=>{const m=R(1,4);// y=x^2 & y = m x : area = m^3/6
  const d=fr(m**3,6);return Object.assign(S(d,[fr(m**3,3),fr(m**3,2),fr(m*m,6),fr(m**3,12)].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i),'m38',2,`y = x² ve y = ${m===1?'':m}x eğrileri arasında kalan alan kaç birimkaredir?`,`Kesim x = 0, ${m}: ∫(${m===1?'':m}x − x²)dx = ${m**3}/2 − ${m**3}/3 = <b>${d}</b>.`),{kontrol:m**3/6})},
 m38h:()=>{const a=R(1,3),b=R(0,6),t1=R(0,3),t2=t1+R(2,5);const v=a*(t2*t2-t1*t1)+b*(t2-t1);return SN(v,[(2*a*t2+b)*(t2-t1),a*t2*t2+b*t2,v/2,v+b].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m38',2,`Bir aracın hızı v(t) = ${2*a}t ${b?'+ '+b:''} m/sn’dir. Araç t = ${t1} ile t = ${t2} saniyeleri arasında kaç metre yol alır?`,`∫(${2*a}t ${b?'+ '+b:''})dt = [${a===1?'':a}t² ${b?'+ '+b+'t':''}] ⇒ <b>${v}</b> m.`)},
 m38i:()=>{const c=R(1,4),L=0,U=c+R(1,3);const v=(c*c+(U-c)**2)/2;const d=fr(c*c+(U-c)**2,2);return Object.assign(S(d,[fr(U*U,2),fr(Math.abs(c*c-(U-c)**2),2)||'0',fr(c*c+(U-c)**2,1),fr(U*c,2)].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i),'m38',3,`${I(0,U,`|x − ${c}|dx`)} integralinin değeri kaçtır?`,`İki üçgen: ${c}²/2 + ${U-c}²/2 = <b>${d}</b>.`),{kontrol:v})},
 m38j:()=>{const a=P([1,2,3]),b=P([1,2,3,4]);// odd fn ∫_{-a}^{a} (x^3 + b x) = 0 ; or even fn 2∫0^a
  const tip=P(['tek','çift']);const v=tip==='tek'?0:2*(a**3/3*b);const ff=tip==='tek'?`(x³ + ${b}x)`:`${b}x²`;if(tip==='çift'&&!Number.isInteger(v*3))return null;const d=fr(Math.round(v*3),3);return Object.assign(S(d,[tip==='tek'?fr(2*a**4/4+b*a*a,1):'0',fr(Math.round(v*3),6),fr(Math.round(v*3)*2,3),fr(a,1)].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i),'m38',2,`${I(-a,a,ff+'dx')} integralinin değeri kaçtır?`,tip==='tek'?'İntegrand tek fonksiyon ve aralık simetrik ⇒ <b>0</b>.':`Çift fonksiyon: 2∫₀^${a} ${b}x²dx = <b>${d}</b>.`),{kontrol:v})},
 m38k:()=>{const n=P([2,4]),U=P([2,4]);const dx=U/n;let s=0;for(let i=1;i<=n;i++)s+=(i*dx)**2;s*=dx;return SN(s,[s-dx*U*U,U**3/3,s+1,s/2].map(x=>+x.toFixed(3)).filter((x,i,a)=>x!==s&&a.indexOf(x)===i),'m38',3,`[0, ${U}] aralığı ${n} eşit parçaya ayrılarak f(x) = x² için sağ uç noktalı Riemann toplamı hesaplanırsa sonuç kaç olur?`,`Δx = ${fmt(dx)}; sağ uçlardaki değerlerin toplamı × Δx = <b>${fmt(s)}</b>.`)},
 m38l:()=>{const a=R(1,3),U=R(1,3);// ∫0^U 2a x (a x^2 + 1)... use ∫0^U 2x(x^2+1) dx = [(x^2+1)^2/2]
  const v=((U*U+1)**2-1)/2;return SN(v,[(U*U+1)**2/2,v*2,(U*U+1)**2-1,v-1].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m38',3,`${I(0,U,'2x(x² + 1) dx')} integralinin değeri kaçtır?`,`u = x² + 1: ∫₁^${U*U+1} u du = (${(U*U+1)**2} − 1)/2 = <b>${fmt(v)}</b>.`)}
});
})();
