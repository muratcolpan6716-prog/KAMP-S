// Geometri g15 — Çemberin Analitik İncelenmesi. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;
const t=(c,v)=>c===0?'':(c<0?' − ':' + ')+(Math.abs(c)===1&&v?'':Math.abs(c))+(v||'');
const std=(a,b,r2)=>`(x${a?t(-a):''})² + (y${b?t(-b):''})² = ${r2}`.replace('(x)²','x²').replace('(y)²','y²');
const gen=(a,b,r2)=>{const D=-2*a,E=-2*b,F=a*a+b*b-r2;return `x² + y²${t(D,'x')}${t(E,'y')}${t(F)} = 0`};
const cizC=(a,b,r,o)=>SK.grafik(Object.assign({aralik:[a-r-2,a+r+2,b-r-2,b+r+2],fonks:[{f:x=>Math.abs(x-a)<=r?b+Math.sqrt(r*r-(x-a)**2):NaN,ad:''},{f:x=>Math.abs(x-a)<=r?b-Math.sqrt(r*r-(x-a)**2):NaN,ad:''}],nokta:[[a,b,'M']]},o||{}));
TBILGI.push(
['g15','Merkezi M(a, b), yarıçapı r olan çemberin denklemi [[(x − a)² + (y − b)² = r²]]dir.',['(x + a)² + (y + b)² = r²','(x − a) + (y − b) = r','x² + y² = r'],['standart denklem']],
['g15','Merkezi orijin, yarıçapı r olan çemberin denklemi [[x² + y² = r²]]dir.',['x + y = r','x² − y² = r²','(x − r)² + y² = 0'],['merkezil çember']],
['g15','x² + y² + Dx + Ey + F = 0 çemberinin merkezi [[(−D/2, −E/2)]]dir.',['(D/2, E/2)','(−D, −E)','(D, E)'],['eksi D bölü 2']],
['g15','x² + y² + Dx + Ey + F = 0 çemberinin yarıçapı [[√(D² + E² − 4F)/2]]dir.',['√(D² + E² + 4F)/2','D² + E² − 4F','√(D + E − F)'],['yarıçap formülü']],
['g15','Genel denklemin çember belirtmesi için [[D² + E² − 4F > 0]] olmalıdır.',['D² + E² − 4F < 0','D + E = F','F > 0'],['pozitif koşul']],
['g15','Çember denkleminde x² ve y²’nin katsayıları [[eşit]] olmalı ve xy terimi bulunmamalıdır.',['farklı','zıt işaretli','sıfır'],['aynı']],
['g15','x eksenine teğet çemberde yarıçap, merkezin [[ordinatının mutlak değerine]] eşittir.',['apsisine','apsisinin karesine','orijine uzaklığına'],['|b|']],
['g15','y eksenine teğet çemberde yarıçap, merkezin [[apsisinin mutlak değerine]] eşittir.',['ordinatına','ordinatın karesine','x eksenine uzaklığına'],['|a|']],
['g15','Her iki eksene teğet çemberde merkez [[|a| = |b| = r]] koşulunu sağlar.',['a = 0','b = 0','a + b = r'],['eşit uzaklık']],
['g15','Bir noktanın çembere göre konumu, merkeze uzaklığın [[yarıçapla karşılaştırılmasıyla]] bulunur.',['çapla toplanmasıyla','eğimle','alanla'],['r ile kıyas']],
['g15','Noktanın merkeze uzaklığı r’den küçükse nokta çemberin [[içindedir]].',['dışındadır','üzerindedir','merkezindedir'],['iç bölgede']],
['g15','Doğrunun merkeze uzaklığı d, yarıçap r olmak üzere d < r ise doğru çemberi [[iki noktada keser]].',['teğettir','kesmez','bir noktada keser'],['kesen']],
['g15','d = r ise doğru çembere [[teğettir]].',['keser','kesmez','paraleldir'],['teğet']],
['g15','d > r ise doğru çemberi [[kesmez]].',['keser','teğettir','ortalar'],['dışından geçer']],
['g15','Doğru ile çemberin ortak noktaları denklemlerin [[ortak çözümüyle]] bulunur.',['farkıyla','türeviyle','toplamıyla'],['sistem çözümü']],
['g15','Ortak çözümde elde edilen ikinci dereceden denklemin Δ’sı sıfırsa doğru [[teğettir]].',['keser','kesmez','merkezden geçer'],['teğet']],
['g15','Çember üzerindeki (x₁, y₁) noktasındaki teğet, bu noktayı merkeze birleştiren yarıçapa [[diktir]].',['paraleldir','eşittir','çakışıktır'],['dik']],
['g15','x² + y² = r² çemberine (x₁, y₁) noktasında teğet olan doğru [[x₁x + y₁y = r²]]dir.',['x₁x − y₁y = r²','x + y = r','x₁ + y₁ = r'],['teğet denklemi']],
['g15','İki çemberin merkezleri arası uzaklık yarıçaplar toplamına eşitse çemberler [[dıştan teğettir]].',['içten teğettir','kesişir','ayrıktır'],['dıştan teğet']],
['g15','Merkezler arası uzaklık yarıçaplar farkına eşitse çemberler [[içten teğettir]].',['dıştan teğettir','kesişir','ayrıktır'],['içten teğet']],
['g15','|r₁ − r₂| < d < r₁ + r₂ ise iki çember [[iki noktada kesişir]].',['teğettir','ayrıktır','iç içedir'],['kesişir']],
['g15','d > r₁ + r₂ ise iki çember [[dışarıdan ayrıktır]] (ortak noktası yoktur).',['kesişir','teğettir','iç içedir'],['ayrık']],
['g15','Çemberin bir çapının uçları verilirse merkez bu uçların [[orta noktasıdır]].',['herhangi biridir','toplamıdır','farkıdır'],['orta nokta']],
['g15','Merkezden kirişe indirilen dikme kirişi [[ortalar]]; bu, kiriş uzunluğu hesabında kullanılır.',['kesmez','üçe böler','paralel geçer'],['iki eş parçaya ayırır']],
['g15','Doğru çemberi kesiyorsa kiriş uzunluğu [[2√(r² − d²)]]dir.',['√(r² − d²)','2(r − d)','r + d'],['iki kök r² − d²']],
['g15','Dıştaki P(x₀, y₀) noktasından çizilen teğet uzunluğunun karesi, x₀ ve y₀ değerleri çemberin [[genel denklemine]] yazılarak bulunur.',['merkezine','yarıçapına','eğimine'],['denklemde yerine konarak']],
['g15','x² + y² = 25 çemberinin yarıçapı [[5]]tir.',['25','10','√5'],['beş']],
['g15','(x − 2)² + (y + 3)² = 16 çemberinin merkezi [[(2, −3)]]tür.',['(−2, 3)','(2, 3)','(−2, −3)'],['(2,−3)']],
['g15','Çemberin üzerindeki noktaların merkeze uzaklığı [[yarıçapa eşittir]].',['çapa eşittir','sıfırdır','değişkendir'],['r']],
['g15','Bir çember denklemi bulunurken genellikle [[merkez ve yarıçap]] belirlenir.',['yalnız merkez','yalnız bir nokta','eğim'],['M ve r']]
);
TSORU.push(
['g15',5,'Merkezi M(3, −2) ve yarıçapı 5 olan çemberin denklemi hangisidir?',['(x − 3)² + (y + 2)² = 25','(x + 3)² + (y − 2)² = 25','(x − 3)² + (y + 2)² = 5','(x − 3)² + (y − 2)² = 25','x² + y² = 25'],0,'(x − a)² + (y − b)² = r².'],
['g15',5,'x² + y² − 6x + 8y = 0 çemberinin yarıçapı kaçtır?',['3','4','5','7','25'],2,'Merkez (3, −4), r = √(9 + 16) = 5.',5],
['g15',5,'(x + 1)² + (y − 4)² = 9 çemberinin merkezinin koordinatları toplamı kaçtır?',['−5','−3','3','5','9'],2,'Merkez (−1, 4) ⇒ 3.',3],
['g15',6,'Merkezi (4, −3) olan ve x eksenine teğet olan çemberin yarıçapı kaçtır?',['3','4','5','7','12'],0,'r = |b| = 3.',3],
['g15',6,'Çapının uçları A(−2, 1) ve B(6, 7) olan çemberin yarıçapı kaçtır?',['3','4','5','8','10'],2,'AB = 10 ⇒ r = 5.',5],
['g15',6,'x² + y² + 4x − 2y + k = 0 denklemi bir çember belirttiğine göre k’nin alabileceği en büyük tam sayı değeri kaçtır?',['3','4','5','6','20'],1,'r² = 4 + 1 − k > 0 ⇒ k < 5 ⇒ en büyük tam sayı 4.',4],
['g15',7,'(5, 1) noktasının (x − 2)² + (y + 3)² = 16 çemberine göre konumu hangisidir?',['Çemberin içindedir','Çemberin üzerindedir','Çemberin dışındadır','Merkezdedir','Belirlenemez'],2,'Merkeze uzaklık √(9 + 16) = 5 > 4 ⇒ dışında.'],
['g15',7,'Merkezi orijin olan ve 3x + 4y − 20 = 0 doğrusuna teğet olan çemberin yarıçapı kaçtır?',['2','3','4','5','20'],2,'d = 20/5 = 4.',4],
['g15',8,'x² + y² = 25 çemberine (3, 4) noktasından çizilen teğetin denklemi hangisidir?',['3x + 4y = 25','4x + 3y = 25','3x − 4y = 25','x + y = 7','3x + 4y = 5'],0,'x₁x + y₁y = r² ⇒ 3x + 4y = 25.'],
['g15',8,'x² + y² = 10 çemberi ile y = x + 2 doğrusunun kesim noktalarının apsisleri toplamı kaçtır?',['−4','−2','0','2','4'],1,'x² + (x + 2)² = 10 ⇒ 2x² + 4x − 6 = 0 ⇒ toplam −2.',-2],
['g15',8,'Merkezleri (0, 0) ve (6, 8) olan, yarıçapları 3 ve 7 olan iki çemberin birbirine göre durumu nedir?',['Dıştan teğet','İçten teğet','İki noktada kesişir','Ayrık','Çakışık'],0,'d = 10 = 3 + 7 ⇒ dıştan teğet.'],
['g15',8,'Merkezi (2, 1) olan ve (5, 5) noktasından geçen çemberin denklemi hangisidir?',['(x − 2)² + (y − 1)² = 25','(x − 2)² + (y − 1)² = 5','(x + 2)² + (y + 1)² = 25','(x − 5)² + (y − 5)² = 25','x² + y² = 50'],0,'r² = 9 + 16 = 25.'],
['g15',9,'x² + y² = 25 çemberinin y = 3 doğrusu üzerinde ayırdığı kirişin uzunluğu kaçtır?',['4','6','8','10','12'],2,'d = 3, r = 5 ⇒ 2√(25 − 9) = 8.',8],
['g15',9,'(x − 1)² + (y − 2)² = 4 çemberine dışındaki P(5, 5) noktasından çizilen teğet parçasının uzunluğu kaçtır?',['√17','√21','5','√29','√33'],1,'Merkeze uzaklık 5 ⇒ √(25 − 4) = √21.'],
['g15',9,'Her iki eksene de teğet olan ve merkezi 2x − y − 3 = 0 doğrusu üzerinde bulunan, merkezi I. bölgede olan çemberin yarıçapı kaçtır?',['1','2','3','4','5'],2,'Merkez (r, r) ⇒ 2r − r − 3 = 0 ⇒ r = 3.',3],
['g15',9,'y = mx doğrusu x² + y² − 10x + 16 = 0 çemberine teğet olduğuna göre m’nin pozitif değeri kaçtır?',['1/2','3/4','1','4/3','2'],1,'Merkez (5, 0), r = 3 ⇒ |5m|/√(m² + 1) = 3 ⇒ 16m² = 9 ⇒ m = 3/4.',3/4],
['g15',10,'x² + y² − 4x − 6y + 9 = 0 çemberi üzerindeki bir noktanın orijine uzaklığının alabileceği en büyük değer kaçtır?',['√13','√13 + 2','√13 + 3','5','6'],1,'Merkez (2, 3), r = 2 ⇒ en büyük uzaklık √13 + 2.'],
['g15',10,'İki çemberin denklemleri x² + y² = 16 ve (x − 5)² + y² = 9’dur. Ortak kirişin bulunduğu doğrunun denklemi hangisidir?',['x = 3,2','x = 2,5','y = 3,2','x = 4','x = 5'],0,'Denklemler çıkarılır: 10x − 25 = 7 ⇒ x = 3,2.'],
['g15',10,'Merkezi (3, 4) olan bir çember orijinden geçiyor. Bu çemberin x eksenini kestiği diğer noktanın apsisi kaçtır?',['3','4','5','6','8'],3,'r = 5; y = 0 ⇒ (x − 3)² + 16 = 25 ⇒ x = 0 ya da 6 ⇒ 6.',6]
);
OZET.push(['g15','Çemberin Analitik İncelenmesi',[
 'Standart: (x − a)² + (y − b)² = r². Genel: x² + y² + Dx + Ey + F = 0; merkez (−D/2, −E/2), r = √(D² + E² − 4F)/2 (pozitif olmalı).',
 'Teğetlik: x eksenine teğet ⇒ r = |b|; y eksenine teğet ⇒ r = |a|; iki eksene ⇒ |a| = |b| = r.',
 'Nokta konumu: merkeze uzaklık < r iç, = r üzerinde, > r dış.',
 'Doğru–çember: merkezin doğruya uzaklığı d; d < r keser, d = r teğet, d > r kesmez. Kiriş 2√(r² − d²).',
 'Teğet: x² + y² = r²’ye (x₁, y₁)’de teğet x₁x + y₁y = r². Dış noktadan teğet uzunluğu √(PM² − r²).',
 'İki çember: d = r₁ + r₂ dıştan teğet; d = |r₁ − r₂| içten teğet; arada kesişir. Ortak kiriş: denklemleri çıkar.'],
 'Genel denklemden merkez ve yarıçapı bulmak için tam kareye tamamla.',
 [[cizC(2,1,3,{nokta:[[2,1,'M(a, b)'],[5,1,'']]}),'(x − a)² + (y − b)² = r²']]]);
GEN.ekle({
 g15a:()=>{const a=R(-5,5),b=R(-5,5),r=R(1,8);const d=std(a,b,r*r);return S(d,[std(-a,-b,r*r),std(a,b,r),std(b,a,r*r)===d?std(a,-b,r*r):std(b,a,r*r),std(a,-b||1,r*r)].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i),'g15',1,`Merkezi M(${a}, ${b}) ve yarıçapı ${r} olan çemberin denklemi hangisidir?`,`(x − a)² + (y − b)² = r² ⇒ <b>${d}</b>.`)},
 g15b:()=>{const [p,q,r]=P([[3,4,5],[6,8,10],[5,12,13],[4,3,5],[8,6,10],[12,5,13]]);const a=P([1,-1])*p,b=P([1,-1])*q;const ask=P(['r','toplam']);const v=ask==='r'?r:a+b;return SN(v,[ask==='r'?r*r:a-b,r+1,-v||v+2,p+q].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g15',1,`${gen(a,b,r*r)} çemberinin ${ask==='r'?'yarıçapı':'merkezinin koordinatları toplamı'} kaçtır?`,ask==='r'?`Merkez (${a}, ${b}), F = 0 ⇒ r = √(${a*a} + ${b*b}) = <b>${r}</b>.`:`Merkez (−D/2, −E/2) = (${a}, ${b}) ⇒ <b>${a+b}</b>.`)},
 g15c:()=>{const a=R(-8,8),b=R(-8,8);if(!a||!b)return null;const eks=P(['x','y']);const v=eks==='x'?Math.abs(b):Math.abs(a);return SN(v,[eks==='x'?Math.abs(a):Math.abs(b),Math.round(Math.sqrt(a*a+b*b)),v+1,a*a+b*b].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g15',1,`Merkezi (${a}, ${b}) olan ve ${eks} eksenine teğet olan çemberin yarıçapı kaçtır?`,`${eks} eksenine teğet ⇒ r = |${eks==='x'?'b':'a'}| = <b>${v}</b>.`)},
 g15d:()=>{const [p,q,r]=P([[3,4,5],[6,8,10],[5,12,13],[8,6,10],[12,5,13]]);const ax=R(-5,5),ay=R(-5,5);return SN(r/2,[r,r/2+1,r*r/4,p+q].filter((x,i,a)=>x!==r/2&&a.indexOf(x)===i),'g15',1,`Çapının uçları A(${ax}, ${ay}) ve B(${ax+p}, ${ay+q}) olan çemberin yarıçapı kaçtır?`,`AB = ${r} ⇒ <b>r = ${fmt(r/2)}</b>.`)},
 g15e:()=>{const a=R(-5,5),b=R(-5,5);const D=-2*a,E=-2*b;const v=a*a+b*b-1;return SN(v,[a*a+b*b,v+1,v-1,a*a+b*b+1].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g15',2,`x² + y²${t(D,'x')}${t(E,'y')} + k = 0 denklemi bir çember belirttiğine göre k’nin alabileceği en büyük tam sayı değeri kaçtır?`,`r² = ${a*a} + ${b*b} − k > 0 ⇒ k < ${a*a+b*b} ⇒ <b>${v}</b>.`)},
 g15f:()=>{const [p,q,r]=P([[3,4,5],[6,8,10],[5,12,13],[8,15,17]]);const a=P([1,-1])*p,b=P([1,-1])*q;const c=a<0?'−':'';const k=R(-3,3);const rad=r+k;if(rad<=0||k===0)return null;const d=k>0?'Çemberin içindedir':'Çemberin dışındadır';return S(d,['Çemberin içindedir','Çemberin üzerindedir','Çemberin dışındadır','Merkezdedir','Belirlenemez'].filter(x=>x!==d),'g15',2,`(${a}, ${b}) noktasının x² + y² = ${rad*rad} çemberine göre konumu hangisidir?`,`Merkeze uzaklık ${r}, yarıçap ${rad} ⇒ <b>${d.toLowerCase()}</b>.`)},
 g15g:()=>{const [p,q,r]=P([[3,4,5],[6,8,10],[5,12,13],[8,15,17]]);const k=R(1,5);const c=r*k;return SN(k,[c,k+1,r,c/p|0||k+2].filter((x,i,a)=>x!==k&&a.indexOf(x)===i),'g15',2,`Merkezi orijin olan ve ${p}x + ${q}y − ${c} = 0 doğrusuna teğet olan çemberin yarıçapı kaçtır?`,`r = d = ${c}/√(${p*p} + ${q*q}) = <b>${k}</b>.`)},
 g15h:()=>{const [p,q,r]=P([[3,4,5],[4,3,5],[6,8,10],[5,12,13],[12,5,13]]);const sx=P([1,-1]),sy=P([1,-1]);const x1=sx*p,y1=sy*q;const L=(a,b,c)=>`${a===1?'':a===-1?'−':a}x ${b<0?'− '+(b===-1?'':-b):'+ '+(b===1?'':b)}y = ${c}`;const d=L(x1,y1,r*r);return S(d,[L(y1,x1,r*r),L(x1,-y1,r*r),L(x1,y1,r),L(-x1,-y1,r*r)].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i),'g15',2,`x² + y² = ${r*r} çemberine (${x1}, ${y1}) noktasında çizilen teğetin denklemi hangisidir?`,`x₁x + y₁y = r² ⇒ <b>${d}</b>.`)},
 g15i:()=>{const [p,q,r]=P([[3,4,5],[6,8,10],[5,12,13],[8,6,10],[12,5,13]]);const ask=P(['kiriş','teğet']);const v=ask==='kiriş'?2*q:q;return SN(v,[ask==='kiriş'?q:2*q,r,v+2,p].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g15',3,ask==='kiriş'?`x² + y² = ${r*r} çemberinin y = ${p} doğrusu üzerinde ayırdığı kirişin uzunluğu kaçtır?`:`x² + y² = ${p*p} çemberine dışındaki bir noktadan çizilen teğet parçasının uzunluğu, noktanın merkeze uzaklığı ${r} olduğuna göre kaçtır?`,ask==='kiriş'?`d = ${p}, r = ${r} ⇒ 2√(${r*r} − ${p*p}) = <b>${2*q}</b>.`:`√(${r*r} − ${p*p}) = <b>${q}</b>.`)},
 g15j:()=>{const r1=R(1,6),r2=R(1,6);const [p,q,d]=P([[3,4,5],[6,8,10],[5,12,13],[8,6,10]]);const durum=d===r1+r2?'Dıştan teğet':d===Math.abs(r1-r2)?'İçten teğet':(d<r1+r2&&d>Math.abs(r1-r2))?'İki noktada kesişir':d>r1+r2?'Ayrık':'İç içe (ayrık)';return S(durum,['Dıştan teğet','İçten teğet','İki noktada kesişir','Ayrık','İç içe (ayrık)'].filter(x=>x!==durum),'g15',2,`Merkezleri (0, 0) ve (${p}, ${q}) olan, yarıçapları ${r1} ve ${r2} olan iki çemberin birbirine göre durumu nedir?`,`d = ${d}; r₁ + r₂ = ${r1+r2}, |r₁ − r₂| = ${Math.abs(r1-r2)} ⇒ <b>${durum}</b>.`)},
 g15k:()=>{const a=R(1,6);const r=a;const k=P([1,2,3]);// center (r, r) on line y = k x - c -> r = k r - c -> c = (k-1) r
  const c=(k-1)*r;if(k===1)return null;return SN(r,[r+1,c,r*k,r-1>0?r-1:r+2].filter((x,i,ar)=>x!==r&&ar.indexOf(x)===i),'g15',3,`Her iki eksene de teğet olan ve merkezi ${k}x − y − ${c} = 0 doğrusu üzerinde bulunan, merkezi I. bölgede olan çemberin yarıçapı kaçtır?`,`Merkez (r, r) ⇒ ${k}r − r − ${c} = 0 ⇒ <b>r = ${r}</b>.`)},
 g15l:()=>{const a=R(-5,5),b=R(-5,5),r=R(2,8);const x0=a+r,x1=a-r;// x eksenini kesme? use y=b line: chord endpoints
  const v=2*a;return SN(v,[a,2*b,v+r,x0*x1].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g15',2,`${std(a,b,r*r)} çemberi ile y = ${b} doğrusunun kesim noktalarının apsisleri toplamı kaçtır?`,`y = ${b} merkezden geçer ⇒ x = ${a} ± ${r} ⇒ toplam <b>${v}</b>.`)}
});
})();
