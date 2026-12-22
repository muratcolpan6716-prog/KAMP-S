// Geometri g16 — Dönüşüm Geometrisi: Öteleme, Yansıma, Dönme. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;const nk=(x,y)=>`(${x}, ${y})`;
TBILGI.push(
['g16','Bir şeklin her noktasının aynı yönde ve aynı miktarda kaydırılmasına [[öteleme]] denir.',['yansıma','dönme','genişleme'],['kaydırma']],
['g16','(x, y) noktasının (a, b) vektörü kadar ötelenmişi [[(x + a, y + b)]]dir.',['(x − a, y − b)','(ax, by)','(x + b, y + a)'],['koordinatlara eklenir']],
['g16','Öteleme, şeklin [[biçimini ve büyüklüğünü]] değiştirmez.',['yalnız büyüklüğünü','yalnız biçimini','yönünü ve büyüklüğünü'],['şekil ve boyut korunur']],
['g16','Bir noktanın x eksenine göre yansıması [[(x, −y)]]dir.',['(−x, y)','(−x, −y)','(y, x)'],['ordinat işaret değiştirir']],
['g16','Bir noktanın y eksenine göre yansıması [[(−x, y)]]dir.',['(x, −y)','(−x, −y)','(y, x)'],['apsis işaret değiştirir']],
['g16','Bir noktanın orijine göre yansıması [[(−x, −y)]]dir.',['(x, −y)','(−x, y)','(y, x)'],['iki koordinat işaret değiştirir']],
['g16','Bir noktanın y = x doğrusuna göre yansıması [[(y, x)]]dir.',['(−y, −x)','(x, −y)','(−x, y)'],['koordinatlar yer değiştirir']],
['g16','Bir noktanın y = −x doğrusuna göre yansıması [[(−y, −x)]]dir.',['(y, x)','(−x, y)','(x, −y)'],['yer değiştirip işaret değiştirir']],
['g16','Bir noktanın x = a doğrusuna göre yansıması [[(2a − x, y)]]dir.',['(a − x, y)','(x, 2a − y)','(2a + x, y)'],['dikey doğruya göre']],
['g16','Bir noktanın y = b doğrusuna göre yansıması [[(x, 2b − y)]]dir.',['(2b − x, y)','(x, b − y)','(x, 2b + y)'],['yatay doğruya göre']],
['g16','Bir noktanın (a, b) noktasına göre yansıması [[(2a − x, 2b − y)]]dir.',['(a − x, b − y)','(2a + x, 2b + y)','(x − 2a, y − 2b)'],['nokta simetrisi']],
['g16','Yansımada nokta ile görüntüsü arasındaki doğru parçasını yansıma doğrusu [[dik olarak ortalar]].',['paralel keser','eğik keser','kesmez'],['orta dikme']],
['g16','Orijin etrafında 90° pozitif yönde dönme (x, y) → [[(−y, x)]]dir.',['(y, −x)','(−x, −y)','(x, −y)'],['saat yönünün tersine çeyrek dönüş']],
['g16','Orijin etrafında 90° negatif (saat) yönde dönme (x, y) → [[(y, −x)]]dir.',['(−y, x)','(−x, −y)','(−x, y)'],['saat yönünde çeyrek dönüş']],
['g16','Orijin etrafında 180° dönme (x, y) → [[(−x, −y)]]dir.',['(x, −y)','(−y, x)','(y, x)'],['orijine göre yansıma ile aynı']],
['g16','Orijin etrafında 270° pozitif yönde dönme, 90° [[negatif yönde]] dönmeye eşittir.',['pozitif yönde','180°','360°'],['saat yönünde']],
['g16','Dönmede şeklin büyüklüğü ve biçimi [[korunur]].',['değişir','yarıya iner','iki katına çıkar'],['aynı kalır']],
['g16','Öteleme, yansıma ve dönme [[eşlik dönüşümleridir]] (izometri).',['benzerlik dönüşümleridir','genişleme dönüşümleridir','projeksiyondur'],['izometri']],
['g16','Bir şekil kendisine göre katlandığında iki parça çakışıyorsa bu doğruya [[simetri ekseni]] denir.',['asimptot','teğet','normal'],['simetri doğrusu']],
['g16','Karenin [[4]] simetri ekseni vardır.',['2','8','1'],['dört']],
['g16','Eşkenar üçgenin [[3]] simetri ekseni vardır.',['1','6','2'],['üç']],
['g16','Dikdörtgenin (kare olmayan) [[2]] simetri ekseni vardır.',['4','1','0'],['iki']],
['g16','Çemberin [[sonsuz]] sayıda simetri ekseni vardır.',['bir','iki','dört'],['sonsuz']],
['g16','y = f(x) grafiğinin x eksenine göre yansıması [[y = −f(x)]]tir.',['y = f(−x)','y = −f(−x)','y = f(x) + 1'],['−f(x)']],
['g16','y = f(x) grafiğinin y eksenine göre yansıması [[y = f(−x)]]tir.',['y = −f(x)','y = f(x − 1)','y = 1/f(x)'],['f(−x)']],
['g16','y = f(x − a) + b grafiği, y = f(x) grafiğinin [[a birim sağa, b birim yukarı]] ötelenmişidir (a, b > 0).',['a birim sola, b birim aşağı','a birim yukarı, b birim sağa','a birim sola, b birim yukarı'],['sağa a, yukarı b']],
['g16','y = f(x) grafiğinin orijine göre yansıması [[y = −f(−x)]]tir.',['y = f(−x)','y = −f(x)','y = f(x)'],['−f(−x)']],
['g16','Arka arkaya iki öteleme tek bir [[ötelemeye]] eşittir.',['dönmeye','yansımaya','genişlemeye'],['öteleme']],
['g16','Paralel iki doğruya göre arka arkaya iki yansıma bir [[ötelemeye]] eşittir.',['dönmeye','yansımaya','genişlemeye'],['öteleme']],
['g16','Kesişen iki doğruya göre arka arkaya iki yansıma bir [[dönmeye]] eşittir.',['ötelemeye','yansımaya','genişlemeye'],['dönme']]
);
TSORU.push(
['g16',5,'A(3, −2) noktası (−5, 4) vektörü kadar ötelenirse görüntüsünün koordinatları toplamı kaçtır?',['−1','0','1','2','3'],1,'(3 − 5, −2 + 4) = (−2, 2) ⇒ 0.',0],
['g16',5,'A(4, 7) noktasının y = x doğrusuna göre yansıması hangisidir?',['(7, 4)','(−4, 7)','(4, −7)','(−7, −4)','(−4, −7)'],0,'(x, y) → (y, x).'],
['g16',5,'A(−2, 5) noktasının orijin etrafında pozitif yönde 90° döndürülmesiyle elde edilen nokta hangisidir?',['(−5, −2)','(5, 2)','(2, −5)','(−5, 2)','(5, −2)'],0,'(x, y) → (−y, x) ⇒ (−5, −2).'],
['g16',6,'A(1, 6) noktasının x = 4 doğrusuna göre yansımasının apsisi kaçtır?',['−2','3','5','7','8'],3,'2·4 − 1 = 7.',7],
['g16',6,'A(2, −3) noktasının B(5, 1) noktasına göre yansıması olan noktanın koordinatları toplamı kaçtır?',['9','11','13','15','17'],2,'(2·5 − 2, 2·1 + 3) = (8, 5) ⇒ 8 + 5 = 13.',13],
['g16',6,'Bir eşkenar üçgenin, bir karenin ve bir düzgün altıgenin simetri eksenleri sayılarının toplamı kaçtır?',['10','11','12','13','14'],3,'3 + 4 + 6 = 13.',13],
['g16',7,'y = x² grafiği 3 birim sağa ve 2 birim aşağı ötelenirse hangi fonksiyonun grafiği elde edilir?',['y = (x − 3)² − 2','y = (x + 3)² − 2','y = (x − 3)² + 2','y = (x − 2)² − 3','y = x² − 3x − 2'],0,'f(x − 3) − 2.'],
['g16',7,'A(3, 4) noktası önce x eksenine göre yansıtılıyor, sonra y eksenine göre yansıtılıyor. Son noktanın koordinatları hangisidir?',['(−3, −4)','(3, −4)','(−3, 4)','(4, 3)','(−4, −3)'],0,'(3, −4) → (−3, −4).'],
['g16',8,'Köşeleri A(1, 1), B(4, 1), C(1, 5) olan üçgen orijin etrafında 180° döndürülüyor. Görüntü üçgenin alanı kaç birimkaredir?',['3','6','7,5','10','12'],1,'Dönme alanı korur: 3·4/2 = 6.',6],
['g16',8,'A(5, −1) noktasının y = −x doğrusuna göre yansıması hangisidir?',['(1, −5)','(−1, 5)','(−5, 1)','(1, 5)','(−1, −5)'],0,'(x, y) → (−y, −x) ⇒ (1, −5).'],
['g16',8,'A(2, 3) noktası saat yönünde (negatif yönde) orijin etrafında 90° döndürülürse görüntüsü hangisidir?',['(3, −2)','(−3, 2)','(−2, −3)','(2, −3)','(−3, −2)'],0,'(x, y) → (y, −x) ⇒ (3, −2).'],
['g16',8,'y = 2x + 1 doğrusunun y eksenine göre yansımasının denklemi hangisidir?',['y = −2x + 1','y = 2x − 1','y = −2x − 1','y = x/2 + 1','y = 2x + 1'],0,'x yerine −x ⇒ y = −2x + 1.'],
['g16',9,'A(4, 0) noktası M(1, 1) noktası etrafında pozitif yönde 90° döndürülüyor. Görüntünün ordinatı kaçtır?',['1','2','3','4','5'],3,'A − M = (3, −1) → (1, 3) ⇒ görüntü (2, 4) ⇒ ordinat 4.',4],
['g16',9,'Bir nokta önce (2, −1) vektörü kadar ötelenip sonra x eksenine göre yansıtılıyor ve (5, 3) noktasına geliyor. İlk noktanın koordinatları toplamı kaçtır?',['−1','0','1','2','3'],2,'Ters işlemler: (5, −3) yansımadan önce; ötelemeden önce (3, −2) ⇒ toplam 1.',1],
['g16',9,'y = |x| grafiği 2 birim sola ötelenip x eksenine göre yansıtılırsa hangi fonksiyonun grafiği elde edilir?',['y = −|x + 2|','y = −|x − 2|','y = |x + 2|','y = |−x − 2| + 2','y = −|x| + 2'],0,'Sola 2: |x + 2|; x eksenine göre: −|x + 2|.'],
['g16',9,'x = 2 ve x = 5 doğrularına göre arka arkaya yansıtılan A(0, 3) noktasının görüntüsü hangisidir?',['(6, 3)','(4, 3)','(10, 3)','(−6, 3)','(6, −3)'],0,'x = 2’ye göre (4, 3); x = 5’e göre (6, 3). (Paralel doğrular: 2·3 = 6 birim öteleme.)'],
['g16',10,'ABCD karesinin köşeleri A(0, 0), B(4, 0), C(4, 4), D(0, 4)’tür. Kare A etrafında pozitif yönde 90° döndürülürse C köşesinin görüntüsü hangisidir?',['(−4, 4)','(4, −4)','(−4, −4)','(0, 4)','(4, 4)'],0,'(x, y) → (−y, x) ⇒ (−4, 4).'],
['g16',10,'(x − 1)² + (y + 2)² = 9 çemberinin y = x doğrusuna göre yansımasının merkezi hangisidir?',['(−2, 1)','(2, −1)','(1, −2)','(−1, 2)','(2, 1)'],0,'Merkez (1, −2) → (−2, 1).'],
['g16',10,'A(3, 4) noktasının orijin etrafında pozitif yönde 90° döndürülmüşü B’dir. AB uzunluğu kaçtır?',['5','5√2','7','10','7√2'],1,'B(−4, 3); AB = √(49 + 1) = √50 = 5√2.']
);
OZET.push(['g16','Dönüşüm Geometrisi',[
 'Öteleme: (x, y) → (x + a, y + b). Biçim ve büyüklük korunur.',
 'Yansıma: x eksenine (x, −y), y eksenine (−x, y), orijine (−x, −y), y = x’e (y, x), y = −x’e (−y, −x).',
 'Doğruya/noktaya göre: x = a ⇒ (2a − x, y); y = b ⇒ (x, 2b − y); (a, b) noktasına ⇒ (2a − x, 2b − y).',
 'Dönme (orijin): +90° (−y, x); −90° (y, −x); 180° (−x, −y). Başka merkez için önce merkeze göre konum al, döndür, geri ekle.',
 'Öteleme, yansıma, dönme eşlik dönüşümleridir; uzunluk, açı ve alan korunur.',
 'Grafik: f(x − a) + b sağa a, yukarı b; −f(x) x eksenine göre; f(−x) y eksenine göre yansıma.',
 'Simetri eksenleri: eşkenar üçgen 3, kare 4, düzgün n-gen n, çember sonsuz.'],
 'Ardışık dönüşümlerde sıraya dikkat et; ters soru verilirse işlemleri sondan başa tersine uygula.',
 [[SK.grafik({aralik:[-6,6,-6,6],nokta:[[3,2,'A(3, 2)'],[-2,3,'A′(−2, 3)'],[-3,-2,'A″(−3, −2)']],dogru:[[[0,0],[3,2]],[[0,0],[-2,3]],[[0,0],[-3,-2]]]}),'A noktasının orijin etrafında 90° ve 180° dönmesi']]]);
GEN.ekle({
 g16a:()=>{const x=R(-6,6),y=R(-6,6),a=R(-6,6),b=R(-6,6);const v=x+a+y+b;return SN(v,[x-a+y-b,v+2,x+y,a+b].filter((z,i,ar)=>z!==v&&ar.indexOf(z)===i),'g16',1,`A(${x}, ${y}) noktası (${a}, ${b}) vektörü kadar ötelenirse görüntüsünün koordinatları toplamı kaçtır?`,`(${x+a}, ${y+b}) ⇒ <b>${v}</b>.`)},
 g16b:()=>{const x=R(-7,7),y=R(-7,7);if(!x||!y||x===y||x===-y)return null;const T=[['x eksenine',[x,-y]],['y eksenine',[-x,y]],['orijine',[-x,-y]],['y = x doğrusuna',[y,x]],['y = −x doğrusuna',[-y,-x]]];const k=R(0,4);const [ad,p]=T[k];const d=nk(...p);return S(d,T.filter((_,i)=>i!==k).map(t=>nk(...t[1])),'g16',1,`A(${x}, ${y}) noktasının ${ad} göre yansıması hangisidir?`,`<b>${d}</b>.`)},
 g16c:()=>{const x=R(-7,7),y=R(-7,7);if(!x||!y||Math.abs(x)===Math.abs(y))return null;const T=[['pozitif yönde 90°',[-y,x]],['negatif (saat) yönde 90°',[y,-x]],['180°',[-x,-y]]];const k=R(0,2);const [ad,p]=T[k];const d=nk(...p);return S(d,[...T.filter((_,i)=>i!==k).map(t=>nk(...t[1])),nk(-x,y),nk(x,-y),nk(y,x)].filter((q,i,a)=>q!==d&&a.indexOf(q)===i).slice(0,4),'g16',1,`A(${x}, ${y}) noktasının orijin etrafında ${ad} döndürülmesiyle elde edilen nokta hangisidir?`,`${k===0?'(x, y) → (−y, x)':k===1?'(x, y) → (y, −x)':'(x, y) → (−x, −y)'} ⇒ <b>${d}</b>.`)},
 g16d:()=>{const x=R(-6,6),y=R(-6,6),a=R(-5,5);const tip=P(['x','y']);const v=tip==='x'?2*a-x:2*a-y;return SN(v,[a-(tip==='x'?x:y),2*a+(tip==='x'?x:y),-(tip==='x'?x:y),v+1].filter((z,i,ar)=>z!==v&&ar.indexOf(z)===i),'g16',1,`A(${x}, ${y}) noktasının ${tip} = ${a} doğrusuna göre yansımasının ${tip==='x'?'apsisi':'ordinatı'} kaçtır?`,`2·${a} − ${tip==='x'?x:y} = <b>${v}</b>.`.replace('− -','+ '))},
 g16e:()=>{const x=R(-6,6),y=R(-6,6),a=R(-5,5),b=R(-5,5);const X=2*a-x,Y=2*b-y;const v=X+Y;return SN(v,[a-x+b-y,x+y,v+2,2*(a+b)].filter((z,i,ar)=>z!==v&&ar.indexOf(z)===i),'g16',2,`A(${x}, ${y}) noktasının B(${a}, ${b}) noktasına göre yansıması olan noktanın koordinatları toplamı kaçtır?`,`(2·${a} − ${x}, 2·${b} − ${y}) = (${X}, ${Y}) ⇒ <b>${v}</b>.`.replace(/− -/g,'+ '))},
 g16f:()=>{const a=R(-5,5),b=R(-5,5);if(!a||!b)return null;const fn=P(['x²','|x|']);const g=x=>fn==='x²'?`(${x})²`:`|${x}|`;const sx=a>0?`x − ${a}`:`x + ${-a}`;const d=`y = ${g(sx)} ${b<0?'− '+(-b):'+ '+b}`;const sx2=a>0?`x + ${a}`:`x − ${-a}`;return S(d,[`y = ${g(sx2)} ${b<0?'− '+(-b):'+ '+b}`,`y = ${g(sx)} ${b<0?'+ '+(-b):'− '+b}`,`y = ${g(sx2)} ${b<0?'+ '+(-b):'− '+b}`,`y = ${fn==='x²'?'x²':'|x|'} ${a<0?'+':'−'} ${Math.abs(a)}x ${b<0?'− '+(-b):'+ '+b}`],'g16',2,`y = ${fn} grafiği ${Math.abs(a)} birim ${a>0?'sağa':'sola'} ve ${Math.abs(b)} birim ${b>0?'yukarı':'aşağı'} ötelenirse hangi fonksiyonun grafiği elde edilir?`,`f(x − a) + b ⇒ <b>${d}</b>.`)},
 g16g:()=>{const pts=[[R(-3,3),R(-3,3)]];const w=R(2,6),h=R(2,6);const A=[R(-4,2),R(-4,2)];const v=w*h/2;if(!Number.isInteger(v*2))return null;const dn=P(['orijin etrafında 90°','x eksenine göre yansıtılıyor','(3, −2) vektörü kadar ötelenip']);return SN(v,[w*h,v+w,w+h,v*2].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g16',2,`Köşeleri A(${A[0]}, ${A[1]}), B(${A[0]+w}, ${A[1]}), C(${A[0]}, ${A[1]+h}) olan üçgen ${dn==='orijin etrafında 90°'?'orijin etrafında 90° döndürülüyor':dn==='x eksenine göre yansıtılıyor'?'x eksenine göre yansıtılıyor':'(3, −2) vektörü kadar ötelenip sonra orijine göre yansıtılıyor'}. Görüntü üçgenin alanı kaç birimkaredir?`,`Eşlik dönüşümleri alanı korur ⇒ ${w}·${h}/2 = <b>${fmt(v)}</b>.`)},
 g16h:()=>{const x=R(-6,6),y=R(-6,6),mx=R(-4,4),my=R(-4,4);const dx=x-mx,dy=y-my;const X=mx-dy,Y=my+dx;const ask=P(['x','y']);const v=ask==='x'?X:Y;return SN(v,[ask==='x'?Y:X,ask==='x'?-dy:dx,v+1,v-1].filter((z,i,ar)=>z!==v&&ar.indexOf(z)===i),'g16',3,`A(${x}, ${y}) noktası M(${mx}, ${my}) noktası etrafında pozitif yönde 90° döndürülüyor. Görüntünün ${ask==='x'?'apsisi':'ordinatı'} kaçtır?`,`A − M = (${dx}, ${dy}) → (${-dy}, ${dx}); M eklenir ⇒ (${X}, ${Y}) ⇒ <b>${v}</b>.`)},
 g16i:()=>{const X=R(-6,6),Y=R(-6,6),a=R(-4,4),b=R(-4,4);const tip=P(['x','y']);// first translate (a,b) then reflect over tip axis -> (X,Y)
  const pre=tip==='x'?[X,-Y]:[-X,Y];const ilk=[pre[0]-a,pre[1]-b];const v=ilk[0]+ilk[1];return SN(v,[X+Y,X+Y-a-b,v+2,-v].filter((z,i,ar)=>z!==v&&ar.indexOf(z)===i),'g16',3,`Bir nokta önce (${a}, ${b}) vektörü kadar ötelenip sonra ${tip} eksenine göre yansıtılıyor ve (${X}, ${Y}) noktasına geliyor. İlk noktanın koordinatları toplamı kaçtır?`,`Ters sırayla: yansımadan önce (${pre[0]}, ${pre[1]}); ötelemeden önce (${ilk[0]}, ${ilk[1]}) ⇒ <b>${v}</b>.`)},
 g16j:()=>{const a=R(-4,4),b=R(1,6),y=R(-5,5),x=R(-5,5);const c=a+b;// reflect over x=a then x=c -> x + 2b
  const v=x+2*b;return SN(v,[x-2*b,x+b,2*a-x,2*c-x].filter((z,i,ar)=>z!==v&&ar.indexOf(z)===i),'g16',3,`A(${x}, ${y}) noktası önce x = ${a} doğrusuna, sonra x = ${c} doğrusuna göre yansıtılıyor. Son noktanın apsisi kaçtır?`,`x = ${a}: ${2*a-x}; x = ${c}: 2·${c} − (${2*a-x}) = <b>${v}</b> (paralel doğrular arası uzaklığın 2 katı kadar öteleme).`)},
 g16k:()=>{const m=R(-5,5),n=R(-6,6);if(!m)return null;const L=(p,q)=>`y = ${p===1?'':p===-1?'−':p}x${q<0?' − '+(-q):q?' + '+q:''}`;const tip=P(['y','x']);const d=tip==='y'?L(-m,n):L(-m,-n);return S(d,[L(m,-n),L(-m,tip==='y'?-n:n),L(m,n),L(-n||1,m)].filter((x,i,a)=>x!==d&&a.indexOf(x)===i),'g16',2,`${L(m,n)} doğrusunun ${tip} eksenine göre yansımasının denklemi hangisidir?`,tip==='y'?`x yerine −x ⇒ <b>${d}</b>.`:`y yerine −y ⇒ <b>${d}</b>.`)},
 g16l:()=>{const [p,q]=P([[3,4],[4,3],[1,2],[2,5],[5,1],[6,8]]);const x=p*P([1,-1]),y=q*P([1,-1]);const d2=2*(p*p+q*q);let k=1;for(let i=Math.floor(Math.sqrt(d2));i>1;i--)if(d2%(i*i)===0){k=i;break}const d=k>1?`${k}√${d2/(k*k)}`:`√${d2}`;const val=Math.sqrt(d2);return Object.assign(S(d===`${k}√1`?String(k):d,[`√${p*p+q*q}`,`${2*Math.max(p,q)}`,`√${d2+2}`,`2√${p*p+q*q}`].filter(z=>z!==d),'g16',3,`A(${x}, ${y}) noktasının orijin etrafında pozitif yönde 90° döndürülmüşü B’dir. AB uzunluğu kaçtır?`,`B(${-y}, ${x}); OA = OB = √${p*p+q*q} ve AOB = 90° ⇒ AB = √${p*p+q*q}·√2 = <b>${d}</b>.`),{kontrol:val})}
});
})();
