// Matematik m3 — Asal Çarpanlar, Bölenler, EBOB ve EKOK. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,gcd,lcm}=GENH;
TBILGI.push(
['m3','Bir doğal sayıyı asal sayıların çarpımı biçiminde yazmaya [[asal çarpanlara ayırma]] denir.',['çözümleme','bölünebilme','sadeleştirme'],['asal çarpanlara ayırmak']],
['m3','Her doğal sayının asal çarpanlara ayrılışı [[tektir]].',['birden fazladır','belirsizdir','sonsuz sayıdadır'],['tek türlüdür']],
['m3','A = aᵐ · bⁿ · cᵏ (a, b, c farklı asal) ise A’nın pozitif bölen sayısı [[(m+1)(n+1)(k+1)]]dir.',['m·n·k','m+n+k','(m+n+k)+1'],['(m+1)·(n+1)·(k+1)']],
['m3','Bir sayının tam sayı bölenlerinin sayısı, pozitif bölen sayısının [[2 katıdır]].',['yarısıdır','karesidir','1 fazlasıdır'],['iki katıdır']],
['m3','Asal olmayan pozitif bölen sayısı, pozitif bölen sayısından [[asal bölen sayısı]] çıkarılarak bulunur.',['1','2','bölenler toplamı'],['asal çarpan sayısı']],
['m3','A = 2³ · 3² sayısının pozitif bölenlerinin toplamı (1 + 2 + 4 + 8)·(1 + 3 + [[9]]) çarpımıyla bulunur.',['6','27','3'],['dokuz']],
['m3','Pozitif bölen sayısı tek olan doğal sayılar [[tam kare]] sayılardır.',['asal','çift','tam küp'],['kare']],
['m3','Tek pozitif bölen sayısını bulmak için asal çarpanlardan [[2]] çıkarılarak hesap yapılır.',['3','5','en büyük asal'],['iki']],
['m3','İki ya da daha fazla sayıyı birlikte bölen en büyük sayıya [[EBOB]] (en büyük ortak bölen) denir.',['EKOK','asal çarpan','bölüm'],['en büyük ortak bölen']],
['m3','İki ya da daha fazla sayının ortak katlarının en küçüğüne [[EKOK]] (en küçük ortak kat) denir.',['EBOB','bölen','kalan'],['en küçük ortak kat']],
['m3','Asal çarpanlara ayrılmış sayılarda EBOB, ortak asal çarpanların [[en küçük üslüleri]] çarpılarak bulunur.',['en büyük üslüleri','tüm çarpanları','toplamları'],['küçük üslü olanları']],
['m3','Asal çarpanlara ayrılmış sayılarda EKOK, tüm asal çarpanların [[en büyük üslüleri]] çarpılarak bulunur.',['en küçük üslüleri','yalnız ortak olanları','farkları'],['büyük üslü olanları']],
['m3','İki pozitif tam sayı için EBOB(a, b) · EKOK(a, b) = [[a · b]] eşitliği vardır.',['a + b','a / b','(a · b)²'],['a·b']],
['m3','Aralarında asal iki sayının EBOB’u [[1]]dir.',['0','sayıların çarpımı','sayıların toplamı'],['bir']],
['m3','Aralarında asal iki sayının EKOK’u, sayıların [[çarpımına]] eşittir.',['toplamına','farkına','EBOB’una'],['çarpımı']],
['m3','EBOB, verilen sayıların en küçüğünden [[büyük olamaz]].',['küçük olamaz','her zaman büyüktür','iki katıdır'],['fazla olamaz']],
['m3','EKOK, verilen sayıların en büyüğünden [[küçük olamaz]].',['büyük olamaz','her zaman küçüktür','yarısıdır'],['az olamaz']],
['m3','Bir sayı diğerini bölüyorsa EBOB küçük sayıya, EKOK [[büyük sayıya]] eşittir.',['küçük sayıya','çarpıma','toplama'],['büyük olana']],
['m3','EBOB(a, b) = d ise a = d·x ve b = d·y yazılır; burada x ile y [[aralarında asaldır]].',['eşittir','ardışıktır','çifttir'],['aralarında asal']],
['m3','Bir alanı en az sayıda eş kare parçaya bölmek için kare kenarı [[EBOB]] ile bulunur.',['EKOK','toplam','çarpım'],['en büyük ortak bölen']],
['m3','Dikdörtgen fayanslarla en küçük kareyi oluşturmak için kare kenarı [[EKOK]] ile bulunur.',['EBOB','fark','bölüm'],['en küçük ortak kat']],
['m3','Farklı aralıklarla tekrar eden olayların yeniden aynı anda olması [[EKOK]] ile hesaplanır.',['EBOB','fark','bölen sayısı'],['en küçük ortak kat']],
['m3','Farklı miktarlardaki sıvılar karıştırılmadan en az sayıda eş kaba konulacaksa kap hacmi [[EBOB]] olur.',['EKOK','toplam miktar','en küçük miktar'],['en büyük ortak bölen']],
['m3','Kapalı bir şeklin çevresine eşit aralıklarla dikilen ağaç sayısı, çevre / [[aralık]] ile bulunur.',['aralık + 1','2','alan'],['ara uzaklık']],
['m3','Açık bir yol boyunca iki uç dâhil eşit aralıkla dikilen ağaç sayısı, uzunluk / aralık + [[1]]dir.',['2','0','aralık'],['bir']],
['m3','Bir sayı a, b ve c ile bölündüğünde hep aynı kalanı veriyorsa sayı = EKOK(a, b, c)·k + [[kalan]] biçimindedir.',['bölüm','EBOB','1'],['ortak kalan']],
['m3','Kalanlar bölenlerden aynı miktar eksikse sayı = EKOK·k − [[eksik miktar]] biçimindedir.',['EBOB','bölüm','1 fazlası'],['fark']],
['m3','Kesirlerin EBOB’u = paylarının EBOB’u / paydalarının [[EKOK’u]].',['EBOB’u','çarpımı','toplamı'],['en küçük ortak katı']],
['m3','Kesirlerin EKOK’u = paylarının EKOK’u / paydalarının [[EBOB’u]].',['EKOK’u','toplamı','çarpımı'],['en büyük ortak böleni']],
['m3','Ardışık iki sayma sayısı her zaman [[aralarında asaldır]].',['eşittir','çifttir','asaldır'],['aralarında asal']],
['m3','1 sayısının pozitif bölen sayısı [[1]]dir.',['0','2','sonsuz'],['bir']],
['m3','Asal bir sayının pozitif bölen sayısı her zaman [[2]]dir.',['1','3','asal sayının kendisi'],['iki']],
['m3','p asal sayısının n. kuvveti olan pⁿ sayısının pozitif bölen sayısı [[n + 1]]dir.',['n','2n','n − 1'],['n+1']],
['m3','Bir sayının pozitif bölenlerinin çarpımı A ise ve bölen sayısı B ise çarpım [[A^(B/2)]] biçimindedir (A sayının kendisidir).',['A·B','A^B','B^A'],['sayının bölen sayısının yarısı kadar kuvveti']],
['m3','EBOB ve EKOK problemlerinde “en az”, “en büyük kap”, “en büyük kare” ifadeleri genellikle [[EBOB]]u işaret eder.',['EKOK’u','toplamı','farkı'],['en büyük ortak böleni']]
);
TSORU.push(
['m3',5,'360 sayısının kaç tane pozitif böleni vardır?',['18','20','22','24','28'],3,'360 = 2³ · 3² · 5 ⇒ (3 + 1)(2 + 1)(1 + 1) = 4 · 3 · 2 = 24.',24],
['m3',5,'EBOB(48, 72) + EKOK(48, 72) toplamı kaçtır?',['120','144','168','192','216'],2,'48 = 2⁴·3, 72 = 2³·3². EBOB = 2³·3 = 24, EKOK = 2⁴·3² = 144. Toplam 168.',168],
['m3',5,'İki pozitif tam sayının çarpımı 540, en büyük ortak böleni 6’dır. Bu sayıların en küçük ortak katı kaçtır?',['45','60','90','108','135'],2,'EBOB · EKOK = sayıların çarpımı ⇒ 6 · EKOK = 540 ⇒ EKOK = 90.',90],
['m3',6,'72 sayısının kaç tane tam sayı böleni vardır?',['12','18','20','24','36'],3,'72 = 2³ · 3² ⇒ pozitif bölen sayısı 4 · 3 = 12. Tam sayı bölenleri negatifleriyle birlikte 2 · 12 = 24.',24],
['m3',6,'Kenar uzunlukları 18 m ve 30 m olan dikdörtgen biçimindeki bir bahçenin kenarlarına, köşelere de birer ağaç gelmek şartıyla eşit aralıklarla ağaç dikilecektir. En az kaç ağaç gerekir?',['12','14','16','18','20'],2,'Aralık en büyük olmalı: EBOB(18, 30) = 6 m. Kapalı şekil ⇒ ağaç sayısı = çevre / aralık = 96 / 6 = 16.',16],
['m3',6,'Bir duraktan A hattı otobüsleri 12 dakikada bir, B hattı otobüsleri 18 dakikada bir kalkmaktadır. İki hattın otobüsleri saat 08.00’de birlikte kalktığına göre ilk kez yeniden birlikte saat kaçta kalkarlar?',['08.24','08.30','08.36','08.48','09.12'],2,'EKOK(12, 18) = 36 dakika ⇒ 08.00 + 36 dk = 08.36.'],
['m3',7,'Boyutları 12 cm, 18 cm ve 30 cm olan dikdörtgenler prizması biçimindeki özdeş tuğlalar aynı yönde dizilerek içi dolu en küçük küp yapılacaktır. Kaç tuğla gerekir?',['450','600','720','900','1080'],3,'Küpün kenarı EKOK(12, 18, 30) = 180 cm. Tuğla sayısı = (180/12)·(180/18)·(180/30) = 15 · 10 · 6 = 900.',900],
['m3',7,'84 sayısının asal olmayan kaç tane pozitif böleni vardır?',['8','9','10','11','12'],1,'84 = 2² · 3 · 7 ⇒ pozitif bölen sayısı 3·2·2 = 12. Asal bölenler 2, 3, 7 ⇒ 12 − 3 = 9.',9],
['m3',8,'a ve b pozitif tam sayılardır.<br>EBOB(a, b) = 8<br>EKOK(a, b) = 240<br>olduğuna göre a + b toplamının alabileceği en küçük değer kaçtır?',['88','104','128','136','248'],0,'a = 8x, b = 8y, x ile y aralarında asal ve x·y = 240/8 = 30. Çiftler: (1, 30) ⇒ 248; (2, 15) ⇒ 136; (3, 10) ⇒ 104; (5, 6) ⇒ 88. En küçük 88.',88],
['m3',8,'6, 8 ve 10 ile bölündüğünde her seferinde 3 kalanını veren üç basamaklı en küçük doğal sayı kaçtır?',['103','113','123','243','363'],2,'Sayı − 3, EKOK(6, 8, 10) = 120’nin katı ⇒ sayı = 120k + 3. Üç basamaklı en küçük: 123.',123],
['m3',8,'a ve b pozitif tam sayılar olmak üzere 2<sup>a</sup> · 3<sup>b</sup> sayısının 12 tane pozitif böleni vardır ve bu sayı 18 ile tam bölünmektedir. Bu sayının alabileceği en küçük değer kaçtır?',['72','108','144','288','486'],0,'(a + 1)(b + 1) = 12 ve 18 = 2·3² ⇒ a ≥ 1, b ≥ 2. Uygun çiftler: (a, b) = (3, 2) ⇒ 72; (2, 3) ⇒ 108; (1, 5) ⇒ 486. En küçük 72.',72],
['m3',8,'36 sayısının pozitif bölenlerinin toplamı kaçtır?',['55','78','91','96','108'],2,'36 = 2² · 3² ⇒ (1 + 2 + 4)(1 + 3 + 9) = 7 · 13 = 91.',91],
['m3',8,'Bir manav 120 elma, 150 armut ve 210 portakalı türleri karıştırmadan ve hiç meyve artmayacak şekilde eşit sayıda meyve alan poşetlere koyacaktır. En az kaç poşet kullanılır?',['12','14','16','18','24'],2,'Poşet başına meyve en çok olmalı: EBOB(120, 150, 210) = 30. Poşet sayısı 4 + 5 + 7 = 16.',16],
['m3',9,'Üç ışıktan biri 6 saniyede, biri 10 saniyede, diğeri 15 saniyede bir yanmaktadır. Üçü aynı anda yandıktan sonraki 5 dakika içinde üçü birlikte kaç kez daha yanar?',['5','6','8','10','12'],3,'EKOK(6, 10, 15) = 30 saniye. 5 dakika = 300 saniye ⇒ 300 / 30 = 10 kez.',10],
['m3',9,'60 ile 90’ın ortak katı olan üç basamaklı kaç doğal sayı vardır?',['4','5','6','8','10'],1,'EKOK(60, 90) = 180. Üç basamaklı katlar: 180, 360, 540, 720, 900 ⇒ 5 tane.',5],
['m3',9,'a ve b pozitif tam sayılardır.<br>EBOB(a, b) = 12<br>a + b = 96<br>koşullarını sağlayan kaç farklı (a, b) sıralı ikilisi vardır?',['2','3','4','6','8'],2,'a = 12x, b = 12y ⇒ x + y = 8, x ile y aralarında asal: (1, 7), (3, 5), (5, 3), (7, 1) ⇒ 4.',4],
['m3',10,'720 sayısının tek olan kaç pozitif böleni vardır?',['4','6','8','10','30'],1,'720 = 2⁴ · 3² · 5. Tek bölenlerde 2 bulunmaz ⇒ (2 + 1)(1 + 1) = 6.',6],
['m3',10,'Pozitif bölen sayısı 15 olan en küçük doğal sayı kaçtır?',['144','324','400','576','16384'],0,'15 = 15 ⇒ p¹⁴ = 2¹⁴ = 16384; 15 = 3 · 5 ⇒ p⁴·q² ⇒ en küçük 2⁴·3² = 144. En küçük değer 144.',144]
);
OZET.push(['m3','Asal Çarpanlar, Bölenler, EBOB ve EKOK',[
 'Asal çarpanlara ayırma tektir. A = aᵐ·bⁿ·cᵏ ⇒ pozitif bölen sayısı (m+1)(n+1)(k+1); tam sayı bölen sayısı bunun 2 katı.',
 'Asal olmayan bölen = pozitif bölen − asal bölen sayısı. Tek bölenler için 2’nin üssü yok sayılır. Bölen sayısı tek ⇒ tam kare.',
 'Bölenler toplamı: 2³·3² için (1+2+4+8)(1+3+9).',
 'EBOB: ortak asal çarpanların en küçük üslüleri; EKOK: tüm asal çarpanların en büyük üslüleri.',
 'EBOB·EKOK = a·b. Aralarında asal ⇒ EBOB = 1, EKOK = a·b. EBOB(a, b) = d ⇒ a = dx, b = dy (x, y aralarında asal).',
 'Problem türleri: eş kareye bölme, bidon/poşet, ağaç dikme → EBOB; fayansla kare, tuğlayla küp, birlikte kalkma/yanma → EKOK.',
 'Ağaç: kapalı şekil ⇒ çevre / aralık; açık yol ⇒ uzunluk / aralık + 1.',
 'Ortak kalan: sayı = EKOK·k + kalan; eksik kalan: sayı = EKOK·k − eksik.'],
 '“En büyük kap / en büyük kare / en az parça” EBOB; “en küçük kare / ilk kez birlikte” EKOK sorusudur.',
 [[SK.tablo(['Soru tipi','Kullanılan'],[['Eş kare parçalara bölme','EBOB'],['Karıştırmadan kaplara doldurma','EBOB'],['Ağaç dikme (en az ağaç)','EBOB'],['Fayanslarla en küçük kare','EKOK'],['Tuğlalarla en küçük küp','EKOK'],['Birlikte kalkma / yanma','EKOK']]),'EBOB mu, EKOK mu?']]]);
const bolSay=n=>{let c=0;for(let i=1;i*i<=n;i++)if(n%i===0)c+=i*i===n?1:2;return c};
const asalSay=n=>{let c=0;for(let p=2;p<=n;p++)if(n%p===0){c++;while(n%p===0)n/=p}return c};
GEN.ekle({
 m3a:()=>{const n=P([2,3])**R(1,4)*P([3,5,7])**R(1,2)*P([1,5,7,11]);const v=bolSay(n);return SN(v,[v+2,v-2,2*v,v+1],'m3',1,`${n} sayısının kaç tane pozitif böleni vardır?`,`Asal çarpanlarına ayrılır ve üslerin birer fazlası çarpılır: <b>${v}</b>.`)},
 m3b:()=>{const n=P([2,4,8,16])*P([3,9,27])*P([1,5,7]);const v=2*bolSay(n);return SN(v,[v/2,v+2,v-2,v/2+1],'m3',2,`${n} sayısının kaç tane tam sayı böleni vardır?`,`Pozitif bölen sayısı ${v/2}; negatif bölenler de sayılınca <b>${v}</b>.`)},
 m3c:()=>{const n=P([2,4,8])*P([3,9])*P([5,7,25]);const v=bolSay(n)-asalSay(n);return SN(v,[bolSay(n),v-1,v+1,asalSay(n)],'m3',2,`${n} sayısının asal olmayan kaç pozitif böleni vardır?`,`Pozitif bölen sayısı ${bolSay(n)}, asal bölen sayısı ${asalSay(n)} ⇒ <b>${v}</b>.`)},
 m3d:()=>{const g=R(2,12),x=R(2,9),y=R(2,9);if(gcd(x,y)!==1||x===y)return null;const a=g*x,b=g*y;const L=lcm(a,b);return SN(g+L,[g*L,L-g,a+b,L],'m3',1,`EBOB(${a}, ${b}) + EKOK(${a}, ${b}) toplamı kaçtır?`,`EBOB = ${g}, EKOK = ${L} ⇒ <b>${g+L}</b>.`)},
 m3e:()=>{const g=R(2,12),x=R(2,9),y=R(2,9);if(gcd(x,y)!==1||x===y)return null;const L=g*x*y;return SN(L,[g*x*y*g,L/2,g*(x+y),L+g],'m3',1,`İki pozitif tam sayının çarpımı ${g*g*x*y}, en büyük ortak böleni ${g}’dir. Bu sayıların en küçük ortak katı kaçtır?`,`EBOB · EKOK = çarpım ⇒ EKOK = ${g*g*x*y}/${g} = <b>${L}</b>.`)},
 m3f:()=>{const g=R(2,6),x=R(2,7),y=R(2,7);if(gcd(x,y)!==1||x===y)return null;const a=g*x,b=g*y;const v=2*(a+b)/g;return SN(v,[v-1,v+2,a*b/(g*g),v/2],'m3',2,`Kenarları ${a} m ve ${b} m olan dikdörtgen biçimindeki bir arazinin kenarlarına, köşelere de birer ağaç gelecek şekilde eşit aralıklarla ağaç dikilecektir. En az kaç ağaç gerekir?`,`Aralık = EBOB(${a}, ${b}) = ${g} m. Çevre ${2*(a+b)} m ⇒ ağaç sayısı ${2*(a+b)}/${g} = <b>${v}</b>.`)},
 m3g:()=>{const a=P([8,10,12,15,20]),b=P([12,18,24,30,45]);if(a===b)return null;const L=lcm(a,b);const s=R(7,10),dk=R(0,3)*10;const t=s*60+dk+L;const sa=`${String(Math.floor(t/60)).padStart(2,'0')}.${String(t%60).padStart(2,'0')}`;const yan=x=>{const tt=s*60+dk+x;return `${String(Math.floor(tt/60)).padStart(2,'0')}.${String(tt%60).padStart(2,'0')}`};return S(sa,[yan(a*b),yan(gcd(a,b)),yan(L+a),yan(L/2)].filter((v,i,ar)=>v!==sa&&ar.indexOf(v)===i).concat([yan(L+b),yan(L+5),yan(L+15)]).filter(v=>v!==sa).slice(0,4),'m3',2,`Bir terminalden A otobüsleri ${a} dakikada bir, B otobüsleri ${b} dakikada bir kalkmaktadır. İki otobüs saat ${String(s).padStart(2,'0')}.${String(dk).padStart(2,'0')}’da birlikte kalktığına göre ilk kez yeniden birlikte saat kaçta kalkarlar?`,`EKOK(${a}, ${b}) = ${L} dakika sonra ⇒ <b>${sa}</b>.`)},
 m3h:()=>{const k=R(2,5);const a=P([4,6,8,9,10]),b=P([6,10,12,15]);if(a===b)return null;const L=lcm(a,b);const n=Math.ceil((100-k)/L);const v=L*n+k;return SN(v,[v+L,L+k,v-L>0?v-L:v+2*L,v+1],'m3',2,`${a} ve ${b} ile bölündüğünde her seferinde ${k} kalanını veren üç basamaklı en küçük doğal sayı kaçtır?`,`Sayı − ${k}, EKOK(${a}, ${b}) = ${L}’nin katıdır ⇒ sayı = ${L}k + ${k}. Üç basamaklı en küçük: <b>${v}</b>.`)},
 m3i:()=>{const g=R(10,40),x=R(2,6),y=R(2,6),z=R(2,6);if(gcd(gcd(x,y),z)!==1)return null;const v=x+y+z;return SN(v,[g,v+1,x*y*z,v-1],'m3',2,`${g*x} litre ayçiçek yağı, ${g*y} litre zeytinyağı ve ${g*z} litre mısırözü yağı birbirine karıştırılmadan, hiç yağ artmayacak biçimde eşit hacimli şişelere doldurulacaktır. En az kaç şişe gerekir?`,`Şişe hacmi en büyük olmalı: EBOB = ${g*gcd(gcd(x,y),z)} L. Şişe sayısı ${x} + ${y} + ${z} = <b>${v}</b>.`)},
 m3j:()=>{const a=P([2,3]),b=P([4,6,8,9,10,12]);const t=R(3,8);const A=P([4,6,8]),B=P([6,10,12,15]);if(A===B)return null;const L=lcm(A,B);const sure=L*R(4,12);const v=sure/L;return SN(v,[v+1,v-1,sure/A,sure/B],'m3',3,`İki lambadan biri ${A} saniyede bir, diğeri ${B} saniyede bir yanıp sönmektedir. İki lamba aynı anda yandıktan sonraki ${sure} saniye içinde birlikte kaç kez daha yanar?`,`EKOK(${A}, ${B}) = ${L} s. ${sure}/${L} = <b>${v}</b> kez.`)},
 m3k:()=>{const p=R(1,4),q=R(1,3),r=R(0,2);const n=2**p*3**q*5**r;const v=(q+1)*(r+1);return SN(v,[bolSay(n),v+1,(p+1)*(q+1),v*2],'m3',3,`${n} sayısının tek olan kaç pozitif böleni vardır?`,`${n} = 2<sup>${p}</sup>·3<sup>${q}</sup>${r?'·5<sup>'+r+'</sup>':''}. Tek bölenlerde 2 bulunmaz ⇒ <b>${v}</b>.`)},
 m3l:()=>{const p=P([[2,2],[2,3],[3,2],[2,4],[4,2],[3,3]]);const n=4**0*(2**p[0])*(3**p[1]);const v=(2**(p[0]+1)-1)*((3**(p[1]+1)-1)/2);return SN(v,[v-n,v+1,n*2,(p[0]+1)*(p[1]+1)],'m3',3,`${n} sayısının pozitif bölenlerinin toplamı kaçtır?`,`${n} = 2<sup>${p[0]}</sup>·3<sup>${p[1]}</sup> ⇒ (1 + 2 + … + 2<sup>${p[0]}</sup>)(1 + 3 + … + 3<sup>${p[1]}</sup>) = ${2**(p[0]+1)-1}·${(3**(p[1]+1)-1)/2} = <b>${v}</b>.`)}
});
})();
