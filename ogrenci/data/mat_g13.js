// Geometri g13 — Dairede Çevre ve Alan: Yay, Daire Dilimi, Halka. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr,gcd}=GENH;
const dilim=(ang,o)=>{const cx=150,cy=110,r=85;const a1=-90,a2=-90+ang;const p=a=>[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)];const P1=p(a1),P2=p(a2);let ic=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f8fafc" stroke="#1f2937" stroke-width="1.6"/><path d="M${cx} ${cy} L${P1[0]} ${P1[1]} A${r} ${r} 0 ${ang>180?1:0} 1 ${P2[0]} ${P2[1]} Z" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="1.8"/>`+SK.nokta([cx,cy])+SK.yazi(cx-12,cy+4,'O',{b:1})+SK.yazi(cx+28*Math.cos((a1+ang/2)*Math.PI/180),cy+28*Math.sin((a1+ang/2)*Math.PI/180),(o&&o.t)||ang+'°',{r:'#dc2626',fs:12})+((o&&o.r)?SK.yazi((cx+P1[0])/2-12,(cy+P1[1])/2,o.r,{r:'#1d4ed8'}):'');return SK.kutu(300,220,ic,260)};
const piq=(n,d)=>{const g=gcd(Math.abs(n),d);n/=g;d/=g;return (n===1?'':n)+'π'+(d===1?'':'/'+d)};
TBILGI.push(
['g13','Yarıçapı r olan çemberin çevresi [[2πr]]dir.',['πr²','πr','4πr'],['iki pi r']],
['g13','Yarıçapı r olan dairenin alanı [[πr²]]dir.',['2πr','πr','2πr²'],['pi r kare']],
['g13','Çapı d olan çemberin çevresi [[πd]]dir.',['2πd','πd²/4','d²'],['pi çarpı çap']],
['g13','π sayısı, çevrenin [[çapa]] oranıdır.',['yarıçapa','alana','yaya'],['çevre/çap']],
['g13','π sayısı yaklaşık [[3,14]]’tür.',['2,72','1,41','3,41'],['üç virgül on dört']],
['g13','Merkez açısı α olan yayın uzunluğu [[2πr·α/360]]dır.',['πr²·α/360','2πr·360/α','πr·α'],['çevre × α/360']],
['g13','Merkez açısı α olan daire diliminin alanı [[πr²·α/360]]dır.',['2πr·α/360','πr·α/180','πr²·360/α'],['alan × α/360']],
['g13','Daire diliminin alanı, yay uzunluğu ℓ için [[ℓ·r/2]] biçiminde de yazılabilir.',['ℓ·r','ℓ/r','2ℓr'],['yay çarpı r bölü 2']],
['g13','Daire diliminin çevresi [[2r + ℓ]]dir (ℓ yay uzunluğu).',['r + ℓ','2πr','ℓ'],['iki yarıçap artı yay']],
['g13','İç içe iki eş merkezli çember arasındaki bölgeye [[daire halkası]] denir.',['daire dilimi','daire parçası','yay'],['halka']],
['g13','Yarıçapları R ve r olan halkanın alanı [[π(R² − r²)]]dir.',['π(R − r)²','2π(R − r)','πR²'],['büyük alan − küçük alan']],
['g13','Bir kiriş ile yayın sınırladığı bölgeye [[daire parçası]] denir.',['daire dilimi','halka','yay'],['kesik parça']],
['g13','Daire parçasının alanı = daire diliminin alanı − [[üçgenin alanı]]dır.',['halkanın alanı','dairenin alanı','yay uzunluğu'],['merkez üçgen alanı']],
['g13','Yarıçap 2 katına çıkarsa çevre [[2 katına]] çıkar.',['4 katına','8 katına','değişmez'],['iki katı']],
['g13','Yarıçap 2 katına çıkarsa alan [[4 katına]] çıkar.',['2 katına','8 katına','değişmez'],['dört katı']],
['g13','Bir tekerleğin bir turda aldığı yol tekerleğin [[çevresine]] eşittir.',['alanına','çapına','yarıçapına'],['çevresi']],
['g13','Yarım dairenin alanı [[πr²/2]]dir.',['πr²','2πr','πr²/4'],['yarısı']],
['g13','Yarım dairenin çevresi [[πr + 2r]]dir.',['πr','2πr','πr²/2'],['yay + çap']],
['g13','Çeyrek dairenin alanı [[πr²/4]]tür.',['πr²/2','πr/4','2πr/4'],['dörtte biri']],
['g13','Kareye içten teğet çemberin yarıçapı karenin kenarının [[yarısıdır]].',['kendisidir','√2 katıdır','dörtte biridir'],['a/2']],
['g13','Karenin çevrel çemberinin yarıçapı [[köşegenin yarısıdır]].',['kenarın yarısıdır','kenara eşittir','köşegene eşittir'],['a√2/2']],
['g13','Eşkenar üçgenin iç teğet çemberinin yarıçapı yüksekliğin [[1/3]]’üdür.',['1/2','2/3','1/4'],['üçte biri']],
['g13','Eşkenar üçgenin çevrel çemberinin yarıçapı yüksekliğin [[2/3]]’üdür.',['1/3','1/2','3/4'],['üçte ikisi']],
['g13','Merkez açısı 360° olan dilim [[dairenin tamamıdır]].',['yarım dairedir','çeyrek dairedir','yaydır'],['tam daire']],
['g13','Yay uzunluğu, aynı merkez açıda yarıçapla [[doğru orantılıdır]].',['ters orantılıdır','ilişkisizdir','karesiyle orantılıdır'],['doğru orantılı']],
['g13','Dilim alanı, aynı merkez açıda yarıçapın [[karesiyle]] orantılıdır.',['kendisiyle','küpüyle','tersiyle'],['r²']],
['g13','Radyan cinsinden merkez açı θ ise yay uzunluğu [[r·θ]]dır.',['r²θ','rθ/2','2rθ'],['r teta']],
['g13','Radyan cinsinden θ için dilim alanı [[r²θ/2]]dir.',['r²θ','rθ','rθ²/2'],['yarım r²θ']],
['g13','Kenarı a olan karenin içine çizilen en büyük dairenin alanı [[πa²/4]]tür.',['πa²','πa²/2','πa²/8'],['pi a kare bölü 4']],
['g13','Bir daire 4 eş dilime bölünürse her dilimin merkez açısı [[90°]] olur.',['45°','60°','120°'],['dik açı']]
);
TSORU.push(
['g13',5,'Yarıçapı 7 cm olan dairenin alanı kaç π cm²’dir?',['14','21','28','49','98'],3,'π·49 = 49π.',49],
['g13',5,'Çevresi 18π cm olan dairenin alanı kaç π cm²’dir?',['9','18','36','81','324'],3,'r = 9 ⇒ 81π.',81],
['g13',5,'Yarıçapı 12 cm olan çemberde merkez açısı 60° olan yayın uzunluğu kaç π cm’dir?',['2','4','6','12','24'],1,'2π·12·60/360 = 4π.',4],
['g13',6,'Aşağıda yarıçapı 6 cm olan dairede merkez açısı 120° olan bir dilim gösterilmiştir.'+dilim(120,{r:'6'})+'Dilimin alanı kaç π cm²’dir?',['6','12','18','24','36'],1,'36π·120/360 = 12π.',12],
['g13',6,'Yarıçapları 5 cm ve 3 cm olan eş merkezli iki çemberin oluşturduğu halkanın alanı kaç π cm²’dir?',['4','8','16','25','34'],2,'π(25 − 9) = 16π.',16],
['g13',6,'Çapı 70 cm olan bir bisiklet tekerleği 100 tur attığında kaç metre yol alır? (π = 22/7)',['110','140','220','440','700'],2,'Çevre 70·22/7 = 220 cm ⇒ 100 tur 22 000 cm = 220 m.',220],
['g13',7,'Yarıçapı 6 cm olan bir daire diliminin yay uzunluğu 5π cm’dir. Dilimin alanı kaç π cm²’dir?',['10','12','15','18','30'],2,'ℓ·r/2 = 5π·6/2 = 15π.',15],
['g13',7,'Bir kenarı 8 cm olan karenin içine çizilen en büyük dairenin dışında kalan bölgenin alanı kaç cm²’dir?',['64 − 8π','64 − 16π','64 − 32π','64 − 64π','16π − 64'],1,'r = 4 ⇒ 64 − 16π.'],
['g13',8,'Merkez açısı 90° ve yarıçapı 4 cm olan daire diliminden, merkez ve iki yarıçap ucunun oluşturduğu üçgen çıkarılıyor. Kalan daire parçasının alanı kaç cm²’dir?',['4π − 8','4π − 4','8π − 8','2π − 4','16π − 8'],0,'Dilim 4π, üçgen 8 ⇒ 4π − 8.'],
['g13',8,'Bir dairenin yarıçapı %10 artırılırsa alanı yüzde kaç artar?',['10','20','21','100','121'],2,'1,1² = 1,21 ⇒ %21.',21],
['g13',8,'Yarıçapı 10 cm olan dairenin bir diliminin çevresi 20 + 5π cm’dir. Dilimin merkez açısı kaç derecedir?',['30','45','60','90','120'],3,'Dilim çevresi 2r + ℓ = 20 + ℓ ⇒ ℓ = 5π. 5π = 2π·10·α/360 ⇒ α = 90°.',90],
['g13',8,'Kenarı 6 cm olan karenin çevrel çemberinin alanı kaç π cm²’dir?',['9','12','18','36','72'],2,'R = 3√2 ⇒ 18π.',18],
['g13',9,'Bir saatin 9 cm uzunluğundaki yelkovanının ucu 20 dakikada kaç π cm yol alır?',['3','4,5','6','9','18'],2,'20 dk ⇒ 120° ⇒ 2π·9·120/360 = 6π.',6],
['g13',9,'Kenarı 12 cm olan eşkenar üçgenin iç teğet dairesinin alanı kaç π cm²’dir?',['4','8','12','16','48'],2,'h = 6√3 ⇒ r = 2√3 ⇒ 12π.',12],
['g13',9,'Yarıçapları 2, 4 ve 6 cm olan üç eş merkezli çember çiziliyor. En dıştaki halkanın alanının en içteki dairenin alanına oranı kaçtır?',['2','3','4','5','9'],3,'Dış halka π(36 − 16) = 20π; iç daire 4π ⇒ 5.',5],
['g13',9,'Bir kenarı 10 cm olan karenin her köşesine merkezi köşede olan ve yarıçapı 5 cm olan çeyrek daireler çiziliyor. Karenin içinde çeyrek dairelerin dışında kalan alan kaç cm²’dir?',['100 − 25π','100 − 50π','100 − 100π','25π','75'],0,'Dört çeyrek daire bir tam daire: 25π ⇒ 100 − 25π.'],
['g13',10,'Merkez açısı 60° olan bir daire diliminin alanı, yarıçapı 3 cm olan bir dairenin alanına eşittir. Dilimin yarıçapı kaç cm’dir?',['3√2','3√6','6','9','18'],1,'πr²/6 = 9π ⇒ r² = 54 ⇒ r = 3√6.'],
['g13',10,'Çapı 4 cm olan bir yarım daire, çapı 8 cm olan bir yarım dairenin içine, çapları aynı doğru üzerinde ve bir uçları çakışacak şekilde yerleştiriliyor. Büyük yarım dairenin içinde küçüğün dışında kalan alan kaç π cm²’dir?',['2','4','6','8','10'],2,'8π − 2π = 6π.',6],
['g13',10,'Çevresi 12π cm olan bir dairenin içine çizilebilen en büyük karenin alanı kaç cm²’dir?',['36','48','72','96','144'],2,'r = 6 ⇒ köşegen 12 ⇒ alan 144/2 = 72.',72]
);
OZET.push(['g13','Dairede Çevre ve Alan',[
 'Çevre 2πr = πd; alan πr². π = çevre/çap ≈ 3,14.',
 'Yay uzunluğu 2πr·α/360 (radyanda rθ); dilim alanı πr²·α/360 = ℓr/2 (radyanda r²θ/2); dilim çevresi 2r + ℓ.',
 'Halka: π(R² − r²). Daire parçası: dilim − üçgen.',
 'Yarıçap k katına çıkarsa çevre k, alan k² katına çıkar.',
 'Kare: iç teğet r = a/2, çevrel R = a√2/2. Eşkenar üçgen: r = h/3, R = 2h/3.',
 'Tekerlek bir turda çevresi kadar yol alır; saat ibresi dakikada 6° döner.'],
 'Taralı alan sorularında büyük şeklin alanından boş kalan parçaların alanlarını çıkar.',
 [[dilim(100,{r:'r',t:'α'}),'Dilim alanı = πr²·α/360°']]]);
GEN.ekle({
 g13a:()=>{const r=R(2,15);const ask=P(['alan','çevre']);const v=ask==='alan'?r*r:2*r;return SN(v,[ask==='alan'?2*r:r*r,r,4*r,v+r].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g13',1,`Yarıçapı ${r} cm olan dairenin ${ask==='alan'?'alanı kaç π cm²’dir':'çevresi kaç π cm’dir'}?`,ask==='alan'?`π·${r}² = <b>${v}π</b>.`:`2π·${r} = <b>${v}π</b>.`)},
 g13b:()=>{const r=R(2,15);const v=r*r;return SN(v,[2*r,r,4*r*r,v+r].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g13',1,`Çevresi ${2*r}π cm olan dairenin alanı kaç π cm²’dir?`,`2πr = ${2*r}π ⇒ r = ${r} ⇒ <b>${v}π</b>.`)},
 g13c:()=>{const r=R(2,18),a=P([30,45,60,72,90,120,135,150,180,240,270,300]);const v=2*r*a/360;if(!Number.isInteger(v*2))return null;return SN(v,[r*r*a/360,v*2,v/2,r].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g13',1,`Yarıçapı ${r} cm olan çemberde merkez açısı ${a}° olan yayın uzunluğu kaç π cm’dir?`,`2π·${r}·${a}/360 = <b>${fmt(v)}π</b>.`)},
 g13d:()=>{const r=R(2,12),a=P([30,45,60,90,120,135,150,180,240,270]);const v=r*r*a/360;if(!Number.isInteger(v*2))return null;return SN(v,[2*r*a/360,v*2,r*r,v+r].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g13',2,`Yarıçapı ${r} cm olan dairede merkez açısı ${a}° olan dilimin alanı kaç π cm²’dir?${dilim(a,{r:String(r)})}`,`π·${r*r}·${a}/360 = <b>${fmt(v)}π</b>.`)},
 g13e:()=>{const R2=R(3,15),r=R(1,R2-1);const v=R2*R2-r*r;return SN(v,[(R2-r)**2,2*(R2-r),R2*R2,v+r].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g13',1,`Yarıçapları ${R2} cm ve ${r} cm olan eş merkezli iki çemberin oluşturduğu halkanın alanı kaç π cm²’dir?`,`π(${R2*R2} − ${r*r}) = <b>${v}π</b>.`)},
 g13f:()=>{const d=P([14,21,28,35,42,56,70]),n=P([10,20,50,100,200]);const cev=d*22/7;const v=cev*n/100;return SN(v,[v*10,v/2,d*n/100,v+cev/100].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g13',2,`Çapı ${d} cm olan bir tekerlek ${n} tur attığında kaç metre yol alır? (π = 22/7)`,`Çevre ${d}·22/7 = ${cev} cm ⇒ ${n} tur ${cev*n} cm = <b>${fmt(v)}</b> m.`)},
 g13g:()=>{const r=R(2,12),l=R(1,12);const v=l*r/2;if(!Number.isInteger(v*2))return null;return SN(v,[l*r,l*r/4,l+r,v+l].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g13',2,`Yarıçapı ${r} cm olan bir daire diliminin yay uzunluğu ${l}π cm’dir. Dilimin alanı kaç π cm²’dir?`,`ℓ·r/2 = ${l}π·${r}/2 = <b>${fmt(v)}π</b>.`)},
 g13h:()=>{const a=2*R(2,10);const r=a/2;const d=`${a*a} − ${r*r}π`;return S(d,[`${a*a} − ${a*a}π`,`${a*a} − ${r*r*2}π`,`${r*r}π − ${a*a}`,`${a*a} − ${r}π`],'g13',2,`Bir kenarı ${a} cm olan karenin içine çizilen en büyük dairenin dışında kalan bölgenin alanı kaç cm²’dir?`,`r = ${r} ⇒ ${a*a} − ${r*r}π = <b>${d}</b>.`)},
 g13i:()=>{const p=P([10,20,30,50]);const v=+(((1+p/100)**2-1)*100).toFixed(2);return SN(v,[2*p,p,v+p,p*p/100].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g13',2,`Bir dairenin yarıçapı %${p} artırılırsa alanı yüzde kaç artar?`,`(${1+p/100})² = ${+((1+p/100)**2).toFixed(4)} ⇒ <b>%${fmt(v)}</b>.`.replace(/(\d)\.(\d)/g,'$1,$2'))},
 g13j:()=>{const L=R(3,15),dk=P([5,10,15,20,30,40,45]);const a=dk*6;const v=2*L*a/360;if(!Number.isInteger(v*2))return null;return SN(v,[L*L*a/360,v*2,v/2,L].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g13',3,`Bir saatin ${L} cm uzunluğundaki yelkovanının ucu ${dk} dakikada kaç π cm yol alır?`,`${dk} dk ⇒ ${a}° ⇒ 2π·${L}·${a}/360 = <b>${fmt(v)}π</b>.`)},
 g13k:()=>{const a=2*R(1,12);const v=a*a/2;return SN(v,[a*a/4,a*a,v/2|0||v+1,2*a].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g13',2,`Kenarı ${a} cm olan karenin çevrel çemberinin alanı kaç π cm²’dir?`,`R = köşegen/2 = ${a}√2/2 ⇒ R² = ${v} ⇒ <b>${v}π</b>.`)},
 g13l:()=>{const r=R(2,10);const v=2*r*r;return SN(v,[r*r,4*r*r,v/2|0||v+2,2*r].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g13',3,`Çevresi ${2*r}π cm olan bir dairenin içine çizilebilen en büyük karenin alanı kaç cm²’dir?`,`r = ${r} ⇒ köşegen ${2*r} ⇒ alan ${4*r*r}/2 = <b>${v}</b>.`)}
});
})();
