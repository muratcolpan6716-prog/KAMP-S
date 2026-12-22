// Geometri g7 — Üçgenin Alanı. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;
const yuk=(a,b,c,o)=>{const [A,B,C]=SK.ucgenNokta(a,b,c,300,210);const t=((A[0]-B[0])*(C[0]-B[0])+(A[1]-B[1])*(C[1]-B[1]))/((C[0]-B[0])**2+(C[1]-B[1])**2);const H=[B[0]+(C[0]-B[0])*t,B[1]+(C[1]-B[1])*t];const ek=SK.cizgi(A,H,{kesik:1,k:1.3})+SK.nokta(H)+SK.etiket(H,A,'H')+SK.aciYay(H,A,C,'',{dik:1});return SK.cokgen([A,B,C],Object.assign({ad:['A','B','C'],ek:ek},o||{}))};
TBILGI.push(
['g7','Üçgenin alanı, bir kenar ile o kenara ait yüksekliğin çarpımının [[yarısıdır]].',['iki katıdır','karesidir','toplamıdır'],['yarısı']],
['g7','Dik üçgenin alanı [[dik kenarların çarpımının yarısıdır]].',['hipotenüs ile dik kenarın çarpımıdır','kenarlar toplamıdır','hipotenüsün karesidir'],['dik kenarlar çarpımı / 2']],
['g7','İki kenarı b, c ve aradaki açısı A olan üçgenin alanı [[(1/2)·b·c·sin A]]dır.',['b·c·sin A','(1/2)·b·c·cos A','b·c·cos A'],['yarım bc sin A']],
['g7','Kenarı a olan eşkenar üçgenin alanı [[a²√3/4]]tür.',['a²/2','a²√3/2','a²√2/4'],['a² kök 3 bölü 4']],
['g7','Heron formülüne göre alan [[√(u(u − a)(u − b)(u − c))]]dir (u yarım çevre).',['u(u − a)(u − b)(u − c)','√(abc)','abc/4u'],['Heron']],
['g7','Tabanları ortak ve yükseklikleri eşit olan üçgenlerin alanları [[eşittir]].',['farklıdır','ters orantılıdır','iki katıdır'],['aynıdır']],
['g7','Yükseklikleri eşit üçgenlerin alanları oranı [[tabanları oranına]] eşittir.',['tabanları oranının karesine','yükseklikleri oranına','1’e'],['taban oranı']],
['g7','Tabanları eşit üçgenlerin alanları oranı [[yükseklikleri oranına]] eşittir.',['tabanları oranına','yüksekliklerin karesine','çevreleri oranına'],['yükseklik oranı']],
['g7','Bir kenarortay üçgeni [[eş alanlı]] iki üçgene ayırır.',['farklı alanlı','biri diğerinin iki katı alanlı','dik'],['eşit alanlı']],
['g7','Bir köşeden karşı kenara çizilen doğru parçası, karşı kenarı m ve n parçalarına ayırırsa oluşan alanlar oranı [[m/n]]dir.',['m²/n²','n/m','1'],['m bölü n']],
['g7','İç teğet yarıçapı r ve yarım çevre u ise alan [[r·u]]dur.',['r·2u','r²u','u/r'],['r çarpı u']],
['g7','Çevrel çember yarıçapı R ise alan [[abc/(4R)]]dir.',['abc/R','abc/(2R)','4R/abc'],['abc bölü 4R']],
['g7','Koordinatları verilen üçgenin alanı [[determinant (shoelace) yöntemiyle]] bulunabilir.',['Pisagor yöntemiyle','yalnız grafikle','çevre formülüyle'],['koordinat formülüyle']],
['g7','Paralel iki doğru arasında, aynı tabana sahip üçgenlerin alanları [[eşittir]].',['farklıdır','sıfırdır','tabanla orantılı değildir'],['aynıdır']],
['g7','Bir üçgende orta tabanların oluşturduğu üçgenin alanı, büyük üçgenin alanının [[1/4]]üdür.',['1/2','1/3','1/8'],['dörtte biri']],
['g7','Ağırlık merkezini köşelere birleştiren doğru parçaları üçgeni [[eş alanlı üç]] üçgene ayırır.',['eş alanlı iki','farklı alanlı üç','eş alanlı dört'],['üç eş alanlı']],
['g7','A açısı ortak olan iki üçgenin alanları oranı, A’yı oluşturan kenarların [[çarpımları oranına]] eşittir.',['toplamları oranına','farkları oranına','karelerinin toplamına'],['kenar çarpımları oranı']],
['g7','Yükseklik değişmeden taban 2 katına çıkarılırsa alan [[2 katına]] çıkar.',['4 katına','yarıya','değişmez'],['iki katı']],
['g7','Kenarları k katına çıkan benzer üçgenin alanı [[k² katına]] çıkar.',['k katına','k³ katına','2k katına'],['k kare katı']],
['g7','Geniş açılı üçgende dar açılı köşeden çizilen yükseklik [[üçgenin dışına]] düşer.',['üçgenin içine','kenarın ortasına','köşeye'],['dış bölgeye']],
['g7','Kenarları 13, 14, 15 olan üçgenin alanı [[84]] birimkaredir.',['72','90','96'],['seksen dört']],
['g7','Bir üçgenin herhangi iki kenarı ve aradaki açı 90° ise alan [[iki kenarın çarpımının yarısıdır]].',['iki kenarın çarpımıdır','kenarlar toplamıdır','sıfırdır'],['dik kenarlar çarpımı / 2']],
['g7','Aradaki açı 150° ise sin 150° = 1/2 olduğundan alan [[(1/4)·b·c]] olur.',['(1/2)·b·c','b·c','(√3/4)·b·c'],['bc/4']],
['g7','Alanı bilinen üçgende bir kenara ait yükseklik [[2·Alan/kenar]] ile bulunur.',['Alan/kenar','Alan·kenar','kenar/Alan'],['iki alan bölü taban']],
['g7','Bir üçgenin üç yüksekliğinin tersleri [[kenarlarla]] doğru orantılıdır.',['açılarla','yüksekliklerle','sabitlerle'],['kenar uzunluklarıyla']],
['g7','En uzun kenara ait yükseklik, yüksekliklerin [[en kısasıdır]].',['en uzunudur','ortancasıdır','toplamıdır'],['en küçüğü']],
['g7','Bir üçgenin içindeki P noktasından kenarlara inen dikmeler h₁, h₂, h₃ ise eşkenar üçgende h₁ + h₂ + h₃ [[yüksekliğe]] eşittir.',['kenara','çevreye','alana'],['üçgenin yüksekliğine']],
['g7','Kare ızgaradaki çokgenlerin alanı Pick formülü A = i + s/2 − 1 ile [[bulunabilir]].',['bulunamaz','yalnız tahmin edilir','çevreyle eşittir'],['hesaplanabilir']],
['g7','Bir üçgenin alanı değişmeden tabanı yarıya indirilirse yüksekliği [[2 katına]] çıkmalıdır.',['yarıya','4 katına','aynı'],['iki katı']],
['g7','Alan birimi olarak birimkare (cm², m²) kullanılır; 1 m² = [[10 000]] cm²’dir.',['100','1000','100 000'],['on bin']]
);
TSORU.push(
['g7',5,'Bir kenarı 12 cm ve bu kenara ait yüksekliği 7 cm olan üçgenin alanı kaç cm²’dir?',['19','38','42','84','168'],2,'12·7/2 = 42.',42],
['g7',5,'Kenarları 8 cm ve 10 cm, aralarındaki açı 30° olan üçgenin alanı kaç cm²’dir?',['20','20√3','40','40√3','80'],0,'(1/2)·8·10·1/2 = 20.',20],
['g7',5,'Kenarı 6 cm olan eşkenar üçgenin alanı kaç cm²’dir?',['9','9√3','18','18√3','36'],1,'36√3/4 = 9√3.'],
['g7',6,'Aşağıdaki ABC üçgeninde AH ⊥ BC, BC = 14 cm ve ABC üçgeninin alanı 56 cm²’dir.'+yuk(14,10,9)+'Buna göre AH kaç cm’dir?',['4','6','7','8','12'],3,'14·AH/2 = 56 ⇒ AH = 8.',8],
['g7',6,'Kenarları 5, 5 ve 6 cm olan üçgenin alanı kaç cm²’dir?',['10','12','14','15','24'],1,'Tabana yükseklik 4 ⇒ 6·4/2 = 12.',12],
['g7',6,'ABC üçgeninde D noktası BC üzerinde olup BD = 3 cm, DC = 5 cm’dir. ABD üçgeninin alanı 12 cm² olduğuna göre ABC üçgeninin alanı kaç cm²’dir?',['20','24','28','32','40'],3,'Aynı yükseklik ⇒ alanlar tabanlarla orantılı: ADC = 20 ⇒ toplam 32.',32],
['g7',7,'Kenarları 7, 8 ve 9 olan üçgenin alanı kaç birimkaredir?',['12√5','20','24','12√6','30'],0,'u = 12 ⇒ √(12·5·4·3) = √720 = 12√5.'],
['g7',7,'Köşeleri A(1, 1), B(7, 1) ve C(4, 6) olan üçgenin alanı kaç birimkaredir?',['12','15','18','24','30'],1,'Taban AB = 6, yükseklik 5 ⇒ 15.',15],
['g7',8,'ABC üçgeninde D ∈ AB, E ∈ AC olmak üzere AD = 2, DB = 4, AE = 3 ve EC = 3’tür. ABC üçgeninin alanı 36 cm² ise ADE üçgeninin alanı kaç cm²’dir?',['3','4','6','8','9'],2,'Oran (2/6)(3/6) = 1/6 ⇒ 6.',6],
['g7',8,'Bir eşkenar üçgenin çevresi 24 cm’dir. Bu üçgenin içindeki bir noktadan kenarlara inen dikmelerin uzunlukları toplamı kaç cm’dir?',['4√3','6','8','8√3','12'],0,'Kenar 8 ⇒ yükseklik 4√3 = dikmeler toplamı (Viviani).'],
['g7',8,'İki kenarı 6 ve 8 cm olan bir üçgenin alanı en çok kaç cm²’dir?',['12','20','24','30','48'],2,'sin A en çok 1 ⇒ 6·8/2 = 24.',24],
['g7',8,'Kenarları 5, 12 ve 13 olan üçgende en uzun kenara ait yükseklik kaçtır?',['4','60/13','5','12/5','6'],1,'Alan 30 ⇒ h = 60/13.',60/13],
['g7',9,'ABC üçgeninin alanı 60 cm²’dir. D, BC’nin orta noktası; E, AD’nin orta noktasıdır. BED üçgeninin alanı kaç cm²’dir?',['10','12','15','20','30'],2,'ABD = 30; BE kenarortay ⇒ BED = 15.',15],
['g7',9,'Bir üçgenin kenarları 3 katına çıkarılırsa alanı kaç katına çıkar?',['3','6','9','12','27'],2,'Benzerlik oranı 3 ⇒ alan 9 katı.',9],
['g7',9,'ABC üçgeninde B açısı 120°, AB = 4 ve BC = 6 cm’dir. Üçgenin alanı kaç cm²’dir?',['6','6√3','12','12√3','24'],1,'(1/2)·4·6·sin 120° = 12·√3/2 = 6√3.'],
['g7',9,'Kenarları 13, 14, 15 olan üçgende 14 birimlik kenara ait yükseklik kaçtır?',['10','11','12','13','14'],2,'Alan 84 ⇒ h = 168/14 = 12.',12],
['g7',10,'ABC üçgeninde D, BC üzerinde olup BD/DC = 2/3’tür. E, AD üzerinde olup AE/ED = 1/2’dir. ABC üçgeninin alanı 45 cm² ise ABE üçgeninin alanı kaç cm²’dir?',['4','5','6','8','10'],2,'ABD = 45·2/5 = 18; ABE = 18·1/3 = 6.',6],
['g7',10,'Koordinat düzleminde A(0, 0), B(6, 2) ve C(2, 5) noktalarının oluşturduğu üçgenin alanı kaç birimkaredir?',['11','12','13','14','26'],2,'|6·5 − 2·2|/2 = 26/2 = 13.',13],
['g7',10,'Bir dik üçgenin dik kenarları x ve x + 7’dir. Alanı 30 cm² olduğuna göre hipotenüsü kaç cm’dir?',['10','12','13','15','17'],2,'x(x + 7) = 60 ⇒ x = 5 ⇒ kenarlar 5, 12 ⇒ hipotenüs 13.',13]
);
OZET.push(['g7','Üçgenin Alanı',[
 'Temel: Alan = taban × yükseklik / 2. Dik üçgende dik kenarların çarpımının yarısı.',
 'Trigonometrik: (1/2)·b·c·sin A; açı 30° ya da 150° ise bc/4, 90° ise bc/2.',
 'Eşkenar: a²√3/4. Heron: √(u(u − a)(u − b)(u − c)). İç teğet: r·u. Çevrel: abc/(4R).',
 'Oranlar: yükseklik ortaksa alanlar tabanlarla orantılı; ortak açıda kenar çarpımlarıyla orantılı.',
 'Kenarortay alanı ikiye, ağırlık merkezi üçe ve altıya böler; orta tabanlar dört eş üçgen oluşturur.',
 'Koordinatla: |x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|/2.',
 'Benzer üçgenlerde alan oranı benzerlik oranının karesi.'],
 'Yüksekliği bulamıyorsan alanı başka bir yoldan (Heron, sinüs, dik üçgen) hesapla, sonra h = 2·Alan/taban yaz.',
 [[yuk(10,8,7),'Alan = BC · AH / 2']]]);
const TR=[[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15],[7,24,25]];
GEN.ekle({
 g7a:()=>{const a=R(4,20),h=R(3,16);if((a*h)%2)return null;const v=a*h/2;return SN(v,[a*h,a+h,v+a,v/2].filter((x,i,ar)=>x!==v&&Number.isInteger(x)&&ar.indexOf(x)===i),'g7',1,`Bir kenarı ${a} cm ve bu kenara ait yüksekliği ${h} cm olan üçgenin alanı kaç cm²’dir?`,`${a}·${h}/2 = <b>${v}</b>.`)},
 g7b:()=>{const b=R(2,14),c=R(2,14),ang=P([30,150,90]);if((b*c)%4&&ang!==90)return null;const v=ang===90?b*c/2:b*c/4;return SN(v,[b*c/2===v?b*c:b*c/2,b*c,v*2,v+b].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g7',1,`Kenarları ${b} cm ve ${c} cm, aralarındaki açı ${ang}° olan üçgenin alanı kaç cm²’dir?`,`(1/2)·${b}·${c}·sin ${ang}° = <b>${fmt(v)}</b>.`)},
 g7c:()=>{const a=2*R(1,8);const d=`${a*a/4}√3`;return S(d,[`${a*a/2}√3`,`${a*a/4}`,`${a*a/4}√2`,`${a*a}√3`],'g7',1,`Kenarı ${a} cm olan eşkenar üçgenin alanı kaç cm²’dir?`,`a²√3/4 = ${a*a}√3/4 = <b>${d}</b>.`)},
 g7d:()=>{const a=R(6,20),h=R(3,14);const A=a*h/2;if(!Number.isInteger(A))return null;return SN(h,[A/a,h+1,2*A/(a+1)|0||h+2,a/2].filter((x,i,ar)=>x!==h&&Number.isInteger(x)&&ar.indexOf(x)===i),'g7',2,`ABC üçgeninde AH ⊥ BC, BC = ${a} cm ve üçgenin alanı ${A} cm²’dir. AH kaç cm’dir?${yuk(a,Math.max(a*0.7,h+1),Math.max(a*0.65,h+0.5))}`,`${a}·AH/2 = ${A} ⇒ <b>AH = ${h}</b>.`)},
 g7e:()=>{const [p,q,r]=P(TR);const e=r,t=2*p;// isosceles e,e,2p with height q
  const v=p*q;return SN(v,[e*t/2,2*v,v+p,e*q].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g7',2,`Kenarları ${e}, ${e} ve ${t} cm olan üçgenin alanı kaç cm²’dir?`,`Tabana inen yükseklik √(${e*e} − ${p*p}) = ${q} ⇒ ${t}·${q}/2 = <b>${v}</b>.`)},
 g7f:()=>{const m=R(1,8),n=R(1,8),k=R(1,5);const A1=m*k*2;const v=(m+n)*k*2;return SN(v,[n*k*2,A1+n,v/2,A1*n/m|0||v+1].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g7',2,`ABC üçgeninde D noktası BC üzerinde olup BD = ${m} cm, DC = ${n} cm’dir. ABD üçgeninin alanı ${A1} cm² olduğuna göre ABC üçgeninin alanı kaç cm²’dir?`,`Yükseklik ortak ⇒ ADC = ${A1}·${n}/${m} = ${n*k*2} ⇒ toplam <b>${v}</b>.`)},
 g7g:()=>{const x1=R(-4,3),y1=R(-3,3),b=R(2,8),h=R(2,8),off=R(-2,b+2);if((b*h)%2)return null;const v=b*h/2;return SN(v,[b*h,v+b,b+h,v-1].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g7',1,`Köşeleri A(${x1}, ${y1}), B(${x1+b}, ${y1}) ve C(${x1+off}, ${y1+h}) olan üçgenin alanı kaç birimkaredir?`,`Taban AB = ${b}, yükseklik ${h} ⇒ <b>${v}</b>.`)},
 g7h:()=>{const ad=R(1,5),db=R(1,6),ae=R(1,5),ec=R(1,6);const ab=ad+db,ac=ae+ec;const A=ab*ac*R(1,3);const v=A*ad*ae/(ab*ac);return SN(v,[A*ad/ab,A*ae/ac,v*2,A-v].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g7',2,`ABC üçgeninde D ∈ AB, E ∈ AC olmak üzere AD = ${ad}, DB = ${db}, AE = ${ae} ve EC = ${ec}’tür. ABC üçgeninin alanı ${A} cm² ise ADE üçgeninin alanı kaç cm²’dir?`.replace(/(\d+)’tür/,'$1 birimdir'),`Ortak A açısı ⇒ oran (${ad}/${ab})(${ae}/${ac}) ⇒ <b>${fmt(v)}</b>.`)},
 g7i:()=>{const [p,q,r]=P(TR);const A=p*q/2;const d=fr(2*A,r);return Object.assign(S(d,[fr(A,r),String(p),String(q),fr(2*A,p+q)].filter((x,i,a)=>x!==d&&a.indexOf(x)===i),'g7',2,`Kenarları ${p}, ${q} ve ${r} olan üçgende en uzun kenara ait yükseklik kaçtır?`,`Dik üçgen, alan ${A} ⇒ h = 2·${A}/${r} = <b>${d}</b>.`),{kontrol:2*A/r})},
 g7j:()=>{const k=R(2,5);return SN(k*k,[k,k*k*k,2*k,k*k+1],'g7',1,`Bir üçgenin kenarları ${k} katına çıkarılırsa alanı kaç katına çıkar?`,`Benzerlik oranı ${k} ⇒ alan <b>${k*k}</b> katı.`)},
 g7k:()=>{const L=[[13,14,15,84,14,12],[13,14,15,84,15,11.2],[13,14,15,84,13,168/13],[5,5,6,12,6,4],[5,5,8,12,8,3],[10,10,12,48,12,8],[10,13,13,60,10,12],[17,17,16,120,16,15]];const [a,b,c,A,t,h]=P(L);return SN(h,[A/t,h+1,2*A/(t+1),c-h>0?c-h:h+2].map(x=>+x.toFixed(2)).filter((x,i,ar)=>x!==+h.toFixed(2)&&ar.indexOf(x)===i),'g7',3,`Kenarları ${a}, ${b} ve ${c} olan üçgende ${t} birimlik kenara ait yükseklik kaçtır? (Alanı ${A} birimkaredir.)`,`h = 2·${A}/${t} = <b>${fmt(h)}</b>.`)},
 g7l:()=>{const x1=R(-3,3),y1=R(-3,3),x2=R(-5,6),y2=R(-5,6),x3=R(-5,6),y3=R(-5,6);const D=x1*(y2-y3)+x2*(y3-y1)+x3*(y1-y2);if(!D||D%2)return null;const v=Math.abs(D)/2;return SN(v,[Math.abs(D),v+1,v-1,v*2+1].filter((x,i,a)=>x!==v&&x>0&&a.indexOf(x)===i),'g7',3,`Koordinat düzleminde A(${x1}, ${y1}), B(${x2}, ${y2}) ve C(${x3}, ${y3}) noktalarının oluşturduğu üçgenin alanı kaç birimkaredir?`,`|x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|/2 = ${Math.abs(D)}/2 = <b>${v}</b>.`)}
});
})();
