// Geometri g3 — Dik Üçgen: Pisagor ve Öklid Bağıntıları. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;
// A dik açılı üçgen: A sol üst köşe yerine sol alt: B(0,0) yatay C, A dik
const dikU=(b,c,o)=>{// AB=c, AC=b dik A'da ; BC = hip
 const w=300,h=210,pad=30;const sc=Math.min((w-2*pad-40)/Math.max(b,c)/1.05,(h-2*pad)/Math.max(b,c)/1.05);const L=pad+28;const A=[L,h-pad],B=[L,h-pad-c*sc],C=[L+b*sc,h-pad];return SK.cokgen([A,B,C],Object.assign({ad:['A','B','C'],dik:[0]},o||{}))};
// hipotenüse yükseklik (H ayağı)
const oklid=(b,c,o)=>{const w=300,h=220,pad=30;const sc=Math.min((w-2*pad-40)/Math.max(b,c),(h-2*pad)/Math.max(b,c))*0.95;const L=pad+28;const A=[L,h-pad],B=[L,h-pad-c*sc],C=[L+b*sc,h-pad];const a2=b*b+c*c;const t=c*c/a2;const H=[B[0]+(C[0]-B[0])*t,B[1]+(C[1]-B[1])*t];const ek=SK.cizgi(A,H,{k:1.4})+SK.nokta(H)+SK.etiket(H,A,'H')+SK.aciYay(H,A,C,'',{dik:1});return SK.cokgen([A,B,C],Object.assign({ad:['A','B','C'],dik:[0],ek:ek+(o&&o.ek2||'')},o||{}))};
TBILGI.push(
['g3','Dik üçgende dik açının karşısındaki kenara [[hipotenüs]] denir.',['dik kenar','yükseklik','kenarortay'],['hipotenüs']],
['g3','Pisagor bağıntısına göre dik kenarların kareleri toplamı [[hipotenüsün karesine]] eşittir.',['hipotenüse','dik kenarların çarpımına','çevreye'],['hipotenüs karesi']],
['g3','Kenar uzunlukları 3, 4, 5 olan üçgen [[dik üçgendir]].',['geniş açılıdır','eşkenardır','dar açılıdır'],['dik']],
['g3','Pisagor üçlülerinden biri de [[5, 12, 13]]’tür.',['5, 11, 13','4, 6, 8','6, 7, 9'],['5-12-13']],
['g3','8, 15, 17 bir [[Pisagor üçlüsüdür]].',['eşkenar üçgendir','geniş açılı üçlüdür','dar açılı üçlüdür'],['dik üçgen üçlüsü']],
['g3','Bir Pisagor üçlüsünün tüm elemanları aynı sayıyla çarpılırsa yine [[Pisagor üçlüsü]] elde edilir.',['eşkenar üçlü','geniş açılı üçlü','asal üçlü'],['dik üçgen üçlüsü']],
['g3','Dik üçgende hipotenüse ait yüksekliğin ayağı H ise AH² = [[BH · HC]]dir (Öklid).',['BH + HC','AB · AC','BC²'],['BH çarpı HC']],
['g3','Öklid bağıntısına göre AB² = [[BH · BC]]dir.',['BH · HC','HC · BC','AH · BC'],['BH çarpı BC']],
['g3','Öklid bağıntısına göre AC² = [[HC · BC]]dir.',['BH · BC','AH · HC','BH · HC'],['HC çarpı BC']],
['g3','Dik üçgende AB · AC = [[BC · AH]] eşitliği alan bağıntısından gelir.',['BH · HC','AH²','BC²'],['hipotenüs çarpı yükseklik']],
['g3','Dik üçgende 1/AH² = 1/AB² + [[1/AC²]]dir.',['1/BC²','1/BH²','AC²'],['1/AC²']],
['g3','Dik üçgende hipotenüse ait kenarortay hipotenüsün [[yarısıdır]].',['iki katıdır','√2 katıdır','üçte biridir'],['yarı uzunluğu']],
['g3','Dik üçgenin çevrel çemberinin merkezi [[hipotenüsün orta noktasıdır]].',['dik açılı köşedir','ağırlık merkezidir','iç teğet merkezidir'],['hipotenüsün ortası']],
['g3','Dik üçgenin alanı dik kenarların çarpımının [[yarısıdır]].',['iki katıdır','karesidir','toplamıdır'],['yarısı']],
['g3','İkizkenar dik üçgende dik kenar a ise hipotenüs [[a√2]]dir.',['a√3','2a','a/√2'],['a kök 2']],
['g3','30°–60°–90° üçgeninde kenarlar sırasıyla [[k, k√3, 2k]] oranındadır.',['k, k√2, 2k','k, 2k, 3k','k, k, k√2'],['1 : √3 : 2']],
['g3','30°–60°–90° üçgeninde 60° karşısındaki kenar, 30° karşısındaki kenarın [[√3 katıdır]].',['2 katıdır','√2 katıdır','yarısıdır'],['kök 3 katı']],
['g3','Bir dikdörtgenin köşegeni, kenarları a ve b ise [[√(a² + b²)]]dir.',['a + b','ab','√(a² − b²)'],['kök içi a² + b²']],
['g3','Köşegeni d olan karenin bir kenarı [[d√2/2]]dir.',['d√2','d/2','d√3/2'],['d/√2']],
['g3','Bir dikdörtgenler prizmasının cisim köşegeni [[√(a² + b² + c²)]]dir.',['a + b + c','√(a² + b²)','abc'],['üç boyutlu Pisagor']],
['g3','Koordinat düzleminde iki nokta arasındaki uzaklık [[Pisagor bağıntısından]] elde edilir.',['Öklid bağıntısından değil','sinüs teoreminden','benzerlikten'],['Pisagor']],
['g3','Dik üçgende hipotenüse ait yükseklik, hipotenüsü iki parçaya ayırır; bu parçaların oranı [[dik kenarların karelerinin oranına]] eşittir.',['dik kenarların oranına','açıların oranına','1’e'],['BH/HC = AB²/AC²']],
['g3','Bir üçgende a² = b² + c² eşitliği sağlanıyorsa A açısı [[90°]]dir (Pisagor’un tersi).',['60°','120°','45°'],['dik']],
['g3','Merdivenin duvara dayanması, gölge ve yükseklik problemleri genellikle [[Pisagor]] ile çözülür.',['Öklid değil sinüs','alan formülü','benzerlik dışı'],['dik üçgen bağıntısı']],
['g3','Pisagor bağıntısı yalnız [[dik üçgenlerde]] geçerlidir.',['tüm üçgenlerde','eşkenar üçgenlerde','geniş açılı üçgenlerde'],['dik üçgen']],
['g3','Hipotenüse ait yükseklik, dik üçgeni kendisine ve birbirine [[benzer]] iki üçgene ayırır.',['eş','ikizkenar','eşkenar'],['benzer']],
['g3','7, 24, 25 bir Pisagor üçlüsüdür; çünkü 49 + 576 = [[625]]tir.',['600','576','650'],['25²']],
['g3','Dik kenarlardan biri 9, hipotenüs 15 ise diğer dik kenar [[12]]dir.',['6','10','13'],['on iki']],
['g3','Dik üçgende iç teğet çemberin yarıçapı r = [[(b + c − a)/2]]dir (a hipotenüs).',['(a + b + c)/2','(a − b − c)/2','abc/2'],['(b+c−a)/2']],
['g3','Hipotenüsü 10 olan dik üçgenin çevrel çember yarıçapı [[5]]tir.',['10','2,5','5√2'],['beş']]
);
TSORU.push(
['g3',5,'Dik kenarları 9 cm ve 12 cm olan dik üçgenin hipotenüsü kaç cm’dir?',['13','14','15','16','21'],2,'√(81 + 144) = 15.',15],
['g3',5,'Bir karenin köşegeni 8√2 cm olduğuna göre çevresi kaç cm’dir?',['16','24','32','32√2','64'],2,'Kenar 8 ⇒ çevre 32.',32],
['g3',5,'Boyu 13 m olan bir merdiven duvara dayanmıştır. Merdivenin ayağı duvardan 5 m uzakta olduğuna göre merdivenin üst ucu yerden kaç m yüksektedir?',['8','10','11','12','14'],3,'√(169 − 25) = 12.',12],
['g3',6,'ABC dik üçgeninde A açısı dik, AH hipotenüse ait yüksekliktir. BH = 4 cm, HC = 9 cm olduğuna göre AH kaç cm’dir?'+oklid(3,2),['5','6','6,5','7','8'],1,'AH² = 4·9 = 36 ⇒ 6.',6],
['g3',6,'ABC dik üçgeninde A açısı dik, AH yüksekliktir. BH = 2 cm ve BC = 8 cm olduğuna göre AB kaç cm’dir?',['3','4','4√2','5','6'],1,'AB² = BH·BC = 16 ⇒ 4.',4],
['g3',6,'Dik kenarları 6 ve 8 cm olan dik üçgende hipotenüse ait yükseklik kaç cm’dir?',['4','4,6','4,8','5','5,2'],2,'AB·AC = BC·AH ⇒ 48 = 10·AH ⇒ 4,8.',4.8],
['g3',7,'Bir dikdörtgenler prizmasının boyutları 2, 3 ve 6 cm’dir. Cisim köşegeni kaç cm’dir?',['5','6','7','8','11'],2,'√(4 + 9 + 36) = 7.',7],
['g3',7,'Dik kenarları 5 ve 12 olan dik üçgenin hipotenüse ait kenarortayı kaç birimdir?',['5','6','6,5','8,5','13'],2,'Hipotenüs 13 ⇒ kenarortay 13/2 = 6,5.',6.5],
['g3',8,'ABC dik üçgeninde A dik, AH yüksekliktir. AB = 6 ve AC = 8 olduğuna göre BH kaç birimdir?',['3,2','3,6','4','4,8','6,4'],1,'BC = 10; AB² = BH·BC ⇒ 36 = 10·BH ⇒ 3,6.',3.6],
['g3',8,'Bir ikizkenar üçgenin eş kenarları 13 cm, tabanı 10 cm’dir. Bu üçgenin alanı kaç cm²’dir?',['50','60','65','120','130'],1,'Yükseklik √(169 − 25) = 12 ⇒ alan 10·12/2 = 60.',60],
['g3',8,'Bir eşkenar üçgenin yüksekliği 9 cm olduğuna göre kenarı kaç cm’dir?',['6','6√3','9√3','12','18'],1,'a√3/2 = 9 ⇒ a = 18/√3 = 6√3.'],
['g3',8,'Bir A noktasından doğuya 8 km, sonra kuzeye 15 km giden bir kişinin A noktasına kuş uçuşu uzaklığı kaç km’dir?',['15','16','17','19','23'],2,'√(64 + 225) = 17.',17],
['g3',9,'ABC dik üçgeninde A dik, AH yükseklik ve BH = 3, AH = 6 cm’dir. Buna göre AC kaç cm’dir?',['6√5','12','3√5','15','6√2'],0,'HC = 36/3 = 12. AC² = HC·BC = 12·15 = 180 ⇒ AC = 6√5.'],
['g3',9,'Bir dik üçgenin çevresi 30 cm ve hipotenüsü 13 cm’dir. Bu üçgenin alanı kaç cm²’dir?',['24','30','36','60','78'],1,'b + c = 17, b² + c² = 169 ⇒ 2bc = 289 − 169 = 120 ⇒ bc = 60 ⇒ alan 30.',30],
['g3',9,'Dik kenarları 8 ve 15 olan dik üçgenin iç teğet çemberinin yarıçapı kaçtır?',['2','3','4','5','6'],1,'Hipotenüs 17 ⇒ r = (8 + 15 − 17)/2 = 3.',3],
['g3',9,'ABCD dikdörtgeninde AB = 12, BC = 5’tir. AC köşegenine B’den inen dikmenin uzunluğu kaçtır?',['60/13','5','4','30/13','65/12'],0,'BA·BC = AC·h ⇒ 60 = 13h ⇒ h = 60/13.',60/13],
['g3',10,'Bir dik üçgende hipotenüse ait yükseklik hipotenüsü 1 ve 4 birimlik parçalara ayırıyor. Bu üçgenin alanı kaç birimkaredir?',['4','5','8','10','20'],1,'AH² = 1·4 ⇒ AH = 2; hipotenüs 5 ⇒ alan 5·2/2 = 5.',5],
['g3',10,'Bir kenarı 10 cm olan karenin bir köşesinden, karşı kenarın orta noktasına çizilen doğru parçasının uzunluğu kaç cm’dir?',['5√3','5√5','10√2','15','10√5'],1,'√(100 + 25) = √125 = 5√5.'],
['g3',10,'Koordinat düzleminde A(−2, 1) ve B(4, 9) noktaları arasındaki uzaklık kaç birimdir?',['8','9','10','12','14'],2,'√(6² + 8²) = 10.',10]
);
OZET.push(['g3','Dik Üçgen: Pisagor ve Öklid',[
 'Pisagor: dik kenarların kareleri toplamı = hipotenüsün karesi. Sık üçlüler: 3–4–5, 5–12–13, 8–15–17, 7–24–25 ve katları.',
 'Öklid (A dik, AH ⊥ BC): AH² = BH·HC; AB² = BH·BC; AC² = HC·BC; AB·AC = BC·AH.',
 'Hipotenüse ait kenarortay hipotenüsün yarısı; çevrel çember merkezi hipotenüsün ortası.',
 'Özel: ikizkenar dik k, k, k√2; 30–60–90 k, k√3, 2k. Kare köşegeni a√2; dikdörtgen köşegeni √(a² + b²); prizma köşegeni √(a² + b² + c²).',
 'İç teğet yarıçapı (dik üçgen): r = (b + c − a)/2. Alan = dik kenarlar çarpımının yarısı.',
 'Uzaklık: iki nokta arası √(Δx² + Δy²).'],
 'Öklid’de karesi alınan kenarın, hipotenüs üzerindeki kendi tarafındaki parçayla çarpıldığını unutma.',
 [[oklid(4,3),'A dik, AH ⊥ BC: AH² = BH·HC, AB² = BH·BC, AC² = HC·BC']]]);
const TR=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[6,8,10],[9,12,15],[12,16,20],[20,21,29],[9,40,41],[15,20,25]];
GEN.ekle({
 g3a:()=>{const [a,b,c]=P(TR);const ask=P(['h','k']);if(ask==='h')return SN(c,[a+b,c+1,c-1,b+1].filter((x,i,ar)=>x!==c&&ar.indexOf(x)===i),'g3',1,`Dik kenarları ${a} cm ve ${b} cm olan dik üçgenin hipotenüsü kaç cm’dir?${dikU(b,a,{kenar:{0:String(a),2:String(b)}})}`.replace(/\{kenar.*?\}/,''),`√(${a*a} + ${b*b}) = <b>${c}</b>.`);return SN(b,[c-a,b+1,b-1,a].filter((x,i,ar)=>x!==b&&ar.indexOf(x)===i),'g3',1,`Bir dik üçgende dik kenarlardan biri ${a} cm, hipotenüs ${c} cm’dir. Diğer dik kenar kaç cm’dir?`,`√(${c*c} − ${a*a}) = <b>${b}</b>.`)},
 g3b:()=>{const [a,b,c]=P(TR);return SN(b,[c-a,a,b+2,c].filter((x,i,ar)=>x!==b&&ar.indexOf(x)===i),'g3',1,`Boyu ${c} m olan bir merdiven duvara dayanmıştır. Merdivenin ayağı duvardan ${a} m uzakta olduğuna göre merdivenin üst ucu yerden kaç m yüksektedir?`,`√(${c*c} − ${a*a}) = <b>${b}</b> m.`)},
 g3c:()=>{const p=R(1,6),q=R(1,6);const x=p*p,y=q*q;// BH=p², HC=q², AH = pq
  const v=p*q;return SN(v,[x+y,(x+y)/2,v+1,Math.abs(x-y)||v+2].filter((z,i,a)=>z!==v&&a.indexOf(z)===i),'g3',2,`ABC dik üçgeninde A açısı dik, AH hipotenüse ait yüksekliktir. BH = ${x} cm, HC = ${y} cm olduğuna göre AH kaç cm’dir?${oklid(q,p)}`,`AH² = ${x}·${y} = ${x*y} ⇒ <b>${v}</b>.`)},
 g3d:()=>{const bh=R(1,6),k=R(2,6);const bc=bh*k*k;const ab=bh*k;// AB² = BH·BC = bh² k²
  return SN(ab,[bc-bh,ab+bh,Math.sqrt(bc)|0||ab+1,bh*k*2].filter((x,i,a)=>x!==ab&&a.indexOf(x)===i),'g3',2,`ABC dik üçgeninde A açısı dik, AH yüksekliktir. BH = ${bh} cm ve BC = ${bc} cm olduğuna göre AB kaç cm’dir?`,`AB² = BH·BC = ${bh*bc} ⇒ <b>${ab}</b>.`)},
 g3e:()=>{const [a,b,c]=P(TR);const v=a*b/c;const d=fmt(v);return SN(v,[(a+b)/2,c/2,a*b/2,v+1].map(x=>+x.toFixed(2)).filter((x,i,ar)=>x!==+v.toFixed(2)&&ar.indexOf(x)===i),'g3',2,`Dik kenarları ${a} ve ${b} cm olan dik üçgende hipotenüse ait yükseklik kaç cm’dir?`,`${a}·${b} = ${c}·h ⇒ h = ${a*b}/${c} = <b>${d}</b>.`)},
 g3f:()=>{const L=[[2,3,6,7],[1,4,8,9],[2,6,9,11],[4,4,7,9],[6,6,7,11],[2,10,11,15],[3,4,12,13],[1,2,2,3],[2,3,6,7],[4,5,20,21]];const [a,b,c,d]=P(L);return SN(d,[a+b+c,d+1,d-1,Math.round(Math.sqrt(a*a+b*b))].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i),'g3',2,`Bir dikdörtgenler prizmasının boyutları ${a}, ${b} ve ${c} cm’dir. Cisim köşegeni kaç cm’dir?`,`√(${a*a} + ${b*b} + ${c*c}) = <b>${d}</b>.`)},
 g3g:()=>{const [a,b,c]=P(TR);const v=a*a/c;return SN(+v.toFixed(2),[+(b*b/c).toFixed(2),+(a*b/c).toFixed(2),a/2,c-a].filter((x,i,ar)=>x!==+v.toFixed(2)&&ar.indexOf(x)===i),'g3',3,`ABC dik üçgeninde A dik, AH yüksekliktir. AB = ${a} ve AC = ${b} olduğuna göre BH kaç birimdir?`,`BC = ${c}; AB² = BH·BC ⇒ BH = ${a*a}/${c} = <b>${fmt(v)}</b>.`)},
 g3h:()=>{const [h0,b0]=P([[12,5],[4,3],[8,6],[15,8],[24,7],[12,9],[16,12]]);const e=Math.sqrt(h0*h0+b0*b0);const t=2*b0;const v=t*h0/2;return SN(v,[e*t/2,t*h0,v+t,e*b0].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g3',2,`Bir ikizkenar üçgenin eş kenarları ${e} cm, tabanı ${t} cm’dir. Bu üçgenin alanı kaç cm²’dir?`,`Yükseklik √(${e*e} − ${b0*b0}) = ${h0} ⇒ alan ${t}·${h0}/2 = <b>${v}</b>.`)},
 g3i:()=>{const [a,b,c]=P(TR);const s=P([1,-1]),t=P([1,-1]);const x1=R(-5,5),y1=R(-5,5);const sw=P([0,1]);const dx=sw?a:b,dy=sw?b:a;return SN(c,[a+b,c+1,c-1,Math.abs(a-b)].filter((x,i,ar)=>x!==c&&ar.indexOf(x)===i),'g3',1,`Koordinat düzleminde A(${x1}, ${y1}) ve B(${x1+s*dx}, ${y1+t*dy}) noktaları arasındaki uzaklık kaç birimdir?`,`√(${dx}² + ${dy}²) = <b>${c}</b>.`)},
 g3j:()=>{const [a,b,c]=P(TR);const C=a+b+c,A=a*b/2;return SN(A,[a*b,C,A+c,(a+b)*2].filter((x,i,ar)=>x!==A&&ar.indexOf(x)===i),'g3',3,`Bir dik üçgenin çevresi ${C} cm ve hipotenüsü ${c} cm’dir. Bu üçgenin alanı kaç cm²’dir?`,`b + c = ${a+b}, b² + c² = ${c*c} ⇒ 2bc = ${(a+b)**2} − ${c*c} = ${2*a*b} ⇒ alan bc/2 = <b>${A}</b>.`)},
 g3k:()=>{const [a,b,c]=P(TR);const r=(a+b-c)/2;return SN(r,[c/2,r+1,(a+b+c)/2,a*b/(a+b+c)*2].filter((x,i,ar)=>x!==r&&ar.indexOf(x)===i),'g3',3,`Dik kenarları ${a} ve ${b} olan dik üçgenin iç teğet çemberinin yarıçapı kaçtır?`,`Hipotenüs ${c} ⇒ r = (${a} + ${b} − ${c})/2 = <b>${r}</b>.`)},
 g3l:()=>{const p=P([1,2,3,4]),q=P([4,9,1,16]);if(p===q)return null;const ah=Math.sqrt(p*q);if(!Number.isInteger(ah))return null;const v=(p+q)*ah/2;return SN(v,[(p+q)*ah,p*q,v+1,ah*ah].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g3',3,`Bir dik üçgende hipotenüse ait yükseklik hipotenüsü ${p} ve ${q} birimlik parçalara ayırıyor. Bu üçgenin alanı kaç birimkaredir?`,`h² = ${p}·${q} ⇒ h = ${ah}; hipotenüs ${p+q} ⇒ alan <b>${v}</b>.`)}
});
})();
