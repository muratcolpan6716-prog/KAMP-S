// Geometri g5 — Üçgende Yardımcı Elemanlar: Açıortay, Kenarortay, Ağırlık Merkezi, Orta Dikme. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;
// a=BC, b=AC, c=AB ; açıortay ayağı D, BD/DC = c/b
const aciortay=(a,b,c,o)=>{const [A,B,C]=SK.ucgenNokta(a,b,c,300,210);const t=c/(b+c);const D=[B[0]+(C[0]-B[0])*t,B[1]+(C[1]-B[1])*t];const ek=SK.cizgi(A,D,{k:1.4})+SK.nokta(D)+SK.etiket(D,A,'D')+SK.aciYay(A,B,D,'',{yr:20})+SK.aciYay(A,D,C,'',{yr:26});return SK.cokgen([A,B,C],Object.assign({ad:['A','B','C'],ek:ek},o||{}))};
const kenarortay=(a,b,c,o)=>{const [A,B,C]=SK.ucgenNokta(a,b,c,300,210);const Da=[(B[0]+C[0])/2,(B[1]+C[1])/2],Eb=[(A[0]+C[0])/2,(A[1]+C[1])/2],Fc=[(A[0]+B[0])/2,(A[1]+B[1])/2];const G=[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3];const ek=SK.cizgi(A,Da,{k:1.2})+SK.cizgi(B,Eb,{k:1.2})+SK.cizgi(C,Fc,{k:1.2})+SK.nokta(G)+SK.yazi(G[0]+10,G[1]-6,'G',{b:1,r:'#dc2626'})+SK.etiket(Da,A,'D');return SK.cokgen([A,B,C],Object.assign({ad:['A','B','C'],ek:ek},o||{}))};
TBILGI.push(
['g5','Üçgende bir açıyı iki eş parçaya ayıran ve karşı kenara uzanan doğru parçasına [[iç açıortay]] denir.',['kenarortay','yükseklik','orta dikme'],['açıortay']],
['g5','İç açıortay teoremine göre AD açıortay ise BD/DC = [[AB/AC]]dir.',['AC/AB','BC/AB','AD/BC'],['komşu kenarların oranı']],
['g5','Dış açıortay teoreminde dış açıortayın BC uzantısını kestiği nokta E ise EB/EC = [[AB/AC]]dir.',['AC/AB','BC/AC','1'],['kenarlar oranı']],
['g5','Üçgenin iç açıortaylarının kesim noktası [[iç teğet çemberin merkezidir]].',['çevrel çemberin merkezidir','ağırlık merkezidir','diklik merkezidir'],['iç teğet merkezi']],
['g5','Açıortay üzerindeki her nokta açının kollarına [[eşit uzaklıktadır]].',['farklı uzaklıktadır','dik değildir','paraleldir'],['eş uzaklıkta']],
['g5','Bir köşeyi karşı kenarın orta noktasına birleştiren doğru parçasına [[kenarortay]] denir.',['açıortay','yükseklik','orta dikme'],['kenarortay']],
['g5','Üç kenarortayın kesim noktasına [[ağırlık merkezi]] denir.',['iç teğet merkezi','çevrel merkez','diklik merkezi'],['G noktası']],
['g5','Ağırlık merkezi her kenarortayı köşeden itibaren [[2 : 1]] oranında böler.',['1 : 1','1 : 2','3 : 1'],['iki bire bir']],
['g5','G ağırlık merkezi ve AD kenarortay ise AG = [[2·GD]]dir.',['GD','3·GD','GD/2'],['iki katı']],
['g5','Kenarortaylar üçgeni alanları [[eşit]] altı üçgene ayırır.',['farklı','iki eş, dört farklı','oranı 2:1 olan'],['eş alanlı']],
['g5','Bir kenarortay üçgeni alanları [[eşit]] iki üçgene ayırır.',['oranı 2:1 olan','oranı 1:3 olan','eşit olmayan'],['eş alanlı']],
['g5','Kenarortay uzunluğu formülü: 4·Va² = [[2b² + 2c² − a²]]dir.',['b² + c² − a²','2a² + b² − c²','a² + b² + c²'],['kenarortay bağıntısı']],
['g5','Dik üçgende hipotenüse ait kenarortay hipotenüsün [[yarısına]] eşittir.',['iki katına','dörtte birine','√2 katına'],['yarısı']],
['g5','Bir kenarın orta noktasından dik olarak çizilen doğruya [[orta dikme]] denir.',['açıortay','kenarortay','yükseklik'],['kenar orta dikmesi']],
['g5','Orta dikmelerin kesim noktası [[çevrel çemberin merkezidir]].',['iç teğet merkezidir','ağırlık merkezidir','diklik merkezidir'],['çevrel merkez']],
['g5','Orta dikme üzerindeki her nokta kenarın uç noktalarına [[eşit uzaklıktadır]].',['farklı uzaklıktadır','yakın değildir','dik değildir'],['eş uzaklıkta']],
['g5','Bir köşeden karşı kenara (veya uzantısına) inilen dikmeye [[yükseklik]] denir.',['kenarortay','açıortay','orta dikme'],['yükseklik']],
['g5','Yüksekliklerin kesim noktasına [[diklik merkezi]] denir.',['ağırlık merkezi','iç teğet merkezi','çevrel merkez'],['ortosantr']],
['g5','Geniş açılı üçgende diklik merkezi üçgenin [[dışındadır]].',['içindedir','bir köşesindedir','kenarındadır'],['dış bölgede']],
['g5','Dik üçgende diklik merkezi [[dik açılı köşedir]].',['hipotenüsün ortasıdır','ağırlık merkezidir','üçgenin dışındadır'],['A köşesi']],
['g5','Eşkenar üçgende ağırlık merkezi, iç teğet merkezi, çevrel merkez ve diklik merkezi [[çakışıktır]].',['farklıdır','doğrusal değildir','kenarda yer alır'],['aynı noktadır']],
['g5','Kenar orta noktalarını birleştiren doğru parçası (orta taban) üçüncü kenara paralel ve onun [[yarısı]] uzunluğundadır.',['iki katı','üçte biri','√2 katı'],['yarısı']],
['g5','Üçgende iki kenarın orta noktalarını birleştiren doğru parçasına [[orta taban]] denir.',['kenarortay','açıortay','yükseklik'],['orta taban']],
['g5','İç açıortay uzunluğu için nA² = b·c − [[m·n]] bağıntısı vardır (m, n açıortayın ayırdığı parçalar).',['m + n','b + c','a²'],['parçaların çarpımı']],
['g5','B ve C’nin iç açıortaylarının kesiştiği noktadan çizilen ve BC’ye paralel olan doğrunun AB ve AC’de ayırdığı parçalar için [[ikizkenar üçgen]] oluşur.',['eşkenar üçgen','dik üçgen','eş üçgen'],['ikizkenar']],
['g5','Ağırlık merkezinin bir köşeye uzaklığı, o köşeden çizilen kenarortayın [[2/3]]’üdür.',['1/3','1/2','3/4'],['üçte iki']],
['g5','Koordinat düzleminde köşeleri verilen üçgenin ağırlık merkezi, köşe koordinatlarının [[aritmetik ortalamasıdır]].',['toplamıdır','çarpımıdır','geometrik ortalamasıdır'],['ortalaması']],
['g5','Kenarortayların uzunlukları toplamı, üçgenin çevresinden [[küçüktür]].',['büyüktür','eşittir','iki katıdır'],['azdır']],
['g5','İç teğet çemberin yarıçapı r ise üçgenin alanı [[r·u]]dur (u: yarım çevre).',['r·2u','r²·u','u/r'],['r çarpı yarım çevre']],
['g5','Çevrel çemberin yarıçapı R ise alan [[abc/(4R)]]dir.',['abc/R','4R/abc','abc/(2R)'],['abc bölü 4R']]
);
TSORU.push(
['g5',5,'ABC üçgeninde AD iç açıortaydır. AB = 6, AC = 9 ve BC = 10 olduğuna göre BD kaçtır?'+aciortay(10,9,6),['3','4','5','6','7'],1,'BD/DC = 6/9 = 2/3 ⇒ BD = 10·2/5 = 4.',4],
['g5',5,'ABC üçgeninde G ağırlık merkezi, AD kenarortaydır. AD = 12 cm olduğuna göre AG kaç cm’dir?',['4','6','8','9','10'],2,'AG = (2/3)·12 = 8.',8],
['g5',5,'Dik kenarları 6 ve 8 olan dik üçgende hipotenüse ait kenarortay kaçtır?',['4','5','6','7','10'],1,'Hipotenüs 10 ⇒ kenarortay 5.',5],
['g5',6,'Bir ABC üçgeninde AB ve AC kenarlarının orta noktaları sırasıyla D ve E’dir. BC = 18 cm olduğuna göre DE kaç cm’dir?',['6','8','9','12','36'],2,'Orta taban: 18/2 = 9.',9],
['g5',6,'Alanı 48 cm² olan ABC üçgeninde G ağırlık merkezidir. GBC üçgeninin alanı kaç cm²’dir?',['8','12','16','24','32'],2,'G ile oluşan üç üçgenin alanları eşit: 48/3 = 16.',16],
['g5',6,'Köşeleri A(1, 2), B(5, −1) ve C(3, 8) olan üçgenin ağırlık merkezinin koordinatları toplamı kaçtır?',['3','4','5','6','7'],3,'G = ((1 + 5 + 3)/3, (2 − 1 + 8)/3) = (3, 3) ⇒ 3 + 3 = 6.',6],
['g5',7,'ABC üçgeninde AD açıortay, BD = 4, DC = 6 ve AB = 8’dir. AC kaçtır?',['9','10','12','14','16'],2,'AB/AC = BD/DC ⇒ 8/AC = 4/6 ⇒ AC = 12.',12],
['g5',7,'Kenarları a = 8, b = 6, c = 4 olan ABC üçgeninde A köşesinden çizilen kenarortayın uzunluğu kaçtır?',['√10','2√5','√30','4','5'],0,'4V² = 2·36 + 2·16 − 64 = 40 ⇒ V² = 10 ⇒ √10.'],
['g5',8,'ABC üçgeninde AD açıortay olup D, BC üzerindedir. AB = 12, AC = 9 ve BC = 14 olduğuna göre AD kaçtır?',['6','2√15','8','√78','9'],1,'BD = 14·12/21 = 8, DC = 6. AD² = AB·AC − BD·DC = 108 − 48 = 60 ⇒ AD = 2√15.'],
['g5',8,'Bir üçgenin kenarortaylarından biri 15 cm’dir. Ağırlık merkezinin bu kenarortay üzerinde, ait olduğu kenara uzaklığı kaç cm’dir?',['3','5','7,5','10','12'],1,'GD = 15/3 = 5.',5],
['g5',8,'ABC dik üçgeninde A dik, G ağırlık merkezidir. BC = 18 cm olduğuna göre AG kaç cm’dir?',['3','6','9','12','18'],1,'Hipotenüse ait kenarortay 9 ⇒ AG = (2/3)·9 = 6.',6],
['g5',8,'ABC üçgeninde AE dış açıortay olup E, BC’nin uzantısı üzerindedir. AB = 10, AC = 6 ve BC = 8 olduğuna göre CE kaçtır?',['8','10','12','14','16'],2,'EB/EC = 10/6 ⇒ (8 + CE)/CE = 5/3 ⇒ 24 + 3CE = 5CE ⇒ CE = 12.',12],
['g5',9,'ABC üçgeninde B ve C açılarının iç açıortayları I noktasında kesişiyor. I’dan BC’ye paralel çizilen doğru AB’yi D’de, AC’yi E’de kesiyor. BD = 5, CE = 7 olduğuna göre DE kaçtır?',['10','11','12','13','14'],2,'DB = DI ve EC = EI (ikizkenarlar) ⇒ DE = 5 + 7 = 12.',12],
['g5',9,'Alanı 60 cm² olan ABC üçgeninde D, E, F kenarların orta noktalarıdır. DEF üçgeninin alanı kaç cm²’dir?',['10','12','15','20','30'],2,'Orta tabanlar üçgeni dört eş üçgene böler ⇒ 60/4 = 15.',15],
['g5',9,'Kenarları 13, 14, 15 olan üçgenin alanı 84 birimkaredir. Bu üçgenin iç teğet çemberinin yarıçapı kaçtır?',['3','4','5','6','7'],1,'u = 21 ⇒ r = 84/21 = 4.',4],
['g5',9,'Kenarları 6, 8 ve 10 olan üçgenin çevrel çemberinin yarıçapı kaçtır?',['4','5','6','7','8'],1,'Dik üçgen ⇒ R = hipotenüs/2 = 5.',5],
['g5',10,'ABC üçgeninde kenarortaylar AD = 9 ve BE = 12 olup birbirine diktir. AB kaçtır?',['8','10','12','14','15'],1,'AG = 6, BG = 8 ve AG ⊥ BG ⇒ AB = √(36 + 64) = 10.',10],
['g5',10,'ABC üçgeninde AD açıortaydır (D, BC üzerinde). AB = 15, AC = 10 ve ABC üçgeninin alanı 75 cm² olduğuna göre ADC üçgeninin alanı kaç cm²’dir?',['25','30','35','40','45'],1,'BD/DC = 3/2 ⇒ ADC alanı 75·2/5 = 30.',30],
['g5',10,'ABC üçgeninde G ağırlık merkezi olup GA = GB = GC = 6 cm’dir. Bu üçgenin bir kenarı kaç cm’dir?',['6','6√2','6√3','9','12'],2,'Ağırlık merkezi köşelere eşit uzaklıkta ise üçgen eşkenardır; GA = (2/3)·h ⇒ h = 9 ⇒ a = 18/√3 = 6√3.']
);
OZET.push(['g5','Üçgende Yardımcı Elemanlar',[
 'İç açıortay teoremi: BD/DC = AB/AC. Dış açıortay: EB/EC = AB/AC. Açıortay uzunluğu: nA² = bc − mn.',
 'İç açıortaylar iç teğet çemberin merkezinde kesişir; alan = r·u (u yarım çevre).',
 'Kenarortaylar ağırlık merkezinde kesişir; G köşeden 2 : 1 oranında böler. Kenarortay alanı ikiye, üç kenarortay altı eş parçaya böler.',
 'Kenarortay uzunluğu: 4Va² = 2b² + 2c² − a². Dik üçgende hipotenüs kenarortayı hipotenüsün yarısı.',
 'Orta dikmeler çevrel çember merkezinde kesişir; alan = abc/(4R). Yükseklikler diklik merkezinde kesişir.',
 'Orta taban: üçüncü kenara paralel ve yarısı; orta tabanlar üçgeni dört eş üçgene ayırır.',
 'Koordinatlarda G = köşelerin ortalaması.'],
 'Ağırlık merkezi sorularında kenarortayı 3 eş parça gibi düşün: köşe tarafında 2, kenar tarafında 1 parça.',
 [[kenarortay(9,7,6),'Kenarortaylar G’de kesişir: AG = 2·GD']]]);
GEN.ekle({
 g5a:()=>{const t=P([[1,2],[2,3],[1,3],[3,4]]);const c=t[1]*R(2,7),b=t[1]*R(2,7);if(b===c)return null;const bd=c*t[0]/t[1],dc=b*t[0]/t[1],a=bd+dc;if(a<=Math.abs(b-c))return null;return SN(bd,[dc,a/2,bd+1,c].filter((x,i,ar)=>x!==bd&&ar.indexOf(x)===i),'g5',1,`ABC üçgeninde AD iç açıortaydır. AB = ${c}, AC = ${b} ve BC = ${a} olduğuna göre BD kaçtır?${aciortay(a,b,c)}`,`BD/DC = AB/AC = ${c}/${b} ⇒ BD = ${a}·${c}/${b+c} = <b>${bd}</b>.`)},
 g5b:()=>{const m=3*R(2,10);const ask=P(['AG','GD']);const v=ask==='AG'?2*m/3:m/3;return SN(v,[ask==='AG'?m/3:2*m/3,m/2,m,v+1].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g5',1,`ABC üçgeninde G ağırlık merkezi, AD kenarortaydır. AD = ${m} cm olduğuna göre ${ask} kaç cm’dir?`,`${ask==='AG'?'AG = (2/3)':'GD = (1/3)'}·${m} = <b>${v}</b>.`)},
 g5c:()=>{const A=6*R(2,15);const tip=P(['GBC','ABD','GDC']);const v={GBC:A/3,ABD:A/2,GDC:A/6}[tip];return SN(v,[A/3,A/2,A/6,A/4].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g5',2,`Alanı ${A} cm² olan ABC üçgeninde G ağırlık merkezi, D ise BC’nin orta noktasıdır. ${tip} üçgeninin alanı kaç cm²’dir?`,`${tip==='GBC'?'G ile oluşan üç üçgen eş alanlı: alan/3':tip==='ABD'?'Kenarortay alanı ikiye böler: alan/2':'Kenarortaylar altı eş alanlı üçgen oluşturur: alan/6'} = <b>${v}</b>.`)},
 g5d:()=>{const gx=R(-4,5),gy=R(-4,5);const ax=R(-6,6),ay=R(-6,6),bx=R(-6,6),by=R(-6,6);const cx=3*gx-ax-bx,cy=3*gy-ay-by;const v=gx+gy;return SN(v,[ax+bx+cx+ay+by+cy,gx-gy,v+1,v*3].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g5',1,`Köşeleri A(${ax}, ${ay}), B(${bx}, ${by}) ve C(${cx}, ${cy}) olan üçgenin ağırlık merkezinin koordinatları toplamı kaçtır?`,`G = (${3*gx}/3, ${3*gy}/3) = (${gx}, ${gy}) ⇒ <b>${v}</b>.`)},
 g5e:()=>{const p=R(2,8),q=R(2,8),k=R(1,3);if(p===q)return null;const ab=p*k*R(1,2);const ac=ab*q/p;if(!Number.isInteger(ac))return null;return SN(ac,[ab*p/q,ab+q-p,ac+1,p+q].filter((x,i,a)=>x!==ac&&Number.isInteger(x)&&a.indexOf(x)===i),'g5',2,`ABC üçgeninde AD açıortay, BD = ${p}, DC = ${q} ve AB = ${ab}’dir. AC kaçtır?`.replace(/(\d+)’dir/,'$1 birimdir'),`AB/AC = BD/DC ⇒ ${ab}/AC = ${p}/${q} ⇒ <b>AC = ${ac}</b>.`)},
 g5f:()=>{const L=[[8,6,4,'√10'],[10,8,6,'5'],[6,5,5,'4'],[14,10,8,'√57'],[12,10,8,'√46'],[8,7,5,'√21'],[10,6,8,'√73'],[6,8,10,'√73']];const [a,b,c,d]=P(L);const v2=(2*b*b+2*c*c-a*a)/4;const dd=Number.isInteger(Math.sqrt(v2))?String(Math.sqrt(v2)):`√${v2}`;return Object.assign(S(dd,[`√${v2+2}`,`√${Math.round(v2/2)}`,String(Math.round(Math.sqrt(v2))+1),`2√${v2}`].filter(x=>x!==dd),'g5',3,`Kenarları a = ${a}, b = ${b}, c = ${c} olan ABC üçgeninde A köşesinden çizilen kenarortayın uzunluğu kaçtır?`,`4V² = 2·${b*b} + 2·${c*c} − ${a*a} = ${4*v2} ⇒ V² = ${v2} ⇒ <b>${dd}</b>.`),{kontrol:Math.sqrt(v2)})},
 g5g:()=>{const h=2*R(3,15);const v=h/2*2/3;if(!Number.isInteger(v))return null;return SN(v,[h/2,h/3,h*2/3,v+1].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g5',2,`ABC dik üçgeninde A dik açı, G ağırlık merkezidir. BC = ${h} cm olduğuna göre AG kaç cm’dir?`,`Hipotenüse ait kenarortay ${h/2} ⇒ AG = (2/3)·${h/2} = <b>${v}</b>.`)},
 g5h:()=>{const b=R(3,10),c=R(b+1,15),a=R(c-b+1,b+c-1);// dış açıortay A: EB/EC = c/b, E beyond C: (a+x)/x = c/b -> x = a b/(c-b)
  const x=a*b/(c-b);if(!Number.isInteger(x))return null;return SN(x,[a*c/(c-b),a,x+a,b*c/a|0||x+1].filter((y,i,ar)=>y!==x&&ar.indexOf(y)===i),'g5',3,`ABC üçgeninde AE dış açıortay olup E, BC’nin C tarafındaki uzantısı üzerindedir. AB = ${c}, AC = ${b} ve BC = ${a} olduğuna göre CE kaçtır?`,`EB/EC = ${c}/${b} ⇒ (${a} + CE)/CE = ${c}/${b} ⇒ <b>CE = ${x}</b>.`)},
 g5i:()=>{const x=R(2,12),y=R(2,12);return SN(x+y,[Math.abs(x-y)||x+y+1,x*y,x+y+2,2*Math.max(x,y)].filter((z,i,a)=>z!==x+y&&a.indexOf(z)===i),'g5',3,`ABC üçgeninde B ve C açılarının iç açıortayları I noktasında kesişiyor. I’dan BC’ye paralel çizilen doğru AB’yi D’de, AC’yi E’de kesiyor. BD = ${x}, CE = ${y} olduğuna göre DE kaçtır?`,`DBI ve ECI ikizkenar ⇒ DI = ${x}, IE = ${y} ⇒ <b>DE = ${x+y}</b>.`)},
 g5j:()=>{const L=[[13,14,15,84],[5,12,13,30],[6,8,10,24],[9,10,17,36],[10,13,13,60],[7,15,20,42],[8,15,17,60],[13,13,24,60],[10,10,12,48]];const [a,b,c,A]=P(L);const u=(a+b+c)/2;const r=A/u;const ask=P(['r','R']);const Rr=a*b*c/(4*A);const v=ask==='r'?r:Rr;if(!Number.isInteger(v*4))return null;return SN(v,[ask==='r'?Rr:r,A/(a+b+c),v+1,u/A*10|0||v+2].map(x=>+x.toFixed(3)).filter((x,i,ar)=>x!==+v.toFixed(3)&&ar.indexOf(x)===i),'g5',3,`Kenarları ${a}, ${b}, ${c} olan üçgenin alanı ${A} birimkaredir. Bu üçgenin ${ask==='r'?'iç teğet':'çevrel'} çemberinin yarıçapı kaçtır?`,ask==='r'?`u = ${u} ⇒ r = ${A}/${u} = <b>${fmt(r)}</b>.`:`R = abc/(4·Alan) = ${a*b*c}/${4*A} = <b>${fmt(Rr)}</b>.`)},
 g5k:()=>{const k=P([3,6,9,12]),m=P([3,6,9,12]);// medians AD=3p, BE=3q perpendicular -> AG=2p, BG=2q
  const [p,q,h]=P([[3,4,5],[6,8,10],[5,12,13],[4,3,5]]);const AD=3*p/1,BE=3*q/1;const AB=2*h;return SN(AB,[h,AB+2,Math.round((AD+BE)/2),3*h].filter((x,i,a)=>x!==AB&&a.indexOf(x)===i),'g5',3,`ABC üçgeninde kenarortaylar AD = ${AD} ve BE = ${BE} olup birbirine diktir. AB kaçtır?`,`AG = ${2*p}, BG = ${2*q}, AG ⊥ BG ⇒ AB = √(${4*p*p} + ${4*q*q}) = <b>${AB}</b>.`)},
 g5l:()=>{const c=R(4,15),b=R(4,15);if(b===c)return null;const A=(b+c)*R(2,6);const v=A*b/(b+c);return SN(v,[A*c/(b+c),A/2,v+b,A/(b+c)].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g5',3,`ABC üçgeninde AD açıortaydır (D, BC üzerinde). AB = ${c}, AC = ${b} ve ABC üçgeninin alanı ${A} cm² olduğuna göre ADC üçgeninin alanı kaç cm²’dir?`,`BD/DC = ${c}/${b}; yükseklikler ortak ⇒ ADC alanı ${A}·${b}/${b+c} = <b>${v}</b>.`)}
});
})();
