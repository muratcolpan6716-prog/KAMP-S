// Matematik m16 — Önermeler ve Mantık. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt}=GENH;
TBILGI.push(
['m16','Doğru ya da yanlış kesin bir hüküm bildiren ifadelere [[önerme]] denir.',['soru','ünlem','fonksiyon'],['önerme']],
['m16','“Bugün hava güzel mi?” cümlesi bir hüküm bildirmediği için [[önerme değildir]].',['doğru önermedir','yanlış önermedir','bileşik önermedir'],['önerme sayılmaz']],
['m16','Doğru önermenin doğruluk değeri 1, yanlış önermenin doğruluk değeri [[0]]dır.',['1','−1','2'],['sıfır']],
['m16','Bir p önermesinin olumsuzu p′ ile gösterilir ve doğruluk değeri p’nin [[tersidir]].',['aynısıdır','iki katıdır','sıfırdır'],['tersi']],
['m16','(p′)′ ≡ [[p]] (çift olumsuzlama kuralı).',['p′','0','1'],['p önermesi']],
['m16','“p ve q” bileşik önermesi p ∧ q ile gösterilir; yalnız [[her ikisi de doğru]] olduğunda doğrudur.',['biri doğru','ikisi de yanlış','biri yanlış'],['p ve q doğru']],
['m16','“p veya q” bileşik önermesi p ∨ q ile gösterilir; yalnız [[ikisi de yanlış]] olduğunda yanlıştır.',['ikisi de doğru','biri doğru','p doğru'],['p ve q yanlış']],
['m16','p ⇒ q koşullu önermesi yalnız p doğru ve q [[yanlış]] olduğunda yanlıştır.',['doğru','belirsiz','olumsuz'],['0']],
['m16','p ⇔ q iki yönlü koşullu önermesi p ile q’nun doğruluk değerleri [[aynı]] olduğunda doğrudur.',['farklı','sıfır','olumsuz'],['eşit']],
['m16','p ⇒ q ≡ [[p′ ∨ q]] denkliği koşullu önermeyi veya bağlacıyla yazar.',['p ∨ q′','p ∧ q′','p′ ∧ q'],['p′∨q']],
['m16','(p ⇒ q)′ ≡ [[p ∧ q′]]dür.',['p′ ∧ q','p′ ∨ q','q ⇒ p'],['p ve q′']],
['m16','De Morgan kuralına göre (p ∧ q)′ ≡ [[p′ ∨ q′]]dür.',['p′ ∧ q′','p ∨ q','p ∧ q′'],['p′∨q′']],
['m16','De Morgan kuralına göre (p ∨ q)′ ≡ [[p′ ∧ q′]]dür.',['p′ ∨ q′','p ∧ q','p ∨ q′'],['p′∧q′']],
['m16','p ∨ p′ ≡ [[1]]dir; bu bir totolojidir.',['0','p','p′'],['doğru']],
['m16','p ∧ p′ ≡ [[0]]dır; bu bir çelişkidir.',['1','p','p′'],['yanlış']],
['m16','Bileşenlerin her değeri için doğru olan bileşik önermeye [[totoloji]] denir.',['çelişki','koşullu önerme','açık önerme'],['totoloji']],
['m16','Bileşenlerin her değeri için yanlış olan bileşik önermeye [[çelişki]] denir.',['totoloji','denklik','niceleyici'],['çelişki']],
['m16','p ∨ 1 ≡ 1 ve p ∧ 0 ≡ [[0]]dır.',['1','p','p′'],['yanlış']],
['m16','p ∧ 1 ≡ [[p]] ve p ∨ 0 ≡ p’dir.',['1','0','p′'],['p']],
['m16','p ⇒ q önermesinin karşıtı [[q ⇒ p]]dir.',['p′ ⇒ q′','q′ ⇒ p′','p ⇒ q′'],['q ise p']],
['m16','p ⇒ q önermesinin tersi [[p′ ⇒ q′]]dür.',['q ⇒ p','q′ ⇒ p′','p ⇒ q′'],['p′ ise q′']],
['m16','p ⇒ q önermesinin karşıt tersi [[q′ ⇒ p′]] olup önermeye denktir.',['q ⇒ p','p′ ⇒ q′','p ∧ q'],['q′ ise p′']],
['m16','Bir koşullu önermenin karşıtı ile tersi birbirine [[denktir]].',['zıttır','eşit değildir','çelişkidir'],['denk']],
['m16','n tane basit önermeden oluşan bileşik önermenin doğruluk tablosunda [[2ⁿ]] satır bulunur.',['n²','2n','n!'],['2 üzeri n']],
['m16','“Her” ya da “bütün” anlamına gelen niceleyici [[∀]] ile gösterilir.',['∃','∈','⇒'],['evrensel niceleyici']],
['m16','“Bazı” ya da “en az bir” anlamına gelen niceleyici [[∃]] ile gösterilir.',['∀','∉','⇔'],['varlıksal niceleyici']],
['m16','(∀x, p(x))′ ≡ [[∃x, p′(x)]] biçiminde olumsuzlanır.',['∀x, p′(x)','∃x, p(x)','∀x, p(x)'],['en az bir x için p′(x)']],
['m16','(∃x, p(x))′ ≡ [[∀x, p′(x)]] biçiminde olumsuzlanır.',['∃x, p′(x)','∀x, p(x)','∃x, p(x)'],['her x için p′(x)']],
['m16','“Bazı öğrenciler gözlüklüdür.” önermesinin olumsuzu “[[Hiçbir öğrenci gözlüklü değildir.]]”',['Bazı öğrenciler gözlüklü değildir.','Bütün öğrenciler gözlüklüdür.','Öğrenciler gözlüklüdür.'],['Hiçbir öğrenci gözlüklü değildir.']],
['m16','İçinde değişken bulunan ve değişkenin değerine göre doğru ya da yanlış olan ifadelere [[açık önerme]] denir.',['totoloji','çelişki','niceleyici'],['açık önerme']],
['m16','[(p ⇒ q) ∧ p] ⇒ q önermesi bir [[totolojidir]] ve doğrudan çıkarım kuralını ifade eder.',['çelişkidir','açık önermedir','olumsuzdur'],['totoloji']],
['m16','Bir önermenin yanlış olduğunu göstermek için tek bir [[karşı örnek]] yeterlidir.',['doğru örnek','tanım','totoloji'],['karşıt örnek']]
);
TSORU.push(
['m16',5,'p ≡ 1 ve q ≡ 0 olduğuna göre aşağıdaki önermelerden hangisinin doğruluk değeri 1’dir?',['p ∧ q','p ⇒ q','q ⇒ p','p′ ∨ q','p ⇔ q'],2,'q ⇒ p: 0 ⇒ 1 = 1. Diğerleri: p ∧ q = 0, p ⇒ q = 1 ⇒ 0 = 0, p′ ∨ q = 0 ∨ 0 = 0, p ⇔ q = 0.'],
['m16',5,'“Bazı öğrenciler gözlüklüdür.” önermesinin olumsuzu aşağıdakilerden hangisidir?',['Bazı öğrenciler gözlüklü değildir.','Bütün öğrenciler gözlüklüdür.','Hiçbir öğrenci gözlüklü değildir.','Gözlüklüler öğrencidir.','Bütün gözlüklüler öğrenci değildir.'],2,'“En az bir” ifadesinin olumsuzu “hiçbiri”dir: Hiçbir öğrenci gözlüklü değildir.'],
['m16',5,'“∀x ∈ R, x² ≥ 0” önermesinin olumsuzu aşağıdakilerden hangisidir?',['∀x ∈ R, x² < 0','∃x ∈ R, x² < 0','∃x ∈ R, x² ≥ 0','∀x ∈ R, x² ≤ 0','∃x ∈ R, x² > 0'],1,'∀ ↔ ∃ değişir ve iç önerme olumsuzlanır: ∃x ∈ R, x² < 0.'],
['m16',6,'p ⇒ q koşullu önermesinin karşıt tersi aşağıdakilerden hangisidir?',['q ⇒ p','p′ ⇒ q′','q′ ⇒ p′','p ⇒ q′','q ⇒ p′'],2,'Karşıt ters: q′ ⇒ p′ (önermeye denktir).'],
['m16',6,'(p ∨ q)′ önermesinin denki aşağıdakilerden hangisidir?',['p′ ∨ q′','p′ ∧ q′','p ∧ q','p′ ∨ q','p ∧ q′'],1,'De Morgan: (p ∨ q)′ ≡ p′ ∧ q′.'],
['m16',6,'Aşağıdakilerden hangisi bir totolojidir?',['p ∧ p′','p ⇒ p′','p ∨ p′','p ⇔ p′','p ∧ 0'],2,'p ∨ p′ her durumda 1’dir.'],
['m16',7,'p ⇒ q önermesi yanlış olduğuna göre (p ∧ q′) ⇒ q önermesinin doğruluk değeri nedir?',['1','0','p’ye bağlıdır','q’ya bağlıdır','Belirlenemez'],1,'p ⇒ q ≡ 0 ⇒ p ≡ 1, q ≡ 0. p ∧ q′ = 1 ∧ 1 = 1; 1 ⇒ 0 ≡ 0.'],
['m16',7,'p, q ve r önermelerinden oluşan bir bileşik önermenin doğruluk tablosunda kaç satır vardır?',['3','6','8','9','16'],2,'2³ = 8 satır.',8],
['m16',8,'p ⇒ (q ∧ r) önermesi yanlış olduğuna göre aşağıdakilerden hangisi <u>kesinlikle</u> doğrudur?',['q ≡ 1','r ≡ 1','p ∨ q ≡ 1','q ∧ r ≡ 1','p ≡ 0'],2,'Koşullu önerme yanlış ⇒ p ≡ 1 ve q ∧ r ≡ 0. p ≡ 1 olduğundan p ∨ q ≡ 1 kesindir; q ve r tek tek belirlenemez.'],
['m16',8,'Aşağıdaki önermelerden hangisi doğrudur?',['∃x ∈ N, x + 3 = 1','∀x ∈ R, x² > 0','∃x ∈ Z, x² = 2','∀x ∈ Z, 2x çift sayıdır','∀x ∈ R, √(x²) = x'],3,'Her tam sayının 2 katı çifttir. x² > 0 için x = 0 karşı örnektir; √(x²) = |x| olduğundan son önerme negatiflerde yanlıştır.'],
['m16',8,'p ⇔ q ≡ 1 ve p ∨ q ≡ 1 olduğuna göre aşağıdakilerden hangisinin doğruluk değeri 0’dır?',['p ∧ q','p ⇒ q','p′ ∨ q','p ∧ q′','q ⇒ p'],3,'Değerler aynı ve en az biri doğru ⇒ p ≡ q ≡ 1. p ∧ q′ = 1 ∧ 0 = 0.'],
['m16',8,'(p ∧ q) ∨ (p ∧ q′) önermesinin en sade biçimi hangisidir?',['p','q','p ∧ q','1','0'],0,'p ∧ (q ∨ q′) = p ∧ 1 = p.'],
['m16',9,'(p ⇒ q)′ önermesinin denki aşağıdakilerden hangisidir?',['p′ ⇒ q′','p ∧ q′','p′ ∧ q','p′ ∨ q','q ⇒ p'],1,'p ⇒ q ≡ p′ ∨ q ⇒ olumsuzu (p′ ∨ q)′ ≡ p ∧ q′.'],
['m16',9,'“Her asal sayı tektir.” önermesi ile ilgili aşağıdakilerden hangisi doğrudur?',['Önerme doğrudur.','Olumsuzu “Hiçbir asal sayı tek değildir.” olup doğrudur.','Olumsuzu “Tek olmayan en az bir asal sayı vardır.” olup doğrudur.','Olumsuzu “Bütün asal sayılar çifttir.” olup doğrudur.','Önerme ve olumsuzu aynı anda doğrudur.'],2,'2 asal ve çifttir; önerme yanlıştır. Olumsuzu “En az bir asal sayı tek değildir.” ve doğrudur.'],
['m16',9,'p, q, r ve s önermelerinin oluşturduğu doğruluk tablosunun kaç satırında p ∧ q ≡ 1 olur?',['2','4','6','8','16'],1,'16 satırın p ≡ q ≡ 1 olduğu satırlarda r ve s serbest ⇒ 2² = 4.',4],
['m16',9,'x tam sayı olmak üzere p: “x > 3”, q: “x ≤ 8” açık önermeleri veriliyor. p ∧ q önermesini doğru yapan kaç x değeri vardır?',['4','5','6','8','Sonsuz'],1,'3 < x ≤ 8 ⇒ 4, 5, 6, 7, 8: 5 değer.',5],
['m16',9,'“Bir sayı 6 ile bölünüyorsa 3 ile bölünür.” önermesinin karşıtı ile ilgili aşağıdakilerden hangisi doğrudur?',['Karşıtı “3 ile bölünmüyorsa 6 ile bölünmez.” olup doğrudur.','Karşıtı “3 ile bölünüyorsa 6 ile bölünür.” olup yanlıştır.','Karşıtı “6 ile bölünmüyorsa 3 ile bölünmez.” olup doğrudur.','Karşıtı önermenin kendisine denktir.','Karşıtı bir totolojidir.'],1,'p ⇒ q’nun karşıtı q ⇒ p: “3 ile bölünüyorsa 6 ile bölünür.” 9 karşı örnektir; yanlıştır.'],
['m16',10,'Aşağıdaki önermelerden hangisi bir totolojidir?',['(p ⇒ q) ⇒ p','[(p ⇒ q) ∧ p] ⇒ q','(p ∨ q) ⇒ p','p ⇒ (p ∧ q)','(p ⇒ q) ⇒ q'],1,'Doğrudan çıkarım kuralı: [(p ⇒ q) ∧ p] ⇒ q her durumda 1’dir. Diğerleri bazı değerlerde 0 olur.'],
['m16',10,'p ⇒ q ≡ 0 olduğuna göre (p ∨ r) ⇒ (q ∧ r) önermesi için aşağıdakilerden hangisi doğrudur?',['Her zaman 0’dır.','Her zaman 1’dir.','r ≡ 1 ise 1’dir.','r ≡ 0 ise 1’dir.','p ⇔ r ile aynıdır.'],0,'p ≡ 1, q ≡ 0 ⇒ p ∨ r ≡ 1 ve q ∧ r ≡ 0 ⇒ 1 ⇒ 0 ≡ 0, r ne olursa olsun.']
);
OZET.push(['m16','Önermeler ve Mantık',[
 'Önerme: doğru (1) ya da yanlış (0) kesin hüküm. Olumsuz p′; (p′)′ ≡ p.',
 'Bağlaçlar: ∧ (ikisi de 1 ise 1), ∨ (ikisi de 0 ise 0), ⇒ (yalnız 1 ⇒ 0 yanlış), ⇔ (değerler aynıysa 1).',
 'Denklikler: p ⇒ q ≡ p′ ∨ q; (p ⇒ q)′ ≡ p ∧ q′; De Morgan: (p ∧ q)′ ≡ p′ ∨ q′, (p ∨ q)′ ≡ p′ ∧ q′.',
 'Sabitler: p ∨ 1 ≡ 1, p ∧ 0 ≡ 0, p ∧ 1 ≡ p, p ∨ 0 ≡ p; p ∨ p′ ≡ 1 (totoloji), p ∧ p′ ≡ 0 (çelişki).',
 'Koşullunun türevleri: karşıt q ⇒ p, ters p′ ⇒ q′, karşıt ters q′ ⇒ p′ (önermeye denk).',
 'Niceleyiciler: ∀ (her), ∃ (en az bir). Olumsuzlamada ∀ ↔ ∃ ve iç önerme olumsuzlanır.',
 'Doğruluk tablosu 2ⁿ satır. Yanlışlığı göstermek için tek karşı örnek yeter.'],
 'p ⇒ q yanlış verilirse hemen p ≡ 1, q ≡ 0 yaz; soru buradan çözülür.',
 [[SK.tablo(['p','q','p ∧ q','p ∨ q','p ⇒ q','p ⇔ q'],[['1','1','1','1','1','1'],['1','0','0','1','0','0'],['0','1','0','1','1','0'],['0','0','0','0','1','1']]),'Temel doğruluk tablosu']]]);
// Doğruluk değeri üreticisi
const ifadeler=[['p ∧ q',(p,q)=>p&&q],['p ∨ q',(p,q)=>p||q],['p ⇒ q',(p,q)=>!p||q],['q ⇒ p',(p,q)=>!q||p],['p ⇔ q',(p,q)=>p===q],['p′ ∨ q',(p,q)=>!p||q],['p ∧ q′',(p,q)=>p&&!q],['p′ ∧ q',(p,q)=>!p&&q],['p′ ∧ q′',(p,q)=>!p&&!q],['(p ∨ q)′',(p,q)=>!(p||q)],['(p ∧ q)′',(p,q)=>!(p&&q)],['p′ ⇒ q',(p,q)=>p||q],['q′ ⇒ p′',(p,q)=>q||!p],['p ⇔ q′',(p,q)=>p!==q]];
const FN={'p′ ∧ q′':(p,q)=>!p&&!q,'p′ ∨ q′':(p,q)=>!p||!q,'p ∧ q′':(p,q)=>p&&!q,'p′ ∨ q':(p,q)=>!p||q,'p ∨ q':(p,q)=>p||q,'p ∧ q':(p,q)=>p&&q,'p′ ∧ q':(p,q)=>!p&&q,'p ⇒ q':(p,q)=>!p||q,'q ⇒ p':(p,q)=>!q||p,'p′ ⇒ q′':(p,q)=>p||!q,'q′ ⇒ p′':(p,q)=>q||!p,'q ⇒ p′':(p,q)=>!q||!p,'p′ ⇒ q':(p,q)=>p||q,'q′ ⇒ p':(p,q)=>q||p,'p ⇒ q′':(p,q)=>!p||!q};
const tt=e=>[[1,1],[1,0],[0,1],[0,0]].map(([a,b])=>+!!FN[e](!!a,!!b)).join('');
GEN.ekle({
 m16a:()=>{const p=!!R(0,1),q=!!R(0,1);const hedef=!!R(0,1);const D=ifadeler.filter(x=>x[1](p,q)===hedef),Y=ifadeler.filter(x=>x[1](p,q)!==hedef);if(!D.length||Y.length<4)return null;const d=P(D);const y=[];const yk=Y.slice().sort(()=>Math.random()-.5);for(const x of yk){if(y.length<4)y.push(x[0])}return S(d[0],y,'m16',1,`p ≡ ${+p} ve q ≡ ${+q} olduğuna göre aşağıdaki önermelerden hangisinin doğruluk değeri ${+hedef}’${hedef?'dir':'dır'}?`,`Değerler yerine yazılır: ${d[0]} ≡ ${+hedef}. Diğer seçeneklerin değeri ${+!hedef}’dır.`)},
 m16b:()=>{const n=R(2,6);return SN(2**n,[2*n,n*n,2**(n-1),2**n+1],'m16',1,`${n} farklı basit önermeden oluşan bir bileşik önermenin doğruluk tablosunda kaç satır bulunur?`,`Her önerme 2 değer alır ⇒ 2<sup>${n}</sup> = <b>${2**n}</b>.`)},
 m16c:()=>{const a=R(-5,3),b=R(a+2,a+9);const t=P(['<','≤']),u=P(['<','≤']);let n=0;for(let x=a-1;x<=b+1;x++){if((t==='<'?x>a:x>=a)&&(u==='<'?x<b:x<=b))n++}return SN(n,[n+1,n-1,b-a,n+2],'m16',2,`x tam sayı olmak üzere p: “x ${t==='<'?'>':'≥'} ${fmt(a)}”, q: “x ${u} ${b}” açık önermeleri veriliyor. p ∧ q önermesini doğru yapan kaç x değeri vardır?`,`İki koşul birlikte: ${fmt(a)} ${t} x ${u} ${b} ⇒ <b>${n}</b> tam sayı.`)},
 m16d:()=>{const n=R(3,6),k=R(1,n-1);const v=2**(n-k);return SN(v,[2**k,2**n,v*2,n-k],'m16',2,`${n} farklı önermenin oluşturduğu doğruluk tablosunun kaç satırında ilk ${k} önermenin hepsi doğrudur?`,`İlk ${k} önerme 1’e sabitlenir, kalan ${n-k} önerme serbest ⇒ 2<sup>${n-k}</sup> = <b>${v}</b>.`)},
 m16e:()=>{const L=[['p ⇒ q','q′ ⇒ p′','karşıt tersi'],['p ⇒ q','q ⇒ p','karşıtı'],['p ⇒ q','p′ ⇒ q′','tersi'],['p′ ⇒ q','q′ ⇒ p','karşıt tersi'],['p ⇒ q′','q ⇒ p′','karşıt tersi'],['p′ ⇒ q′','q ⇒ p','karşıt tersi'],['p ⇒ q′','q′ ⇒ p','karşıtı']];const x=P(L);const tum=['q ⇒ p','p′ ⇒ q′','q′ ⇒ p′','p ⇒ q′','q ⇒ p′','p′ ⇒ q','q′ ⇒ p','p ∧ q′'].filter(t=>t!==x[1]&&t!==x[0]&&(x[2]==='karşıt tersi'?tt(t)!==tt(x[1]):true));return S(x[1],tum.sort(()=>Math.random()-.5).slice(0,4),'m16',2,`${x[0]} koşullu önermesinin ${x[2]} aşağıdakilerden hangisidir?`,`${x[2]==='karşıtı'?'Karşıt: hipotez ile hüküm yer değiştirir':x[2]==='tersi'?'Ters: hipotez ve hüküm olumsuzlanır':'Karşıt ters: yer değiştirir ve olumsuzlanır'} ⇒ <b>${x[1]}</b>.`)},
 m16f:()=>{const L=[['(p ∨ q)′','p′ ∧ q′'],['(p ∧ q)′','p′ ∨ q′'],['(p ⇒ q)′','p ∧ q′'],['p ⇒ q','p′ ∨ q'],['(p′ ∨ q)′','p ∧ q′'],['(p ∧ q′)′','p′ ∨ q'],['(p′ ∧ q′)′','p ∨ q'],['q′ ⇒ p′','p ⇒ q']];const x=P(L);const tum=['p′ ∧ q′','p′ ∨ q′','p ∧ q′','p′ ∨ q','p ∨ q','p ∧ q','p′ ∧ q','p ⇒ q','q ⇒ p'].filter(t=>tt(t)!==tt(x[1]));return S(x[1],tum.sort(()=>Math.random()-.5).slice(0,4),'m16',2,`${x[0]} önermesinin denki aşağıdakilerden hangisidir?`,`De Morgan ve p ⇒ q ≡ p′ ∨ q denklikleri kullanılır ⇒ <b>${x[1]}</b>.`)},
 m16g:()=>{const p=!!R(0,1),q=!!R(0,1),r=!!R(0,1);const E=[['(p ∧ q) ⇒ r',(!(p&&q))||r],['p ⇒ (q ∨ r)',!p||q||r],['(p ∨ q) ∧ r′',(p||q)&&!r],['(p ⇒ q) ∧ (q ⇒ r)',(!p||q)&&(!q||r)],['p′ ∨ (q ∧ r)',!p||(q&&r)],['(p ⇔ q) ∨ r',(p===q)||r]];const e=P(E);const v=+e[1];return S(String(v),[String(1-v),'p’ye bağlıdır','Belirlenemez','r’ye bağlıdır'],'m16',3,`p ≡ ${+p}, q ≡ ${+q} ve r ≡ ${+r} olduğuna göre ${e[0]} önermesinin doğruluk değeri nedir?`,`Değerler yerine yazılıp işlem yapılır ⇒ <b>${v}</b>.`)}
});
})();
