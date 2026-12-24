// Geometri g11 — Paralelkenar, Eşkenar Dörtgen, Dikdörtgen ve Kare. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;
const pk=(a,b,ang,o)=>{const t=ang*Math.PI/180;const W=a+b*Math.cos(t),H=b*Math.sin(t);const sc=Math.min(240/W,150/H);const x0=30+(240-W*sc)/2,y0=185;const A=[x0,y0],B=[x0+a*sc,y0],C=[B[0]+b*Math.cos(t)*sc,y0-H*sc],D=[x0+b*Math.cos(t)*sc,y0-H*sc];let ek='';if(o&&o.kos)ek+=SK.cizgi(A,C,{k:1.2})+SK.cizgi(B,D,{k:1.2});if(o&&o.ae){const t2=b/a;const E=[D[0]+(C[0]-D[0])*t2,D[1]];ek+=SK.cizgi(A,E,{k:1.4})+SK.nokta(E)+SK.yazi(E[0],E[1]-12,'E',{b:1})+SK.aciYay(A,B,E,'',{yr:20})+SK.aciYay(A,E,D,'',{yr:26})}return SK.cokgen([A,B,C,D],Object.assign({ad:['A','B','C','D'],ek:ek},o||{}))};
const kare=(a,b,o)=>pk(a,b,90,Object.assign({dik:[0,1,2,3]},o||{}));
TBILGI.push(
['g11','Karşılıklı kenarları paralel olan dörtgene [[paralelkenar]] denir.',['yamuk','deltoit','çokgen'],['paralelkenar']],
['g11','Paralelkenarda karşılıklı kenarlar [[eşittir]].',['farklıdır','diktir','orantılıdır'],['eş']],
['g11','Paralelkenarda karşılıklı açılar [[eşittir]].',['bütünlerdir','tümlerdir','farklıdır'],['eş']],
['g11','Paralelkenarda ardışık iki açı [[bütünlerdir]].',['eşittir','tümlerdir','diktir'],['toplamı 180°']],
['g11','Paralelkenarda köşegenler birbirini [[ortalar]].',['dik keser','eşit uzunlukta keser','kesmez'],['iki eş parçaya ayırır']],
['g11','Paralelkenarın alanı [[taban × yükseklik]]tir.',['taban × kenar','iki kenarın toplamı','köşegenler çarpımı'],['a·h']],
['g11','Kenarları a, b ve aradaki açı α olan paralelkenarın alanı [[a·b·sin α]]dır.',['(1/2)·a·b·sin α','a·b·cos α','a + b'],['ab sinα']],
['g11','Paralelkenarda köşegenler paralelkenarı alanları [[eşit]] dört üçgene ayırır.',['farklı','orantılı','iki eş iki farklı'],['eş alanlı']],
['g11','Paralelkenarın içindeki herhangi bir noktanın karşılıklı kenarlarla oluşturduğu iki üçgenin alanları toplamı, paralelkenar alanının [[yarısıdır]].',['tamamıdır','dörtte biridir','üçte biridir'],['1/2’si']],
['g11','Tüm kenarları eşit olan paralelkenara [[eşkenar dörtgen]] denir.',['dikdörtgen','yamuk','deltoit'],['eşkenar dörtgen']],
['g11','Eşkenar dörtgende köşegenler [[dik kesişir]].',['paraleldir','eşittir','kesişmez'],['birbirine diktir']],
['g11','Eşkenar dörtgende köşegenler köşelerdeki açıların [[açıortaylarıdır]].',['kenarortaylarıdır','yükseklikleridir','orta dikmeleri değildir'],['açıortay']],
['g11','Eşkenar dörtgenin alanı [[köşegenler çarpımının yarısıdır]].',['köşegenler çarpımıdır','kenarın karesidir','çevrenin yarısıdır'],['e·f/2']],
['g11','Eşkenar dörtgende kenar a, köşegenler e ve f ise [[4a² = e² + f²]]dir.',['a² = e² + f²','2a² = e² + f²','a = e + f'],['dört a kare']],
['g11','Açıları dik olan paralelkenara [[dikdörtgen]] denir.',['eşkenar dörtgen','yamuk','deltoit'],['dikdörtgen']],
['g11','Dikdörtgende köşegenler [[eşit uzunluktadır]].',['dik kesişir','farklıdır','paraleldir'],['eşittir']],
['g11','Dikdörtgenin köşegeni [[√(a² + b²)]]dir.',['a + b','ab','2(a + b)'],['Pisagor ile']],
['g11','Dikdörtgenin içindeki bir P noktası için PA² + PC² = [[PB² + PD²]]dir.',['PA·PC','PB + PD','2PA²'],['karşı köşeler kuralı']],
['g11','Hem eşkenar dörtgen hem dikdörtgen olan dörtgen [[karedir]].',['yamuktur','deltoittir','paralelkenar değildir'],['kare']],
['g11','Karenin köşegenleri [[eşit ve dik]] olup birbirini ortalar.',['eşit fakat dik olmayan','dik fakat farklı','paralel'],['eş ve dik']],
['g11','Karede köşegen uzunluğu kenar uzunluğunun [[√2 katıdır]].',['2 katıdır','√3 katıdır','yarısıdır'],['kök 2 katı']],
['g11','Köşegeni d olan karenin alanı [[d²/2]]dir.',['d²','2d²','d²/4'],['köşegen karesinin yarısı']],
['g11','Çevresi sabit dikdörtgenler arasında alanı en büyük olan [[karedir]].',['uzun dikdörtgendir','eşkenar dörtgendir','paralelkenardır'],['kare']],
['g11','Paralelkenarda bir köşeden çizilen açıortay, karşı kenarla [[ikizkenar üçgen]] oluşturur.',['eşkenar üçgen','dik üçgen','çeşitkenar üçgen'],['ikizkenar']],
['g11','Paralelkenarda ardışık iki açının açıortayları [[dik kesişir]].',['paraleldir','çakışır','60° ile kesişir'],['90° ile kesişir']],
['g11','Kenar uzunluğu a olan eşkenar dörtgenin bir açısı 60° ise kısa köşegeni [[a]]dır.',['a√3','2a','a/2'],['kenara eşit']],
['g11','Kenar uzunluğu a olan eşkenar dörtgenin bir açısı 60° ise alanı [[a²√3/2]]dir.',['a²√3/4','a²','a²/2'],['iki eşkenar üçgen']],
['g11','Dikdörtgenin köşegenleri dikdörtgeni alanları [[eşit]] dört üçgene ayırır.',['farklı','iki çift farklı','orantısız'],['eş']],
['g11','Bir karenin kenarı 2 katına çıkarılırsa alanı [[4 katına]] çıkar.',['2 katına','8 katına','değişmez'],['dört katı']],
['g11','Paralelkenarda yükseklikler kenarlarla [[ters orantılıdır]] (a·hₐ = b·h_b).',['doğru orantılıdır','eşittir','ilişkisizdir'],['ters orantılı']]
);
TSORU.push(
['g11',5,'Bir paralelkenarın bir kenarı 12 cm ve bu kenara ait yüksekliği 7 cm’dir. Alanı kaç cm²’dir?',['38','42','76','84','168'],3,'12·7 = 84.',84],
['g11',5,'Köşegenleri 10 cm ve 24 cm olan eşkenar dörtgenin bir kenarı kaç cm’dir?',['12','13','14','17','26'],1,'Yarı köşegenler 5 ve 12 ⇒ kenar 13.',13],
['g11',5,'Köşegeni 10 cm olan karenin alanı kaç cm²’dir?',['25','40','50','100','200'],2,'d²/2 = 50.',50],
['g11',6,'ABCD paralelkenarında A açısı 2x + 30, B açısı 3x − 20’dir. A açısı kaç derecedir?',['82','90','98','102','108'],2,'Ardışık açılar bütünler: 5x + 10 = 180 ⇒ x = 34 ⇒ A = 2·34 + 30 = 98°.',98],
['g11',6,'Kenarları 6 ve 10 cm, aralarındaki açı 30° olan paralelkenarın alanı kaç cm²’dir?',['15','30','30√3','45','60'],1,'6·10·sin 30° = 30.',30],
['g11',6,'Boyutları 9 cm ve 12 cm olan dikdörtgenin köşegeni kaç cm’dir?',['13','14','15','16','21'],2,'√(81 + 144) = 15.',15],
['g11',7,'Aşağıdaki ABCD paralelkenarında AB = 10, AD = 6 ve A açısının açıortayı DC kenarını E noktasında kesiyor.'+pk(10,6,60,{ae:1})+'EC kaçtır?',['2','3','4','5','6'],2,'Açıortay ADE ikizkenar üçgenini oluşturur ⇒ DE = AD = 6 ⇒ EC = 10 − 6 = 4.',4],
['g11',7,'Bir kenarı 8 cm ve bir açısı 60° olan eşkenar dörtgenin uzun köşegeni kaç cm’dir?',['8','8√2','8√3','12','16'],2,'Kısa köşegen 8; uzun köşegen 2·(8√3/2) = 8√3.'],
['g11',8,'ABCD dikdörtgeninin içindeki bir P noktası için PA = 5, PB = 7 ve PC = 8’dir. PD kaçtır?',['4','2√10','√10','6','√41'],1,'PA² + PC² = PB² + PD² ⇒ 25 + 64 = 49 + PD² ⇒ PD² = 40 ⇒ PD = 2√10.',2*Math.sqrt(10)],
['g11',8,'Alanı 96 cm² olan ABCD paralelkenarında P, DC üzerinde bir noktadır. APB üçgeninin alanı kaç cm²’dir?',['24','32','48','64','96'],2,'Taban AB, yükseklik paralelkenarınki ⇒ yarısı 48.',48],
['g11',8,'Çevresi 52 cm olan bir eşkenar dörtgenin köşegenlerinden biri 10 cm’dir. Alanı kaç cm²’dir?',['60','100','120','130','240'],2,'Kenar 13; yarı köşegen 5 ⇒ diğer yarı 12 ⇒ köşegenler 10, 24 ⇒ alan 120.',120],
['g11',8,'Bir paralelkenarın kenarları 8 ve 12 cm’dir. 12 cm’lik kenara ait yükseklik 6 cm olduğuna göre 8 cm’lik kenara ait yükseklik kaç cm’dir?',['4','6','8','9','12'],3,'Alan 72 ⇒ 72/8 = 9.',9],
['g11',9,'ABCD karesinin içinde ABE eşkenar üçgeni çizilmiştir. DEC açısı kaç derecedir?',['120','135','150','160','165'],2,'AE = AD ⇒ DAE = 30°, ADE = AED = 75° ⇒ EDC = 15°; simetriden ECD = 15° ⇒ DEC = 150°.',150],
['g11',9,'Çevresi 28 cm ve alanı 48 cm² olan dikdörtgenin köşegeni kaç cm’dir?',['8','9','10','11','12'],2,'a + b = 14, ab = 48 ⇒ a² + b² = 196 − 96 = 100 ⇒ 10.',10],
['g11',9,'ABCD paralelkenarında A ve B açılarının açıortayları DC üzerinde aynı noktada kesişiyor. AD = 5 olduğuna göre paralelkenarın çevresi kaçtır?',['20','25','30','35','40'],2,'Her açıortay ikizkenar üçgen oluşturur ⇒ DE = 5, EC = 5 ⇒ AB = 10 ⇒ çevre 2(10 + 5) = 30.',30],
['g11',9,'Bir karenin kenarları %20 artırılırsa alanı yüzde kaç artar?',['20','40','44','48','144'],2,'1,2² = 1,44 ⇒ %44.',44],
['g11',10,'Eşkenar dörtgen ABCD’nin köşegenleri 12 ve 16 cm’dir. Köşegenlerin kesim noktasından bir kenara inen dikmenin uzunluğu kaç cm’dir?',['4','4,8','5','6','9,6'],1,'Kenar 10; dik üçgen 6–8–10’da hipotenüse yükseklik 6·8/10 = 4,8.',4.8],
['g11',10,'ABCD karesinin kenarı 12 cm’dir. E, BC’nin; F, CD’nin orta noktasıdır. AEF üçgeninin alanı kaç cm²’dir?',['36','48','54','60','72'],2,'144 − (36 + 36 + 18) = 54.',54],
['g11',10,'ABCD dikdörtgeninde AB = 16, BC = 12’dir. A’dan BD köşegenine inen dikmenin ayağı H ise BH kaçtır?',['6,4','7,2','9,6','10','12,8'],4,'BD = 20; ABD’de A dik ⇒ AB² = BH·BD ⇒ 256 = 20·BH ⇒ BH = 12,8.',12.8]
);
OZET.push(['g11','Paralelkenar, Eşkenar Dörtgen, Dikdörtgen, Kare',[
 'Paralelkenar: karşı kenarlar ve karşı açılar eş, ardışık açılar bütünler, köşegenler birbirini ortalar. Alan a·h = a·b·sin α.',
 'Köşegenler dört eş alanlı üçgen oluşturur; bir kenardan karşı kenardaki noktaya kurulan üçgen alanın yarısı.',
 'Açıortay karşı kenarla ikizkenar üçgen oluşturur; ardışık açıortaylar diktir.',
 'Eşkenar dörtgen: köşegenler dik ve açıortay; alan e·f/2; 4a² = e² + f².',
 'Dikdörtgen: köşegenler eşit, √(a² + b²); iç nokta için PA² + PC² = PB² + PD².',
 'Kare: köşegenler eşit ve dik; köşegen a√2; alan a² = d²/2.'],
 'Kare ve dikdörtgen sorularında çoğu zaman köşegen üzerinde dik üçgen kurup Pisagor ya da Öklid uygulamak yeterlidir.',
 [[pk(10,6,60,{kos:1}),'Paralelkenarda köşegenler birbirini ortalar']]]);
GEN.ekle({
 g11a:()=>{const a=R(4,20),h=R(3,15);const v=a*h;return SN(v,[v/2,a+h,2*(a+h),v+a].filter((x,i,ar)=>x!==v&&Number.isInteger(x)&&ar.indexOf(x)===i),'g11',1,`Bir paralelkenarın bir kenarı ${a} cm ve bu kenara ait yüksekliği ${h} cm’dir. Alanı kaç cm²’dir?`,`${a}·${h} = <b>${v}</b>.`)},
 g11b:()=>{const [p,q,r]=P([[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15],[12,16,20],[7,24,25]]);const ask=P(['kenar','alan']);const v=ask==='kenar'?r:2*p*q;return SN(v,[ask==='kenar'?2*p*q:r,p+q,4*p*q,v+1].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g11',1,`Köşegenleri ${2*p} cm ve ${2*q} cm olan eşkenar dörtgenin ${ask==='kenar'?'bir kenarı kaç cm’dir':'alanı kaç cm²’dir'}?`,ask==='kenar'?`Yarı köşegenler ${p} ve ${q} dik ⇒ kenar <b>${r}</b>.`:`e·f/2 = ${2*p}·${2*q}/2 = <b>${v}</b>.`)},
 g11c:()=>{const d=2*R(2,12);const v=d*d/2;return SN(v,[d*d,d*d/4,2*d,v+d].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g11',1,`Köşegeni ${d} cm olan karenin alanı kaç cm²’dir?`,`d²/2 = ${d*d}/2 = <b>${v}</b>.`)},
 g11d:()=>{const x=R(15,45),a=R(1,4),b=R(1,4),c=R(-20,40);const d=180-(a+b)*x-c;if(Math.abs(d)>60)return null;const A=a*x+c;if(A<=0||A>=180)return null;return SN(A,[180-A,x,A+10,a*x].filter((q,i,ar)=>q!==A&&ar.indexOf(q)===i),'g11',2,`ABCD paralelkenarında A açısı ${a===1?'':a}x ${c<0?'− '+(-c):c?'+ '+c:''}, B açısı ${b===1?'':b}x ${d<0?'− '+(-d):d?'+ '+d:''}’dir. A açısı kaç derecedir?`.replace(/ ’dir/,'’dir'),`Ardışık açılar bütünler: ${a+b}x ${c+d<0?'− '+(-(c+d)):'+ '+(c+d)} = 180 ⇒ x = ${x} ⇒ <b>A = ${A}°</b>.`)},
 g11e:()=>{const a=R(2,14),b=R(2,14),ang=P([30,150,90]);const v=ang===90?a*b:a*b/2;if(!Number.isInteger(v))return null;return SN(v,[a*b/2===v?a*b:a*b/2,v/2,a+b,2*v].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g11',1,`Kenarları ${a} ve ${b} cm, aralarındaki açı ${ang}° olan paralelkenarın alanı kaç cm²’dir?`,`${a}·${b}·sin ${ang}° = <b>${v}</b>.`)},
 g11f:()=>{const ad=R(3,10),ab=ad+R(1,10);const v=ab-ad;return SN(v,[ad,ab,ab-v===v?v+1:ab-v,v+1].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g11',2,`ABCD paralelkenarında AB = ${ab}, AD = ${ad} ve A açısının açıortayı DC kenarını E noktasında kesiyor. EC kaçtır?${pk(ab,ad,60,{ae:1})}`,`ADE ikizkenar ⇒ DE = ${ad} ⇒ EC = ${ab} − ${ad} = <b>${v}</b>.`)},
 g11g:()=>{const pa=R(2,9),pb=R(2,9),pc=R(2,9);const d2=pa*pa+pc*pc-pb*pb;if(d2<=0)return null;const r=Math.sqrt(d2);let k=1;for(let i=Math.floor(r);i>1;i--)if(d2%(i*i)===0){k=i;break}const d=Number.isInteger(r)?String(r):k>1?`${k}√${d2/(k*k)}`:`√${d2}`;const vv=x=>{const m=x.match(/^(\d*)√(\d+)$/);return m?(+(m[1]||1))*Math.sqrt(+m[2]):+x};return Object.assign(S(d,[`√${d2+pb}`,`√${pa*pa+pb*pb}`,String(Math.round(r)+1),`√${Math.abs(d2-2)}`,`√${d2+7}`].filter(x=>x!==d&&Math.abs(vv(x)-r)>1e-6).slice(0,4),'g11',3,`ABCD dikdörtgeninin içindeki bir P noktası için PA = ${pa}, PB = ${pb} ve PC = ${pc}’dir. PD kaçtır?`.replace(/(\d+)’dir/,'$1 birimdir'),`PA² + PC² = PB² + PD² ⇒ PD² = ${pa*pa} + ${pc*pc} − ${pb*pb} = ${d2} ⇒ <b>${d}</b>.`),{kontrol:r})},
 g11h:()=>{const A=2*R(10,60);return SN(A/2,[A/4,A,A/3,A/2+2],'g11',2,`Alanı ${A} cm² olan ABCD paralelkenarında P, DC üzerinde bir noktadır. APB üçgeninin alanı kaç cm²’dir?`,`Taban AB, yükseklik paralelkenarınki ⇒ <b>${A/2}</b>.`)},
 g11i:()=>{const [p,q,r]=P([[5,12,13],[3,4,5],[6,8,10],[8,15,17],[9,12,15]]);const C=4*r,e=2*p;const v=2*p*q;return SN(v,[p*q,4*p*q,r*r,v+r].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g11',3,`Çevresi ${C} cm olan bir eşkenar dörtgenin köşegenlerinden biri ${e} cm’dir. Alanı kaç cm²’dir?`,`Kenar ${r}; yarı köşegen ${p} ⇒ diğer yarı ${q} ⇒ köşegenler ${e} ve ${2*q} ⇒ <b>${v}</b>.`)},
 g11j:()=>{const a=R(4,16),b=R(4,16),ha=R(2,b);const A=a*ha;if(A%b)return null;const hb=A/b;return SN(hb,[ha,a*b/ha|0||hb+1,hb+1,A/a].filter((x,i,ar)=>x!==hb&&ar.indexOf(x)===i),'g11',2,`Bir paralelkenarın kenarları ${a} ve ${b} cm’dir. ${a} cm’lik kenara ait yükseklik ${ha} cm olduğuna göre ${b} cm’lik kenara ait yükseklik kaç cm’dir?`,`Alan ${A} ⇒ ${A}/${b} = <b>${hb}</b>.`)},
 g11k:()=>{const [p,q,r]=P([[6,8,10],[5,12,13],[8,6,10],[9,12,15],[12,5,13],[8,15,17]]);const C=2*(p+q),A=p*q;return SN(r,[p+q,r+1,Math.round(Math.sqrt(A)),r-1].filter((x,i,a)=>x!==r&&a.indexOf(x)===i),'g11',3,`Çevresi ${C} cm ve alanı ${A} cm² olan dikdörtgenin köşegeni kaç cm’dir?`,`a + b = ${p+q}, ab = ${A} ⇒ a² + b² = ${(p+q)**2} − ${2*A} = ${r*r} ⇒ <b>${r}</b>.`)},
 g11l:()=>{const p=P([10,20,25,30,50]);const v=+(((1+p/100)**2-1)*100).toFixed(2);return SN(v,[2*p,p,p*p/100,v+p].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g11',2,`Bir karenin kenarları %${p} artırılırsa alanı yüzde kaç artar?`,`(${1+p/100})² = ${+((1+p/100)**2).toFixed(4)} ⇒ <b>%${fmt(v)}</b> artış.`.replace(/\./g,','))}
});
})();
