// Matematik m24 — Sayma: Toplama-Çarpma Yolu, Permütasyon, Kombinasyon. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;const F=n=>n<=1?1:n*F(n-1);const Pm=(n,r)=>F(n)/F(n-r);const C=(n,r)=>r<0||r>n?0:Math.round(F(n)/(F(r)*F(n-r)));
TBILGI.push(
['m24','Ayrık iki işten biri m, diğeri n yolla yapılabiliyorsa bu işlerden biri [[m + n]] yolla yapılır (toplama yolu).',['m · n','mⁿ','m − n'],['m artı n']],
['m24','Bir iş art arda m ve n yolla yapılan iki aşamadan oluşuyorsa iş [[m · n]] yolla yapılır (çarpma yolu).',['m + n','m/n','nᵐ'],['m çarpı n']],
['m24','n! = 1 · 2 · 3 · … · [[n]] biçiminde tanımlanır.',['n − 1','2n','n²'],['n']],
['m24','0! = [[1]] olarak tanımlanır.',['0','tanımsız','−1'],['bir']],
['m24','n farklı nesnenin bir sıra hâlinde dizilişlerinin sayısı [[n!]]dir.',['n²','2ⁿ','n'],['n faktöriyel']],
['m24','n farklı nesneden r tanesinin sıralı seçimlerinin sayısı [[P(n, r) = n!/(n − r)!]]dir.',['n!/r!','n!/(r!(n − r)!)','nʳ'],['permütasyon']],
['m24','n farklı nesneden r tanesinin sırasız seçimlerinin sayısı [[C(n, r) = n!/(r!(n − r)!)]]dir.',['n!/(n − r)!','n!/r!','r!'],['kombinasyon']],
['m24','Permütasyonda [[sıra önemlidir]], kombinasyonda önemli değildir.',['sıra önemsizdir','tekrar zorunludur','seçim yapılmaz'],['sıralama dikkate alınır']],
['m24','C(n, r) = C(n, [[n − r]]) eşitliği vardır.',['r − n','n + r','r'],['n − r']],
['m24','C(n, 0) = C(n, n) = [[1]]dir.',['0','n','n!'],['bir']],
['m24','C(n, 1) = [[n]]dir.',['1','n!','n − 1'],['n']],
['m24','C(n, r) + C(n, r + 1) = [[C(n + 1, r + 1)]]dir (Pascal özdeşliği).',['C(n, r + 2)','C(n + 1, r)','C(2n, r)'],['C(n+1,r+1)']],
['m24','Tekrarlı elemanlar içeren n nesnenin dizilişi [[n!/(n₁! · n₂! · …)]] ile hesaplanır.',['n!·n₁!','n!/n₁','nⁿ'],['tekrarlı permütasyon']],
['m24','n farklı nesnenin bir çember etrafındaki dizilişleri [[(n − 1)!]] kadardır.',['n!','n!/2','(n + 1)!'],['dairesel permütasyon']],
['m24','Anahtarlık ya da kolye gibi ters çevrilebilen dairesel dizilişlerde sayı [[(n − 1)!/2]] olur.',['(n − 1)!','n!/2','n!'],['yarısı']],
['m24','Belirli nesnelerin yan yana olması istenirse bu nesneler [[tek bir nesne]] gibi düşünülür, sonra kendi aralarında sıralanır.',['ayrı ayrı','hiç','iki nesne'],['blok']],
['m24','Belirli nesnelerin yan yana olmaması isteniyorsa [[tümünden yan yana olanlar]] çıkarılır ya da boşluk yöntemi kullanılır.',['yan yana olanlar eklenir','sayı ikiye bölünür','faktöriyel alınmaz'],['tüm durumlardan çıkarma']],
['m24','n elemanlı kümenin r elemanlı alt kümelerinin sayısı [[C(n, r)]]dir.',['P(n, r)','2ⁿ','n!'],['kombinasyon']],
['m24','n elemanlı bir kümenin tüm alt kümelerinin sayısı [[2ⁿ]]dir.',['n²','n!','2n'],['iki üzeri n']],
['m24','Düzlemde herhangi üçü doğrusal olmayan n noktadan [[C(n, 2)]] doğru geçer.',['C(n, 3)','n²','P(n, 2)'],['ikili seçim']],
['m24','Herhangi üçü doğrusal olmayan n noktayla [[C(n, 3)]] üçgen çizilebilir.',['C(n, 2)','n³','P(n, 3)'],['üçlü seçim']],
['m24','n kenarlı bir çokgenin köşegen sayısı [[n(n − 3)/2]]dir.',['n(n − 1)/2','n(n − 2)','n²/2'],['köşegen formülü']],
['m24','Rakamları farklı sayılar oluşturulurken ilk basamağa [[0]] gelemez.',['1','9','5'],['sıfır']],
['m24','“En az bir” içeren sorularda çoğu zaman [[tümünden hiç olmayanlar çıkarılır]].',['hepsi toplanır','yalnız biri sayılır','çarpım alınmaz'],['tüm − hiç']],
['m24','Özdeş nesnelerin farklı kutulara dağıtılması [[ayraç (çubuk–yıldız)]] yöntemiyle sayılabilir.',['faktöriyel','dairesel permütasyon','Pascal üçgeni'],['çubuk yöntemi']],
['m24','n özdeş nesne r farklı kutuya her kutu boş kalabilecek şekilde [[C(n + r − 1, r − 1)]] yolla dağıtılır.',['C(n, r)','rⁿ','P(n, r)'],['ayraç formülü']],
['m24','Kare ızgarada A’dan B’ye yalnız sağa ve yukarı giden en kısa yolların sayısı [[tekrarlı permütasyon]] ile bulunur.',['dairesel permütasyon','toplama yolu','çember formülü'],['sağ–yukarı dizilişi']],
['m24','P(n, r) = C(n, r) · [[r!]]dir.',['n!','(n − r)!','r'],['r faktöriyel']]
);
TSORU.push(
['m24',5,'4 farklı tişört ve 3 farklı pantolonu olan Ece bir tişört ve bir pantolonu kaç farklı biçimde seçebilir?',['7','10','12','24','64'],2,'Çarpma yolu: 4 · 3 = 12.',12],
['m24',5,'C(8, 3) + P(5, 2) işleminin sonucu kaçtır?',['56','66','76','80','86'],2,'C(8, 3) = 56, P(5, 2) = 20 ⇒ 76.',76],
['m24',5,'KİTAP kelimesinin harfleri kullanılarak anlamlı ya da anlamsız 5 harfli kaç farklı kelime yazılabilir?',['24','60','100','120','720'],3,'5 farklı harf ⇒ 5! = 120.',120],
['m24',6,'{1, 2, 3, 4, 5, 6} rakamları kullanılarak rakamları farklı üç basamaklı kaç çift sayı yazılabilir?',['40','48','60','72','120'],2,'Birler 3 seçenek (2, 4, 6); diğerleri 5·4 ⇒ 3·20 = 60.',60],
['m24',6,'ANANAS kelimesinin harfleri kullanılarak 6 harfli kaç farklı kelime yazılabilir?',['30','45','60','90','120'],2,'6!/(3!·2!) = 720/12 = 60.',60],
['m24',6,'7 kişilik bir sınıftan 3 kişilik bir temsilci grubu kaç farklı biçimde seçilebilir?',['21','35','42','70','210'],1,'C(7, 3) = 35.',35],
['m24',7,'5 kişi yuvarlak bir masa etrafına kaç farklı biçimde oturabilir?',['12','24','60','120','240'],1,'(5 − 1)! = 24.',24],
['m24',7,'Düzlemde herhangi üçü doğrusal olmayan 9 nokta ile kaç farklı üçgen çizilebilir?',['36','56','72','84','504'],3,'C(9, 3) = 84.',84],
['m24',8,'4 kız ve 3 erkek öğrenci düz bir sıraya erkekler yan yana olmak koşuluyla kaç farklı biçimde dizilebilir?',['144','288','480','720','5040'],3,'Erkekler blok: 5! · 3! = 120 · 6 = 720.',720],
['m24',8,'6 kişilik bir gruptan bir başkan, bir yardımcı ve bir sekreter kaç farklı biçimde seçilebilir?',['20','60','120','216','720'],2,'Görevler farklı ⇒ P(6, 3) = 120.',120],
['m24',8,'5 matematik ve 4 fizik öğretmeni arasından en az 2’si fizik öğretmeni olan 3 kişilik bir komisyon kaç farklı biçimde kurulabilir?',['30','34','40','44','84'],1,'2 fizik + 1 matematik: 6·5 = 30; 3 fizik: 4 ⇒ 34.',34],
['m24',8,'Aşağıdaki kare ızgarada A noktasından B noktasına yalnız sağa ve yukarı hareket ederek kaç farklı en kısa yolla gidilebilir?'+izgara(4,3)+'',['20','28','35','42','70'],2,'4 sağ, 3 yukarı adım ⇒ 7!/(4!·3!) = 35.',35],
['m24',9,'Bir sekizgenin köşegenlerinin sayısı ile köşelerinden herhangi üçünün belirttiği üçgenlerin sayısının toplamı kaçtır?',['56','68','76','84','92'],2,'Köşegen 8·5/2 = 20, üçgen C(8, 3) = 56 ⇒ 76.',76],
['m24',9,'6 özdeş kalem 3 öğrenciye her öğrenci en az bir kalem alacak şekilde kaç farklı biçimde dağıtılabilir?',['6','10','15','20','28'],1,'Her birine önce 1 ver, kalan 3 kalem 3 kişiye: C(3 + 2, 2) = 10.',10],
['m24',9,'Rakamları birbirinden farklı dört basamaklı kaç doğal sayının rakamları soldan sağa doğru artan sıradadır?',['84','126','210','252','504'],1,'0 kullanılamaz (başa gelir); 1–9 arası 4 rakam seçilince sıralama tektir: C(9, 4) = 126.',126],
['m24',9,'C(n, 2) = 45 olduğuna göre P(n, 2) kaçtır?',['45','72','90','110','180'],2,'n(n − 1)/2 = 45 ⇒ n = 10 ⇒ P(10, 2) = 90.',90],
['m24',10,'MATEMATİK kelimesinin harfleri ile M harfleri yan yana olan kaç farklı 9 harfli kelime yazılabilir?',['5040','10080','20160','40320','90720'],1,'MM blok: 8 nesne; A ve T ikişer tane ⇒ 8!/(2!·2!) = 10080.',10080],
['m24',10,'5 kişi düz bir sıraya A ile B yan yana olmamak koşuluyla kaç farklı biçimde dizilebilir?',['48','60','72','96','120'],2,'Tümü 120; yan yana 4!·2 = 48 ⇒ 72.',72],
['m24',10,'Bir okul kantininde 4 çeşit tost ve 3 çeşit içecek vardır. Ali ya bir tost ya bir içecek ya da bir tost ile bir içecek alacaktır. Ali kaç farklı seçim yapabilir?',['7','12','16','19','24'],3,'Yalnız tost 4, yalnız içecek 3, ikisi 12 ⇒ 19.',19]
);
function izgara(m,n){const w=200,h=150,dx=150/m,dy=100/n;let s=`<svg viewBox="0 0 ${w} ${h}" style="max-width:240px;display:block;margin:6px auto">`;for(let i=0;i<=m;i++)s+=`<line x1="${25+i*dx}" y1="20" x2="${25+i*dx}" y2="120" stroke="#475569" stroke-width="1.5"/>`;for(let j=0;j<=n;j++)s+=`<line x1="25" y1="${20+j*dy}" x2="175" y2="${20+j*dy}" stroke="#475569" stroke-width="1.5"/>`;s+=`<circle cx="25" cy="120" r="4" fill="#1d4ed8"/><text x="10" y="138" font-size="13">A</text><circle cx="175" cy="20" r="4" fill="#dc2626"/><text x="180" y="18" font-size="13">B</text></svg>`;return s}
OZET.push(['m24','Sayma: Permütasyon ve Kombinasyon',[
 'Toplama yolu: ayrık seçenekler toplanır. Çarpma yolu: art arda aşamalar çarpılır.',
 'n! ; 0! = 1. n farklı nesnenin dizilişi n!.',
 'Permütasyon (sıra önemli): P(n, r) = n!/(n − r)!. Kombinasyon (sırasız): C(n, r) = n!/(r!(n − r)!).',
 'C(n, r) = C(n, n − r); Pascal: C(n, r) + C(n, r + 1) = C(n + 1, r + 1).',
 'Tekrarlı diziliş: n!/(n₁!n₂!…). Dairesel: (n − 1)!; ters çevrilebilir (kolye): (n − 1)!/2.',
 'Yan yana: blok yap, içini sırala. Yan yana olmasın: tümü − yan yana. En az bir: tümü − hiç.',
 'Geometri: doğru C(n, 2), üçgen C(n, 3), köşegen n(n − 3)/2. Özdeş nesne dağıtma: C(n + r − 1, r − 1).'],
 'Önce sıranın önemli olup olmadığına karar ver: görev, sıra, şifre → permütasyon; grup, komisyon → kombinasyon.',
 [[izgara(3,2),'3 sağ, 2 yukarı adım ⇒ 5!/(3!·2!) = 10 farklı en kısa yol']]]);
GEN.ekle({
 m24a:()=>{const a=R(2,8),b=R(2,7),c=P([0,0,R(2,5)]);const v=a*b*(c||1);return SN(v,[a+b+c,a*b+c,v+a,(a+b)*(c||2)].filter(x=>x!==v),'m24',1,`Bir öğrencinin ${a} farklı defteri, ${b} farklı kalemi${c?` ve ${c} farklı silgisi`:''} vardır. Her birinden birer tane kaç farklı biçimde seçebilir?`,`Çarpma yolu: ${a} · ${b}${c?' · '+c:''} = <b>${v}</b>.`)},
 m24b:()=>{const n=R(5,10),r=R(2,4),m=R(4,7),k=2;const v=C(n,r)+Pm(m,k);return SN(v,[C(n,r)+C(m,k),Pm(n,r)+Pm(m,k),C(n,r)*Pm(m,k)/10|0||v+1,v+2].filter(x=>x!==v),'m24',1,`C(${n}, ${r}) + P(${m}, ${k}) işleminin sonucu kaçtır?`,`C(${n}, ${r}) = ${C(n,r)}, P(${m}, ${k}) = ${Pm(m,k)} ⇒ <b>${v}</b>.`)},
 m24c:()=>{const W=P([['ELMA',[1,1,1,1]],['KALEM',[1,1,1,1,1]],['SINAV',[1,1,1,1,1]],['DEFTER',[1,2,1,1,1]],['KARTAL',[1,2,1,1,1]],['BALKAN',[1,2,1,1,1]],['ANKARA',[3,1,1,1]],['KELEBEK',[3,2,1,1]],['ÖĞRETMEN',[1,1,1,2,1,1,1]],['TEPETAŞ',[2,2,1,1,1]],['SESSİZ',[3,1,1,1]],['MERMER',[2,2,2]],['KİRAZ',[1,1,1,1,1]]]);const n=W[1].reduce((a,b)=>a+b,0);let v=F(n);W[1].forEach(c=>v/=F(c));return SN(v,[F(n),v*2,v/2|0||v+3,F(n-1)].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'m24',2,`${W[0]} kelimesinin harfleri kullanılarak ${n} harfli anlamlı ya da anlamsız kaç farklı kelime yazılabilir?`,`${n}!${W[1].filter(x=>x>1).map(x=>'/'+x+'!').join('')} = <b>${v}</b>.`)},
 m24d:()=>{const n=R(5,12),r=R(2,5);if(r>=n)return null;const v=C(n,r);return SN(v,[Pm(n,r),C(n,r-1),v+n,n*r].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'m24',1,`${n} kişilik bir gruptan ${r} kişilik bir ekip kaç farklı biçimde seçilebilir?`,`Sıra önemsiz ⇒ C(${n}, ${r}) = <b>${v}</b>.`)},
 m24e:()=>{const n=R(4,8);const v=F(n-1);return SN(v,[F(n),F(n-1)/2,F(n-2),v*2].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'m24',1,`${n} kişi yuvarlak bir masa etrafına kaç farklı biçimde oturabilir?`,`(${n} − 1)! = <b>${v}</b>.`)},
 m24f:()=>{const n=R(5,12),tip=P([2,3]);const v=C(n,tip);return SN(v,[tip===3?C(n,2):C(n,3),Pm(n,tip),v+n,n*(n-3)/2].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'m24',2,`Düzlemde herhangi üçü doğrusal olmayan ${n} nokta ile kaç farklı ${tip===2?'doğru':'üçgen'} çizilebilir?`,`C(${n}, ${tip}) = <b>${v}</b>.`)},
 m24g:()=>{const a=R(2,5),b=R(2,4);const v=F(a+1)*F(b);return SN(v,[F(a+b),F(a)*F(b),F(a+1),v*2].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m24',2,`${a} kız ve ${b} erkek öğrenci düz bir sıraya erkekler yan yana olmak koşuluyla kaç farklı biçimde dizilebilir?`,`Erkekler tek blok: ${a+1}! · ${b}! = ${F(a+1)} · ${F(b)} = <b>${v}</b>.`)},
 m24h:()=>{const m=R(3,7),f=R(3,6),k=3;const v=C(f,2)*C(m,1)+C(f,3);return SN(v,[C(f,2)*m,C(m+f,3),C(f,3),v+m].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'m24',3,`${m} matematik ve ${f} fizik öğretmeni arasından en az 2’si fizik öğretmeni olan 3 kişilik bir komisyon kaç farklı biçimde kurulabilir?`,`2 fizik + 1 matematik: ${C(f,2)}·${m} = ${C(f,2)*m}; 3 fizik: ${C(f,3)} ⇒ <b>${v}</b>.`)},
 m24i:()=>{const m=R(2,6),n=R(2,5);const v=C(m+n,m);return SN(v,[C(m+n,m)*2,F(m+n),m*n,C(m+n,m-1)].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'m24',2,`Aşağıdaki ${m}×${n} kare ızgarada A’dan B’ye yalnız sağa ve yukarı hareket ederek kaç farklı en kısa yolla gidilebilir?${izgara(m,n)}`,`${m} sağ, ${n} yukarı adım ⇒ ${m+n}!/(${m}!·${n}!) = <b>${v}</b>.`)},
 m24j:()=>{const n=R(5,12),r=R(2,5),en=P([0,1]);// identical items n to r people, each at least 'en'
  const nn=en?n-r:n;if(nn<0)return null;const v=C(nn+r-1,r-1);return SN(v,[C(n,r),C(n+r-1,r),v+1,r**Math.min(n,4)].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'m24',3,`${n} özdeş bilye ${r} farklı kutuya ${en?'her kutuda en az bir bilye olacak':'boş kutu kalabilecek'} şekilde kaç farklı biçimde dağıtılabilir?`,`${en?`Önce her kutuya 1 bilye; kalan ${nn} bilye: `:''}C(${nn} + ${r-1}, ${r-1}) = <b>${v}</b>.`)},
 m24k:()=>{const n=R(5,8);const v=F(n)-2*F(n-1);return SN(v,[F(n),2*F(n-1),F(n)-F(n-1),v+n].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'m24',3,`${n} kişi düz bir sıraya A ile B yan yana olmamak koşuluyla kaç farklı biçimde dizilebilir?`,`Tümü ${n}! = ${F(n)}; A–B yan yana ${n-1}!·2 = ${2*F(n-1)} ⇒ <b>${v}</b>.`)},
 m24l:()=>{const d=R(5,9),k=P([3,4]);const set=Array.from({length:d},(_,i)=>i+1);const ev=set.filter(x=>x%2===0).length;// three digit, distinct, even, from {1..d}
  if(k!==3)return null;const v=ev*(d-1)*(d-2);return SN(v,[d*(d-1)*(d-2),ev*d*d,v/2,(d-ev)*(d-1)*(d-2)].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'m24',2,`{${set.join(', ')}} kümesinin elemanları kullanılarak rakamları farklı üç basamaklı kaç çift sayı yazılabilir?`,`Birler basamağı ${ev} seçenek; kalan iki basamak ${d-1}·${d-2} ⇒ <b>${v}</b>.`)}
});
})();
