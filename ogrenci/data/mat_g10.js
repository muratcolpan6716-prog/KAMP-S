// Geometri g10 — Dörtgenler ve Yamuk. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;
// yamuk: alt taban a, üst taban b, yükseklik h, üst tabanın sol kayması s (birim)
const yamuk=(a,b,h,s,o)=>{const W=Math.max(a,s+b),sc=Math.min(240/W,150/h);const x0=30+(240-W*sc)/2,y0=185;const A=[x0,y0],B=[x0+a*sc,y0],C=[x0+(s+b)*sc,y0-h*sc],D=[x0+s*sc,y0-h*sc];let ek='';if(o&&o.yuk){const H=[D[0],y0];ek+=SK.cizgi(D,H,{kesik:1,k:1.2})+SK.aciYay(H,D,B,'',{dik:1})+SK.etiket(H,D,'H')}if(o&&o.kos)ek+=SK.cizgi(A,C,{k:1.2})+SK.cizgi(B,D,{k:1.2});return SK.cokgen([A,B,C,D],Object.assign({ad:['A','B','C','D'],ek:ek},o||{}))};
TBILGI.push(
['g10','Dört kenarlı çokgene [[dörtgen]] denir.',['beşgen','üçgen','altıgen'],['dörtgen']],
['g10','Dörtgenin iç açıları toplamı [[360°]]dir.',['180°','540°','720°'],['tam açı']],
['g10','Bir dörtgenin [[2]] köşegeni vardır.',['1','3','4'],['iki']],
['g10','Dışbükey dörtgende köşegenler dörtgeni [[4 üçgene]] ayırır.',['2 üçgene','3 üçgene','6 üçgene'],['dört üçgen']],
['g10','Köşegenleri dik kesişen dörtgenin alanı [[köşegenler çarpımının yarısıdır]].',['köşegenler çarpımıdır','köşegenler toplamıdır','kenarlar çarpımıdır'],['e·f/2']],
['g10','Köşegenleri dik olan dörtgende karşılıklı kenarların kareleri toplamı [[eşittir]].',['farklıdır','sıfırdır','çarpıma eşittir'],['aynıdır']],
['g10','Herhangi bir dörtgende köşegenler arasındaki açı θ ise alan [[(1/2)·e·f·sin θ]]dır.',['e·f·sin θ','(1/2)·e·f·cos θ','e + f'],['yarım ef sinθ']],
['g10','Dörtgenin kenar orta noktaları birleştirilince [[paralelkenar]] elde edilir.',['kare','yamuk','deltoit'],['paralelkenar']],
['g10','Kenar orta noktalarının oluşturduğu paralelkenarın alanı dörtgenin alanının [[yarısıdır]].',['dörtte biridir','üçte biridir','iki katıdır'],['1/2’si']],
['g10','En az bir çift karşılıklı kenarı paralel olan dörtgene [[yamuk]] denir.',['paralelkenar','deltoit','eşkenar dörtgen'],['yamuk']],
['g10','Yamukta paralel kenarlara [[taban]] denir.',['yan kenar','köşegen','yükseklik'],['taban']],
['g10','Yamukta bir yan kenara komşu iki açının toplamı [[180°]]dir.',['90°','360°','120°'],['bütünler']],
['g10','Yamuğun alanı [[(a + c)·h/2]]dir (a, c tabanlar).',['(a + c)·h','a·c·h/2','(a − c)·h/2'],['tabanlar toplamı çarpı h bölü 2']],
['g10','Yamukta yan kenarların orta noktalarını birleştiren doğru parçası [[orta taban]] olup uzunluğu (a + c)/2’dir.',['köşegen','yükseklik','açıortay'],['orta taban']],
['g10','Yamukta orta taban, tabanlara [[paraleldir]].',['diktir','kesişir','eğiktir'],['paralel']],
['g10','Yamukta köşegenlerin orta noktaları arasındaki uzaklık [[(a − c)/2]]dir.',['(a + c)/2','a − c','ac/(a + c)'],['taban farkının yarısı']],
['g10','Yan kenarları eşit olan yamuğa [[ikizkenar yamuk]] denir.',['dik yamuk','paralelkenar','deltoit'],['ikizkenar yamuk']],
['g10','İkizkenar yamukta taban açıları [[eşittir]] ve köşegenleri eşit uzunluktadır.',['bütünlerdir','farklıdır','tümlerdir'],['eş']],
['g10','Bir yan kenarı tabanlara dik olan yamuğa [[dik yamuk]] denir.',['ikizkenar yamuk','paralelkenar','kare'],['dik yamuk']],
['g10','İkizkenar yamukta üst tabandan alt tabana inilen yüksekliklerin ayırdığı yan parçalar [[(a − c)/2]] uzunluğundadır.',['(a + c)/2','a − c','c/2'],['fark yarısı']],
['g10','Yamukta köşegenlerin oluşturduğu yan üçgenlerin alanları [[eşittir]].',['farklıdır','tabanlarla orantılıdır','sıfırdır'],['eş alanlı']],
['g10','Yamukta köşegenler kesim noktasında tabanlar oranında [[bölünür]].',['eşit bölünür','bölünmez','dik kesişir'],['aynı oranda bölünür']],
['g10','İki komşu kenar çifti eşit olan dörtgene [[deltoit]] denir.',['yamuk','paralelkenar','dikdörtgen'],['uçurtma']],
['g10','Deltoitte köşegenler [[dik kesişir]].',['paraleldir','eşittir','kesişmez'],['birbirine diktir']],
['g10','Deltoidin alanı [[köşegenler çarpımının yarısıdır]].',['köşegenler çarpımıdır','kenarlar çarpımıdır','çevrenin yarısıdır'],['e·f/2']],
['g10','Deltoitte simetri ekseni olan köşegen, diğer köşegeni [[ortalar]].',['ikiye katlar','kesmez','paralel geçer'],['iki eş parçaya böler']],
['g10','Bir yamuğun yüksekliği h ve orta tabanı m ise alanı [[m·h]]dir.',['m·h/2','2m·h','m + h'],['orta taban çarpı yükseklik']],
['g10','İkizkenar yamuğun köşelerinden bir [[çember]] geçirilebilir.',['parabol','kare','doğru'],['çevrel çember']],
['g10','Yamukta tabana paralel doğruların kesenler üzerinde ayırdığı parçalar [[orantılıdır]].',['eşittir','diktir','rastgeledir'],['orantılı']],
['g10','Dik yamukta, dik yan kenar aynı zamanda [[yüksekliktir]].',['köşegendir','orta tabandır','açıortaydır'],['yükseklik']]
);
TSORU.push(
['g10',5,'Tabanları 8 cm ve 14 cm, yüksekliği 6 cm olan yamuğun alanı kaç cm²’dir?',['44','56','66','84','132'],2,'(8 + 14)·6/2 = 66.',66],
['g10',5,'Bir dörtgenin üç iç açısı 85°, 95° ve 110°’dir. Dördüncü açı kaç derecedir?',['60','65','70','75','80'],2,'360 − 290 = 70.',70],
['g10',5,'Tabanları 10 ve 18 olan yamuğun orta tabanı kaçtır?',['4','8','12','14','28'],3,'(10 + 18)/2 = 14.',14],
['g10',6,'Aşağıdaki ABCD ikizkenar yamuğunda AB = 16, DC = 10 ve AD = BC = 5 cm’dir.'+yamuk(16,10,4,3,{yuk:1})+'Bu yamuğun alanı kaç cm²’dir?',['40','48','52','56','64'],2,'Yan parça (16 − 10)/2 = 3 ⇒ h = 4 ⇒ (16 + 10)·4/2 = 52.',52],
['g10',6,'Köşegenleri dik kesişen bir dörtgenin köşegenleri 9 ve 14 cm’dir. Alanı kaç cm²’dir?',['46','56','63','72','126'],2,'9·14/2 = 63.',63],
['g10',6,'ABCD yamuğunda AB ∥ DC olup A = 70° ve B = 55°’dir. C açısı kaç derecedir?',['105','110','115','120','125'],4,'B + C = 180 ⇒ C = 125°.',125],
['g10',7,'Bir deltoidin köşegenleri 10 cm ve 16 cm’dir. Deltoidin alanı kaç cm²’dir?',['40','64','80','128','160'],2,'10·16/2 = 80.',80],
['g10',7,'Tabanları 6 ve 20 olan bir yamukta köşegenlerin orta noktaları arasındaki uzaklık kaçtır?',['5','6','7','13','14'],2,'(20 − 6)/2 = 7.',7],
['g10',8,'ABCD dik yamuğunda AB ∥ DC, A = 90°, AB = 12, DC = 7 ve BC = 13 cm’dir. Yamuğun alanı kaç cm²’dir?',['95','104','114','120','228'],2,'C’den inen dikme: yatay fark 5, BC = 13 ⇒ h = 12 ⇒ (12 + 7)·12/2 = 114.',114],
['g10',8,'Bir dörtgenin köşegenleri 8 ve 12 cm olup aralarındaki açı 30°’dir. Dörtgenin alanı kaç cm²’dir?',['12','24','24√3','48','96'],1,'(1/2)·8·12·sin 30° = 24.',24],
['g10',8,'Alanı 80 cm² olan bir dörtgenin kenar orta noktaları birleştirilerek oluşan dörtgenin alanı kaç cm²’dir?',['20','30','40','60','80'],2,'Yarısı: 40.',40],
['g10',8,'İkizkenar yamukta tabanlar 7 ve 15 cm, taban açısı 45°’dir. Yamuğun yüksekliği kaç cm’dir?',['3','4','4√2','5','8'],1,'Yan parça (15 − 7)/2 = 4; 45° ⇒ h = 4.',4],
['g10',9,'ABCD yamuğunda AB ∥ DC, AB = 15, DC = 5 ve köşegenler E’de kesişiyor. DEC üçgeninin alanı 6 cm² ise AEB üçgeninin alanı kaç cm²’dir?',['18','30','45','54','60'],3,'Benzerlik 3 ⇒ alan 9 katı ⇒ 54.',54],
['g10',9,'ABCD yamuğunda AB ∥ DC, AB = 15, DC = 5 olup köşegenler E noktasında kesişmektedir. DEC üçgeninin alanı 6 cm² olduğuna göre yamuğun alanı kaç cm²’dir?',['84','90','96','102','108'],2,'AED = BEC = 6·3 = 18 ⇒ toplam 6 + 54 + 18 + 18 = 96.',96],
['g10',9,'Köşegenleri dik olan ABCD dörtgeninde AB = 8, BC = 5, CD = 5 olduğuna göre DA kaçtır?',['5','6','7','8','10'],3,'Dik köşegenli dörtgende AB² + CD² = BC² + DA² ⇒ 64 + 25 = 25 + DA² ⇒ DA = 8.',8],
['g10',9,'İkizkenar yamukta tabanlar 6 ve 16, yan kenarlar 13 cm’dir. Köşegen uzunluğu kaç cm’dir?',['12','√265','17','√313','√409'],1,'Yan parça (16 − 6)/2 = 5 ⇒ h = 12. Köşegenin yatay izdüşümü 16 − 5 = 11 ⇒ √(121 + 144) = √265.'],
['g10',10,'ABCD yamuğunda AB ∥ DC, AB = 20, DC = 12 ve yükseklik 8 cm’dir. Yan kenarların orta noktaları E ve F olmak üzere EF doğru parçası yamuğu iki parçaya ayırıyor. Alt parçanın alanı kaç cm²’dir?',['56','64','72','80','128'],2,'EF = 16; alt parça tabanlar 20 ve 16, yükseklik 4 ⇒ (20 + 16)·4/2 = 72.',72],
['g10',10,'Bir dörtgenin açıları 2, 3, 4 ve 6 sayılarıyla orantılıdır. En büyük açı kaç derecedir?',['120','132','144','150','160'],2,'15k = 360 ⇒ k = 24 ⇒ 6k = 144.',144],
['g10',10,'Dik yamuk ABCD’de A = D = 90°, AB = 9, DC = 4 ve köşegenler birbirine diktir. Yükseklik AD kaçtır?',['4','5','6','7','8'],2,'AC ⊥ BD ⇒ AD² = AB·DC = 36 ⇒ AD = 6.',6]
);
OZET.push(['g10','Dörtgenler ve Yamuk',[
 'Dörtgen: iç açılar 360°; köşegenler arası açı θ ise alan (1/2)·e·f·sin θ; dik köşegenlerde e·f/2.',
 'Dik köşegenli dörtgende karşılıklı kenarların kareleri toplamı eşit.',
 'Kenar orta noktaları paralelkenar oluşturur; alanı dörtgenin yarısı.',
 'Yamuk: alan (a + c)·h/2 = orta taban × h; orta taban (a + c)/2; köşegen orta noktaları arası (a − c)/2.',
 'İkizkenar yamuk: taban açıları ve köşegenler eşit; yan parça (a − c)/2. Dik yamukta dik kenar yükseklik.',
 'Köşegenlerle oluşan dört üçgen: tabanlara bitişik olanlar benzer (oran tabanlar oranı), yan üçgenler eş alanlı.',
 'Deltoit: köşegenler dik, alan e·f/2.'],
 'İkizkenar yamukta üst köşelerden dikme indir: ortada üst taban, yanlarda (a − c)/2’lik iki parça oluşur.',
 [[yamuk(14,8,5,3,{yuk:1,kos:1}),'Yamukta yükseklik ve köşegenler']]]);
GEN.ekle({
 g10a:()=>{const a=R(6,24),c=R(2,a-2),h=R(2,12);const v=(a+c)*h/2;if(!Number.isInteger(v*2))return null;return SN(v,[(a+c)*h,a*c*h/2,(a-c)*h/2,v+h].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g10',1,`Tabanları ${c} cm ve ${a} cm, yüksekliği ${h} cm olan yamuğun alanı kaç cm²’dir?${yamuk(a,c,h,(a-c)/2,{yuk:1})}`,`(${c} + ${a})·${h}/2 = <b>${fmt(v)}</b>.`)},
 g10b:()=>{const x=R(50,130),y=R(50,130),z=R(50,130);const v=360-x-y-z;if(v<30||v>170)return null;return SN(v,[180-v,v+10,360-v,v-10].filter((q,i,a)=>q!==v&&a.indexOf(q)===i),'g10',1,`Bir dörtgenin üç iç açısı ${x}°, ${y}° ve ${z}°’dir. Dördüncü açı kaç derecedir?`,`360 − ${x+y+z} = <b>${v}°</b>.`)},
 g10c:()=>{const k=P([[3,4,5],[5,12,13],[6,8,10],[4,3,5],[8,15,17]]);const [p,h,e]=k;const c=R(2,12),a=c+2*p;const v=(a+c)*h/2;return SN(v,[(a+c)*e/2,a*h,v+h,(a+c)*h].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g10',2,`ABCD ikizkenar yamuğunda AB = ${a}, DC = ${c} ve AD = BC = ${e} cm’dir. Bu yamuğun alanı kaç cm²’dir?${yamuk(a,c,h,p,{yuk:1})}`,`Yan parça (${a} − ${c})/2 = ${p} ⇒ h = ${h} ⇒ (${a} + ${c})·${h}/2 = <b>${v}</b>.`)},
 g10d:()=>{const e=R(4,20),f=R(4,20);const tip=P(['dik','deltoit']);const v=e*f/2;if(!Number.isInteger(v))return null;return SN(v,[e*f,e+f,v+e,(e+f)*2].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g10',1,tip==='dik'?`Köşegenleri dik kesişen bir dörtgenin köşegenleri ${e} ve ${f} cm’dir. Alanı kaç cm²’dir?`:`Bir deltoidin köşegenleri ${e} cm ve ${f} cm’dir. Deltoidin alanı kaç cm²’dir?`,`e·f/2 = ${e}·${f}/2 = <b>${v}</b>.`)},
 g10e:()=>{const a=R(10,40),c=R(2,a-2);const ask=P(['orta','kos']);const v=ask==='orta'?(a+c)/2:(a-c)/2;return SN(v,[ask==='orta'?(a-c)/2:(a+c)/2,a-c,a+c,v+1].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g10',1,`Tabanları ${c} ve ${a} olan bir yamukta ${ask==='orta'?'orta taban':'köşegenlerin orta noktaları arasındaki uzaklık'} kaçtır?`,`${ask==='orta'?`(${a} + ${c})/2`:`(${a} − ${c})/2`} = <b>${fmt(v)}</b>.`)},
 g10f:()=>{const A=R(50,120),B=R(50,120);const ask=P(['C','D']);const v=ask==='C'?180-B:180-A;return SN(v,[ask==='C'?180-A:180-B,v+10,A,B].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g10',1,`ABCD yamuğunda AB ∥ DC olup A = ${A}° ve B = ${B}°’dir. ${ask} açısı kaç derecedir?`,`Aynı yan kenara komşu açılar bütünler ⇒ ${ask} = 180 − ${ask==='C'?B:A} = <b>${v}°</b>.`)},
 g10g:()=>{const [p,h,b]=P([[5,12,13],[3,4,5],[6,8,10],[8,6,10],[9,12,15],[8,15,17]]);const c=R(2,12),a=c+p;const v=(a+c)*h/2;return SN(v,[(a+c)*b/2,a*h,v+c,(a+c)*h].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g10',3,`ABCD dik yamuğunda AB ∥ DC, A = 90°, AB = ${a}, DC = ${c} ve BC = ${b} cm’dir. Yamuğun alanı kaç cm²’dir?`,`Yatay fark ${a-c}, BC = ${b} ⇒ h = ${h} ⇒ (${a} + ${c})·${h}/2 = <b>${fmt(v)}</b>.`)},
 g10h:()=>{const e=R(4,16),f=R(4,16),ang=P([30,150,90]);const v=ang===90?e*f/2:e*f/4;if(!Number.isInteger(v))return null;return SN(v,[e*f/2===v?e*f:e*f/2,e*f,v*2,v+e].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g10',2,`Bir dörtgenin köşegenleri ${e} ve ${f} cm olup aralarındaki açı ${ang}°’dir. Dörtgenin alanı kaç cm²’dir?`,`(1/2)·${e}·${f}·sin ${ang}° = <b>${v}</b>.`)},
 g10i:()=>{const k=R(2,4),s=R(2,9);const big=s*k*k;const yan=s*k;const v=s+big+2*yan;return SN(v,[s+big,v-yan,s*(k+1)**2+1,big+yan].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g10',3,`ABCD yamuğunda AB ∥ DC, AB = ${5*k}, DC = 5 ve köşegenler E’de kesişiyor. DEC üçgeninin alanı ${s} cm² ise yamuğun alanı kaç cm²’dir?`,`Benzerlik ${k} ⇒ AEB = ${big}; yan üçgenler ${s}·${k} = ${yan} ⇒ toplam <b>${v}</b>. (Alan = s(1 + k)²)`)},
 g10j:()=>{const a=R(10,30),c=R(4,a-2),h=2*R(1,8);const m=(a+c)/2;const v=(a+m)*h/4;if(!Number.isInteger(v*2))return null;return SN(v,[(c+m)*h/4,(a+c)*h/2,v+h,m*h/2].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g10',3,`ABCD yamuğunda AB ∥ DC, AB = ${a}, DC = ${c} ve yükseklik ${h} cm’dir. Yan kenarların orta noktalarını birleştiren EF doğru parçası yamuğu iki parçaya ayırıyor. Uzun tabanın bulunduğu parçanın alanı kaç cm²’dir?`,`EF = ${fmt(m)}; parça tabanları ${a} ve ${fmt(m)}, yükseklik ${h/2} ⇒ <b>${fmt(v)}</b>.`)},
 g10k:()=>{const p=R(1,6),q=R(1,6),r=R(1,6),s=R(1,6);const T=p+q+r+s;if(360%T)return null;const k=360/T;const v=Math.max(p,q,r,s)*k;if(v>=180)return null;return SN(v,[Math.min(p,q,r,s)*k,k,v+k,180-v].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g10',2,`Bir dörtgenin açıları ${p}, ${q}, ${r} ve ${s} sayılarıyla orantılıdır. En büyük açı kaç derecedir?`,`${T}k = 360 ⇒ k = ${k} ⇒ <b>${v}°</b>.`)},
 g10l:()=>{const L=[[9,4,6],[8,2,4],[16,4,8],[18,2,6],[12,3,6],[25,4,10],[27,3,9],[20,5,10]];const [a,c,h]=P(L);return SN(h,[(a+c)/2,a-c,h+1,Math.sqrt(a*a-c*c)|0||h+2].filter((x,i,ar)=>x!==h&&ar.indexOf(x)===i),'g10',3,`Dik yamuk ABCD’de A = D = 90°, AB = ${a}, DC = ${c} ve köşegenler birbirine diktir. Yükseklik AD kaçtır?`,`AC ⊥ BD ⇒ AD² = AB·DC = ${a*c} ⇒ <b>AD = ${h}</b>.`)}
});
})();
