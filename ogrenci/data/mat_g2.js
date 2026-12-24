// Geometri g2 — Üçgende Açı-Kenar Bağıntıları, Üçgen Eşitsizliği ve Özel Üçgenler. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;
const ucK=(a,b,c,o)=>SK.cokgen(SK.ucgenNokta(a,b,c,300,210),Object.assign({ad:['A','B','C']},o||{}));
TBILGI.push(
['g2','Bir üçgende büyük açı karşısında [[büyük kenar]] bulunur.',['küçük kenar','eşit kenar','yükseklik'],['uzun kenar']],
['g2','Bir üçgende küçük kenar karşısında [[küçük açı]] bulunur.',['büyük açı','dik açı','dış açı'],['küçük açı']],
['g2','Eşit açılar karşısında [[eşit kenarlar]] bulunur.',['farklı kenarlar','yükseklikler','açıortaylar'],['eş kenarlar']],
['g2','Üçgen eşitsizliğine göre bir kenar, diğer iki kenarın farkının mutlak değerinden büyük, [[toplamından küçüktür]].',['toplamından büyüktür','toplamına eşittir','farkına eşittir'],['toplamından az']],
['g2','Kenarları 3 ve 7 olan bir üçgenin üçüncü kenarı [[4 ile 10 arasında]] olmalıdır.',['3 ile 7 arasında','0 ile 10 arasında','7 ile 10 arasında'],['4 < x < 10']],
['g2','Dik üçgende en uzun kenar [[hipotenüstür]].',['dik kenarlardan biridir','yüksekliktir','kenarortaydır'],['hipotenüs']],
['g2','Geniş açılı üçgende en uzun kenar [[geniş açının karşısındaki]] kenardır.',['dar açının karşısındaki','en küçük açının karşısındaki','tabandaki'],['geniş açı karşısı']],
['g2','A açısı geniş ise a² [[>]] b² + c²dir.',['<','=','≤'],['büyüktür']],
['g2','A açısı dar ise a² [[<]] b² + c²dir.',['>','=','≥'],['küçüktür']],
['g2','A açısı dik ise a² [[=]] b² + c²dir.',['>','<','≠'],['eşittir']],
['g2','İki kenarı eşit olan üçgene [[ikizkenar üçgen]] denir.',['eşkenar üçgen','çeşitkenar üçgen','dik üçgen'],['ikizkenar']],
['g2','İkizkenar üçgende taban açıları [[eşittir]].',['bütünlerdir','tümlerdir','farklıdır'],['eş']],
['g2','İkizkenar üçgende tepe açısından tabana inilen yükseklik aynı zamanda [[kenarortay ve açıortaydır]].',['yalnız yüksekliktir','teğettir','dış açıortaydır'],['kenarortay ve açıortay']],
['g2','Üç kenarı eşit olan üçgene [[eşkenar üçgen]] denir.',['ikizkenar üçgen','çeşitkenar üçgen','dik üçgen'],['eşkenar']],
['g2','Eşkenar üçgende yükseklik, kenarortay ve açıortay [[çakışıktır]].',['paraleldir','diktir','birbirinden farklıdır'],['aynı doğrudur']],
['g2','Kenarları farklı uzunlukta olan üçgene [[çeşitkenar üçgen]] denir.',['ikizkenar üçgen','eşkenar üçgen','ikizkenar dik üçgen'],['çeşitkenar']],
['g2','Kenar uzunluğu a olan eşkenar üçgenin yüksekliği [[a√3/2]]dir.',['a√2/2','a/2','a√3'],['a kök 3 bölü 2']],
['g2','Kenar uzunluğu a olan eşkenar üçgenin alanı [[a²√3/4]]tür.',['a²/2','a²√3/2','a²√2/4'],['a² kök 3 bölü 4']],
['g2','Bir üçgende iki açı eşit ise üçgen [[ikizkenardır]].',['eşkenardır','çeşitkenardır','diktir'],['ikizkenar']],
['g2','Bir üçgenin iki açısı 60° ise üçgen [[eşkenardır]].',['ikizkenar diktir','çeşitkenardır','geniş açılıdır'],['eşkenar']],
['g2','Üçgende dış açı, komşu olmayan her bir iç açıdan [[büyüktür]].',['küçüktür','eşittir','yarısıdır'],['fazladır']],
['g2','Bir üçgende kenarları tam sayı ve iki kenarı 5 ile 9 ise üçüncü kenar en çok [[13]] olabilir.',['14','12','9'],['on üç']],
['g2','İkizkenar üçgende eş kenarlar 6, taban x ise üçgen eşitsizliğine göre [[0 < x < 12]] olmalıdır.',['6 < x < 12','0 < x < 6','x > 12'],['x 12’den küçük']],
['g2','ABC üçgeninde A > B > C ise kenarlar arasında [[a > b > c]] sıralaması vardır.',['a < b < c','b > a > c','c > b > a'],['aynı sıralama']],
['g2','Bir üçgenin içinden alınan bir P noktası için PB + PC [[<]] AB + AC eşitsizliği vardır.',['>','=','≥'],['küçüktür']],
['g2','Kenar uzunlukları 5, 12 ve 13 olan üçgen bir [[dik üçgendir]].',['geniş açılı üçgendir','eşkenar üçgendir','dar açılı üçgendir'],['dik üçgen']],
['g2','Kenarları 4, 5 ve 7 olan üçgen [[geniş açılı]] bir üçgendir; çünkü 7² > 4² + 5².',['dar açılı','dik','eşkenar'],['geniş açılı']],
['g2','Kenarları 5, 6 ve 7 olan üçgen [[dar açılı]] bir üçgendir; çünkü 7² < 5² + 6².',['geniş açılı','dik','ikizkenar'],['dar açılı']],
['g2','İkizkenar dik üçgende hipotenüs, dik kenarın [[√2 katıdır]].',['2 katıdır','√3 katıdır','yarısıdır'],['kök 2 katı']],
['g2','30°–60°–90° üçgeninde 30° karşısındaki kenar hipotenüsün [[yarısıdır]].',['√3 katıdır','iki katıdır','√2/2 katıdır'],['yarısı']]
);
TSORU.push(
['g2',5,'Kenar uzunlukları 4 cm ve 9 cm olan bir üçgenin üçüncü kenarı tam sayı olduğuna göre kaç farklı değer alabilir?',['5','6','7','8','9'],2,'5 < x < 13 ⇒ 6, …, 12 ⇒ 7 değer.',7],
['g2',5,'ABC üçgeninde A = 70°, B = 50° olduğuna göre kenarların büyükten küçüğe sıralanışı hangisidir?',['a > b > c','a > c > b','b > a > c','c > a > b','c > b > a'],1,'C = 60° ⇒ A > C > B. Büyük açı karşısında büyük kenar olduğundan a > c > b.'],
['g2',5,'Kenar uzunluğu 8 cm olan eşkenar üçgenin yüksekliği kaç cm’dir?',['4','4√2','4√3','8√3','16'],2,'8√3/2 = 4√3.'],
['g2',6,'Kenarları 6, 8 ve x olan bir üçgen geniş açılı olup en uzun kenar x’tir. x’in alabileceği tam sayı değerleri toplamı kaçtır?',['24','33','36','37','46'],2,'x² > 36 + 64 = 100 ⇒ x > 10; üçgen eşitsizliği x < 14 ⇒ 11, 12, 13 ⇒ toplam 36.',36],
['g2',6,'İkizkenar bir üçgenin eş kenarları 7 cm’dir. Taban uzunluğu tam sayı olduğuna göre bu üçgenin çevresi en çok kaç cm olabilir?',['20','25','26','27','28'],3,'Taban < 14 ⇒ en çok 13 ⇒ çevre 27.',27],
['g2',6,'Bir ABC üçgeninde AB = AC ve B açısı 65° olduğuna göre A açısı kaç derecedir?',['40','50','55','60','65'],1,'180 − 130 = 50.',50],
['g2',7,'Aşağıdaki ABC üçgeninde AB = 5, AC = 7 ve BC = 9 cm’dir.'+ucK(9,7,5,{kenar:{0:'5',1:'9',2:'7'}})+'Bu üçgenin en büyük açısı hangisidir ve türü nedir?',['A, geniş açılı','B, dar açılı','C, dar açılı','A, dar açılı','B, geniş açılı'],0,'En büyük kenar BC = 9 ⇒ karşısı A. 81 > 25 + 49 = 74 ⇒ geniş açılı.'],
['g2',7,'Bir eşkenar üçgenin yüksekliği 6√3 cm olduğuna göre alanı kaç cm²’dir?',['18√3','24√3','36','36√3','72√3'],3,'a√3/2 = 6√3 ⇒ a = 12 ⇒ 144√3/4 = 36√3.'],
['g2',8,'ABC üçgeninde D, BC kenarı üzerinde bir noktadır. AD = 10 cm, DC = 6 cm ve ADC açısı geniştir. AC’nin alabileceği en küçük tam sayı değeri kaçtır?',['11','12','13','15','16'],1,'ADC üçgeninde D açısı geniş ⇒ AC² > 100 + 36 = 136 ⇒ AC > √136 ≈ 11,7 ⇒ en küçük tam sayı 12.',12],
['g2',8,'Bir üçgenin kenarları 2x − 1, x + 3 ve 8’dir. x’in alabileceği tam sayı değerlerinin sayısı kaçtır?',['5','6','7','8','9'],4,'(2x − 1) + (x + 3) > 8 ⇒ x > 2; (x + 3) + 8 > 2x − 1 ⇒ x < 12; diğer koşul her zaman sağlanır ⇒ 3 ≤ x ≤ 11 ⇒ 9 değer.',9],
['g2',8,'ABC üçgeninde AB = AC, BC tabanı üzerindeki D noktası için AD = BD’dir. BAD açısı 30° olduğuna göre DAC açısı kaç derecedir?',['60','75','80','90','100'],3,'BD = AD ⇒ ABD = 30° ⇒ C = 30°. A = 120° ⇒ DAC = 120 − 30 = 90°.',90],
['g2',8,'Bir dik üçgende dar açılardan biri 30° ve hipotenüs 14 cm’dir. 60° açının karşısındaki dik kenar kaç cm’dir?',['7','7√2','7√3','14√3','28'],2,'14·√3/2 = 7√3.'],
['g2',9,'ABC üçgeninde AB = 6, AC = 10 ve A açısı geniştir. BC tam sayı olduğuna göre BC’nin alabileceği kaç farklı değer vardır?',['2','3','4','5','6'],2,'BC² > 36 + 100 = 136 ⇒ BC ≥ 12; BC < 16 ⇒ 12, 13, 14, 15 ⇒ 4.',4],
['g2',9,'Bir ABC üçgeninde AB = BC = CA olup BC’nin uzantısı üzerinde CD = CA olacak şekilde D noktası alınıyor. ADB açısı kaç derecedir?',['15','20','30','45','60'],2,'ACD = 120°; CA = CD ⇒ CAD = CDA = 30°.',30],
['g2',9,'ABC üçgeninde P, üçgenin iç bölgesinde bir noktadır. AB = 7, AC = 9, BC = 10 cm olduğuna göre PA + PB + PC toplamının alabileceği en büyük tam sayı değeri kaçtır?',['13','17','25','26','52'],2,'Her iç nokta için PA + PB + PC, çevrenin yarısından (13) büyük, çevreden (26) küçüktür ⇒ en büyük tam sayı 25.',25],
['g2',9,'İkizkenar bir üçgende iki kenar 4 cm ve 9 cm’dir. Bu üçgenin çevresi kaç cm’dir?',['17','18','20','22','26'],3,'Eş kenarlar 4 olamaz (4 + 4 < 9) ⇒ 9, 9, 4 ⇒ çevre 22.',22],
['g2',10,'ABC üçgeninde AB = AC ve A açısı 20°’dir. AC üzerinde BD = BC olacak şekilde D noktası alınıyor. ABD açısı kaç derecedir?',['20','30','40','50','60'],4,'B = C = 80°. BD = BC ⇒ BDC = 80° ⇒ DBC = 20° ⇒ ABD = 80 − 20 = 60°.',60],
['g2',10,'Kenarları tam sayı olan ve çevresi 15 cm olan kaç farklı üçgen vardır? (Kenar uzunlukları sırasız alınacaktır.)',['5','6','7','8','9'],2,'a ≤ b ≤ c, c < 7,5 ⇒ c ≤ 7: (1,7,7), (2,6,7), (3,5,7), (3,6,6), (4,4,7), (4,5,6), (5,5,5) ⇒ 7 üçgen.',7],
['g2',10,'Bir dik üçgenin hipotenüsü 10 cm ve dar açılarından biri 45°’dir. Bu üçgenin alanı kaç cm²’dir?',['20','25','25√2','50','100'],1,'Dik kenarlar 5√2 ⇒ alan 50/2 = 25.',25]
);
OZET.push(['g2','Açı–Kenar Bağıntıları ve Özel Üçgenler',[
 'Büyük açı karşısında büyük kenar; eşit açılar karşısında eşit kenarlar.',
 'Üçgen eşitsizliği: |b − c| < a < b + c. Tam sayı kenarlarda sınırlar dahil edilmez.',
 'Açı türü: a² > b² + c² ise A geniş; a² = b² + c² ise dik; a² < b² + c² ise dar.',
 'İkizkenar: taban açıları eş; tepe yüksekliği kenarortay ve açıortaydır.',
 'Eşkenar: açılar 60°; yükseklik a√3/2; alan a²√3/4.',
 'Özel dik üçgenler: 45–45–90’da kenarlar k, k, k√2; 30–60–90’da k, k√3, 2k.',
 'İç bölgedeki P için: yarım çevre < PA + PB + PC < çevre.'],
 'İkizkenar üçgende hangi kenarın eş olduğu verilmemişse her iki durumu da üçgen eşitsizliğiyle kontrol et.',
 [[ucK(7,7,7,{kenar:{0:'a',1:'a',2:'a'},aci:{0:'60°',1:'60°',2:'60°'}}),'Eşkenar üçgen: tüm açılar 60°, yükseklik a√3/2']]]);
GEN.ekle({
 g2a:()=>{const a=R(2,12),b=R(a+1,20);const n=2*a-1;return SN(n,[n+1,n-1,2*a,b-a].filter((x,i,ar)=>x!==n&&ar.indexOf(x)===i),'g2',1,`Kenar uzunlukları ${a} cm ve ${b} cm olan bir üçgenin üçüncü kenarı tam sayı olduğuna göre kaç farklı değer alabilir?`,`${b-a} < x < ${a+b} ⇒ ${b-a+1}, …, ${a+b-1} ⇒ <b>${n}</b> değer.`)},
 g2b:()=>{const A=R(40,100),B=R(20,130-A);const C=180-A-B;if(C<15||A===B||B===C||A===C)return null;const L=[['a',A],['b',B],['c',C]].sort((x,y)=>y[1]-x[1]);const d=L.map(x=>x[0]).join(' > ');const perms=['a > b > c','a > c > b','b > a > c','b > c > a','c > a > b','c > b > a'].filter(x=>x!==d).sort(()=>Math.random()-.5).slice(0,4);return S(d,perms,'g2',1,`ABC üçgeninde A = ${A}°, B = ${B}° olduğuna göre kenarların büyükten küçüğe sıralanışı hangisidir?`,`C = ${C}°. Büyük açı karşısında büyük kenar ⇒ <b>${d}</b>.`)},
 g2c:()=>{const a=2*R(2,9);const d=`${a/2}√3`;return S(d,[`${a/2}√2`,`${a}√3`,`${a/2}`,`${a}`],'g2',1,`Kenar uzunluğu ${a} cm olan eşkenar üçgenin yüksekliği kaç cm’dir?`,`a√3/2 = ${a}√3/2 = <b>${d}</b>.`)},
 g2d:()=>{const tr=P([[6,8,10],[5,12,13],[8,15,17],[9,12,15],[12,16,20],[7,24,25]]);const [p,q,h]=tr;// geniş: x > h, x < p+q
  const vals=[];for(let x=h+1;x<p+q;x++)vals.push(x);const v=vals.reduce((s,x)=>s+x,0);return SN(v,[v-vals[0],v+h,vals.length,(p+q-1)*(p+q)/2-h*(h+1)/2+h].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g2',2,`Kenarları ${p}, ${q} ve x olan bir üçgen geniş açılı olup en uzun kenar x’tir. x’in alabileceği tam sayı değerleri toplamı kaçtır?`,`x² > ${p*p} + ${q*q} = ${h*h} ⇒ x > ${h}; x < ${p+q} ⇒ ${vals.join(', ')} ⇒ <b>${v}</b>.`)},
 g2e:()=>{const e=R(3,15);const t=2*e-1;const v=2*e+t;return SN(v,[v+1,4*e,v-2,3*e].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g2',2,`İkizkenar bir üçgenin eş kenarları ${e} cm’dir. Taban uzunluğu tam sayı olduğuna göre bu üçgenin çevresi en çok kaç cm olabilir?`,`Taban < ${2*e} ⇒ en çok ${t} ⇒ çevre ${2*e} + ${t} = <b>${v}</b>.`)},
 g2f:()=>{const k=2*R(2,10),ang=P([30,60,45]);const L={30:[`${k/2}`,`${k/2}√3`],60:[`${k/2}√3`,`${k/2}`],45:[`${k/2}√2`,`${k/2}√2`]}[ang];const ask=P([0,1]);const d=L[ask];return S(d,[`${k/2}`,`${k/2}√3`,`${k/2}√2`,`${k}√3`,`${k}`].filter(x=>x!==d).slice(0,4),'g2',1,`Bir dik üçgende dar açılardan biri ${ang}° ve hipotenüs ${k} cm’dir. ${ask===0?`${ang}°`:`${90-ang}°`} açının karşısındaki dik kenar kaç cm’dir?`,`${ang===45?'45–45–90 üçgeni: dik kenar = hipotenüs/√2':'30–60–90 üçgeni: 30° karşısı hipotenüsün yarısı, 60° karşısı yarısının √3 katı'} ⇒ <b>${d}</b>.`)},
 g2g:()=>{const p=R(3,9),q=R(p+1,14);const s2=p*p+q*q;const lo=Math.floor(Math.sqrt(s2))+1,hi=p+q-1;const n=hi-lo+1;if(n<1)return null;return SN(n,[n+1,n-1,hi-q,2*p-1].filter((x,i,a)=>x!==n&&x>0&&a.indexOf(x)===i),'g2',3,`ABC üçgeninde AB = ${p}, AC = ${q} ve A açısı geniştir. BC tam sayı olduğuna göre BC’nin alabileceği kaç farklı değer vardır?`,`BC² > ${p*p} + ${q*q} = ${s2} ⇒ BC ≥ ${lo}; BC < ${p+q} ⇒ <b>${n}</b> değer.`)},
 g2h:()=>{const a=R(2,8),b=R(a*2+1,a*3+5);// isosceles sides a and b where 2a < b -> must be b,b,a
  const v=2*b+a;return SN(v,[2*a+b,v+1,a+b,3*b].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g2',2,`İkizkenar bir üçgende iki kenar ${a} cm ve ${b} cm’dir. Bu üçgenin çevresi kaç cm’dir?`,`Eş kenarlar ${a} olamaz (${a} + ${a} < ${b}) ⇒ ${b}, ${b}, ${a} ⇒ çevre <b>${v}</b>.`)},
 g2i:()=>{const a=R(4,12),b=R(4,12),c=R(4,12);if(a+b<=c||a+c<=b||b+c<=a)return null;const C=a+b+c;const v=C-1;return SN(v,[Math.floor(C/2),C,Math.floor(C/2)+1,C-2].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g2',3,`ABC üçgeninde P, üçgenin iç bölgesinde bir noktadır. AB = ${a}, AC = ${b}, BC = ${c} cm olduğuna göre PA + PB + PC toplamının alabileceği en büyük tam sayı değeri kaçtır?`,`İç nokta için PA + PB + PC < çevre = ${C} ⇒ en büyük tam sayı <b>${v}</b>.`)},
 g2j:()=>{const h=2*R(2,8);const a=h/Math.sqrt(3)*2;// use height k√3 -> side 2k -> area k²√3
  const k=R(2,9);const d=`${k*k}√3`;return S(d,[`${2*k*k}√3`,`${k*k}`,`${k*k*2}`,`${4*k*k}√3`],'g2',2,`Bir eşkenar üçgenin yüksekliği ${k}√3 cm olduğuna göre alanı kaç cm²’dir?`,`a√3/2 = ${k}√3 ⇒ a = ${2*k} ⇒ alan a²√3/4 = <b>${d}</b>.`)},
 g2k:()=>{const A=R(2,8)*10;const B=(180-A)/2;if(!Number.isInteger(B))return null;// BD = BC on AC -> BDC = C = B ; DBC = 180 - 2B = A ; ABD = B - A
  const v=B-A;if(v<=0)return null;return SN(v,[A,B,180-2*B===v?v+10:180-2*B,v+10].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g2',3,`ABC üçgeninde AB = AC ve A açısı ${A}°’dir. AC üzerinde BD = BC olacak şekilde D noktası alınıyor. ABD açısı kaç derecedir?`,`B = C = ${B}°. BD = BC ⇒ BDC = ${B}° ⇒ DBC = ${A}° ⇒ ABD = ${B} − ${A} = <b>${v}°</b>.`)}
});
})();
