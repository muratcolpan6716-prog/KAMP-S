// Geometri g6 — Üçgenlerde Eşlik ve Benzerlik. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;
// ABC üçgeni ve BC'ye paralel DE (D AB'de, E AC'de), oran t = AD/AB
const paralelUcgen=(t,o)=>{const [A,B,C]=SK.ucgenNokta(10,8,7,300,210);const D=[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t],E=[A[0]+(C[0]-A[0])*t,A[1]+(C[1]-A[1])*t];let ek=SK.cizgi(D,E,{k:1.6})+SK.nokta(D)+SK.nokta(E)+SK.etiket(D,E,'D')+SK.etiket(E,D,'E');(o&&o.yz||[]).forEach(([p,q,tx])=>{const P1={A,B,C,D,E}[p],P2={A,B,C,D,E}[q];ek+=SK.kenarYazi(P1,P2,[(A[0]+B[0]+C[0])/3,(A[1]+B[1]+C[1])/3],tx)});return SK.cokgen([A,B,C],{ad:['A','B','C'],ek:ek})};
TBILGI.push(
['g6','Karşılıklı kenarları ve açıları eş olan üçgenlere [[eş üçgenler]] denir.',['benzer üçgenler','ikizkenar üçgenler','dik üçgenler'],['eş']],
['g6','Üç kenarı karşılıklı eş olan üçgenler eştir; buna [[K.K.K.]] eşlik kuralı denir.',['A.A.A.','K.A.K. değil','A.K.A.'],['kenar-kenar-kenar']],
['g6','İki kenarı ve bunların arasındaki açısı eş olan üçgenler eştir; buna [[K.A.K.]] kuralı denir.',['A.A.A.','K.K.K.','A.A.K.'],['kenar-açı-kenar']],
['g6','İki açısı ve bunların arasındaki kenarı eş olan üçgenler eştir; buna [[A.K.A.]] kuralı denir.',['K.A.K.','K.K.K.','A.A.A.'],['açı-kenar-açı']],
['g6','Açıları eş olan üçgenler eş olmak zorunda değildir; bu durumda üçgenler [[benzerdir]].',['eştir','diktir','eşkenardır'],['benzer']],
['g6','Karşılıklı açıları eş ve karşılıklı kenarları orantılı üçgenlere [[benzer üçgenler]] denir.',['eş üçgenler','ikizkenar üçgenler','çeşitkenar üçgenler'],['benzer']],
['g6','İki açısı eş olan üçgenler [[benzerdir]] (A.A. benzerliği).',['eştir','farklıdır','diktir'],['benzer']],
['g6','Benzer üçgenlerde karşılıklı kenarların oranına [[benzerlik oranı]] denir.',['eşlik oranı','alan oranı','çevre farkı'],['k']],
['g6','Benzer üçgenlerin çevreleri oranı [[benzerlik oranına]] eşittir.',['benzerlik oranının karesine','benzerlik oranının küpüne','1’e'],['k’ya']],
['g6','Benzer üçgenlerin alanları oranı benzerlik oranının [[karesine]] eşittir.',['kendisine','küpüne','kareköküne'],['k²’ye']],
['g6','Benzer üçgenlerde karşılıklı yükseklik, kenarortay ve açıortayların oranı [[benzerlik oranına]] eşittir.',['benzerlik oranının karesine','1’e','benzerlik oranının tersine'],['k’ya']],
['g6','Temel orantı teoremi: DE ∥ BC ise AD/AB = AE/AC = [[DE/BC]]dir.',['BC/DE','DB/AD','AB/AE'],['DE bölü BC']],
['g6','DE ∥ BC ise AD/DB = [[AE/EC]]dir.',['EC/AE','DE/BC','AB/AC'],['AE bölü EC']],
['g6','Paralel doğruların kesenler üzerinde ayırdığı parçalar [[orantılıdır]] (Thales).',['eşittir','diktir','toplamı sabittir'],['orantılı']],
['g6','Bir üçgende bir kenara paralel çizilen doğru, diğer iki kenarı [[aynı oranda]] böler.',['farklı oranlarda','eşit olmayan oranda','yarı yarıya'],['orantılı']],
['g6','Kelebek benzerliğinde AB ∥ CD ise kesişen köşegenlerin oluşturduğu üçgenler [[benzerdir]].',['eştir','diktir','ikizkenardır'],['benzer']],
['g6','Dik üçgende hipotenüse çizilen yükseklik [[benzer]] üç üçgen oluşturur.',['eş','eşkenar','ikizkenar'],['benzer']],
['g6','Benzerlik oranı 2/3 olan iki üçgenin alanları oranı [[4/9]]dur.',['2/3','8/27','√2/√3'],['dört dokuzda']],
['g6','Alanları oranı 16/25 olan benzer üçgenlerin çevreleri oranı [[4/5]]tir.',['16/25','64/125','2/5'],['dört beşte']],
['g6','Gölge problemlerinde güneş ışınları paralel kabul edildiğinden oluşan üçgenler [[benzerdir]].',['eştir','diktir değil','ikizkenardır'],['benzer']],
['g6','Ölçekli çizimlerde gerçek uzunluk, çizimdeki uzunluğun [[ölçek paydasıyla]] çarpımıdır.',['ölçek payıyla','ölçeğin karesiyle','sabit 100 ile'],['ölçek oranıyla']],
['g6','İki kenarı orantılı ve bu kenarlar arasındaki açıları eş olan üçgenler [[benzerdir]] (K.A.K. benzerliği).',['eştir','ikizkenardır','diktir'],['benzer']],
['g6','Üç kenarı orantılı olan üçgenler [[benzerdir]] (K.K.K. benzerliği).',['eştir','farklıdır','diktir'],['benzer']],
['g6','Eş üçgenlerde benzerlik oranı [[1]]dir.',['0','2','√2'],['bir']],
['g6','Dik üçgenlerde hipotenüs ve bir dik kenarı eş olan üçgenler [[eştir]].',['benzer değildir','farklıdır','yalnız benzerdir'],['eş']],
['g6','Yamukta köşegenlerin kesim noktasından tabanlara paralel çizilen doğru parçasının uzunluğu [[2ab/(a + b)]]dir.',['(a + b)/2','√(ab)','ab/(a + b)'],['harmonik ortalama']],
['g6','Bir üçgende orta taban, üçgeni benzerlik oranı [[1/2]] olan küçük bir üçgen ve bir yamuğa ayırır.',['1/3','2/3','1/4'],['yarım']],
['g6','Benzer iki cismin hacimleri oranı benzerlik oranının [[küpüdür]].',['karesidir','kendisidir','kareköküdür'],['k³']],
['g6','Ayna problemlerinde gelme açısı yansıma açısına eşit olduğundan oluşan üçgenler [[benzerdir]].',['eştir','diktir değildir','ikizkenardır'],['benzer']],
['g6','DE ∥ BC ve AD/AB = 1/3 ise ADE üçgeninin alanı ABC’ninkinin [[1/9]]udur.',['1/3','2/9','1/6'],['dokuzda biri']]
);
TSORU.push(
['g6',5,'ABC üçgeninde DE ∥ BC, AD = 4, DB = 6 ve DE = 6 cm’dir. BC kaç cm’dir?'+paralelUcgen(0.4,{yz:[['A','D','4'],['D','B','6']]}),['9','10','12','15','18'],3,'AD/AB = DE/BC ⇒ 4/10 = 6/BC ⇒ BC = 15.',15],
['g6',5,'Benzerlik oranı 3/5 olan iki üçgenden küçüğünün çevresi 24 cm’dir. Büyüğünün çevresi kaç cm’dir?',['30','36','40','48','66'],2,'24·5/3 = 40.',40],
['g6',5,'Boyu 1,8 m olan bir kişinin gölgesi 1,2 m iken aynı anda bir ağacın gölgesi 8 m’dir. Ağacın boyu kaç m’dir?',['10','12','14','16','18'],1,'1,8/1,2 = h/8 ⇒ h = 12.',12],
['g6',6,'Benzer iki üçgenin alanları 18 cm² ve 50 cm²’dir. Küçük üçgenin bir kenarı 9 cm ise büyük üçgende buna karşılık gelen kenar kaç cm’dir?',['12','15','18','25','45'],1,'Alan oranı 9/25 ⇒ benzerlik 3/5 ⇒ 9·5/3 = 15.',15],
['g6',6,'ABC üçgeninde DE ∥ BC, AD = 3, DB = 5 ve AE = 6’dır. EC kaçtır?',['8','9','10','11','12'],2,'AD/DB = AE/EC ⇒ 3/5 = 6/EC ⇒ EC = 10.',10],
['g6',6,'1 : 50 000 ölçekli bir haritada 6 cm olarak gösterilen yolun gerçek uzunluğu kaç km’dir?',['0,3','3','30','300','3000'],1,'6·50 000 = 300 000 cm = 3 km.',3],
['g6',7,'ABC üçgeninde DE ∥ BC olup ADE üçgeninin alanı 8 cm², DBCE yamuğunun alanı 10 cm²’dir. AD/AB oranı kaçtır?',['1/3','4/9','2/3','4/5','8/9'],2,'Alan oranı 8/18 = 4/9 ⇒ benzerlik 2/3.',2/3],
['g6',7,'ABCD yamuğunda AB ∥ CD, AB = 12, CD = 4 ve köşegenler E’de kesişiyor. AE = 9 ise EC kaçtır?',['2','3','4','6','12'],1,'Kelebek: AE/EC = AB/CD = 3 ⇒ EC = 3.',3],
['g6',8,'Bir dik üçgende hipotenüse ait yükseklik, üçgeni iki üçgene ayırıyor. Bu iki üçgenin alanları 9 ve 16 cm² olduğuna göre büyük üçgenin hipotenüsü olan dik kenar ile küçük üçgenin hipotenüsü olan dik kenarın oranı kaçtır?',['3/4','9/16','4/3','16/9','5/3'],2,'Üçgenler benzer; alan oranı 16/9 ⇒ kenar oranı 4/3.',4/3],
['g6',8,'Bir ABC üçgeninde D, AB üzerinde ve E, AC üzerindedir. ADE ve ACB üçgenleri benzer olup ADE açısı ACB açısına eşittir. AD = 4, AE = 6 ve AC = 8 olduğuna göre AB kaçtır?',['8','10','12','14','16'],2,'Ters benzerlik: AD/AC = AE/AB ⇒ 4/8 = 6/AB ⇒ AB = 12.',12],
['g6',8,'Yüksekliği 6 m olan bir direk ile yüksekliği 3 m olan bir direk aralarında 12 m mesafe olacak şekilde dikilmiştir. Her direğin tepesinden diğerinin dibine gerilen iplerin kesim noktasının yerden yüksekliği kaç m’dir?',['1,5','2','2,25','2,5','3'],1,'h = (6·3)/(6 + 3) = 2 (mesafeden bağımsız).',2],
['g6',8,'Benzer iki küpten küçüğünün hacmi 27 cm³, büyüğünün hacmi 125 cm³’tür. Yüzey alanları oranı (küçük/büyük) kaçtır?',['3/5','9/25','27/125','5/3','25/9'],1,'Kenar oranı 3/5 ⇒ alan oranı 9/25.',9/25],
['g6',9,'ABC üçgeninde DE ∥ BC ve FE ∥ AB olacak şekilde D ∈ AB, E ∈ AC, F ∈ BC alınıyor. AD = 2, DB = 3 ve BC = 10 ise FC kaçtır?',['4','5','6','7','8'],2,'AE/AC = 2/5 ⇒ EC/AC = 3/5. FE ∥ AB ⇒ FC/BC = EC/AC = 3/5 ⇒ FC = 6.',6],
['g6',9,'ABCD yamuğunda AB ∥ CD, AB = 15, CD = 10’dur. Köşegenlerin kesim noktasından tabanlara paralel çizilen doğru parçasının uzunluğu kaçtır?',['10','12','12,5','13','14'],1,'2·15·10/25 = 12.',12],
['g6',9,'Işık kaynağından 2 m uzaktaki 30 cm boyundaki bir cismin, kaynaktan 6 m uzaktaki perdeye düşen gölgesinin boyu kaç cm’dir?',['60','75','90','120','180'],2,'Benzerlik 6/2 = 3 ⇒ 90 cm.',90],
['g6',9,'ABC üçgeninde D noktası BC kenarı üzerindedir ve BAD açısı BCA açısına eşittir. AB = 6 ve BC = 9 ise BD kaçtır?',['2','3','4','5','6'],2,'ABD ∼ CBA (B ortak, BAD = BCA) ⇒ AB/CB = BD/BA ⇒ 6/9 = BD/6 ⇒ BD = 4.',4],
['g6',10,'ABC üçgeninde DE ∥ BC olup ADE üçgeninin alanı ile DBCE yamuğunun alanı eşittir. BC = 10√2 ise DE kaçtır?',['5','5√2','10','10√2','20'],2,'Alan oranı 1/2 ⇒ benzerlik 1/√2 ⇒ DE = 10√2/√2 = 10.',10],
['g6',10,'Bir lambanın direği 4,8 m’dir. Boyu 1,6 m olan bir kişi direğin dibinden 6 m uzakta durduğunda gölgesinin boyu kaç m olur?',['1,5','2','2,4','3','3,6'],3,'1,6/x = 4,8/(6 + x) ⇒ 4,8x = 9,6 + 1,6x ⇒ x = 3.',3],
['g6',10,'ABC üçgeninde AD/DB = 1/2 olacak şekilde D ∈ AB ve AE/EC = 2/1 olacak şekilde E ∈ AC alınıyor. ADE üçgeninin alanı ABC üçgeninin alanının kaçta kaçıdır?',['1/9','2/9','1/3','4/9','2/3'],1,'A(ADE)/A(ABC) = (AD/AB)(AE/AC) = (1/3)(2/3) = 2/9.',2/9]
);
OZET.push(['g6','Eşlik ve Benzerlik',[
 'Eşlik kuralları: K.K.K., K.A.K., A.K.A. (ve A.A.K.). Açıların eş olması tek başına eşlik sağlamaz.',
 'Benzerlik: A.A., K.A.K. (iki kenar orantılı, arada açı eş), K.K.K. (üç kenar orantılı).',
 'Benzerlik oranı k: kenar, çevre, yükseklik, kenarortay oranı k; alan oranı k²; hacim oranı k³.',
 'Temel orantı: DE ∥ BC ⇒ AD/AB = AE/AC = DE/BC ve AD/DB = AE/EC.',
 'Kelebek: AB ∥ CD ise köşegen parçaları tabanlar oranında. Yamukta köşegen kesişiminden paralel parça 2ab/(a + b).',
 'Gölge, ayna, ölçek problemleri benzerlik ile çözülür. Ortak açılı üçgenlerde alan oranı kenar çarpımları oranıdır.'],
 'Benzer üçgenlerde karşılıklı köşeleri doğru eşleştir; ters benzerlikte kenarlar çapraz eşleşir.',
 [[paralelUcgen(0.45,{yz:[['A','D','m'],['D','B','n']]}),'DE ∥ BC ⇒ AD/AB = AE/AC = DE/BC']]]);
GEN.ekle({
 g6a:()=>{const ad=R(2,8),db=R(2,10),k=R(1,4);const de=ad*k;const bc=(ad+db)*k;return SN(bc,[db*k,(ad+db)*k/2|0||bc+1,de+db,bc+k].filter((x,i,a)=>x!==bc&&a.indexOf(x)===i),'g6',1,`ABC üçgeninde DE ∥ BC, AD = ${ad}, DB = ${db} ve DE = ${de} cm’dir. BC kaç cm’dir?${paralelUcgen(ad/(ad+db),{yz:[['A','D',String(ad)],['D','B',String(db)]]})}`,`AD/AB = DE/BC ⇒ ${ad}/${ad+db} = ${de}/BC ⇒ <b>BC = ${bc}</b>.`)},
 g6b:()=>{const p=R(1,5),q=R(p+1,8);const c1=p*R(2,8);const v=c1*q/p;return SN(v,[c1*p/q|0||v+1,c1+q-p,v*q/p|0||v+2,c1*2].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g6',1,`Benzerlik oranı ${p}/${q} olan iki üçgenden küçüğünün çevresi ${c1} cm’dir. Büyüğünün çevresi kaç cm’dir?`,`Çevreler oranı benzerlik oranına eşit ⇒ ${c1}·${q}/${p} = <b>${v}</b>.`)},
 g6c:()=>{const k=P([1.5,2,2.5,3,4]),g=P([0.6,0.8,1,1.2,1.5]),G=P([4,5,6,8,10,12]);const boy=+(g*k).toFixed(2);const v=+(G*k).toFixed(2);const f=x=>String(x).replace('.',',');return Object.assign(S(f(v),[f(G/k),f(+(v+1).toFixed(2)),f(G+boy),f(+(G*boy).toFixed(2))].filter((x,i,a)=>x!==f(v)&&a.indexOf(x)===i),'g6',1,`Boyu ${f(boy)} m olan bir kişinin gölgesi ${f(g)} m iken aynı anda bir ağacın gölgesi ${G} m’dir. Ağacın boyu kaç m’dir?`,`${f(boy)}/${f(g)} = h/${G} ⇒ h = <b>${f(v)}</b>.`),{kontrol:v})},
 g6d:()=>{const p=R(1,4),q=R(p+1,7),m=R(1,4);const A1=p*p*m*2,A2=q*q*m*2;const s1=p*R(2,5);const v=s1*q/p;return SN(v,[s1*q*q/(p*p),s1+q-p,s1*A2/A1,v+p].filter((x,i,a)=>x!==v&&Number.isInteger(x)&&a.indexOf(x)===i),'g6',2,`Benzer iki üçgenin alanları ${A1} cm² ve ${A2} cm²’dir. Küçük üçgenin bir kenarı ${s1} cm ise büyük üçgende buna karşılık gelen kenar kaç cm’dir?`,`Alan oranı ${p*p}/${q*q} ⇒ benzerlik ${p}/${q} ⇒ ${s1}·${q}/${p} = <b>${v}</b>.`)},
 g6e:()=>{const ad=R(2,6),db=R(2,8),k=R(1,3);const ae=ad*k,ec=db*k;return SN(ec,[ad*db/ae||ec+1,ae+db-ad,ec+1,db].filter((x,i,a)=>x!==ec&&a.indexOf(x)===i),'g6',1,`ABC üçgeninde DE ∥ BC, AD = ${ad}, DB = ${db} ve AE = ${ae}’dır. EC kaçtır?`.replace(/(\d+)’dır/,'$1 birimdir'),`AD/DB = AE/EC ⇒ ${ad}/${db} = ${ae}/EC ⇒ <b>EC = ${ec}</b>.`)},
 g6f:()=>{const ol=P([10000,20000,25000,50000,100000,200000,500000]),cm=R(2,12);const km=cm*ol/100000;const f=x=>String(+x.toFixed(3)).replace('.',',');return Object.assign(S(f(km),[f(km*10),f(km/10),f(km*100),f(km/100)],'g6',1,`1 : ${ol.toLocaleString('tr-TR')} ölçekli bir haritada ${cm} cm olarak gösterilen yolun gerçek uzunluğu kaç km’dir?`,`${cm}·${ol} = ${cm*ol} cm = <b>${f(km)} km</b>.`),{kontrol:km})},
 g6g:()=>{const p=R(1,4),q=R(p+1,6);const a1=p*p*R(1,3);const k=a1/(p*p);const at=q*q*k,yam=at-a1;const d=fr(p,q);return Object.assign(S(d,[fr(p*p,q*q),fr(a1,yam),fr(q-p,q),fr(p,q-p)].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i),'g6',2,`ABC üçgeninde DE ∥ BC olup ADE üçgeninin alanı ${a1} cm², DBCE yamuğunun alanı ${yam} cm²’dir. AD/AB oranı kaçtır?`,`Alan oranı ${a1}/${at} = ${fr(p*p,q*q)} ⇒ benzerlik <b>${d}</b>.`),{kontrol:p/q})},
 g6h:()=>{const r=R(2,5),cd=R(2,8);const ab=cd*r,ec=R(1,6);const ae=ec*r;return SN(ec,[ae/r+1,ae*r,ae-ec,cd].filter((x,i,a)=>x!==ec&&a.indexOf(x)===i),'g6',2,`ABCD yamuğunda AB ∥ CD, AB = ${ab}, CD = ${cd} ve köşegenler E’de kesişiyor. AE = ${ae} ise EC kaçtır?`,`AE/EC = AB/CD = ${r} ⇒ <b>EC = ${ec}</b>.`)},
 g6i:()=>{const L=[[6,3,2],[4,4,2],[12,6,4],[6,12,4],[10,15,6],[3,6,2],[12,4,3],[20,5,4],[15,10,6],[8,8,4]];const [a,b,h]=P(L);const d0=R(5,20);return SN(h,[(a+b)/2,a*b/(a+b)*2,Math.abs(a-b)||h+1,h+1].filter((x,i,ar)=>x!==h&&ar.indexOf(x)===i),'g6',3,`Yükseklikleri ${a} m ve ${b} m olan iki direk aralarında ${d0} m mesafe olacak şekilde dikilmiştir. Her direğin tepesinden diğerinin dibine gerilen iplerin kesim noktasının yerden yüksekliği kaç m’dir?`,`h = ab/(a + b) = ${a*b}/${a+b} = <b>${h}</b> (mesafeden bağımsızdır).`)},
 g6j:()=>{const L=[[15,10,12],[12,6,8],[6,3,4],[20,5,8],[30,20,24],[12,4,6],[18,9,12],[10,10,10]];const [a,b,v]=P(L);return SN(v,[(a+b)/2,Math.round(Math.sqrt(a*b)),v+1,v-1].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g6',3,`ABCD yamuğunda AB ∥ CD, AB = ${a}, CD = ${b}’dir. Köşegenlerin kesim noktasından tabanlara paralel çizilen doğru parçasının uzunluğu kaçtır?`.replace(/(\d+)’dir/,'$1 birimdir'),`2ab/(a + b) = ${2*a*b}/${a+b} = <b>${v}</b>.`)},
 g6k:()=>{const p=R(1,3),q=R(1,3),m=R(p+1,p+3),n=R(q+1,q+3);// AD/AB = p/m , AE/AC = q/n
  const num=p*q,den=m*n;const d=fr(num,den);return Object.assign(S(d,[fr(p,m),fr(q,n),fr(p+q,m+n),fr(num*num,den*den)].filter((x,i,a)=>x!==d&&a.indexOf(x)===i),'g6',3,`ABC üçgeninde AD/AB = ${p}/${m} olacak şekilde D ∈ AB ve AE/AC = ${q}/${n} olacak şekilde E ∈ AC alınıyor. ADE üçgeninin alanı ABC üçgeninin alanının kaçta kaçıdır?`,`A ortak açı ⇒ alan oranı (AD/AB)(AE/AC) = <b>${d}</b>.`),{kontrol:num/den})},
 g6l:()=>{const d=P([2,3,4]),Lr=P([2,3,4,5]);const b=P([10,20,30,40,50]);const v=b*Lr/1;return SN(v,[b*Lr*Lr,b+Lr,b*(Lr-1),v/2].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g6',2,`Işık kaynağından ${d} m uzaktaki ${b} cm boyundaki bir cismin, kaynaktan ${d*Lr} m uzaktaki perdeye düşen gölgesinin boyu kaç cm’dir?`,`Benzerlik oranı ${d*Lr}/${d} = ${Lr} ⇒ <b>${v}</b> cm.`)}
});
})();
