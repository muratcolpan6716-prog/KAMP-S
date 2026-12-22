// Matematik m22 — İkinci Dereceden Denklemler ve Eşitsizlikler. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;const t=c=>c===0?'':(c<0?' − ':' + ')+Math.abs(c);const kar=(a,b,c)=>`${a===1?'':a===-1?'−':a}x²${b===0?'':(b<0?' − ':' + ')+(Math.abs(b)===1?'':Math.abs(b))+'x'}${t(c)}`;
TBILGI.push(
['m22','ax² + bx + c = 0 (a ≠ 0) biçimindeki denklemlere [[ikinci dereceden]] bir bilinmeyenli denklem denir.',['birinci dereceden','üçüncü dereceden','üstel'],['ikinci dereceden']],
['m22','Diskriminant [[Δ = b² − 4ac]] ifadesidir.',['Δ = b² + 4ac','Δ = 4ac − b²','Δ = b − 4ac'],['b²−4ac']],
['m22','Δ > 0 ise denklemin [[iki farklı gerçek kökü]] vardır.',['gerçek kökü yoktur','çakışık iki kökü vardır','tek kökü vardır'],['iki gerçek kök']],
['m22','Δ = 0 ise denklemin [[eşit (çakışık) iki gerçek kökü]] vardır.',['iki farklı kökü','hiç kökü','üç kökü'],['çift katlı kök']],
['m22','Δ < 0 ise denklemin gerçek sayılarda [[çözümü yoktur]].',['iki çözümü vardır','tek çözümü vardır','sonsuz çözümü vardır'],['kökü yoktur']],
['m22','Kökler [[x = (−b ± √Δ)/(2a)]] formülüyle bulunur.',['x = (b ± √Δ)/(2a)','x = (−b ± Δ)/(2a)','x = (−b ± √Δ)/a'],['kök formülü']],
['m22','Kökler toplamı x₁ + x₂ = [[−b/a]]dır.',['b/a','c/a','−c/a'],['−b/a']],
['m22','Kökler çarpımı x₁ · x₂ = [[c/a]]dır.',['−c/a','b/a','−b/a'],['c/a']],
['m22','|x₁ − x₂| = [[√Δ/|a|]] eşitliği vardır.',['Δ/a','√Δ·a','b/√Δ'],['kök farkı']],
['m22','x₁² + x₂² = (x₁ + x₂)² − [[2x₁x₂]] eşitliği ile hesaplanır.',['x₁x₂','4x₁x₂','(x₁x₂)²'],['iki kat çarpım']],
['m22','1/x₁ + 1/x₂ = [[(x₁ + x₂)/(x₁x₂)]] olur.',['x₁x₂/(x₁ + x₂)','x₁ + x₂','1/(x₁x₂)'],['toplam bölü çarpım']],
['m22','Kökleri x₁ ve x₂ olan denklem x² − (x₁ + x₂)x + [[x₁x₂]] = 0 biçiminde kurulur.',['x₁ + x₂','−x₁x₂','2x₁x₂'],['kökler çarpımı']],
['m22','Kökler çarpımı negatif ise kökler [[ters işaretlidir]].',['aynı işaretlidir','sıfırdır','eşittir'],['zıt işaretli']],
['m22','Kökler simetrikse (x₁ = −x₂) kökler toplamı [[0]] olur, yani b = 0’dır.',['1','c','a'],['sıfır']],
['m22','Bir kökü diğerinin çarpmaya göre tersi ise kökler çarpımı [[1]]dir, yani a = c’dir.',['0','−1','b'],['bir']],
['m22','ax² + bx + c ifadesinin işareti, kökler dışında [[a ile aynı]] işaretlidir.',['a ile ters','c ile aynı','b ile aynı'],['baş katsayı ile aynı']],
['m22','ax² + bx + c ifadesinin işareti kökler arasında [[a ile ters]] işaretlidir.',['a ile aynı','her zaman pozitif','her zaman negatif'],['baş katsayıya zıt']],
['m22','Δ < 0 ise ax² + bx + c ifadesi her x için [[a ile aynı]] işaretlidir.',['a ile ters','sıfır','b ile aynı'],['baş katsayı işaretinde']],
['m22','Her x için ax² + bx + c > 0 olması için a > 0 ve [[Δ < 0]] olmalıdır.',['Δ > 0','Δ = 0','a < 0'],['diskriminant negatif']],
['m22','Her x için ax² + bx + c < 0 olması için a < 0 ve [[Δ < 0]] olmalıdır.',['Δ > 0','a > 0','c > 0'],['diskriminant negatif']],
['m22','Çarpım ya da bölüm biçimindeki eşitsizliklerde [[işaret tablosu]] kullanılır.',['sayı doğrusu kullanılmaz','grafik zorunludur','yalnız deneme yapılır'],['tablo']],
['m22','İşaret tablosunda çift katlı köklerde işaret [[değişmez]].',['değişir','sıfırlanır','iki kez değişir'],['aynı kalır']],
['m22','İşaret tablosunda tek katlı köklerde işaret [[değişir]].',['değişmez','sabit kalır','pozitif olur'],['döner']],
['m22','Bölüm biçimindeki eşitsizliklerde paydayı sıfır yapan değerler çözüm kümesine [[alınmaz]].',['her zaman alınır','yalnız ≥ için alınır','yalnız ≤ için alınır'],['dahil edilmez']],
['m22','Eşitsizlik sistemlerinde çözüm kümesi, her eşitsizliğin çözüm kümesinin [[kesişimidir]].',['birleşimidir','farkıdır','tümleyenidir'],['ortak kısmıdır']],
['m22','x⁴ − 5x² + 4 = 0 gibi denklemler x² = t [[değişken değiştirmesiyle]] ikinci dereceye indirgenir.',['türev alınarak','grafik çizilerek','kök alınarak'],['yeni değişken']],
['m22','Köklerinden biri bilinen denklemde bu kök denklemde yerine yazılırsa denklemi [[sağlar]].',['sağlamaz','sıfır yapmaz','iki katına çıkarır'],['doğrular']],
['m22','x² < k (k > 0) eşitsizliğinin çözüm kümesi [[(−√k, √k)]] aralığıdır.',['(√k, ∞)','(−∞, −√k)','R'],['−√k ile √k arası']],
['m22','İkinci dereceden denklemle çözülen problemlerde negatif çıkan uzunluk, yaş gibi değerler [[atılır]].',['alınır','iki katına çıkarılır','mutlak değeri alınır'],['geçersiz sayılır']],
['m22','ax² + bx + c = 0 denkleminde a + b + c = 0 ise köklerden biri [[1]]dir.',['−1','0','c'],['bir']]
);
const it=(ks,isr)=>{const b=['−∞',...ks.map(String),'+∞'];return SK.tablo(['x',...isr.map((_,i)=>b[i]+' ile '+b[i+1])],[['f(x)',...isr]])};
TSORU.push(
['m22',5,'x² − 7x + 10 = 0 denkleminin kökleri toplamı ile kökleri çarpımının toplamı kaçtır?',['3','10','12','17','20'],3,'Toplam 7, çarpım 10 ⇒ 17.',17],
['m22',5,'2x² − 5x + m = 0 denkleminin köklerinden biri 3 olduğuna göre m kaçtır?',['−6','−3','3','6','9'],1,'2·9 − 15 + m = 0 ⇒ m = −3.',-3],
['m22',5,'x² − 4x + k = 0 denkleminin eşit iki kökü olduğuna göre k kaçtır?',['−4','2','4','8','16'],2,'Δ = 16 − 4k = 0 ⇒ k = 4.',4],
['m22',6,'x² + 6x − 16 < 0 eşitsizliğini sağlayan kaç tane tam sayı vardır?',['7','8','9','10','11'],2,'(x + 8)(x − 2) < 0 ⇒ −8 < x < 2 ⇒ −7, …, 1 ⇒ 9 tam sayı.',9],
['m22',6,'Kökleri 2 ve −5 olan ve x²’nin katsayısı 1 olan ikinci dereceden denklem hangisidir?',['x² + 3x − 10 = 0','x² − 3x − 10 = 0','x² + 3x + 10 = 0','x² − 7x + 10 = 0','x² + 7x − 10 = 0'],0,'Toplam −3, çarpım −10 ⇒ x² + 3x − 10 = 0.'],
['m22',6,'x² − 5x + 3 = 0 denkleminin kökleri x₁ ve x₂ olduğuna göre x₁² + x₂² kaçtır?',['13','16','19','22','25'],2,'25 − 2·3 = 19.',19],
['m22',7,'x⁴ − 10x² + 9 = 0 denkleminin gerçek köklerinin çarpımı kaçtır?',['−9','−3','1','3','9'],4,'x² = 1 ya da 9 ⇒ x = ±1, ±3 ⇒ çarpım (1)(−1)(3)(−3) = 9.',9],
['m22',7,'(x − 3)/(x + 2) ≤ 0 eşitsizliğinin çözüm kümesi hangisidir?',['(−2, 3]','[−2, 3]','[−2, 3)','(−∞, −2) ∪ [3, ∞)','(−2, 3)'],0,'Kökler −2 (payda, alınmaz) ve 3 (alınır); arada negatif ⇒ (−2, 3].'],
['m22',8,'mx² − 4x + m − 3 = 0 denkleminin kökleri çarpımının 1/2 olması için m kaçtır?',['2','3','4','6','8'],3,'(m − 3)/m = 1/2 ⇒ 2m − 6 = m ⇒ m = 6.',6],
['m22',8,'Her x gerçek sayısı için x² − 2mx + 9 > 0 olduğuna göre m’nin alabileceği kaç tam sayı değeri vardır?',['3','4','5','6','7'],2,'Δ = 4m² − 36 < 0 ⇒ −3 < m < 3 ⇒ 5 tam sayı.',5],
['m22',8,'Aşağıdaki tabloda f(x) = (x + 1)(x − 2)²(4 − x) ifadesinin işaret tablosu eksik verilmiştir.'+it([-1,2,4],['−','+','?','−'])+'Buna göre f(x) ≥ 0 eşitsizliğini sağlayan tam sayıların toplamı kaçtır?',['5','7','9','10','12'],2,'x = 2 çift katlı kök olduğundan işaret değişmez: 2 ile 4 arasında da +. Çözüm [−1, 4] ⇒ −1 + 0 + 1 + 2 + 3 + 4 = 9.',9],
['m22',8,'Ardışık iki pozitif tek sayının çarpımı 143’tür. Bu sayıların toplamı kaçtır?',['20','22','24','26','28'],2,'x(x + 2) = 143 ⇒ x² + 2x − 143 = 0 ⇒ x = 11 ⇒ 11 + 13 = 24.',24],
['m22',9,'x² − (m + 1)x + 2m − 2 = 0 denkleminin kökleri x₁ ve x₂’dir. x₁ + x₂ = x₁·x₂ olduğuna göre m kaçtır?',['1','2','3','4','5'],2,'m + 1 = 2m − 2 ⇒ m = 3.',3],
['m22',9,'x² − 8x + c = 0 denkleminin kökleri arasındaki fark 2 olduğuna göre c kaçtır?',['12','14','15','16','18'],2,'Kökler 4 ± 1 ⇒ 3 ve 5 ⇒ c = 15.',15],
['m22',9,'Bir kenarı diğerinden 3 cm uzun olan dikdörtgenin alanı 40 cm² olduğuna göre çevresi kaç cm’dir?',['22','24','26','28','30'],2,'x(x + 3) = 40 ⇒ x = 5 ⇒ kenarlar 5 ve 8 ⇒ çevre 26.',26],
['m22',9,'{ x² − 9 ≤ 0 ; x² − 2x > 0 } eşitsizlik sisteminin çözüm kümesindeki tam sayıların toplamı kaçtır?',['−6','−3','0','3','6'],1,'Birinci: [−3, 3]; ikinci: x < 0 ya da x > 2. Kesişim [−3, 0) ∪ (2, 3] ⇒ −3, −2, −1, 3 ⇒ toplam −3.',-3],
['m22',10,'x² − 2x − 4 = 0 denkleminin kökleri a ve b olduğuna göre kökleri a + 1 ve b + 1 olan denklem hangisidir?',['x² − 4x − 1 = 0','x² − 4x + 1 = 0','x² + 4x − 1 = 0','x² − 2x − 1 = 0','x² − 4x − 3 = 0'],0,'Toplam (a + b) + 2 = 4; çarpım ab + (a + b) + 1 = −4 + 2 + 1 = −1 ⇒ x² − 4x − 1 = 0.'],
['m22',10,'(x² − 4)(x − 5)/(x² + 1) < 0 eşitsizliğini sağlayan pozitif tam sayıların sayısı kaçtır?',['1','2','3','4','5'],1,'Payda her zaman pozitif. Kökler −2, 2, 5. x > 5’te +; (2, 5)’te −; (−2, 2)’de +; x < −2’de −. Pozitif tam sayılar: 3 ve 4 ⇒ 2 tane.',2],
['m22',10,'Bir otobüs firması 120 km’lik yolu her zamankinden 10 km/sa hızlı giderek 1 saat erken tamamlıyor. Otobüsün her zamanki hızı kaç km/sa’tir?',['20','30','40','50','60'],1,'120/v − 120/(v + 10) = 1 ⇒ v² + 10v − 1200 = 0 ⇒ v = 30.',30]
);
OZET.push(['m22','İkinci Dereceden Denklemler ve Eşitsizlikler',[
 'ax² + bx + c = 0; Δ = b² − 4ac. Δ > 0 iki farklı, Δ = 0 çakışık, Δ < 0 gerçek kök yok.',
 'Kök formülü (−b ± √Δ)/(2a). a + b + c = 0 ise bir kök 1.',
 'Kökler toplamı −b/a, çarpımı c/a, farkı √Δ/|a|. x₁² + x₂² = T² − 2Ç; 1/x₁ + 1/x₂ = T/Ç.',
 'Kökleri bilinen denklem: x² − Tx + Ç = 0.',
 'İşaret: kökler dışında a’nın işareti, kökler arasında tersi. Δ < 0 ise her yerde a’nın işareti.',
 'Her x için pozitif: a > 0, Δ < 0. Her x için negatif: a < 0, Δ < 0.',
 'İşaret tablosu: tek katlı kökte işaret değişir, çift katlıda değişmez; payda kökleri çözüme girmez. Sistemlerde kesişim alınır.'],
 'Problemlerde negatif çıkan kökü (uzunluk, hız, yaş) atmayı unutma.',
 [[SK.sayiDogrusu({aralik:[-4,5],tara:[[-2,3,false,false]],isaret:[[-2,'−2'],[3,'3']]}),'(x + 2)(x − 3) < 0 ⇒ çözüm −2 ile 3 arası']]]);
GEN.ekle({
 m22a:()=>{const x1=R(-6,7),x2=R(-6,7),a=P([1,1,2]);const T=x1+x2,C=x1*x2;return SN(T+C,[T-C,C-T,T*C,-T+C].filter(v=>v!==T+C),'m22',1,`${kar(a,-a*T,a*C)} = 0 denkleminin kökleri toplamı ile kökleri çarpımının toplamı kaçtır?`,`Toplam −b/a = ${T}, çarpım c/a = ${C} ⇒ <b>${T+C}</b>.`)},
 m22b:()=>{const a=P([1,2,3]),b=R(-7,7),r=R(-4,4);const m=-(a*r*r+b*r);return SN(m,[-m,m+r,a*r*r,m-1],'m22',1,`${kar(a,b,0)} + m = 0 denkleminin köklerinden biri ${r} olduğuna göre m kaçtır?`.replace(' + 0',''),`x = ${r} yazılır: ${a*r*r} ${b*r<0?'− '+(-b*r):'+ '+b*r} + m = 0 ⇒ m = <b>${m}</b>.`)},
 m22c:()=>{const p=R(-8,3),q=p+R(2,10);const n=q-p-1;return SN(n,[n+2,n+1,q-p,n-1],'m22',2,`${kar(1,-(p+q),p*q)} < 0 eşitsizliğini sağlayan kaç tane tam sayı vardır?`,`(x ${p<0?'+ '+(-p):'− '+p})(x ${q<0?'+ '+(-q):'− '+q}) < 0 ⇒ ${p} < x < ${q} ⇒ <b>${n}</b> tam sayı.`.replace(/\(x − 0\)/g,'x'))},
 m22d:()=>{const x1=R(-5,5),x2=R(-5,5);const T=x1+x2,C=x1*x2;const d=kar(1,-T,C)+' = 0';return S(d,[kar(1,T,C)+' = 0',kar(1,-T,-C)+' = 0',kar(1,T,-C)+' = 0',kar(1,-C,T)+' = 0'].filter(x=>x!==d),'m22',1,`Kökleri ${x1} ve ${x2} olan ve x²’nin katsayısı 1 olan ikinci dereceden denklem hangisidir?`,`Toplam ${T}, çarpım ${C} ⇒ <b>${d}</b>.`)},
 m22e:()=>{const T=R(-8,8),C=R(-8,8);const v=T*T-2*C;return SN(v,[T*T,T*T+2*C,T*T-C,v+2].filter(x=>x!==v),'m22',2,`${kar(1,-T,C)} = 0 denkleminin kökleri x₁ ve x₂ olduğuna göre x₁² + x₂² kaçtır?`,`(x₁ + x₂)² − 2x₁x₂ = ${T*T} − ${2*C} = <b>${v}</b>.`.replace('− -','+ '))},
 m22g:()=>{const r=R(1,8),m=R(2,12);const D=4*r*r,ints=2*r-1;// x^2 - 2 m x + r^2 ... not used
  const k=R(2,8);const n=2*k-1;return SN(n,[2*k+1,2*k,k,n-2],'m22',2,`Her x gerçek sayısı için x² − 2mx + ${k*k} > 0 olduğuna göre m’nin alabileceği kaç tam sayı değeri vardır?`,`Δ = 4m² − ${4*k*k} < 0 ⇒ −${k} < m < ${k} ⇒ <b>${n}</b> tam sayı.`)},
 m22h:()=>{const c=R(3,8),d=R(1,4);const r=R(-2,5);const x1=r-d,x2=r+d;return SN(x1*x2,[x1*x2+d,r*r,x1+x2,(x1*x2)+1],'m22',3,`x² ${2*r<0?'+ '+(-2*r):'− '+2*r}x + c = 0 denkleminin kökleri arasındaki fark ${2*d} olduğuna göre c kaçtır?`.replace('− 0x ',''),`Kökler ${r} ± ${d} ⇒ ${x1} ve ${x2} ⇒ c = <b>${x1*x2}</b>.`)},
 m22i:()=>{const x=R(3,14),d=R(1,6);const A=x*(x+d);return SN(2*(2*x+d),[2*x+d,4*x,A,2*(2*x+d)+2],'m22',2,`Bir kenarı diğerinden ${d} cm uzun olan dikdörtgenin alanı ${A} cm² olduğuna göre çevresi kaç cm’dir?`,`x(x + ${d}) = ${A} ⇒ x = ${x} ⇒ kenarlar ${x} ve ${x+d} ⇒ çevre <b>${2*(2*x+d)}</b>.`)},
 m22j:()=>{const T=R(-6,6),C=R(-8,8),k=R(1,3);// roots a+k,b+k: sum T+2k, prod C + kT + k^2
  const S2=T+2*k,P2=C+k*T+k*k;const d=kar(1,-S2,P2)+' = 0';return S(d,[kar(1,S2,P2)+' = 0',kar(1,-S2,-P2)+' = 0',kar(1,-S2,C+k*k)+' = 0',kar(1,-(T+k),P2)+' = 0'].filter((x,i,a)=>x!==d&&a.indexOf(x)===i),'m22',3,`${kar(1,-T,C)} = 0 denkleminin kökleri a ve b olduğuna göre kökleri a + ${k} ve b + ${k} olan denklem hangisidir?`,`Toplam ${T} + ${2*k} = ${S2}; çarpım ab + ${k}(a + b) + ${k*k} = ${P2} ⇒ <b>${d}</b>.`)},
 m22k:()=>{const v=P([20,30,40,50,60]),dv=P([10,20]);const T=P([2,3,4,6]);// D = v (v+dv) T / dv  integer?
  const D=v*(v+dv)*T/dv;if(!Number.isInteger(D)||D>800)return null;return SN(v,[v+dv,v-10,2*v,v+5],'m22',3,`Bir araç ${D} km’lik yolu her zamankinden ${dv} km/sa hızlı giderek ${T} saat erken tamamlıyor. Aracın her zamanki hızı kaç km/sa’tir?`,`${D}/v − ${D}/(v + ${dv}) = ${T} ⇒ v² + ${dv}v − ${D*dv/T} = 0 ⇒ v = <b>${v}</b> (negatif kök atılır).`)},
 m22l:()=>{const p=R(-6,0),q=R(1,7);const s=P([1,-1]);// (x-p)/(x-q) <= 0 -> [p,q) ; >=0 -> (-inf,p] U (q,inf)
  const d=`[${p}, ${q})`;return S(d,[`[${p}, ${q}]`,`(${p}, ${q})`,`(${p}, ${q}]`,`(−∞, ${p}] ∪ (${q}, ∞)`],'m22',2,`(x ${p<0?'+ '+(-p):p?'− '+p:''})/(x − ${q}) ≤ 0 eşitsizliğinin çözüm kümesi hangisidir?`.replace('(x )','x'),`Pay kökü ${p} alınır, payda kökü ${q} alınmaz; aralarında ifade negatif ⇒ <b>${d}</b>.`)}
});
})();
