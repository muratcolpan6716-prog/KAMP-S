// Matematik m23 — Karmaşık Sayılar. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;
const z=(a,b)=>{if(!b)return fmt(a);const bi=(Math.abs(b)===1?'':Math.abs(b))+'i';if(!a)return (b<0?'−':'')+bi;return `${fmt(a)} ${b<0?'−':'+'} ${bi}`};
TBILGI.push(
['m23','x² = −1 denkleminin çözümü olan sayıya [[sanal birim]] denir ve i ile gösterilir.',['reel birim','birim kesir','doğal birim'],['i']],
['m23','i² = [[−1]]dir.',['1','i','0'],['eksi bir']],
['m23','i³ = [[−i]]dir.',['i','1','−1'],['eksi i']],
['m23','i⁴ = [[1]]dir.',['−1','i','−i'],['bir']],
['m23','i’nin kuvvetleri [[4]]’lü periyotla tekrar eder.',['2','3','6'],['dört']],
['m23','iⁿ hesaplanırken n’nin 4 ile bölümünden kalana bakılır; kalan 2 ise sonuç [[−1]] olur.',['1','i','−i'],['eksi bir']],
['m23','Ardışık dört i kuvvetinin toplamı [[0]]dır.',['1','4i','−1'],['sıfır']],
['m23','a, b gerçek sayı olmak üzere z = a + bi biçimindeki sayılara [[karmaşık sayı]] denir.',['rasyonel sayı','irrasyonel sayı','doğal sayı'],['kompleks sayı']],
['m23','z = a + bi sayısında a’ya z’nin [[gerçek (reel) kısmı]] denir.',['sanal kısmı','eşleniği','mutlak değeri'],['Re(z)']],
['m23','z = a + bi sayısında b’ye z’nin [[sanal kısmı]] denir.',['gerçek kısmı','modülü','argümanı'],['Im(z)']],
['m23','Sanal kısmı sıfır olan karmaşık sayı bir [[gerçek sayıdır]].',['saf sanal sayıdır','tanımsızdır','i’dir'],['reel sayı']],
['m23','Gerçek kısmı sıfır, sanal kısmı sıfırdan farklı olan sayıya [[saf sanal sayı]] denir.',['gerçek sayı','doğal sayı','eşlenik'],['salt sanal']],
['m23','İki karmaşık sayının eşit olması için gerçek kısımları ve [[sanal kısımları]] ayrı ayrı eşit olmalıdır.',['modülleri','eşlenikleri','kareleri'],['Im kısımları']],
['m23','z = a + bi sayısının eşleniği [[z̄ = a − bi]]dir.',['−a + bi','−a − bi','b + ai'],['a − bi']],
['m23','z · z̄ = [[a² + b²]]dir.',['a² − b²','2ab','a + b'],['modül karesi']],
['m23','z + z̄ = [[2a]]dır.',['2bi','0','a + b'],['iki kat gerçek kısım']],
['m23','Karmaşık sayılarda toplama yapılırken gerçek kısımlar kendi arasında, sanal kısımlar [[kendi arasında]] toplanır.',['gerçeklerle','çarpılarak','bölünerek'],['ayrı ayrı']],
['m23','(a + bi)(c + di) = (ac − bd) + [[(ad + bc)]]i olur.',['(ad − bc)','(ac + bd)','(bd − ac)'],['ad+bc']],
['m23','Karmaşık sayılarda bölme yapılırken pay ve payda [[paydanın eşleniği]] ile çarpılır.',['payın eşleniği','i','payda'],['eşlenikle']],
['m23','z = a + bi sayısının karmaşık düzlemdeki noktası [[(a, b)]] noktasıdır.',['(b, a)','(a, −b)','(−a, b)'],['(a,b)']],
['m23','|z| = [[√(a² + b²)]] ifadesine z’nin modülü (mutlak değeri) denir.',['a² + b²','a + b','√(a² − b²)'],['uzaklık']],
['m23','|z|, z’ye karşılık gelen noktanın [[orijine uzaklığıdır]].',['x eksenine uzaklığıdır','y eksenine uzaklığıdır','eşleniğe uzaklığıdır'],['başlangıç noktasına uzaklık']],
['m23','|z₁ − z₂| iki karmaşık sayıya karşılık gelen noktalar arasındaki [[uzaklıktır]].',['açıdır','alan','toplam'],['mesafe']],
['m23','|z₁ · z₂| = |z₁| · [[|z₂|]]dir.',['|z₁|','z₂','|z₁ + z₂|'],['modüllerin çarpımı']],
['m23','Bir karmaşık sayı ile eşleniğinin modülleri [[eşittir]].',['farklıdır','terstir','sıfırdır'],['aynıdır']],
['m23','Gerçek katsayılı ikinci dereceden denklemin Δ < 0 iken kökleri birbirinin [[eşleniğidir]].',['tersidir','aynısıdır','karesidir'],['eşlenik çift']],
['m23','√(−9) = [[3i]] olarak yazılır.',['−3','9i','−3i'],['3i']],
['m23','√(−4) · √(−9) çarpımı [[−6]]dır; çünkü 2i · 3i = 6i² olur.',['6','6i','−6i'],['eksi altı']],
['m23','Karmaşık düzlemde yatay eksen [[gerçek eksen]] olarak adlandırılır.',['sanal eksen','asimptot','simetri ekseni'],['reel eksen']],
['m23','|z − z₀| = r eşitliğini sağlayan noktalar merkezi z₀ olan, yarıçapı r olan bir [[çember]] belirtir.',['doğru','parabol','kare'],['çember']]
);
TSORU.push(
['m23',5,'i¹⁰³ ifadesinin eşiti hangisidir?',['1','−1','i','−i','0'],3,'103 = 4·25 + 3 ⇒ i³ = −i.'],
['m23',5,'(3 + 2i) + (1 − 5i) toplamının sanal kısmı kaçtır?',['−7','−3','2','3','4'],1,'2 − 5 = −3.',-3],
['m23',5,'z = 4 − 3i olduğuna göre |z| kaçtır?',['1','3','4','5','7'],3,'√(16 + 9) = 5.',5],
['m23',6,'(2 + i)(3 − 2i) çarpımının gerçek kısmı kaçtır?',['4','6','7','8','9'],3,'6 − 4i + 3i − 2i² = 8 − i ⇒ gerçek kısım 8.',8],
['m23',6,'z = 5 + 2i olduğuna göre z · z̄ kaçtır?',['21','25','27','29','49'],3,'25 + 4 = 29.',29],
['m23',6,'(a − 1) + (b + 3)i = 4 − 2i eşitliğine göre a·b kaçtır?',['−25','−15','−5','5','25'],0,'a = 5, b = −5 ⇒ −25.',-25],
['m23',7,'i + i² + i³ + … + i⁵⁰ toplamı aşağıdakilerden hangisidir?',['0','1','i − 1','i + 1','−1'],2,'Ardışık 4’lülerin toplamı 0; 48 terim sıfırlanır, kalan i⁴⁹ + i⁵⁰ = i − 1.'],
['m23',7,'(1 + i)⁸ ifadesinin değeri kaçtır?',['8','16','−16','16i','256'],1,'(1 + i)² = 2i ⇒ (2i)⁴ = 16i⁴ = 16.',16],
['m23',8,'(7 + i)/(1 − i) bölümünün sanal kısmı kaçtır?',['2','3','4','5','6'],2,'(7 + i)(1 + i)/2 = (7 + 8i + i²)/2 = (6 + 8i)/2 = 3 + 4i ⇒ sanal kısım 4.',4],
['m23',8,'x² − 6x + 13 = 0 denkleminin köklerinden biri aşağıdakilerden hangisidir?',['3 + 2i','3 + 4i','−3 + 2i','2 + 3i','6 − i'],0,'Δ = 36 − 52 = −16 ⇒ x = (6 ± 4i)/2 = 3 ± 2i.'],
['m23',8,'Karmaşık düzlemde z₁ = 1 + 2i ve z₂ = 4 − 2i sayılarına karşılık gelen noktalar arasındaki uzaklık kaç birimdir?',['3','4','5','6','7'],2,'|z₁ − z₂| = |−3 + 4i| = 5.',5],
['m23',8,'√(−16) + √(−25) − √(−36) ifadesinin eşiti hangisidir?',['3i','5i','15i','−3i','3'],0,'4i + 5i − 6i = 3i.'],
['m23',9,'z = a + bi olmak üzere 2z + z̄ = 9 − 4i olduğuna göre a + b kaçtır?',['−1','1','3','5','7'],0,'2a + 2bi + a − bi = 3a + bi = 9 − 4i ⇒ a = 3, b = −4 ⇒ −1.',-1],
['m23',9,'Gerçek katsayılı x² + mx + n = 0 denkleminin bir kökü 2 − 3i olduğuna göre m + n kaçtır?',['5','7','9','11','13'],2,'Diğer kök 2 + 3i: toplam 4 ⇒ m = −4; çarpım 4 + 9 = 13 ⇒ n = 13. m + n = 9.',9],
['m23',9,'|z − 2 + i| = 3 eşitliğini sağlayan z karmaşık sayılarının karmaşık düzlemde oluşturduğu şeklin alanı kaç π birimkaredir?',['3','6','9','12','36'],2,'Merkez (2, −1), yarıçap 3 olan çember; içinin alanı 9π. Soru çemberin sınırladığı bölgenin alanını sormaktadır.',9],
['m23',9,'z = (1 + i)/(1 − i) olduğuna göre z²⁰²⁷ ifadesinin eşiti hangisidir?',['1','−1','i','−i','0'],3,'z = (1 + i)²/2 = i ⇒ i²⁰²⁷; 2027 = 4·506 + 3 ⇒ −i.'],
['m23',10,'z = 3 + 4i olduğuna göre |z²| + |z̄| toplamı kaçtır?',['10','25','30','35','50'],2,'|z| = 5 ⇒ |z²| = 25, |z̄| = 5 ⇒ 30.',30],
['m23',10,'z ve w karmaşık sayılar olmak üzere z + w = 5 + i ve z − w = 1 + 3i olduğuna göre z · w çarpımının gerçek kısmı kaçtır?',['4','5','6','7','8'],4,'Taraf tarafa toplayıp çıkarınca z = 3 + 2i, w = 2 − i. z·w = 6 − 3i + 4i − 2i² = 8 + i ⇒ gerçek kısım 8.',8],
['m23',10,'Karmaşık düzlemde z = 2 + 2i, i·z ve −z noktaları ile oluşan üçgenin alanı kaç birimkaredir?',['4','6','8','12','16'],2,'iz = −2 + 2i, −z = −2 − 2i. Köşeler (2, 2), (−2, 2), (−2, −2): dik kenarlar 4 ve 4 ⇒ alan 8.',8]
);
OZET.push(['m23','Karmaşık Sayılar',[
 'i² = −1; iⁿ için n’yi 4’e böl: kalan 0 → 1, 1 → i, 2 → −1, 3 → −i. Ardışık dört kuvvetin toplamı 0.',
 'z = a + bi: Re(z) = a, Im(z) = b. Eşitlikte gerçekler ve sanallar ayrı ayrı eşitlenir.',
 'Eşlenik z̄ = a − bi; z + z̄ = 2a, z·z̄ = a² + b².',
 'Çarpma: dağıt, i² = −1 kullan. Bölme: pay ve paydayı paydanın eşleniğiyle çarp.',
 'Modül |z| = √(a² + b²) = orijine uzaklık; |z₁ − z₂| iki nokta arası uzaklık; |z·w| = |z|·|w|.',
 '√(−a) = i√a. Gerçek katsayılı denklemde sanal kökler eşlenik çift gelir.',
 '|z − z₀| = r: merkezi z₀, yarıçapı r olan çember.'],
 '√(−a)·√(−b) çarpımında önce i’ye çevir: sonuç negatiftir.',
 [[SK.grafik({aralik:[-1,5,-1,4],nokta:[[3,2,'z = 3 + 2i'],[3,-0.01,''],[0,0,'O']],dogru:[[[0,0],[3,2]],[[3,0],[3,2]]],yazi:[[1.2,1.3,'|z|'],[4.3,-0.5,'Re'],[-0.6,3.5,'Im']]}),'Karmaşık düzlemde z noktası ve modülü']]]);
GEN.ekle({
 m23a:()=>{const n=R(10,400);const r=n%4;const L=['1','i','−1','−i'];return S(L[r],L.filter((_,i)=>i!==r).concat(['0']),'m23',1,`i<sup>${n}</sup> ifadesinin eşiti hangisidir?`,`${n} = 4·${Math.floor(n/4)} + ${r} ⇒ i<sup>${r}</sup> = <b>${L[r]}</b>.`)},
 m23b:()=>{const k=P([1,2,3,4,5,6]);const tr=[[3,4,5],[6,8,10],[5,12,13],[8,6,10],[12,5,13],[4,3,5],[9,12,15],[8,15,17]];const [a,b,c]=P(tr);const s1=P([1,-1]),s2=P([1,-1]);return SN(c,[a+b,c*c,c+1,Math.abs(a-b)].filter(x=>x!==c),'m23',1,`z = ${z(s1*a,s2*b)} olduğuna göre |z| kaçtır?`,`√(${a*a} + ${b*b}) = <b>${c}</b>.`)},
 m23c:()=>{const a=R(-5,5),b=R(-5,5),c=R(-5,5),d=R(-5,5);if(!b||!d)return null;const re=a*c-b*d,im=a*d+b*c;const ask=P([0,1]);const v=ask?im:re;return SN(v,[ask?re:im,a*c+b*d,a*d-b*c,v+1].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m23',2,`(${z(a,b)})(${z(c,d)}) çarpımının ${ask?'sanal':'gerçek'} kısmı kaçtır?`,`Gerçek kısım ac − bd = ${re}, sanal kısım ad + bc = ${im} ⇒ <b>${v}</b>.`)},
 m23d:()=>{const a=R(-8,8),b=R(1,8)*P([1,-1]);const v=a*a+b*b;return SN(v,[a*a-b*b,(a+b)**2,2*a,v+1].filter(x=>x!==v),'m23',1,`z = ${z(a,b)} olduğuna göre z · z̄ kaçtır?`,`a² + b² = ${a*a} + ${b*b} = <b>${v}</b>.`)},
 m23e:()=>{const n=R(5,120);let re=0,im=0;const T=[[0,1],[-1,0],[0,-1],[1,0]];for(let k=1;k<=n;k++){const [x,y]=T[(k-1)%4];re+=x;im+=y}const d=z(re,im);const opts=['0','1','i','−1','−i','i − 1','−1 − i','1 − i'];return S(d,opts.filter(x=>x!==d).sort(()=>Math.random()-.5).slice(0,4),'m23',2,`i + i² + i³ + … + i<sup>${n}</sup> toplamı aşağıdakilerden hangisidir?`,`Ardışık 4’lü grupların toplamı 0; ${n} = 4·${Math.floor(n/4)} + ${n%4} ⇒ kalan ${n%4} terimin toplamı <b>${d}</b>.`.replace('−1 + i','i − 1'))},
 m23f:()=>{// (a+bi)/(c+di) with nice result: choose result p+qi and divisor c+di, numerator = product
  const p=R(-4,4),q=R(-4,4),c=R(1,3),d=P([1,-1])*R(1,3);const a=p*c-q*d,b=p*d+q*c;if(!b)return null;const ask=P([0,1]);const v=ask?q:p;return SN(v,[ask?p:q,-v,v+1,a].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'m23',3,`(${z(a,b)})/(${z(c,d)}) bölümünün ${ask?'sanal':'gerçek'} kısmı kaçtır?`,`Pay ve payda ${z(c,-d)} ile çarpılır; payda ${c*c+d*d} olur ve sonuç ${z(p,q)} çıkar ⇒ <b>${v}</b>.`)},
 m23g:()=>{const p=R(-5,5),q=R(1,5);const b=-2*p,c=p*p+q*q;const d=z(p,q);return S(d,[z(-p||1,q),z(p,2*q),z(q,p)===d?z(p+1,q):z(q,p),z(2*p||2,q)].filter(x=>x!==d),'m23',2,`x² ${b<0?'− '+(-b)+'x':b?'+ '+b+'x':''} + ${c} = 0 denkleminin köklerinden biri aşağıdakilerden hangisidir?`,`Δ = ${b*b} − ${4*c} = −${4*q*q} ⇒ x = (${-b} ± ${2*q}i)/2 = <b>${p} ± ${q===1?'':q}i</b>.`)},
 m23h:()=>{const a=R(-6,6),b=R(-6,6),tr=P([[3,4,5],[4,3,5],[6,8,10],[5,12,13],[8,6,10]]);const s1=P([1,-1]),s2=P([1,-1]);const c=a+s1*tr[0],d=b+s2*tr[1];return SN(tr[2],[tr[0]+tr[1],tr[2]*tr[2],tr[2]+1,tr[2]-1],'m23',2,`Karmaşık düzlemde z₁ = ${z(a,b)} ve z₂ = ${z(c,d)} sayılarına karşılık gelen noktalar arasındaki uzaklık kaç birimdir?`,`|z₁ − z₂| = |${z(a-c,b-d)}| = <b>${tr[2]}</b>.`)},
 m23i:()=>{const A=R(-8,8),B=R(-8,8),k=P([2,3]);// k z + zbar = A + B i -> (k+1)a = A? choose a,b first
  const a=R(-5,5),b=R(-5,5);const X=(k+1)*a,Y=(k-1)*b;return SN(a+b,[a-b,X+Y,a*b,a+b+1].filter(x=>x!==a+b),'m23',3,`z = a + bi olmak üzere ${k}z + z̄ = ${z(X,Y)} olduğuna göre a + b kaçtır?`,`${k}a + ${k}bi + a − bi = ${k+1}a + ${k-1}bi ⇒ a = ${a}, b = ${b} ⇒ <b>${a+b}</b>.`)},
 m23j:()=>{const p=R(-5,5),q=R(1,5);const m=-2*p,n=p*p+q*q;return SN(m+n,[n-m,n,m*n,m+n+2],'m23',3,`Gerçek katsayılı x² + mx + n = 0 denkleminin bir kökü ${z(p,-q)} olduğuna göre m + n kaçtır?`,`Diğer kök ${z(p,q)}: toplam ${2*p} ⇒ m = ${m}; çarpım ${n} ⇒ n = ${n}. m + n = <b>${m+n}</b>.`)},
 m23k:()=>{const k=P([1,2,3,4]),e=P([2,4,6,8]);// (1+i)^(2k) = (2i)^k
  const v=(2**k)*[1,0,-1,0][k%4],vi=(2**k)*[0,1,0,-1][k%4];const d=z(v,vi);return S(d,[z(2**k,0)===d?z(-(2**k),0):z(2**k,0),z(0,2**k)===d?z(0,-(2**k)):z(0,2**k),z(2**(2*k),0),z(2*k,0)].filter((x,i,a)=>x!==d&&a.indexOf(x)===i),'m23',2,`(1 + i)<sup>${2*k}</sup> ifadesinin eşiti hangisidir?`,`(1 + i)² = 2i ⇒ (2i)<sup>${k}</sup> = <b>${d}</b>.`)}
});
})();
