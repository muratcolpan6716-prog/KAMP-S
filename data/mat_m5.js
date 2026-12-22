// Matematik m5 — Üslü İfadeler. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;const u=(a,b)=>`${a}<sup>${b}</sup>`;
TBILGI.push(
['m5','aⁿ ifadesinde a’ya taban, n’ye [[üs]] (kuvvet) denir.',['kök','katsayı','çarpan'],['kuvvet']],
['m5','Sıfırdan farklı her sayının sıfırıncı kuvveti [[1]]dir.',['0','sayının kendisi','tanımsız'],['bir']],
['m5','0⁰ ifadesi [[tanımsızdır]].',['1’e eşittir','0’a eşittir','sonsuzdur'],['belirsiz kabul edilir']],
['m5','Bir sayının birinci kuvveti [[kendisine]] eşittir.',['1’e','0’a','karesine'],['sayının kendisine']],
['m5','a⁻ⁿ ifadesi [[1/aⁿ]] biçiminde yazılır.',['−aⁿ','aⁿ','n/a'],['1 bölü a üzeri n']],
['m5','(a/b)⁻ⁿ ifadesi [[(b/a)ⁿ]]ye eşittir.',['(a/b)ⁿ','−(a/b)ⁿ','aⁿ/b'],['(b/a) üzeri n']],
['m5','Tabanları aynı olan üslü ifadeler çarpılırken üsler [[toplanır]].',['çarpılır','çıkarılır','bölünür'],['toplanır']],
['m5','Tabanları aynı olan üslü ifadeler bölünürken üsler [[çıkarılır]].',['toplanır','çarpılır','değişmez'],['çıkarılır']],
['m5','Üsleri aynı olan ifadeler çarpılırken tabanlar çarpılır, üs [[ortak]] yazılır: aⁿ·bⁿ = (a·b)ⁿ.',['toplanarak','iki katına çıkarılarak','silinerek'],['aynen']],
['m5','Kuvvetin kuvveti alınırken üsler [[çarpılır]]: (aᵐ)ⁿ = aᵐⁿ.',['toplanır','çıkarılır','bölünür'],['çarpılır']],
['m5','aᵐ + aᵐ toplamı [[2·aᵐ]]ye eşittir; üsler toplanmaz.',['a²ᵐ','(2a)ᵐ','aᵐ⁺¹'],['2aᵐ']],
['m5','2ⁿ + 2ⁿ toplamı [[2ⁿ⁺¹]]e eşittir.',['2²ⁿ','4ⁿ','2ⁿ⁺²'],['2·2ⁿ']],
['m5','3ⁿ + 3ⁿ + 3ⁿ toplamı [[3ⁿ⁺¹]]e eşittir.',['3³ⁿ','9ⁿ','3ⁿ⁺³'],['3·3ⁿ']],
['m5','Negatif bir sayının çift kuvveti [[pozitif]]tir.',['negatif','sıfır','tanımsız'],['artı']],
['m5','Negatif bir sayının tek kuvveti [[negatif]]tir.',['pozitif','sıfır','bir'],['eksi']],
['m5','−2⁴ ifadesinde üs yalnızca 2’ye etki eder; sonuç [[−16]]dır.',['16','−8','8'],['eksi on altı']],
['m5','(−2)⁴ ifadesinin değeri [[16]]dır.',['−16','8','−8'],['on altı']],
['m5','(−1)ⁿ ifadesi n çift ise 1, n tek ise [[−1]]e eşittir.',['0','1','n'],['eksi bir']],
['m5','1’in tüm kuvvetleri [[1]]e eşittir.',['0','tanımsız','üsse'],['bir']],
['m5','0 < a < 1 ise üs büyüdükçe aⁿ değeri [[küçülür]].',['büyür','değişmez','negatif olur'],['azalır']],
['m5','a > 1 ise üs büyüdükçe aⁿ değeri [[büyür]].',['küçülür','sabit kalır','1’e yaklaşır'],['artar']],
['m5','Tabanları eşit (a ≠ 0, a ≠ 1, a ≠ −1) üslü ifadeler eşitse [[üsleri eşittir]].',['tabanları farklıdır','üsleri toplamı sıfırdır','üsleri zıttır'],['üsler birbirine eşittir']],
['m5','Üsleri eşit ve tek ise aⁿ = bⁿ eşitliğinden [[a = b]] sonucu çıkar.',['a = −b','a = 1','b = 0'],['a eşittir b']],
['m5','Üsleri eşit ve çift ise aⁿ = bⁿ eşitliğinden a = b ya da [[a = −b]] sonucu çıkar.',['a = 1/b','a = 0','a = 2b'],['a = −b']],
['m5','Bir sayıyı a·10ⁿ (1 ≤ a < 10) biçiminde yazmaya [[bilimsel gösterim]] denir.',['çözümleme','ondalık gösterim','üslü denklem'],['bilimsel gösterim']],
['m5','Bilimsel gösterimde a sayısı 1’e eşit ya da 1’den büyük, [[10]]dan küçük olmalıdır.',['100','5','1'],['on']],
['m5','10ⁿ sayısı 1 ve ardından gelen [[n]] tane sıfırdan oluşur.',['n + 1','n − 1','2n'],['n adet']],
['m5','Bir sayının basamak sayısı, 10’un kuvveti biçiminde yazılarak [[sıfırlar]] sayılıp bulunur.',['tek rakamlar','çift rakamlar','çarpanlar'],['sıfırlar ve diğer rakamlar']],
['m5','Üslü sayıları karşılaştırırken tabanlar ya da üsler [[eşitlenir]].',['toplanır','silinir','çarpılır'],['eşitlenmelidir']],
['m5','2³⁰ ile 3²⁰ karşılaştırılırken ikisi de onuncu kuvvete çevrilir: 8¹⁰ ve [[9¹⁰]].',['6¹⁰','27¹⁰','5¹⁰'],['9 üzeri 10']],
['m5','Ortak çarpan parantezine alma, aynı tabanlı terimlerin toplamında [[en küçük üslü]] terim dışarı alınarak yapılır.',['en büyük üslü','katsayısı en büyük','son'],['küçük üslü olan']],
['m5','Bir bakteri sayısı her saat iki katına çıkıyorsa t saat sonra başlangıcın [[2ᵗ]] katı olur.',['2t','t²','t + 2'],['2 üzeri t']],
['m5','Kesirli bir sayının karesi, sayı 0 ile 1 arasındaysa sayının [[kendisinden küçüktür]].',['kendisinden büyüktür','kendisine eşittir','negatifidir'],['kendisinden daha küçüktür']],
['m5','aᵐ · aⁿ = aᵐ⁺ⁿ eşitliği a’nın [[sıfırdan farklı]] olduğu durumlar için her üste geçerlidir.',['pozitif ve büyük','1’den büyük','tam sayı'],['0 olmayan']]
);
TSORU.push(
['m5',5,`${u(2,3)} · ${u(4,2)} : 8 işleminin sonucu kaçtır?`,['8','16','32','64','128'],1,'2³ = 8, 4² = 16 ⇒ 8 · 16 : 8 = 16.',16],
['m5',5,`${u('(−2)',4)} − ${u(2,4)} + ${u('(−1)',7)} işleminin sonucu kaçtır?`,['−33','−1','0','1','31'],1,'(−2)⁴ = 16, 2⁴ = 16, (−1)⁷ = −1 ⇒ 16 − 16 − 1 = −1.',-1],
['m5',5,`${u(3,'x')} = 81 olduğuna göre ${u(2,'x − 1')} kaçtır?`,['4','8','16','27','32'],1,'81 = 3⁴ ⇒ x = 4. 2³ = 8.',8],
['m5',6,`${u('(1/2)','−3')} + ${u(3,0)} işleminin sonucu kaçtır?`,['1/8','7','8','9','10'],3,'(1/2)⁻³ = 2³ = 8; 3⁰ = 1 ⇒ 9.',9],
['m5',6,`${u(3,5)} + ${u(3,5)} + ${u(3,5)} = ${u(3,'x')} olduğuna göre x kaçtır?`,['5','6','8','10','15'],1,'3·3⁵ = 3⁶ ⇒ x = 6.',6],
['m5',6,`${u(4,'x + 1')} = ${u(8,'x − 1')} olduğuna göre x kaçtır?`,['1','3','5','7','9'],2,'2²⁽ˣ⁺¹⁾ = 2³⁽ˣ⁻¹⁾ ⇒ 2x + 2 = 3x − 3 ⇒ x = 5.',5],
['m5',7,'0,00042 sayısı bilimsel gösterimle a · 10<sup>n</sup> biçiminde yazıldığında a + n toplamı kaçtır?',['−4','−3,8','0,2','0,42','8,2'],2,'0,00042 = 4,2 · 10⁻⁴ ⇒ a = 4,2, n = −4 ⇒ a + n = 0,2.',0.2],
['m5',7,`${u(2,10)} · ${u(5,12)} sayısı kaç basamaklıdır?`,['10','11','12','13','22'],2,'2¹⁰ · 5¹² = (2·5)¹⁰ · 5² = 25 · 10¹⁰. 25’in ardından 10 sıfır ⇒ 12 basamak.',12],
['m5',8,`${u(2,'x')} = 5 olduğuna göre ${u(4,'x + 1')} kaçtır?`,['20','25','50','80','100'],4,'4ˣ⁺¹ = 4 · (2ˣ)² = 4 · 25 = 100.',100],
['m5',8,`(${u(2,20)} + ${u(2,21)} + ${u(2,22)}) / (${u(2,19)} + ${u(2,20)}) işleminin sonucu kaçtır?`,['7/3','3','14/3','6','7'],2,'Pay: 2²⁰(1 + 2 + 4) = 7·2²⁰. Payda: 2¹⁹(1 + 2) = 3·2¹⁹. Oran 7·2/3 = 14/3.',14/3],
['m5',8,`a = ${u(2,30)}, b = ${u(3,20)}, c = ${u(5,10)} olduğuna göre aşağıdaki sıralamalardan hangisi doğrudur?`,['a < b < c','c < a < b','b < c < a','c < b < a','a < c < b'],1,'Onuncu kuvvete çevrilir: a = 8¹⁰, b = 9¹⁰, c = 5¹⁰ ⇒ c < a < b.'],
['m5',8,`${u(9,'x')} = ${u(3,'x + 4')} olduğuna göre ${u(2,'x')} − x kaçtır?`,['4','8','12','14','28'],2,'3²ˣ = 3ˣ⁺⁴ ⇒ 2x = x + 4 ⇒ x = 4. 2⁴ − 4 = 12.',12],
['m5',8,`${u('(0,25)','−2')} · ${u(2,'−3')} işleminin sonucu kaçtır?`,['1/2','1','2','4','8'],2,'(0,25)⁻² = (1/4)⁻² = 16; 2⁻³ = 1/8 ⇒ 16/8 = 2.',2],
['m5',9,`${u(2,'x + 2')} − ${u(2,'x')} = 48 olduğuna göre x kaçtır?`,['3','4','5','6','8'],1,'2ˣ(4 − 1) = 48 ⇒ 2ˣ = 16 ⇒ x = 4.',4],
['m5',9,`${u(4,15)} · ${u(5,28)} sayısı kaç basamaklıdır?`,['28','29','30','31','43'],1,'4¹⁵ = 2³⁰ ⇒ 2³⁰·5²⁸ = 2²·10²⁸ = 4·10²⁸ ⇒ 4 ve 28 sıfır: 29 basamak.',29],
['m5',9,`${u(2,'a')} = m ve ${u(3,'a')} = n olduğuna göre ${u(12,'a')} ifadesinin m ve n türünden eşiti hangisidir?`,['m·n','m²·n','m·n²','2m·n','m² + n'],1,'12ᵃ = (4·3)ᵃ = (2ᵃ)²·3ᵃ = m²·n.'],
['m5',9,'Bir bakteri türünün sayısı her saat iki katına çıkmaktadır. Başlangıçta 8 bakteri bulunan bir kapta bakteri sayısı kaç saat sonra 2<sup>15</sup> olur?',['8','10','12','14','15'],2,'8 = 2³; t saat sonra 2³ · 2ᵗ = 2¹⁵ ⇒ t = 12.',12],
['m5',10,`${u(5,'x')} = 2 olduğuna göre ${u(25,'x')} + ${u(5,'x + 1')} kaçtır?`,['9','12','14','20','25'],2,'25ˣ = (5ˣ)² = 4; 5ˣ⁺¹ = 5·5ˣ = 10 ⇒ 4 + 10 = 14.',14],
['m5',10,`${u('(−1)',1)} + ${u('(−1)',2)} + ${u('(−1)',3)} + … + ${u('(−1)',101)} toplamı kaçtır?`,['−101','−1','0','1','101'],1,'İlk 100 terim (−1 + 1) çiftleri hâlinde 0 olur; 101. terim (−1)¹⁰¹ = −1 ⇒ toplam −1.',-1]
);
OZET.push(['m5','Üslü İfadeler',[
 'a⁰ = 1 (a ≠ 0), 0⁰ tanımsız; a¹ = a; a⁻ⁿ = 1/aⁿ; (a/b)⁻ⁿ = (b/a)ⁿ.',
 'Kurallar: aᵐ·aⁿ = aᵐ⁺ⁿ; aᵐ/aⁿ = aᵐ⁻ⁿ; aⁿ·bⁿ = (ab)ⁿ; (aᵐ)ⁿ = aᵐⁿ. Toplamada üsler toplanmaz: aᵐ + aᵐ = 2aᵐ.',
 'İşaret: negatifin çift kuvveti +, tek kuvveti −. −2⁴ = −16 ama (−2)⁴ = 16. (−1)ⁿ: çift n → 1, tek n → −1.',
 'Denklem: tabanlar eşitlenir ⇒ üsler eşit. Üsler eşit ve tek ⇒ tabanlar eşit; çift ⇒ a = b veya a = −b.',
 'Karşılaştırma: tabanları ya da üsleri eşitle (2³⁰ = 8¹⁰, 3²⁰ = 9¹⁰). 0 < a < 1 ise üs arttıkça değer küçülür.',
 'Ortak çarpan: 2ˣ⁺² − 2ˣ = 2ˣ(4 − 1). Bilimsel gösterim a·10ⁿ, 1 ≤ a < 10.',
 'Basamak sayısı: 2 ve 5’leri eşleştirip 10ⁿ yap, kalan çarpanın basamağını ekle.'],
 'Toplamda üsler toplanmaz; önce ortak çarpan parantezine al.',
 [[SK.tablo(['Kural','Örnek'],[['aᵐ·aⁿ = aᵐ⁺ⁿ','2³·2⁴ = 2⁷'],['aᵐ/aⁿ = aᵐ⁻ⁿ','5⁶/5² = 5⁴'],['(aᵐ)ⁿ = aᵐⁿ','(3²)³ = 3⁶'],['aⁿ·bⁿ = (ab)ⁿ','2⁵·5⁵ = 10⁵'],['a⁻ⁿ = 1/aⁿ','2⁻³ = 1/8']]),'Üs kuralları']]]);
GEN.ekle({
 m5a:()=>{const b=P([2,3,5]),m=R(2,9),n=R(2,9),k=R(1,6);const e=m+n-k;return S(u(b,e),[u(b,m*n-k),u(b,m+n+k),u(b,m*n),u(b,e+1)],'m5',1,`${u(b,m)} · ${u(b,n)} : ${u(b,k)} işleminin sonucu hangisidir?`,`Çarpmada üsler toplanır, bölmede çıkarılır: ${m} + ${n} − ${k} = ${e} ⇒ <b>${u(b,e)}</b>.`)},
 m5b:()=>{const b=P([2,3]),c=b*b,k=R(1,4),m=R(2,5);// c^(x+k) = b^(... ) => 2(x+k)=x+m*?
  const x=R(1,8);const rhs=2*(x+k)-0;return SN(x,[x+1,x-1,2*x,rhs],'m5',2,`${u(c,'x + '+k)} = ${u(b,'x + '+(rhs-x))} olduğuna göre x kaçtır?`,`${c} = ${b}² ⇒ ${u(b,'2x + '+2*k)} = ${u(b,'x + '+(rhs-x))} ⇒ 2x + ${2*k} = x + ${rhs-x} ⇒ x = <b>${x}</b>.`)},
 m5c:()=>{const b=P([2,3,4,5]),n=R(2,6);const v=n+1;const kat=b;let sol=Array(b).fill(u(b,n)).join(' + ');return SN(v,[n*b,n,n+2,b*n+1],'m5',1,`${sol} = ${u(b,'x')} olduğuna göre x kaçtır?`,`${b} tane ${u(b,n)} toplanırsa ${b}·${u(b,n)} = ${u(b,n+1)} ⇒ x = <b>${v}</b>.`)},
 m5d:()=>{const a=P([2,3,4,5]),k=R(1,3),m=P([2,3]);const val=a**m;const v=(a**m)**0; const x=R(2,4);const A=a**x;const t=P([2,3,4]);return SN(t**x,[t*x,t**(x+1),A,t**(x-1)],'m5',2,`${u(a,'x')} = ${A} olduğuna göre ${u(t,'x')} kaçtır?`,`${A} = ${u(a,x)} ⇒ x = ${x}. ${u(t,x)} = <b>${t**x}</b>.`)},
 m5e:()=>{const b=P([2,3]),m=R(2,5),c=R(2,6);const val=m*m;// b^x = m => b^{2x} = m^2
  const k=R(1,3);const v=b**k*m*m;return SN(v,[m*m,b*m*m,m*m+b**k,(b*m)**2],'m5',3,`${u(b,'x')} = ${m} olduğuna göre ${u(b*b,'x')} · ${u(b,k)} kaçtır?`,`${u(b*b,'x')} = (${u(b,'x')})² = ${m*m}. ${m*m} · ${b**k} = <b>${v}</b>.`)},
 m5f:()=>{const b=P([2,3]),k=R(1,3),x=R(2,6);const kat=b**k-1;const v=b**x*kat;return SN(x,[x+k,x-1,v/b,x+1],'m5',3,`${u(b,'x + '+k)} − ${u(b,'x')} = ${v} olduğuna göre x kaçtır?`,`${u(b,'x')}(${b**k} − 1) = ${v} ⇒ ${u(b,'x')} = ${b**x} ⇒ x = <b>${x}</b>.`)},
 m5g:()=>{const p=R(5,25),q=R(p+1,p+12);const v=q+1;// 2^p * 5^q = 10^p * 5^(q-p)
  const r=q-p;const ek=String(5**r).length;const bas=p+ek;if(r>4)return null;return SN(bas,[bas+1,bas-1,p+q,q],'m5',3,`${u(2,p)} · ${u(5,q)} sayısı kaç basamaklıdır?`,`${u(2,p)}·${u(5,p)} = ${u(10,p)}; kalan ${u(5,r)} = ${5**r} (${ek} basamak). Toplam basamak ${ek} + ${p} = <b>${bas}</b>.`)},
 m5h:()=>{const s=R(1,9),e=R(2,7),z=P([-1,1]);const d=R(1,9);const a=s+d/10;const n=z*e;const sayi=a*10**n;const txt=n<0?'0,'+'0'.repeat(e-1)+String(s)+String(d):String(s)+String(d)+'0'.repeat(e-1);const v=Math.round((a+n)*10)/10;return SN(v,[a-n,n,a,Math.round((a*10+n)*10)/10],'m5',2,`${txt} sayısı a · 10<sup>n</sup> (1 ≤ a < 10) biçiminde yazıldığında a + n toplamı kaçtır?`,`${txt} = ${fmt(a)} · 10<sup>${fmt(n)}</sup> ⇒ a + n = ${fmt(a)} + (${fmt(n)}) = <b>${fmt(v)}</b>.`)},
 m5i:()=>{const t=P([[2,3,4,5],[2,5,3,4],[3,2,4,3]]);const e=R(2,8);const A=[['a',2,3*e],['b',3,2*e],['c',5,e]];const v6=x=>x[1]**(x[2]/e*1);// compare via e-th root: 2^3=8,3^2=9,5
  const S2=A.map(x=>[x[0],x[1]**(x[2]/e)]).sort((p,q)=>p[1]-q[1]).map(x=>x[0]).join(' < ');const L=['a < b < c','a < c < b','b < a < c','b < c < a','c < a < b','c < b < a'].filter(x=>x!==S2);return S(S2,L.slice(0,4),'m5',2,`a = ${u(2,3*e)}, b = ${u(3,2*e)}, c = ${u(5,e)} olduğuna göre aşağıdakilerden hangisi doğrudur?`,`Hepsi ${e}. kuvvete çevrilir: a = 8<sup>${e}</sup>, b = 9<sup>${e}</sup>, c = 5<sup>${e}</sup> ⇒ <b>${S2}</b>.`)},
 m5j:()=>{const a=R(2,5),b=R(2,5),c=R(-3,-1);const v=a**b*Math.pow(2,c)*0+a**b;const k=P([2,3,4]);const val=(1/k)**c+1;return SN(Math.round(val),[k**(-c)-1,k**(-c)*-1+1,1/k**(-c)+1,k*(-c)+1],'m5',1,`(1/${k})<sup>${c}</sup> + ${a}<sup>0</sup> işleminin sonucu kaçtır?`,`(1/${k})<sup>${c}</sup> = ${k}<sup>${-c}</sup> = ${k**(-c)}; ${a}⁰ = 1 ⇒ <b>${k**(-c)+1}</b>.`)},
 m5k:()=>{const n=P([11,21,31,41,51,61,71,81,99,100,150,201]);const v=n%2?-1:0;return SN(v,[1,n,-n,v===0?-1:0],'m5',3,`(−1)¹ + (−1)² + … + (−1)<sup>${n}</sup> toplamı kaçtır?`,`Ardışık iki terim (−1 + 1) = 0. ${n%2?'Tek sayıda terim var; son terim −1 kalır':'Çift sayıda terim var; hepsi sadeleşir'} ⇒ <b>${v}</b>.`)}
});
})();
