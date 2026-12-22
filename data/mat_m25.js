// Matematik m25 — Binom Açılımı ve Pascal Üçgeni. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;const F=n=>n<=1?1:n*F(n-1);const C=(n,r)=>r<0||r>n?0:Math.round(F(n)/(F(r)*F(n-r)));const sp=n=>'<sup>'+n+'</sup>';
TBILGI.push(
['m25','(x + y)ⁿ açılımında [[n + 1]] terim vardır.',['n','n − 1','2n'],['n artı bir terim']],
['m25','(x + y)ⁿ açılımının genel terimi [[C(n, r)·xⁿ⁻ʳ·yʳ]] biçimindedir.',['C(n, r)·xʳ·yʳ','P(n, r)·xⁿ·yʳ','n·xⁿ⁻ʳ·yʳ'],['genel terim']],
['m25','(x + y)ⁿ açılımında her terimdeki x ve y üslerinin toplamı [[n]]dir.',['n + 1','2n','r'],['n']],
['m25','(x + y)ⁿ açılımındaki katsayılar toplamı [[2ⁿ]]dir.',['n²','n!','2n'],['iki üzeri n']],
['m25','Bir açılımın katsayılar toplamı, değişkenlerin yerine [[1]] yazılarak bulunur.',['0','−1','2'],['bir']],
['m25','Açılımın sabit terimi, değişken yerine [[0]] yazılarak bulunur (değişken paydada değilse).',['1','−1','n'],['sıfır']],
['m25','C(n, 0) + C(n, 1) + … + C(n, n) = [[2ⁿ]]dir.',['n!','2n','n²'],['iki üzeri n']],
['m25','Pascal üçgeninde her sayı, üstündeki iki sayının [[toplamına]] eşittir.',['çarpımına','farkına','ortalamasına'],['toplamı']],
['m25','Pascal üçgeninin n. satırı (0’dan başlayarak) [[(x + y)ⁿ]] açılımının katsayılarını verir.',['(x + y)ⁿ⁺¹','xⁿ + yⁿ','n!'],['n. kuvvetin katsayıları']],
['m25','Pascal üçgeninin satırları [[simetriktir]].',['artandır','azalandır','sabittir'],['iki yandan aynı']],
['m25','(x + y)⁴ açılımının katsayıları sırasıyla [[1, 4, 6, 4, 1]]dir.',['1, 3, 3, 1','1, 5, 10, 10, 5, 1','1, 4, 4, 1'],['14641']],
['m25','(x − y)ⁿ açılımında terimlerin işaretleri [[sırayla değişir]].',['hep pozitiftir','hep negatiftir','değişmez'],['+, −, + diye gider']],
['m25','(x − y)ⁿ açılımında katsayılar toplamı [[0]]dır (n ≥ 1).',['2ⁿ','1','−2ⁿ'],['sıfır']],
['m25','(x + y)ⁿ açılımında n çift ise [[ortadaki tek]] terim (n/2 + 1). terimdir.',['iki ortanca','son','ilk'],['orta terim']],
['m25','x’in azalan kuvvetlerine göre (x + y)ⁿ açılımında baştan (r + 1). terim [[C(n, r)xⁿ⁻ʳyʳ]]dir.',['C(n, r + 1)xʳyⁿ⁻ʳ','C(n, r)xʳyⁿ⁻ʳ','C(n − 1, r)xⁿyʳ'],['T(r+1)']],
['m25','(x + 1/x)ⁿ açılımında sabit terim için x’in üssünün [[sıfır]] olması gerekir.',['bir','n','eksi bir'],['0']],
['m25','(a + b)² = a² + 2ab + b² özdeşliği binom açılımının [[n = 2]] durumudur.',['n = 1','n = 3','n = 4'],['ikinci kuvvet']],
['m25','(a + b)³ = a³ + 3a²b + 3ab² + [[b³]]tür.',['3b³','b²','ab³'],['b küp']],
['m25','11⁴ = 14641 sayısının rakamları Pascal üçgeninin [[4.]] satırına karşılık gelir.',['3.','5.','2.'],['dördüncü']],
['m25','(x + y)ⁿ açılımında x’in azalan kuvvetlerine göre sondan (r + 1). terim, baştan [[(n − r + 1).]] terimdir.',['(r + 1).','(n + r).','(n − r).'],['n − r + 1']],
['m25','(x + y)ⁿ açılımında n tek ise ortada [[iki]] terim bulunur.',['bir','üç','hiç'],['2']],
['m25','(a + b + c)ⁿ açılımının katsayılar toplamı [[3ⁿ]]tür.',['2ⁿ','n³','3n'],['üç üzeri n']],
['m25','(x − y)ⁿ açılımında yʳ içeren terimin işareti r [[tek]] ise negatiftir.',['çift','sıfır','n’e eşit'],['tek sayı']],
['m25','Pascal üçgeninde bir satırdaki sayıların toplamı bir önceki satırın toplamının [[iki katıdır]].',['yarısıdır','karesidir','bir fazlasıdır'],['2 katı']],
['m25','C(n, 1) = C(n, n − 1) = [[n]] olduğundan Pascal üçgeninin ikinci köşegeni doğal sayılardır.',['1','n!','2ⁿ'],['n']],
['m25','(x + y)ⁿ açılımındaki katsayıların en büyüğü n çift ise [[C(n, n/2)]]dir.',['C(n, 1)','2ⁿ','n!'],['orta katsayı']],
['m25','(1 + x)ⁿ açılımında x’in katsayısı [[n]]dir.',['1','n²','2ⁿ'],['C(n,1)']],
['m25','(x + y)ⁿ açılımında tek sıradaki (1., 3., 5., …) terimlerin katsayıları toplamı [[2ⁿ⁻¹]]dir.',['2ⁿ','n','2ⁿ⁺¹'],['yarısı']],
['m25','(2x + 3y)ⁿ açılımının katsayılar toplamı [[5ⁿ]]tir.',['6ⁿ','2ⁿ','3ⁿ'],['beş üzeri n']],
['m25','Binom açılımı yaklaşık hesaplamada, örneğin (1,01)⁵ ≈ 1 + 5·0,01 biçiminde [[ilk terimler]] alınarak kullanılabilir.',['son terimler','yalnız ortadaki terim','katsayılar toplamı'],['baştaki terimler']]
);
const pas=n=>{let rows=[];for(let i=0;i<=n;i++){rows.push(Array.from({length:i+1},(_,j)=>C(i,j)))}const w=60+n*36,h=30+n*26;let s=`<svg viewBox="0 0 ${w} ${h+10}" style="max-width:${Math.min(320,w)}px;display:block;margin:6px auto">`;rows.forEach((r,i)=>r.forEach((v,j)=>{const x=w/2+(j-i/2)*36,y=22+i*26;s+=`<text x="${x}" y="${y}" font-size="14" text-anchor="middle" fill="#1e293b">${v}</text>`}));return s+'</svg>'};
TSORU.push(
['m25',5,'(x + 2)⁶ açılımında kaç terim vardır?',['5','6','7','8','12'],2,'n + 1 = 7.',7],
['m25',5,'(2x − 1)⁵ açılımındaki katsayılar toplamı kaçtır?',['−1','0','1','32','243'],2,'x = 1 ⇒ (2 − 1)⁵ = 1.',1],
['m25',5,'(x + y)⁵ açılımında x²y³ teriminin katsayısı kaçtır?',['5','6','10','15','20'],2,'C(5, 3) = 10.',10],
['m25',6,'(x − 3)⁴ açılımında sabit terim kaçtır?',['−81','−12','12','27','81'],4,'(−3)⁴ = 81.',81],
['m25',6,'C(7, 0) + C(7, 1) + … + C(7, 7) toplamı kaçtır?',['49','64','127','128','256'],3,'2⁷ = 128.',128],
['m25',6,'(x + 2y)⁴ açılımında x’in azalan kuvvetlerine göre baştan 3. terimin katsayısı kaçtır?',['6','12','16','24','32'],3,'T₃ = C(4, 2)x²(2y)² = 6·4 = 24.',24],
['m25',7,'(x² + 1/x)⁶ açılımında sabit terim kaçtır?',['6','15','20','30','60'],1,'Genel terim C(6, r)x¹²⁻²ʳx⁻ʳ ⇒ 12 − 3r = 0 ⇒ r = 4 ⇒ C(6, 4) = 15.',15],
['m25',7,'Aşağıda Pascal üçgeninin ilk satırları verilmiştir.'+pas(5)+'Buna göre (a + b)⁶ açılımında katsayısı en büyük olan terimin katsayısı kaçtır?',['10','15','20','30','35'],2,'6. satır: 1, 6, 15, 20, 15, 6, 1 ⇒ en büyük 20.',20],
['m25',8,'(3x − 2)⁴ açılımında x² teriminin katsayısı kaçtır?',['54','108','216','−216','−108'],2,'C(4, 2)(3x)²(−2)² = 6·9·4 = 216.',216],
['m25',8,'(x + a)⁵ açılımında x³ teriminin katsayısı 40 olduğuna göre a’nın pozitif değeri kaçtır?',['1','2','3','4','5'],1,'C(5, 2)a² = 10a² = 40 ⇒ a = 2.',2],
['m25',8,'(1 + x)ⁿ açılımında x² teriminin katsayısı 28 olduğuna göre n kaçtır?',['6','7','8','9','14'],2,'C(n, 2) = 28 ⇒ n(n − 1) = 56 ⇒ n = 8.',8],
['m25',8,'(x − 1/x)⁸ açılımının ortadaki teriminin katsayısı kaçtır?',['56','70','−70','−56','28'],1,'9 terim, ortanca 5. terim: C(8, 4)·(−1)⁴ = 70.',70],
['m25',9,'(2x² − 1/x)⁶ açılımında x³ teriminin katsayısı kaçtır?',['−240','−160','160','240','320'],1,'Genel terim C(6, r)(2x²)⁶⁻ʳ(−1/x)ʳ: üs 12 − 3r = 3 ⇒ r = 3 ⇒ C(6, 3)·2³·(−1)³ = 20·8·(−1) = −160.',-160],
['m25',9,'(x + y + 1)⁴ ifadesinin açılımındaki katsayılar toplamı kaçtır?',['16','27','64','81','256'],3,'x = y = 1 ⇒ 3⁴ = 81.',81],
['m25',9,'(1 + 2x)⁵ açılımında x³ ve x² terimlerinin katsayıları oranı (x³ katsayısı / x² katsayısı) kaçtır?',['1/2','1','3/2','2','4'],3,'x³ katsayısı C(5, 3)·2³ = 80, x² katsayısı C(5, 2)·2² = 40 ⇒ oran 2.',2],
['m25',9,'C(10, 3) + C(10, 4) toplamı aşağıdakilerden hangisine eşittir?',['C(11, 3)','C(11, 4)','C(10, 7)','C(20, 7)','C(11, 7)'],1,'Pascal özdeşliği: C(n, r) + C(n, r + 1) = C(n + 1, r + 1) ⇒ C(11, 4).'],
['m25',10,'(x − 2)⁷ açılımında katsayıları negatif olan terimlerin sayısı kaçtır?',['3','4','5','6','7'],1,'Terimler C(7, r)x⁷⁻ʳ(−2)ʳ; r tek iken negatif: r = 1, 3, 5, 7 ⇒ 4 terim.',4],
['m25',10,'(1,02)⁵ sayısının binom açılımıyla iki ondalık basamağa yuvarlanmış değeri kaçtır?',['1,08','1,10','1,11','1,12','1,20'],1,'1 + 5·0,02 + 10·0,0004 + … ≈ 1 + 0,1 + 0,004 = 1,104 ⇒ 1,10.',1.10],
['m25',10,'(x² + 2)ⁿ açılımında terimlerden biri a·x⁴ ve katsayılar toplamı 243 olduğuna göre a kaçtır?',['20','40','80','120','160'],2,'3ⁿ = 243 ⇒ n = 5. x⁴ için (x²)² ⇒ r = 3: C(5, 3)·2³ = 10·8 = 80.',80]
);
OZET.push(['m25','Binom Açılımı ve Pascal Üçgeni',[
 '(x + y)ⁿ: n + 1 terim; genel terim C(n, r)xⁿ⁻ʳyʳ; her terimde üsler toplamı n.',
 'Katsayılar toplamı: değişkenlere 1 yaz. Sabit terim: değişkene 0 yaz (değişken paydada ise üssü sıfır yapan r’yi bul).',
 'C(n, 0) + … + C(n, n) = 2ⁿ. (x − y)ⁿ’de işaretler sırayla değişir, katsayılar toplamı 0.',
 'Pascal üçgeni: her sayı üstündeki iki sayının toplamı; satırlar simetrik; n. satır (x + y)ⁿ katsayıları.',
 'n çift ise tek orta terim (n/2 + 1). terimdir; katsayılar ortada en büyüktür.',
 '(x + 1/x)ⁿ türünde sabit terim: x’in üssünü sıfıra eşitle.'],
 'İşaretli terimde (−a)ʳ çarpanını katsayıya katmayı unutma.',
 [[pas(4),'Pascal üçgeninin ilk beş satırı']]]);
GEN.ekle({
 m25a:()=>{const n=R(3,12);return SN(n+1,[n,n+2,2*n,2**Math.min(n,5)].filter(x=>x!==n+1),'m25',1,`(x ${P(['+','−'])} ${R(1,5)})${sp(n)} açılımında kaç terim vardır?`,`n + 1 = <b>${n+1}</b>.`)},
 m25b:()=>{const a=R(1,4),b=R(-4,4),n=R(2,6);if(!b)return null;const v=(a+b)**n;return SN(v,[(a-b)**n,b**n,2**n,a**n].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m25',1,`(${a===1?'':a}x ${b<0?'− '+(-b):'+ '+b})${sp(n)} açılımındaki katsayılar toplamı kaçtır?`,`x = 1 ⇒ (${a} ${b<0?'− '+(-b):'+ '+b})${sp(n)} = <b>${v}</b>.`)},
 m25c:()=>{const n=R(4,9),r=R(1,n-1);const v=C(n,r);return SN(v,[C(n,r-1)===v?C(n,r+1)||v+1:C(n,r-1),n*r,F(r),v+n].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'m25',1,`(x + y)${sp(n)} açılımında x${sp(n-r)}y${sp(r)} teriminin katsayısı kaçtır?`.replace(/<sup>1<\/sup>/g,''),`C(${n}, ${r}) = <b>${v}</b>.`)},
 m25d:()=>{const n=R(4,7),r=R(1,n-1),a=R(1,3),b=P([1,-1])*R(1,3);const v=C(n,r)*a**(n-r)*b**r;return SN(v,[C(n,r)*a**(n-r)*Math.abs(b)**r===v?-v:C(n,r)*a**(n-r)*Math.abs(b)**r,C(n,r),C(n,r)*a*b,v*2].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m25',2,`(${a===1?'':a}x ${b<0?'− '+(-b):'+ '+b})${sp(n)} açılımında x${sp(n-r)} teriminin katsayısı kaçtır?`.replace('<sup>1</sup>',''),`C(${n}, ${r})·${a}${sp(n-r)}·(${b})${sp(r)} = <b>${v}</b>.`)},
 m25e:()=>{const n=R(4,10);const v=2**n;return SN(v,[2*n,n*n,v-1,2**(n+1)].filter(x=>x!==v),'m25',1,`C(${n}, 0) + C(${n}, 1) + … + C(${n}, ${n}) toplamı kaçtır?`,`2${sp(n)} = <b>${v}</b>.`)},
 m25f:()=>{// (x^p + 1/x^q)^n constant term: p(n-r) - q r = 0 -> r = p n /(p+q)
  const p=P([1,2,3]),q=P([1,2]),n=R(3,12);const r=p*n/(p+q);if(!Number.isInteger(r))return null;const k=P([1,1,2]);const v=C(n,r)*k**(n-r);return SN(v,[C(n,r-1)*k**(n-r+1)||v+1,C(n,r),v*2,n*r].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'m25',3,`(${k===1?'':k}x${p>1?sp(p):''} + 1/x${q>1?sp(q):''})${sp(n)} açılımında sabit terim kaçtır?`,`Genel terim C(${n}, r)·${k===1?'':k+'^(n−r)·'}x^(${p}(${n} − r) − ${q}r). Üs 0 ⇒ r = ${r} ⇒ <b>${v}</b>.`)},
 m25g:()=>{const n=R(4,10);const T=Math.round((1+1/1)**0);const v=C(n,2);return SN(n,[n+1,n-1,2*n,v],'m25',2,`(1 + x)ⁿ açılımında x² teriminin katsayısı ${v} olduğuna göre n kaçtır?`,`C(n, 2) = ${v} ⇒ n(n − 1) = ${2*v} ⇒ n = <b>${n}</b>.`)},
 m25h:()=>{const n=R(3,7),r=R(1,n-1),a=R(1,4);const c=C(n,r)*a**r;return SN(a,[a+1,a*2,r,a+2],'m25',2,`(x + a)${sp(n)} açılımında x${sp(n-r)} teriminin katsayısı ${c} olduğuna göre a’nın pozitif değeri kaçtır?`.replace('<sup>1</sup>',''),`C(${n}, ${r})·a${sp(r)} = ${c} ⇒ a${sp(r)} = ${a**r} ⇒ a = <b>${a}</b>.`)},
 m25i:()=>{const k=R(2,4),n=R(2,5);const v=k**n;return SN(v,[2**n,k*n,n**k===v?v+1:n**k,v-1],'m25',2,`(${Array.from({length:k-1},(_,i)=>'xyzt'[i]).join(' + ')} + 1)${sp(n)} ifadesinin açılımındaki katsayılar toplamı kaçtır?`,`Tüm değişkenlere 1 ⇒ ${k}${sp(n)} = <b>${v}</b>.`)},
 m25j:()=>{const n=P([3,5,7,9]);const b=R(1,3);const v=(n+1)/2;return SN(v,[v+1,v-1,n,n+1],'m25',2,`(x − ${b})${sp(n)} açılımında katsayıları negatif olan terimlerin sayısı kaçtır?`,`r tek iken (−${b})ʳ negatif: r = 1, 3, …, ${n} ⇒ <b>${v}</b> terim.`)},
 m25k:()=>{const n=R(5,12),r=R(1,4);if(r+1>n)return null;const d=`C(${n+1}, ${r+1})`;return S(d,[`C(${n+1}, ${r})`,`C(${n}, ${r+2})`,`C(${2*n}, ${2*r+1})`,`C(${n+2}, ${r+1})`],'m25',2,`C(${n}, ${r}) + C(${n}, ${r+1}) toplamı aşağıdakilerden hangisine eşittir?`,`Pascal özdeşliği ⇒ <b>${d}</b>.`)}
});
})();
