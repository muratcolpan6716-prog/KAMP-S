// Matematik m9 — Cebirsel İfadeler, Özdeşlikler ve Çarpanlara Ayırma. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr,pf}=GENH;
TBILGI.push(
['m9','Harf ve sayıların işlemlerle bir araya gelmesiyle oluşan ifadelere [[cebirsel ifade]] denir.',['denklem','eşitsizlik','fonksiyon'],['cebirsel ifade']],
['m9','Değişkenlerin her değeri için doğru olan eşitliklere [[özdeşlik]] denir.',['denklem','eşitsizlik','kural dışı eşitlik'],['özdeşlik']],
['m9','(a + b)² = [[a² + 2ab + b²]] özdeşliği tam kare açılımıdır.',['a² + b²','a² + ab + b²','a² − 2ab + b²'],['a²+2ab+b²']],
['m9','(a − b)² = [[a² − 2ab + b²]]dir.',['a² − b²','a² + 2ab + b²','a² − ab + b²'],['a²−2ab+b²']],
['m9','a² − b² = [[(a − b)(a + b)]] özdeşliğine iki kare farkı denir.',['(a − b)²','(a + b)²','a(a − b)'],['(a+b)(a−b)']],
['m9','a² + b² = (a + b)² − [[2ab]] biçiminde yazılabilir.',['ab','a²b²','4ab'],['2·a·b']],
['m9','(a + b)² − (a − b)² = [[4ab]]dir.',['2ab','0','2(a² + b²)'],['4·a·b']],
['m9','(a + b)² + (a − b)² = [[2(a² + b²)]]dir.',['4ab','a² + b²','2ab'],['2a² + 2b²']],
['m9','(a + b)³ = [[a³ + 3a²b + 3ab² + b³]]dir.',['a³ + b³','a³ + 3ab + b³','a³ + a²b + ab² + b³'],['a³+3a²b+3ab²+b³']],
['m9','a³ − b³ = [[(a − b)(a² + ab + b²)]] iki küp farkıdır.',['(a − b)³','(a − b)(a² − ab + b²)','(a + b)(a² + ab + b²)'],['(a−b)(a²+ab+b²)']],
['m9','a³ + b³ = [[(a + b)(a² − ab + b²)]] iki küp toplamıdır.',['(a + b)³','(a + b)(a² + ab + b²)','(a − b)(a² − ab + b²)'],['(a+b)(a²−ab+b²)']],
['m9','a³ + b³ = (a + b)³ − [[3ab(a + b)]] biçiminde de yazılabilir.',['3ab','ab(a + b)','3(a + b)'],['3ab·(a+b)']],
['m9','x + 1/x = k ise x² + 1/x² = [[k² − 2]]dir.',['k²','k² + 2','2k'],['k kare eksi iki']],
['m9','x − 1/x = k ise x² + 1/x² = [[k² + 2]]dir.',['k² − 2','k²','2k'],['k kare artı iki']],
['m9','Terimlerin ortak çarpanını parantez dışına almaya [[ortak çarpan parantezine alma]] denir.',['gruplandırma','tam kareye tamamlama','sadeleştirme'],['ortak çarpana ayırma']],
['m9','ax + ay + bx + by ifadesi gruplandırılarak [[(a + b)(x + y)]] biçiminde yazılır.',['(a + x)(b + y)','ab(x + y)','(a + y)(b + x)'],['(a+b)(x+y)']],
['m9','x² + (a + b)x + ab ifadesi [[(x + a)(x + b)]] biçiminde çarpanlarına ayrılır.',['(x + ab)(x + 1)','(x − a)(x − b)','(x + a + b)²'],['(x+a)(x+b)']],
['m9','x² + bx + c ifadesinde çarpımı c, toplamı [[b]] olan iki sayı aranır.',['c','−b','b²'],['b katsayısı']],
['m9','ax² + bx + c üç terimlisi çarpanlarına ayrılırken [[çapraz çarpım]] (çarpan bulma) yöntemi kullanılabilir.',['ortak payda','eşlenik','teleskopik'],['çaprazlama']],
['m9','x² + 6x + 9 ifadesi [[(x + 3)²]] biçiminde bir tam karedir.',['(x + 9)²','(x + 6)²','(x − 3)²'],['(x+3)²']],
['m9','Bir ifadenin tam kare olabilmesi için ortadaki terim, baştaki ve sondaki terimlerin kareköklerinin çarpımının [[2 katı]] olmalıdır.',['yarısı','3 katı','toplamı'],['iki katı']],
['m9','x² + 4 ifadesi gerçek sayılarda [[çarpanlarına ayrılamaz]].',['(x + 2)² olur','(x − 2)(x + 2) olur','(x + 4)x olur'],['ayrılamaz']],
['m9','Rasyonel ifadelerde sadeleştirme yapmadan önce pay ve payda [[çarpanlarına ayrılır]].',['toplanır','karelenir','ters çevrilir'],['çarpan biçimine getirilir']],
['m9','Rasyonel ifadelerde paydayı sıfır yapan değerler için ifade [[tanımsızdır]].',['sıfırdır','birdir','sonsuzdur'],['tanımlı değildir']],
['m9','a² + b² = 0 eşitliği gerçek sayılarda yalnız [[a = b = 0]] olduğunda sağlanır.',['a = −b','a = b','a = 1'],['a ve b sıfır']],
['m9','a + b + c = 0 ise a³ + b³ + c³ = [[3abc]]dir.',['0','abc','a + b + c'],['3·a·b·c']],
['m9','(a + b + c)² = a² + b² + c² + [[2(ab + ac + bc)]]dir.',['ab + ac + bc','2abc','3(ab + bc)'],['2ab + 2ac + 2bc']],
['m9','Büyük sayılarla işlemlerde 99² gibi ifadeler (100 − 1)² biçiminde [[özdeşlikle]] hesaplanabilir.',['tahminle','bölmeyle','yuvarlamayla'],['özdeşlik kullanılarak']],
['m9','101 · 99 çarpımı iki kare farkıyla [[100² − 1]] olarak hesaplanır.',['100² + 1','(100 − 1)²','99²'],['9999']],
['m9','Tam kareye tamamlama ile x² + 6x + 13 = (x + 3)² + [[4]] yazılır.',['13','9','−4'],['dört']],
['m9','Tam kareye tamamlanan ifadenin en küçük değeri, kare terimi [[sıfır]] yapan değerde bulunur.',['bir','en büyük','negatif'],['0']],
['m9','x⁴ − 1 ifadesi [[(x − 1)(x + 1)(x² + 1)]] biçiminde çarpanlarına ayrılır.',['(x² − 1)²','(x − 1)⁴','(x + 1)(x³ − 1)'],['(x²−1)(x²+1)']]
);
TSORU.push(
['m9',5,'(x + 3)² − (x − 3)² ifadesinin en sade biçimi hangisidir?',['6x','9x','12x','18','2x² + 18'],2,'(a + b)² − (a − b)² = 4ab ⇒ 4·x·3 = 12x.'],
['m9',5,'x ≠ 3 olmak üzere (x² − 9)/(x − 3) ifadesinin x = 7 için değeri kaçtır?',['4','7','10','13','40'],2,'(x − 3)(x + 3)/(x − 3) = x + 3 ⇒ 7 + 3 = 10.',10],
['m9',5,'a + b = 7 ve a · b = 10 olduğuna göre a² + b² kaçtır?',['19','29','39','49','69'],1,'a² + b² = (a + b)² − 2ab = 49 − 20 = 29.',29],
['m9',6,'98² − 2² işleminin sonucu kaçtır?',['9200','9600','9604','9800','10000'],1,'İki kare farkı: (98 − 2)(98 + 2) = 96 · 100 = 9600.',9600],
['m9',6,'x ≠ 2 olmak üzere (x² − 5x + 6)/(x − 2) ifadesinin eşiti hangisidir?',['x − 3','x + 3','x − 2','x + 2','x − 6'],0,'x² − 5x + 6 = (x − 2)(x − 3) ⇒ sadeleşince x − 3.'],
['m9',6,'a − b = 3 ve a · b = 4 olduğuna göre a² + b² kaçtır?',['1','9','13','17','25'],3,'a² + b² = (a − b)² + 2ab = 9 + 8 = 17.',17],
['m9',7,'x + 1/x = 4 olduğuna göre x² + 1/x² kaçtır?',['12','14','16','18','2'],1,'(x + 1/x)² = x² + 2 + 1/x² ⇒ x² + 1/x² = 16 − 2 = 14.',14],
['m9',7,'2x² + 7x + 3 ifadesinin çarpanlarından biri aşağıdakilerden hangisidir?',['x + 1','2x + 1','2x + 3','x − 3','x + 7'],1,'2x² + 7x + 3 = (2x + 1)(x + 3). Seçeneklerde 2x + 1 vardır.'],
['m9',8,'a − b = 2 ve a · b = 3 olduğuna göre a³ − b³ kaçtır?',['14','18','20','26','30'],3,'a³ − b³ = (a − b)³ + 3ab(a − b) = 8 + 3·3·2 = 26.',26],
['m9',8,'x ≠ ±3 olmak üzere (x² − 9)/(x² + 6x + 9) · (x + 3)/(x − 3) ifadesinin değeri kaçtır?',['−1','0','1','x − 3','x + 3'],2,'(x − 3)(x + 3)/(x + 3)² · (x + 3)/(x − 3) = 1.',1],
['m9',8,'1001 · 999 − 1 işleminin sonucu kaçtır?',['999 997','999 998','999 999','1 000 000','998 999'],1,'1001·999 = (1000 + 1)(1000 − 1) = 1 000 000 − 1 = 999 999. Bir eksiği 999 998.',999998],
['m9',8,'x² − y² = 40 ve x − y = 4 olduğuna göre x kaçtır?',['3','5','6','7','10'],3,'x + y = 40/4 = 10. x − y = 4 ⇒ 2x = 14 ⇒ x = 7.',7],
['m9',8,'Kenar uzunlukları (x + 3) cm ve (x − 3) cm olan bir dikdörtgenin alanı ile kenar uzunluğu x cm olan bir karenin alanı arasındaki fark kaç cm²’dir?',['3','6','9','12','x² − 9'],2,'Dikdörtgen: x² − 9. Kare: x². Fark 9 cm².',9],
['m9',9,'a ve b gerçek sayılardır.<br>a² + b² + 2a − 4b + 5 = 0<br>olduğuna göre a · b kaçtır?',['−2','−1','1','2','4'],0,'(a + 1)² + (b − 2)² = 0 ⇒ a = −1, b = 2 ⇒ a·b = −2.',-2],
['m9',9,'x − 1/x = 3 olduğuna göre x⁴ + 1/x⁴ kaçtır?',['79','81','119','121','123'],2,'x² + 1/x² = 9 + 2 = 11. x⁴ + 1/x⁴ = 11² − 2 = 119.',119],
['m9',9,'2<sup>16</sup> − 1 sayısının 257 ile bölümünden elde edilen bölüm kaçtır?',['127','255','256','511','65535'],1,'2¹⁶ − 1 = (2⁸ − 1)(2⁸ + 1) = 255 · 257 ⇒ bölüm 255.',255],
['m9',9,'x = 10 için (x³ − 8)/(x² + 2x + 4) ifadesinin değeri kaçtır?',['6','8','10','12','100'],1,'x³ − 8 = (x − 2)(x² + 2x + 4) ⇒ ifade x − 2 = 8.',8],
['m9',10,'a, b ve c sıfırdan farklı gerçek sayılardır.<br>a + b + c = 0<br>a · b · c = 4<br>olduğuna göre a³ + b³ + c³ kaçtır?',['0','4','8','12','64'],3,'a + b + c = 0 ⇒ a³ + b³ + c³ = 3abc = 12.',12],
['m9',10,'(a + b)² = 64 ve (a − b)² = 16 olduğuna göre a · b kaçtır?',['8','12','16','20','24'],1,'(a + b)² − (a − b)² = 4ab = 48 ⇒ ab = 12.',12]
);
OZET.push(['m9','Cebirsel İfadeler, Özdeşlikler ve Çarpanlara Ayırma',[
 'Tam kare: (a ± b)² = a² ± 2ab + b². İki kare farkı: a² − b² = (a − b)(a + b).',
 'Türetilmiş: a² + b² = (a + b)² − 2ab = (a − b)² + 2ab; (a + b)² − (a − b)² = 4ab.',
 'Küpler: (a ± b)³ = a³ ± 3a²b + 3ab² ± b³; a³ ± b³ = (a ± b)(a² ∓ ab + b²).',
 'x ± 1/x: x + 1/x = k ⇒ x² + 1/x² = k² − 2; x − 1/x = k ⇒ k² + 2.',
 'Çarpanlara ayırma: ortak çarpan, gruplandırma, x² + bx + c (çarpımı c toplamı b), ax² + bx + c (çapraz), özdeşlikler.',
 'Tam kareye tamamlama: x² + 6x + 13 = (x + 3)² + 4 ⇒ en küçük değer 4.',
 'Rasyonel ifade: önce çarpanlara ayır, sonra sadeleştir; paydayı sıfır yapan değerler hariç tutulur.',
 'Kareler toplamı sıfır ⇒ her kare sıfır. a + b + c = 0 ⇒ a³ + b³ + c³ = 3abc.'],
 'Sadeleştirmeyi yalnız çarpanlar arasında yap; terimler arasında sadeleştirme yapılmaz.',
 [[SK.tablo(['Özdeşlik','Açılım'],[['(a + b)²','a² + 2ab + b²'],['(a − b)²','a² − 2ab + b²'],['a² − b²','(a − b)(a + b)'],['a³ − b³','(a − b)(a² + ab + b²)'],['a³ + b³','(a + b)(a² − ab + b²)']]),'Temel özdeşlikler']]]);
GEN.ekle({
 m9a:()=>{const s=R(3,15),p=R(1,Math.floor(s*s/4));const v=s*s-2*p;return SN(v,[s*s+2*p,s*s-p,s*s,v+2],'m9',1,`a + b = ${s} ve a · b = ${p} olduğuna göre a² + b² kaçtır?`,`a² + b² = (a + b)² − 2ab = ${s*s} − ${2*p} = <b>${v}</b>.`)},
 m9b:()=>{const d=R(1,9),p=R(1,20);const v=d*d+2*p;return SN(v,[d*d-2*p,d*d+p,d*d,v+4],'m9',1,`a − b = ${d} ve a · b = ${p} olduğuna göre a² + b² kaçtır?`,`a² + b² = (a − b)² + 2ab = ${d*d} + ${2*p} = <b>${v}</b>.`)},
 m9c:()=>{const a=P([97,98,99,101,102,103,49,51,199,201]),b=R(1,4);const v=(a-b)*(a+b);return SN(v,[a*a,(a-b)*(a-b),v+b*b,v-1],'m9',1,`${a}² − ${b}² işleminin sonucu kaçtır?`,`(${a} − ${b})(${a} + ${b}) = ${a-b}·${a+b} = <b>${v}</b>.`)},
 m9d:()=>{const k=R(3,10),s=P([1,-1]);const v=s>0?k*k-2:k*k+2;return SN(v,[s>0?k*k+2:k*k-2,k*k,2*k,v+1],'m9',2,`x ${s>0?'+':'−'} 1/x = ${k} olduğuna göre x² + 1/x² kaçtır?`,`(x ${s>0?'+':'−'} 1/x)² = x² ${s>0?'+':'−'} 2 + 1/x² ⇒ x² + 1/x² = ${k*k} ${s>0?'−':'+'} 2 = <b>${v}</b>.`)},
 m9e:()=>{const a=R(1,9),b=R(1,9);if(a===b)return null;const s=a+b,p=a*b;const d=`(x + ${a})(x + ${b})`;return S(d,[`(x − ${a})(x − ${b})`,`(x + ${s})(x + 1)`,`(x + ${p})(x + 1)`,`(x + ${a})(x − ${b})`],'m9',1,`x² + ${s}x + ${p} ifadesinin çarpanlarına ayrılmış biçimi hangisidir?`,`Çarpımı ${p}, toplamı ${s} olan sayılar ${a} ve ${b} ⇒ <b>${d}</b>.`)},
 m9f:()=>{const a=R(2,4),b=R(1,5),c=R(1,5);// (a x + b)(x + c)
  const A=a,B=a*c+b,C=b*c;const d=`${a}x + ${b}`;return S(d,[`${a}x − ${b}`,`x + ${b}`,`${a}x + ${c===b?b+1:c}`,`x − ${c}`],'m9',2,`${A}x² + ${B}x + ${C} ifadesinin çarpanlarından biri aşağıdakilerden hangisidir?`,`${A}x² + ${B}x + ${C} = (${a}x + ${b})(x + ${c}) ⇒ <b>${d}</b>.`)},
 m9g:()=>{const d=R(1,5),p=R(1,8);const v=d**3+3*p*d;return SN(v,[d**3,d**3+p*d,3*p*d,v+d],'m9',3,`a − b = ${d} ve a · b = ${p} olduğuna göre a³ − b³ kaçtır?`,`a³ − b³ = (a − b)³ + 3ab(a − b) = ${d**3} + ${3*p*d} = <b>${v}</b>.`)},
 m9h:()=>{const x=R(2,15),y=R(1,x-1);const s=x+y,d=x-y;return SN(x,[y,s,d,x+1],'m9',2,`x² − y² = ${s*d} ve x − y = ${d} olduğuna göre x kaçtır?`,`x + y = ${s*d}/${d} = ${s}. 2x = ${s} + ${d} ⇒ x = <b>${x}</b>.`)},
 m9i:()=>{const a=R(-5,5),b=R(-5,5);if(!a||!b)return null;// (x-a)^2+(y-b)^2 = x^2 -2a x + y^2 - 2b y + a^2+b^2
  const t=(c,v)=>c?(c<0?' − ':' + ')+(Math.abs(c)===1?'':Math.abs(c))+v:'';const ifade=`a² + b²${t(-2*a,'a')}${t(-2*b,'b')} + ${a*a+b*b} = 0`;return SN(a*b,[a+b,a-b,-a*b,a*b+1].filter(x=>x!==a*b),'m9',3,`a ve b gerçek sayılardır. ${ifade} olduğuna göre a · b kaçtır?`,`(a ${a<0?'+ '+(-a):'− '+a})² + (b ${b<0?'+ '+(-b):'− '+b})² = 0 ⇒ a = ${fmt(a)}, b = ${fmt(b)} ⇒ <b>${fmt(a*b)}</b>.`)},
 m9j:()=>{const k=R(2,5),s=P([1,-1]);const v1=s>0?k*k-2:k*k+2;const v=v1*v1-2;return SN(v,[v1*v1,v1*v1+2,v1,v+4],'m9',3,`x ${s>0?'+':'−'} 1/x = ${k} olduğuna göre x⁴ + 1/x⁴ kaçtır?`,`x² + 1/x² = ${v1}. x⁴ + 1/x⁴ = ${v1}² − 2 = <b>${v}</b>.`)},
 m9k:()=>{const a=R(1,8),b=R(1,8);const t=R(2,9);// (x+a)^2... min value of x^2+2a x + c
  const c=a*a+b;return SN(b,[c,a*a,-b,b+a],'m9',2,`x² + ${2*a}x + ${c} ifadesinin alabileceği en küçük değer kaçtır?`,`Tam kareye tamamlama: (x + ${a})² + ${b}. Kare en az 0 ⇒ en küçük değer <b>${b}</b>.`)},
 m9l:()=>{const p=R(2,9),k=P([1,2,3]);const v=3*p;// a+b+c=0 => a3+b3+c3=3abc
  return SN(v,[p,0,p*p,v+3],'m9',3,`a, b ve c sıfırdan farklı gerçek sayılardır. a + b + c = 0 ve a · b · c = ${p} olduğuna göre a³ + b³ + c³ kaçtır?`,`a + b + c = 0 ⇒ a³ + b³ + c³ = 3abc = <b>${v}</b>.`)}
});
})();
