// Matematik m11 — Oran ve Orantı. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr,gcd}=GENH;
TBILGI.push(
['m11','Aynı birimden iki çokluğun bölünerek karşılaştırılmasına [[oran]] denir.',['orantı','fark','toplam'],['oran']],
['m11','Oranın birimi [[yoktur]]; çünkü aynı birimdeki çokluklar bölünür.',['vardır','metredir','yüzdedir'],['bulunmaz']],
['m11','Farklı birimlerdeki iki çokluğun bölümüne (örneğin km/saat) [[hız ya da birim oran]] denir.',['oran','orantı','yüzde'],['birim oran']],
['m11','İki ya da daha fazla oranın eşitliğine [[orantı]] denir.',['oran','denklem dışı ifade','eşitsizlik'],['orantı']],
['m11','a/b = c/d orantısında içler çarpımı dışlar çarpımına [[eşittir]]: a·d = b·c.',['eşit değildir','toplamına eşittir','farkına eşittir'],['eşittir']],
['m11','a/b = c/d ise (a + c)/(b + d) oranı da [[a/b]]ye eşittir.',['c/b','(a·c)/(b·d)','1'],['aynı orana']],
['m11','a/b = c/d = k ise (ma + nc)/(mb + nd) = [[k]] olur.',['m·k','k²','m + n'],['aynı oran']],
['m11','a/3 = b/4 = c/5 = k yazılırsa a = 3k, b = 4k, c = [[5k]] olur.',['5','k/5','5 + k'],['5·k']],
['m11','İki çokluktan biri artarken diğeri aynı oranda artıyorsa bu çokluklar [[doğru orantılıdır]].',['ters orantılıdır','orantısızdır','eşittir'],['doğru orantılı']],
['m11','Doğru orantılı x ve y çoklukları için y/x oranı [[sabittir]].',['artandır','azalandır','sıfırdır'],['değişmez']],
['m11','Doğru orantının grafiği orijinden geçen bir [[doğrudur]].',['paraboldür','hiperboldür','yatay çizgidir'],['doğru']],
['m11','İki çokluktan biri artarken diğeri aynı oranda azalıyorsa bu çokluklar [[ters orantılıdır]].',['doğru orantılıdır','eşittir','bağımsızdır'],['ters orantılı']],
['m11','Ters orantılı x ve y çoklukları için x·y çarpımı [[sabittir]].',['artar','azalır','sıfırdır'],['değişmez']],
['m11','İşçi sayısı ile işin bitme süresi (aynı iş için) [[ters orantılıdır]].',['doğru orantılıdır','eşittir','ilgisizdir'],['ters orantılı']],
['m11','Bir aracın hızı ile belirli bir yolu alma süresi [[ters orantılıdır]].',['doğru orantılıdır','eşittir','toplamı sabittir'],['ters orantılı']],
['m11','Satın alınan ürün miktarı ile ödenen para (birim fiyat sabitken) [[doğru orantılıdır]].',['ters orantılıdır','ilgisizdir','eşittir'],['doğru orantılı']],
['m11','x, y ile doğru ve z ile ters orantılı ise x = k·y/[[z]] biçiminde yazılır.',['y','k','x'],['z']],
['m11','Bir harita ölçeği 1/100 000 ise haritadaki 1 cm gerçekte [[1 km]]dir.',['100 m','10 km','1 m'],['100 000 cm']],
['m11','Ölçek = harita uzunluğu / [[gerçek uzunluk]] oranıdır.',['alan','ölçek paydası','harita alanı'],['gerçek uzaklık']],
['m11','Birbirine geçen iki dişli çarkta diş sayısı ile tur sayısı [[ters orantılıdır]].',['doğru orantılıdır','eşittir','ilgisizdir'],['ters orantılı']],
['m11','Birbirine geçen dişlilerde diş sayısı × tur sayısı çarpımı iki çark için [[eşittir]].',['farklıdır','sıfırdır','toplamdır'],['aynıdır']],
['m11','Bir miktar a : b : c oranında paylaştırılırsa paylar ak, bk, ck biçiminde olup toplam [[(a + b + c)k]] olur.',['abck','a + b + c','k'],['(a+b+c)·k']],
['m11','Bir miktar kişilerin yaşlarıyla ters orantılı paylaştırılırsa en büyük payı [[en küçük yaştaki]] kişi alır.',['en büyük yaştaki','orta yaştaki','herkes eşit'],['en genç']],
['m11','Ters orantılı paylaştırmada 2, 3 ve 6 sayılarıyla ters orantı 1/2 : 1/3 : 1/6 = [[3 : 2 : 1]] oranına dönüşür.',['2 : 3 : 6','1 : 2 : 3','6 : 3 : 2'],['3:2:1']],
['m11','a/b = 2/3 ve b/c = 4/5 ise a : b : c oranı ortak terim b eşitlenerek [[8 : 12 : 15]] bulunur.',['2 : 3 : 5','2 : 4 : 5','8 : 3 : 5'],['8:12:15']],
['m11','Bir orantıda bilinmeyen terime [[dördüncü orantılı]] denir (a/b = c/x).',['ortalama orantılı','birim oran','ölçek'],['dördüncü orantılı']],
['m11','a/x = x/b ise x’e a ile b’nin [[orta orantılısı]] denir ve x² = ab olur.',['dördüncü orantılısı','birim oranı','ölçeği'],['geometrik ortası']],
['m11','Altın oran yaklaşık [[1,618]]dir ve doğada, sanatta sıkça görülür.',['3,14','2,718','1,414'],['φ']],
['m11','Çalışan sayısı, günlük çalışma saati ve gün sayısının çarpımı aynı iş için [[sabittir]].',['artar','azalır','sıfırdır'],['değişmez']],
['m11','Bir karışımda maddelerin oranı biliniyorsa toplam miktar, oran toplamına bölünerek [[bir parça]]nın değeri bulunur.',['yüzde','ölçek','kalan'],['bir birim (k)']],
['m11','Oran sorularında “a’nın b’ye oranı” a/b, “b’nin a’ya oranı” [[b/a]] biçiminde yazılır.',['a/b','a·b','a − b'],['b bölü a']]
);
TSORU.push(
['m11',5,'a/b = 3/5 ve a + b = 48 olduğuna göre a kaçtır?',['15','18','24','30','36'],1,'a = 3k, b = 5k ⇒ 8k = 48 ⇒ k = 6 ⇒ a = 18.',18],
['m11',5,'a/3 = b/4 = c/5 ve a + b + c = 60 olduğuna göre b kaçtır?',['12','15','16','20','25'],3,'a = 3k, b = 4k, c = 5k ⇒ 12k = 60 ⇒ k = 5 ⇒ b = 20.',20],
['m11',5,'4 kg peynir 600 TL olduğuna göre aynı peynirden 7 kg kaç TL’dir?',['900','975','1050','1100','1200'],2,'Doğru orantı: 1 kg 150 TL ⇒ 7 kg 1050 TL.',1050],
['m11',6,'6 işçinin 10 günde bitirdiği bir işi, aynı hızda çalışan 15 işçi kaç günde bitirir?',['3','4','5','6','25'],1,'Ters orantı: 6·10 = 15·x ⇒ x = 4.',4],
['m11',6,'Ölçeği 1/500 000 olan bir haritada iki şehir arasındaki uzaklık 3 cm’dir. Bu iki şehir arasındaki gerçek uzaklık kaç km’dir?',['1,5','5','15','150','1500'],2,'3 · 500 000 = 1 500 000 cm = 15 km.',15],
['m11',6,'x ile y ters orantılıdır. x = 4 iken y = 9 olduğuna göre x = 6 iken y kaçtır?',['4','6','8','12','13,5'],1,'x·y sabit = 36 ⇒ 6·y = 36 ⇒ y = 6.',6],
['m11',7,'a/b = 2/3 ve b/c = 4/5 olduğuna göre a + c = 46 ise b kaçtır?',['16','20','24','30','36'],2,'b ortak yapılır: a : b : c = 8 : 12 : 15 ⇒ a + c = 23k = 46 ⇒ k = 2 ⇒ b = 24.',24],
['m11',7,'120 000 TL’lik bir miras üç kardeş arasında 2 : 3 : 5 oranında paylaştırılıyor. En büyük pay kaç TL’dir?',['24 000','36 000','48 000','60 000','72 000'],3,'10k = 120 000 ⇒ k = 12 000 ⇒ en büyük pay 5k = 60 000 TL.',60000],
['m11',8,'x sayısı y ile doğru, z ile ters orantılıdır. y = 4 ve z = 2 iken x = 10’dur. y = 6 ve z = 5 olduğunda x kaçtır?',['4','5','6','8','12'],2,'x = k·y/z ⇒ 10 = k·4/2 ⇒ k = 5. x = 5·6/5 = 6.',6],
['m11',8,'Özdeş 3 musluk bir havuzun yarısını 6 saatte doldurmaktadır. Bu musluklardan 4 tanesi havuzun tamamını kaç saatte doldurur?',['6','8','9','12','16'],2,'3 musluk tamamını 12 saatte doldurur ⇒ 3·12 = 4·t ⇒ t = 9.',9],
['m11',8,'a/b = c/d = 3/4 olduğuna göre (a + 2c)/(b + 2d) oranı kaçtır?',['3/8','1/2','3/4','1','3/2'],2,'Orantının özelliği: aynı katsayılarla toplamın oranı yine 3/4’tür.',0.75],
['m11',8,'Ali’nin yaşının Veli’nin yaşına oranı 3/4’tür. 6 yıl sonra bu oran 4/5 olacağına göre Ali bugün kaç yaşındadır?',['12','15','18','21','24'],2,'(3k + 6)/(4k + 6) = 4/5 ⇒ 15k + 30 = 16k + 24 ⇒ k = 6 ⇒ Ali 18.',18],
['m11',9,'Bir sınıfta kız öğrenci sayısının erkek öğrenci sayısına oranı 3/5’tir. Sınıfa 4 kız öğrenci katılınca kız ve erkek sayıları eşit oluyor. Başlangıçta sınıfta kaç öğrenci vardır?',['8','12','16','20','24'],2,'(3k + 4) = 5k ⇒ k = 2 ⇒ başlangıç 8k = 16.',16],
['m11',9,'Bir otomobil 100 km’de 7 litre yakıt harcamaktadır. Yakıtın litresi 40 TL olduğuna göre bu otomobille 350 km yol için kaç TL yakıt harcanır?',['840','900','980','1050','1400'],2,'350 km’de 3,5·7 = 24,5 L ⇒ 24,5·40 = 980 TL.',980],
['m11',9,'a, b, c pozitif sayılardır.<br>a · b = 12<br>b · c = 20<br>a · c = 15<br>olduğuna göre a · b · c kaçtır?',['47','50','60','120','3600'],2,'Taraf tarafa çarpılır: (abc)² = 12·20·15 = 3600 ⇒ abc = 60.',60],
['m11',9,'5 kişi günde 6 saat çalışarak bir işi 8 günde bitirmektedir. Aynı hızda çalışan 4 kişi günde 5 saat çalışarak bu işi kaç günde bitirir?',['9','10','11','12','15'],3,'Kişi × saat × gün sabit: 5·6·8 = 4·5·d ⇒ d = 12.',12],
['m11',9,'Birbirine geçmiş iki dişli çarktan 40 dişli olanı 15 tur attığında 24 dişli olanı kaç tur atar?',['9','18','20','25','30'],3,'Diş × tur sabit: 40·15 = 24·n ⇒ n = 25.',25],
['m11',10,'x, y, z pozitif sayılardır.<br>x/(y + z) = 1<br>y/(x + z) = 1/3<br>olduğuna göre (x + y)/z oranı kaçtır?',['2','5/2','3','4','5'],2,'x = y + z ve 3y = x + z = y + 2z ⇒ y = z, x = 2z. (x + y)/z = 3z/z = 3.',3],
['m11',10,'1200 TL, yaşları 2, 3 ve 6 olan üç kardeş arasında yaşlarıyla ters orantılı olarak paylaştırılıyor. En küçük kardeşin payı kaç TL’dir?',['200','400','500','600','800'],3,'1/2 : 1/3 : 1/6 = 3 : 2 : 1 ⇒ 6k = 1200 ⇒ k = 200. En küçük kardeş (2 yaş) 3k = 600 TL alır.',600]
);
OZET.push(['m11','Oran ve Orantı',[
 'Oran: aynı birimli iki çokluğun bölümü (birimsiz). Orantı: oranların eşitliği; a/b = c/d ⇒ ad = bc.',
 'Ortak k: a/3 = b/4 = c/5 = k ⇒ a = 3k … Toplamlar ve farklar k ile hesaplanır. (ma + nc)/(mb + nd) aynı orandır.',
 'Doğru orantı: y/x sabit (fiyat-miktar, yol-yakıt). Ters orantı: x·y sabit (işçi-süre, hız-süre, diş-tur).',
 'Bileşik orantı: x = k·y/z. İş problemlerinde kişi × saat × gün sabittir.',
 'Oran birleştirme: a/b = 2/3, b/c = 4/5 ⇒ b ortak yapılır: 8 : 12 : 15.',
 'Paylaştırma: doğru orantıda a : b : c; ters orantıda 1/a : 1/b : 1/c (paydalar eşitlenerek tam sayıya çevrilir).',
 'Ölçek = harita / gerçek. 1/100 000 ölçekte 1 cm = 1 km. Orta orantılı: x² = ab.'],
 'Ters orantılı paylaştırmada en büyük payı en küçük sayıya (örneğin en küçük yaşa) sahip olan alır.',
 [[SK.tablo(['Durum','Orantı türü','Sabit olan'],[['Fiyat – miktar','Doğru','birim fiyat'],['İşçi – süre','Ters','işçi × süre'],['Hız – süre (aynı yol)','Ters','hız × süre'],['Dişli: diş – tur','Ters','diş × tur'],['Harita – gerçek','Doğru','ölçek']]),'Doğru ve ters orantı örnekleri']]]);
GEN.ekle({
 m11a:()=>{const p=R(1,7),q=R(2,9);if(p===q||gcd(p,q)!==1)return null;const k=R(2,12);return SN(p*k,[q*k,(p+q)*k/2,p*k+k,k],'m11',1,`a/b = ${p}/${q} ve a + b = ${(p+q)*k} olduğuna göre a kaçtır?`,`a = ${p}k, b = ${q}k ⇒ ${p+q}k = ${(p+q)*k} ⇒ k = ${k} ⇒ a = <b>${p*k}</b>.`)},
 m11b:()=>{const a=R(2,5),b=R(a+1,7),c=R(b+1,9),k=R(2,8);const i=P([0,1,2]);const L=[a,b,c];return SN(L[i]*k,L.filter((x,j)=>j!==i).map(x=>x*k).concat([k,(a+b+c)]),'m11',1,`a/${a} = b/${b} = c/${c} ve a + b + c = ${(a+b+c)*k} olduğuna göre ${'abc'[i]} kaçtır?`,`a = ${a}k, b = ${b}k, c = ${c}k ⇒ ${a+b+c}k = ${(a+b+c)*k} ⇒ k = ${k} ⇒ ${'abc'[i]} = <b>${L[i]*k}</b>.`)},
 m11c:()=>{const n=R(3,12),g=R(4,20),m=R(2,20);if(m===n)return null;const d=n*g/m;if(!Number.isInteger(d))return null;return SN(d,[g*m/n,g+n-m,d+1,g],'m11',1,`${n} işçinin ${g} günde bitirdiği bir işi aynı hızda çalışan ${m} işçi kaç günde bitirir?`,`Ters orantı: ${n}·${g} = ${m}·x ⇒ x = <b>${d}</b>.`)},
 m11d:()=>{const o=P([100000,200000,250000,500000,1000000,2000000]),c=R(2,12);const v=c*o/100000;return SN(v,[v*10,v/10,c*o/1000,v+c],'m11',1,`Ölçeği 1/${o.toLocaleString('tr-TR')} olan bir haritada iki kent arası ${c} cm’dir. Gerçek uzaklık kaç km’dir?`,`${c}·${o.toLocaleString('tr-TR')} cm = ${(c*o).toLocaleString('tr-TR')} cm = <b>${fmt(v)}</b> km.`)},
 m11e:()=>{const p=R(1,5),q=R(p+1,7),r=R(2,6),s=R(r+1,8);// a/b=p/q, b/c=r/s => a:b:c = p*r : q*r : q*s
  const A=p*r,B=q*r,C=q*s;const g1=gcd(gcd(A,B),C);const a=A/g1,b=B/g1,c=C/g1;const k=R(1,4);return SN(b*k,[a*k,c*k,(a+c)*k,b*k+k],'m11',2,`a/b = ${p}/${q} ve b/c = ${r}/${s} olduğuna göre a + c = ${(a+c)*k} ise b kaçtır?`,`b ortak yapılır: a : b : c = ${a} : ${b} : ${c}. a + c = ${a+c}k = ${(a+c)*k} ⇒ k = ${k} ⇒ b = <b>${b*k}</b>.`)},
 m11f:()=>{const d1=P([20,24,30,36,40,48,60]),t1=R(5,20),d2=P([12,15,16,18,20,24,25,30,36,40,45,50,60]);if(d1===d2)return null;const t2=d1*t1/d2;if(!Number.isInteger(t2))return null;return SN(t2,[d2*t1/d1,t1+d1-d2,t2+1,t1],'m11',2,`Birbirine geçmiş iki dişliden ${d1} dişli olanı ${t1} tur attığında ${d2} dişli olanı kaç tur atar?`,`Diş × tur sabit: ${d1}·${t1} = ${d2}·n ⇒ n = <b>${t2}</b>.`)},
 m11g:()=>{const a=P([2,3,4]),b=P([3,4,6]),c=P([4,6,12]);if(a>=b||b>=c)return null;const L=c*b*a;const pa=1/a,pb=1/b,pc=1/c;const T=(pa+pb+pc);const k=R(2,9)*60;const top=Math.round(T*k);const v=Math.round(pa*k);if(Math.abs(pa*k-v)>1e-9||Math.abs(T*k-top)>1e-9)return null;return SN(v,[Math.round(pc*k),Math.round(pb*k),top/3,v+60],'m11',3,`${top} TL, yaşları ${a}, ${b} ve ${c} olan üç kardeşe yaşlarıyla ters orantılı olarak paylaştırılıyor. En küçük kardeşin payı kaç TL’dir?`,`Paylar 1/${a} : 1/${b} : 1/${c} oranındadır. En küçük yaştaki kardeşin payı ${top}·(1/${a})/(${fr(Math.round(T*L),L)}) = <b>${v}</b> TL.`)},
 m11h:()=>{const k1=R(3,9),h1=R(4,8),g1=R(5,12),k2=R(2,9),h2=R(4,10);const top=k1*h1*g1;const g2=top/(k2*h2);if(!Number.isInteger(g2)||k2===k1)return null;return SN(g2,[g2+1,g2-1,g1,top/k2],'m11',3,`${k1} kişi günde ${h1} saat çalışarak bir işi ${g1} günde bitiriyor. Aynı hızda çalışan ${k2} kişi günde ${h2} saat çalışarak işi kaç günde bitirir?`,`Kişi × saat × gün sabit: ${k1}·${h1}·${g1} = ${k2}·${h2}·d ⇒ d = <b>${g2}</b>.`)},
 m11i:()=>{const p=R(2,5),q=R(p+1,7);const t=R(2,8),k=R(2,8);// (p k + t)/(q k + t) = (p+1?)...
  const A=p*k+t,B=q*k+t;const g1=gcd(A,B);return SN(p*k,[q*k,A,p*k+1,k],'m11',3,`Ayşe’nin yaşının annesinin yaşına oranı ${p}/${q}’dir. ${t} yıl sonra bu oran ${A/g1}/${B/g1} olacağına göre Ayşe bugün kaç yaşındadır?`,`(${p}k + ${t})/(${q}k + ${t}) = ${A/g1}/${B/g1} ⇒ k = ${k} ⇒ Ayşe <b>${p*k}</b> yaşında.`)},
 m11j:()=>{const a=R(2,6),b=R(2,6),c=R(2,6);return SN(a*b*c,[a*b+b*c+a*c,(a*b*c)**2,a+b+c,a*b*c+1],'m11',3,`a, b, c pozitif sayılardır. a·b = ${a*b}, b·c = ${b*c}, a·c = ${a*c} olduğuna göre a·b·c kaçtır?`,`(abc)² = ${a*b}·${b*c}·${a*c} = ${(a*b*c)**2} ⇒ abc = <b>${a*b*c}</b>.`)}
});
})();
