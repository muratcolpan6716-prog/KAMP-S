// Matematik m19 — İkinci Dereceden Fonksiyonlar ve Parabol. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;const t=c=>c===0?'':(c<0?' − ':' + ')+Math.abs(c);const kar=(a,b,c)=>`${a===1?'':a===-1?'−':a}x²${b===0?'':(b<0?' − ':' + ')+(Math.abs(b)===1?'':Math.abs(b))+'x'}${t(c)}`;
TBILGI.push(
['m19','f(x) = ax² + bx + c (a ≠ 0) biçimindeki fonksiyonlara [[ikinci dereceden]] fonksiyon denir.',['birinci dereceden','üçüncü dereceden','sabit'],['karesel']],
['m19','İkinci dereceden fonksiyonun grafiğine [[parabol]] denir.',['hiperbol','doğru','çember'],['parabol']],
['m19','a > 0 ise parabolün kolları [[yukarı]] doğrudur.',['aşağı','sağa','sola'],['yukarıya']],
['m19','a < 0 ise parabolün kolları [[aşağı]] doğrudur.',['yukarı','sağa','yatay'],['aşağıya']],
['m19','Parabolün tepe noktasının apsisi [[r = −b/(2a)]] formülüyle bulunur.',['r = b/(2a)','r = −2a/b','r = −c/a'],['−b/2a']],
['m19','Tepe noktasının ordinatı [[k = f(r)]] değeridir.',['k = f(0)','k = c','k = −b'],['f(r)']],
['m19','Tepe noktasının ordinatı k = (4ac − b²)/(4a) formülüyle de [[bulunabilir]].',['bulunamaz','yalnız a = 1 iken bulunur','b = 0 iken bulunur'],['hesaplanabilir']],
['m19','Parabol, tepe noktasından geçen [[x = r]] doğrusuna göre simetriktir.',['y = k','y = x','x = 0'],['simetri ekseni x = r']],
['m19','a > 0 olan parabolün en küçük değeri [[tepe noktasının ordinatıdır]].',['c değeridir','sıfırdır','tepe apsisidir'],['k']],
['m19','a < 0 olan parabolün en büyük değeri [[tepe noktasının ordinatıdır]].',['b değeridir','c değeridir','a değeridir'],['k']],
['m19','Parabolün y eksenini kestiği noktanın ordinatı [[c]]dir.',['a','b','−b/2a'],['sabit terim']],
['m19','Parabolün x eksenini kestiği noktalar ax² + bx + c = 0 denkleminin [[kökleridir]].',['katsayılarıdır','tepe noktasıdır','simetri eksenidir'],['çözümleridir']],
['m19','Δ = b² − 4ac > 0 ise parabol x eksenini [[iki farklı noktada]] keser.',['bir noktada','hiç','sonsuz noktada'],['iki noktada']],
['m19','Δ = 0 ise parabol x eksenine [[teğettir]].',['paraleldir','iki noktada keser','diktir'],['bir noktada değer']],
['m19','Δ < 0 ise parabol x eksenini [[kesmez]].',['iki noktada keser','teğettir','dikey keser'],['kesişmez']],
['m19','Tepe noktası T(r, k) olan parabol f(x) = a(x − r)² + [[k]] biçiminde yazılabilir.',['r','a','−k'],['k']],
['m19','x eksenini x₁ ve x₂ noktalarında kesen parabol f(x) = a(x − x₁)([[x − x₂]]) biçiminde yazılabilir.',['x + x₂','x − x₁','x₂ − 1'],['x − x₂']],
['m19','Parabolün x eksenini kestiği iki noktanın orta noktasının apsisi [[tepe noktasının apsisine]] eşittir.',['c değerine','a değerine','sıfıra'],['r değerine']],
['m19','|a| büyüdükçe parabolün kolları [[daralır]].',['genişler','değişmez','aşağı döner'],['dikleşir']],
['m19','f(x) = x² grafiği 3 birim sağa kaydırılırsa [[f(x) = (x − 3)²]] elde edilir.',['f(x) = (x + 3)²','f(x) = x² − 3','f(x) = x² + 3'],['(x−3)²']],
['m19','f(x) = x² grafiği 2 birim yukarı kaydırılırsa [[f(x) = x² + 2]] elde edilir.',['f(x) = (x + 2)²','f(x) = x² − 2','f(x) = (x − 2)²'],['x²+2']],
['m19','y = mx + n doğrusu ile parabolün kesişimi için denklemler [[eşitlenir]].',['çarpılır','bölünür','toplanır'],['ortak çözülür']],
['m19','Doğru ile parabolün ortak denkleminde Δ = 0 ise doğru parabole [[teğettir]].',['diktir','paraleldir','iki noktada keser'],['teğet']],
['m19','Kapalı aralıkta en büyük ve en küçük değer bulunurken tepe noktası ile [[aralığın uç noktaları]] karşılaştırılır.',['yalnız tepe noktası','yalnız c değeri','x eksenini kestiği noktalar'],['uç değerler']],
['m19','Tepe noktası verilen aralığın dışında ise en büyük ve en küçük değerler [[uç noktalarda]] alınır.',['tepe noktasında','orijinde','köklerde'],['aralık uçlarında']],
['m19','Çevresi sabit olan dikdörtgenler içinde alanı en büyük olan [[karedir]].',['ince uzun dikdörtgendir','üçgendir','yamuktur'],['kare']],
['m19','Yukarı atılan bir cismin yüksekliği h(t) = −5t² + v₀t biçiminde verilirse en yüksek nokta [[tepe noktasıdır]].',['köktür','y eksenidir','sıfırdır'],['parabolün tepesi']],
['m19','a > 0 ve c < 0 ise parabol x eksenini mutlaka [[iki farklı noktada]] keser.',['hiç','bir noktada','teğet olarak'],['iki noktada']],
['m19','f(x) = ax² + bx + c için f(r + h) = f(r − h) eşitliği parabolün [[simetrik]] olduğunu gösterir.',['tek','periyodik','sabit'],['simetri']],
['m19','Görüntü kümesi a > 0 için [k, ∞), a < 0 için [[(−∞, k]]] aralığıdır.',['[k, ∞)','(−∞, ∞)','[0, k]'],['(−∞,k]']]
);
TSORU.push(
['m19',5,'f(x) = x² − 6x + 5 parabolünün tepe noktasının ordinatı kaçtır?',['−4','−3','3','4','5'],0,'r = 6/2 = 3, f(3) = 9 − 18 + 5 = −4.',-4],
['m19',5,'f(x) = 2x² − 8x + 1 parabolünün simetri ekseninin denklemi hangisidir?',['x = −2','x = 1','x = 2','x = 4','y = 2'],2,'r = 8/4 = 2 ⇒ x = 2.'],
['m19',5,'f(x) = −x² + 4x + 3 fonksiyonunun alabileceği en büyük değer kaçtır?',['3','4','5','7','8'],3,'r = 2, f(2) = −4 + 8 + 3 = 7.',7],
['m19',6,'f(x) = x² + mx + 9 parabolü x eksenine teğet olduğuna göre m’nin pozitif değeri kaçtır?',['3','4','6','8','9'],2,'Δ = m² − 36 = 0 ⇒ m = 6.',6],
['m19',6,'Tepe noktası T(2, −3) olan ve (0, 5) noktasından geçen parabolün denkleminde x²’nin katsayısı kaçtır?',['1','2','3','4','5'],1,'y = a(x − 2)² − 3; 5 = 4a − 3 ⇒ a = 2.',2],
['m19',6,'x eksenini (−1, 0) ve (5, 0) noktalarında kesen ve y eksenini (0, −10) noktasında kesen parabolün tepe noktasının ordinatı kaçtır?',['−18','−16','−12','−9','−8'],0,'y = a(x + 1)(x − 5); x = 0 ⇒ −5a = −10 ⇒ a = 2. r = 2 ⇒ y = 2·3·(−3) = −18.',-18],
['m19',7,'Aşağıda f(x) = ax² + bx + c parabolünün grafiği verilmiştir.'+SK.grafik({aralik:[-2,5,-4,5],fonks:[{f:x=>(x-1)*(x-3),ad:'f',adx:3.9}],nokta:[[1,0,'1'],[3,0,'3'],[0,3,'3']]})+'Buna göre f(4) kaçtır?',['1','2','3','4','5'],2,'Kökler 1 ve 3: f(x) = a(x − 1)(x − 3). f(0) = 3a = 3 ⇒ a = 1. f(4) = 3·1 = 3.',3],
['m19',7,'f(x) = x² − 4x + k fonksiyonunun görüntü kümesi [5, ∞) olduğuna göre k kaçtır?',['1','5','7','9','11'],3,'Tepe f(2) = 4 − 8 + k = k − 4 = 5 ⇒ k = 9.',9],
['m19',8,'y = 2x + n doğrusu y = x² − 4x + 10 parabolüne teğet olduğuna göre n kaçtır?',['−1','0','1','2','3'],2,'x² − 6x + 10 − n = 0, Δ = 36 − 40 + 4n = 0 ⇒ n = 1.',1],
['m19',8,'f(x) = x² − 2x − 3 fonksiyonunun [−2, 2] aralığındaki en büyük değeri ile en küçük değerinin toplamı kaçtır?',['−4','0','1','4','5'],2,'Tepe x = 1: f(1) = −4 (en küçük). Uçlar f(−2) = 5, f(2) = −3 ⇒ en büyük 5. Toplam 1.',1],
['m19',8,'Çevresi 40 m olan dikdörtgen biçimli bir bahçenin alanı en çok kaç m² olabilir?',['80','96','100','120','400'],2,'Kenarlar x ve 20 − x; alan x(20 − x) en büyük x = 10’da: 100.',100],
['m19',8,'Bir topun t saniyedeki yerden yüksekliği h(t) = −5t² + 30t + 2 metredir. Topun ulaşabileceği en büyük yükseklik kaç metredir?',['32','45','47','50','92'],2,'Tepe t = 3: h(3) = −45 + 90 + 2 = 47.',47],
['m19',9,'f(x) = ax² + bx + c parabolü için aşağıdakiler bilinmektedir.<br>• Kolları aşağı doğrudur.<br>• Tepe noktası II. bölgededir.<br>• y eksenini pozitif tarafta keser.<br>Buna göre a, b, c işaretleri sırasıyla hangisidir?',['−, −, +','−, +, +','+, −, +','−, −, −','+, +, −'],0,'a < 0. Tepe apsisi r = −b/(2a) < 0 ⇒ b ile a aynı işaretli ⇒ b < 0. c > 0.'],
['m19',9,'m bir gerçek sayı olmak üzere f(x) = x² − (m + 2)x + 2m parabollerinin tamamının geçtiği sabit noktanın apsisi kaçtır?',['−2','−1','0','1','2'],4,'f(x) = x² − 2x − m(x − 2). m’den bağımsız olması için x = 2 olmalı.',2],
['m19',9,'f(x) = x² − 6x + m parabolünün x eksenini kestiği noktalar A ve B’dir. |AB| = 4 birim olduğuna göre m kaçtır?',['3','4','5','6','8'],2,'Kökler 3 ± 2 ⇒ 1 ve 5 ⇒ çarpım m = 5.',5],
['m19',9,'Yukarı açılan bir parabolün tepe noktası T(3, 2) ve parabol (1, 10) noktasından geçmektedir. Buna göre parabolün y eksenini kestiği noktanın ordinatı kaçtır?',['14','16','18','20','22'],3,'y = a(x − 3)² + 2; 10 = 4a + 2 ⇒ a = 2. x = 0: 2·9 + 2 = 20.',20],
['m19',10,'Aşağıda tepe noktası T olan f parabolü ile A ve B noktaları verilmiştir.'+SK.grafik({aralik:[-1,7,-5,3],fonks:[{f:x=>(x-1)*(x-5),ad:'f',adx:5.6}],nokta:[[1,0,'A'],[5,0,'B'],[3,-4,'T']]})+'Kökleri 1 ve 5 olan f(x) = x² − 6x + 5 için ATB üçgeninin alanı kaç birimkaredir?',['4','6','8','10','12'],2,'Taban |AB| = 4, yükseklik |f(3)| = 4 ⇒ alan 4·4/2 = 8.',8],
['m19',10,'Bir sinema salonunda bilet 60 TL iken günde 300 bilet satılıyor. Bilet fiyatındaki her 5 TL’lik artış satışı 20 bilet azaltıyor. Günlük hasılatın en büyük olması için bilet fiyatı kaç TL olmalıdır?',['60','65','67,5','70','75'],2,'n tane 5 TL’lik artışta hasılat (60 + 5n)(300 − 20n) = −100n² + 300n + 18000. Tepe n = 300/200 = 1,5 ⇒ fiyat 60 + 7,5 = 67,5 TL.',67.5],
['m19',10,'f(x) = x² − 2mx + m² + m − 6 parabolünün tepe noktası y = 2x doğrusu üzerinde olduğuna göre m kaçtır?',['−6','−3','2','3','6'],0,'Tepe (m, m − 6). m − 6 = 2m ⇒ m = −6.',-6]
);
OZET.push(['m19','İkinci Dereceden Fonksiyonlar ve Parabol',[
 'f(x) = ax² + bx + c; a > 0 kollar yukarı (en küçük değer var), a < 0 kollar aşağı (en büyük değer var).',
 'Tepe: r = −b/(2a), k = f(r) = (4ac − b²)/(4a). Simetri ekseni x = r. Görüntü kümesi [k, ∞) ya da (−∞, k].',
 'Eksenler: y eksenini (0, c)’de; x eksenini kök sayısı kadar keser (Δ > 0 iki, Δ = 0 teğet, Δ < 0 yok).',
 'Yazım biçimleri: tepe biçimi a(x − r)² + k; kök biçimi a(x − x₁)(x − x₂). Köklerin ortası tepe apsisi.',
 'Öteleme: (x − h)² sağa h, + k yukarı k. |a| büyüdükçe kollar daralır.',
 'Doğru–parabol: eşitle; Δ > 0 iki nokta, Δ = 0 teğet, Δ < 0 kesişmez.',
 'Uygulamalar: en büyük alan, en yüksek nokta, en büyük kâr → tepe noktası. Kapalı aralıkta uçları da karşılaştır.'],
 'Kapalı aralık sorularında tepe aralığın dışında kalıyorsa cevap uç noktalardadır.',
 [[SK.grafik({aralik:[-1,6,-5,5],fonks:[{f:x=>x*x-4*x+3,ad:'a > 0',adx:4.6},{f:x=>-(x-2)*(x-2)+4,r:'#dc2626',ad:'a < 0',adx:4.3}],nokta:[[2,-1,'T₁'],[2,4,'T₂']]}),'Kolları yukarı ve aşağı açılan iki parabol ile tepe noktaları']]]);
GEN.ekle({
 m19a:()=>{const a=P([1,1,2,-1,-2,3]),r=R(-4,4),k=R(-9,9);const b=-2*a*r,c=a*r*r+k;return SN(k,[c,r,-k,k+a],'m19',1,`f(x) = ${kar(a,b,c)} parabolünün tepe noktasının ordinatı kaçtır?`,`r = −b/(2a) = ${r}, k = f(${r}) = <b>${k}</b>.`)},
 m19b:()=>{const a=P([1,2,-1,3,-2]),r=R(-5,5),k=R(-6,6);const b=-2*a*r,c=a*r*r+k;return SN(r,[-r,c,k,r+1],'m19',1,`f(x) = ${kar(a,b,c)} parabolünün simetri ekseni x = n doğrusu olduğuna göre n kaçtır?`,`r = −b/(2a) = ${fmt(-b)}/${2*a} = <b>${r}</b>.`)},
 m19c:()=>{const s=P([1,-1]),a=s*P([1,2]),r=R(-3,4),k=R(-8,8);const b=-2*a*r,c=a*r*r+k;return SN(k,[c,r,k+2*s,-k],'m19',2,`f(x) = ${kar(a,b,c)} fonksiyonunun alabileceği en ${s>0?'küçük':'büyük'} değer kaçtır?`,`a ${s>0?'> 0':'< 0'} ⇒ en ${s>0?'küçük':'büyük'} değer tepe noktasında: r = ${r}, f(${r}) = <b>${k}</b>.`)},
 m19d:()=>{const k=R(2,7);return SN(2*k,[k,k*k,4*k,2*k+2],'m19',2,`f(x) = x² + mx + ${k*k} parabolü x eksenine teğet olduğuna göre m’nin pozitif değeri kaçtır?`,`Δ = m² − 4·${k*k} = 0 ⇒ m = <b>${2*k}</b>.`)},
 m19e:()=>{const r=R(-4,4),k=R(-6,6),a=P([1,2,3,-1,-2]);const y0=a*r*r+k;return SN(a,[a+1,-a,y0-k,k],'m19',2,`Tepe noktası T(${r}, ${k}) olan ve (0, ${y0}) noktasından geçen parabolün denkleminde x²’nin katsayısı kaçtır?`,`y = a(x ${r<0?'+ '+(-r):'− '+r})² ${k<0?'− '+(-k):'+ '+k}; x = 0: ${y0} = ${r*r}a ${k<0?'− '+(-k):'+ '+k} ⇒ a = <b>${a}</b>.`)},
 m19f:()=>{const x1=R(-5,2),x2=x1+2*R(1,4),a=P([1,2,-1,3]);const r=(x1+x2)/2,k=a*(r-x1)*(r-x2),c=a*x1*x2;return SN(k,[c,r,-k,k-a],'m19',3,`x eksenini (${x1}, 0) ve (${x2}, 0) noktalarında kesen ve y eksenini (0, ${c}) noktasında kesen parabolün tepe noktasının ordinatı kaçtır?`,`y = a(x − x₁)(x − x₂); x = 0 ⇒ a = ${a}. r = ${r} ⇒ k = <b>${k}</b>.`)},
 m19g:()=>{const r=R(-3,4),k=R(-5,8);const c=r*r+k;return SN(c,[k,c+r,c-2*r,k*k],'m19',2,`f(x) = x² ${r>0?'− '+2*r+'x':r<0?'+ '+(-2*r)+'x':''} + m fonksiyonunun görüntü kümesi [${k}, ∞) olduğuna göre m kaçtır?`.replace('+ m','+ m'),`Tepe f(${r}) = m − ${r*r} = ${k} ⇒ m = <b>${c}</b>.`)},
 m19h:()=>{const p=R(-3,3),q=R(-3,3);// parabola x^2 + bx + c, line y = m x + n tangent
  const m=R(-4,4),b=R(-6,6),c=R(-5,10);// x^2+(b-m)x+(c-n)=0, Δ=(b-m)^2-4(c-n)=0 -> n = c-(b-m)^2/4
  if((b-m)%2)return null;const n=c-(b-m)**2/4;return SN(n,[c,n+1,n-1,c+(b-m)**2/4],'m19',3,`y = ${m===1?'':m===-1?'−':m}x + n doğrusu y = ${kar(1,b,c)} parabolüne teğet olduğuna göre n kaçtır?`.replace('y = 0x','y = 0·x'),`x² ${b-m===0?'':(b-m<0?'− ':'+ ')+Math.abs(b-m)+'x'} + ${c} − n = 0; Δ = 0 ⇒ n = <b>${fmt(n)}</b>.`)},
 m19i:()=>{const C=P([12,16,20,24,28,32,36,40,48,60,80]);const s=C/4;return SN(s*s,[C*C/16*2,s*(C/2),C*s,s*s-s],'m19',2,`Çevresi ${C} m olan dikdörtgen biçimli bir bahçenin alanı en çok kaç m² olabilir?`,`Kenarlar x ve ${C/2} − x; alan en büyük x = ${s} iken: <b>${s*s}</b> m².`)},
 m19j:()=>{const t0=R(1,5),v=10*t0,h0=R(0,20);const H=-5*t0*t0+v*t0+h0;return SN(H,[v*t0+h0,H-h0,H+5,5*t0*t0+h0],'m19',2,`Bir topun t saniyedeki yerden yüksekliği h(t) = −5t² + ${v}t ${h0?'+ '+h0:''} metredir. Topun ulaşabileceği en büyük yükseklik kaç metredir?`,`Tepe t = ${v}/10 = ${t0} s ⇒ h(${t0}) = <b>${H}</b> m.`)},
 m19k:()=>{const r=R(-2,4),d=R(1,4);const x1=r-d,x2=r+d;const m=x1*x2;return SN(m,[m+d,x1+x2,-m,r*r],'m19',3,`f(x) = x² ${r>0?'− '+2*r+'x':r<0?'+ '+(-2*r)+'x':''} + m parabolünün x eksenini kestiği noktalar A ve B’dir. |AB| = ${2*d} birim olduğuna göre m kaçtır?`,`Kökler ${r} ± ${d} ⇒ ${x1} ve ${x2} ⇒ m = çarpım = <b>${m}</b>.`)},
 m19l:()=>{const a=P([1,2,-1]),r=R(-3,3),k=R(-4,4),L=R(-4,0),U=R(1,5);if(U-L<2)return null;const f=x=>a*(x-r)**2+k;const vals=[f(L),f(U)];if(r>=L&&r<=U)vals.push(k);const mx=Math.max(...vals),mn=Math.min(...vals);const b=-2*a*r,c=a*r*r+k;return SN(mx+mn,[f(L)+f(U),mx-mn,k+mx,mn*2],'m19',3,`f(x) = ${kar(a,b,c)} fonksiyonunun [${L}, ${U}] aralığındaki en büyük değeri ile en küçük değerinin toplamı kaçtır?`,`Tepe x = ${r}${r>=L&&r<=U?' aralıkta':' aralık dışında'}. Uçlar f(${L}) = ${f(L)}, f(${U}) = ${f(U)}${r>=L&&r<=U?`, tepe ${k}`:''} ⇒ en büyük ${mx}, en küçük ${mn}, toplam <b>${mx+mn}</b>.`)}
});
})();
