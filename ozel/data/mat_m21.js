// Matematik m21 — Polinomlar. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;const t=c=>c===0?'':(c<0?' − ':' + ')+Math.abs(c);
const pol=cs=>{// cs: highest first
 const n=cs.length-1;let o='';cs.forEach((c,i)=>{const d=n-i;if(!c)return;const ab=Math.abs(c);const co=(ab===1&&d>0)?'':ab;const v=d===0?'':d===1?'x':'x'+['','','²','³','⁴','⁵'][d];o+=(o?(c<0?' − ':' + '):(c<0?'−':''))+co+v;});return o||'0'};
const ev=(cs,x)=>cs.reduce((s,c)=>s*x+c,0);
TBILGI.push(
['m21','a₀, a₁, …, aₙ gerçek sayı ve n doğal sayı olmak üzere aₙxⁿ + … + a₁x + a₀ ifadesine [[polinom]] denir.',['denklem','fonksiyon değil','dizi'],['polinom']],
['m21','Polinomda değişkenlerin kuvvetleri [[doğal sayı]] olmalıdır.',['tam sayı','rasyonel sayı','gerçek sayı'],['negatif olmayan tam sayı']],
['m21','Polinomda en büyük kuvvetli terimin üssüne polinomun [[derecesi]] denir.',['baş katsayısı','sabit terimi','kökü'],['der']],
['m21','En büyük dereceli terimin katsayısına [[baş katsayı]] denir.',['sabit terim','derece','katsayılar toplamı'],['baş katsayısı']],
['m21','P(x) polinomunun sabit terimi [[P(0)]]dır.',['P(1)','P(−1)','baş katsayı'],['x = 0’daki değer']],
['m21','P(x) polinomunun katsayılar toplamı [[P(1)]]dir.',['P(0)','P(−1)','P(2)'],['x = 1’deki değer']],
['m21','P(x) polinomunun çift dereceli terimlerinin katsayıları toplamı [[(P(1) + P(−1))/2]]dir.',['(P(1) − P(−1))/2','P(1)·P(−1)','P(0)/2'],['çift katsayılar toplamı']],
['m21','Tek dereceli terimlerin katsayıları toplamı [[(P(1) − P(−1))/2]]dir.',['(P(1) + P(−1))/2','P(−1)','P(1) − P(0)'],['tek katsayılar toplamı']],
['m21','P(x) = c (c ≠ 0) biçimindeki polinoma [[sabit polinom]] denir; derecesi 0’dır.',['sıfır polinomu','birinci dereceden polinom','baş polinom'],['sabit']],
['m21','Tüm katsayıları sıfır olan polinoma [[sıfır polinomu]] denir; derecesi tanımsızdır.',['sabit polinom','birim polinom','tek polinom'],['sıfır polinom']],
['m21','İki polinomun eşit olması için aynı dereceli terimlerin [[katsayıları eşit]] olmalıdır.',['dereceleri farklı','sabit terimleri farklı','kökleri farklı'],['katsayıları aynı']],
['m21','der[P(x)·Q(x)] = der[P(x)] [[+]] der[Q(x)]tir.',['−','·','÷'],['toplamı']],
['m21','der[P(x)ⁿ] = n · [[der[P(x)]]]dir.',['der[P(x)] + n','n²','der[P(x)]ⁿ'],['P’nin derecesi']],
['m21','der[P(x) + Q(x)] ifadesi en çok, büyük olan [[dereceye]] eşittir.',['dereceler toplamına','dereceler farkına','sıfıra'],['derece kadardır']],
['m21','Bölme işleminde P(x) = Q(x)·B(x) + K(x) eşitliğinde der[K(x)] < [[der[Q(x)]]] olmalıdır.',['der[P(x)]','der[B(x)]','0'],['bölenin derecesi']],
['m21','P(x)’in (x − a) ile bölümünden kalan [[P(a)]]dır.',['P(−a)','P(0)','a'],['x = a’daki değer']],
['m21','P(x)’in (ax + b) ile bölümünden kalan [[P(−b/a)]]dır.',['P(b/a)','P(−a/b)','P(a)'],['−b/a’daki değer']],
['m21','P(a) = 0 ise (x − a), P(x)’in bir [[çarpanıdır]].',['katıdır','kalanıdır','derecesidir'],['böleni']],
['m21','P(x)’in (x − a)(x − b) ile bölümünden kalan en çok [[birinci dereceden]] bir polinomdur.',['ikinci dereceden','üçüncü dereceden','sabit olmayan ikinci dereceden'],['mx + n biçiminde']],
['m21','P(x)’in xⁿ − a ile bölümünden kalan bulunurken polinomda xⁿ yerine [[a]] yazılır.',['−a','0','1'],['a değeri']],
['m21','Horner yöntemi polinomun (x − a) ile bölümünü [[katsayılar üzerinden]] hızlıca yapmayı sağlar.',['kökler üzerinden','grafikle','dereceler üzerinden'],['katsayılarla']],
['m21','P(x)’in kökleri, P(x) = 0 denklemini sağlayan [[x değerleridir]].',['katsayılardır','derecelerdir','sabit terimlerdir'],['çözümleridir']],
['m21','Tam katsayılı bir polinomun tam sayı kökleri [[sabit terimin bölenleri]] arasındadır.',['baş katsayının katları','derecenin bölenleri','katsayılar toplamının katları'],['sabit terimi bölen sayılar']],
['m21','Üçüncü dereceden ax³ + bx² + cx + d = 0 denkleminin kökleri toplamı [[−b/a]]dır.',['b/a','−d/a','c/a'],['−b/a']],
['m21','Üçüncü dereceden denklemde kökler çarpımı [[−d/a]]dır.',['d/a','−b/a','c/a'],['−d/a']],
['m21','Üçüncü dereceden denklemde köklerin ikişerli çarpımları toplamı [[c/a]]dır.',['−c/a','b/a','−d/a'],['c/a']],
['m21','P(x + 1) gibi ifadelerde katsayılar toplamı [[P(2)]] ile bulunur.',['P(1)','P(0)','P(−1)'],['x = 1 konunca P(2)']],
['m21','P(x)’in x ile bölümünden kalan [[P(0)]]dır.',['P(1)','0','baş katsayı'],['sabit terim']],
['m21','Tek fonksiyon olan bir polinomda yalnız [[tek dereceli]] terimler bulunur.',['çift dereceli','sabit','ikinci dereceli'],['tek kuvvetli']],
['m21','P(x)’in (x − a)² ile tam bölünmesi, a’nın P(x)’in [[çift katlı]] kökü olması demektir.',['tek katlı','sanal','sıfır katlı'],['en az iki katlı']]
);
TSORU.push(
['m21',5,'P(x) = 2x³ − x² + 4x − 7 polinomunun katsayılar toplamı ile sabit teriminin toplamı kaçtır?',['−9','−5','−2','5','9'],0,'P(1) = −2, sabit terim −7 ⇒ toplam −9.',-9],
['m21',5,'P(x) = x³ − 3x² + 2x + 5 polinomunun (x − 2) ile bölümünden kalan kaçtır?',['1','3','5','7','9'],2,'P(2) = 8 − 12 + 4 + 5 = 5.',5],
['m21',5,'P(x) = (x² + 1)³ · (2x − 1)² polinomunun derecesi kaçtır?',['5','6','7','8','12'],3,'2·3 + 1·2 = 8.',8],
['m21',6,'P(x) = x⁴ − 2x³ + mx − 6 polinomu (x + 1) ile tam bölünebildiğine göre m kaçtır?',['−4','−3','−2','2','3'],1,'P(−1) = 1 + 2 − m − 6 = 0 ⇒ m = −3.',-3],
['m21',6,'(a − 2)x³ + (b + 1)x² + 5x + c = 4x² + 5x + 7 eşitliği her x için doğru olduğuna göre a + b + c kaçtır?',['10','11','12','13','14'],2,'a − 2 = 0 ⇒ a = 2; b + 1 = 4 ⇒ b = 3; c = 7 ⇒ 12.',12],
['m21',6,'P(x) = 3x⁴ − 2x³ + 5x² − x + 1 polinomunun çift dereceli terimlerinin katsayıları toplamı kaçtır?',['4','6','7','9','12'],3,'3 + 5 + 1 = 9.',9],
['m21',7,'P(x + 1) = x³ + 2x − 4 olduğuna göre P(x) polinomunun katsayılar toplamı kaçtır?',['−4','−2','−1','1','3'],0,'P(1) için x + 1 = 1 ⇒ x = 0 ⇒ P(1) = −4.',-4],
['m21',7,'P(x) = x⁵ − 3x³ + x + 6 polinomunun x² − 2 ile bölümünden kalan aşağıdakilerden hangisidir?',['−x + 6','6','x + 6','2x + 6','−2x + 6'],0,'x² yerine 2 yazılır: x⁵ = x·(x²)² = 4x, x³ = 2x ⇒ 4x − 6x + x + 6 = −x + 6.'],
['m21',8,'P(x) polinomunun (x − 1) ile bölümünden kalan 5, (x + 2) ile bölümünden kalan −1’dir. Buna göre P(x)’in (x − 1)(x + 2) ile bölümünden kalan aşağıdakilerden hangisidir?',['2x + 3','x + 4','2x − 3','3x + 2','x + 3'],0,'K(x) = mx + n: m + n = 5, −2m + n = −1 ⇒ m = 2, n = 3.'],
['m21',8,'x³ − 6x² + 11x − 6 = 0 denkleminin köklerinin kareleri toplamı kaçtır?',['12','14','16','18','36'],1,'Kökler 1, 2, 3 ⇒ 1 + 4 + 9 = 14. (Ya da (Σx)² − 2Σxy = 36 − 22 = 14.)',14],
['m21',8,'P(x) = x³ + ax² + bx − 6 polinomu (x − 1) ve (x − 2) ile tam bölünebildiğine göre a·b kaçtır?',['−66','−55','−30','36','66'],0,'P(1) = 0 ⇒ a + b = 5; P(2) = 0 ⇒ 4a + 2b = −2 ⇒ 2a + b = −1. Buradan a = −6, b = 11 ⇒ a·b = −66.',-66],
['m21',8,'Üçüncü dereceden, baş katsayısı 1 olan P(x) polinomunun kökleri −1, 2 ve 3’tür. Buna göre P(0) kaçtır?',['−6','−5','5','6','12'],3,'P(x) = (x + 1)(x − 2)(x − 3) ⇒ P(0) = 1·(−2)·(−3) = 6.',6],
['m21',9,'P(x) polinomunun (x² − 9) ile bölümünden kalan 2x + 1 olduğuna göre P(x)’in (x − 3) ile bölümünden kalan kaçtır?',['1','3','5','7','9'],3,'P(3) = 2·3 + 1 = 7.',7],
['m21',9,'P(2x − 1) = 4x² + 6x − 3 olduğuna göre P(x)’in (x − 3) ile bölümünden kalan kaçtır?',['21','25','29','33','37'],1,'2x − 1 = 3 ⇒ x = 2 ⇒ 16 + 12 − 3 = 25.',25],
['m21',9,'P(x) = x³ − 4x² + kx + 12 polinomunun bir kökü 2 olduğuna göre diğer köklerin çarpımı kaçtır?',['−6','−4','−2','4','6'],0,'P(2) = 8 − 16 + 2k + 12 = 0 ⇒ k = −2. Kökler çarpımı −12 ⇒ diğer ikisinin çarpımı −12/2 = −6.',-6],
['m21',9,'P(x) ikinci dereceden bir polinomdur. P(0) = 3, P(1) = 6 ve P(−1) = 4 olduğuna göre P(2) kaçtır?',['9','11','13','15','17'],2,'P(x) = ax² + bx + 3: a + b = 3, a − b = 1 ⇒ a = 2, b = 1. P(2) = 8 + 2 + 3 = 13.',13],
['m21',10,'P(x) = x¹⁰⁰ − 3x⁵⁰ + 2 polinomunun (x² − 1) ile bölümünden kalan kaçtır?',['−2','0','2','4','6'],1,'x² = 1 ⇒ x¹⁰⁰ = 1, x⁵⁰ = 1 ⇒ 1 − 3 + 2 = 0.',0],
['m21',10,'Bir P(x) polinomu için P(x) − P(x − 1) = 2x + 1 ve P(0) = 5 olduğuna göre P(3) kaçtır?',['14','17','20','23','26'],2,'P(1) = 5 + 3 = 8, P(2) = 8 + 5 = 13, P(3) = 13 + 7 = 20.',20],
['m21',10,'x³ − 3x + m polinomu (x − 1)² ile tam bölündüğüne göre bölüm aşağıdakilerden hangisidir?',['x + 2','x − 2','x + 1','x − 1','2x + 1'],0,'P(1) = 0 ⇒ 1 − 3 + m = 0 ⇒ m = 2. x³ − 3x + 2 = (x − 1)²(x + 2) olduğundan bölüm x + 2’dir.']
);
OZET.push(['m21','Polinomlar',[
 'Polinom: kuvvetler doğal sayı. Derece, baş katsayı, sabit terim P(0), katsayılar toplamı P(1).',
 'Çift dereceli katsayılar toplamı (P(1) + P(−1))/2, tek dereceliler (P(1) − P(−1))/2.',
 'Derece: çarpımda toplanır, kuvvette çarpılır; toplamda en büyüğü aşmaz.',
 'Eşitlik: aynı dereceli terimlerin katsayıları eşit.',
 'Bölme: P = Q·B + K, der K < der Q. (x − a) ile kalan P(a); (ax + b) ile kalan P(−b/a); xⁿ − a ile bölmede xⁿ yerine a yaz.',
 'İki çarpanlı bölen: kalan mx + n; iki koşuldan m ve n bulunur.',
 'Kökler: P(a) = 0 ⇔ (x − a) çarpan. Kübik denklemde Σ = −b/a, Σikili = c/a, çarpım = −d/a.'],
 'P(x + k) verildiğinde P(m) için x + k = m çözülür; katsayılar toplamı daima P(1).',
 [[SK.tablo(['Bilgi','Nasıl bulunur?'],[['Sabit terim','P(0)'],['Katsayılar toplamı','P(1)'],['(x − a) ile kalan','P(a)'],['(ax + b) ile kalan','P(−b/a)']]),'Polinomlarda sık kullanılan değerler']]]);
GEN.ekle({
 m21a:()=>{const cs=[R(1,4),R(-5,5),R(-5,5),R(-6,6),R(-9,9)];const a=R(-3,3);const v=ev(cs,a);return SN(v,[ev(cs,-a),cs[4],ev(cs,1),v+1].filter(x=>x!==v),'m21',1,`P(x) = ${pol(cs)} polinomunun (x ${a<0?'+ '+(-a):'− '+a}) ile bölümünden kalan kaçtır?`.replace('(x − 0)','x'),`Kalan P(${a}) = <b>${v}</b>.`)},
 m21b:()=>{const d1=R(1,4),e1=R(2,4),d2=R(1,3),e2=R(1,4);const v=d1*e1+d2*e2;return SN(v,[d1+e1+d2+e2,d1*e1*d2*e2,v-1,(d1+d2)*(e1+e2)].filter(x=>x!==v),'m21',1,`P(x) = (x${['','','²','³','⁴'][d1]} + 1)${['','','²','³','⁴'][e1]} · (x${['','','²','³'][d2]} − 2)${['','','²','³','⁴'][e2]} polinomunun derecesi kaçtır?`.replace(/x\+/g,'x +'),`${d1}·${e1} + ${d2}·${e2} = <b>${v}</b>.`)},
 m21c:()=>{const r=R(-3,3)||2,c=[1,R(-4,4),0,R(-6,6)];// x^3 + b x^2 + m x + d divisible by x - r -> m
  const b=c[1],d=c[3];const m=-(r**3+b*r*r+d)/r;if(!Number.isInteger(m)||!r)return null;return SN(m,[-m,m+1,d,m-r],'m21',2,`P(x) = ${pol([1,b,0,d])} + mx polinomu (x ${r<0?'+ '+(-r):'− '+r}) ile tam bölünebildiğine göre m kaçtır?`,`P(${r}) = 0 ⇒ ${r**3+b*r*r+d} + ${r}m = 0 ⇒ m = <b>${m}</b>.`)},
 m21d:()=>{const cs=[R(1,5),R(-6,6),R(-6,6),R(-6,6),R(-6,6)];const v=cs[0]+cs[2]+cs[4],o=cs[1]+cs[3];return SN(v,[o,v+o,cs[0]+cs[2],v-o],'m21',2,`P(x) = ${pol(cs)} polinomunun çift dereceli terimlerinin katsayıları toplamı kaçtır?`,`x⁴, x² ve sabit terim: ${cs[0]} + ${cs[2]} + ${cs[4]} = <b>${v}</b>.`)},
 m21e:()=>{const k=R(1,4),cs=[1,R(-4,4),R(-5,5),R(-8,8)];const x0=1-k;const v=ev(cs,x0);return SN(v,[ev(cs,1),ev(cs,1+k),cs[3],v+k],'m21',2,`P(x + ${k}) = ${pol(cs)} olduğuna göre P(x) polinomunun katsayılar toplamı kaçtır?`,`P(1) için x + ${k} = 1 ⇒ x = ${x0} ⇒ P(1) = <b>${v}</b>.`)},
 m21f:()=>{const a=R(-3,3),b=R(-3,3);if(a===b)return null;const m=R(-4,4),n=R(-6,6);const Pa=m*a+n,Pb=m*b+n;const mk=(mm,nn)=>`${mm===0?'':(mm===1?'':mm===-1?'−':mm)+'x'}${mm===0?nn:t(nn)}`;const dg=mk(m,n);return S(dg,[mk(n,m),mk(m,-n),mk(-m,n),mk(m+1,n-1)].filter(x=>x!==dg),'m21',3,`P(x) polinomunun (x ${a<0?'+ '+(-a):'− '+a}) ile bölümünden kalan ${Pa}, (x ${b<0?'+ '+(-b):'− '+b}) ile bölümünden kalan ${Pb}’dir. Buna göre P(x)’in bu iki çarpanın çarpımı ile bölümünden kalan hangisidir?`.replace(/\(x − 0\)/g,'x'),`K(x) = mx + n: ${a}m + n = ${Pa}, ${b}m + n = ${Pb} ⇒ m = ${m}, n = ${n} ⇒ <b>${dg}</b>.`)},
 m21g:()=>{const r=[R(-4,4),R(-4,4),R(-4,4)];const s=r[0]+r[1]+r[2],q=r[0]*r[1]+r[0]*r[2]+r[1]*r[2],p=r[0]*r[1]*r[2];const v=s*s-2*q;return SN(v,[s*s,s*s+2*q,q,v+2].filter(x=>x!==v),'m21',3,`${pol([1,-s,q,-p])} = 0 denkleminin köklerinin kareleri toplamı kaçtır?`,`Σx = ${s}, Σxy = ${q} ⇒ Σx² = ${s}² − 2·${q} = <b>${v}</b>.`)},
 m21h:()=>{const r=[R(-4,4),R(-4,4),R(-4,4)],a=P([1,1,2]);const v=-a*r[0]*r[1]*r[2];return SN(v,[-v,a*(r[0]+r[1]+r[2]),v+a,a],'m21',2,`Üçüncü dereceden, baş katsayısı ${a} olan P(x) polinomunun kökleri ${r.join(', ')}’dir. Buna göre P(0) kaçtır?`,`P(x) = ${a===1?'':a}${r.map(x=>`(x ${x<0?'+ '+(-x):'− '+x})`).join('')} ⇒ P(0) = <b>${v}</b>.`.replace(/\(x − 0\)/g,'x'))},
 m21i:()=>{const a=R(1,4),m=R(-4,4),n=R(-6,6);const v=m*a+n;return SN(v,[-m*a+n,n,m+n,v+a],'m21',2,`P(x) polinomunun (x² − ${a*a}) ile bölümünden kalan ${m===0?'':(m===1?'':m===-1?'−':m)+'x'}${m===0?n:t(n)} olduğuna göre P(x)’in (x − ${a}) ile bölümünden kalan kaçtır?`,`x = ${a} için x² − ${a*a} = 0 ⇒ P(${a}) = <b>${v}</b>.`)},
 m21j:()=>{const p=R(1,3),q=R(-3,3),A=R(1,3),B=R(-5,5),C=R(-6,6);const k=R(-3,4);// P(p x + q) = A x^2 + B x + C ; remainder by (x - k) => P(k) => x = (k - q)/p
  const x=(k-q)/p;if(!Number.isInteger(x))return null;const v=A*x*x+B*x+C;return SN(v,[A*k*k+B*k+C,v+1,C,A+B+C].filter(y=>y!==v),'m21',3,`P(${p===1?'':p}x ${q<0?'− '+(-q):q?'+ '+q:''}) = ${pol([A,B,C])} olduğuna göre P(x)’in (x ${k<0?'+ '+(-k):'− '+k}) ile bölümünden kalan kaçtır?`.replace(/ \)/,')').replace('(x − 0)','x'),`${p}x + ${q} = ${k} ⇒ x = ${x} ⇒ kalan <b>${v}</b>.`)},
 m21k:()=>{const a=R(1,3),b=R(-4,4),c=R(-6,6);const P0=c,P1=a+b+c,Pm=a-b+c;const v=4*a+2*b+c;return SN(v,[P1+Pm,2*P1,v+a,4*a+c],'m21',3,`P(x) ikinci dereceden bir polinomdur. P(0) = ${P0}, P(1) = ${P1} ve P(−1) = ${Pm} olduğuna göre P(2) kaçtır?`,`P(x) = ax² + bx + ${c}: a + b = ${a+b}, a − b = ${a-b} ⇒ a = ${a}, b = ${b} ⇒ P(2) = <b>${v}</b>.`)},
 m21l:()=>{const e1=2*R(10,60),e2=2*R(5,30),A=R(-5,5),B=R(-5,5);const v=1+A+B;return SN(v,[A+B,1+A-B,B,v+2].filter(x=>x!==v),'m21',3,`P(x) = x${sup(e1)} ${A<0?'− '+(-A):'+ '+A}x${sup(e2)} ${B<0?'− '+(-B):'+ '+B} polinomunun (x² − 1) ile bölümünden kalan kaçtır?`,`x² = 1 ⇒ çift kuvvetlerin hepsi 1 olur ⇒ 1 ${A<0?'− '+(-A):'+ '+A} ${B<0?'− '+(-B):'+ '+B} = <b>${v}</b>.`)}
});
function sup(n){return '<sup>'+n+'</sup>'}
})();
