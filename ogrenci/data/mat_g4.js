// Geometri g4 — Dik Üçgende Trigonometrik Oranlar. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr,gcd}=GENH;
const dikU=(b,c,o)=>{const w=300,h=210,pad=30;const sc=Math.min((w-2*pad-40)/Math.max(b,c)/1.05,(h-2*pad)/Math.max(b,c)/1.05);const L=pad+28;const A=[L,h-pad],B=[L,h-pad-c*sc],C=[L+b*sc,h-pad];return SK.cokgen([A,B,C],Object.assign({ad:['A','B','C'],dik:[0]},o||{}))};
const q=(a,b)=>{const g=gcd(a,b);return b/g===1?String(a/g):`${a/g}/${b/g}`};
TBILGI.push(
['g4','Dik üçgende bir dar açının sinüsü, [[karşı dik kenarın hipotenüse]] oranıdır.',['komşu dik kenarın hipotenüse','karşı kenarın komşu kenara','hipotenüsün karşı kenara'],['karşı/hipotenüs']],
['g4','Dik üçgende bir dar açının kosinüsü, [[komşu dik kenarın hipotenüse]] oranıdır.',['karşı dik kenarın hipotenüse','karşı kenarın komşu kenara','komşu kenarın karşı kenara'],['komşu/hipotenüs']],
['g4','Dik üçgende bir dar açının tanjantı, [[karşı dik kenarın komşu dik kenara]] oranıdır.',['komşu dik kenarın karşı dik kenara','karşı kenarın hipotenüse','hipotenüsün komşu kenara'],['karşı/komşu']],
['g4','Dik üçgende bir dar açının kotanjantı, [[komşu dik kenarın karşı dik kenara]] oranıdır.',['karşı kenarın komşu kenara','komşu kenarın hipotenüse','karşı kenarın hipotenüse'],['komşu/karşı']],
['g4','Dar açılar için sin x ve cos x değerleri [[0 ile 1]] arasındadır.',['−1 ile 0','1 ile 2','0 ile 2'],['0 ile 1 arası']],
['g4','Tümler iki açıdan birinin sinüsü diğerinin [[kosinüsüne]] eşittir.',['tanjantına','sinüsüne','kotanjantına'],['kosinüsü']],
['g4','Tümler iki açıdan birinin tanjantı diğerinin [[kotanjantına]] eşittir.',['tanjantına','sinüsüne','kosinüsüne'],['kotanjantı']],
['g4','Dik üçgende 30° karşısındaki kenarın hipotenüse oranı [[1/2]]dir.',['√3/2','√2/2','1'],['yarım']],
['g4','sin 45° = [[√2/2]]dir.',['1/2','√3/2','1'],['kök 2 bölü 2']],
['g4','sin 60° = [[√3/2]]dir.',['1/2','√2/2','√3'],['kök 3 bölü 2']],
['g4','cos 30° = [[√3/2]]dir.',['1/2','√2/2','√3/3'],['kök 3 bölü 2']],
['g4','tan 30° = [[√3/3]]tür.',['√3','1','1/2'],['1/√3']],
['g4','tan 60° = [[√3]]tür.',['√3/3','1','2'],['kök 3']],
['g4','İkizkenar dik üçgende dar açının karşı kenarının komşu kenara oranı [[1]]dir.',['0','√3','√2'],['bir']],
['g4','Bir dar açının ölçüsü arttıkça sinüsü [[artar]].',['azalır','değişmez','sıfırlanır'],['büyür']],
['g4','Bir dar açının ölçüsü arttıkça kosinüsü [[azalır]].',['artar','değişmez','1 olur'],['küçülür']],
['g4','Bir dar açının ölçüsü arttıkça tanjantı [[artar]].',['azalır','değişmez','1’de sabitlenir'],['büyür']],
['g4','Her dar açı için sin²x + cos²x = [[1]]dir.',['0','2','tan x'],['bir']],
['g4','tan x = sin x / [[cos x]]tir.',['sin x','tan x','cot x'],['kosinüs']],
['g4','tan x · cot x = [[1]]dir.',['0','sin x','2'],['bir']],
['g4','Yerden bakılan bir noktaya göz hizasından yukarı doğru oluşan açıya [[yükselme açısı]] denir.',['alçalma açısı','dış açı','tümler açı'],['yükselme açısı']],
['g4','Yüksekten aşağıdaki bir noktaya bakarken yatayla oluşan açıya [[alçalma açısı]] denir.',['yükselme açısı','iç açı','dik açı'],['alçalma açısı']],
['g4','Yükselme ve alçalma açıları, paralel yatay doğrular nedeniyle [[eşittir]].',['bütünlerdir','tümlerdir','farklıdır'],['iç ters açılar olarak eş']],
['g4','Bir üçgenin alanı, iki kenar ve aradaki açının sinüsü ile [[(1/2)·b·c·sin A]] biçiminde bulunur.',['b·c·sin A','b·c·cos A','(1/2)·b·c·cos A'],['yarım bc sin A']],
['g4','Hipotenüsü 1 olan dik üçgende x açısının karşısındaki kenar [[sin x]]tir.',['cos x','tan x','cot x'],['sinüs']],
['g4','Bir rampanın eğimi, dikey yükselişin yatay uzaklığa oranıdır; bu oran eğim açısının [[tanjantıdır]].',['sinüsüdür','kosinüsüdür','kotanjantıdır'],['tan değeri']],
['g4','sin x = 3/5 ise x’in komşu kenarı 4 ve cos x = [[4/5]] olur.',['3/4','5/4','5/3'],['dört bölü beş']],
['g4','sin 2x = 2sin x·cos x formülü dik üçgende [[iki kat açı]] hesaplarında kullanılır.',['yarım açı','dış açı','tümler açı'],['2x için']],
['g4','tan x = 1 olan dar açı [[45°]]dir.',['30°','60°','90°'],['kırk beş derece']],
['g4','cos x = 1/2 olan dar açı [[60°]]dir.',['30°','45°','90°'],['altmış derece']]
);
TSORU.push(
['g4',5,'ABC dik üçgeninde A açısı dik, AB = 5 ve BC = 13’tür. sin C değeri kaçtır?',['5/12','5/13','12/13','12/5','13/5'],1,'sin C = karşı/hipotenüs = AB/BC = 5/13.',5/13],
['g4',5,'x dar açı ve tan x = 3/4 olduğuna göre sin x + cos x kaçtır?',['1','6/5','7/5','8/5','7/4'],2,'Kenarlar 3, 4, 5 ⇒ 3/5 + 4/5 = 7/5.',7/5],
['g4',5,'sin 30° + cos 60° + tan 45° toplamı kaçtır?',['1','3/2','2','5/2','3'],2,'1/2 + 1/2 + 1 = 2.',2],
['g4',6,'Aşağıdaki ABC dik üçgeninde A açısı dik, AC = 8 cm ve C açısı 30°’dir.'+dikU(8,4.62,{aci:{2:'30°'},kenar:{2:'8'}})+'Buna göre BC kaç cm’dir?',['8√3/3','16√3/3','16','8√3','12'],1,'cos 30° = AC/BC ⇒ √3/2 = 8/BC ⇒ BC = 16/√3 = 16√3/3.'],
['g4',6,'sin x = cos 20° olduğuna göre dar açı x kaç derecedir?',['20','40','60','70','80'],3,'Tümler açılar: x = 70°.',70],
['g4',6,'tan 20° · tan 70° · sin 30° çarpımı kaçtır?',['1/4','1/2','√3/2','1','2'],1,'tan 20° · tan 70° = 1 ⇒ 1·1/2 = 1/2.',1/2],
['g4',7,'Boyu 1,5 m olan bir öğrenci, 30 m uzaklıktaki bir binanın tepesini 45° yükselme açısıyla görmektedir. Binanın yüksekliği kaç m’dir?',['28,5','30','31,5','32','45'],2,'tan 45° = h/30 ⇒ h = 30; göz hizası eklenince 31,5 m.',31.5],
['g4',7,'x dar açı ve cos x = 0,6 olduğuna göre tan x kaçtır?',['3/4','4/5','4/3','5/3','5/4'],2,'cos 0,6 = 3/5 ⇒ karşı 4 ⇒ tan = 4/3.',4/3],
['g4',8,'Kenarları 6 cm ve 10 cm, aralarındaki açı 30° olan üçgenin alanı kaç cm²’dir?',['12','15','15√3','30','30√3'],1,'(1/2)·6·10·sin 30° = 15.',15],
['g4',8,'Yüksekliği 40 m olan bir deniz fenerinin tepesinden bakan bir gözlemci denizdeki bir tekneyi 30° alçalma açısıyla görmektedir. Teknenin fenerin dibine uzaklığı kaç m’dir?',['20','40','40√3','80','40√3/3'],2,'tan 30° = 40/d ⇒ d = 40√3.'],
['g4',8,'ABC dik üçgeninde A dik, sin B = 2/3 ve AC = 6 olduğuna göre AB kaçtır?',['3√5','4','2√5','9','3√13'],0,'sin B = AC/BC ⇒ BC = 9 ⇒ AB = √(81 − 36) = √45 = 3√5.'],
['g4',8,'(sin²37° + cos²37°)/(tan 25° · tan 65°) ifadesinin değeri kaçtır?',['0','1/2','1','2','√3'],2,'Pay 1, payda 1 ⇒ 1.',1],
['g4',9,'Bir dik üçgende dar açılardan biri x’tir. sin x = 2cos x olduğuna göre sin x · cos x kaçtır?',['1/5','2/5','1/2','3/5','4/5'],1,'tan x = 2 ⇒ kenarlar 1, 2, √5 ⇒ (2/√5)(1/√5) = 2/5.',2/5],
['g4',9,'Bir ağacın gölgesinin uzunluğu, ağacın boyunun √3 katıdır. Güneş ışınlarının yerle yaptığı açı kaç derecedir?',['15','30','45','60','75'],1,'tan α = boy/gölge = 1/√3 ⇒ α = 30°.',30],
['g4',9,'ABC dik üçgeninde A dik ve AH ⊥ BC’dir. AB = 6 ve B açısı 60° olduğuna göre HC kaçtır?',['3','6','9','3√3','6√3'],2,'BH = AB·cos 60° = 3. BC = AB/cos 60° = 12 ⇒ HC = 12 − 3 = 9.',9],
['g4',9,'Eğimi %20 olan bir yolda yatayda 150 m ilerleyen bir araç kaç m yükselmiş olur?',['20','25','30','35','40'],2,'tan α = 0,2 ⇒ 150·0,2 = 30.',30],
['g4',10,'Bir gözlemci bir kulenin tepesini 30° yükselme açısıyla görmektedir. Kuleye doğru 20 m yürüdüğünde aynı noktayı 60° açıyla görüyor. Kulenin yüksekliği kaç m’dir? (Gözlemcinin boyu ihmal edilecektir.)',['10','10√3','20','20√3','30'],1,'h = x√3 ve h = (x + 20)/√3 ⇒ 3x = x + 20 ⇒ x = 10 ⇒ h = 10√3.'],
['g4',10,'x dar açı ve sin x − cos x = 1/5 olduğuna göre sin x · cos x kaçtır?',['6/25','12/25','2/5','24/25','1/5'],1,'(sin − cos)² = 1 − 2sin cos = 1/25 ⇒ sin cos = 12/25.',12/25],
['g4',10,'Kenarları 8 ve 12 olan bir paralelkenarın dar açısı 30° olduğuna göre alanı kaçtır?',['24','48','48√3','96','24√3'],1,'Alan = 8·12·sin 30° = 48.',48]
);
OZET.push(['g4','Dik Üçgende Trigonometrik Oranlar',[
 'sin = karşı/hipotenüs, cos = komşu/hipotenüs, tan = karşı/komşu, cot = komşu/karşı.',
 'Tümler açılar: sin x = cos(90° − x), tan x = cot(90° − x); tan x · tan(90° − x) = 1.',
 'Özel değerler: sin 30 = 1/2, sin 45 = √2/2, sin 60 = √3/2; tan 30 = √3/3, tan 45 = 1, tan 60 = √3.',
 'Dar açı büyüdükçe sin ve tan artar, cos azalır. sin² + cos² = 1, tan = sin/cos.',
 'Yükselme ve alçalma açıları eş. Göz hizası yüksekliği varsa sonuca eklenir.',
 'Alan: (1/2)·b·c·sin A; paralelkenar alanı a·b·sin α. Eğim = tan α.'],
 'Oran verilen sorularda dik üçgeni çiz, kenarlara oranın pay ve paydasını yaz, eksik kenarı Pisagor ile bul.',
 [[dikU(4,3,{aci:{2:'x'},kenar:{0:'karşı',1:'hipotenüs',2:'komşu'}}),'x açısına göre karşı, komşu ve hipotenüs']]]);
const TR=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[9,40,41]];
GEN.ekle({
 g4a:()=>{let [a,b,c]=P(TR);if(P([0,1])){[a,b]=[b,a]}// AB = a, AC = b, BC = c
  const ang=P(['B','C']),fn=P(['sin','cos','tan']);const kar=ang==='B'?b:a,kom=ang==='B'?a:b;const v={sin:[kar,c],cos:[kom,c],tan:[kar,kom]}[fn];const d=q(v[0],v[1]);return Object.assign(S(d,[q(kom,c),q(kar,c),q(kar,kom),q(kom,kar),q(c,kar)].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i).slice(0,4),'g4',1,`ABC dik üçgeninde A açısı dik, AB = ${a}, AC = ${b} ve BC = ${c}’dir. ${fn} ${ang} değeri kaçtır?${dikU(b,a,{kenar:{0:String(a),1:String(c),2:String(b)}})}`,`${ang} açısına göre karşı kenar ${kar}, komşu kenar ${kom}, hipotenüs ${c} ⇒ ${fn} ${ang} = <b>${d}</b>.`),{kontrol:v[0]/v[1]})},
 g4b:()=>{const [a,b,c]=P(TR);const ask=P(['sin + cos','sin · cos','cos − sin'].slice(0,2));const num=ask==='sin + cos'?a+b:a*b,den=ask==='sin + cos'?c:c*c;const d=q(num,den);return Object.assign(S(d,[q(a+b,b),q(a*b,c),q(b-a<0?a-b:b-a,c),q(a+b,c*c)].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i),'g4',2,`x dar açı ve tan x = ${a}/${b} olduğuna göre ${ask==='sin + cos'?'sin x + cos x':'sin x · cos x'} kaçtır?`,`Kenarlar ${a}, ${b}, ${c} ⇒ sin x = ${a}/${c}, cos x = ${b}/${c} ⇒ <b>${d}</b>.`),{kontrol:num/den})},
 g4c:()=>{const x=R(5,85);const fn=P([['sin','cos'],['cos','sin'],['tan','cot'],['cot','tan']]);const v=90-x;return SN(v,[x,180-x,90+x>180?v+10:90+x,Math.abs(45-x)+45===v?v+5:Math.abs(45-x)+45].filter((z,i,a)=>z!==v&&a.indexOf(z)===i),'g4',1,`${fn[0]} y = ${fn[1]} ${x}° olduğuna göre dar açı y kaç derecedir?`,`Tümler açılar: y = 90 − ${x} = <b>${v}°</b>.`)},
 g4d:()=>{const d0=P([10,20,24,30,36,40,50,60]),g=P([1.5,1.6,1.7,1.8]),ang=P([45,30,60]);const val={45:`${d0}`,30:`${d0}√3/3`,60:`${d0}√3`}[ang];const dd=ang===45?String(d0+g).replace('.',','):`${val} + ${String(g).replace('.',',')}`;const opts=ang===45?[String(d0).replace('.',','),String(d0+2*g).replace('.',','),String(d0-g).replace('.',','),String(2*d0).replace('.',',')]:[val,`${val} − ${String(g).replace('.',',')}`,`${d0} + ${String(g).replace('.',',')}`,`${2*d0} + ${String(g).replace('.',',')}`];const r=S(dd,opts,'g4',2,`Boyu ${String(g).replace('.',',')} m olan bir öğrenci, ${d0} m uzaklıktaki bir binanın tepesini ${ang}° yükselme açısıyla görmektedir. Binanın yüksekliği kaç m’dir?`,`tan ${ang}° = h/${d0} ⇒ h = ${val}; göz yüksekliği eklenir ⇒ <b>${dd}</b> m.`);return ang===45?Object.assign(r,{kontrol:d0+g}):r},
 g4e:()=>{const tr=P(TR);const [a,b,c]=tr;const d=q(b,a);return Object.assign(S(d,[q(a,b),q(a,c),q(c,b),q(b,c)].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i),'g4',1,`x dar açı ve cos x = ${a}/${c} olduğuna göre tan x kaçtır?`,`Komşu ${a}, hipotenüs ${c} ⇒ karşı ${b} ⇒ tan x = <b>${d}</b>.`),{kontrol:b/a})},
 g4f:()=>{const a=R(2,12),b=R(2,12),ang=P([30,150,90]);const v=a*b/2*(ang===90?1:0.5);const d=fmt(v);return SN(v,[a*b,a*b/4,v+a,(a+b)/2].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g4',2,`Kenarları ${a} cm ve ${b} cm, aralarındaki açı ${ang}° olan üçgenin alanı kaç cm²’dir?`,`(1/2)·${a}·${b}·sin ${ang}° = <b>${d}</b>.`)},
 g4g:()=>{const h=P([10,20,30,40,50,60]),ang=P([30,45,60]);const d={30:`${h}√3`,45:`${h}`,60:`${h}√3/3`}[ang];return S(d,[`${h}√3`,`${h}`,`${h}√3/3`,`${2*h}`,`${h/2}`].filter(x=>x!==d).slice(0,4),'g4',2,`Yüksekliği ${h} m olan bir kulenin tepesinden bakan bir gözlemci yerdeki bir noktayı ${ang}° alçalma açısıyla görmektedir. Bu noktanın kulenin dibine uzaklığı kaç m’dir?`,`tan ${ang}° = ${h}/d ⇒ <b>d = ${d}</b>.`)},
 g4h:()=>{const k=P([2,3,4]);// sin x = k cos x -> tan = k -> sin cos = k/(1+k²)
  const d=q(k,1+k*k);return Object.assign(S(d,[q(1,1+k*k),q(k,1+k),q(k*k,1+k*k),q(1,k)].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i),'g4',3,`Bir dik üçgende dar açılardan biri x’tir. sin x = ${k}·cos x olduğuna göre sin x · cos x kaçtır?`,`tan x = ${k} ⇒ kenarlar 1, ${k}, √${1+k*k} ⇒ sin x cos x = ${k}/${1+k*k} = <b>${d}</b>.`),{kontrol:k/(1+k*k)})},
 g4i:()=>{const yatay=P([50,100,120,150,200,250,300]),e=P([5,8,10,12,15,20,25]);const v=yatay*e/100;return SN(v,[yatay*e/10,v*2,yatay-v,e],'g4',1,`Eğimi %${e} olan bir yolda yatayda ${yatay} m ilerleyen bir araç kaç m yükselmiş olur?`,`tan α = ${e/100} ⇒ ${yatay}·${String(e/100).replace('.',',')} = <b>${fmt(v)}</b> m.`)},
 g4j:()=>{const d=P([10,20,30,40]);const x=d/2;// 30 & 60 problem: h = x√3, x = d/2
  const dd=`${x}√3`;return S(dd,[`${x}`,`${d}`,`${d}√3`,`${x}√3/3`],'g4',3,`Bir gözlemci bir kulenin tepesini 30° yükselme açısıyla görmektedir. Kuleye doğru ${d} m yürüdüğünde aynı noktayı 60° açıyla görüyor. Kulenin yüksekliği kaç m’dir? (Gözlemcinin boyu ihmal edilecektir.)`,`h = x√3 ve h = (x + ${d})/√3 ⇒ 3x = x + ${d} ⇒ x = ${x} ⇒ <b>h = ${dd}</b>.`)},
 g4k:()=>{const [a,b,c]=P(TR);const v=Math.abs(b-a);const d=q(a*b,c*c);return Object.assign(S(d,[q(2*a*b,c*c),q(v,c),q(a*b,c),q(a+b,c)].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i),'g4',3,`x dar açı ve ${b>a?'cos x − sin x':'sin x − cos x'} = ${q(v,c)} olduğuna göre sin x · cos x kaçtır?`,`Kare: 1 − 2 sin x cos x = ${q(v*v,c*c)} ⇒ sin x cos x = <b>${d}</b>.`),{kontrol:a*b/(c*c)})}
});
})();
