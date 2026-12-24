// Matematik m14 — Yüzde, Kâr-Zarar, Faiz ve Karışım Problemleri. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;
TBILGI.push(
['m14','Paydası 100 olan kesirlere [[yüzde]] denir ve % sembolüyle gösterilir.',['binde','oran','ondalık'],['yüzde']],
['m14','Bir sayının %a’sı, sayının [[a/100]] ile çarpımıdır.',['a·100','100/a','a'],['a bölü 100']],
['m14','Bir sayıyı %a artırmak, sayıyı [[(100 + a)/100]] ile çarpmaktır.',['a/100','(100 − a)/100','100/a'],['1 + a/100']],
['m14','Bir sayıyı %a azaltmak, sayıyı [[(100 − a)/100]] ile çarpmaktır.',['(100 + a)/100','a/100','100 − a'],['1 − a/100']],
['m14','Art arda %a artış ve %a azalış uygulanırsa sonuç başlangıç değerinden [[küçük olur]].',['büyük olur','eşit olur','iki katı olur'],['azalır']],
['m14','Kâr = satış fiyatı − [[maliyet]] (alış fiyatı)tir.',['etiket fiyatı','indirim','faiz'],['alış fiyatı']],
['m14','Kâr ve zarar yüzdeleri aksi belirtilmedikçe [[maliyet]] üzerinden hesaplanır.',['satış fiyatı','etiket fiyatı','indirim'],['alış fiyatı']],
['m14','%a kârla satış fiyatı = maliyet · [[(100 + a)/100]]dür.',['(100 − a)/100','a/100','100/a'],['1 + a/100 katı']],
['m14','%a zararla satış fiyatı = maliyet · [[(100 − a)/100]]dür.',['(100 + a)/100','a/100','100 + a'],['1 − a/100 katı']],
['m14','İndirim yüzdeleri genellikle [[etiket fiyatı]] üzerinden hesaplanır.',['maliyet','kâr','faiz'],['liste fiyatı']],
['m14','Basit faiz = anapara · faiz oranı · [[süre]] bağıntısıyla hesaplanır.',['kâr','enflasyon','vergi'],['zaman']],
['m14','Basit faizde faiz her dönem [[aynı anaparaya]] işletilir.',['faiziyle birlikte paraya','azalan paraya','sıfıra'],['ilk anaparaya']],
['m14','Bileşik faizde her dönemin faizi anaparaya eklenir ve sonraki dönemde [[faizin de faizi]] alınır.',['faiz alınmaz','yalnız anapara kullanılır','faiz azalır'],['faize faiz işler']],
['m14','Bileşik faizle n yıl sonra para A·(1 + r)ⁿ olur; burada r [[yıllık faiz oranıdır]].',['süredir','anaparadır','kârdır'],['faiz oranı']],
['m14','Aylık faizde süre ay cinsinden ise oran da [[aylık]] olmalıdır.',['yıllık','günlük','sabit'],['aya göre']],
['m14','Karışımda madde oranı = madde miktarı / [[karışımın toplam miktarı]] ile bulunur.',['su miktarı','madde miktarı','kap hacmi'],['toplam karışım']],
['m14','Bir karışıma su eklenirse içindeki madde miktarı [[değişmez]], oranı azalır.',['artar','azalır','sıfırlanır'],['aynı kalır']],
['m14','Bir karışımdan su buharlaştırılırsa madde miktarı değişmez, oranı [[artar]].',['azalır','değişmez','sıfırlanır'],['yükselir']],
['m14','İki karışım birleştirildiğinde toplam madde miktarları ve toplam karışım miktarları [[toplanır]].',['çarpılır','çıkarılır','bölünür'],['toplanır']],
['m14','İki karışımın birleşimindeki oran, iki karışımın oranlarının [[arasında]] bir değerdir.',['üstünde','altında','toplamına eşit'],['arasında kalan']],
['m14','Saf madde %100, saf su ise %[[0]] madde içerir.',['100','50','1'],['sıfır']],
['m14','Fiyatı %25 artan bir üründen aynı parayla [[%20]] daha az ürün alınır.',['%25','%15','%30'],['yüzde yirmi']],
['m14','Bir değer %50 artırılırsa eski değere dönmek için yeni değer [[%33,3]] civarında (1/3 oranında) azaltılmalıdır.',['%50','%25','%40'],['üçte bir']],
['m14','Etiket fiyatı üzerinden yapılan iki ardışık indirim %a ve %b ise toplam indirim [[a + b − ab/100]]dür.',['a + b','a·b','(a + b)/2'],['a+b−ab/100']],
['m14','KDV dâhil fiyat = KDV hariç fiyat · [[(100 + KDV oranı)/100]]dür.',['KDV oranı/100','(100 − KDV)/100','100'],['1 + KDV/100']],
['m14','Enflasyon oranı, fiyatlar genel düzeyindeki yıllık [[yüzde artışı]] gösterir.',['yüzde azalışı','sabit fiyatı','kâr marjını'],['artış oranını']],
['m14','Bir grubun %a’sı ile %b’sinin özelliklerini birleştirmek için her alt grubun toplam içindeki payı [[çarpılarak]] toplanır.',['bölünerek','çıkarılarak','göz ardı edilerek'],['çarpılıp toplanarak']],
['m14','Yüzde puan farkı ile yüzde değişim farklıdır; %20’den %25’e çıkış 5 yüzde puanlık, ancak [[%25’lik]] artıştır.',['%5’lik','%20’lik','%50’lik'],['yüzde yirmi beşlik']],
['m14','Bir miktarın %10’unun %10’u, miktarın [[%1’idir]].',['%10’udur','%20’sidir','%0,1’idir'],['yüzde biridir']],
['m14','Karışım problemlerinde tablo (miktar – oran – madde) kurmak işlemi [[düzenler]].',['zorlaştırır','geçersiz kılar','gereksizleştirir'],['kolaylaştırır']]
);
TSORU.push(
['m14',5,'240 sayısının %15’i kaçtır?',['24','30','32','36','40'],3,'240 · 15/100 = 36.',36],
['m14',5,'Maliyeti 800 TL olan bir ürün %25 kârla satılıyor. Satış fiyatı kaç TL’dir?',['825','900','960','1000','1025'],3,'800 · 1,25 = 1000 TL.',1000],
['m14',5,'%20 indirimle 480 TL’ye satılan bir ürünün indirimsiz etiket fiyatı kaç TL’dir?',['500','560','576','600','620'],3,'Etiket · 0,8 = 480 ⇒ etiket 600 TL.',600],
['m14',6,'Tuz oranı %20 olan 60 gram tuzlu suya 20 gram saf su ekleniyor. Yeni karışımın tuz oranı yüzde kaçtır?',['%10','%12','%15','%16','%18'],2,'Tuz 12 g; yeni karışım 80 g ⇒ 12/80 = %15.',15],
['m14',6,'5000 TL, yıllık %12 basit faizle 2 yıl bankada kalırsa kaç TL faiz getirir?',['600','1000','1200','1272','1500'],2,'5000 · 0,12 · 2 = 1200 TL.',1200],
['m14',6,'Bir ürünün fiyatına önce %20 zam, ardından yeni fiyat üzerinden %20 indirim yapılıyor. Ürünün son fiyatı ilk fiyatına göre yüzde kaç azalmıştır?',['0','2','4','5','8'],2,'100 → 120 → 96 ⇒ %4 azalış.',4],
['m14',7,'300 TL’ye alınan bir ürün 360 TL’ye satılıyor. Kâr yüzde kaçtır?',['15','16','18','20','60'],3,'Kâr 60 TL; 60/300 = %20.',20],
['m14',7,'Şeker oranı %30 olan 200 g şekerli su ile şeker oranı %10 olan 300 g şekerli su karıştırılıyor. Karışımın şeker oranı yüzde kaçtır?',['15','18','20','22','25'],1,'Şeker: 60 + 30 = 90 g; karışım 500 g ⇒ 90/500 = %18.',18],
['m14',8,'Bir ürün %40 kârla satılmaktadır. Ürünün maliyeti 50 TL daha az olsaydı aynı satış fiyatıyla %60 kâr edilecekti. Ürünün maliyeti kaç TL’dir?',['250','300','350','400','450'],3,'1,4m = 1,6(m − 50) ⇒ 1,4m = 1,6m − 80 ⇒ m = 400.',400],
['m14',8,'Fiyatı %25 artan bir üründen, aynı para ile eskisine göre yüzde kaç daha az ürün alınabilir?',['15','20','25','30','33'],1,'Yeni fiyat 1,25 kat ⇒ miktar 1/1,25 = 0,8 kat ⇒ %20 daha az.',20],
['m14',8,'Tuz oranı %20 olan 50 kg tuzlu sudan kaç kg su buharlaştırılırsa tuz oranı %25 olur?',['5','8','10','12','15'],2,'Tuz 10 kg sabit; %25 için karışım 40 kg olmalı ⇒ 10 kg su buharlaşır.',10],
['m14',8,'10 000 TL, yıllık %10 bileşik faizle 2 yıl bankada tutulursa yıl sonunda kaç TL olur?',['11 000','12 000','12 100','12 200','12 210'],2,'10 000 · 1,1² = 12 100 TL.',12100],
['m14',9,'Bir mağaza iki ürünün her birini 600 TL’ye satıyor. Ürünlerin birinden %20 kâr, diğerinden %20 zarar ediliyor. Mağazanın bu satıştan toplam kârı ya da zararı hangisidir?',['Kâr ve zarar yok','50 TL zarar','50 TL kâr','100 TL zarar','24 TL zarar'],1,'Maliyetler 600/1,2 = 500 ve 600/0,8 = 750 ⇒ toplam 1250; satış 1200 ⇒ 50 TL zarar.'],
['m14',9,'Bir sınıftaki öğrencilerin %60’ı kızdır. Kızların %25’i, erkeklerin %50’si gözlük kullanmaktadır. Sınıftaki öğrencilerin yüzde kaçı gözlük kullanır?',['30','35','37,5','40','45'],1,'0,6·0,25 + 0,4·0,5 = 0,15 + 0,20 = %35.',35],
['m14',9,'Alkol oranı %40 olan 30 litrelik karışıma kaç litre saf alkol eklenirse alkol oranı %50 olur?',['3','4','5','6','8'],3,'(12 + x)/(30 + x) = 1/2 ⇒ 24 + 2x = 30 + x ⇒ x = 6.',6],
['m14',9,'Etiket fiyatı 600 TL olan bir ürün %20 indirimle satıldığında %20 kâr ediliyor. İndirim yapılmasaydı kâr yüzde kaç olurdu?',['30','40','45','50','60'],3,'Satış 480 = 1,2m ⇒ m = 400. İndirimsiz: 600/400 = 1,5 ⇒ %50 kâr.',50],
['m14',9,'Bir ürünün fiyatı %25 artırılıyor. Yeni fiyat üzerinden yüzde kaç indirim yapılırsa ürün ilk fiyatına döner?',['15','20','25','30','33'],1,'1,25·(1 − x) = 1 ⇒ 1 − x = 0,8 ⇒ x = %20.',20],
['m14',10,'Kilogramı 300 TL olan A tipi kahve ile kilogramı 450 TL olan B tipi kahve karıştırılarak kilogramı 360 TL olan karışım elde edilecektir. Karışımdaki A miktarının B miktarına oranı kaçtır?',['2/3','1','3/2','2','5/2'],2,'300a + 450b = 360(a + b) ⇒ 90b = 60a ⇒ a/b = 3/2.',1.5],
['m14',10,'Bir yatırımcı parasının %40’ını yatırdığı işten %10 kâr, kalanını yatırdığı işten %20 zarar ediyor. Yatırımcının toplam sonucu hangisidir?',['%4 kâr','%8 zarar','%10 zarar','%12 zarar','%2 zarar'],1,'0,4·0,10 − 0,6·0,20 = 0,04 − 0,12 = −0,08 ⇒ %8 zarar.']
);
OZET.push(['m14','Yüzde, Kâr-Zarar, Faiz ve Karışım Problemleri',[
 'Yüzde: x’in %a’sı = x·a/100; %a artış ×(1 + a/100), %a azalış ×(1 − a/100). Ardışık değişimler çarpılır.',
 'Kâr-zarar maliyet üzerinden: satış = m(1 ± a/100). İndirim etiket fiyatı üzerinden. Kâr = satış − maliyet.',
 'Aynı satış fiyatlı %a kâr ve %a zarar ⇒ toplamda zarar. %a artış + %a azalış ⇒ net azalış.',
 'Basit faiz: A·r·t. Bileşik faiz: A(1 + r)ⁿ. Oran ve süre birimleri aynı olmalı.',
 'Karışım: madde = miktar × oran. Su eklenince madde sabit, oran düşer; buharlaşınca oran artar. Karışımda maddeler ve miktarlar ayrı ayrı toplanır.',
 'Fiyat %25 artarsa aynı parayla %20 daha az ürün; ardışık indirimler: a + b − ab/100.',
 'Alt gruplarda ağırlıklı yüzde: Σ (grup payı × gruptaki oran).'],
 'Kâr-zarar yüzdesini satış fiyatına göre değil maliyete göre hesapla.',
 [[SK.tablo(['Karışım','Miktar','Oran','Madde'],[['1.','200 g','%30','60 g'],['2.','300 g','%10','30 g'],['Toplam','500 g','%18','90 g']]),'Karışım tablosu örneği']]]);
GEN.ekle({
 m14a:()=>{const x=R(2,40)*20,a=P([5,10,12,15,20,25,30,35,40,45,60,75]);const v=x*a/100;if(!Number.isInteger(v))return null;return SN(v,[v*2,v/2,x-v,v+a],'m14',1,`${x} sayısının %${a}’i kaçtır?`,`${x}·${a}/100 = <b>${v}</b>.`)},
 m14b:()=>{const e=R(4,30)*50,a=P([10,15,20,25,30,40,50]);const s=e*(100-a)/100;return SN(e,[s+a,s*(100+a)/100,e+50,s*2],'m14',1,`%${a} indirimle ${s} TL’ye satılan bir ürünün indirimsiz etiket fiyatı kaç TL’dir?`,`Etiket · ${(100-a)/100} = ${s} ⇒ etiket = <b>${e}</b> TL.`)},
 m14c:()=>{const m=R(10,60)*10,s=m+m*P([10,15,20,25,30,40,50])/100;const k=(s-m)/m*100;return SN(k,[(s-m)/s*100,k+5,s-m,k/2],'m14',1,`${m} TL’ye alınan bir ürün ${s} TL’ye satılıyor. Kâr yüzde kaçtır?`,`Kâr ${s-m} TL; ${s-m}/${m} = <b>%${fmt(k)}</b>.`)},
 m14d:()=>{const a=P([10,20,25,50]),b=P([10,20,25,40,50]);const son=(100+a)*(100-b)/100;const d=son-100;const t=d>0?'artmış':'azalmış';if(d===0)return null;return SN(Math.abs(d),[Math.abs(a-b)||5,a*b/100,Math.abs(d)+5,a+b],'m14',2,`Bir ürünün fiyatına önce %${a} zam, ardından yeni fiyat üzerinden %${b} indirim yapılıyor. Son fiyat ilk fiyata göre yüzde kaç ${t}tır?`,`100 → ${100+a} → ${fmt(son)} ⇒ %${fmt(Math.abs(d))} ${t}.`)},
 m14e:()=>{const m1=R(2,6)*50,p1=P([10,20,30,40]),m2=R(2,6)*50,p2=P([50,60,70,80]);const v=(m1*p1+m2*p2)/(m1+m2);if(!Number.isInteger(v*10))return null;return SN(v,[(p1+p2)/2,v+5,v-5,p2-p1],'m14',2,`Şeker oranı %${p1} olan ${m1} g şekerli su ile şeker oranı %${p2} olan ${m2} g şekerli su karıştırılıyor. Karışımın şeker oranı yüzde kaçtır?`,`Şeker: ${m1*p1/100} + ${m2*p2/100} = ${(m1*p1+m2*p2)/100} g; karışım ${m1+m2} g ⇒ <b>%${fmt(v)}</b>.`)},
 m14f:()=>{const M=R(2,10)*10,p=P([10,20,25,40]),q=P([15,25,40,50]);if(q<=p)return null;// add pure substance x: (Mp + 100x)/(M+x)=q
  const x=M*(q-p)/(100-q);if(!Number.isInteger(x))return null;return SN(x,[M*(q-p)/100,x+2,x*2,M*q/100],'m14',3,`Alkol oranı %${p} olan ${M} litrelik karışıma kaç litre saf alkol eklenirse alkol oranı %${q} olur?`,`(${M*p/100} + x)/(${M} + x) = ${q}/100 ⇒ x = <b>${x}</b> L.`)},
 m14g:()=>{const M=R(2,12)*10,p=P([10,15,20,25]),q=P([20,25,30,40,50]);if(q<=p)return null;const kalan=M*p/q;const x=M-kalan;if(!Number.isInteger(x))return null;return SN(x,[kalan,x+5,M*(q-p)/100,x/2],'m14',2,`Tuz oranı %${p} olan ${M} kg tuzlu sudan kaç kg su buharlaştırılırsa tuz oranı %${q} olur?`,`Tuz ${M*p/100} kg sabit; %${q} için karışım ${fmt(kalan)} kg olmalı ⇒ <b>${fmt(x)}</b> kg su buharlaşır.`)},
 m14h:()=>{const A=R(2,20)*1000,r=P([5,8,10,12,15,20,25]),t=R(1,4);const v=A*r*t/100;return SN(v,[A*r/100,v+A,A*((1+r/100)**t-1),v*2],'m14',1,`${A.toLocaleString('tr-TR')} TL, yıllık %${r} basit faizle ${t} yıl bankada kalırsa kaç TL faiz getirir?`,`${A}·${r/100}·${t} = <b>${v}</b> TL.`)},
 m14i:()=>{const A=P([1000,2000,5000,10000,20000]),r=P([10,20,50]),t=2;const v=A*(1+r/100)**2;return SN(v,[A*(1+2*r/100),v+A*r/100,A*(1+r/100),v*2-A],'m14',2,`${A.toLocaleString('tr-TR')} TL, yıllık %${r} bileşik faizle ${t} yıl bankada tutulursa ${t}. yılın sonunda kaç TL olur?`,`${A}·(1 + ${r/100})² = <b>${fmt(v)}</b> TL.`)},
 m14j:()=>{const a=P([20,25,30,40,50]),b=P([20,25,40,50,60]);if(b<=a)return null;const m=R(2,20)*50;const fark=m*(b-a)/(100+b)*0+0;// S=(1+a)m=(1+b)(m-d) => d = m(b-a)/(100+b)
  const d=m*(b-a)/(100+b);if(!Number.isInteger(d))return null;return SN(m,[m-d,m+d,d*10,m*1.2],'m14',3,`Bir ürün %${a} kârla satılmaktadır. Maliyeti ${d} TL daha az olsaydı aynı fiyata satıldığında %${b} kâr edilecekti. Ürünün maliyeti kaç TL’dir?`,`${(100+a)/100}m = ${(100+b)/100}(m − ${d}) ⇒ m = <b>${m}</b> TL.`)},
 m14k:()=>{const k=P([40,50,60,70]),a=P([10,20,25,30,40]),b=P([20,30,40,50,60]);const v=k*a/100+(100-k)*b/100;return SN(v,[(a+b)/2,v+5,k*a/100,(100-k)*b/100],'m14',2,`Bir okuldaki öğrencilerin %${k}’ı kızdır. Kızların %${a}’i, erkeklerin %${b}’ı okul takımında yer almaktadır. Öğrencilerin yüzde kaçı okul takımındadır?`,`${k/100}·${a/100} + ${(100-k)/100}·${b/100} = <b>%${fmt(v)}</b>.`)},
 m14l:()=>{const a=P([20,25,50,100]),dogru=100*a/(100+a);return SN(dogru,[a,a/2,dogru+5,100-a>0?100-a:dogru+10],'m14',2,`Fiyatı %${a} artan bir üründen, aynı para ile eskisine göre yüzde kaç daha az ürün alınabilir?`,`Miktar 1/${(100+a)/100} katına iner ⇒ azalış %${fmt(dogru)}.`)}
});
})();
