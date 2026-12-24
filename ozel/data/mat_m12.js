// Matematik m12 — Sayı, Kesir ve Yaş Problemleri. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr,gcd}=GENH;
TBILGI.push(
['m12','Problem çözmenin ilk adımı, bilinmeyeni bir [[harfle]] (örneğin x) göstermektir.',['grafikle','tabloyla','oranla'],['değişkenle']],
['m12','“Bir sayının 3 fazlası” ifadesi cebirsel olarak [[x + 3]] ile gösterilir.',['3x','x − 3','x/3'],['x+3']],
['m12','“Bir sayının 3 katının 5 eksiği” ifadesi [[3x − 5]] biçiminde yazılır.',['3(x − 5)','5 − 3x','3x + 5'],['3x−5']],
['m12','“Bir sayının yarısının 4 fazlası” ifadesi [[x/2 + 4]] biçiminde yazılır.',['(x + 4)/2','2x + 4','x/4 + 2'],['x/2+4']],
['m12','“Bir sayının 4 fazlasının yarısı” ifadesi [[(x + 4)/2]] biçiminde yazılır.',['x/2 + 4','2(x + 4)','x + 2'],['(x+4)/2']],
['m12','İki sayının toplamı ve farkı biliniyorsa büyük sayı = (toplam + fark)/[[2]] ile bulunur.',['3','4','fark'],['iki']],
['m12','İki sayının toplamı ve farkı biliniyorsa küçük sayı = (toplam − fark)/2 ile [[bulunur]].',['bulunamaz','tahmin edilir','çarpılır'],['hesaplanır']],
['m12','Ardışık üç tam sayı x − 1, x ve [[x + 1]] biçiminde gösterilebilir.',['x + 2','2x','x − 2'],['x+1']],
['m12','Ardışık üç çift sayı x, x + 2 ve [[x + 4]] biçiminde gösterilir.',['x + 3','2x','x + 6'],['x+4']],
['m12','Kesir problemlerinde bütün genellikle paydaların [[EKOK’u]] kadar parça olarak seçilir.',['EBOB’u','toplamı','farkı'],['ortak katı']],
['m12','“Kalanın 1/3’ü” ifadesi, bir önceki işlemden [[sonra kalan]] miktarın 1/3’üdür.',['önceki toplam','başlangıçtaki','harcanan'],['geriye kalan']],
['m12','Bir miktarın 1/4’ü harcanırsa [[3/4]]ü kalır.',['1/4','1/3','2/3'],['dörtte üçü']],
['m12','Bir bütünün a/b’si c ise bütün [[c·b/a]]dır.',['c·a/b','a·b/c','c/(a·b)'],['c bölü (a/b)']],
['m12','Yaş problemlerinde zaman geçtikçe herkesin yaşı [[aynı miktarda]] artar.',['farklı miktarda','ikiye katlanarak','yaşa göre'],['eşit miktarda']],
['m12','İki kişinin yaşları farkı zamanla [[değişmez]].',['artar','azalır','ikiye katlanır'],['sabit kalır']],
['m12','n kişinin yaşları toplamı t yıl sonra [[n·t]] kadar artar.',['t','n + t','2t'],['n çarpı t']],
['m12','“x yıl önce” yaşlar hesaplanırken herkesin yaşından [[x çıkarılır]].',['x eklenir','x ile çarpılır','2x çıkarılır'],['x eksiltilir']],
['m12','Bir kişinin doğduğu yıl, diğerinin o andaki yaşı [[yaş farkına]] eşittir.',['yaş toplamına','sıfıra','yaşının yarısına'],['aradaki farka']],
['m12','Baş-ayak (tavuk-tavşan) problemlerinde hepsi tavuk kabul edilip ayak farkı [[2’ye]] bölünerek tavşan sayısı bulunur.',['4’e','3’e','başa'],['iki']],
['m12','Bilet problemlerinde toplam gelir = (kişi sayısı × [[bilet fiyatı]]) toplamıdır.',['ortalama yaş','kâr oranı','indirim yüzdesi'],['birim fiyat']],
['m12','Hesap eşit bölüşülürken kişi sayısı azalırsa kişi başı ödeme [[artar]].',['azalır','değişmez','sıfırlanır'],['yükselir']],
['m12','Ortalama = elemanların toplamı / [[eleman sayısı]] biçiminde hesaplanır.',['en büyük eleman','fark','ortanca'],['adet']],
['m12','Bir gruba ortalamadan büyük bir değer eklenirse yeni ortalama [[artar]].',['azalır','değişmez','yarıya iner'],['büyür']],
['m12','İki basamaklı AB sayısı problemlerinde sayı [[10A + B]] biçiminde yazılır.',['A + B','AB','10B + A'],['10A+B']],
['m12','Rakamların yeri değişince oluşan fark 9 ile, toplam [[11 ile]] bölünebilir.',['9 ile','10 ile','2 ile'],['11’e']],
['m12','Bir problemi çözdükten sonra bulunan değer [[soruda yerine konularak]] kontrol edilmelidir.',['tahminle','yuvarlanarak','ikiyle çarpılarak'],['koşullarda denenerek']],
['m12','“Toplamın üçte biri” ile “üçte birinin toplamı” ifadeleri [[aynı sonucu]] verir (dağılma özelliği).',['farklı sonucu','sıfırı','iki katını'],['eşit sonucu']],
['m12','Bir sayının %25’i ile 1/4’ü [[eşittir]].',['farklıdır','iki katıdır','yarısıdır'],['aynıdır']],
['m12','Bir nesnenin değeri a/b oranında artarsa yeni değer eski değerin [[(b + a)/b]] katı olur.',['a/b','(b − a)/b','b/a'],['1 + a/b']],
['m12','Yaş problemlerinde tablo kurmak (şimdi – önce – sonra) [[karışıklığı önler]].',['soruyu uzatır','sonucu değiştirir','gereksizdir'],['işi kolaylaştırır']]
);
TSORU.push(
['m12',5,'Bir sayının 2/3’ünün 5 fazlası 21’dir. Bu sayı kaçtır?',['16','18','24','27','39'],2,'(2/3)x + 5 = 21 ⇒ (2/3)x = 16 ⇒ x = 24.',24],
['m12',5,'Toplamları 50, farkları 12 olan iki sayıdan büyüğü kaçtır?',['19','25','28','31','38'],3,'Büyük = (50 + 12)/2 = 31.',31],
['m12',5,'Bir baba 40, oğlu 12 yaşındadır. Kaç yıl sonra babanın yaşı oğlunun yaşının 3 katı olur?',['1','2','3','4','6'],1,'40 + t = 3(12 + t) ⇒ 40 + t = 36 + 3t ⇒ t = 2.',2],
['m12',6,'54 cm uzunluğundaki bir tel üç parçaya ayrılıyor. İkinci parça birincinin 2 katı, üçüncü parça ikincinin 3 katıdır. En uzun parça kaç cm’dir?',['24','30','32','36','42'],3,'x + 2x + 6x = 9x = 54 ⇒ x = 6 ⇒ en uzun 6x = 36.',36],
['m12',6,'Ahmet parasının 1/4’ü ile kitap, kalan parasının 1/3’ü ile defter alıyor ve geriye 60 TL’si kalıyor. Ahmet’in başlangıçta kaç TL’si vardı?',['90','100','120','150','180'],2,'Kalan: x · 3/4 · 2/3 = x/2 = 60 ⇒ x = 120.',120],
['m12',6,'Üç kardeşin bugünkü yaşları toplamı 36’dır. 4 yıl sonra yaşları toplamı kaç olur?',['38','40','44','48','52'],3,'Her biri 4 yaş büyür ⇒ 36 + 3·4 = 48.',48],
['m12',7,'Bir çiftlikteki tavuk ve tavşanların toplam baş sayısı 30, toplam ayak sayısı 86’dır. Çiftlikte kaç tavşan vardır?',['11','12','13','15','17'],2,'Hepsi tavuk olsaydı 60 ayak olurdu. Fark 26; her tavşan 2 ayak fazla ⇒ 13 tavşan.',13],
['m12',7,'Bir sayının 3 fazlasının yarısı, aynı sayının 4 eksiğine eşittir. Bu sayı kaçtır?',['7','9','11','13','15'],2,'(x + 3)/2 = x − 4 ⇒ x + 3 = 2x − 8 ⇒ x = 11.',11],
['m12',8,'Bir annenin yaşı iki çocuğunun yaşları toplamının 3 katıdır. 6 yıl sonra annenin yaşı, çocuklarının yaşları toplamının 2 katı olacaktır. Anne bugün kaç yaşındadır?',['36','42','48','54','60'],3,'Çocuklar toplamı c ⇒ anne 3c. 3c + 6 = 2(c + 12) ⇒ c = 18 ⇒ anne 54.',54],
['m12',8,'Bir sinemada öğrenci bileti 60 TL, tam bilet 90 TL’dir. 40 kişilik bir grup toplam 2880 TL ödediğine göre gruptaki öğrenci sayısı kaçtır?',['16','20','24','28','32'],2,'60x + 90(40 − x) = 2880 ⇒ 3600 − 30x = 2880 ⇒ x = 24.',24],
['m12',8,'Bir sayı 5’e bölündüğünde elde edilen bölüm, 7’ye bölündüğünde elde edilen bölümden 4 fazladır. Bu sayı kaçtır? (Bölmeler kalansızdır.)',['35','56','70','105','140'],2,'x/5 − x/7 = 4 ⇒ 2x/35 = 4 ⇒ x = 70.',70],
['m12',8,'Bir otobüsteki yolcuların 1/3’ü birinci durakta iniyor, 8 yolcu biniyor. İkinci durakta yolcuların yarısı iniyor ve otobüste 20 yolcu kalıyor. Başlangıçta otobüste kaç yolcu vardı?',['36','42','48','54','60'],2,'İkinci duraktan önce 40 yolcu. (2/3)x + 8 = 40 ⇒ x = 48.',48],
['m12',8,'Üç sayının aritmetik ortalaması 20, bunlardan ikisinin ortalaması 17’dir. Üçüncü sayı kaçtır?',['20','23','26','29','34'],2,'Toplam 60, iki sayının toplamı 34 ⇒ üçüncü 26.',26],
['m12',9,'4 yıl önce bir babanın yaşı oğlunun yaşının 5 katıydı. 6 yıl sonra babanın yaşı oğlunun yaşının 3 katı olacaktır. Baba ile oğlun bugünkü yaşları toplamı kaçtır?',['60','64','68','72','76'],2,'b − 4 = 5(o − 4) ⇒ b = 5o − 16. b + 6 = 3(o + 6) ⇒ 5o − 10 = 3o + 18 ⇒ o = 14, b = 54. Toplam 68.',68],
['m12',9,'Bir su deposunun 2/5’i doludur. Depoya 42 litre su eklendiğinde deponun 3/4’ü doluyor. Deponun tamamı kaç litre su alır?',['100','105','112','120','140'],3,'3/4 − 2/5 = 7/20 ⇒ (7/20)·x = 42 ⇒ x = 120.',120],
['m12',9,'Bir kitabın ilk gün 1/3’ü, ikinci gün kalan sayfaların 1/4’ü okunuyor. Okunmayan sayfa sayısı, ilk gün okunan sayfa sayısından 40 fazladır. Kitap kaç sayfadır?',['180','200','240','280','300'],2,'Okunmayan: x·(2/3)(3/4) = x/2. x/2 − x/3 = 40 ⇒ x/6 = 40 ⇒ x = 240.',240],
['m12',9,'Bir grup arkadaş yemek hesabını eşit paylaşacaktır ve kişi başı 150 TL düşmektedir. İki kişi ödeme yapamayınca diğerleri kişi başı 50 TL fazla ödüyor. Hesap kaç TL’dir?',['900','1000','1200','1350','1500'],2,'150n = 200(n − 2) ⇒ n = 8 ⇒ hesap 8·150 = 1200 TL.',1200],
['m12',10,'Bir çiftlikteki koyun sayısı keçi sayısının 3 katıdır. 12 koyun satılıp 12 keçi alındığında koyun ve keçi sayıları eşit oluyor. Çiftlikte başlangıçta toplam kaç hayvan vardı?',['36','40','44','48','60'],3,'3k − 12 = k + 12 ⇒ k = 12 ⇒ toplam 4k = 48.',48],
['m12',10,'İki basamaklı AB sayısı, rakamları toplamının 4 katına eşittir. Rakamların yerleri değiştirildiğinde sayı 27 artıyor. AB sayısı kaçtır?',['12','24','36','48','63'],2,'10A + B = 4(A + B) ⇒ B = 2A. BA − AB = 9(B − A) = 27 ⇒ B − A = 3 ⇒ A = 3, B = 6 ⇒ 36.',36]
);
OZET.push(['m12','Sayı, Kesir ve Yaş Problemleri',[
 'Dil → cebir: “3 fazlası” x + 3; “3 katının 5 eksiği” 3x − 5; “4 fazlasının yarısı” (x + 4)/2; “yarısının 4 fazlası” x/2 + 4.',
 'Toplam-fark: büyük = (T + F)/2, küçük = (T − F)/2. Ardışık sayılar: x − 1, x, x + 1.',
 'Kesir: bütün = parça ÷ kesir; “kalanın” ifadesinde önce kalan bulunur; bütünü paydaların EKOK’u seçmek işi kolaylaştırır.',
 'Yaş: yaş farkı sabittir; t yıl sonra n kişinin yaş toplamı n·t artar; tablo kur (önce – şimdi – sonra).',
 'Baş-ayak: hepsini tavuk say, ayak farkını 2’ye böl. Bilet: toplam gelir = Σ kişi × fiyat.',
 'Paylaşım: kişi azaldıkça kişi başı artar; toplam = kişi × kişi başı ödeme.',
 'Ortalama: toplam / adet; eksik eleman = toplam ortalama farkıyla bulunur.'],
 'Bulduğun sonucu sorudaki koşullara yerleştirerek mutlaka kontrol et.',
 [[SK.tablo(['','Önce (t yıl)','Şimdi','Sonra (s yıl)'],[['Baba','b − t','b','b + s'],['Oğul','o − t','o','o + s'],['Fark','b − o','b − o','b − o']]),'Yaş problemleri için tablo: fark hep sabittir']]]);
GEN.ekle({
 m12a:()=>{const p=R(1,4),q=R(p+1,6);if(gcd(p,q)!==1)return null;const k=R(2,12),x=q*k,a=R(2,15);const v=p*k+a;return SN(x,[p*k,x+a,v,x/2+p],'m12',1,`Bir sayının ${p}/${q}’${p===1?'i':'ü'}nün ${a} fazlası ${v}’dir. Bu sayı kaçtır?`,`(${p}/${q})x = ${v} − ${a} = ${p*k} ⇒ x = <b>${x}</b>.`)},
 m12b:()=>{const b=R(20,90),k=R(1,b-1);const s=2*b-k,d=k;return SN(b,[b-k,s/2,b+1,d],'m12',1,`Toplamları ${s}, farkları ${d} olan iki sayıdan büyüğü kaçtır?`,`Büyük = (${s} + ${d})/2 = <b>${b}</b>.`)},
 m12c:()=>{const o=R(4,15),k=P([2,3,4]),t=R(1,10);const b=k*(o+t)-t;if(b-o<18)return null;return SN(t,[t+1,t+2,t-1||t+3,k*t],'m12',1,`Bir baba ${b}, oğlu ${o} yaşındadır. Kaç yıl sonra babanın yaşı oğlunun yaşının ${k} katı olur?`,`${b} + t = ${k}(${o} + t) ⇒ ${b-k*o} = ${k-1}t ⇒ t = <b>${t}</b>.`)},
 m12d:()=>{const n=R(15,60),r=R(1,n-1);const ay=2*n+2*r;return SN(r,[n-r,r+1,ay/4,n/2],'m12',2,`Bir çiftlikte tavuk ve tavşanların toplam baş sayısı ${n}, toplam ayak sayısı ${ay}’dir. Çiftlikte kaç tavşan vardır?`,`Hepsi tavuk: ${2*n} ayak. Fark ${ay-2*n}, her tavşan 2 ayak fazla ⇒ <b>${r}</b> tavşan.`)},
 m12e:()=>{const a=P([2,3,4,5]),b=P([2,3,4]);const k=R(2,10)*a*b;const kal=k*(a-1)/a*(b-1)/b;return SN(k,[kal*2,k/2,kal+k/a,k+a*b],'m12',2,`Zeynep parasının 1/${a}’${a===2?'si':a===3?'ü':a===4?'ü':'i'} ile kitap, kalan parasının 1/${b}’${b===2?'si':b===3?'ü':'ü'} ile kalem alıyor ve geriye ${kal} TL’si kalıyor. Zeynep’in başlangıçta kaç TL’si vardı?`,`Kalan oran (${a-1}/${a})(${b-1}/${b}) = ${fr((a-1)*(b-1),a*b)} ⇒ x = ${kal}/${fr((a-1)*(b-1),a*b)} = <b>${k}</b> TL.`)},
 m12f:()=>{const n=R(3,6),t=R(2,9),s=R(20,90);return SN(s+n*t,[s+t,s+2*t,s*t,s+n*t+t],'m12',1,`${n} kardeşin bugünkü yaşları toplamı ${s}’dir. ${t} yıl sonra yaşları toplamı kaç olur?`,`Her biri ${t} yaş büyür ⇒ ${s} + ${n}·${t} = <b>${s+n*t}</b>.`)},
 m12g:()=>{const f1=P([40,50,60,70]),f2=f1+P([20,30,40]),n=R(20,50),x=R(5,n-5);const T=f1*x+f2*(n-x);return SN(x,[n-x,x+5,x-5,Math.round(T/f2)],'m12',2,`Bir müzede öğrenci bileti ${f1} TL, tam bilet ${f2} TL’dir. ${n} kişilik bir grup toplam ${T} TL ödediğine göre gruptaki öğrenci sayısı kaçtır?`,`${f1}x + ${f2}(${n} − x) = ${T} ⇒ ${f2-f1}x = ${f2*n-T} ⇒ x = <b>${x}</b>.`)},
 m12h:()=>{const p=P([3,4,5,6]),q=P([4,5,7,8,9]);if(p>=q)return null;const d=R(2,6);const x=d*p*q/(q-p);if(!Number.isInteger(x))return null;return SN(x,[x/2,p*q,x+p*q,d*p*q],'m12',3,`Bir sayı ${p}’e bölündüğünde elde edilen bölüm, ${q}’ye bölündüğünde elde edilen bölümden ${d} fazladır. Bölmeler kalansız olduğuna göre bu sayı kaçtır?`,`x/${p} − x/${q} = ${d} ⇒ x(${q-p})/${p*q} = ${d} ⇒ x = <b>${x}</b>.`)},
 m12i:()=>{const p=R(2,5),q=R(p+1,8);if(gcd(p,q)!==1)return null;const r=R(p+1,q*3);const a=p/q;const b=P([[3,4],[4,5],[5,6],[2,3],[5,8]]);const fark=b[0]/b[1]-a;if(fark<=0)return null;const V=R(2,8)*q*b[1];const ek=fark*V;if(!Number.isInteger(ek))return null;return SN(V,[V/2,ek*2,V+q,V-ek],'m12',3,`Bir deponun ${p}/${q}’${'si'} doludur. Depoya ${ek} litre su eklendiğinde deponun ${b[0]}/${b[1]}’${'i'} doluyor. Depo tamamen dolduğunda kaç litre su alır?`,`${b[0]}/${b[1]} − ${p}/${q} = ${fr(b[0]*q-p*b[1],b[1]*q)} ⇒ x = ${ek} ÷ ${fr(b[0]*q-p*b[1],b[1]*q)} = <b>${V}</b> L.`)},
 m12j:()=>{const n=R(5,12),kb=R(10,40)*10,y=R(1,3);// n*kb = (n-y)*(kb+z)
  const top=n*kb;const z=top/(n-y)-kb;if(!Number.isInteger(z)||z<=0)return null;return SN(top,[top+kb,(n-y)*kb,top-z,n*(kb+z)],'m12',3,`Bir grup arkadaş hesabı eşit paylaşacaktır ve kişi başı ${kb} TL düşmektedir. ${y} kişi ödeme yapamayınca diğerleri kişi başı ${z} TL fazla ödüyor. Hesap kaç TL’dir?`,`${kb}n = ${kb+z}(n − ${y}) ⇒ n = ${n} ⇒ hesap <b>${top}</b> TL.`)},
 m12k:()=>{const o=R(8,16),t1=R(2,5),k1=P([3,4,5]);const b=k1*(o-t1)+t1;let t2=0,k2=0;for(let t=2;t<=20;t++){const k=(b+t)/(o+t);if(Number.isInteger(k)&&k>=2&&k<k1){t2=t;k2=k;break}}if(!t2||b>70)return null;return SN(b+o,[b,b+o+2,b+o+t2,b-o],'m12',3,`${t1} yıl önce bir babanın yaşı oğlunun yaşının ${k1} katıydı. ${t2} yıl sonra babanın yaşı oğlunun yaşının ${k2} katı olacaktır. Baba ile oğlun bugünkü yaşları toplamı kaçtır?`,`b − ${t1} = ${k1}(o − ${t1}) ve b + ${t2} = ${k2}(o + ${t2}) ⇒ o = ${o}, b = ${b} ⇒ toplam <b>${b+o}</b>.`)}
});
})();
