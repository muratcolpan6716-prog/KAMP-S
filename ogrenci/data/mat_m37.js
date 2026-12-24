// Matematik m37 — Belirsiz İntegral ve İntegral Alma Yöntemleri. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;
const pw=['','','²','³','⁴','⁵','⁶'];
TBILGI.push(
['m37','Türevi f(x) olan F(x) fonksiyonuna f’nin [[ilkel (ters türev) fonksiyonu]] denir.',['türevi','limiti','tersi'],['ilkel fonksiyon']],
['m37','f(x)’in tüm ilkellerinin kümesine [[belirsiz integral]] denir ve ∫f(x)dx ile gösterilir.',['belirli integral','türev','limit'],['belirsiz integral']],
['m37','∫f(x)dx = F(x) + c ifadesindeki c’ye [[integral sabiti]] denir.',['türev sabiti','limit','katsayı'],['sabit']],
['m37','∫xⁿdx = [[xⁿ⁺¹/(n + 1) + c]] (n ≠ −1)dir.',['n·xⁿ⁻¹ + c','xⁿ⁺¹ + c','xⁿ/n + c'],['üs bir artar, bölünür']],
['m37','∫dx = [[x + c]]dir.',['1 + c','0','c'],['x artı c']],
['m37','∫k·f(x)dx = [[k·∫f(x)dx]]tir.',['k + ∫f(x)dx','∫f(x)dx','f(x)/k'],['sabit dışarı çıkar']],
['m37','∫[f(x) ± g(x)]dx = [[∫f(x)dx ± ∫g(x)dx]]tir.',['∫f(x)dx · ∫g(x)dx','∫f(x)g(x)dx','f(x) ± g(x)'],['integraller toplamı']],
['m37','∫(1/x)dx = [[ln|x| + c]]dir.',['1/x² + c','x + c','−1/x² + c'],['ln mutlak x']],
['m37','∫eˣdx = [[eˣ + c]]dir.',['x·eˣ + c','eˣ⁺¹ + c','ln x + c'],['eˣ']],
['m37','∫aˣdx = [[aˣ/ln a + c]]dir.',['aˣ·ln a + c','aˣ + c','x·aˣ + c'],['aˣ/ln a']],
['m37','∫sin x dx = [[−cos x + c]]dir.',['cos x + c','sin x + c','−sin x + c'],['eksi kosinüs']],
['m37','∫cos x dx = [[sin x + c]]dir.',['−sin x + c','cos x + c','−cos x + c'],['sinüs']],
['m37','∫(1 + tan²x)dx = [[tan x + c]]dir.',['cot x + c','sin x + c','sec x + c'],['tanjant']],
['m37','d/dx[∫f(x)dx] = [[f(x)]]tir.',['F(x)','f′(x)','f(x) + c'],['f(x)']],
['m37','∫f′(x)dx = [[f(x) + c]]dir.',['f′(x) + c','f′′(x)','f(x)'],['f artı c']],
['m37','İç fonksiyonun türevi integrand içinde bulunuyorsa [[değişken değiştirme]] yöntemi uygulanır.',['kısmi integral','basit kesir','limit'],['yerine koyma']],
['m37','∫f(ax + b)dx = [[(1/a)·F(ax + b) + c]]dir.',['a·F(ax + b) + c','F(ax + b) + c','F(x)/a'],['1/a çarpanı']],
['m37','∫g′(x)/g(x) dx = [[ln|g(x)| + c]]dir.',['g(x) + c','1/g(x) + c','g′(x) + c'],['ln|g|']],
['m37','∫(g(x))ⁿ·g′(x)dx = [[(g(x))ⁿ⁺¹/(n + 1) + c]]dir.',['n(g(x))ⁿ⁻¹ + c','(g′(x))ⁿ⁺¹','(g(x))ⁿ'],['zincirin tersi']],
['m37','Kısmi integrasyon formülü ∫u dv = u·v − [[∫v du]]dur.',['∫u dv','u′v′','∫uv dx'],['∫v du']],
['m37','Kısmi integrasyonda u seçilirken genellikle [[türevi alındıkça basitleşen]] fonksiyon seçilir.',['integrali zor olan','her zaman üstel olan','sabit olan'],['türevi sadeleşen']],
['m37','∫x·eˣdx integrali [[kısmi integrasyon]] ile hesaplanır.',['değişken değiştirme','basit kesir','trigonometrik özdeşlik'],['parçalı integral']],
['m37','f′(x) ve bir noktadaki f değeri verilirse integral sabiti c [[bu noktadan]] bulunur.',['limitten','türevden','asimptottan'],['verilen koşuldan']],
['m37','Hız fonksiyonunun integrali [[konum]] fonksiyonunu verir.',['ivme','zaman','kuvvet'],['yol–konum']],
['m37','İvme fonksiyonunun integrali [[hız]] fonksiyonunu verir.',['konum','zaman','kütle'],['hız']],
['m37','Bir eğrinin her noktasındaki teğet eğimi f′(x) olarak verilirse eğri denklemi [[f′’nün integrali]] ile bulunur.',['f′’nün türevi','f′’nün limiti','f′’nün tersi'],['ters türev']],
['m37','∫sin²x dx hesaplanırken sin²x = [[(1 − cos 2x)/2]] özdeşliği kullanılır.',['(1 + cos 2x)/2','2sin x cos x','1 − cos x'],['yarım açı']],
['m37','Aynı fonksiyonun iki ilkeli arasındaki fark [[sabittir]].',['sıfırdır','x’tir','tanımsızdır'],['sabit sayı']],
['m37','∫(1/√x)dx = [[2√x + c]]dir.',['√x/2 + c','1/(2√x) + c','ln √x + c'],['2√x']],
['m37','∫(1/x²)dx = [[−1/x + c]]dir.',['1/x + c','ln x² + c','−2/x³ + c'],['eksi bir bölü x']]
);
TSORU.push(
['m37',5,'∫(6x² − 4x + 3)dx ifadesinin eşiti hangisidir?',['2x³ − 2x² + 3x + c','12x − 4 + c','6x³ − 4x² + 3x + c','2x³ − 4x² + 3 + c','3x³ − 2x² + 3x + c'],0,'6x³/3 − 4x²/2 + 3x = 2x³ − 2x² + 3x + c.'],
['m37',5,'∫(eˣ + cos x)dx ifadesinin eşiti hangisidir?',['eˣ − sin x + c','eˣ + sin x + c','x·eˣ + sin x + c','eˣ − cos x + c','eˣ·sin x + c'],1,'∫eˣ = eˣ, ∫cos x = sin x.'],
['m37',5,'f′(x) = 4x³ + 2 ve f(0) = 5 olduğuna göre f(1) kaçtır?',['6','7','8','9','11'],2,'f(x) = x⁴ + 2x + 5 ⇒ f(1) = 8.',8],
['m37',6,'∫(2x + 3)⁴ dx ifadesinin eşiti hangisidir?',['(2x + 3)⁵/5 + c','(2x + 3)⁵/10 + c','2(2x + 3)⁵ + c','(2x + 3)⁵/2 + c','4(2x + 3)³ + c'],1,'İç türev 2 ⇒ (1/2)·(2x + 3)⁵/5 = (2x + 3)⁵/10 + c.'],
['m37',6,'∫(3/x)dx ifadesinin eşiti hangisidir?',['3ln|x| + c','ln|3x| − 3 + c','−3/x² + c','3x + c','ln|x|/3 + c'],0,'3·ln|x| + c.'],
['m37',6,'∫(x² + 1)/x² dx ifadesinin eşiti hangisidir?',['x − 1/x + c','x + 1/x + c','x³/3 + x + c','x − ln x + c','1 − 1/x + c'],0,'∫(1 + x⁻²)dx = x − 1/x + c.'],
['m37',7,'∫2x·(x² + 1)³ dx ifadesinin eşiti hangisidir?',['(x² + 1)⁴/4 + c','(x² + 1)⁴/2 + c','2(x² + 1)⁴ + c','x²(x² + 1)⁴ + c','(x² + 1)³ + c'],0,'u = x² + 1, du = 2x dx ⇒ u⁴/4 + c.'],
['m37',7,'Bir eğrinin her (x, y) noktasındaki teğetinin eğimi 6x − 2’dir. Eğri (1, 4) noktasından geçtiğine göre x = 2’deki ordinatı kaçtır?',['10','11','12','13','14'],1,'y = 3x² − 2x + c; 4 = 3 − 2 + c ⇒ c = 3 ⇒ y(2) = 12 − 4 + 3 = 11.',11],
['m37',8,'∫x·cos x dx ifadesinin eşiti hangisidir?',['x sin x + cos x + c','x sin x − cos x + c','−x sin x + cos x + c','x cos x + sin x + c','x²sin x/2 + c'],0,'u = x, dv = cos x dx ⇒ x sin x − ∫sin x dx = x sin x + cos x + c.'],
['m37',8,'∫(2x + 1)/(x² + x + 5) dx ifadesinin eşiti hangisidir?',['ln(x² + x + 5) + c','2ln(x² + x + 5) + c','1/(x² + x + 5) + c','(x² + x)ln x + c','−1/(x² + x + 5) + c'],0,'Pay paydanın türevi ⇒ ln|x² + x + 5| + c (ifade her zaman pozitif).'],
['m37',8,'∫sin x·cos x dx ifadesinin eşiti aşağıdakilerden hangisidir?',['sin²x/2 + c','cos²x/2 + c','−sin²x/2 + c','sin 2x + c','cos 2x/2 + c'],0,'u = sin x, du = cos x dx ⇒ u²/2 + c = sin²x/2 + c.'],
['m37',8,'Bir aracın t saniyedeki hızı v(t) = 3t² + 2t m/sn’dir. t = 0’da araç başlangıç noktasındaysa t = 3’te başlangıç noktasından kaç metre uzaktadır?',['27','30','36','45','54'],2,'s(t) = t³ + t² ⇒ s(3) = 27 + 9 = 36.',36],
['m37',9,'∫x·eˣ dx ifadesinin eşiti hangisidir?',['eˣ(x − 1) + c','eˣ(x + 1) + c','x²eˣ/2 + c','xeˣ + c','eˣ(1 − x) + c'],0,'u = x, dv = eˣdx ⇒ xeˣ − eˣ + c.'],
['m37',9,'f′′(x) = 6x, f′(1) = 5 ve f(0) = 1 olduğuna göre f(2) kaçtır?',['11','13','15','17','19'],1,'f′ = 3x² + 2 (f′(1) = 5); f = x³ + 2x + 1 ⇒ f(2) = 8 + 4 + 1 = 13.',13],
['m37',9,'∫cos²x dx ifadesinin eşiti hangisidir?',['x/2 + sin 2x/4 + c','x/2 − sin 2x/4 + c','sin²x/2 + c','cos³x/3 + c','x + sin 2x + c'],0,'cos²x = (1 + cos 2x)/2 ⇒ x/2 + sin 2x/4 + c.'],
['m37',9,'∫e^(3x+1) dx ifadesinin eşiti hangisidir?',['e^(3x+1)/3 + c','3e^(3x+1) + c','e^(3x+1) + c','e^(3x)/3 + c','(3x + 1)e^(3x) + c'],0,'İç türev 3 ⇒ e^(3x+1)/3 + c.'],
['m37',10,'F(x), f(x) = 3x² − 2x fonksiyonunun bir ilkelidir. F(1) = 2 olduğuna göre F(−1) kaçtır?',['−2','−1','0','1','2'],2,'F = x³ − x² + c; F(1) = c = 2 ⇒ F(−1) = −1 − 1 + 2 = 0.',0],
['m37',10,'∫ln x dx ifadesinin eşiti hangisidir?',['x ln x − x + c','x ln x + x + c','1/x + c','ln²x/2 + c','x ln x + c'],0,'u = ln x, dv = dx ⇒ x ln x − ∫dx = x ln x − x + c.'],
['m37',10,'d/dx[∫(x³ − 2x)dx] ifadesinin x = 2 için değeri kaçtır?',['2','4','6','8','10'],1,'İntegralin türevi integranda eşittir ⇒ 8 − 4 = 4.',4]
);
OZET.push(['m37','Belirsiz İntegral',[
 'İlkel: F′ = f. ∫f(x)dx = F(x) + c. İntegral ile türev birbirinin tersidir: (∫f)′ = f, ∫f′ = f + c.',
 'Temel: ∫xⁿ = xⁿ⁺¹/(n + 1) (n ≠ −1); ∫1/x = ln|x|; ∫eˣ = eˣ; ∫aˣ = aˣ/ln a; ∫sin = −cos; ∫cos = sin; ∫(1 + tan²) = tan.',
 'Doğrusallık: sabit dışarı çıkar, toplam ayrılır.',
 'Değişken değiştirme: iç fonksiyonun türevi varsa u = iç fonksiyon. ∫f(ax + b) = F(ax + b)/a; ∫g′/g = ln|g|.',
 'Kısmi integrasyon: ∫u dv = uv − ∫v du (polinom × üstel/trigonometrik, ln x).',
 'Başlangıç koşulu ile c bulunur. Hız → konum, ivme → hız, eğim → eğri denklemi.'],
 'İç fonksiyon doğrusal (ax + b) ise sonucu a’ya bölmeyi unutma.',
 [[SK.tablo(['f(x)','∫f(x)dx'],[['xⁿ','xⁿ⁺¹/(n + 1) + c'],['1/x','ln|x| + c'],['eˣ','eˣ + c'],['sin x','−cos x + c'],['cos x','sin x + c']]),'Temel integral tablosu']]]);
const P2=(cs)=>{const n=cs.length-1;let o='';cs.forEach((c,i)=>{const d=n-i;if(!c)return;const ab=Math.abs(c);const co=(ab===1&&d>0)?'':fmt(ab);const v=d===0?'':d===1?'x':'x'+pw[d];o+=(o?(c<0?' − ':' + '):(c<0?'−':''))+co+v;});return o||'0'};
GEN.ekle({
 m37a:()=>{const n=3,cs=[3*R(1,3),2*R(-3,3),R(-6,6)];// integrate ax^2 + bx + c -> a/3 x^3 + b/2 x^2 + c x
  const I=[cs[0]/3,cs[1]/2,cs[2],0];const d=P2(I.slice(0,3).concat([0])).replace(/ \+ 0$/,'')+' + c';const tr=x=>x+' + c';return S(d,[tr(P2([2*cs[0]/3*0+cs[0],cs[1],cs[2],0])),tr(P2([0,2*cs[0],cs[1]])),tr(P2([cs[0]/3,cs[1],cs[2],0])),tr(P2([cs[0],cs[1]/2,cs[2],0]))].filter((x,i,a)=>x!==d&&a.indexOf(x)===i),'m37',1,`∫(${P2(cs)})dx ifadesinin eşiti hangisidir?`,`Her terimin üssü bir artar ve yeni üsse bölünür ⇒ <b>${d}</b>.`)},
 m37b:()=>{const a=R(1,4),b=R(-5,5),k=R(-4,6),x1=R(1,3);// f' = 4a x^3 + b ; f(0)=k ; f(x1)
  const v=a*x1**4+b*x1+k;return SN(v,[4*a*x1**3+b,a*x1**4+b*x1,v+k,v-b].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m37',1,`f′(x) = ${4*a}x³ ${b<0?'− '+(-b):b?'+ '+b:''} ve f(0) = ${k} olduğuna göre f(${x1}) kaçtır?`,`f(x) = ${a===1?'':a}x⁴ ${b<0?'− '+(-b)+'x':b?'+ '+b+'x':''} + ${k} ⇒ f(${x1}) = <b>${v}</b>.`.replace('+ -','− '))},
 m37c:()=>{const a=R(2,5),b=R(-6,6),n=R(2,5);const d=`(${a}x ${b<0?'− '+(-b):'+ '+b})${pw[n+1]}/${a*(n+1)} + c`;return S(d,[`(${a}x ${b<0?'− '+(-b):'+ '+b})${pw[n+1]}/${n+1} + c`,`${a}(${a}x ${b<0?'− '+(-b):'+ '+b})${pw[n+1]} + c`,`(${a}x ${b<0?'− '+(-b):'+ '+b})${pw[n+1]}/${a} + c`,`${n}(${a}x ${b<0?'− '+(-b):'+ '+b})${pw[n-1]||''} + c`],'m37',2,`∫(${a}x ${b<0?'− '+(-b):'+ '+b})${pw[n]} dx ifadesinin eşiti hangisidir?`,`İç türev ${a} ⇒ (1/${a})·(…)${pw[n+1]}/${n+1} ⇒ <b>${d}</b>.`)},
 m37d:()=>{const a=R(1,4),c=R(1,9),n=R(2,4);// ∫ 2a x (a x^2 + c)^n dx = (a x^2 + c)^(n+1)/(n+1)
  const g=`${a===1?'':a}x² + ${c}`;const d=`(${g})${pw[n+1]}/${n+1} + c`;return S(d,[`(${g})${pw[n+1]}/${2*a*(n+1)} + c`,`${2*a}(${g})${pw[n+1]} + c`,`(${g})${pw[n]} + c`,`x²(${g})${pw[n+1]} + c`],'m37',2,`∫${2*a}x·(${g})${pw[n]} dx ifadesinin eşiti hangisidir?`,`u = ${g}, du = ${2*a}x dx ⇒ u${pw[n+1]}/${n+1} + c ⇒ <b>${d}</b>.`)},
 m37e:()=>{const a=R(1,4),b=R(-4,4),x0=R(0,2),y0=R(-3,8),x1=R(1,3);if(x1===x0)return null;// slope 2a x + b
  const c=y0-(a*x0*x0+b*x0);const v=a*x1*x1+b*x1+c;return SN(v,[v-c,v+1,2*a*x1+b,a*x1*x1+b*x1+y0].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m37',2,`Bir eğrinin her (x, y) noktasındaki teğetinin eğimi ${2*a}x ${b<0?'− '+(-b):b?'+ '+b:''}’dir. Eğri (${x0}, ${y0}) noktasından geçtiğine göre x = ${x1}’deki ordinatı kaçtır?`.replace(/ ’dir/,'’dir').replace(/(\d)’deki/,'$1 noktasındaki'),`y = ${a===1?'':a}x² ${b<0?'− '+(-b)+'x':b?'+ '+b+'x':''} + c; (${x0}, ${y0}) ⇒ c = ${c} ⇒ y(${x1}) = <b>${v}</b>.`)},
 m37f:()=>{const a=R(1,3),b=R(0,4),T=R(2,5);// v = 3a t^2 + 2b t -> s = a t^3 + b t^2
  const v=a*T**3+b*T*T;return SN(v,[3*a*T*T+2*b*T,a*T**3,v/2,v+T].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m37',2,`Bir aracın t saniyedeki hızı v(t) = ${3*a}t² ${b?'+ '+2*b+'t':''} m/sn’dir. t = 0’da araç başlangıç noktasındaysa t = ${T}’te başlangıç noktasından kaç metre uzaktadır?`.replace(/(\d)’te/,'$1 anında'),`s(t) = ${a===1?'':a}t³ ${b?'+ '+(b===1?'':b)+'t²':''} ⇒ s(${T}) = <b>${v}</b>.`)},
 m37g:()=>{const a=R(1,3),b=R(1,6),c=R(-3,5),x1=R(1,3);// f'' = 6a x, f'(1) = 3a + b, f(0) = c -> f = a x^3 + b x + c
  const v=a*x1**3+b*x1+c;return SN(v,[v-c,3*a*x1*x1+b,v+b,a*x1**3+c].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m37',3,`f′′(x) = ${6*a}x, f′(1) = ${3*a+b} ve f(0) = ${c} olduğuna göre f(${x1}) kaçtır?`,`f′ = ${3*a}x² + ${b}; f = ${a===1?'':a}x³ + ${b}x + ${c} ⇒ f(${x1}) = <b>${v}</b>.`)},
 m37h:()=>{const a=R(2,6),b=R(-5,5);const d=`e^(${a}x ${b<0?'− '+(-b):b?'+ '+b:''})/${a} + c`.replace(' )',')');return S(d,[`${a}e^(${a}x ${b<0?'− '+(-b):b?'+ '+b:''}) + c`.replace(' )',')'),`e^(${a}x ${b<0?'− '+(-b):b?'+ '+b:''}) + c`.replace(' )',')'),`e^(${a}x)/${a} + c`,`(${a}x ${b<0?'− '+(-b):'+ '+b})e^(${a}x) + c`].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i),'m37',2,`∫e^(${a}x ${b<0?'− '+(-b):b?'+ '+b:''}) dx ifadesinin eşiti hangisidir?`.replace(' )',')'),`İç türev ${a} ⇒ <b>${d}</b>.`)},
 m37i:()=>{const a=R(1,3),b=R(-4,4),k=R(-3,5),x1=P([-2,-1,2,3]);// F = a x^3 + b x^2 + c ; F(1) = k
  const c=k-a-b;const v=a*x1**3+b*x1*x1+c;return SN(v,[v+c,-v,k,v-k].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m37',3,`F(x), f(x) = ${3*a}x² ${2*b<0?'− '+(-2*b)+'x':b?'+ '+2*b+'x':''} fonksiyonunun bir ilkelidir. F(1) = ${k} olduğuna göre F(${x1}) kaçtır?`,`F = ${a===1?'':a}x³ ${b<0?'− '+(-b)+'x²':b?'+ '+(b===1?'':b)+'x²':''} + c; F(1) = ${a+b} + c = ${k} ⇒ c = ${c} ⇒ F(${x1}) = <b>${v}</b>.`)},
 m37j:()=>{const L=[['x·cos x','x sin x + cos x + c',['x sin x − cos x + c','−x sin x + cos x + c','x cos x + sin x + c','x²sin x/2 + c']],['x·sin x','−x cos x + sin x + c',['x cos x + sin x + c','−x cos x − sin x + c','x²cos x/2 + c','x sin x − cos x + c']],['x·eˣ','eˣ(x − 1) + c',['eˣ(x + 1) + c','x²eˣ/2 + c','xeˣ + c','eˣ(1 − x) + c']],['ln x','x ln x − x + c',['x ln x + x + c','1/x + c','ln²x/2 + c','x ln x + c']],['x·e^(−x)','−e^(−x)(x + 1) + c',['e^(−x)(x + 1) + c','−xe^(−x) + c','e^(−x)(x − 1) + c','x²e^(−x)/2 + c']]];const [f,d,w]=P(L);return S(d,w,'m37',3,`∫${f} dx ifadesinin eşiti hangisidir?`,`Kısmi integrasyon (∫u dv = uv − ∫v du) ile <b>${d}</b>.`)},
 m37k:()=>{const k=R(2,7);const d=`${k}ln|x| + c`;return S(d,[`−${k}/x² + c`,`${k}x + c`,`ln|x|/${k} + c`,`ln|${k}x| − ${k} + c`],'m37',1,`∫(${k}/x)dx ifadesinin eşiti hangisidir?`,`Sabit dışarı: ${k}∫(1/x)dx = <b>${d}</b>.`)}
});
})();
