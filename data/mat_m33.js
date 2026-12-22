// Matematik m33 — Diziler: Aritmetik ve Geometrik Dizi, Toplam Sembolü. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;const sp=n=>'<sup>'+n+'</sup>';
TBILGI.push(
['m33','Tanım kümesi pozitif doğal sayılar olan fonksiyonlara [[dizi]] denir.',['seri','küme','polinom'],['dizi']],
['m33','Bir dizinin n. terimini veren ifadeye [[genel terim]] denir.',['ilk terim','ortak fark','toplam'],['aₙ']],
['m33','Terimleri bir önceki terimlere bağlı olarak tanımlanan dizilere [[indirgemeli (rekürsif)]] diziler denir.',['sabit','sonlu','geometrik olmayan'],['özyinelemeli']],
['m33','Her terimi bir öncekinden aynı sayı kadar fazla olan diziye [[aritmetik dizi]] denir.',['geometrik dizi','sabit dizi','harmonik dizi'],['aritmetik']],
['m33','Aritmetik dizide ardışık iki terimin farkına [[ortak fark]] denir.',['ortak çarpan','genel terim','toplam'],['r ya da d']],
['m33','Aritmetik dizide aₙ = a₁ + [[(n − 1)·d]]dir.',['n·d','(n + 1)·d','d/(n − 1)'],['(n−1)d']],
['m33','Aritmetik dizide aₙ = aₖ + [[(n − k)·d]]dir.',['(n + k)·d','n·k·d','(k − n)·d'],['(n−k)d']],
['m33','Aritmetik dizide herhangi bir terim, kendisine eşit uzaklıktaki iki terimin [[aritmetik ortalamasıdır]].',['geometrik ortalamasıdır','toplamıdır','çarpımıdır'],['ortalaması']],
['m33','Aritmetik dizide ilk n terimin toplamı Sₙ = [[n(a₁ + aₙ)/2]]dir.',['n·a₁·aₙ','(a₁ + aₙ)/n','n²·d'],['n(a1+an)/2']],
['m33','1 + 2 + 3 + … + n toplamı [[n(n + 1)/2]]dir.',['n²','n(n − 1)/2','2n + 1'],['n(n+1)/2']],
['m33','İlk n tek sayının toplamı [[n²]]dir.',['n(n + 1)','2n','n²/2'],['n kare']],
['m33','Her terimi bir öncekinin aynı sayıyla çarpımı olan diziye [[geometrik dizi]] denir.',['aritmetik dizi','sabit dizi','harmonik dizi'],['geometrik']],
['m33','Geometrik dizide ardışık iki terimin oranına [[ortak çarpan (oran)]] denir.',['ortak fark','genel terim','ilk terim'],['r']],
['m33','Geometrik dizide aₙ = a₁ · [[rⁿ⁻¹]]dir.',['rⁿ','(n − 1)r','r/n'],['r üzeri n−1']],
['m33','Geometrik dizide herhangi bir terimin karesi, eşit uzaklıktaki iki terimin [[çarpımına]] eşittir.',['toplamına','farkına','ortalamasına'],['çarpımı']],
['m33','Geometrik dizide ilk n terimin toplamı (r ≠ 1) Sₙ = [[a₁(rⁿ − 1)/(r − 1)]]dir.',['a₁·rⁿ','n·a₁·r','a₁(r − 1)/(rⁿ − 1)'],['a1(r^n−1)/(r−1)']],
['m33','|r| < 1 olan sonsuz geometrik dizinin terimleri toplamı [[a₁/(1 − r)]]dir.',['a₁/(r − 1)','a₁·r','sonsuzdur'],['a1/(1−r)']],
['m33','Terimleri sürekli artan diziye [[artan dizi]] denir.',['azalan dizi','sabit dizi','alterne dizi'],['monoton artan']],
['m33','aₙ₊₁ − aₙ > 0 ise dizi [[artandır]].',['azalandır','sabittir','tanımsızdır'],['artan']],
['m33','Σ (sigma) sembolü bir dizinin terimlerinin [[toplamını]] göstermek için kullanılır.',['çarpımını','farkını','limitini'],['toplamı']],
['m33','Σ(k=1’den n’ye) c = [[n·c]]dir (c sabit).',['c','c/n','n + c'],['n c']],
['m33','Σ(aₖ + bₖ) = Σaₖ + [[Σbₖ]]dir.',['Σaₖ·Σbₖ','bₖ','Σ(aₖbₖ)'],['Σb']],
['m33','Σ(c·aₖ) = [[c·Σaₖ]]dır.',['Σaₖ + c','c + aₖ','Σaₖ/c'],['c Σa']],
['m33','1² + 2² + … + n² toplamı [[n(n + 1)(2n + 1)/6]]dır.',['n²(n + 1)²/4','n(n + 1)/2','n³'],['kareler toplamı formülü']],
['m33','1³ + 2³ + … + n³ toplamı [[(n(n + 1)/2)²]]dir.',['n(n + 1)(2n + 1)/6','n⁴','n²(n − 1)'],['küpler toplamı']],
['m33','Fibonacci dizisinde her terim, kendinden önceki [[iki terimin toplamıdır]].',['terimin iki katıdır','iki terimin çarpımıdır','terimin karesidir'],['iki terim toplamı']],
['m33','Aritmetik dizide Sₙ ifadesi n’ye göre en çok [[ikinci dereceden]] bir polinomdur.',['üçüncü dereceden','birinci dereceden olamaz','üstel'],['ikinci derece']],
['m33','Sₙ verilen bir dizide aₙ = Sₙ − [[Sₙ₋₁]] (n ≥ 2) ile bulunur.',['Sₙ₊₁','S₁','n'],['bir önceki toplam']],
['m33','Bileşik faiz ve nüfus artışı gibi her dönem aynı oranda değişen durumlar [[geometrik dizi]] ile modellenir.',['aritmetik dizi','sabit dizi','Fibonacci dizisi'],['geometrik']],
['m33','Her ay aynı miktar artırılan birikim gibi durumlar [[aritmetik dizi]] ile modellenir.',['geometrik dizi','harmonik dizi','üstel dizi'],['aritmetik']]
);
TSORU.push(
['m33',5,'İlk terimi 7, ortak farkı 4 olan aritmetik dizinin 15. terimi kaçtır?',['59','61','63','67','71'],2,'7 + 14·4 = 63.',63],
['m33',5,'İlk terimi 3, ortak çarpanı 2 olan geometrik dizinin 6. terimi kaçtır?',['48','64','96','192','384'],2,'3·2⁵ = 96.',96],
['m33',5,'1 + 2 + 3 + … + 40 toplamı kaçtır?',['780','800','820','840','1600'],2,'40·41/2 = 820.',820],
['m33',6,'Bir aritmetik dizide a₄ = 13 ve a₉ = 33 olduğuna göre a₁ kaçtır?',['−1','1','3','4','5'],1,'5d = 20 ⇒ d = 4 ⇒ a₁ = 13 − 12 = 1.',1],
['m33',6,'Bir geometrik dizide a₂ = 6 ve a₅ = 162 olduğuna göre a₁ kaçtır?',['1','2','3','4','6'],1,'r³ = 27 ⇒ r = 3 ⇒ a₁ = 2.',2],
['m33',6,'aₙ = 3n − 2 genel terimli dizinin ilk 20 teriminin toplamı kaçtır?',['570','580','590','600','610'],2,'a₁ = 1, a₂₀ = 58 ⇒ 20·59/2 = 590.',590],
['m33',7,'Σ(k = 1’den 10’a) (2k + 3) toplamı kaçtır?',['110','130','140','150','160'],2,'2·55 + 30 = 140.',140],
['m33',7,'x, 12, y sayıları sırasıyla bir geometrik dizinin ardışık terimleridir. x·y çarpımı kaçtır?',['24','72','120','144','288'],3,'12² = x·y = 144.',144],
['m33',8,'İlk terimi 5 olan bir aritmetik dizinin ilk 10 teriminin toplamı 230 olduğuna göre ortak farkı kaçtır?',['2','3','4','5','6'],2,'10(2·5 + 9d)/2 = 230 ⇒ 10 + 9d = 46 ⇒ d = 4.',4],
['m33',8,'1 + 3 + 9 + … + 3⁷ toplamı kaçtır?',['1093','2186','3280','3279','6560'],2,'(3⁸ − 1)/(3 − 1) = 6560/2 = 3280.',3280],
['m33',8,'Bir tiyatro salonunun ilk sırasında 18 koltuk vardır ve her sırada bir öncekinden 2 fazla koltuk bulunur. 15 sıralı salonda toplam kaç koltuk vardır?',['420','450','480','510','540'],2,'Son sıra 18 + 28 = 46 ⇒ 15·(18 + 46)/2 = 480.',480],
['m33',8,'Sonsuz geometrik dizi 12 + 6 + 3 + 3/2 + … toplamı kaçtır?',['18','21','24','27','36'],2,'12/(1 − 1/2) = 24.',24],
['m33',9,'Bir dizinin ilk n teriminin toplamı Sₙ = n² + 4n olduğuna göre a₁₀ kaçtır?',['21','23','25','27','140'],1,'a₁₀ = S₁₀ − S₉ = 140 − 117 = 23.',23],
['m33',9,'a₁ = 2 ve aₙ₊₁ = 2aₙ − 1 olarak tanımlanan dizinin 6. terimi kaçtır?',['17','31','33','63','65'],2,'2, 3, 5, 9, 17, 33.',33],
['m33',9,'Bir aritmetik dizide a₃ + a₈ = 40 olduğuna göre ilk 10 terimin toplamı kaçtır?',['160','180','200','220','400'],2,'a₁ + a₁₀ = a₃ + a₈ = 40 ⇒ S₁₀ = 10·40/2 = 200.',200],
['m33',9,'Bir topun bırakıldığı yükseklik 8 m’dir. Top her yere çarpışında bir önceki yüksekliğin 3/4’ü kadar yükselmektedir. Top duruncaya kadar toplam kaç metre yol alır?',['32','48','56','64','72'],2,'Aşağı: 8/(1 − 3/4) = 32; yukarı: 6/(1 − 3/4) = 24 ⇒ 56.',56],
['m33',10,'Bir aritmetik dizinin ilk 3 teriminin toplamı 21, çarpımı 280’dir. Dizi artan olduğuna göre 10. terimi kaçtır?',['28','30','31','34','37'],2,'Terimler 7 − d, 7, 7 + d: 7(49 − d²) = 280 ⇒ d² = 9 ⇒ d = 3 ⇒ a₁ = 4 ⇒ a₁₀ = 4 + 27 = 31.',31],
['m33',10,'Σ(k = 1’den 8’e) k² toplamı kaçtır?',['164','184','204','224','296'],2,'8·9·17/6 = 204.',204],
['m33',10,'Bir şehrin nüfusu her yıl %10 artmaktadır. Nüfus 200 000 iken 3 yıl sonra kaç olur?',['260 000','264 000','266 000','266 200','272 000'],3,'200 000·1,1³ = 200 000·1,331 = 266 200.',266200]
);
OZET.push(['m33','Diziler',[
 'Dizi: tanım kümesi pozitif doğal sayılar. Genel terim aₙ; indirgemeli dizide terim öncekilerden bulunur.',
 'Aritmetik: aₙ = a₁ + (n − 1)d; aₙ = aₖ + (n − k)d; ortadaki terim uçların ortalaması; Sₙ = n(a₁ + aₙ)/2.',
 'Geometrik: aₙ = a₁rⁿ⁻¹; ortadaki terimin karesi uçların çarpımı; Sₙ = a₁(rⁿ − 1)/(r − 1); |r| < 1 ise sonsuz toplam a₁/(1 − r).',
 'Hazır toplamlar: 1 + … + n = n(n + 1)/2; ilk n tek sayı n²; kareler n(n + 1)(2n + 1)/6; küpler (n(n + 1)/2)².',
 'Σ özellikleri: sabit n kez toplanır; toplam ayrılır; sabit çarpan dışarı çıkar.',
 'Sₙ verilirse aₙ = Sₙ − Sₙ₋₁. Uçlardan eşit uzaklıktaki terimlerin toplamı (aritmetik) eşittir.'],
 'Toplam sorusunda önce dizinin aritmetik mi geometrik mi olduğuna karar ver; terim sayısını doğru say.',
 [[SK.tablo(['','Aritmetik','Geometrik'],[['Kural','aₙ₊₁ = aₙ + d','aₙ₊₁ = aₙ · r'],['Genel terim','a₁ + (n − 1)d','a₁ · rⁿ⁻¹'],['Toplam','n(a₁ + aₙ)/2','a₁(rⁿ − 1)/(r − 1)']]),'Aritmetik ve geometrik dizi karşılaştırması']]]);
GEN.ekle({
 m33a:()=>{const a=R(-10,15),d=R(-6,8),n=R(8,40);if(!d)return null;const v=a+(n-1)*d;return SN(v,[a+n*d,a+(n-2)*d,n*d,v+a].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m33',1,`İlk terimi ${a}, ortak farkı ${d} olan aritmetik dizinin ${n}. terimi kaçtır?`,`a${sub(n)} = ${a} + ${n-1}·(${d}) = <b>${v}</b>.`)},
 m33b:()=>{const a=R(1,5),r=P([2,3,-2]),n=R(4,7);const v=a*r**(n-1);return SN(v,[a*r**n,a*r**(n-2),a*(n-1)*r,-v].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m33',1,`İlk terimi ${a}, ortak çarpanı ${r} olan geometrik dizinin ${n}. terimi kaçtır?`,`${a}·(${r})${sp(n-1)} = <b>${v}</b>.`)},
 m33c:()=>{const n=R(15,100);const v=n*(n+1)/2;return SN(v,[n*n,n*(n-1)/2,v+n,n*(n+1)].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'m33',1,`1 + 2 + 3 + … + ${n} toplamı kaçtır?`,`${n}·${n+1}/2 = <b>${v}</b>.`)},
 m33d:()=>{const a1=R(-8,10),d=R(-5,7),p=R(2,6),q=p+R(2,7);if(!d)return null;const ap=a1+(p-1)*d,aq=a1+(q-1)*d;return SN(a1,[a1+d,a1-d,ap-p*d,d].filter((x,i,a)=>x!==a1&&a.indexOf(x)===i),'m33',2,`Bir aritmetik dizide a${sub(p)} = ${ap} ve a${sub(q)} = ${aq} olduğuna göre a₁ kaçtır?`,`${q-p}d = ${aq-ap} ⇒ d = ${d} ⇒ a₁ = ${ap} − ${p-1}·(${d}) = <b>${a1}</b>.`)},
 m33e:()=>{const a=R(1,5),r=P([2,3,-2,-3]),p=R(1,3),q=p+P([2,3]);const ap=a*r**(p-1),aq=a*r**(q-1);if(Math.abs(aq)>2000)return null;const k=q-p;if(k%2===0&&r<0)return null;return SN(a,[a*Math.abs(r),ap,a+1,r].filter((x,i,ar)=>x!==a&&ar.indexOf(x)===i),'m33',2,`Bir geometrik dizide a${sub(p)} = ${ap} ve a${sub(q)} = ${aq} olduğuna göre a₁ kaçtır?`.replace('a<sub>1</sub> = '+ap+' ve','a₁ = '+ap+' ve'),`r${sp(k)} = ${aq}/${ap} = ${r**k} ⇒ r = ${r} ⇒ a₁ = <b>${a}</b>.`)},
 m33f:()=>{const p=R(2,6),q=R(-6,6),n=R(10,30);const a1=p+q,an=p*n+q;const v=n*(a1+an)/2;return SN(v,[n*an,n*(a1+an),v+n,p*n*n].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'m33',2,`aₙ = ${p}n ${q<0?'− '+(-q):q?'+ '+q:''} genel terimli dizinin ilk ${n} teriminin toplamı kaçtır?`,`a₁ = ${a1}, a${sub(n)} = ${an} ⇒ ${n}·(${a1} + ${an})/2 = <b>${v}</b>.`)},
 m33g:()=>{const p=R(1,5),q=R(-5,8),n=R(5,20);const v=p*n*(n+1)/2+q*n;return SN(v,[p*n*(n+1)/2+q,p*n*n+q*n,v+q,p*n*(n-1)/2+q*n].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'m33',2,`k = 1, 2, …, ${n} için Σ(${p===1?'':p}k ${q<0?'− '+(-q):'+ '+q}) toplamı kaçtır?`,`${p}·${n*(n+1)/2} ${q<0?'− '+(-q*n):'+ '+q*n} = <b>${v}</b>.`)},
 m33h:()=>{const a=R(1,8),n=R(8,20),d=R(2,7);const S=n*(2*a+(n-1)*d)/2;return SN(d,[d+1,d-1,2*d,a],'m33',2,`İlk terimi ${a} olan bir aritmetik dizinin ilk ${n} teriminin toplamı ${S} olduğuna göre ortak farkı kaçtır?`,`${n}(2·${a} + ${n-1}d)/2 = ${S} ⇒ <b>d = ${d}</b>.`)},
 m33i:()=>{const a=R(1,4),r=P([2,3]),n=R(4,8);const v=a*(r**n-1)/(r-1);return SN(v,[a*r**n,a*(r**(n-1)-1)/(r-1),v+a,a*r**(n-1)].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m33',2,`${a===1?'1':a} + ${a*r} + ${a*r*r} + … + ${a===1?'':a+'·'}${r}${sp(n-1)} toplamı kaçtır?`,`${n} terim, r = ${r}: ${a}(${r}${sp(n)} − 1)/(${r} − 1) = <b>${v}</b>.`)},
 m33j:()=>{const a=P([6,8,9,10,12,16,18,20,24,27,32]),r=P([[1,2],[1,3],[2,3],[1,4],[3,4]]);const S=a*r[1]/(r[1]-r[0]);if(!Number.isInteger(S*2))return null;return SN(S,[a*2,S+a,a/(1-r[0]/r[1])*r[0]/r[1],S*2].map(x=>+x.toFixed(2)).filter((x,i,ar)=>x!==S&&ar.indexOf(x)===i),'m33',2,`İlk terimi ${a} ve ortak çarpanı ${r[0]}/${r[1]} olan sonsuz geometrik dizinin terimleri toplamı kaçtır?`,`${a}/(1 − ${r[0]}/${r[1]}) = <b>${fmt(S)}</b>.`)},
 m33k:()=>{const p=R(1,3),q=R(-4,6),n=R(5,15);const Sn=k=>p*k*k+q*k;const v=Sn(n)-Sn(n-1);return SN(v,[Sn(n),v+2*p,v-2*p,Sn(n)/n].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'m33',3,`Bir dizinin ilk n teriminin toplamı Sₙ = ${p===1?'':p}n² ${q<0?'− '+(-q)+'n':q?'+ '+q+'n':''} olduğuna göre a${sub(n)} kaçtır?`,`a${sub(n)} = S${sub(n)} − S${sub(n-1)} = ${Sn(n)} − ${Sn(n-1)} = <b>${v}</b>.`)},
 m33l:()=>{const a=R(1,4),m=P([2,3]),c=R(-2,2),n=R(5,7);let x=a;const L=[a];for(let i=1;i<n;i++){x=m*x+c;L.push(x)}return SN(x,[L[n-2],m*x+c,x+1,L[n-2]*m].filter((y,i,ar)=>y!==x&&ar.indexOf(y)===i),'m33',2,`a₁ = ${a} ve aₙ₊₁ = ${m}aₙ ${c<0?'− '+(-c):c?'+ '+c:''} olarak tanımlanan dizinin ${n}. terimi kaçtır?`,`Terimler: ${L.join(', ')} ⇒ <b>${x}</b>.`)}
});
function sub(n){return '<sub>'+n+'</sub>'}
})();
