// Matematik m26 — Olasılık, Koşullu Olasılık ve Bayes. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr,gcd}=GENH;const F=n=>n<=1?1:n*F(n-1);const C=(n,r)=>r<0||r>n?0:Math.round(F(n)/(F(r)*F(n-r)));
const q=(a,b)=>{const g=gcd(a,b);a/=g;b/=g;return b===1?String(a):a+'/'+b};
TBILGI.push(
['m26','Bir deneyin tüm olası sonuçlarının kümesine [[örnek uzay]] denir.',['olay','çıktı','alt küme'],['E']],
['m26','Örnek uzayın her alt kümesine [[olay]] denir.',['örnek uzay','deney','çıktı sayısı'],['olay']],
['m26','Eş olasılıklı örnek uzayda P(A) = [[s(A)/s(E)]]dir.',['s(E)/s(A)','s(A)·s(E)','s(A) − s(E)'],['istenen bölü tüm']],
['m26','Bir olayın olasılığı [[0 ile 1]] arasındadır (uçlar dahil).',['−1 ile 1','0 ile 100','1 ile 2'],['[0, 1]']],
['m26','Gerçekleşmesi kesin olan olayın olasılığı [[1]]dir.',['0','1/2','100'],['bir']],
['m26','İmkânsız olayın olasılığı [[0]]dır.',['1','−1','1/2'],['sıfır']],
['m26','A olayının tümleyeninin olasılığı P(A′) = [[1 − P(A)]]dır.',['P(A) − 1','1 + P(A)','1/P(A)'],['bir eksi P(A)']],
['m26','A ve B ayrık olaylar ise P(A ∪ B) = P(A) + [[P(B)]]dir.',['P(A ∩ B)','P(A)·P(B)','1 − P(B)'],['P(B)']],
['m26','Genel durumda iki olayın birleşiminin olasılığı, iki olasılığın toplamından [[kesişimin olasılığı]] çıkarılarak bulunur.',['çarpımlarının olasılığı','tümleyenin olasılığı','örnek uzayın olasılığı'],['P(A ∩ B)']],
['m26','Ortak elemanı olmayan olaylara [[ayrık olaylar]] denir.',['bağımsız olaylar','tümleyen olaylar','kesin olaylar'],['ayrık']],
['m26','A ve B bağımsız olaylar ise P(A ∩ B) = [[P(A) · P(B)]]dir.',['P(A) + P(B)','P(A) − P(B)','P(A)/P(B)'],['çarpım']],
['m26','Birinin gerçekleşmesi diğerinin olasılığını değiştirmeyen olaylara [[bağımsız olaylar]] denir.',['ayrık olaylar','bağımlı olaylar','imkânsız olaylar'],['bağımsız']],
['m26','B gerçekleştiği bilindiğinde A’nın olasılığına [[koşullu olasılık]] denir ve P(A | B) ile gösterilir.',['bileşik olasılık','deneysel olasılık','tümleyen olasılık'],['şartlı olasılık']],
['m26','P(A | B) = [[P(A ∩ B)/P(B)]]dir.',['P(A ∩ B)/P(A)','P(A)·P(B)','P(B)/P(A)'],['kesişim bölü B']],
['m26','Koşullu olasılıkta örnek uzay [[koşulu sağlayan olaya]] daraltılır.',['genişletilir','değişmez','boş kümeye'],['B olayına']],
['m26','P(A ∩ B) = P(B) · [[P(A | B)]] eşitliğine çarpma kuralı denir.',['P(B | A)','P(A)','P(A′)'],['koşullu olasılık']],
['m26','Geri koymadan yapılan çekilişlerde olaylar [[bağımlıdır]].',['bağımsızdır','ayrıktır','kesindir'],['birbirini etkiler']],
['m26','Geri koyarak yapılan çekilişlerde olaylar [[bağımsızdır]].',['bağımlıdır','ayrıktır','imkânsızdır'],['birbirini etkilemez']],
['m26','Tam olasılık kuralı: P(A) = P(A | B)P(B) + [[P(A | B′)P(B′)]].',['P(B | A)P(A)','P(A)P(B)','P(A′ | B)'],['diğer kol']],
['m26','Bayes kuralı, sonuç bilindiğinde [[nedenin olasılığını]] hesaplamayı sağlar.',['örnek uzayı','sonucu','sıralamayı'],['koşulu tersine çevirmeyi']],
['m26','P(B | A) = P(A | B)P(B) / [[P(A)]]dir (Bayes).',['P(B)','P(A ∩ B)','P(A′)'],['P(A)']],
['m26','Olasılık ağacında bir dal boyunca olasılıklar [[çarpılır]].',['toplanır','çıkarılır','bölünür'],['çarpım alınır']],
['m26','Olasılık ağacında aynı sonuca götüren farklı dalların olasılıkları [[toplanır]].',['çarpılır','bölünür','çıkarılır'],['toplam alınır']],
['m26','İki zar atıldığında örnek uzayda [[36]] eleman vardır.',['12','24','6'],['otuz altı']],
['m26','Üç madeni para atıldığında örnek uzayda [[8]] eleman vardır.',['6','3','9'],['sekiz']],
['m26','“En az bir” olaylarının olasılığı genellikle [[1 − P(hiç)]] ile bulunur.',['P(hiç)','1 + P(hiç)','2P(hiç)'],['tümleyen']],
['m26','Deneysel olasılık, bir olayın gerçekleşme sayısının [[deneme sayısına]] oranıdır.',['örnek uzaya','kesin olaya','olay sayısına'],['toplam denemeye']],
['m26','Deneme sayısı arttıkça deneysel olasılık [[teorik olasılığa]] yaklaşır.',['sıfıra','bire','ikiye'],['kuramsal değere']],
['m26','Geometrik olasılıkta olasılık, istenen bölgenin [[ölçüsünün]] tüm bölgenin ölçüsüne oranıdır.',['köşe sayısının','renginin','kenar sayısının'],['uzunluk/alan oranı']],
['m26','A ⊂ B ise P(A) [[≤]] P(B)dir.',['≥','=','>'],['küçük veya eşit']]
);
const agac=(a,b,c,d,e,f)=>`<svg viewBox="0 0 280 170" style="max-width:320px;display:block;margin:6px auto;font-size:12px"><circle cx="18" cy="85" r="4"/><line x1="18" y1="85" x2="110" y2="40" stroke="#1d4ed8"/><line x1="18" y1="85" x2="110" y2="130" stroke="#1d4ed8"/><text x="50" y="52">${a}</text><text x="50" y="128">${b}</text><text x="114" y="44">${c}</text><text x="114" y="134">${d}</text><line x1="140" y1="40" x2="230" y2="18" stroke="#16a34a"/><line x1="140" y1="40" x2="230" y2="62" stroke="#dc2626"/><line x1="140" y1="130" x2="230" y2="108" stroke="#16a34a"/><line x1="140" y1="130" x2="230" y2="152" stroke="#dc2626"/><text x="170" y="22">${e[0]}</text><text x="170" y="64">${e[1]}</text><text x="170" y="112">${f[0]}</text><text x="170" y="154">${f[1]}</text><text x="234" y="22">S</text><text x="234" y="66">B</text><text x="234" y="112">S</text><text x="234" y="156">B</text></svg>`;
TSORU.push(
['m26',5,'Bir torbada 4 kırmızı, 5 mavi ve 3 yeşil top vardır. Torbadan rastgele çekilen bir topun mavi olma olasılığı kaçtır?',['1/4','1/3','5/12','1/2','7/12'],2,'5/12.',5/12],
['m26',5,'İki zar birlikte atıldığında üst yüze gelen sayıların toplamının 9 olma olasılığı kaçtır?',['1/12','1/9','1/6','5/36','1/4'],1,'(3,6), (4,5), (5,4), (6,3) ⇒ 4/36 = 1/9.',1/9],
['m26',5,'Bir sınavı geçme olasılığı 0,7 olan bir öğrencinin sınavı geçememe olasılığı kaçtır?',['0,07','0,3','0,35','0,5','0,7'],1,'1 − 0,7 = 0,3.',0.3],
['m26',6,'Üç madeni para birlikte atılıyor. En az bir yazı gelme olasılığı kaçtır?',['1/8','3/8','1/2','5/8','7/8'],4,'1 − P(hiç yazı) = 1 − 1/8 = 7/8.',7/8],
['m26',6,'P(A) = 0,5, P(B) = 0,4 ve P(A ∩ B) = 0,2 olduğuna göre P(A ∪ B) kaçtır?',['0,6','0,7','0,8','0,9','1'],1,'0,5 + 0,4 − 0,2 = 0,7.',0.7],
['m26',6,'Bağımsız A ve B olayları için P(A) = 1/3 ve P(B) = 3/5 olduğuna göre P(A ∩ B) kaçtır?',['1/5','4/15','1/3','2/5','14/15'],0,'1/3 · 3/5 = 1/5.',1/5],
['m26',7,'1’den 30’a kadar numaralanmış kartlardan rastgele seçilen bir kartın numarasının 3’e ya da 5’e bölünebilme olasılığı kaçtır?',['2/5','7/15','1/2','8/15','3/5'],1,'3’ün katı 10, 5’in katı 6, 15’in katı 2 ⇒ 14/30 = 7/15.',7/15],
['m26',7,'Bir torbada 3 beyaz ve 2 siyah bilye vardır. Geri koymadan art arda iki bilye çekiliyor. İkisinin de beyaz olma olasılığı kaçtır?',['3/10','9/25','2/5','1/2','3/5'],0,'3/5 · 2/4 = 6/20 = 3/10.',3/10],
['m26',8,'Bir sınıftaki öğrencilerin %60’ı kızdır. Kızların %30’u, erkeklerin %50’si gözlüklüdür. Rastgele seçilen bir öğrencinin gözlüklü olduğu bilindiğine göre kız olma olasılığı kaçtır?',['9/19','1/2','3/8','9/38','6/19'],0,'P(G) = 0,6·0,3 + 0,4·0,5 = 0,18 + 0,20 = 0,38. P(K | G) = 0,18/0,38 = 9/19.',9/19],
['m26',8,'İki zar atılıyor. Zarlardan en az birinin 6 geldiği bilindiğine göre toplamın 10 olma olasılığı kaçtır?',['1/11','2/11','1/6','3/11','1/3'],1,'En az bir 6: 11 durum. Bunlardan toplam 10: (4,6), (6,4) ⇒ 2/11.',2/11],
['m26',8,'Bir torbada 5 kırmızı ve 3 mavi top vardır. Rastgele 3 top çekiliyor. 2’sinin kırmızı, 1’inin mavi olma olasılığı kaçtır?',['15/56','5/14','15/28','3/8','1/2'],2,'C(5, 2)·C(3, 1)/C(8, 3) = 30/56 = 15/28.',15/28],
['m26',8,'Aşağıdaki olasılık ağacında birinci aşamada A ya da B torbası seçilmekte, ikinci aşamada seçilen torbadan sarı (S) ya da beyaz (B) top çekilmektedir.'+agac('1/3','2/3','A','B',['1/2','1/2'],['1/4','3/4'])+'Buna göre çekilen topun sarı olma olasılığı kaçtır?',['1/4','1/3','5/12','1/2','2/3'],1,'1/3·1/2 + 2/3·1/4 = 1/6 + 1/6 = 1/3.',1/3],
['m26',9,'Ahmet’in bir hedefi vurma olasılığı 2/3, Burak’ın 3/4’tür. İkisi birbirinden bağımsız birer atış yaptığında hedefin vurulmuş olma olasılığı kaçtır?',['1/2','2/3','5/6','11/12','17/12'],3,'1 − (1/3)(1/4) = 1 − 1/12 = 11/12.',11/12],
['m26',9,'Bir fabrikada ürünlerin %70’i A makinesinde, %30’u B makinesinde üretiliyor. A’nın ürünlerinin %2’si, B’nin %5’i kusurludur. Rastgele seçilen kusurlu bir ürünün B makinesinde üretilmiş olma olasılığı kaçtır?',['14/29','15/29','3/10','1/2','5/29'],1,'P(K) = 0,014 + 0,015 = 0,029. P(B | K) = 0,015/0,029 = 15/29.',15/29],
['m26',9,'Uzunluğu 10 cm olan bir çubuk üzerinden rastgele bir nokta seçiliyor. Noktanın uçlardan her birine en az 3 cm uzakta olma olasılığı kaçtır?',['1/5','3/10','2/5','1/2','3/5'],2,'Uygun bölge 3 ile 7 arası, uzunluk 4 ⇒ 4/10 = 2/5.',2/5],
['m26',9,'Ali, Bora, Can, Deniz ve Ece düz bir sıraya rastgele diziliyor. Ali ile Bora’nın yan yana olma olasılığı kaçtır?',['1/5','1/4','1/3','2/5','1/2'],3,'Yan yana 4!·2 = 48, tümü 120 ⇒ 2/5.',2/5],
['m26',10,'Bir hastalık toplumda 1/100 oranında görülmektedir. Bu hastalık için yapılan testin hasta kişide pozitif çıkma olasılığı 0,9, sağlıklı kişide pozitif çıkma olasılığı 0,1’dir. Testi pozitif çıkan bir kişinin gerçekten hasta olma olasılığı kaçtır?',['1/12','1/11','1/9','1/10','9/10'],0,'P(+) = 0,01·0,9 + 0,99·0,1 = 0,009 + 0,099 = 0,108. P(H | +) = 0,009/0,108 = 1/12.',1/12],
['m26',10,'A ve B bağımsız olaylar, P(A) = 0,4 ve P(A ∪ B) = 0,7 olduğuna göre P(B) kaçtır?',['0,3','0,4','0,5','0,6','0,75'],2,'0,7 = 0,4 + p − 0,4p ⇒ 0,6p = 0,3 ⇒ p = 0,5.',0.5],
['m26',10,'Bir kutudaki 10 ampulden 3’ü bozuktur. Kutudan rastgele 4 ampul seçildiğinde en az birinin bozuk olma olasılığı kaçtır?',['1/6','1/3','2/3','5/6','29/30'],3,'Hiç bozuk yok: C(7, 4)/C(10, 4) = 35/210 = 1/6 ⇒ 1 − 1/6 = 5/6.',5/6]
);
OZET.push(['m26','Olasılık, Koşullu Olasılık ve Bayes',[
 'P(A) = s(A)/s(E) (eş olasılıklı). 0 ≤ P(A) ≤ 1; kesin olay 1, imkânsız 0. P(A′) = 1 − P(A).',
 'Birleşim: iki olasılık toplanır, ortak kısmın olasılığı bir kez çıkarılır; ayrık olaylarda ortak kısım yoktur.',
 'Bağımsız: P(A ∩ B) = P(A)·P(B). Geri koyarak çekiliş bağımsız, geri koymadan bağımlı.',
 'Koşullu: P(A | B) = P(A ∩ B)/P(B); örnek uzay B’ye daralır.',
 'Ağaç: dal boyunca çarp, aynı sonuca giden dalları topla (tam olasılık).',
 'Bayes: P(B | A) = P(A | B)P(B)/P(A).',
 'En az bir: 1 − P(hiç). Geometrik olasılık: istenen ölçü / toplam ölçü.'],
 'Koşullu olasılıkta paydaya koşulu sağlayan durumların sayısını yaz, tüm örnek uzayı değil.',
 [[agac('0,6','0,4','K','E',['0,3','0,7'],['0,5','0,5']),'Olasılık ağacı: dallar boyunca çarp, sonuçları topla']]]);
GEN.ekle({
 m26a:()=>{const a=R(2,8),b=R(2,8),c=R(1,6);const T=a+b+c;const w=P([0,1,2]);const n=[a,b,c][w];const ad=['kırmızı','mavi','yeşil'][w];const d=q(n,T);return S(d,[q(T-n,T),q(n,T-n),q(n+1,T),q(1,3)].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i),'m26',1,`Bir torbada ${a} kırmızı, ${b} mavi ve ${c} yeşil top vardır. Torbadan rastgele çekilen bir topun ${ad} olma olasılığı kaçtır?`,`${n}/${T} = <b>${d}</b>.`)},
 m26b:()=>{const s=R(2,12);let n=0;for(let i=1;i<=6;i++)for(let j=1;j<=6;j++)if(i+j===s)n++;const d=q(n,36);return S(d,[q(n+1,36),q(n,12),q(Math.max(1,n-1),36),q(s,36)].filter((x,i,a)=>x!==d&&a.indexOf(x)===i),'m26',1,`İki zar birlikte atıldığında üst yüze gelen sayıların toplamının ${s} olma olasılığı kaçtır?`,`Toplamı ${s} olan ${n} ikili var ⇒ ${n}/36 = <b>${d}</b>.`)},
 m26c:()=>{const n=R(2,5);const d=q(2**n-1,2**n);return S(d,[q(1,2**n),q(n,2**n),q(2**n-2,2**n),q(1,2)].filter((x,i,a)=>x!==d&&a.indexOf(x)===i),'m26',1,`${n} madeni para birlikte atılıyor. En az bir yazı gelme olasılığı kaçtır?`,`1 − (1/2)${'<sup>'+n+'</sup>'} = <b>${d}</b>.`)},
 m26d:()=>{const a=R(2,7)/10,b=R(2,7)/10,k=R(1,Math.min(a,b)*10-0)/10;const v=+(a+b-k).toFixed(2);if(v>1)return null;const f=x=>String(x).replace('.',',');return Object.assign(S(f(v),[+(a+b).toFixed(2),+(a*b).toFixed(2),+(a+b-2*k).toFixed(2),+(1-v).toFixed(2),+(v+0.1).toFixed(2)].filter((x,i,ar)=>x!==v&&x<=1&&ar.indexOf(x)===i).slice(0,4).map(f),'m26',1,`P(A) = ${f(a)}, P(B) = ${f(b)} ve P(A ∩ B) = ${f(k)} olduğuna göre P(A ∪ B) kaçtır?`,`${f(a)} + ${f(b)} − ${f(k)} = <b>${f(v)}</b>.`),{kontrol:v})},
 m26e:()=>{const N=P([20,24,30,36,40,50,60]),a=P([2,3,4]),b=P([5,6,7]);const l=a*b/gcd(a,b);const n=Math.floor(N/a)+Math.floor(N/b)-Math.floor(N/l);const d=q(n,N);return S(d,[q(Math.floor(N/a)+Math.floor(N/b),N),q(Math.floor(N/a),N),q(n+1,N),q(N-n,N)].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i),'m26',2,`1’den ${N}’a kadar numaralanmış kartlardan rastgele seçilen bir kartın numarasının ${a} ile ya da ${b} ile tam bölünebilme olasılığı kaçtır?`,`${a} ile bölünen ${Math.floor(N/a)}, ${b} ile bölünen ${Math.floor(N/b)}, ikisinin ortak katı ${Math.floor(N/l)} ⇒ ${n}/${N} = <b>${d}</b>.`)},
 m26f:()=>{const w=R(2,6),s=R(2,6);const T=w+s;const geri=P([0,1]);const d=geri?q(w*w,T*T):q(w*(w-1),T*(T-1));return S(d,[geri?q(w*(w-1),T*(T-1)):q(w*w,T*T),q(w,T),q(w*2,T*2+1),q(w-1,T)].filter((x,i,a)=>x!==d&&a.indexOf(x)===i),'m26',2,`Bir torbada ${w} beyaz ve ${s} siyah bilye vardır. Geri ${geri?'koyarak':'koymadan'} art arda iki bilye çekiliyor. İkisinin de beyaz olma olasılığı kaçtır?`,geri?`${w}/${T} · ${w}/${T} = <b>${d}</b>.`:`${w}/${T} · ${w-1}/${T-1} = <b>${d}</b>.`)},
 m26g:()=>{const pk=P([40,50,60,70]),gk=P([10,20,30,40]),ge=P([20,30,50,60]);if(gk===ge)return null;const a=pk*gk,b=(100-pk)*ge;const d=q(a,a+b);return S(d,[q(b,a+b),q(gk,100),q(a,10000),q(pk,100)].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i),'m26',3,`Bir sınıftaki öğrencilerin %${pk}’ı kızdır. Kızların %${gk}’u, erkeklerin %${ge}’si gözlüklüdür. Rastgele seçilen bir öğrencinin gözlüklü olduğu bilindiğine göre kız olma olasılığı kaçtır?`,`P(G) = ${pk/100}·${gk/100} + ${(100-pk)/100}·${ge/100}; P(K | G) = ${a}/${a+b} = <b>${d}</b>.`.replace(/\./g,','))},
 m26h:()=>{const r=R(3,7),m=R(2,6),k=3,kr=P([1,2]);const n=C(r,kr)*C(m,k-kr),N=C(r+m,k);const d=q(n,N);return S(d,[q(C(r,kr),N),q(n,N*2),q(C(r,kr)*m,N+1),q(N-n,N)].filter((x,i,a)=>x!==d&&a.indexOf(x)===i),'m26',3,`Bir torbada ${r} kırmızı ve ${m} mavi top vardır. Rastgele 3 top çekiliyor. ${kr}’${kr===1?'inin':'sinin'} kırmızı, ${k-kr}’${k-kr===1?'inin':'sinin'} mavi olma olasılığı kaçtır?`,`C(${r}, ${kr})·C(${m}, ${k-kr})/C(${r+m}, 3) = ${n}/${N} = <b>${d}</b>.`)},
 m26i:()=>{const p1=P([[1,2],[2,3],[3,4],[1,3],[3,5],[4,5]]),p2=P([[1,2],[2,3],[3,4],[1,4],[2,5],[3,5]]);const num=p1[1]*p2[1]-(p1[1]-p1[0])*(p2[1]-p2[0]),den=p1[1]*p2[1];const d=q(num,den);return S(d,[q(p1[0]*p2[0],den),q((p1[1]-p1[0])*(p2[1]-p2[0]),den),q(p1[0]*p2[1]+p2[0]*p1[1],den*2),q(num+1,den+1)].filter((x,i,a)=>x!==d&&a.indexOf(x)===i),'m26',3,`Ahmet’in bir hedefi vurma olasılığı ${p1[0]}/${p1[1]}, Burak’ın ${p2[0]}/${p2[1]}’dir. İkisi birbirinden bağımsız birer atış yaptığında hedefin vurulmuş olma olasılığı kaçtır?`,`1 − (${p1[1]-p1[0]}/${p1[1]})(${p2[1]-p2[0]}/${p2[1]}) = <b>${d}</b>.`)},
 m26j:()=>{const L=P([10,12,15,20,24,30]),a=R(1,Math.floor(L/2)-1);const d=q(L-2*a,L);return S(d,[q(2*a,L),q(a,L),q(L-a,L),q(L-2*a,2*L)].filter((x,i,ar)=>x!==d&&ar.indexOf(x)===i),'m26',2,`Uzunluğu ${L} cm olan bir çubuk üzerinden rastgele bir nokta seçiliyor. Noktanın uçlardan her birine en az ${a} cm uzakta olma olasılığı kaçtır?`,`Uygun parça ${L} − ${2*a} = ${L-2*a} cm ⇒ <b>${d}</b>.`)},
 m26k:()=>{const n=R(4,8);const d=q(2,n);return S(d,[q(1,n),q(2,n-1),q(1,2),q(3,n)].filter((x,i,a)=>x!==d&&a.indexOf(x)===i),'m26',2,`${n} kişi düz bir sıraya rastgele diziliyor. Belirli iki kişinin yan yana olma olasılığı kaçtır?`,`(${n-1}!·2)/${n}! = 2/${n} = <b>${d}</b>.`)},
 m26l:()=>{const N=R(8,12),b=R(2,4),k=R(2,4);if(N-b<k)return null;const n0=C(N-b,k),T=C(N,k);const d=q(T-n0,T);return S(d,[q(n0,T),q(b*C(N-1,k-1),T*2),q(b,N),q(T-n0,T+1)].filter((x,i,a)=>x!==d&&a.indexOf(x)===i),'m26',3,`Bir kutudaki ${N} ampulden ${b}’${b===2?'si':b===3?'ü':'ü'} bozuktur. Kutudan rastgele ${k} ampul seçildiğinde en az birinin bozuk olma olasılığı kaçtır?`,`Hiç bozuk yok: C(${N-b}, ${k})/C(${N}, ${k}) = ${q(n0,T)} ⇒ 1 − ${q(n0,T)} = <b>${d}</b>.`)}
});
})();
