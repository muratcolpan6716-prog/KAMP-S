// Geometri g9 — Çokgenler. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;
const duzgun=(n,o)=>{const cx=150,cy=110,r=85;const Pt=[];for(let i=0;i<n;i++){const a=-Math.PI/2+i*2*Math.PI/n;Pt.push([cx+r*Math.cos(a),cy+r*Math.sin(a)])}const ek=((o&&o.kos)||[]).map(([i,j])=>SK.cizgi(Pt[i],Pt[j],{k:1.4})).join('');return SK.cokgen(Pt,Object.assign({ad:Pt.map((_,i)=>'ABCDEFGHIJKL'[i]),ek:ek},o||{}))};
TBILGI.push(
['g9','Düzlemde en az üç doğru parçasının uç uca eklenmesiyle oluşan kapalı şekle [[çokgen]] denir.',['çember','açı','doğru'],['poligon']],
['g9','Bütün iç açıları 180°’den küçük olan çokgene [[dışbükey (konveks)]] çokgen denir.',['içbükey','düzgün olmayan','yıldız'],['konveks']],
['g9','n kenarlı bir çokgenin iç açıları toplamı [[(n − 2)·180°]]dir.',['n·180°','(n − 1)·180°','360°'],['(n−2)180']],
['g9','Dışbükey bir çokgenin dış açıları toplamı [[360°]]dir.',['180°','(n − 2)·180°','540°'],['tam açı']],
['g9','Bir köşeden çizilebilen köşegen sayısı [[n − 3]]tür.',['n − 2','n','n − 1'],['n eksi 3']],
['g9','Bir köşeden çizilen köşegenler çokgeni [[n − 2]] üçgene ayırır.',['n − 3','n','n − 1'],['n eksi 2']],
['g9','n kenarlı çokgenin toplam köşegen sayısı [[n(n − 3)/2]]dir.',['n(n − 1)/2','n(n − 2)','n²/2'],['köşegen formülü']],
['g9','Bütün kenarları ve bütün açıları eş olan çokgene [[düzgün çokgen]] denir.',['eşkenar çokgen','içbükey çokgen','yıldız çokgen'],['düzgün']],
['g9','Düzgün n-genin bir iç açısı [[(n − 2)·180°/n]]dir.',['360°/n','180°/n','(n − 1)·180°/n'],['iç açılar toplamı / n']],
['g9','Düzgün n-genin bir dış açısı [[360°/n]]dir.',['180°/n','(n − 2)·180°/n','n·360°'],['360 bölü n']],
['g9','Bir iç açı ile ona komşu dış açının toplamı [[180°]]dir.',['90°','360°','n·180°'],['doğru açı']],
['g9','Düzgün altıgenin bir iç açısı [[120°]]dir.',['108°','135°','144°'],['yüz yirmi derece']],
['g9','Düzgün beşgenin bir iç açısı [[108°]]dir.',['120°','72°','100°'],['yüz sekiz derece']],
['g9','Düzgün sekizgenin bir iç açısı [[135°]]dir.',['120°','140°','144°'],['yüz otuz beş derece']],
['g9','Düzgün altıgen, kenarı a olan [[6 eşkenar]] üçgene ayrılabilir.',['4 eşkenar','6 ikizkenar dik','3 eşkenar'],['altı eşkenar üçgen']],
['g9','Kenarı a olan düzgün altıgenin alanı [[6·a²√3/4]]tür.',['a²√3/4','3a²','6a²'],['3a²√3/2']],
['g9','Düzgün altıgenin uzun köşegeni kenarın [[2 katıdır]].',['√3 katıdır','√2 katıdır','3 katıdır'],['iki katı']],
['g9','Düzgün altıgenin kısa köşegeni [[a√3]]tür.',['2a','a√2','a/2'],['a kök 3']],
['g9','Düzgün çokgenin köşeleri bir [[çember üzerindedir]].',['doğru üzerindedir','parabol üzerindedir','kare üzerindedir'],['çevrel çember üzerinde']],
['g9','Düzgün çokgenin merkezinden bir kenarı gören açı [[360°/n]]dir.',['180°/n','(n − 2)·180°/n','90°'],['merkez açı']],
['g9','Bir çokgende kenar sayısı ile köşe sayısı [[eşittir]].',['farklıdır','köşe sayısı bir fazladır','kenar sayısı iki fazladır'],['aynıdır']],
['g9','Köşegen sayısı kenar sayısına eşit olan çokgen [[beşgendir]].',['altıgendir','dörtgendir','sekizgendir'],['5 kenarlı']],
['g9','Üçgenin köşegeni [[yoktur]].',['bir tanedir','üç tanedir','iki tanedir'],['bulunmaz']],
['g9','İç açılar toplamı 1080° olan çokgen [[sekizgendir]].',['altıgendir','yedigendir','dokuzgendir'],['8 kenarlı']],
['g9','Düzgün bir çokgenin bir dış açısı 30° ise çokgen [[12 kenarlıdır]].',['10 kenarlıdır','6 kenarlıdır','15 kenarlıdır'],['onikigen']],
['g9','Düzlemi boşluksuz kaplayabilen düzgün çokgenler [[eşkenar üçgen, kare ve düzgün altıgendir]].',['beşgen ve sekizgendir','yalnız karedir','yalnız altıgendir'],['üçgen, kare, altıgen']],
['g9','Bir düzgün çokgenin iç açısının 360°’yi tam bölmesi, düzlemi [[kaplayabilmesi]] için gereklidir.',['çizilebilmesi','alanının bulunması','çevresinin bulunması'],['döşeme yapabilmesi']],
['g9','İçbükey çokgende en az bir iç açı [[180°’den büyüktür]].',['90°’den küçüktür','180°’ye eşittir','dik açıdır'],['yansı açıdır']],
['g9','Düzgün n-genin iç açısı n büyüdükçe [[180°’ye yaklaşır]].',['0°’ye yaklaşır','90°’ye yaklaşır','sabit kalır'],['artar']],
['g9','Düzgün altıgenin karşılıklı kenarları [[paraleldir]].',['diktir','kesişir','eşit değildir'],['paralel']]
);
TSORU.push(
['g9',5,'Bir dokuzgenin iç açıları toplamı kaç derecedir?',['1080','1260','1440','1620','1800'],1,'(9 − 2)·180 = 1260.',1260],
['g9',5,'Bir düzgün çokgenin bir dış açısı 24° olduğuna göre bu çokgen kaç kenarlıdır?',['12','14','15','16','18'],2,'360/24 = 15.',15],
['g9',5,'Bir onikigenin köşegen sayısı kaçtır?',['48','54','60','66','72'],1,'12·9/2 = 54.',54],
['g9',6,'Düzgün bir çokgenin bir iç açısı 156° olduğuna göre kenar sayısı kaçtır?',['12','14','15','16','18'],2,'Dış açı 24 ⇒ 360/24 = 15.',15],
['g9',6,'Kenarı 4 cm olan düzgün altıgenin alanı kaç cm²’dir?',['16√3','24√3','32√3','48','48√3'],1,'6·16√3/4 = 24√3.'],
['g9',6,'Bir çokgenin bir köşesinden 7 köşegen çizilebildiğine göre bu çokgenin iç açıları toplamı kaç derecedir?',['1260','1440','1620','1800','1980'],1,'n − 3 = 7 ⇒ n = 10 ⇒ (10 − 2)·180 = 1440.',1440],
['g9',7,'Aşağıdaki düzgün beşgende AC köşegeni çizilmiştir.'+duzgun(5,{kos:[[0,2]]})+'BAC açısı kaç derecedir?',['30','36','45','54','72'],1,'İç açı 108°; ABC ikizkenar ⇒ (180 − 108)/2 = 36°.',36],
['g9',7,'Bir dışbükey çokgenin iç açılarından biri 100°, diğerlerinin her biri 140°’dir. Bu çokgen kaç kenarlıdır?',['6','7','8','9','10'],2,'Dış açılar: 80 + (n − 1)·40 = 360 ⇒ n − 1 = 7 ⇒ n = 8.',8],
['g9',8,'Köşegen sayısı kenar sayısının 3 katı olan çokgen kaç kenarlıdır?',['6','7','8','9','10'],3,'n(n − 3)/2 = 3n ⇒ n − 3 = 6 ⇒ 9.',9],
['g9',8,'Kenarı 6 cm olan düzgün altıgenin uzun köşegeni ile kısa köşegeninin toplamı kaç cm’dir?',['12 + 6√2','12 + 6√3','18','6 + 6√3','24'],1,'Uzun 12, kısa 6√3.'],
['g9',8,'Düzgün sekizgen ABCDEFGH’de AC köşegeni çiziliyor. BAC açısı kaç derecedir?',['15','22,5','30','45','67,5'],1,'İç açı B = 135°; AB = BC ⇒ BAC = (180 − 135)/2 = 22,5°.',22.5],
['g9',8,'Bir dışbükey çokgenin iç açıları toplamı dış açıları toplamının 4 katıdır. Bu çokgen kaç kenarlıdır?',['8','9','10','11','12'],2,'(n − 2)180 = 4·360 ⇒ n = 10.',10],
['g9',9,'Düzgün altıgen ABCDEF’de AC = 6√3 cm’dir. Altıgenin çevresi kaç cm’dir?',['24','30','36','36√3','42'],2,'Kısa köşegen a√3 = 6√3 ⇒ a = 6 ⇒ çevre 36.',36],
['g9',9,'Kenar sayıları ardışık iki çokgenin köşegen sayıları farkı 9’dur. Küçük çokgen kaç kenarlıdır?',['8','9','10','11','12'],2,'Fark n − 1 (n küçük çokgenin kenar sayısı) ⇒ n − 1 = 9 ⇒ n = 10.',10],
['g9',9,'Bir düzgün çokgenin bir iç açısı, bir dış açısının 5 katıdır. Bu çokgenin köşegen sayısı kaçtır?',['27','35','44','54','65'],3,'İç + dış = 180, iç = 5·dış ⇒ dış 30 ⇒ n = 12 ⇒ 12·9/2 = 54.',54],
['g9',9,'Bir düzgün beşgenin iki köşegeni bir köşeden çiziliyor. Bu köşegenler arasındaki açı kaç derecedir?',['30','36','45','54','72'],1,'İç açı 108° üç eş parçaya bölünür ⇒ 36°.',36],
['g9',10,'Düzgün altıgen ABCDEF’nin alanı 54√3 cm²’dir. ACE üçgeninin alanı kaç cm²’dir?',['18√3','27√3','36√3','24√3','9√3'],1,'ACE eşkenar üçgeni altıgenin alanının yarısıdır ⇒ 27√3.'],
['g9',10,'Bir düzlemi boşluksuz kaplamak için bir köşede 2 düzgün sekizgen ve 1 düzgün n-gen birleşiyor. n kaçtır?',['3','4','5','6','8'],1,'135 + 135 + x = 360 ⇒ x = 90° ⇒ kare ⇒ n = 4.',4],
['g9',10,'İç açılarının ölçüleri bir aritmetik dizi oluşturan dışbükey beşgenin en küçük açısı 84° olduğuna göre en büyük açısı kaç derecedir?',['120','124','128','132','136'],3,'Toplam 540 ⇒ 5·84 + 10d = 540 ⇒ d = 12 ⇒ 84 + 48 = 132.',132]
);
OZET.push(['g9','Çokgenler',[
 'n-gen: iç açılar toplamı (n − 2)·180°; dışbükey çokgende dış açılar toplamı 360°.',
 'Köşegenler: bir köşeden n − 3 (n − 2 üçgen oluşur); toplam n(n − 3)/2.',
 'Düzgün n-gen: dış açı 360°/n, iç açı 180° − 360°/n; merkez açı 360°/n.',
 'Sık açılar: beşgen 108°, altıgen 120°, sekizgen 135°, onikigen 150°.',
 'Düzgün altıgen: 6 eşkenar üçgen; alan 6·a²√3/4; uzun köşegen 2a, kısa köşegen a√3.',
 'Düzlem kaplama: bir köşedeki iç açılar toplamı 360° olmalı.'],
 'Düzgün çokgen sorularında önce dış açıyı bul: kenar sayısı 360°/dış açı.',
 [[duzgun(6),'Düzgün altıgen: iç açı 120°, 6 eşkenar üçgene ayrılır']]]);
GEN.ekle({
 g9a:()=>{const n=R(5,20);const v=(n-2)*180;return SN(v,[n*180,(n-1)*180,v-180,(n-3)*180].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g9',1,`${n} kenarlı bir çokgenin iç açıları toplamı kaç derecedir?`,`(${n} − 2)·180 = <b>${v}°</b>.`)},
 g9b:()=>{const n=P([5,6,8,9,10,12,15,18,20,24,30,36]);const dis=360/n;const ask=P(['dış','iç']);const g=ask==='dış'?dis:180-dis;return SN(n,[n+2,n-1,360/g|0||n+3,n*2].filter((x,i,a)=>x!==n&&a.indexOf(x)===i),'g9',1,`Bir düzgün çokgenin bir ${ask} açısı ${g}° olduğuna göre bu çokgen kaç kenarlıdır?`,`${ask==='iç'?`Dış açı 180 − ${g} = ${dis}° ⇒ `:''}360/${dis} = <b>${n}</b>.`)},
 g9c:()=>{const n=R(5,20);const v=n*(n-3)/2;return SN(v,[n*(n-1)/2,n-3,v+n,n*(n-2)/2].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g9',1,`${n} kenarlı bir çokgenin köşegen sayısı kaçtır?`,`${n}·${n-3}/2 = <b>${v}</b>.`)},
 g9d:()=>{const a=2*R(1,6);const d=`${6*a*a/4}√3`;return S(d,[`${a*a/4}√3`,`${3*a*a}`,`${6*a*a/4}`,`${3*a*a}√3`],'g9',2,`Kenarı ${a} cm olan düzgün altıgenin alanı kaç cm²’dir?`,`6·${a*a}√3/4 = <b>${d}</b>.`)},
 g9e:()=>{const k=R(2,15);const n=k+3;const v=(n-2)*180;return SN(v,[(n-1)*180,n*180,(k-2)*180>0?(k-2)*180:v+360,v-180].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g9',2,`Bir çokgenin bir köşesinden ${k} köşegen çizilebildiğine göre bu çokgenin iç açıları toplamı kaç derecedir?`,`n − 3 = ${k} ⇒ n = ${n} ⇒ (${n} − 2)·180 = <b>${v}°</b>.`)},
 g9f:()=>{const n=R(5,12),d=P([20,30,40,45,60]);const ic=180-d;// one angle different x; others ic
  const disx=360-(n-1)*d;if(disx<=0||disx>=180)return null;const x=180-disx;return SN(n,[n+1,n-1,n+2,(360/d)|0].filter((v,i,a)=>v!==n&&a.indexOf(v)===i),'g9',3,`Bir dışbükey çokgenin iç açılarından biri ${x}°, diğerlerinin her biri ${ic}°’dir. Bu çokgen kaç kenarlıdır?`,`Dış açılar: ${disx} + (n − 1)·${d} = 360 ⇒ n − 1 = ${n-1} ⇒ <b>n = ${n}</b>.`)},
 g9g:()=>{const k=R(1,8);const n=2*k+3;return SN(n,[n+1,n-1,2*k,n+2].filter((v,i,a)=>v!==n&&a.indexOf(v)===i),'g9',2,`Köşegen sayısı kenar sayısının ${k} katı olan çokgen kaç kenarlıdır?`,`n(n − 3)/2 = ${k}n ⇒ n − 3 = ${2*k} ⇒ <b>n = ${n}</b>.`)},
 g9h:()=>{const k=R(1,8);const n=2*k+2;return SN(n,[n+1,n-1,2*k,n+2].filter((v,i,a)=>v!==n&&a.indexOf(v)===i),'g9',2,`Bir dışbükey çokgenin iç açıları toplamı dış açıları toplamının ${k} katıdır. Bu çokgen kaç kenarlıdır?`,`(n − 2)·180 = ${k}·360 ⇒ n − 2 = ${2*k} ⇒ <b>n = ${n}</b>.`)},
 g9i:()=>{const a=R(2,12);const ask=P(['çevre','uzun']);const v=ask==='çevre'?6*a:2*a;return SN(v,[ask==='çevre'?2*a:6*a,3*a,a*4,v+a].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g9',2,`Düzgün altıgen ABCDEF’de AC = ${a}√3 cm’dir. Altıgenin ${ask==='çevre'?'çevresi':'uzun köşegeni (AD)'} kaç cm’dir?`,`Kısa köşegen a√3 ⇒ a = ${a} ⇒ ${ask==='çevre'?'çevre 6a':'AD = 2a'} = <b>${v}</b>.`)},
 g9j:()=>{const k=P([2,3,4,5,9,11]);const dis=180/(k+1);const n=360/dis;if(!Number.isInteger(n))return null;const v=n*(n-3)/2;return SN(v,[n*(n-1)/2,n,v+n,(n-3)].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g9',3,`Bir düzgün çokgenin bir iç açısı, bir dış açısının ${k} katıdır. Bu çokgenin köşegen sayısı kaçtır?`,`Dış açı 180/${k+1} = ${dis}° ⇒ n = ${n} ⇒ köşegen ${n}·${n-3}/2 = <b>${v}</b>.`)},
 g9k:()=>{const n=P([5,6,8,9,10,12]);const ic=180-360/n;const v=(180-ic)/2;return SN(v,[ic/2,ic,360/n,v+5].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g9',2,`Düzgün ${n}-genin ardışık üç köşesi A, B, C’dir. BAC açısı kaç derecedir?`,`İç açı B = ${ic}°; AB = BC ⇒ BAC = (180 − ${ic})/2 = <b>${fmt(v)}°</b>.`)},
 g9l:()=>{const n=P([5,6]);const a=R(60,100),T=(n-2)*180;const d=(T-n*a)/(n*(n-1)/2);if(!Number.isInteger(d)||d<=0)return null;const v=a+(n-1)*d;if(v>=180)return null;return SN(v,[a+(n-2)*d,T/n,v+d,v-d].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g9',3,`İç açılarının ölçüleri bir aritmetik dizi oluşturan dışbükey ${n===5?'beşgenin':'altıgenin'} en küçük açısı ${a}° olduğuna göre en büyük açısı kaç derecedir?`,`Toplam ${T} ⇒ ${n}·${a} + ${n*(n-1)/2}d = ${T} ⇒ d = ${d} ⇒ <b>${v}°</b>.`)}
});
})();
