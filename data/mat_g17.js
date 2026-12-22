// Geometri g17 — Katı Cisimler: Prizmalar ve Piramitler. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;
const kutu=(a,b,c)=>SK.kutuCisim({a:40+a*12,b:30+b*8,c:30+c*10,e:[String(a),String(b),String(c)]});
const piramit=(o)=>{const w=260,h=210;const A=[50,170],B=[170,170],C=[220,130],D=[100,130],T=[135,30];const O=[135,150];let ic=`<polygon points="${[A,B,C].map(p=>p.join(',')).join(' ')}" fill="#dbeafe" stroke="#1f2937" stroke-width="1.5"/>`+SK.cizgi(A,D,{kesik:1})+SK.cizgi(D,C,{kesik:1})+SK.cizgi(T,A)+SK.cizgi(T,B)+SK.cizgi(T,C)+SK.cizgi(T,D,{kesik:1})+SK.cizgi(T,O,{kesik:1,k:1.2})+SK.nokta(T)+SK.nokta(O)+SK.yazi(T[0],T[1]-10,'T',{b:1})+SK.yazi(O[0]+10,O[1]+4,'O',{b:1})+((o&&o.h)?SK.yazi(T[0]+12,90,o.h,{r:'#1d4ed8'}):'')+((o&&o.a)?SK.yazi((A[0]+B[0])/2,185,o.a,{r:'#1d4ed8'}):'');return SK.kutu(w,h,ic,240)};
TBILGI.push(
['g17','Tabanları eş ve paralel çokgenler, yan yüzleri paralelkenar olan cisme [[prizma]] denir.',['piramit','koni','küre'],['prizma']],
['g17','Yan ayrıtları tabana dik olan prizmaya [[dik prizma]] denir.',['eğik prizma','piramit','kesik prizma'],['dik prizma']],
['g17','Bir prizmanın hacmi [[taban alanı × yükseklik]]tir.',['taban alanı × yükseklik / 3','taban çevresi × yükseklik','taban alanı + yükseklik'],['A·h']],
['g17','Dik prizmanın yanal alanı [[taban çevresi × yükseklik]]tir.',['taban alanı × yükseklik','taban çevresi × yükseklik / 2','2 × taban alanı'],['Ç·h']],
['g17','Prizmanın tüm alanı [[2 × taban alanı + yanal alan]]dır.',['taban alanı + yanal alan','3 × taban alanı','yanal alan'],['iki taban + yanal']],
['g17','Boyutları a, b, c olan dikdörtgenler prizmasının hacmi [[a·b·c]]dir.',['2(ab + bc + ac)','a + b + c','abc/3'],['abc']],
['g17','Dikdörtgenler prizmasının tüm alanı [[2(ab + bc + ac)]]dir.',['abc','ab + bc + ac','4(a + b + c)'],['iki kat yüz toplamı']],
['g17','Dikdörtgenler prizmasının cisim köşegeni [[√(a² + b² + c²)]]dir.',['a + b + c','√(ab + bc + ca)','abc'],['uzay köşegeni']],
['g17','Kenarı a olan küpün hacmi [[a³]]tür.',['6a²','a²','3a'],['a küp']],
['g17','Kenarı a olan küpün tüm alanı [[6a²]]dir.',['a³','4a²','12a'],['altı a kare']],
['g17','Küpün cisim köşegeni [[a√3]]tür.',['a√2','2a','3a'],['kök 3 a']],
['g17','Küpün yüz köşegeni [[a√2]]dir.',['a√3','2a','a/2'],['kök 2 a']],
['g17','Küpün [[12]] ayrıtı vardır.',['8','6','24'],['on iki']],
['g17','Küpün [[8]] köşesi ve 6 yüzü vardır.',['6','12','4'],['sekiz']],
['g17','Bir çokgensel taban ve tepe noktasından oluşan, yan yüzleri üçgen olan cisme [[piramit]] denir.',['prizma','silindir','küre'],['piramit']],
['g17','Piramidin hacmi [[(taban alanı × yükseklik)/3]]tür.',['taban alanı × yükseklik','(taban alanı × yükseklik)/2','taban çevresi × yükseklik'],['Ah/3']],
['g17','Aynı taban ve yükseklikteki prizmanın hacmi, piramidin hacminin [[3 katıdır]].',['2 katıdır','yarısıdır','eşitidir'],['üç katı']],
['g17','Tabanı düzgün çokgen ve tepe noktasının izdüşümü tabanın merkezi olan piramide [[düzgün piramit]] denir.',['eğik piramit','kesik piramit','prizma'],['düzgün piramit']],
['g17','Düzgün piramitte yan yüzün yüksekliğine [[apotem]] denir.',['ayrıt','yükseklik','köşegen'],['yan yüz yüksekliği']],
['g17','Düzgün piramidin yanal alanı [[(taban çevresi × apotem)/2]]dir.',['taban çevresi × apotem','taban alanı × apotem','apotem²'],['Ç·a/2']],
['g17','Kare piramitte yükseklik h, taban kenarı a ise apotem [[√(h² + (a/2)²)]]dir.',['√(h² + a²)','h + a/2','√(h² − a²)'],['Pisagor ile']],
['g17','Tüm ayrıtları eşit üçgen piramide [[düzgün dörtyüzlü]] denir.',['küp','kare piramit','sekizyüzlü'],['tetrahedron']],
['g17','Kenarı a olan düzgün dörtyüzlünün tüm alanı [[a²√3]]tür.',['a²√3/4','4a²','a²√2'],['dört eşkenar üçgen']],
['g17','Kenarı a olan düzgün dörtyüzlünün hacmi [[a³√2/12]]dir.',['a³/3','a³√3/4','a³√2/6'],['a³√2/12']],
['g17','Ayrıtları k katına çıkan bir prizmanın hacmi [[k³ katına]] çıkar.',['k² katına','k katına','3k katına'],['k küp katı']],
['g17','Benzer iki cismin yüzey alanları oranı benzerlik oranının [[karesidir]].',['küpüdür','kendisidir','tersidir'],['k²']],
['g17','Bir cismin açınımı, yüzeylerinin [[düzleme açılmış]] hâlidir.',['döndürülmüş','küçültülmüş','kesilmiş'],['açılmış']],
['g17','1 litre [[1 dm³]]e eşittir.',['1 cm³','1 m³','10 cm³'],['bir desimetreküp']],
['g17','1 m³ = [[1000]] litredir.',['100','10','10 000'],['bin']],
['g17','Euler bağıntısına göre çokyüzlülerde köşe − ayrıt + yüz = [[2]]dir.',['0','1','4'],['iki']]
);
TSORU.push(
['g17',5,'Boyutları 3 cm, 4 cm ve 12 cm olan dikdörtgenler prizmasının cisim köşegeni kaç cm’dir?',['12','13','14','15','19'],1,'√(9 + 16 + 144) = 13.',13],
['g17',5,'Kenarı 5 cm olan küpün tüm alanı kaç cm²’dir?',['25','100','125','150','300'],3,'6·25 = 150.',150],
['g17',5,'Taban alanı 24 cm², yüksekliği 10 cm olan kare piramidin hacmi kaç cm³’tür?',['60','80','120','240','720'],1,'24·10/3 = 80.',80],
['g17',6,'Aşağıdaki dikdörtgenler prizmasının boyutları 6, 4 ve 5 cm’dir.'+kutu(6,4,5)+'Prizmanın tüm alanı kaç cm²’dir?',['74','120','148','150','240'],2,'2(24 + 20 + 30) = 148.',148],
['g17',6,'Tabanı dik kenarları 6 ve 8 cm olan dik üçgen, yüksekliği 10 cm olan dik üçgen prizmanın hacmi kaç cm³’tür?',['160','200','240','280','480'],2,'Taban alanı 24 ⇒ 240.',240],
['g17',6,'Hacmi 216 cm³ olan küpün cisim köşegeni kaç cm’dir?',['6','6√2','6√3','12','18'],2,'a = 6 ⇒ 6√3.'],
['g17',7,'Taban kenarı 8 cm ve yüksekliği 3 cm olan düzgün kare piramidin apotemi kaç cm’dir?',['4','5','6','√73','11'],1,'√(9 + 16) = 5.',5],
['g17',7,'Taban kenarı 8 cm, apotemi 5 cm olan düzgün kare piramidin tüm alanı kaç cm²’dir?',['80','112','144','160','224'],2,'Taban 64 + yanal 4·(8·5/2) = 80 ⇒ 144.',144],
['g17',8,'Tabanı kenarı 4 cm olan düzgün altıgen ve yüksekliği 5 cm olan dik prizmanın hacmi kaç cm³’tür?',['60√3','100√3','120√3','120','240'],2,'Taban alanı 6·16√3/4 = 24√3 ⇒ 120√3.'],
['g17',8,'Bir dikdörtgenler prizmasının üç farklı yüzünün alanları 12, 15 ve 20 cm²’dir. Hacmi kaç cm³’tür?',['47','60','90','120','3600'],1,'(ab·bc·ca) = (abc)² = 3600 ⇒ 60.',60],
['g17',8,'Boyutları 2 m, 1,5 m ve 0,8 m olan bir su deposu kaç litre su alır?',['240','2400','3000','4300','24 000'],1,'2·1,5·0,8 = 2,4 m³ = 2400 L.',2400],
['g17',8,'Kenarı 6 cm olan düzgün dörtyüzlünün tüm alanı kaç cm²’dir?',['9√3','18√3','36','36√3','72√3'],3,'a²√3 = 36√3.'],
['g17',9,'Bir küpün her ayrıtı 2 katına çıkarılırsa hacmi kaç katına çıkar?',['2','4','6','8','16'],3,'2³ = 8.',8],
['g17',9,'Kenarı 10 cm olan küp biçimli bir kaptaki su yüksekliği 6 cm’dir. Kaba kenarı 4 cm olan küp biçimli bir taş bırakılırsa su yüksekliği kaç cm olur?',['6,4','6,64','7','7,6','8'],1,'Taş hacmi 64 cm³ ⇒ yükseklik artışı 64/100 = 0,64 ⇒ 6,64.',6.64],
['g17',9,'Taban kenarı 6 cm olan düzgün kare piramidin yan ayrıtı 5 cm’dir. Yüksekliği kaç cm’dir?',['√7','3','4','√17','5'],0,'Tabandaki yarım köşegen 3√2; h² = 25 − 18 = 7 ⇒ √7.'],
['g17',9,'Bir çokyüzlünün 12 köşesi ve 30 ayrıtı vardır. Yüz sayısı kaçtır?',['16','18','20','22','24'],2,'K − A + Y = 2 ⇒ 12 − 30 + Y = 2 ⇒ 20.',20],
['g17',10,'Bir kare piramit, tabanına paralel ve tepeden itibaren yüksekliğin yarısında bir düzlemle kesiliyor. Üstteki küçük piramidin hacmi, büyük piramidin hacminin kaçta kaçıdır?',['1/2','1/4','1/6','1/8','1/9'],3,'Benzerlik 1/2 ⇒ hacim 1/8.',1/8],
['g17',10,'Bir dikdörtgenler prizmasının boyutları 2 : 3 : 6 oranında ve cisim köşegeni 21 cm’dir. Hacmi kaç cm³’tür?',['324','648','972','1296','2592'],2,'Boyutlar 2k, 3k, 6k ⇒ köşegen 7k = 21 ⇒ k = 3 ⇒ 6, 9, 18 ⇒ hacim 6·9·18 = 972.',972],
['g17',10,'Kenarı 3 cm olan 27 küçük küp birleştirilerek büyük bir küp oluşturuluyor. Büyük küpün dış yüzeyi boyanırsa hiç boyanmamış küçük küp sayısı kaçtır?',['0','1','6','8','12'],1,'Yalnız merkezdeki 1 küp boyanmaz.',1]
);
OZET.push(['g17','Prizmalar ve Piramitler',[
 'Prizma: V = taban alanı × h; yanal alan = taban çevresi × h; tüm alan = 2·taban + yanal.',
 'Dikdörtgenler prizması: V = abc; A = 2(ab + bc + ca); köşegen √(a² + b² + c²). Küp: V = a³, A = 6a², yüz köşegeni a√2, cisim köşegeni a√3.',
 'Piramit: V = taban alanı × h/3. Düzgün piramitte yanal alan = taban çevresi × apotem/2; apotem² = h² + (iç teğet yarıçapı)².',
 'Düzgün dörtyüzlü: A = a²√3, V = a³√2/12.',
 'Benzer cisimler: alan oranı k², hacim oranı k³. Kesik piramitte üst parça küçük benzer piramittir.',
 'Birimler: 1 L = 1 dm³; 1 m³ = 1000 L. Euler: K − A + Y = 2.'],
 'Su yükselmesi sorularında batan cismin hacmi = taban alanı × yükseklik artışı.',
 [[kutu(5,3,4),'Dikdörtgenler prizması: V = a·b·c']]]);
GEN.ekle({
 g17a:()=>{const L=[[3,4,12,13],[2,3,6,7],[1,4,8,9],[2,6,9,11],[4,4,7,9],[6,6,7,11],[2,10,11,15],[1,2,2,3],[4,5,20,21],[8,9,12,17]];const [a,b,c,d]=P(L);return SN(d,[a+b+c,d+1,d-1,Math.round(Math.sqrt(a*a+b*b))].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i),'g17',1,`Boyutları ${a} cm, ${b} cm ve ${c} cm olan dikdörtgenler prizmasının cisim köşegeni kaç cm’dir?`,`√(${a*a} + ${b*b} + ${c*c}) = <b>${d}</b>.`)},
 g17b:()=>{const a=R(2,12);const ask=P(['alan','hacim']);const v=ask==='alan'?6*a*a:a**3;return SN(v,[ask==='alan'?a**3:6*a*a,4*a*a,12*a,a*a].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g17',1,`Kenarı ${a} cm olan küpün ${ask==='alan'?'tüm alanı kaç cm²’dir':'hacmi kaç cm³’tür'}?`,ask==='alan'?`6·${a*a} = <b>${v}</b>.`:`${a}³ = <b>${v}</b>.`)},
 g17c:()=>{const A=3*R(2,20),h=R(2,15);const v=A*h/3;return SN(v,[A*h,A*h/2,v+h,A+h].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g17',1,`Taban alanı ${A} cm², yüksekliği ${h} cm olan bir piramidin hacmi kaç cm³’tür?`,`${A}·${h}/3 = <b>${v}</b>.`)},
 g17d:()=>{const a=R(2,9),b=R(2,9),c=R(2,9);const v=2*(a*b+b*c+a*c);return SN(v,[a*b*c,v/2,4*(a+b+c),v+a*b].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g17',1,`Boyutları ${a}, ${b} ve ${c} cm olan dikdörtgenler prizmasının tüm alanı kaç cm²’dir?${kutu(a,b,c)}`,`2(${a*b} + ${b*c} + ${a*c}) = <b>${v}</b>.`)},
 g17e:()=>{const [p,q]=P([[6,8],[3,4],[5,12],[8,15],[4,6],[2,9]]);const h=R(2,15);const v=p*q/2*h;return SN(v,[p*q*h,v/3,v+h,(p+q)*h].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g17',2,`Tabanı dik kenarları ${p} ve ${q} cm olan dik üçgen, yüksekliği ${h} cm olan dik üçgen prizmanın hacmi kaç cm³’tür?`,`Taban ${p*q/2} ⇒ ${p*q/2}·${h} = <b>${v}</b>.`)},
 g17f:()=>{const a=R(2,10);const d=`${a}√3`;return S(d,[`${a}√2`,`${a*3}`,`${a}`,`${2*a}`],'g17',2,`Hacmi ${a**3} cm³ olan küpün cisim köşegeni kaç cm’dir?`,`a = ${a} ⇒ <b>${d}</b>.`)},
 g17g:()=>{const [h,y,ap]=P([[3,4,5],[4,3,5],[6,8,10],[8,6,10],[12,5,13],[5,12,13],[8,15,17],[15,8,17]]);const a=2*y;const ask=P(['apotem','alan']);const v=ask==='apotem'?ap:a*a+2*a*ap;return SN(v,[ask==='apotem'?Math.round(Math.sqrt(h*h+a*a)):a*a+4*a*ap,h+y,v+a,a*ap*2].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g17',2,ask==='apotem'?`Taban kenarı ${a} cm ve yüksekliği ${h} cm olan düzgün kare piramidin apotemi kaç cm’dir?${piramit({h:'h',a:String(a)})}`:`Taban kenarı ${a} cm, apotemi ${ap} cm olan düzgün kare piramidin tüm alanı kaç cm²’dir?`,ask==='apotem'?`√(${h}² + ${y}²) = <b>${ap}</b>.`:`Taban ${a*a} + yanal 4·(${a}·${ap}/2) = ${2*a*ap} ⇒ <b>${v}</b>.`)},
 g17h:()=>{const a=R(1,6),b=R(1,6),c=R(1,6);const x=a*b,y=b*c,z=a*c;const v=a*b*c;return SN(v,[x+y+z,v*v,x*y*z,2*(x+y+z)].filter((q,i,ar)=>q!==v&&ar.indexOf(q)===i),'g17',3,`Bir dikdörtgenler prizmasının üç farklı yüzünün alanları ${x}, ${y} ve ${z} cm²’dir. Hacmi kaç cm³’tür?`,`(abc)² = ${x}·${y}·${z} = ${x*y*z} ⇒ <b>${v}</b>.`)},
 g17i:()=>{const k=R(2,4);return SN(k**3,[k*k,k,3*k,k**4],'g17',1,`Bir küpün her ayrıtı ${k} katına çıkarılırsa hacmi kaç katına çıkar?`,`${k}³ = <b>${k**3}</b>.`)},
 g17j:()=>{const A=P([10,12,20,25]),h0=R(3,8),s=P([2,3,4,5]);const base=A*A;const art=s**3/base;const v=+(h0+art).toFixed(3);if(s>=A)return null;const f=x=>String(+x.toFixed(3)).replace('.',',');return Object.assign(S(f(v),[f(h0+s),f(h0+s*s/base),f(v+0.1),f(h0)].filter((x,i,a)=>x!==f(v)&&a.indexOf(x)===i),'g17',3,`Kenarı ${A} cm olan küp biçimli bir kaptaki su yüksekliği ${h0} cm’dir. Kaba kenarı ${s} cm olan küp biçimli bir taş bırakılırsa su yüksekliği kaç cm olur?`,`Taş hacmi ${s**3} cm³ ⇒ artış ${s**3}/${base} = ${f(art)} ⇒ <b>${f(v)}</b>.`),{kontrol:v})},
 g17k:()=>{const K=P([4,6,8,12,20]),A=P([6,12,18,30]);const Y=2-K+A;if(Y<4)return null;return SN(Y,[Y+2,Y-2,A-K,K+A-2].filter((x,i,a)=>x!==Y&&a.indexOf(x)===i),'g17',2,`Bir çokyüzlünün ${K} köşesi ve ${A} ayrıtı vardır. Yüz sayısı kaçtır?`,`K − A + Y = 2 ⇒ ${K} − ${A} + Y = 2 ⇒ <b>Y = ${Y}</b>.`)},
 g17l:()=>{const p=P([[1,2],[1,3],[2,3],[1,4]]);const num=p[0]**3,den=p[1]**3;const d=fr(num,den);return Object.assign(S(d,[fr(p[0],p[1]),fr(p[0]**2,p[1]**2),fr(num,den*2),fr(den-num,den)].filter((x,i,a)=>x!==d&&a.indexOf(x)===i),'g17',3,`Bir piramit, tabanına paralel ve tepeden itibaren yüksekliğin ${fr(p[0],p[1])}’${p[1]===2?'si':p[1]===3?'ü':'ü'} oranında bir düzlemle kesiliyor. Üstteki küçük piramidin hacmi, büyük piramidin hacminin kaçta kaçıdır?`.replace(/’(si|ü) oranında/,' oranındaki noktadan'),`Benzerlik ${fr(p[0],p[1])} ⇒ hacim oranı (${fr(p[0],p[1])})³ = <b>${d}</b>.`),{kontrol:num/den})}
});
})();
