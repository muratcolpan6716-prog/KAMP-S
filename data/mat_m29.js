// Matematik m29 — Yönlü Açılar, Birim Çember ve Trigonometrik Fonksiyonlar. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr,gcd}=GENH;
const rad=d=>{const g=gcd(Math.abs(d),180);const p=d/g,q=180/g;return (p===1?'':p===-1?'−':fmt(p))+'π'+(q===1?'':'/'+q)};
TBILGI.push(
['m29','Başlangıç kenarından bitiş kenarına saat yönünün tersine ölçülen açı [[pozitif yönlü]] açıdır.',['negatif yönlü','dik açı','doğru açı'],['pozitif']],
['m29','Saat yönünde ölçülen açılar [[negatif yönlüdür]].',['pozitif yönlüdür','sıfırdır','tanımsızdır'],['negatif']],
['m29','Yarıçap uzunluğundaki yayı gören merkez açının ölçüsüne [[1 radyan]] denir.',['1 derece','1 grad','π radyan'],['radyan']],
['m29','180° = [[π]] radyandır.',['2π','π/2','1'],['pi radyan']],
['m29','Derece D, radyan R ise [[D/180 = R/π]] bağıntısı vardır.',['D/π = R/180','D·R = 180','D + R = π'],['D/180 = R/π']],
['m29','Bir açının 0° ile 360° arasındaki eş değer açısına [[esas ölçü]] denir.',['tümler açı','bütünler açı','referans açı'],['esas ölçüsü']],
['m29','Esas ölçü, açıdan 360°’nin uygun [[tam katları]] çıkarılarak bulunur.',['yarısı','karesi','kesirli katları'],['katları']],
['m29','Merkezi orijin, yarıçapı 1 birim olan çembere [[birim çember]] denir.',['trigonometrik çember değil','teğet çember','iç teğet çember'],['trigonometrik çember']],
['m29','Birim çemberde θ açısının bitiş kenarının çemberi kestiği noktanın apsisi [[cos θ]]dır.',['sin θ','tan θ','cot θ'],['kosinüs']],
['m29','Birim çemberde bitiş kenarının çemberi kestiği noktanın ordinatı [[sin θ]]dır.',['cos θ','tan θ','sec θ'],['sinüs']],
['m29','Her θ için sin²θ + cos²θ = [[1]]dir.',['0','2','tan θ'],['bir']],
['m29','tan θ = [[sin θ/cos θ]]dır.',['cos θ/sin θ','sin θ·cos θ','1/sin θ'],['sinüs bölü kosinüs']],
['m29','cot θ = [[cos θ/sin θ]]dır.',['sin θ/cos θ','1/cos θ','sin²θ'],['kosinüs bölü sinüs']],
['m29','tan θ · cot θ = [[1]]dir.',['0','−1','tan²θ'],['bir']],
['m29','sin θ ve cos θ değerleri [[[−1, 1]]] aralığındadır.',['[0, 1]','R','[−2, 2]'],['−1 ile 1 arası']],
['m29','I. bölgede tüm trigonometrik oranlar [[pozitiftir]].',['negatiftir','sıfırdır','tanımsızdır'],['artı']],
['m29','II. bölgede yalnız [[sinüs]] pozitiftir.',['kosinüs','tanjant','kotanjant'],['sin']],
['m29','III. bölgede tanjant ve [[kotanjant]] pozitiftir.',['sinüs','kosinüs','sekant'],['cot']],
['m29','IV. bölgede yalnız [[kosinüs]] pozitiftir.',['sinüs','tanjant','kotanjant'],['cos']],
['m29','sin(−x) = [[−sin x]]tir.',['sin x','cos x','−cos x'],['eksi sin x']],
['m29','cos(−x) = [[cos x]]tir.',['−cos x','sin x','−sin x'],['cos x']],
['m29','sin(180° − x) = [[sin x]]tir.',['−sin x','cos x','−cos x'],['sin x']],
['m29','cos(180° − x) = [[−cos x]]tir.',['cos x','sin x','−sin x'],['eksi cos x']],
['m29','sin(90° − x) = [[cos x]]tir.',['sin x','−cos x','tan x'],['cos x']],
['m29','f(x) = sin x ve f(x) = cos x fonksiyonlarının esas periyodu [[2π]]dir.',['π','π/2','4π'],['360°']],
['m29','f(x) = tan x ve f(x) = cot x fonksiyonlarının esas periyodu [[π]]dir.',['2π','π/2','3π'],['180°']],
['m29','f(x) = a·sin(bx + c) + d fonksiyonunun esas periyodu [[2π/|b|]]dir.',['π/|b|','2π·|b|','|b|/2π'],['2π/b']],
['m29','f(x) = a·tan(bx + c) fonksiyonunun esas periyodu [[π/|b|]]dir.',['2π/|b|','π·|b|','|b|'],['π/b']],
['m29','f(x) = a·sin x + d fonksiyonunun en büyük değeri [[|a| + d]]dir.',['a − d','d − |a|','a·d'],['|a|+d']],
['m29','sin x fonksiyonunun [−π/2, π/2] aralığına kısıtlanmışının tersi [[arcsin x]]tir.',['arccos x','arctan x','1/sin x'],['ters sinüs']],
['m29','arccos x fonksiyonunun görüntü kümesi [[[0, π]]] aralığıdır.',['[−π/2, π/2]','[0, 2π]','R'],['0 ile π']],
['m29','sin 30° = [[1/2]]dir.',['√3/2','√2/2','1'],['0,5']],
['m29','cos 60° = [[1/2]]dir.',['√3/2','0','√2/2'],['yarım']],
['m29','tan 45° = [[1]]dir.',['0','√3','√3/3'],['bir']]
);
const bc=(d,ad)=>{const r=1,x=Math.cos(d*Math.PI/180),y=Math.sin(d*Math.PI/180);return SK.grafik({aralik:[-1.5,1.5,-1.5,1.5],fonks:[{f:t=>Math.abs(t)<=1?Math.sqrt(1-t*t):NaN,ad:''},{f:t=>Math.abs(t)<=1?-Math.sqrt(1-t*t):NaN,ad:''}],dogru:[[[0,0],[x,y]],[[x,0],[x,y]]],nokta:[[x,y,ad||'P']]})};
TSORU.push(
['m29',5,'2340° lik açının esas ölçüsü kaç derecedir?',['60','120','180','240','300'],2,'2340 = 6·360 + 180 ⇒ 180°.',180],
['m29',5,'5π/6 radyanlık açı kaç derecedir?',['120','135','150','160','210'],2,'5·180/6 = 150°.',150],
['m29',5,'sin 150° + cos 120° + tan 135° toplamı kaçtır?',['−2','−1','0','1','2'],1,'1/2 + (−1/2) + (−1) = −1.',-1],
['m29',6,'f(x) = 3sin(4x − 1) + 2 fonksiyonunun esas periyodu aşağıdakilerden hangisidir?',['π/4','π/2','π','2π','8π'],1,'2π/4 = π/2.'],
['m29',6,'f(x) = 5 − 3cos 2x fonksiyonunun alabileceği en büyük değer kaçtır?',['2','3','5','7','8'],4,'cos 2x = −1 ⇒ 5 + 3 = 8.',8],
['m29',6,'θ dar açı ve sin θ = 5/13 olduğuna göre tan θ kaçtır?',['5/12','12/13','12/5','13/12','5/13'],0,'cos θ = 12/13 ⇒ tan θ = 5/12.',5/12],
['m29',7,'−1110° lik açının esas ölçüsü kaç derecedir?',['30','60','300','330','150'],3,'−1110 + 4·360 = 330°.',330],
['m29',7,'Aşağıdaki birim çemberde P noktası verilmiştir.'+bc(150,'P')+'P noktasının apsisi ile ordinatının çarpımı kaçtır?',['−√3/4','−1/4','√3/4','1/2','−√3/2'],0,'P = (cos 150°, sin 150°) = (−√3/2, 1/2) ⇒ çarpım −√3/4.'],
['m29',8,'π < x < 3π/2 ve tan x = 3/4 olduğuna göre sin x + cos x kaçtır?',['−7/5','−1/5','1/5','7/5','−3/5'],0,'III. bölge: sin x = −3/5, cos x = −4/5 ⇒ −7/5.',-7/5],
['m29',8,'sin x + cos x = 1/3 olduğuna göre sin x · cos x kaçtır?',['−8/9','−4/9','−1/3','4/9','2/9'],1,'(sin x + cos x)² = 1 + 2sin x cos x = 1/9 ⇒ sin x cos x = −4/9.',-4/9],
['m29',8,'Aşağıdakilerden hangisinin değeri negatiftir?',['sin 100°','cos 300°','tan 200°','cot 250°','cos 170°'],4,'170° II. bölgede ⇒ kosinüs negatif. Diğerleri pozitif.'],
['m29',8,'(sin 20° + cos 70°)/sin 200° ifadesinin değeri kaçtır?',['−2','−1','1/2','1','2'],0,'cos 70° = sin 20°; sin 200° = −sin 20° ⇒ 2sin 20°/(−sin 20°) = −2.',-2],
['m29',9,'f(x) = a·sin(bx) + c fonksiyonunun grafiği aşağıda verilmiştir.'+SK.grafik({aralik:[-0.5,7,-2,5],fonks:[{f:x=>2*Math.sin(x)+1+0*x,ad:'f',adx:6.3}],nokta:[[Math.PI/2,3,'(π/2, 3)'],[3*Math.PI/2,-1,'(3π/2, −1)']]})+'a > 0 ve b > 0 olduğuna göre a + b + c kaçtır?',['2','3','4','5','6'],2,'En büyük 3, en küçük −1 ⇒ a = 2, c = 1; periyot 2π ⇒ b = 1. Toplam 4.',4],
['m29',9,'arcsin(1/2) + arccos(−1/2) toplamı kaç radyandır?',['π/2','2π/3','5π/6','π','7π/6'],2,'π/6 + 2π/3 = 5π/6.'],
['m29',9,'cos²(π/8) + cos²(3π/8) toplamı kaçtır?',['1/2','√2/2','1','√2','2'],2,'cos(3π/8) = sin(π/8) ⇒ cos² + sin² = 1.',1],
['m29',9,'Bir dönme dolabın merkezi yerden 12 m yüksektedir ve yarıçapı 10 m’dir. t dakikadaki bir kabin yüksekliği h(t) = 12 − 10cos(πt/4) metredir. Kabin en yüksek noktaya ilk kez kaçıncı dakikada ulaşır?',['2','4','6','8','12'],1,'cos(πt/4) = −1 ⇒ πt/4 = π ⇒ t = 4.',4],
['m29',10,'f(x) = sin²x + 2cos x fonksiyonunun en büyük değeri kaçtır?',['1','√2','2','5/2','3'],2,'sin²x = 1 − cos²x ⇒ −c² + 2c + 1, c ∈ [−1, 1]; en büyük c = 1’de: 2.',2],
['m29',10,'x ∈ [0, 2π) olmak üzere tan x = −√3 ve sin x > 0 koşullarını sağlayan x kaç radyandır?',['π/3','2π/3','4π/3','5π/3','5π/6'],1,'tan negatif, sin pozitif ⇒ II. bölge; referans açı π/3 ⇒ 2π/3.'],
['m29',10,'f(x) = 2 + 3sin(πx/6) fonksiyonu için f(1) + f(2) + … + f(12) toplamı kaçtır?',['12','18','24','30','36'],2,'sin terimleri bir tam periyot (12) boyunca toplamda 0 eder ⇒ 12·2 = 24.',24]
);
OZET.push(['m29','Yönlü Açılar, Birim Çember ve Trigonometrik Fonksiyonlar',[
 'Yön: saat yönünün tersi pozitif. Radyan: D/180 = R/π. Esas ölçü: 360°’nin katlarını at (negatifse ekle).',
 'Birim çember: P(cos θ, sin θ). sin² + cos² = 1; tan = sin/cos; cot = cos/sin; tan·cot = 1.',
 'İşaretler: I tümü +, II sin +, III tan–cot +, IV cos +.',
 'İndirgeme: 180° ± x ve 360° − x’te fonksiyon adı aynı kalır; 90° ± x ve 270° ± x’te sin↔cos, tan↔cot. İşaret bölgeden.',
 'Periyot: sin, cos için 2π/|b|; tan, cot için π/|b|. a·sin x + d’nin değer aralığı [d − |a|, d + |a|].',
 'Özel açılar: sin 30 = 1/2, sin 45 = √2/2, sin 60 = √3/2; tan 30 = √3/3, tan 45 = 1, tan 60 = √3.',
 'Ters fonksiyonlar: arcsin ∈ [−π/2, π/2], arccos ∈ [0, π], arctan ∈ (−π/2, π/2).'],
 'İndirgemede işareti verilen açının bulunduğu bölgeye göre belirle, x’in kendisine göre değil.',
 [[bc(40,'P(cos θ, sin θ)'),'Birim çemberde açının kosinüsü apsis, sinüsü ordinattır']]]);
const T={0:[0,1],30:['1/2','√3/2'],45:['√2/2','√2/2'],60:['√3/2','1/2'],90:[1,0]};
GEN.ekle({
 m29a:()=>{const e=P([0,30,45,60,90,120,135,150,180,210,225,240,270,300,315,330]),k=R(1,8),sg=P([1,-1]);const a=sg>0?e+360*k:e-360*k;if(a===0)return null;const v=e;const n=Math.abs(a-e)/360;return SN(v,[(e+180)%360,(360-e)%360===e?(e+90)%360:(360-e)%360,(e+90)%360,Math.abs(a)%180===v?(v+60)%360:Math.abs(a)%180].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m29',1,`${fmt(a)}° lik açının esas ölçüsü kaç derecedir?`,`${sg>0?`${fmt(a)}’den ${n}·360 çıkarılır`:`${fmt(a)}’ye ${n}·360 eklenir`} ⇒ <b>${v}°</b>.`)},
 m29b:()=>{const d=P([15,18,20,30,36,40,45,60,72,120,135,150,210,225,240,270,300,315,330,450]);const r=rad(d);return SN(d,[d+30,d-15,180-d>0?180-d:d+60,2*d].filter((x,i,a)=>x!==d&&x>0&&a.indexOf(x)===i),'m29',1,`${r} radyanlık açı kaç derecedir?`,`π = 180° ⇒ ${r} = <b>${d}°</b>.`)},
 m29c:()=>{const b=P([1,2,3,4,5,6]),a=R(1,5),c=R(-3,3),d=R(-4,4),tip=P(['sin','cos','tan']);const per=tip==='tan'?Math.PI/b:2*Math.PI/b;const g=x=>{const q=x/Math.PI;const f=fr?null:0;const den=Math.round(1/q);return q===1?'π':Number.isInteger(q)?q+'π':Number.isInteger(1/q)?'π/'+(1/q):(()=>{for(let n=1;n<13;n++)for(let m=1;m<13;m++)if(Math.abs(n/m-q)<1e-9)return n+'π/'+m})()};const dd=g(per);return S(dd,[g(per*2),g(per/2),g(per*4)===dd?'3π':g(per*4),g(per*3)].filter((x,i,ar)=>x&&x!==dd&&ar.indexOf(x)===i),'m29',1,`f(x) = ${a}${tip}(${b===1?'':b}x ${c<0?'− '+(-c):c?'+ '+c:''}) ${d<0?'− '+(-d):d?'+ '+d:''} fonksiyonunun esas periyodu aşağıdakilerden hangisidir?`.replace(' )',')'),`${tip==='tan'?'π':'2π'}/|${b}| = <b>${dd}</b>.`)},
 m29d:()=>{const a=R(1,6),d=R(-5,8),s=P([1,-1]),ip=P(['büyük','küçük']);const v=ip==='büyük'?d+a:d-a;return SN(v,[ip==='büyük'?d-a:d+a,d,a,v+1].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m29',1,`f(x) = ${d} ${s>0?'+':'−'} ${a}cos ${P([2,3,''])}x fonksiyonunun alabileceği en ${ip} değer kaçtır?`.replace('cos x','cos x'),`cos değeri −1 ile 1 arasında ⇒ değer aralığı [${d-a}, ${d+a}] ⇒ en ${ip} <b>${v}</b>.`)},
 m29e:()=>{const tr=P([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[4,3,5],[12,5,13]]);const [o,k,h]=tr;const ask=P(['tan','cos','cot']);const val={tan:[o,k],cos:[k,h],cot:[k,o]}[ask];const g=gcd(val[0],val[1]);const d=`${val[0]/g}/${val[1]/g}`;return S(d,[`${o}/${h}`,`${h}/${k}`,`${k}/${o}`,`${o}/${k}`,`${h}/${o}`].filter((x,i,a)=>x!==d&&a.indexOf(x)===i).slice(0,4),'m29',2,`θ dar açı ve sin θ = ${o}/${h} olduğuna göre ${ask} θ kaçtır?`,`Karşı ${o}, hipotenüs ${h} ⇒ komşu ${k} ⇒ ${ask} θ = <b>${d}</b>.`)},
 m29f:()=>{const tr=P([[3,4,5],[5,12,13],[8,15,17],[4,3,5]]);const b=P([2,3,4]);const [o,k,h]=tr;const sg={2:[1,-1],3:[-1,-1],4:[-1,1]}[b];const sn=sg[0]*o,cs=sg[1]*k;const v=(sn+cs)/h;const bolge={2:'π/2 < x < π',3:'π < x < 3π/2',4:'3π/2 < x < 2π'}[b];const tanv=sn/cs;const tt=(tanv<0?'−':'')+`${o}/${k}`;return Object.assign(S(fr(sn+cs,h),[fr(-(sn+cs),h),fr(sn-cs,h),fr(o+k,h)===fr(sn+cs,h)?fr(o-k,h):fr(o+k,h),fr(cs-sn,h)].filter((x,i,a)=>x!==fr(sn+cs,h)&&a.indexOf(x)===i),'m29',3,`${bolge} ve tan x = ${tt} olduğuna göre sin x + cos x kaçtır?`,`${b}. bölge: sin x = ${fr(sn,h)}, cos x = ${fr(cs,h)} ⇒ <b>${fr(sn+cs,h)}</b>.`),{kontrol:v})},
 m29g:()=>{const p=R(-4,4),q=P([2,3,4,5,6]);if(Math.abs(p)>=q)return null;// s = p/q ; sin cos = (s^2 -1)/2
  const num=p*p-q*q,den=2*q*q;const d=fr(num,den);return S(d,[fr(-num,den),fr(num,q*q),fr(p*p,den),fr(num,4*q*q)].filter((x,i,a)=>x!==d&&a.indexOf(x)===i),'m29',3,`sin x + cos x = ${fr(p,q)} olduğuna göre sin x · cos x kaçtır?`,`Kare alınır: 1 + 2sin x cos x = ${fr(p*p,q*q)} ⇒ sin x cos x = <b>${d}</b>.`)},
 m29h:()=>{const fn=P(['sin','cos','tan']);const angs=[[100,'II'],[200,'III'],[300,'IV'],[50,'I'],[250,'III'],[160,'II'],[340,'IV'],[110,'II'],[290,'IV'],[220,'III']];const sign=(f,a)=>{const r=a*Math.PI/180;return Math.sign(f==='sin'?Math.sin(r):f==='cos'?Math.cos(r):Math.tan(r))};const neg=angs.filter(a=>sign(fn,a[0])<0),pos=angs.filter(a=>sign(fn,a[0])>0);const dg=P(neg);const cel=pos.sort(()=>Math.random()-.5).slice(0,4);if(cel.length<4)return null;return S(`${fn} ${dg[0]}°`,cel.map(a=>`${fn} ${a[0]}°`),'m29',2,`Aşağıdakilerden hangisinin değeri negatiftir?`,`${dg[0]}° ${dg[1]}. bölgededir; bu bölgede ${fn} negatiftir ⇒ <b>${fn} ${dg[0]}°</b>.`)},
 m29i:()=>{const a=R(1,4),c=R(-2,3),b=P([1,2]);const mx=a+c,mn=c-a;return SN(a+b+c,[a+c,mx+mn,a*b+c,a+b+c+1].filter((x,i,ar)=>x!==a+b+c&&ar.indexOf(x)===i),'m29',3,`f(x) = a·sin(bx) + c fonksiyonunun en büyük değeri ${mx}, en küçük değeri ${mn} ve esas periyodu ${b===1?'2π':'π'}’dir. a > 0 ve b > 0 olduğuna göre a + b + c kaçtır?`,`a = (${mx} − (${mn}))/2 = ${a}, c = (${mx} + (${mn}))/2 = ${c}, 2π/b = ${b===1?'2π':'π'} ⇒ b = ${b} ⇒ <b>${a+b+c}</b>.`)},
 m29j:()=>{const L=[['1/2',30],['−1/2',150],['√2/2',45],['−√2/2',135],['√3/2',30],['−√3/2',150],['1',0],['0',90]];const x=P(L.slice(0,6));const f=P(['arcsin','arccos']);let v;const map={'1/2':0.5,'−1/2':-0.5,'√2/2':Math.SQRT1_2,'−√2/2':-Math.SQRT1_2,'√3/2':Math.sqrt(3)/2,'−√3/2':-Math.sqrt(3)/2};v=Math.round((f==='arcsin'?Math.asin(map[x[0]]):Math.acos(map[x[0]]))*180/Math.PI);const d=v===0?'0':rad(v);return S(d,[rad(v+30||30),rad(180-v||60),rad(Math.abs(v)+60),rad(-v||45)].filter((y,i,a)=>y!==d&&a.indexOf(y)===i),'m29',2,`${f}(${x[0]}) ifadesinin değeri kaç radyandır?`,`${f} görüntü kümesi ${f==='arcsin'?'[−π/2, π/2]':'[0, π]'} ⇒ <b>${d}</b>.`)},
 m29k:()=>{const d=P([20,25,35,40,50,55,65,70,10,15]);const L=[[`sin ${d}° + cos ${90-d}°`,`sin ${180+d}°`,-2,`cos ${90-d}° = sin ${d}°, sin ${180+d}° = −sin ${d}°`],[`cos ${d}° + sin ${90-d}°`,`cos ${180-d}°`,-2,`sin ${90-d}° = cos ${d}°, cos ${180-d}° = −cos ${d}°`],[`sin ${180-d}°`,`sin ${d}°`,1,`sin ${180-d}° = sin ${d}°`],[`tan ${180+d}°`,`tan ${d}°`,1,`tan ${180+d}° = tan ${d}°`],[`cos ${360-d}°`,`cos ${d}°`,1,`cos ${360-d}° = cos ${d}°`],[`sin ${360-d}°`,`sin ${d}°`,-1,`sin ${360-d}° = −sin ${d}°`]];const [n,m,v,ac]=P(L);return SN(v,[-v,1,2,0,-1,-2].filter((x,i,a)=>x!==v&&a.indexOf(x)===i).slice(0,4),'m29',2,`(${n})/(${m}) ifadesinin değeri kaçtır?`,`${ac} ⇒ sonuç <b>${v}</b>.`)}
});
})();
