// Matematik m28 — Algoritma ve Bilişim. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr,gcd}=GENH;const kod=l=>`<div style="font-family:monospace;background:#f1f5f9;border-left:4px solid #1d4ed8;padding:8px 10px;margin:8px 0;white-space:pre-line;font-size:14px">${l.join('\n')}</div>`;
TBILGI.push(
['m28','Bir problemi çözmek için izlenecek adımların sıralı ve açık biçimde yazılmasına [[algoritma]] denir.',['akış hızı','değişken','veri tabanı'],['algoritma']],
['m28','Algoritmanın adımları [[sonlu]] sayıda olmalıdır.',['sonsuz','rastgele','belirsiz'],['sınırlı']],
['m28','Algoritmanın her adımı [[açık ve kesin]] olmalıdır; farklı yorumlara yol açmamalıdır.',['belirsiz','isteğe bağlı','gizli'],['net']],
['m28','Algoritmaların şekillerle gösterilmesine [[akış şeması]] denir.',['tablo','histogram','küme şeması'],['akış diyagramı']],
['m28','Akış şemasında karar (koşul) adımı [[eşkenar dörtgen]] ile gösterilir.',['dikdörtgen','elips','paralelkenar'],['baklava dilimi']],
['m28','Akış şemasında işlem adımları [[dikdörtgen]] ile gösterilir.',['eşkenar dörtgen','daire','üçgen'],['dikdörtgen']],
['m28','Akış şemasında başla ve bitir adımları [[elips (oval)]] ile gösterilir.',['dikdörtgen','eşkenar dörtgen','yamuk'],['oval']],
['m28','Akış şemasında veri girişi ve çıktı genellikle [[paralelkenar]] ile gösterilir.',['eşkenar dörtgen','elips','daire'],['eğik dörtgen']],
['m28','Değeri program çalışırken değişebilen, veri saklayan isimlere [[değişken]] denir.',['sabit','döngü','koşul'],['değişken']],
['m28','x ← x + 1 ifadesi x’in değerini [[1 artırır]].',['1 azaltır','sıfırlar','iki katına çıkarır'],['bir artırır']],
['m28','Belirli adımların bir koşul sağlanana kadar tekrar edilmesine [[döngü]] denir.',['karar','değişken','girdi'],['tekrar yapısı']],
['m28','“Eğer … ise … değilse …” yapısına [[koşul (karar) yapısı]] denir.',['döngü','atama','girdi'],['seçim yapısı']],
['m28','Bir algoritmada bir sayının çift olup olmadığı, 2’ye bölümünden kalanın [[0]] olmasıyla anlaşılır.',['1','2','sayının kendisi'],['sıfır']],
['m28','a mod b ifadesi a’nın b’ye bölümünden kalan [[kalanı]] verir.',['bölümü','çarpımı','toplamı'],['kalan']],
['m28','Sayma değişkeni döngünün kaç kez çalıştığını [[tutar]].',['siler','yazdırmaz','değiştirmez'],['sayar']],
['m28','Toplam değişkenine başlangıçta genellikle [[0]] değeri verilir.',['1','10','−1'],['sıfır']],
['m28','Çarpım değişkenine başlangıçta genellikle [[1]] değeri verilir.',['0','2','−1'],['bir']],
['m28','Bilgisayarlar verileri [[ikilik (binary)]] sayı sisteminde saklar.',['onluk','sekizlik','altmışlık'],['iki tabanında']],
['m28','İkilik sistemde yalnız [[0 ve 1]] rakamları kullanılır.',['0–9','1 ve 2','0, 1 ve 2'],['iki rakam']],
['m28','(1011)₂ sayısının onluk karşılığı [[11]]dir.',['9','13','1011'],['on bir']],
['m28','En küçük veri birimi olan ve 0 ya da 1 değeri alan birime [[bit]] denir.',['bayt','piksel','kilobayt'],['bit']],
['m28','8 bitlik veri birimine [[bayt]] denir.',['bit','kilobit','nibble değil'],['byte']],
['m28','Euclid (Öklid) algoritması iki sayının [[EBOB’unu]] bulmak için kullanılır.',['EKOK’unu','toplamını','karekökünü'],['en büyük ortak bölenini']],
['m28','Sıralı bir listede aranan elemanı ortadan bölerek arama yöntemine [[ikili arama]] denir.',['doğrusal arama','kabarcık sıralama','rastgele arama'],['ikili arama']],
['m28','Bir listede baştan sona tek tek arama yapmaya [[doğrusal (sıralı) arama]] denir.',['ikili arama','yarılama','hızlı sıralama'],['sıralı arama']],
['m28','Bir algoritmanın sonsuz döngüye girmemesi için döngü koşulunun bir noktada [[sağlanmaması (sona ermesi)]] gerekir.',['hep sağlanması','yazdırılması','sıfır olması'],['bitmesi']],
['m28','Problemi daha küçük ve yönetilebilir parçalara ayırmaya [[ayrıştırma]] denir.',['soyutlama','örüntü tanıma','şifreleme'],['parçalama']],
['m28','Gereksiz ayrıntıları ayıklayıp önemli olana odaklanmaya [[soyutlama]] denir.',['ayrıştırma','döngü','değişken'],['özünü alma']],
['m28','Benzer problemlerdeki ortak yapıları fark etmeye [[örüntü tanıma]] denir.',['soyutlama','ayrıştırma','atama'],['kalıp bulma']],
['m28','Algoritmanın doğruluğu farklı girdilerle [[test edilerek]] sınanır.',['silinerek','yazdırılmadan','gizlenerek'],['denenerek']]
);
TSORU.push(
['m28',5,'Aşağıdaki algoritma çalıştırıldığında yazdırılan değer kaçtır?'+kod(['1. a ← 5, b ← 3','2. a ← a + b','3. b ← a − b','4. a ← a − b','5. a·10 + b değerini yaz']),['35','53','58','85','83'],0,'a = 8; b = 8 − 3 = 5; a = 8 − 5 = 3 ⇒ a ile b yer değiştirdi: 3·10 + 5 = 35.',35],
['m28',5,'(110101)₂ sayısının onluk sistemdeki karşılığı kaçtır?',['49','51','53','55','57'],2,'32 + 16 + 4 + 1 = 53.',53],
['m28',5,'Akış şemasında “Sayı çift mi?” sorusu hangi şekil içinde gösterilir?',['Elips','Dikdörtgen','Eşkenar dörtgen','Paralelkenar','Daire'],2,'Karar adımları eşkenar dörtgenle gösterilir.'],
['m28',6,'Aşağıdaki algoritma çalıştırıldığında yazdırılan değer kaçtır?'+kod(['1. T ← 0, i ← 1','2. i ≤ 10 olduğu sürece:','     T ← T + i','     i ← i + 2','3. T’yi yaz']),['20','25','30','45','55'],1,'T = 1 + 3 + 5 + 7 + 9 = 25.',25],
['m28',6,'25 sayısının ikilik sistemdeki yazılışı hangisidir?',['(10011)₂','(11001)₂','(11010)₂','(10101)₂','(11100)₂'],1,'25 = 16 + 8 + 1 ⇒ (11001)₂.'],
['m28',6,'Aşağıdaki algoritmada girdi olarak 84 ve 60 verildiğinde yazdırılan değer kaçtır?'+kod(['1. a ve b’yi al','2. b ≠ 0 olduğu sürece:','     k ← a mod b','     a ← b','     b ← k','3. a’yı yaz']),['4','6','12','24','420'],2,'Öklid algoritması EBOB verir: (84, 60) → (60, 24) → (24, 12) → (12, 0) ⇒ 12.',12],
['m28',7,'Aşağıdaki algoritma çalıştırıldığında yazdırılan değer kaçtır?'+kod(['1. Ç ← 1, n ← 1','2. n ≤ 5 olduğu sürece:','     Ç ← Ç · n','     n ← n + 1','3. Ç’yi yaz']),['15','24','60','120','720'],3,'Ç = 1·2·3·4·5 = 120.',120],
['m28',7,'Aşağıdaki algoritmada girdi olarak 3528 verilmiştir. Yazdırılan değer kaçtır?'+kod(['1. n’yi al, T ← 0','2. n > 0 olduğu sürece:','     T ← T + (n mod 10)','     n ← (n − n mod 10)/10','3. T’yi yaz']),['15','17','18','20','8253'],2,'Rakamlar toplamı: 3 + 5 + 2 + 8 = 18.',18],
['m28',8,'Aşağıdaki algoritma çalıştırıldığında döngü kaç kez çalışır?'+kod(['1. x ← 100, s ← 0','2. x > 1 olduğu sürece:','     x ← x/2','     s ← s + 1','3. s’yi yaz']),['5','6','7','8','50'],2,'100 → 50 → 25 → 12,5 → 6,25 → 3,125 → 1,5625 → 0,78… ⇒ 7 kez.',7],
['m28',8,'Sıralı 64 elemanlı bir listede ikili arama ile bir eleman aranıyor. En kötü durumda en çok kaç karşılaştırma yapılır?',['6','7','8','32','64'],1,'Her adımda liste yarıya iner: 64, 32, 16, 8, 4, 2, 1 ⇒ en çok 7 karşılaştırma.',7],
['m28',8,'Aşağıdaki algoritmada girdi 6 olduğunda yazdırılan değer kaçtır?'+kod(['1. n’yi al, a ← 0, b ← 1','2. n kez tekrarla:','     c ← a + b','     a ← b','     b ← c','3. a’yı yaz']),['5','8','13','21','6'],1,'(a, b): (0,1) → (1,1) → (1,2) → (2,3) → (3,5) → (5,8) → (8,13) ⇒ a = 8.',8],
['m28',8,'Aşağıdaki algoritma 1’den 50’ye kadar olan sayılar için çalıştırıldığında S değeri kaç olur?'+kod(['1. S ← 0','2. k = 1, 2, …, 50 için:','     Eğer k mod 3 = 0 ve k mod 2 = 1 ise S ← S + 1','3. S’yi yaz']),['8','9','16','17','25'],0,'3’ün katı olan tek sayılar: 3, 9, 15, 21, 27, 33, 39, 45 ⇒ 8.',8],
['m28',9,'Aşağıdaki algoritmada girdi 2026 olduğunda yazdırılan değer kaçtır?'+kod(['1. n’yi al, s ← 0','2. n ≠ 1 olduğu sürece:','     Eğer n çift ise n ← n/2','     Değilse n ← 3n + 1','     s ← s + 1','3. Eğer s > 50 ise “UZUN” değilse s yaz']),['UZUN','12','112','40','26'],0,'2026’dan başlayan dizi 112 adımda 1’e ulaşır. s = 112 > 50 olduğundan sayı değil “UZUN” yazılır.'],
['m28',9,'(1011)₂ + (111)₂ toplamının ikilik sistemdeki sonucu hangisidir?',['(10010)₂','(10000)₂','(10110)₂','(1122)₂','(11010)₂'],0,'11 + 7 = 18 = 16 + 2 ⇒ (10010)₂.'],
['m28',9,'Aşağıdaki algoritma çalıştırıldığında yazdırılan sayıların toplamı kaçtır?'+kod(['1. k ← 1','2. k ≤ 20 olduğu sürece:','     Eğer 20 mod k = 0 ise k’yi yaz','     k ← k + 1']),['20','36','40','42','50'],3,'20’nin bölenleri yazdırılır: 1 + 2 + 4 + 5 + 10 + 20 = 42.',42],
['m28',9,'5 bitlik ikilik sayılarla en çok kaç farklı değer gösterilebilir?',['5','10','25','31','32'],4,'2⁵ = 32 farklı değer (0’dan 31’e kadar).',32],
['m28',10,'Aşağıdaki algoritmada x’e 7 değeri girildiğinde yazdırılan değer kaçtır?'+kod(['1. x’i al, y ← 0','2. x ≥ 1 olduğu sürece:','     Eğer x tek ise y ← y + x','     x ← x − 1','3. y²’yi yaz']),['16','64','144','256','784'],3,'Tek sayılar 7 + 5 + 3 + 1 = 16 ⇒ 16² = 256.',256],
['m28',10,'Bir algoritma, [1, 1000] aralığından tutulan bir sayıyı “büyük/küçük” cevaplarıyla ikili arama yaparak bulmaktadır. Sayıyı kesinlikle bulmak için en az kaç soru sorulmalıdır?',['9','10','11','100','500'],1,'2¹⁰ = 1024 ≥ 1000 olduğundan 10 soru yeter, 2⁹ = 512 yetmez.',10],
['m28',10,'Aşağıdaki algoritma bir n doğal sayısı için çalıştırıldığında “EVET” yazdırıyor. Buna göre n aşağıdakilerden hangisi olabilir?'+kod(['1. n’yi al, b ← 0','2. k = 1’den n’ye kadar:','     Eğer n mod k = 0 ise b ← b + 1','3. Eğer b = 2 ise “EVET” yaz']),['1','9','15','21','23'],4,'b, n’nin pozitif bölen sayısıdır; b = 2 ise n asaldır. Seçeneklerde asal olan 23’tür.']
);
OZET.push(['m28','Algoritma ve Bilişim',[
 'Algoritma: sonlu, açık, sıralı adımlar. Akış şeması: elips başla/bitir, dikdörtgen işlem, eşkenar dörtgen karar, paralelkenar giriş/çıkış.',
 'Değişken ve atama: x ← x + 1 gibi. Toplam değişkeni 0, çarpım değişkeni 1 ile başlar.',
 'Yapılar: sıralı, koşul (eğer–değilse), döngü (koşul sağlandığı sürece / n kez).',
 'Algoritma izleme: değişkenleri tabloya yazıp her adımda güncelle.',
 'mod: bölümden kalan. Çiftlik n mod 2 = 0; son rakam n mod 10.',
 'İkilik sistem: basamak değerleri 1, 2, 4, 8, 16, … n bit ile 2ⁿ değer. 8 bit = 1 bayt.',
 'Öklid algoritması EBOB verir; ikili arama sıralı listede her adımda yarıya indirir (2ᵏ ≥ n ⇒ k adım).',
 'Bilgi işlemsel düşünme: ayrıştırma, örüntü tanıma, soyutlama, algoritma tasarımı.'],
 'Döngü sorularında koşulun ne zaman bozulduğunu dikkatle izle; son adımı eksik ya da fazla sayma.',
 [[SK.tablo(['Adım','i','T'],[['başlangıç','1','0'],['1. tur','3','1'],['2. tur','5','4'],['3. tur','7','9']]),'Algoritma izleme tablosu örneği']]]);
const bin=n=>n.toString(2);
GEN.ekle({
 m28a:()=>{const n=R(9,120);return SN(n,[n+1,n-1,n+2,parseInt(bin(n).split('').reverse().join(''),2)].filter((x,i,a)=>x!==n&&a.indexOf(x)===i),'m28',1,`(${bin(n)})₂ sayısının onluk sistemdeki karşılığı kaçtır?`,`Basamak değerleri toplanır: ${bin(n).split('').map((d,i,ar)=>d==='1'?2**(ar.length-1-i):0).filter(x=>x).join(' + ')} = <b>${n}</b>.`)},
 m28b:()=>{const n=R(9,120);const d=`(${bin(n)})₂`;return S(d,[`(${bin(n+1)})₂`,`(${bin(n-1)})₂`,`(${bin(n).split('').reverse().join('')})₂`,`(${bin(n^2)})₂`].filter((x,i,a)=>x!==d&&a.indexOf(x)===i),'m28',1,`${n} sayısının ikilik sistemdeki yazılışı hangisidir?`,`${n} = ${bin(n).split('').map((x,i,ar)=>x==='1'?2**(ar.length-1-i):0).filter(x=>x).join(' + ')} ⇒ <b>${d}</b>.`)},
 m28c:()=>{const a=R(1,4),L=R(8,30),st=P([1,2,3]);let T=0;for(let i=a;i<=L;i+=st)T+=i;return SN(T,[T+L,T-a,T+st,T*2].filter((x,i,ar)=>x!==T&&ar.indexOf(x)===i),'m28',2,`Aşağıdaki algoritma çalıştırıldığında yazdırılan değer kaçtır?${kod([`1. T ← 0, i ← ${a}`,`2. i ≤ ${L} olduğu sürece:`,'     T ← T + i',`     i ← i + ${st}`,'3. T’yi yaz'])}`,`T = ${(()=>{let l=[];for(let i=a;i<=L;i+=st)l.push(i);return l.join(' + ')})()} = <b>${T}</b>.`)},
 m28d:()=>{const g=R(2,15),x=R(2,12),y=R(2,12);if(gcd(x,y)!==1||x===y)return null;const a=g*Math.max(x,y),b=g*Math.min(x,y);return SN(g,[a*b/g,g*2,Math.abs(a-b)===g?g+1:Math.abs(a-b),b].filter((v,i,ar)=>v!==g&&ar.indexOf(v)===i),'m28',2,`Aşağıdaki algoritmada girdi olarak ${a} ve ${b} verildiğinde yazdırılan değer kaçtır?${kod(['1. a ve b’yi al','2. b ≠ 0 olduğu sürece:','     k ← a mod b','     a ← b','     b ← k','3. a’yı yaz'])}`,`Öklid algoritması EBOB(${a}, ${b}) verir ⇒ <b>${g}</b>.`)},
 m28e:()=>{const s=R(1,3),n=R(4,7);let c=1;for(let i=s;i<=n;i++)c*=i;return SN(c,[c/n,c*(n+1),c+n,(n*(n+1))/2].filter((x,i,a)=>x!==c&&a.indexOf(x)===i),'m28',2,`Aşağıdaki algoritma çalıştırıldığında yazdırılan değer kaçtır?${kod([`1. Ç ← 1, n ← ${s}`,`2. n ≤ ${n} olduğu sürece:`,'     Ç ← Ç · n','     n ← n + 1','3. Ç’yi yaz'])}`,`Ç = ${Array.from({length:n-s+1},(_,i)=>s+i).join('·')} = <b>${c}</b>.`)},
 m28f:()=>{const n=R(1000,99999);const T=String(n).split('').reduce((a,b)=>a+ +b,0);return SN(T,[T+1,T-1,String(n).length,+String(n).split('').reverse().join('')].filter((x,i,a)=>x!==T&&a.indexOf(x)===i),'m28',2,`Aşağıdaki algoritmada girdi olarak ${n} verilmiştir. Yazdırılan değer kaçtır?${kod(['1. n’yi al, T ← 0','2. n > 0 olduğu sürece:','     T ← T + (n mod 10)','     n ← (n − n mod 10)/10','3. T’yi yaz'])}`,`Algoritma rakamlar toplamını bulur: <b>${T}</b>.`)},
 m28g:()=>{const x0=R(20,500),d=P([2,3]);let x=x0,s=0;while(x>1){x/=d;s++}return SN(s,[s+1,s-1,Math.floor(x0/d),s+2].filter((v,i,a)=>v!==s&&v>0&&a.indexOf(v)===i),'m28',3,`Aşağıdaki algoritma çalıştırıldığında yazdırılan değer kaçtır?${kod([`1. x ← ${x0}, s ← 0`,'2. x > 1 olduğu sürece:',`     x ← x/${d}`,'     s ← s + 1','3. s’yi yaz'])}`,`${d}${'<sup>'+(s-1)+'</sup>'} < ${x0} ≤ ${d}${'<sup>'+s+'</sup>'} olduğundan döngü <b>${s}</b> kez çalışır.`)},
 m28h:()=>{const N=P([16,32,64,100,128,200,256,500,1000]);let k=0;while(2**k<N)k++;const v=N===2**k?k+1:k;return SN(v,[v-1,v+1,N/2,Math.round(Math.sqrt(N))].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'m28',3,`Sıralı ${N} elemanlı bir listede ikili arama ile bir eleman aranıyor. En kötü durumda en çok kaç karşılaştırma yapılır?`,`Her karşılaştırma listeyi yarıya indirir; ${N===2**k?`${N} = 2${'<sup>'+k+'</sup>'} ⇒ ${k} + 1`:`2${'<sup>'+(k-1)+'</sup>'} < ${N} < 2${'<sup>'+k+'</sup>'} ⇒ ${k}`} = <b>${v}</b>.`)},
 m28i:()=>{const n=R(4,10);let a=0,b=1;for(let i=0;i<n;i++){const c=a+b;a=b;b=c}return SN(a,[b,a+1,b-a===a?a+2:b-a,n].filter((x,i,ar)=>x!==a&&ar.indexOf(x)===i),'m28',3,`Aşağıdaki algoritmada girdi ${n} olduğunda yazdırılan değer kaçtır?${kod(['1. n’yi al, a ← 0, b ← 1','2. n kez tekrarla:','     c ← a + b','     a ← b','     b ← c','3. a’yı yaz'])}`,`Fibonacci dizisi: ${(()=>{let l=[],x=0,y=1;for(let i=0;i<=n;i++){l.push(x);const z=x+y;x=y;y=z}return l.join(', ')})()} ⇒ <b>${a}</b>.`)},
 m28j:()=>{const N=P([30,40,50,60,100]),m=P([3,4,5,7]),tek=P([0,1]);let s=0;for(let k=1;k<=N;k++)if(k%m===0&&k%2===tek)s++;return SN(s,[Math.floor(N/m),s+1,s-1,Math.floor(N/m)-s===s?s+2:Math.floor(N/m)-s].filter((x,i,a)=>x!==s&&x>=0&&a.indexOf(x)===i),'m28',2,`Aşağıdaki algoritma çalıştırıldığında S değeri kaç olur?${kod(['1. S ← 0',`2. k = 1, 2, …, ${N} için:`,`     Eğer k mod ${m} = 0 ve k mod 2 = ${tek} ise S ← S + 1`,'3. S’yi yaz'])}`,`${m}’in katı olan ${tek?'tek':'çift'} sayılar sayılır ⇒ <b>${s}</b>.`.replace(/(\d)’in/,'$1 sayısının'))},
 m28k:()=>{const a=R(5,40),b=R(3,30);const s=a+b;const d=`(${bin(s)})₂`;return S(d,[`(${bin(s+1)})₂`,`(${bin(s-1)})₂`,`(${bin(a|b)})₂`,`(${bin(s+2)})₂`].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i),'m28',2,`(${bin(a)})₂ + (${bin(b)})₂ toplamının ikilik sistemdeki sonucu hangisidir?`,`${a} + ${b} = ${s} ⇒ <b>${d}</b>.`)},
 m28l:()=>{const n=R(12,60);let y=0;for(let k=1;k<=n;k++)if(n%k===0)y+=k;return SN(y,[y-n,y+1,n+1,y-1].filter((x,i,a)=>x!==y&&a.indexOf(x)===i),'m28',3,`Aşağıdaki algoritma çalıştırıldığında yazdırılan sayıların toplamı kaçtır?${kod(['1. k ← 1',`2. k ≤ ${n} olduğu sürece:`,`     Eğer ${n} mod k = 0 ise k’yi yaz`,'     k ← k + 1'])}`,`${n}’in pozitif bölenleri yazdırılır; toplamları <b>${y}</b>.`.replace(/(\d+)’in/,'$1 sayısının'))}
});
})();
