// Matematik m20 — Karekök ve Rasyonel Fonksiyonlar. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;const t=c=>c===0?'':(c<0?' − ':' + ')+Math.abs(c);const lin=(a,b)=>`${a===1?'':a===-1?'−':a}x${t(b)}`;
TBILGI.push(
['m20','f(x) = √(g(x)) fonksiyonunun gerçek sayılarda tanımlı olması için [[g(x) ≥ 0]] olmalıdır.',['g(x) > 1','g(x) ≠ 0','g(x) ≤ 0'],['g(x) negatif olmamalı']],
['m20','f(x) = √x fonksiyonunun görüntü kümesi [[[0, ∞)]] aralığıdır.',['(−∞, 0]','R','(0, 1)'],['negatif olmayan sayılar']],
['m20','f(x) = √x grafiği orijinden başlayıp sağa doğru [[artarak]] ilerleyen yarım parabol koludur.',['azalarak','sabit','dalgalanarak'],['yükselerek']],
['m20','f(x) = √(x − a) grafiği √x grafiğinin [[a birim sağa]] ötelenmişidir.',['a birim sola','a birim yukarı','a birim aşağı'],['sağa a birim']],
['m20','f(x) = √x + b grafiği √x grafiğinin [[b birim yukarı]] ötelenmişidir (b > 0).',['b birim aşağı','b birim sağa','b birim sola'],['yukarı b birim']],
['m20','f(x) = x² fonksiyonu [0, ∞) aralığında tanımlanırsa tersi [[f⁻¹(x) = √x]] olur.',['f⁻¹(x) = −√x','f⁻¹(x) = x²','f⁻¹(x) = 1/x²'],['karekök x']],
['m20','f(x) = x² fonksiyonu (−∞, 0] aralığında tanımlanırsa tersi [[f⁻¹(x) = −√x]] olur.',['f⁻¹(x) = √x','f⁻¹(x) = x','f⁻¹(x) = −x²'],['eksi karekök x']],
['m20','İkinci dereceden fonksiyonun tersinin olması için tanım kümesi [[tepe noktasının bir yanıyla]] sınırlandırılır.',['iki yanıyla birden','tüm gerçek sayılarla','köklerle'],['tek tarafla']],
['m20','f(x) = (x − r)² + k, x ≥ r için tersi [[f⁻¹(x) = r + √(x − k)]] olur.',['r − √(x − k)','√(x + k) − r','(x − k)²'],['r + √(x − k)']],
['m20','f(x) = P(x)/Q(x) biçiminde, Q(x) ≠ 0 olan polinom bölümlerine [[rasyonel fonksiyon]] denir.',['karekök fonksiyon','mutlak değer fonksiyonu','üstel fonksiyon'],['rasyonel']],
['m20','Rasyonel fonksiyonun tanım kümesi paydayı [[sıfır yapmayan]] gerçek sayılardır.',['bir yapan','negatif yapan','pozitif yapan'],['sıfırlamayan']],
['m20','f(x) = 1/x fonksiyonunun grafiğine [[hiperbol]] denir.',['parabol','doğru','çember'],['hiperbol']],
['m20','f(x) = 1/x fonksiyonunun düşey asimptotu [[x = 0]] doğrusudur.',['y = 0','x = 1','y = x'],['y ekseni']],
['m20','f(x) = 1/x fonksiyonunun yatay asimptotu [[y = 0]] doğrusudur.',['x = 0','y = 1','x = 1'],['x ekseni']],
['m20','f(x) = (ax + b)/(cx + d) fonksiyonunun düşey asimptotu [[x = −d/c]] doğrusudur.',['x = −b/a','y = a/c','x = d/c'],['−d/c']],
['m20','f(x) = (ax + b)/(cx + d) fonksiyonunun yatay asimptotu [[y = a/c]] doğrusudur.',['y = b/d','y = −d/c','y = c/a'],['a/c']],
['m20','f(x) = (ax + b)/(cx + d) fonksiyonunun görüntü kümesi [[R − {a/c}]] kümesidir.',['R − {−d/c}','R','R − {b/d}'],['a/c hariç gerçek sayılar']],
['m20','Asimptot, grafiğin sonsuza giderken giderek [[yaklaştığı]] doğrudur.',['uzaklaştığı','dik kestiği','çakıştığı'],['yaklaştığı']],
['m20','f(x) = 1/x grafiği [[y = x]] ve y = −x doğrularına göre simetriktir.',['y = 1','x = 1','y = 2x'],['y = x']],
['m20','f(x) = 1/x fonksiyonu [[tek]] fonksiyondur.',['çift','sabit','periyodik'],['tek fonksiyon']],
['m20','f(x) = k/x (k > 0) grafiğinin kolları [[I. ve III.]] bölgelerdedir.',['II. ve IV.','I. ve II.','III. ve IV.'],['birinci ve üçüncü']],
['m20','f(x) = k/x (k < 0) grafiğinin kolları [[II. ve IV.]] bölgelerdedir.',['I. ve III.','I. ve IV.','II. ve III.'],['ikinci ve dördüncü']],
['m20','f(x) = 1/(x − a) + b grafiğinin asimptotlarının kesim noktası [[(a, b)]] noktasıdır.',['(−a, b)','(b, a)','(a, −b)'],['(a, b)']],
['m20','Ters orantılı iki çokluk arasındaki ilişki y = [[k/x]] biçiminde bir rasyonel fonksiyonla modellenir.',['kx','k + x','x²'],['k bölü x']],
['m20','√(x² + 1) gibi köklü ifadeler tüm gerçek sayılarda [[tanımlıdır]] çünkü kök içi her zaman pozitiftir.',['tanımsızdır','yalnız x > 0’da tanımlıdır','yalnız tam sayılarda tanımlıdır'],['tanımlı']],
['m20','f(x) = √(4 − x²) fonksiyonunun tanım kümesi [[[−2, 2]]] aralığıdır.',['(−2, 2)','[0, 2]','R'],['−2 ile 2 arası']],
['m20','Pay ve paydada ortak çarpan bulunan rasyonel fonksiyonda sadeleşen değer grafikte [[boşluk (delik)]] oluşturur.',['asimptot','tepe noktası','kök'],['delik']],
['m20','Bir rasyonel fonksiyonun x eksenini kestiği noktalar [[payın kökleridir]] (paydayı sıfır yapmamak koşuluyla).',['paydanın kökleridir','asimptotlardır','sabit terimlerdir'],['payı sıfır yapan değerler']]
);
TSORU.push(
['m20',5,'f(x) = √(2x − 6) fonksiyonunun en geniş tanım kümesi hangisidir?',['[3, ∞)','(3, ∞)','[−3, ∞)','[6, ∞)','R'],0,'2x − 6 ≥ 0 ⇒ x ≥ 3.'],
['m20',5,'f(x) = (3x − 1)/(x + 4) fonksiyonunun düşey asimptotunun denklemi hangisidir?',['x = −4','x = 4','x = 1/3','y = 3','y = −4'],0,'Payda x + 4 = 0 ⇒ x = −4.'],
['m20',5,'f(x) = (6x + 5)/(2x − 1) fonksiyonunun yatay asimptotu y = k olduğuna göre k kaçtır?',['−5','1/2','2','3','6'],3,'a/c = 6/2 = 3.',3],
['m20',6,'f(x) = (x + 2)/(x − 3) fonksiyonunun görüntü kümesi aşağıdakilerden hangisidir?',['R − {1}','R − {3}','R − {−2}','R − {−2, 3}','R'],0,'Yatay asimptot y = 1/1 = 1 görüntü kümesine girmez.'],
['m20',6,'f(x) = √(x − 1) + 2 fonksiyonunun görüntü kümesi aşağıdakilerden hangisidir?',['[0, ∞)','[1, ∞)','[2, ∞)','(2, ∞)','R'],2,'√(x − 1) ≥ 0 ⇒ f(x) ≥ 2.'],
['m20',6,'f: [2, ∞) → [−1, ∞), f(x) = x² − 4x + 3 olduğuna göre f⁻¹(8) kaçtır?',['3','4','5','6','7'],2,'f(x) = (x − 2)² − 1 = 8 ⇒ (x − 2)² = 9 ⇒ x = 5 (x ≥ 2).',5],
['m20',7,'f(x) = √(9 − x²) fonksiyonunun tanım kümesindeki tam sayıların toplamı kaçtır?',['−3','0','3','6','9'],1,'−3 ≤ x ≤ 3; tam sayılar simetrik ⇒ toplam 0.',0],
['m20',7,'f(x) = (ax + 4)/(2x + b) fonksiyonunun asimptotları x = 3 ve y = 2 olduğuna göre a + b kaçtır?',['−6','−2','2','4','10'],1,'Düşey: −b/2 = 3 ⇒ b = −6. Yatay: a/2 = 2 ⇒ a = 4. a + b = −2.',-2],
['m20',8,'Aşağıda bir rasyonel fonksiyonun grafiği ve asimptotları verilmiştir.'+SK.grafik({aralik:[-4,6,-4,6],fonks:[{f:x=>Math.abs(x-1)<0.08?NaN:2+1/(x-1),ad:'f',adx:5}],dogru:[[[1,-4],[1,6]],[[-4,2],[6,2]]],nokta:[[0,1,'']]})+'Grafik f(x) = (2x + m)/(x + n) fonksiyonuna ait olduğuna göre m + n kaçtır?',['−3','−2','−1','0','1'],1,'Düşey x = 1 ⇒ n = −1. y eksenini (0, 1)’de kesiyor ⇒ m/n = 1 ⇒ m = −1. m + n = −2.',-2],
['m20',8,'f(x) = (x² − 4)/(x² − x − 2) fonksiyonunun grafiğinde boşluk (delik) bulunan noktanın apsisi kaçtır?',['−2','−1','1','2','4'],3,'(x − 2)(x + 2)/((x − 2)(x + 1)) ⇒ x = 2’de sadeleşme ⇒ delik.',2],
['m20',8,'f(x) = 3 + √(x + 2) fonksiyonunun tersi f⁻¹(x) = (x − a)² + b, x ≥ a olduğuna göre a + b kaçtır?',['−1','1','3','5','6'],1,'y − 3 = √(x + 2) ⇒ x = (y − 3)² − 2 ⇒ a = 3, b = −2 ⇒ 1.',1],
['m20',8,'Bir işi x kişi birlikte 120/x günde bitiriyor. Kişi sayısı 8 iken bitirme süresi, kişi sayısı 12 iken bitirme süresinden kaç gün fazladır?',['3','4','5','6','10'],2,'120/8 = 15, 120/12 = 10 ⇒ fark 5.',5],
['m20',9,'f(x) = √(x² − 6x + 8) fonksiyonunun tanımsız olduğu tam sayı x değerleri kaç tanedir?',['0','1','2','3','4'],1,'x² − 6x + 8 = (x − 2)(x − 4) < 0 ⇒ 2 < x < 4 ⇒ yalnız x = 3.',1],
['m20',9,'f(x) = (2x − 1)/(x + 3) ve g(x) = (mx + 5)/(4x − n) fonksiyonlarının asimptotlarının kesim noktaları aynı olduğuna göre m + n kaçtır?',['−20','−12','−4','4','12'],2,'f’nin asimptotları x = −3 ve y = 2. g için düşey asimptot x = n/4 = −3 ⇒ n = −12; yatay asimptot m/4 = 2 ⇒ m = 8. m + n = −4.',-4],
['m20',9,'f(x) = 6/(x − 2) + 1 fonksiyonunun grafiğinin y eksenini kestiği noktanın ordinatı kaçtır?',['−3','−2','−1','1','4'],1,'f(0) = 6/(−2) + 1 = −2.',-2],
['m20',9,'f(x) = √(x − 1) ve g(x) = x² + 1 fonksiyonları için (f ∘ g)(x) aşağıdakilerden hangisidir?',['|x|','x','√x','x² + 1','x − 1'],0,'f(g(x)) = √(x²) = |x|.'],
['m20',10,'f: (−∞, 1] → [2, ∞), f(x) = x² − 2x + 3 olduğuna göre f⁻¹(11) kaçtır?',['−3','−2','−1','3','4'],1,'(x − 1)² + 2 = 11 ⇒ x − 1 = ±3; x ≤ 1 olduğundan x = −2.',-2],
['m20',10,'f(x) = (4x + 1)/(x − 2) olduğuna göre f(x) = 5 eşitliğini sağlayan x değeri kaçtır?',['5','7','9','11','13'],3,'4x + 1 = 5x − 10 ⇒ x = 11.',11],
['m20',10,'f(x) = (x + a)/(x − 1) fonksiyonu a’nın hangi değeri için sabit fonksiyon olur ve bu nedenle tersi bulunmaz?',['−1','0','1','2','3'],0,'a = −1 ise pay ile payda aynı olur: f(x) = 1 (x ≠ 1). Sabit fonksiyon birebir olmadığından tersi yoktur. Diğer a değerlerinde f = f⁻¹ olur.',-1]
);
OZET.push(['m20','Karekök ve Rasyonel Fonksiyonlar',[
 'Karekök: √g(x) için g(x) ≥ 0. √x grafiği orijinden başlar, artar; görüntü kümesi [0, ∞). √(x − a) + b: sağa a, yukarı b.',
 'Karesel fonksiyonun tersi: tanım kümesi tepenin bir yanıyla sınırlanır. x ≥ r için r + √(x − k), x ≤ r için r − √(x − k).',
 'Rasyonel: P(x)/Q(x), Q(x) ≠ 0. 1/x grafiği hiperbol; asimptotlar eksenler; tek fonksiyon.',
 '(ax + b)/(cx + d): düşey asimptot x = −d/c, yatay y = a/c, görüntü kümesi R − {a/c}.',
 'k/x: k > 0 ise kollar I–III, k < 0 ise II–IV bölgede. 1/(x − a) + b’de asimptotlar (a, b)’de kesişir.',
 'Pay ile paydada ortak çarpan sadeleşirse o noktada delik oluşur (asimptot değil).'],
 'Ters fonksiyonda kökün işaretini tanım kümesi belirler: x ≤ r ise eksi işaretli kök alınır.',
 [[SK.grafik({aralik:[-4,6,-4,6],fonks:[{f:x=>Math.abs(x-1)<0.08?NaN:2+1/(x-1),ad:'y = 2 + 1/(x − 1)',adx:3.2}],dogru:[[[1,-4],[1,6]],[[-4,2],[6,2]]]}),'Asimptotları x = 1 ve y = 2 olan hiperbol']]]);
GEN.ekle({
 m20a:()=>{const a=P([1,2,3,4]),k=R(-5,6);const b=-a*k;return S(`[${k}, ∞)`,[`(${k}, ∞)`,`[${-k}, ∞)`,`(−∞, ${k}]`,`[${b}, ∞)`===`[${k}, ∞)`?`R`:`[${fmt(b)}, ∞)`],'m20',1,`f(x) = √(${lin(a,b)}) fonksiyonunun en geniş tanım kümesi hangisidir?`,`${lin(a,b)} ≥ 0 ⇒ x ≥ ${k} ⇒ <b>[${k}, ∞)</b>.`)},
 m20b:()=>{const a=R(1,6),b=R(-6,6),c=P([1,2,3]),d=R(-8,8);if(a*d===b*c||d%c)return null;const v=-d/c;return SN(v,[d/c||v+1,a/c===v?v-1:a/c,-b/a===v?v+2:-b/a,v+3],'m20',1,`f(x) = (${lin(a,b)})/(${lin(c,d)}) fonksiyonunun düşey asimptotu x = k olduğuna göre k kaçtır?`,`Payda ${lin(c,d)} = 0 ⇒ x = <b>${fmt(v)}</b>.`)},
 m20c:()=>{const c=P([1,2,3]),k=R(-5,6),b=R(-6,6),d=R(-6,6);const a=c*k;if(a*d===b*c||!d)return null;return SN(k,[-d/c===k?k+1:-d/c,a,b/d===k?k-1:b/d,c],'m20',1,`f(x) = (${lin(a,b)})/(${lin(c,d)}) fonksiyonunun yatay asimptotu y = k olduğuna göre k kaçtır?`.replace('(0x','(0'),`a/c = ${a}/${c} = <b>${k}</b>.`)},
 m20d:()=>{const p=R(-5,5),q=R(-5,5),u=R(-6,6),v=R(1,4);if(u===-q*v)return null;// f(x)=(v x + u)/(x - p) ... nope ask f(x)=K solve
  const K=R(-6,6);if(K===v)return null;// v x + u = K x - K p
  const x=(-K*p-u)/(v-K);if(!Number.isInteger(x)||x===p)return null;return SN(x,[x+1,-x,K,p],'m20',2,`f(x) = (${lin(v,u)})/(${lin(1,-p)}) olduğuna göre f(x) = ${K} eşitliğini sağlayan x değeri kaçtır?`,`${lin(v,u)} = ${K}(${lin(1,-p)}) ⇒ <b>x = ${x}</b>.`)},
 m20e:()=>{const r=R(-3,3),k=R(-4,4),d=R(1,5);const y=k+d*d;const s=P([1,-1]);const x=r+s*d;const b=-2*r,c=r*r+k;return SN(x,[r-s*d,x+1,d,r],'m20',3,`f: ${s>0?`[${r}, ∞) → [${k}, ∞)`:`(−∞, ${r}] → [${k}, ∞)`}, f(x) = x² ${b===0?'':(b<0?'− ':'+ ')+Math.abs(b)+'x'} ${c<0?'− '+(-c):'+ '+c} olduğuna göre f⁻¹(${y}) kaçtır?`,`f(x) = (x ${r<0?'+ '+(-r):'− '+r})² ${k<0?'− '+(-k):'+ '+k} = ${y} ⇒ x − ${r} = ±${d}; tanım kümesi ${s>0?'x ≥ '+r:'x ≤ '+r} ⇒ <b>x = ${x}</b>.`)},
 m20f:()=>{const n=R(2,6);let s=0;for(let i=-n;i<=n;i++)s+=i;const sh=R(-3,3);// √(n^2-(x-sh)^2) -> x in [sh-n, sh+n], sum of integers = (2n+1)*sh
  const v=(2*n+1)*sh;return SN(v,[2*n+1,v+sh,n*sh,v-1],'m20',2,`f(x) = √(${n*n} − (x ${sh<0?'+ '+(-sh):sh?'− '+sh:''})²) fonksiyonunun tanım kümesindeki tam sayıların toplamı kaçtır?`.replace('(x )','x'),`${sh-n} ≤ x ≤ ${sh+n}; ${2*n+1} tam sayı, ortalaması ${sh} ⇒ toplam <b>${v}</b>.`)},
 m20g:()=>{const c=2,X=R(-4,5),Y=R(-4,5);const b=-c*X,a=c*Y;const m=R(-5,5);return SN(a+b,[a-b,b-a,a*b,a+b+2],'m20',2,`f(x) = (ax ${m<0?'− '+(-m):'+ '+m})/(2x + b) fonksiyonunun asimptotları x = ${X} ve y = ${Y} olduğuna göre a + b kaçtır?`,`Düşey: −b/2 = ${X} ⇒ b = ${b}. Yatay: a/2 = ${Y} ⇒ a = ${a}. a + b = <b>${a+b}</b>.`)},
 m20h:()=>{const T=P([60,72,90,120,144,180,240,360]);const ds=[2,3,4,5,6,8,9,10,12,15,18,20,24,30].filter(d=>T%d===0);const x1=P(ds),x2=P(ds);if(x1>=x2)return null;const v=T/x1-T/x2;return SN(v,[T/x1,T/x2,v+1,x2-x1],'m20',1,`Bir işi x kişi birlikte ${T}/x günde bitiriyor. Kişi sayısı ${x1} iken bitirme süresi, kişi sayısı ${x2} iken bitirme süresinden kaç gün fazladır?`,`${T}/${x1} = ${T/x1}, ${T}/${x2} = ${T/x2} ⇒ fark <b>${v}</b>.`)},
 m20i:()=>{const p=R(-4,3),q=p+R(2,6);const n=q-p-1;const b=-(p+q),c=p*q;return SN(n,[n+2,n+1,q-p,Math.max(0,n-1)===n?n+3:Math.max(0,n-1)],'m20',3,`f(x) = √(x² ${b===0?'':(b<0?'− ':'+ ')+Math.abs(b)+'x'} ${c<0?'− '+(-c):c?'+ '+c:''}) fonksiyonunun tanımsız olduğu tam sayı x değerleri kaç tanedir?`,`Kök içi (x ${p<0?'+ '+(-p):'− '+p})(x ${q<0?'+ '+(-q):'− '+q}) < 0 ⇒ ${p} < x < ${q} ⇒ <b>${n}</b> tam sayı.`)},
 m20j:()=>{const k=R(1,4),b=R(-5,5);const a=R(-3,6);// f(x)=k + √(x + a)... inverse (x-k)^2 - a ; ask a'+b'
  return SN(k-a,[k+a,a-k,k,-a],'m20',3,`f(x) = ${k} + √(x ${a<0?'− '+(-a):'+ '+a}) fonksiyonunun tersi f⁻¹(x) = (x − m)² + n, x ≥ m olduğuna göre m + n kaçtır?`,`y − ${k} = √(x ${a<0?'− '+(-a):'+ '+a}) ⇒ x = (y − ${k})² ${a<0?'+ '+(-a):'− '+a} ⇒ m = ${k}, n = ${-a} ⇒ <b>${k-a}</b>.`)}
});
})();
