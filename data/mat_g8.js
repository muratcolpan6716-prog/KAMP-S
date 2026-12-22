// Geometri g8 — Sinüs ve Kosinüs Teoremleri. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;
const ucK=(a,b,c,o)=>SK.cokgen(SK.ucgenNokta(a,b,c,300,210),Object.assign({ad:['A','B','C']},o||{}));
TBILGI.push(
['g8','Kosinüs teoremi: a² = b² + c² − [[2bc·cos A]]dır.',['2bc·sin A','bc·cos A','2ab·cos C'],['2bc cos A']],
['g8','A = 90° ise kosinüs teoremi [[Pisagor bağıntısına]] dönüşür.',['sinüs teoremine','Öklid bağıntısına','Heron formülüne'],['Pisagor']],
['g8','A = 60° ise a² = b² + c² − [[bc]] olur.',['2bc','bc√3','bc/2'],['b çarpı c']],
['g8','A = 120° ise a² = b² + c² + [[bc]] olur.',['2bc','bc√3','−bc'],['b çarpı c']],
['g8','Kosinüs teoremi, iki kenar ve aradaki açı bilindiğinde [[üçüncü kenarı]] bulmak için kullanılır.',['alanı','çevrel yarıçapı','yüksekliği'],['karşı kenarı']],
['g8','Kosinüs teoremi, üç kenar bilindiğinde [[açıları]] bulmak için de kullanılır.',['alanı yalnızca','yüksekliği yalnızca','çevreyi'],['açı ölçüsünü']],
['g8','cos A = [[(b² + c² − a²)/(2bc)]]dır.',['(a² + b² − c²)/(2ab)','(b² − c²)/(2bc)','(a² − b² − c²)/(2bc)'],['kosinüs formülü']],
['g8','Sinüs teoremi: a/sin A = b/sin B = c/sin C = [[2R]]dir.',['R','4R','R/2'],['iki R']],
['g8','Sinüs teoreminde R, üçgenin [[çevrel çemberinin]] yarıçapıdır.',['iç teğet çemberinin','dış teğet çemberinin','ağırlık merkezinin'],['çevrel çember']],
['g8','Sinüs teoremi, iki açı ve bir kenar bilindiğinde [[diğer kenarları]] bulmak için kullanılır.',['alanı yalnızca','iç teğet yarıçapını','yüksekliği'],['kalan kenarları']],
['g8','Sinüs teoremine göre kenarlar, karşılarındaki açıların [[sinüsleriyle]] orantılıdır.',['kosinüsleriyle','tanjantlarıyla','ölçüleriyle'],['sin değerleriyle']],
['g8','a/b = sin A / [[sin B]]dir.',['sin C','cos B','sin A'],['sin B']],
['g8','Çevrel çember yarıçapı R için a = [[2R·sin A]]dır.',['R·sin A','2R·cos A','R/sin A'],['2R sin A']],
['g8','Bir kenarı 6 ve karşısındaki açı 30° olan üçgenin çevrel çember yarıçapı [[6]]dır.',['3','12','6√3'],['altı']],
['g8','Üçgenin alanı [[abc/(4R)]] biçiminde de yazılabilir.',['abc/(2R)','4R/abc','abc·R'],['abc bölü 4R']],
['g8','a² > b² + c² ise cos A [[negatiftir]] ve A geniş açıdır.',['pozitiftir','sıfırdır','1’dir'],['sıfırdan küçük']],
['g8','Paralelkenarda köşegenlerin kareleri toplamı, kenarların kareleri toplamına eşittir; yani e² + f² = [[2(a² + b²)]]dir.',['a² + b²','4ab','(a + b)²'],['iki kat kareler toplamı']],
['g8','Stewart teoremi, bir köşeden karşı kenara çizilen doğru parçasının uzunluğunu [[kenarlar cinsinden]] verir.',['açılar cinsinden','yükseklikle','alanla'],['kenarlara bağlı olarak']],
['g8','Kenarortay formülü (4Va² = 2b² + 2c² − a²), [[kosinüs teoremi]] kullanılarak ispatlanabilir.',['sinüs teoremi','Heron formülü','Öklid bağıntısı'],['kosinüs teoremi']],
['g8','Arazi ölçümlerinde ulaşılamayan iki nokta arasındaki uzaklık [[sinüs ve kosinüs teoremleriyle]] hesaplanabilir.',['yalnız Pisagor ile','yalnız benzerlikle','alan formülüyle'],['trigonometrik teoremlerle']],
['g8','Sinüs teoreminde açılardan biri bilinip karşısındaki kenar verilirse [[2R]] hemen bulunur.',['alan','r','u'],['çap']],
['g8','Bir üçgenin açıları 30°, 60°, 90° ise kenar oranları [[1 : √3 : 2]]dir.',['1 : 2 : 3','1 : 1 : √2','√3 : 1 : 2'],['k, k√3, 2k']],
['g8','Açıları 30°, 30°, 120° olan üçgende kenar oranları [[1 : 1 : √3]]tür.',['1 : 1 : 2','1 : √3 : 2','1 : 1 : √2'],['k, k, k√3']],
['g8','Kosinüs teoremi geniş açılı üçgenlerde de [[geçerlidir]].',['geçersizdir','yalnız dar açılarda geçerlidir','yalnız dik üçgende geçerlidir'],['kullanılır']],
['g8','sin A = sin(180° − A) olduğundan sinüs teoreminde açı bulunurken [[iki farklı açı]] olasılığı incelenmelidir.',['tek açı','dik açı','sıfır açı'],['dar ve geniş seçenek']],
['g8','Üçgende a, b, c ardışık tam sayılar ve en büyük açı en küçüğün 2 katı ise kenarlar [[4, 5, 6]]dır (bilinen örnek).',['3, 4, 5','5, 6, 7','2, 3, 4'],['dört beş altı']],
['g8','Kenarları 5, 7, 8 olan üçgende 7’nin karşısındaki açı [[60°]]dir.',['45°','90°','120°'],['altmış derece']],
['g8','Kenarları 3, 5, 7 olan üçgende en büyük açı [[120°]]dir.',['90°','135°','150°'],['yüz yirmi derece']],
['g8','Bir üçgende sin A : sin B : sin C = 3 : 4 : 5 ise kenar oranları da [[3 : 4 : 5]]tir.',['5 : 4 : 3','9 : 16 : 25','1 : 1 : 1'],['aynı oran']],
['g8','Eşkenar üçgende 2R = a/sin 60° olduğundan R = [[a√3/3]]tür.',['a√3/2','a/2','a√2/2'],['a/√3']]
);
TSORU.push(
['g8',5,'ABC üçgeninde b = 5, c = 8 ve A = 60°’dir. a kaçtır?',['6','7','8','9','√89'],1,'a² = 25 + 64 − 40 = 49 ⇒ 7.',7],
['g8',5,'ABC üçgeninde a = 10 ve A = 30° olduğuna göre çevrel çemberin yarıçapı kaçtır?',['5','10','10√3','15','20'],1,'2R = 10/(1/2) = 20 ⇒ R = 10.',10],
['g8',5,'ABC üçgeninde b = 3, c = 5 ve A = 120°’dir. a kaçtır?',['6','7','8','√19','√34'],1,'a² = 9 + 25 + 15 = 49 ⇒ 7.',7],
['g8',6,'Kenarları 5, 7 ve 8 olan üçgende 7 birimlik kenarın karşısındaki açı kaç derecedir?',['30','45','60','90','120'],2,'cos = (25 + 64 − 49)/80 = 1/2 ⇒ 60°.',60],
['g8',6,'ABC üçgeninde B = 45°, C = 60° ve AB = 6√3 olduğuna göre AC kaçtır?',['6','6√2','6√3','9','12'],1,'AB/sin C = AC/sin B ⇒ 6√3/(√3/2) = AC/(√2/2) ⇒ 12 = AC·√2 ⇒ AC = 6√2.'],
['g8',6,'Kenarları 3, 5 ve 7 olan üçgenin en büyük açısı kaç derecedir?',['90','105','120','135','150'],2,'cos = (9 + 25 − 49)/30 = −1/2 ⇒ 120°.',120],
['g8',7,'Aşağıdaki ABC üçgeninde AB = 6, AC = 4 ve A = 60°’dir.'+ucK(Math.sqrt(28),4,6,{kenar:{0:'6',2:'4'},aci:{0:'60°'}})+'Buna göre BC kaçtır?',['2√5','2√7','6','4√2','√52'],1,'BC² = 36 + 16 − 24 = 28 ⇒ 2√7.'],
['g8',7,'ABC üçgeninde sin A : sin B : sin C = 2 : 3 : 4 ve çevre 27 cm’dir. En uzun kenar kaç cm’dir?',['8','9','10','12','15'],3,'Kenarlar 2k, 3k, 4k ⇒ 9k = 27 ⇒ 4k = 12.',12],
['g8',8,'Bir paralelkenarın kenarları 5 ve 7, köşegenlerinden biri 8’dir. Diğer köşegen kaçtır?',['6','2√21','4√2','2√13','10'],1,'e² + f² = 2(25 + 49) = 148 ⇒ f² = 148 − 64 = 84 ⇒ f = 2√21.'],
['g8',8,'İki gemi aynı limandan, aralarında 60° açı olacak şekilde ayrılıyor. Biri 8 km, diğeri 5 km yol aldığında aralarındaki uzaklık kaç km olur?',['6','7','√39','9','√89'],1,'d² = 64 + 25 − 40 = 49 ⇒ 7.',7],
['g8',8,'ABC üçgeninde a = 8 ve çevrel çember yarıçapı 8 ise A açısı kaç derecedir? (A dar açı)',['15','30','45','60','75'],1,'sin A = a/(2R) = 1/2 ⇒ 30°.',30],
['g8',8,'Kenarları 4, 5 ve 6 olan üçgende 6’nın karşısındaki açının kosinüsü kaçtır?',['1/8','1/4','1/3','3/4','5/8'],0,'cos = (16 + 25 − 36)/40 = 5/40 = 1/8.',1/8],
['g8',9,'ABC üçgeninde AB = 8, AC = 5 ve BC = 7’dir. A açısı kaç derecedir?',['30','45','60','90','120'],2,'A’nın karşısı BC = 7 ⇒ cos A = (64 + 25 − 49)/(2·8·5) = 40/80 = 1/2 ⇒ A = 60°.',60],
['g8',9,'ABC üçgeninde a = 6, b = 6√3 ve A = 30°’dir. B açısı geniş olduğuna göre B kaç derecedir?',['60','90','105','120','150'],3,'sin B = b·sin A/a = 6√3·(1/2)/6 = √3/2 ⇒ B = 60° ya da 120°; geniş ⇒ 120°.',120],
['g8',9,'Kenar uzunluğu 9 cm olan eşkenar üçgenin çevrel çemberinin yarıçapı kaç cm’dir?',['3','3√3','9/2','9√3/2','6'],1,'R = a/√3 = 9/√3 = 3√3.'],
['g8',9,'ABC üçgeninde AB = 5, BC = 8 ve B = 60°’dir. Üçgenin çevrel çember yarıçapı kaçtır?',['7/√3','7√3/3','7','14√3/3','7√3'],1,'AC² = 25 + 64 − 40 = 49 ⇒ AC = 7. 2R = 7/sin 60° ⇒ R = 7/√3 = 7√3/3.'],
['g8',10,'Bir kulenin tepesi A, dibi B’dir. Aynı yatay düzlemde C ve D noktalarından ölçümlerde CD = 40 m, BCD açısı 60°, BDC açısı 75° bulunuyor. BC kaç m’dir?',['20','20√2','20(√3 + 1)','40','40√2'],2,'CBD = 45°. BC/sin 75° = 40/sin 45° ⇒ BC = 40·sin 75°/sin 45° = 40·((√6 + √2)/4)/(√2/2) = 20(√3 + 1).'],
['g8',10,'ABC üçgeninde a = 7, b = 8, c = 5’tir. Üçgenin alanı kaç birimkaredir?',['10√3','12√3','14','20','20√3'],0,'cos A’dan: A karşısı 7 ⇒ cos A = (64 + 25 − 49)/80 = 1/2 ⇒ A = 60° ⇒ alan (1/2)·8·5·(√3/2) = 10√3.'],
['g8',10,'ABC üçgeninde 2R = 10 ve a = 6, b = 8 olduğuna göre C açısı aşağıdakilerden hangisi olabilir?',['30°','45°','60°','90°','120°'],3,'sin A = 3/5, sin B = 4/5 ⇒ A + B = 90° olabilir (sin A = cos B) ⇒ C = 90°; kontrol: c = 2R sin C = 10 ve 6² + 8² = 10².']
);
OZET.push(['g8','Sinüs ve Kosinüs Teoremleri',[
 'Kosinüs: a² = b² + c² − 2bc·cos A; cos A = (b² + c² − a²)/(2bc). A = 60° ⇒ −bc; A = 120° ⇒ +bc; A = 90° ⇒ Pisagor.',
 'Kullanım: iki kenar + aradaki açı ⇒ üçüncü kenar; üç kenar ⇒ açılar.',
 'Sinüs: a/sin A = b/sin B = c/sin C = 2R (R çevrel çember yarıçapı).',
 'Kullanım: iki açı + bir kenar ⇒ diğer kenarlar; kenar + karşı açı ⇒ R.',
 'sin A = sin(180° − A): sinüsle açı bulurken dar/geniş iki durumu kontrol et.',
 'Alan: abc/(4R) = (1/2)bc·sin A. Paralelkenarda e² + f² = 2(a² + b²).',
 'Bilinen kenar–açı üçlüleri: 5–7–8 (60°), 3–5–7 (120°), 7–8–13 (120°).'],
 'Kosinüs teoreminde aranan kenarın karşısındaki açıyı kullandığından emin ol.',
 [[ucK(7,8,5,{kenar:{0:'c',1:'a',2:'b'},aci:{0:'A'}}),'a² = b² + c² − 2bc·cos A']]]);
GEN.ekle({
 g8a:()=>{const L=[[5,8,60,7],[3,8,60,7],[8,15,60,13],[5,3,120,7],[3,5,120,7],[7,8,120,13],[6,10,120,14],[16,6,60,14],[10,6,60,'2√19'],[4,6,60,'2√7'],[2,3,120,'√19'],[4,4,120,'4√3'],[6,6,60,6]];const [b,c,A,a]=P(L);const v2=b*b+c*c+(A===60?-b*c:b*c);const d=String(a);const val=Math.sqrt(v2);return Object.assign(S(d,[`√${v2+b*c*2}`,`√${b*b+c*c}`,String(Math.round(val)+1),`√${v2-1}`].filter(x=>x!==d),'g8',1,`ABC üçgeninde b = ${b}, c = ${c} ve A = ${A}°’dir. a kaçtır?`,`a² = ${b*b} + ${c*c} ${A===60?'−':'+'} ${b*c} = ${v2} ⇒ <b>a = ${d}</b>.`),{kontrol:val})},
 g8b:()=>{const ang=P([30,150,90]),a=R(2,12);const s=ang===90?1:0.5;const Rr=a/(2*s);return SN(Rr,[a,a/2===Rr?a*2:a/2,2*Rr,Rr+1].filter((x,i,ar)=>x!==Rr&&ar.indexOf(x)===i),'g8',1,`ABC üçgeninde a = ${a} ve A = ${ang}° olduğuna göre çevrel çemberin yarıçapı kaçtır?`,`2R = ${a}/sin ${ang}° = ${2*Rr} ⇒ <b>R = ${fmt(Rr)}</b>.`)},
 g8c:()=>{const L=[[5,7,8,7,60],[3,5,7,7,120],[7,8,13,13,120],[5,8,7,7,60],[3,8,7,7,60],[8,15,13,13,60],[6,10,14,14,120],[5,12,13,13,90],[6,8,10,10,90]];const [x,y,z,k,v]=P(L);return SN(v,[180-v,v===90?60:90,45,30].filter((q,i,a)=>q!==v&&a.indexOf(q)===i),'g8',2,`Kenarları ${x}, ${y} ve ${z} olan üçgende ${k} birimlik kenarın karşısındaki açı kaç derecedir?`,`cos θ = (diğer iki kenarın kareleri toplamı − ${k}²)/(2·çarpımları) ⇒ <b>${v}°</b>.`)},
 g8d:()=>{const p=R(2,5),q=R(p+1,7),r=R(q+1,Math.min(p+q-1,10));if(r<=q)return null;const k=R(1,5);const C=(p+q+r)*k;const v=r*k;return SN(v,[p*k,q*k,C/3,v+k].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g8',2,`ABC üçgeninde sin A : sin B : sin C = ${p} : ${q} : ${r} ve çevre ${C} cm’dir. En uzun kenar kaç cm’dir?`,`Kenarlar ${p}k, ${q}k, ${r}k ⇒ ${p+q+r}k = ${C} ⇒ k = ${k} ⇒ <b>${v}</b>.`)},
 g8e:()=>{const L=[[8,5,60,7],[5,3,120,7],[8,3,60,7],[15,8,60,13],[8,7,120,13],[10,6,120,14]];const [x,y,ang,d]=P(L);return SN(d,[Math.round(Math.sqrt(x*x+y*y)),x+y-d,d+1,x-y+d>d?d-1:d+2].filter((q,i,a)=>q!==d&&a.indexOf(q)===i),'g8',2,`İki gemi aynı limandan, aralarında ${ang}° açı olacak şekilde ayrılıyor. Biri ${x} km, diğeri ${y} km yol aldığında aralarındaki uzaklık kaç km olur?`,`d² = ${x*x} + ${y*y} ${ang===60?'−':'+'} ${x*y} = ${d*d} ⇒ <b>${d}</b> km.`)},
 g8f:()=>{const L=[[4,5,6,'1/8',1/8],[2,3,4,'−1/4',-1/4],[3,4,5,'0',0],[5,6,7,'1/5',1/5],[4,6,8,'−1/4',-1/4],[3,3,4,'1/9',1/9],[5,5,8,'−7/25',-7/25],[2,4,5,'−5/16',-5/16]];const [a,b,c,d,v]=P(L);return Object.assign(S(d,['1/8','1/5','−1/4','1/9','0','−7/25','1/4','−1/8'].filter(x=>x!==d).sort(()=>Math.random()-.5).slice(0,4),'g8',2,`Kenarları ${a}, ${b} ve ${c} olan üçgende ${c} birimlik kenarın karşısındaki açının kosinüsü kaçtır?`,`cos = (${a*a} + ${b*b} − ${c*c})/(2·${a}·${b}) = <b>${d}</b>.`),{kontrol:v})},
 g8g:()=>{const a=3*R(1,6);const d=`${a/3}√3`;return S(d,[`${a/2}√3`,`${a/3}`,`${a}√3`,`${a/2}`],'g8',2,`Kenar uzunluğu ${a} cm olan eşkenar üçgenin çevrel çemberinin yarıçapı kaç cm’dir?`,`R = a/√3 = ${a}√3/3 = <b>${d}</b>.`)},
 g8h:()=>{const Rr=R(2,10);const ang=P([[30,'1/2'],[150,'1/2'],[90,'1']]);const a=ang[0]===90?2*Rr:Rr;const acute=ang[0]!==150;const v=ang[0];return SN(v,[180-v===v?60:180-v,45,60,120].filter((q,i,ar)=>q!==v&&ar.indexOf(q)===i),'g8',2,`ABC üçgeninde a = ${a} ve çevrel çember yarıçapı ${Rr} ise A açısı kaç derecedir? (A ${v===150?'geniş':v===90?'en büyük açı ve':'dar'} açıdır.)`.replace('en büyük açı ve açıdır','en büyük açıdır'),`sin A = a/(2R) = ${ang[1]} ⇒ <b>${v}°</b>.`)},
 g8i:()=>{const L=[[8,5,7,'10√3'],[7,8,13,'14√3'],[5,3,7,'15√3/4'],[8,3,7,'6√3'],[15,8,13,'30√3']];const [b,c,a,d]=P(L);return S(d,['10√3','14√3','6√3','30√3','20√3','12√3'].filter(x=>x!==d).sort(()=>Math.random()-.5).slice(0,4),'g8',3,`ABC üçgeninde a = ${a}, b = ${b}, c = ${c}’dir. Üçgenin alanı kaç birimkaredir?`.replace(/(\d+)’dir/,'$1 birimdir'),`cos A = (${b*b} + ${c*c} − ${a*a})/(2·${b}·${c}) ⇒ A = ${b*b+c*c-a*a>0?60:120}° ⇒ alan (1/2)·${b}·${c}·sin A = <b>${d}</b>.`)},
 g8j:()=>{const a=R(3,8),b=R(3,8);const s=a*a+b*b;const e=R(Math.abs(a-b)+1,a+b-1);const f2=2*s-e*e;if(f2<=0)return null;const r=Math.sqrt(f2);const d=Number.isInteger(r)?String(r):(()=>{let k=1;for(let i=Math.floor(Math.sqrt(f2));i>1;i--)if(f2%(i*i)===0){k=i;break}return k>1?`${k}√${f2/(k*k)}`:`√${f2}`})();const vv=x=>{const m=x.match(/^(\d*)√(\d+)$/);return m?(+(m[1]||1))*Math.sqrt(+m[2]):+x};return Object.assign(S(d,[`√${f2+2}`,`√${s}`,String(Math.round(r)+1),`√${Math.abs(f2-e)}`,`√${f2+5}`].filter(x=>x!==d&&Math.abs(vv(x)-r)>1e-6).slice(0,4),'g8',3,`Bir paralelkenarın kenarları ${a} ve ${b}, köşegenlerinden biri ${e}’dir. Diğer köşegen kaçtır?`.replace(/(\d+)’dir/,'$1 birimdir'),`e² + f² = 2(${a*a} + ${b*b}) = ${2*s} ⇒ f² = ${f2} ⇒ <b>${d}</b>.`),{kontrol:r})}
});
})();
