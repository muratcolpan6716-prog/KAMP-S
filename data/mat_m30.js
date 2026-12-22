// Matematik m30 — Toplam-Fark, İki Kat Açı Formülleri ve Trigonometrik Denklemler. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr,gcd}=GENH;
TBILGI.push(
['m30','sin(x + y) = sin x·cos y + [[cos x·sin y]]dir.',['sin x·sin y','cos x·cos y','−cos x·sin y'],['cos x sin y']],
['m30','sin(x − y) = sin x·cos y − [[cos x·sin y]]dir.',['sin x·sin y','cos x·cos y','sin y·cos y'],['cos x sin y']],
['m30','cos(x + y) = cos x·cos y − [[sin x·sin y]]dir.',['sin x·cos y','cos x·sin y','sin x + sin y'],['sin x sin y']],
['m30','cos(x − y) = cos x·cos y + [[sin x·sin y]]dir.',['sin x·cos y','−sin x·sin y','cos x·sin y'],['sin x sin y']],
['m30','tan(a + b) = (tan a + tan b)/(1 − [[tan a·tan b]])dir.',['tan a + tan b','tan a − tan b','cot a·cot b'],['tan a tan b']],
['m30','tan(a − b) = (tan a − tan b)/(1 + [[tan a·tan b]])dir.',['tan a − tan b','cot a·cot b','tan a + tan b'],['tan a tan b']],
['m30','sin 2a = [[2sin a·cos a]]dır.',['sin²a − cos²a','2sin²a','sin a + cos a'],['iki sin a cos a']],
['m30','cos 2a = cos²a − [[sin²a]]dır.',['2sin a','cos a','2cos²a'],['sin kare a']],
['m30','cos 2a = [[2cos²a − 1]] biçiminde de yazılabilir.',['1 − 2cos²a','2cos²a + 1','cos²a + 1'],['2cos²a−1']],
['m30','cos 2a = [[1 − 2sin²a]] biçiminde de yazılabilir.',['2sin²a − 1','1 + 2sin²a','sin²a − 1'],['1−2sin²a']],
['m30','tan 2a = 2tan a/(1 − [[tan²a]])dır.',['2tan a','tan a','cot²a'],['tan kare a']],
['m30','sin²a = (1 − cos 2a)/2 eşitliğine [[yarım açı]] (kuvvet indirgeme) formülü denir.',['toplam','fark','dönüşüm'],['kuvvet azaltma']],
['m30','sin 15° değeri sin(45° − 30°) formülü ile [[(√6 − √2)/4]] bulunur.',['(√6 + √2)/4','(√3 − 1)/2','1/4'],['(√6−√2)/4']],
['m30','cos 15° = [[(√6 + √2)/4]]tür.',['(√6 − √2)/4','√3/4','(√2 − 1)/2'],['(√6+√2)/4']],
['m30','tan 15° = [[2 − √3]]tür.',['2 + √3','√3 − 1','1/2'],['2−√3']],
['m30','sin x = a (−1 ≤ a ≤ 1) denkleminin bir kökü α ise çözümler x = α + 2kπ ve [[x = π − α + 2kπ]] biçimindedir.',['x = −α + 2kπ','x = α + kπ','x = π + α + 2kπ'],['π − α + 2kπ']],
['m30','cos x = a denkleminin bir kökü α ise çözümler [[x = ±α + 2kπ]] biçimindedir.',['x = α + kπ','x = π − α + 2kπ','x = α + kπ/2'],['±α + 2kπ']],
['m30','tan x = a denkleminin bir kökü α ise çözümler [[x = α + kπ]] biçimindedir.',['x = ±α + 2kπ','x = π − α + 2kπ','x = α + 2kπ'],['α + kπ']],
['m30','sin x = 2 denkleminin gerçek sayılarda çözümü [[yoktur]].',['vardır','tektir','sonsuz tanedir'],['bulunmaz']],
['m30','Trigonometrik denklemde aralık verilirse k’ye [[tam sayı değerleri]] verilerek aralıktaki kökler seçilir.',['kesirli değerler','yalnız sıfır','negatif olmayan değerler'],['tam sayı']],
['m30','a·sin x + b·cos x ifadesinin en büyük değeri [[√(a² + b²)]]dir.',['a + b','a² + b²','|a − b|'],['√(a²+b²)']],
['m30','a·sin x + b·cos x ifadesinin en küçük değeri [[−√(a² + b²)]]dir.',['0','−(a + b)','−a²'],['eksi kök']],
['m30','2sin a·cos b = sin(a + b) + [[sin(a − b)]] dönüşüm formülüdür.',['cos(a − b)','sin(a·b)','cos(a + b)'],['sin(a−b)']],
['m30','cos x’e göre ikinci dereceden bir denklemde önce cos x = t [[dönüşümü]] yapılır.',['türevi','integrali','limiti'],['değişken değiştirme']],
['m30','Dönüşüm sonucu bulunan t değeri [−1, 1] aralığının dışındaysa [[atılır]].',['alınır','iki katı alınır','tersi alınır'],['geçersizdir']],
['m30','sin 2x = 0 denkleminin [0, 2π) aralığında [[4]] kökü vardır.',['2','3','8'],['dört']],
['m30','sin x = cos x denkleminin çözümü [[x = π/4 + kπ]] biçimindedir.',['x = π/4 + 2kπ','x = π/2 + kπ','x = kπ'],['tan x = 1']],
['m30','1 + tan²a = [[1/cos²a]]dır.',['1/sin²a','tan²a','cos²a'],['sec²a']],
['m30','1 + cot²a = [[1/sin²a]]dır.',['1/cos²a','cot²a','sin²a'],['csc²a']],
['m30','sin 3a = 3sin a − [[4sin³a]]dır.',['3sin³a','4sin²a','sin³a'],['4 sin küp a']]
);
TSORU.push(
['m30',5,'sin 75° değeri aşağıdakilerden hangisidir?',['(√6 − √2)/4','(√6 + √2)/4','(√3 + 1)/2','√3/4','(√2 + 1)/4'],1,'sin(45° + 30°) = (√2/2)(√3/2) + (√2/2)(1/2) = (√6 + √2)/4.'],
['m30',5,'sin 20°·cos 40° + cos 20°·sin 40° ifadesinin değeri kaçtır?',['1/2','√2/2','√3/2','1','√3'],2,'sin(20° + 40°) = sin 60° = √3/2.'],
['m30',5,'cos²15° − sin²15° ifadesinin değeri kaçtır?',['1/2','√2/2','√3/2','1','√3/4'],2,'cos 30° = √3/2.'],
['m30',6,'tan a = 2 ve tan b = 3 olduğuna göre tan(a + b) kaçtır?',['−5','−1','1','5','6'],1,'(2 + 3)/(1 − 6) = 5/(−5) = −1.',-1],
['m30',6,'sin x = 3/5 ve x dar açı olduğuna göre sin 2x kaçtır?',['6/25','12/25','24/25','7/25','6/5'],2,'cos x = 4/5 ⇒ 2·(3/5)·(4/5) = 24/25.',24/25],
['m30',6,'cos x = 1/3 olduğuna göre cos 2x kaçtır?',['−7/9','−1/3','1/9','2/3','7/9'],0,'2cos²x − 1 = 2/9 − 1 = −7/9.',-7/9],
['m30',7,'2sin 15°·cos 15° ifadesinin değeri kaçtır?',['1/4','1/2','√2/2','√3/2','1'],1,'sin 30° = 1/2.',1/2],
['m30',7,'[0, 2π) aralığında 2sin x − 1 = 0 denkleminin köklerinin toplamı kaç radyandır?',['π/2','2π/3','5π/6','π','3π/2'],3,'sin x = 1/2 ⇒ π/6 ve 5π/6 ⇒ toplam π.'],
['m30',8,'f(x) = 3sin x + 4cos x fonksiyonunun alabileceği en büyük değer kaçtır?',['4','5','7','12','25'],1,'√(9 + 16) = 5.',5],
['m30',8,'[0, 2π) aralığında 2cos²x − cos x − 1 = 0 denkleminin kaç kökü vardır?',['1','2','3','4','5'],2,'(2cos x + 1)(cos x − 1) = 0 ⇒ cos x = 1 (x = 0) ya da cos x = −1/2 (2π/3, 4π/3) ⇒ 3 kök.',3],
['m30',8,'cos 50° + cos 70° − cos 10° ifadesinin değeri kaçtır?',['−1','0','1/2','1','√3'],1,'cos 50° + cos 70° = 2cos 60°·cos 10° = cos 10° ⇒ fark 0.',0],
['m30',8,'tan 22,5° değeri aşağıdakilerden hangisidir?',['√2 − 1','√2 + 1','2 − √3','√3 − 1','1/2'],0,'tan 45° = 2t/(1 − t²) = 1 ⇒ t² + 2t − 1 = 0 ⇒ t = √2 − 1 (pozitif kök).'],
['m30',9,'sin x + cos x = √2 denkleminin [0, 2π) aralığındaki kökü kaç radyandır?',['0','π/6','π/4','π/3','π/2'],2,'√2·sin(x + π/4) = √2 ⇒ x + π/4 = π/2 ⇒ x = π/4.'],
['m30',9,'sin 10°·sin 50°·sin 70° çarpımının değeri kaçtır?',['1/16','1/8','1/4','1/2','√3/8'],1,'sin x·sin(60° − x)·sin(60° + x) = sin 3x/4 ⇒ sin 30°/4 = 1/8.',1/8],
['m30',9,'tan x + cot x = 4 olduğuna göre sin 2x kaçtır?',['1/4','1/2','√3/2','1','2'],1,'tan x + cot x = 1/(sin x cos x) = 2/sin 2x = 4 ⇒ sin 2x = 1/2.',1/2],
['m30',9,'[0, π] aralığında sin 2x = cos x denkleminin kaç kökü vardır?',['1','2','3','4','5'],2,'cos x(2sin x − 1) = 0 ⇒ cos x = 0 (π/2) ya da sin x = 1/2 (π/6, 5π/6) ⇒ 3 kök.',3],
['m30',10,'a + b = 45° olduğuna göre (1 + tan a)(1 + tan b) çarpımı kaçtır?',['1','√2','2','3','4'],2,'tan(a + b) = 1 ⇒ tan a + tan b = 1 − tan a tan b ⇒ 1 + tan a + tan b + tan a tan b = 2.',2],
['m30',10,'cos⁴x − sin⁴x ifadesinin x = π/12 için değeri kaçtır?',['1/2','√2/2','√3/2','1','√3'],2,'(cos² − sin²)(cos² + sin²) = cos 2x = cos(π/6) = √3/2.'],
['m30',10,'Bir dik üçgende dar açılardan birinin ölçüsü x, diğeri y’dir. sin x = 2sin y olduğuna göre tan x kaçtır?',['1/2','√3/3','1','√3','2'],4,'y = 90° − x ⇒ sin y = cos x ⇒ sin x = 2cos x ⇒ tan x = 2.',2]
);
OZET.push(['m30','Toplam–Fark, İki Kat Açı ve Trigonometrik Denklemler',[
 'Toplam–fark: sinüste karışık çarpımlar aynı işaretle, kosinüste benzer çarpımlar ters işaretle birleşir; tanjantta paydada 1 ∓ tan·tan.',
 'İki kat: sin 2a = 2sin a cos a; cos 2a = cos² − sin² = 2cos² − 1 = 1 − 2sin²; tan 2a = 2tan a/(1 − tan²a).',
 'Özel değerler: sin 15 = (√6 − √2)/4, cos 15 = (√6 + √2)/4, tan 15 = 2 − √3, tan 22,5 = √2 − 1.',
 'a sin x + b cos x’in değer aralığı [−√(a² + b²), √(a² + b²)].',
 'Denklemler: sin x = a ⇒ α + 2kπ, π − α + 2kπ; cos x = a ⇒ ±α + 2kπ; tan x = a ⇒ α + kπ.',
 'İkinci dereceden trigonometrik denklemde t = sin x (ya da cos x) al; |t| > 1 olan kökleri at; aralıktaki çözümleri say.'],
 'Denklemde iki tarafı sin x ya da cos x’e bölme; çarpanlara ayır ki sıfır yapan kökler kaybolmasın.',
 [[SK.grafik({aralik:[-0.3,6.6,-1.5,1.5],fonks:[{f:Math.sin,ad:'sin x',adx:1.2},{f:x=>0.5,r:'#dc2626',ad:'y = 1/2',adx:5.6}],nokta:[[Math.PI/6,0.5,'π/6'],[5*Math.PI/6,0.5,'5π/6']]}),'sin x = 1/2 denkleminin [0, 2π) aralığındaki iki kökü']]]);
GEN.ekle({
 m30a:()=>{const p=R(-5,6),q=R(-5,6);if(1-p*q===0||p===q)return null;const v=(p+q)/(1-p*q);if(!Number.isInteger(v*2))return null;return SN(v,[(p+q)/(1+p*q)||v+1,p+q,(p-q)/(1+p*q)||v-1,-v].filter((x,i,a)=>Number.isFinite(x)&&x!==v&&a.indexOf(x)===i),'m30',2,`tan a = ${p} ve tan b = ${q} olduğuna göre tan(a + b) kaçtır?`,`(${p} + ${q})/(1 − ${p}·${q}) = ${p+q}/${1-p*q} = <b>${fmt(v)}</b>.`)},
 m30b:()=>{const tr=P([[3,4,5],[5,12,13],[8,15,17],[4,3,5],[12,5,13],[7,24,25]]);const [o,k,h]=tr;const ask=P(['sin','cos']);const num=ask==='sin'?2*o*k:k*k-o*o,den=h*h;const d=fr(num,den);return S(d,[fr(ask==='sin'?k*k-o*o:2*o*k,den),fr(2*o,h),fr(-num,den),fr(o*k,den)].filter((x,i,a)=>x!==d&&a.indexOf(x)===i),'m30',2,`x dar açı ve sin x = ${o}/${h} olduğuna göre ${ask} 2x kaçtır?`,`cos x = ${k}/${h}; ${ask==='sin'?`2·(${o}/${h})·(${k}/${h})`:`cos²x − sin²x = (${k*k} − ${o*o})/${h*h}`} = <b>${d}</b>.`)},
 m30c:()=>{const p=R(-4,4),q=P([2,3,4,5]);if(Math.abs(p)>=q||!p)return null;const num=2*p*p-q*q,den=q*q;const d=fr(num,den);return S(d,[fr(-num,den),fr(2*p,q),fr(p*p,den),fr(1-2*p*p,1)===d?fr(num+1,den):fr(q*q-2*p*p+0,den*2)].filter((x,i,a)=>x!==d&&a.indexOf(x)===i),'m30',2,`cos x = ${fr(p,q)} olduğuna göre cos 2x kaçtır?`,`2cos²x − 1 = ${fr(2*p*p,q*q)} − 1 = <b>${d}</b>.`)},
 m30d:()=>{const tr=P([[3,4,5],[5,12,13],[6,8,10],[8,15,17],[7,24,25],[1,1,null],[12,5,13]]);if(!tr[2])return null;const [a,b,c]=tr;const s1=P([1,-1]);const k=R(-3,3);const ip=P(['büyük','küçük']);const v=ip==='büyük'?c+k:k-c;return SN(v,[a+b+k,ip==='büyük'?k-c:c+k,c,a*b+k].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m30',2,`f(x) = ${a}sin x ${s1>0?'+':'−'} ${b}cos x ${k<0?'− '+(-k):k?'+ '+k:''} fonksiyonunun alabileceği en ${ip} değer kaçtır?`,`√(${a*a} + ${b*b}) = ${c} ⇒ değer aralığı [${k-c}, ${k+c}] ⇒ <b>${v}</b>.`)},
 m30e:()=>{const L=[['sin x = 1/2','π','π/6 ve 5π/6'],['sin x = √3/2','π','π/3 ve 2π/3'],['cos x = 1/2','2π','π/3 ve 5π/3'],['cos x = −1/2','2π','2π/3 ve 4π/3'],['tan x = 1','3π/2','π/4 ve 5π/4'],['tan x = √3','5π/3','π/3 ve 4π/3'],['sin x = −1/2','3π','7π/6 ve 11π/6'],['cos x = √2/2','2π','π/4 ve 7π/4'],['tan x = −1','5π/2','3π/4 ve 7π/4']];const [e,d,k]=P(L);return S(d,['π','2π','3π/2','π/2','3π','5π/3','5π/2'].filter(x=>x!==d).sort(()=>Math.random()-.5).slice(0,4),'m30',2,`[0, 2π) aralığında ${e} denkleminin köklerinin toplamı kaç radyandır?`,`Kökler ${k} ⇒ toplam <b>${d}</b>.`)},
 m30f:()=>{const L=[['sin 2x = 0',4,'x = kπ/2: 0, π/2, π, 3π/2'],['cos 2x = 0',4,'x = π/4 + kπ/2'],['sin 3x = 0',6,'x = kπ/3'],['2cos²x − cos x − 1 = 0',3,'cos x = 1 ya da −1/2'],['2sin²x − sin x = 0',4,'sin x = 0 (0, π) ya da 1/2 (π/6, 5π/6)'],['sin²x = 1/4',4,'sin x = ±1/2'],['cos²x = 1',2,'cos x = ±1: 0, π'],['tan²x = 3',4,'tan x = ±√3'],['2sin²x + 3sin x − 2 = 0',2,'sin x = 1/2 (−2 atılır)'],['sin x·cos x = 0',4,'0, π/2, π, 3π/2']];const [e,v,k]=P(L);return SN(v,[v+1,v-1,v*2,v+2].filter(x=>x!==v&&x>0),'m30',3,`[0, 2π) aralığında ${e} denkleminin kaç kökü vardır?`,`${k} ⇒ <b>${v}</b> kök.`)},
 m30g:()=>{const L=[['sin 20°·cos 40° + cos 20°·sin 40°','√3/2','sin 60°'],['cos 50°·cos 10° − sin 50°·sin 10°','1/2','cos 60°'],['sin 75°·cos 15° − cos 75°·sin 15°','√3/2','sin 60°'],['cos 80°·cos 20° + sin 80°·sin 20°','1/2','cos 60°'],['sin 25°·cos 20° + cos 25°·sin 20°','√2/2','sin 45°'],['cos 35°·cos 10° − sin 35°·sin 10°','√2/2','cos 45°'],['2sin 15°·cos 15°','1/2','sin 30°'],['cos²22,5° − sin²22,5°','√2/2','cos 45°'],['2cos²15° − 1','√3/2','cos 30°'],['1 − 2sin²30°','1/2','cos 60°'],['sin 50°·cos 40° + cos 50°·sin 40°','1','sin 90°']];const [e,d,k]=P(L);return S(d,['1/2','√2/2','√3/2','1','√3','0','1/4'].filter(x=>x!==d).sort(()=>Math.random()-.5).slice(0,4),'m30',1,`${e} ifadesinin değeri kaçtır?`,`İfade ${k} değerine eşittir ⇒ <b>${d}</b>.`)},
 m30h:()=>{const k=P([3,4,5,6,8]);const num=2,den=k;const d=fr(2,k);return S(d,[fr(1,k),fr(k,2),fr(4,k),fr(1,2*k)].filter((x,i,a)=>x!==d&&a.indexOf(x)===i),'m30',3,`tan x + cot x = ${k} olduğuna göre sin 2x kaçtır?`,`tan x + cot x = 1/(sin x cos x) = 2/sin 2x = ${k} ⇒ sin 2x = <b>${d}</b>.`)},
 m30i:()=>{const k=P([2,3,4,5]);const d=String(k);return S(d,[String(k+1),String(k*k),'1',String(2*k)],'m30',3,`Bir dik üçgende dar açılardan biri x, diğeri y’dir. sin x = ${k}·sin y olduğuna göre tan x kaçtır?`,`y = 90° − x ⇒ sin y = cos x ⇒ sin x = ${k}cos x ⇒ tan x = <b>${k}</b>.`)},
 m30j:()=>{const L=[['sin 75°','(√6 + √2)/4'],['cos 75°','(√6 − √2)/4'],['sin 15°','(√6 − √2)/4'],['cos 15°','(√6 + √2)/4'],['tan 15°','2 − √3'],['tan 75°','2 + √3'],['sin 105°','(√6 + √2)/4'],['cos 105°','(√2 − √6)/4']];const [e,d]=P(L);return S(d,['(√6 + √2)/4','(√6 − √2)/4','2 − √3','2 + √3','(√2 − √6)/4','(√3 + 1)/2','√3 − 1'].filter(x=>x!==d).sort(()=>Math.random()-.5).slice(0,4),'m30',2,`${e} değeri aşağıdakilerden hangisidir?`,`Toplam–fark formülü ile (45° ve 30° ya da 60° ve 45° kullanılarak) <b>${d}</b>.`)}
});
})();
