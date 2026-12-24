// Matematik m2 — Sayı Basamakları, Bölme ve Bölünebilme. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt}=GENH;
TBILGI.push(
['m2','Sayıları yazmak için kullanılan 0, 1, 2, …, 9 sembollerine [[rakam]] denir.',['sayı','basamak','çarpan'],['rakam']],
['m2','Onluk sistemde [[10]] tane rakam vardır.',['9','11','8'],['on']],
['m2','Her rakam bir sayıdır ancak her sayı bir [[rakam]] değildir.',['basamak','tam sayı','doğal sayı'],['rakam']],
['m2','İki basamaklı AB sayısı çözümlendiğinde [[10A + B]] biçiminde yazılır.',['A + B','10B + A','AB'],['10·A + B']],
['m2','Üç basamaklı ABC sayısının çözümlenmiş biçimi [[100A + 10B + C]]dir.',['A + B + C','10A + B + C','100C + 10B + A'],['100·A + 10·B + C']],
['m2','AB + BA toplamı her zaman [[11(A + B)]]ye eşittir.',['10(A + B)','9(A + B)','11(A − B)'],['11·(A+B)']],
['m2','AB − BA farkı her zaman [[9(A − B)]]ye eşittir.',['11(A − B)','10(A − B)','9(A + B)'],['9·(A−B)']],
['m2','İki basamaklı en büyük doğal sayı [[99]], en küçüğü 10’dur.',['98','100','90'],['doksan dokuz']],
['m2','Rakamları farklı iki basamaklı en büyük doğal sayı [[98]]dir.',['99','97','89'],['doksan sekiz']],
['m2','Üç basamaklı bir sayıda yüzler basamağı [[0]] olamaz.',['1','9','5'],['sıfır']],
['m2','A = B · C + K bölme işleminde A bölünen, B bölen, C bölüm, K [[kalan]]dır.',['bölüm','bölen','çarpan'],['kalan']],
['m2','Bölme işleminde kalan, bölenden her zaman [[küçüktür]].',['büyüktür','eşittir','iki katıdır'],['daha küçüktür']],
['m2','Kalanın sıfır olduğu bölmeye [[tam bölme]] denir.',['kalanlı bölme','ters bölme','sıfır bölme'],['kalansız bölme']],
['m2','Bir sayının 2 ile tam bölünebilmesi için birler basamağı [[çift]] olmalıdır.',['tek','5','0 olmamalı'],['çift rakam']],
['m2','Bir sayının 3 ile bölünebilmesi için rakamları toplamı [[3’ün katı]] olmalıdır.',['çift','5’in katı','asal'],['3’e tam bölünebilen']],
['m2','Bir sayının 9 ile bölümünden kalan, rakamları toplamının [[9]] ile bölümünden kalana eşittir.',['3','10','11'],['dokuz']],
['m2','Bir sayının 4 ile bölünebilmesi için son [[iki]] basamağının oluşturduğu sayı 4’ün katı olmalıdır.',['üç','bir','dört'],['2']],
['m2','Bir sayının 8 ile bölünebilmesi için son [[üç]] basamağının oluşturduğu sayı 8’in katı olmalıdır.',['iki','bir','dört'],['3']],
['m2','Bir sayının 5 ile bölünebilmesi için birler basamağı [[0 ya da 5]] olmalıdır.',['çift','5’in katı olmayan','1 ya da 5'],['0 veya 5']],
['m2','Bir sayının 10 ile bölümünden kalan, sayının [[birler basamağıdır]].',['onlar basamağıdır','rakamları toplamıdır','son iki basamağıdır'],['birler basamağındaki rakam']],
['m2','11 ile bölünebilmede rakamlara sağdan sola [[+, −, +, −]] işaretleri verilip toplanır.',['+, +, +, +','−, −, +, +','+, +, −, −'],['+ − + −']],
['m2','6 ile bölünebilen bir sayı hem 2 hem de [[3]] ile bölünebilir.',['4','5','9'],['üç']],
['m2','12 ile bölünebilme için sayının hem 3 hem de [[4]] ile bölünmesi gerekir.',['2','6','5'],['dört']],
['m2','15 ile bölünebilme için sayının hem 3 hem de [[5]] ile bölünmesi gerekir.',['2','4','9'],['beş']],
['m2','Aralarında asal olan iki sayıya ayrı ayrı bölünen bir sayı, bu sayıların [[çarpımına]] da bölünür.',['toplamına','farkına','bölümüne'],['çarpımına']],
['m2','12 sayısı 2 ve 6’ya bölünse de 2 ile 6 aralarında asal [[olmadığı]] için 12’ye bölünme kuralı 2 ve 6 ile kurulmaz.',['olduğu','eşit olduğu','tek olduğu'],['olmadığı']],
['m2','A sayısının B ile bölümünden kalan K ise k·A sayısının B ile bölümünden kalan, [[k·K]] sayısının B ile bölümünden kalandır.',['k + K','K','k'],['k·K’nin B’ye bölümünden kalan']],
['m2','Kalanlar toplanabilir ve çarpılabilir; sonuç yine bölene göre [[kalanı]] alınarak bulunur.',['bölümü','böleni','katı'],['kalan']],
['m2','Bir sayının 5 ile bölümünden kalan, birler basamağının [[5]] ile bölümünden kalana eşittir.',['10','9','3'],['beş']],
['m2','Bir sayının 4 ile bölümünden kalan, son iki basamağının [[4]] ile bölümünden kalana eşittir.',['2','8','10'],['dört']],
['m2','Tam sayılarda bölmede kalan negatif [[olamaz]].',['olabilir','her zaman olur','bölene eşittir'],['olmaz']],
['m2','Ardışık üç tam sayının çarpımı her zaman [[6]] ile bölünür.',['5','9','4'],['altı']],
['m2','Bir sayının rakamlarının yerleri değiştirildiğinde 3 ve 9 ile bölümünden kalan [[değişmez]].',['artar','azalır','sıfırlanır'],['aynı kalır']],
['m2','Bir doğal sayının 9 ile bölümünden kalan ile rakamları toplamının 9 ile bölümünden kalanı [[eşittir]].',['farklıdır','birbirinin tersidir','zıttır'],['aynıdır']],
['m2','ABA biçimindeki üç basamaklı sayılar 101A + 10B olarak çözümlenir ve bu sayılara [[palindrom]] sayılar denir.',['asal','tam kare','mükemmel'],['simetrik']]
);
TSORU.push(
['m2',5,'Rakamları farklı iki basamaklı AB ve BA sayıları için AB + BA = 121 olduğuna göre A + B kaçtır?',['9','10','11','12','13'],2,'AB + BA = 11(A + B) = 121 ⇒ A + B = 11.',11],
['m2',5,'Bir bölme işleminde bölen 12, bölüm 7 ve kalan 5’tir. Bölünen sayı kaçtır?',['84','87','89','91','96'],2,'Bölünen = bölen · bölüm + kalan = 12·7 + 5 = 89.',89],
['m2',5,'Beş basamaklı 4A73B sayısı 5 ile ve 9 ile tam bölünebilmektedir. B > 0 olduğuna göre A kaçtır?',['2','4','6','8','9'],3,'5 ile bölünebilme ve B > 0 ⇒ B = 5. Rakamlar toplamı 4 + A + 7 + 3 + 5 = 19 + A, 9’un katı olmalı ⇒ 19 + A = 27 ⇒ A = 8.',8],
['m2',6,'Üç basamaklı 7A6 sayısı 4 ile tam bölünebildiğine göre A’nın alabileceği değerlerin toplamı kaçtır?',['15','20','25','30','35'],2,'Son iki basamak A6, 4’ün katı olmalı: 16, 36, 56, 76, 96 ⇒ A ∈ {1, 3, 5, 7, 9}. Toplam 25.',25],
['m2',6,'Bir A doğal sayısının 7 ile bölümünden kalan 4’tür. Buna göre 5A + 3 sayısının 7 ile bölümünden kalan kaçtır?',['0','2','3','5','6'],1,'Kalanlar üzerinden: 5·4 + 3 = 23. 23’ün 7 ile bölümünden kalan 2.',2],
['m2',6,'Rakamları birbirinden farklı üç basamaklı en büyük sayı ile rakamları birbirinden farklı iki basamaklı en küçük sayının toplamı kaçtır?',['995','997','1 001','1 017','1 097'],1,'987 + 10 = 997.',997],
['m2',7,'Dört basamaklı 3A2B sayısı 6 ile tam bölünebilmektedir. A ve B birbirinden farklı rakamlar olduğuna göre A + B toplamının alabileceği en büyük değer kaçtır?',['13','14','15','16','17'],0,'6 ile bölünebilme ⇒ B çift ve 5 + A + B, 3’ün katı ⇒ A + B ∈ {1, 4, 7, 10, 13, 16}. A + B = 16 için (9, 7), (7, 9), (8, 8) çiftlerinden hiçbiri uygun değil (B çift ve A ≠ B olmalı). A + B = 13 için A = 9, B = 4 uygundur.',13],
['m2',7,'İki basamaklı AB sayısı, rakamları toplamının 4 katına eşittir. Bu koşulu sağlayan kaç farklı AB sayısı vardır?',['1','2','3','4','5'],3,'10A + B = 4(A + B) ⇒ 6A = 3B ⇒ B = 2A. A ∈ {1, 2, 3, 4} ⇒ 12, 24, 36, 48. Toplam 4 sayı.',4],
['m2',8,'Beş basamaklı 3A7A5 sayısı 11 ile tam bölünebildiğine göre A kaçtır?',['1','2','4','6','8'],1,'Sağdan sola + − + − + işaretleri: 5 − A + 7 − A + 3 = 15 − 2A, 11’in katı olmalı ⇒ 15 − 2A = 11 ⇒ A = 2. (32725 = 11·2975)',2],
['m2',8,'Üç basamaklı ABC sayısı ile CBA sayısının farkı ABC − CBA = 495’tir. Buna göre A − C kaçtır?',['3','4','5','6','7'],2,'ABC − CBA = 99(A − C) = 495 ⇒ A − C = 5.',5],
['m2',8,'Bir A sayısının 12 ile bölümünden kalan 7’dir. Bu A sayısının 4 ile bölümünden kalan kaçtır?',['0','1','2','3','7'],3,'A = 12k + 7 = 4(3k + 1) + 3 ⇒ kalan 3.',3],
['m2',8,'Dört basamaklı 6A8B sayısı 45 ile tam bölünebilmektedir. Buna göre A’nın alabileceği değerlerin toplamı kaçtır?',['4','8','12','13','17'],2,'45 = 5·9 ⇒ B ∈ {0, 5}. B = 0: 14 + A, 9’un katı ⇒ A = 4. B = 5: 19 + A ⇒ A = 8. Toplam 4 + 8 = 12.',12],
['m2',9,'x bir doğal sayıdır. x’in 6 ile bölümünden kalan 5, 8 ile bölümünden kalan 7’dir. Buna göre x’in alabileceği en küçük değer kaçtır?',['17','23','31','47','55'],1,'x + 1 hem 6’nın hem 8’in katı ⇒ x + 1 = EKOK(6, 8)·k = 24k ⇒ en küçük x = 23.',23],
['m2',9,'2<sup>40</sup> sayısının 7 ile bölümünden kalan kaçtır?',['1','2','3','4','6'],1,'2³ = 8 sayısının 7 ile bölümünden kalan 1’dir. 40 = 3·13 + 1 ⇒ 2⁴⁰ = (2³)¹³ · 2 ⇒ kalan 1·2 = 2.',2],
['m2',9,'İki basamaklı AB sayısı ile BA sayısının toplamı, AB sayısının rakamları toplamının 11 katına eşittir. Bu bilgi aşağıdakilerden hangisini gösterir?',['Her AB sayısı için doğrudur.','Yalnız A = B için doğrudur.','Yalnız A + B = 11 için doğrudur.','Hiçbir sayı için doğru değildir.','Yalnız A > B için doğrudur.'],0,'AB + BA = 11A + 11B = 11(A + B) her rakam çifti için geçerli bir özdeşliktir.'],
['m2',10,'Ardışık üç doğal sayının çarpımı 4896’dır. Bu üç sayının toplamı kaçtır?',['45','48','51','54','57'],2,'³√4896 ≈ 17 ⇒ 16·17·18 = 4896. Toplam 51.',51],
['m2',10,'Dört basamaklı 1A2B sayısının 9 ile bölümünden kalan 4, 5 ile bölümünden kalan 3’tür. Buna göre A’nın alabileceği değerlerin toplamı kaçtır?',['2','7','9','11','14'],2,'5 ile bölümden kalan 3 ⇒ B ∈ {3, 8}. B = 3: rakamlar toplamı 6 + A, 9’a bölümünden kalan 4 ⇒ A = 7. B = 8: 11 + A ⇒ A = 2. Toplam 7 + 2 = 9.',9],
['m2',10,'n bir doğal sayı olmak üzere n³ − n ifadesi her n için aşağıdakilerden hangisine kesinlikle bölünür?',['4','5','6','9','12'],2,'n³ − n = (n − 1)·n·(n + 1) ardışık üç sayının çarpımıdır; her zaman 6’ya bölünür.']
);
OZET.push(['m2','Sayı Basamakları, Bölme ve Bölünebilme',[
 'Rakam: 0–9 (10 tane). Çözümleme: AB = 10A + B, ABC = 100A + 10B + C. AB + BA = 11(A + B), AB − BA = 9(A − B), ABC − CBA = 99(A − C).',
 'Bölme: A = B·C + K, 0 ≤ K < B. Kalanlar toplanır ve çarpılır; sonuçta yine bölene göre kalan alınır.',
 'Bölünebilme: 2 (birler çift), 3 (rakamlar toplamı 3’ün katı), 4 (son iki basamak), 5 (birler 0/5), 8 (son üç basamak), 9 (rakamlar toplamı), 10 (birler 0), 11 (sağdan + − + − toplamı 11’in katı).',
 'Bileşik kurallar aralarında asal çarpanlarla kurulur: 6 = 2·3, 12 = 3·4, 15 = 3·5, 18 = 2·9, 36 = 4·9, 45 = 5·9, 72 = 8·9.',
 'Kalan kısayolları: 9’a ve 3’e göre kalan → rakamlar toplamı; 5 ve 10’a göre → birler basamağı; 4’e göre → son iki basamak.',
 'Ardışık sayılar: ardışık 2 sayının çarpımı 2’ye, ardışık 3 sayının çarpımı 6’ya bölünür.',
 'Ortak kalan: x’in a ve b ile bölümünden kalanlar bölenden 1 eksikse x + 1 = EKOK(a, b)·k.'],
 'Rakam sorularında rakamların farklı olup olmadığına ve ilk basamağın 0 olamayacağına dikkat et.',
 [[SK.tablo(['Bölen','Kural'],[['2','Birler basamağı çift'],['3 / 9','Rakamlar toplamı 3’ün / 9’un katı'],['4','Son iki basamak 4’ün katı'],['5','Birler 0 veya 5'],['8','Son üç basamak 8’in katı'],['11','Sağdan + − + − toplamı 11’in katı']]),'Bölünebilme kuralları']]]);
GEN.ekle({
 m2a:()=>{const s=R(3,17);return SN(s,[s+1,s-1,11*s/10,2*s],'m2',1,`AB ve BA iki basamaklı sayılardır. AB + BA = ${11*s} olduğuna göre A + B kaçtır?`,`AB + BA = 11(A + B) = ${11*s} ⇒ A + B = <b>${s}</b>.`)},
 m2b:()=>{const d=R(1,8);return SN(d,[d+1,d*9,d*11,9-d],'m2',1,`AB ve BA iki basamaklı sayılardır. AB − BA = ${9*d} olduğuna göre A − B kaçtır?`,`AB − BA = 9(A − B) = ${9*d} ⇒ A − B = <b>${d}</b>.`)},
 m2c:()=>{const b=R(6,25),q=R(3,30),k=R(1,b-1);const A=b*q+k;return SN(A,[b*q,b*(q+1),b*q-k,A+b],'m2',1,`Bir bölme işleminde bölen ${b}, bölüm ${q} ve kalan ${k} olduğuna göre bölünen sayı kaçtır?`,`Bölünen = ${b}·${q} + ${k} = <b>${A}</b>.`)},
 m2d:()=>{const b=P([5,6,7,8,9,11,12,13]),r=R(1,b-1),m=R(2,9),t=R(1,9);const v=(m*r+t)%b;return SN(v,[(m*r)%b,(r+t)%b,(m+r+t)%b,(v+1)%b],'m2',2,`Bir A doğal sayısının ${b} ile bölümünden kalan ${r}’tir. Buna göre ${m}A + ${t} sayısının ${b} ile bölümünden kalan kaçtır?`,`Kalanlar üzerinden: ${m}·${r} + ${t} = ${m*r+t}. ${m*r+t} sayısının ${b} ile bölümünden kalan <b>${v}</b>.`)},
 m2e:()=>{const d=[R(1,9),R(0,9),R(0,9)];const s=d[0]+d[1]+d[2];const ihtiyac=(9-((s)%9))%9;// 4 basamaklı sayıda bilinmeyen A son basamakta
  const ad=[...d,'A'].join('');const sec=[];for(let A=0;A<=9;A++)if((s+A)%9===0)sec.push(A);const v=sec.reduce((x,y)=>x+y,0);return SN(v,[sec[0],v+9,ihtiyac+1,v===9?0:9],'m2',2,`Dört basamaklı ${ad} sayısı 9 ile tam bölünebildiğine göre A’nın alabileceği değerlerin toplamı kaçtır?`,`Rakamlar toplamı ${s} + A, 9’un katı olmalı ⇒ A ∈ {${sec.join(', ')}}. Toplam <b>${v}</b>.`)},
 m2f:()=>{const a=R(1,9),c=R(1,9);const s=a===9?8:R(1,9);const d=R(1,8);return SN(d,[d*11,d+1,99*d/9,9-d],'m2',2,`ABC ve CBA üç basamaklı sayılardır. ABC − CBA = ${99*d} olduğuna göre A − C kaçtır?`,`ABC − CBA = 99(A − C) = ${99*d} ⇒ A − C = <b>${d}</b>.`)},
 m2g:()=>{const a=P([4,6,8,9,10,12,15]),b=P([6,8,9,10,12,14,15,18]);if(a===b)return null;const g=(x,y)=>y?g(y,x%y):x;const L=a*b/g(a,b);const v=L-1;return SN(v,[L+1,a*b-1,L,a+b-1],'m2',3,`Bir x doğal sayısının ${a} ile bölümünden kalan ${a-1}, ${b} ile bölümünden kalan ${b-1}’dir. x’in alabileceği en küçük değer kaçtır?`,`x + 1 hem ${a}’ya hem ${b}’ye bölünür ⇒ x + 1 = EKOK(${a}, ${b}) = ${L} ⇒ x = <b>${v}</b>.`)},
 m2h:()=>{const n=R(5,40);const v=n*(n+1)*(n+2);const top=3*n+3;return SN(top,[top-3,top+3,3*n,top+1],'m2',3,`Ardışık üç doğal sayının çarpımı ${v.toLocaleString('tr-TR')} olduğuna göre bu sayıların toplamı kaçtır?`,`Küp kök tahmini: ³√${v} ≈ ${n+1}. ${n}·${n+1}·${n+2} = ${v} ⇒ toplam ${n} + ${n+1} + ${n+2} = <b>${top}</b>.`)},
 m2i:()=>{const b=P([5,7,9,11,13]),e=R(10,60),t=P([2,3]);let y=1;for(let i=0;i<e;i++)y=y*t%b;const c=[];for(let v=0;v<b&&c.length<4;v++)if(v!==y)c.push(v);return SN(y,c,'m2',3,`${t}<sup>${e}</sup> sayısının ${b} ile bölümünden kalan kaçtır?`,`${t}’nin kuvvetlerinin ${b} ile bölümünden kalanları belirli bir devirle tekrar eder. Devir uzunluğu bulunur, ${e} bu uzunluğa bölünür ve kalan üsse karşılık gelen değer alınır: <b>${y}</b>.`)},
 m2j:()=>{const ilk=R(1,9),s=R(0,9);const sabit=[R(1,9),R(0,9)];const ad=`${sabit[0]}A${sabit[1]}`;const L=[];for(let A=0;A<=9;A++){if((Number(`${sabit[0]}${A}${sabit[1]}`))%4===0)L.push(A)}if(!L.length)return null;const v=L.reduce((x,y)=>x+y,0);return SN(v,[v+2,L.length,v-L[0]||v+4,45-v],'m2',2,`Üç basamaklı ${ad} sayısı 4 ile tam bölünebildiğine göre A’nın alabileceği değerlerin toplamı kaçtır?`,`Son iki basamak A${sabit[1]} 4’ün katı olmalı ⇒ A ∈ {${L.join(', ')}}. Toplam <b>${v}</b>.`)}
});
})();
