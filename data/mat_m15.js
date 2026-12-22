// Matematik m15 — Kümeler. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt}=GENH;const C=(n,r)=>{let x=1;for(let i=0;i<r;i++)x=x*(n-i)/(i+1);return Math.round(x)};
TBILGI.push(
['m15','İyi tanımlanmış nesneler topluluğuna [[küme]] denir.',['dizi','fonksiyon','bağıntı'],['küme']],
['m15','Kümeyi oluşturan nesnelerin her birine kümenin [[elemanı]] denir.',['alt kümesi','tümleyeni','kardinali'],['öğesi']],
['m15','Bir kümenin eleman sayısı s(A) ile [[gösterilir]].',['yazılmaz','silinir','çarpılır'],['ifade edilir']],
['m15','Kümeler liste, ortak özellik ve [[Venn şeması]] yöntemleriyle gösterilebilir.',['grafik','tablo','sayı doğrusu'],['şema']],
['m15','Hiç elemanı olmayan kümeye [[boş küme]] denir ve ∅ ya da { } ile gösterilir.',['evrensel küme','sonlu küme','tek elemanlı küme'],['boş küme']],
['m15','{∅} kümesi boş küme [[değildir]]; bir elemanı vardır.',['dir','eşittir','tanımsızdır'],['sayılmaz']],
['m15','A’nın her elemanı B’nin de elemanıysa A, B’nin [[alt kümesidir]].',['tümleyenidir','kesişimidir','farkıdır'],['alt kümesi']],
['m15','Boş küme her kümenin [[alt kümesidir]].',['elemanıdır','tümleyenidir','evrensel kümesidir'],['alt kümesi']],
['m15','Her küme kendisinin bir [[alt kümesidir]].',['elemanıdır','tümleyenidir','öz alt kümesidir'],['alt kümesi']],
['m15','n elemanlı bir kümenin alt küme sayısı [[2ⁿ]]dir.',['n²','2n','n!'],['2 üzeri n']],
['m15','n elemanlı bir kümenin öz alt küme sayısı [[2ⁿ − 1]]dir.',['2ⁿ','2ⁿ − 2','n − 1'],['2 üzeri n eksi 1']],
['m15','n elemanlı bir kümenin r elemanlı alt küme sayısı [[C(n, r)]] ile bulunur.',['P(n, r)','nʳ','r!'],['n’nin r’li kombinasyonu']],
['m15','Belirli k elemanın bulunduğu ya da bulunmadığı alt küme sayısı [[2ⁿ⁻ᵏ]] ile bulunur.',['2ᵏ','2ⁿ','n − k'],['2 üzeri (n−k)']],
['m15','Aynı elemanlardan oluşan kümelere [[eşit küme]] denir.',['denk küme','ayrık küme','boş küme'],['eşit']],
['m15','Eleman sayıları eşit olan kümelere [[denk küme]] denir.',['eşit küme','ayrık küme','alt küme'],['denk']],
['m15','A ∪ B, A’da ya da B’de bulunan elemanların kümesidir ve [[birleşim]] olarak adlandırılır.',['kesişim','fark','tümleyen'],['birleşim']],
['m15','A ∩ B, hem A’da hem B’de bulunan elemanların kümesidir ve [[kesişim]] olarak adlandırılır.',['birleşim','fark','kartezyen çarpım'],['kesişim']],
['m15','Kesişimi boş küme olan kümelere [[ayrık kümeler]] denir.',['eşit kümeler','denk kümeler','evrensel kümeler'],['ayrık']],
['m15','s(A ∪ B) = s(A) + s(B) − [[s(A ∩ B)]] eşitliği her zaman geçerlidir.',['s(A \\ B)','s(A)·s(B)','2s(A ∩ B)'],['kesişimin eleman sayısı']],
['m15','A \\ B (A fark B), A’da olup [[B’de olmayan]] elemanların kümesidir.',['B’de olan','her ikisinde olan','A’da olmayan'],['B’ye ait olmayan']],
['m15','s(A \\ B) = s(A) − [[s(A ∩ B)]]dir.',['s(B)','s(A ∪ B)','s(B \\ A)'],['kesişimin eleman sayısı']],
['m15','Üzerinde çalışılan tüm elemanları içeren kümeye [[evrensel küme]] denir ve E ile gösterilir.',['boş küme','alt küme','kesişim'],['evrensel küme']],
['m15','A’nın tümleyeni A′, evrensel kümede olup [[A’da olmayan]] elemanlardan oluşur.',['A’da olan','B’de olan','her kümede olan'],['A dışındaki']],
['m15','s(A′) = s(E) − [[s(A)]]dır.',['s(B)','s(A ∩ B)','s(E)'],['A’nın eleman sayısı']],
['m15','De Morgan kuralına göre (A ∪ B)′ = [[A′ ∩ B′]]dir.',['A′ ∪ B′','A ∩ B','A ∪ B′'],['A′∩B′']],
['m15','De Morgan kuralına göre (A ∩ B)′ = [[A′ ∪ B′]]dir.',['A′ ∩ B′','A ∪ B','A′ ∩ B'],['A′∪B′']],
['m15','A ⊂ B ise A ∪ B = [[B]] ve A ∩ B = A olur.',['A','∅','E'],['B kümesi']],
['m15','Üç küme için s(A ∪ B ∪ C) = s(A) + s(B) + s(C) − s(A∩B) − s(A∩C) − s(B∩C) + [[s(A∩B∩C)]].',['s(A∪B)','2s(A∩B∩C)','s(E)'],['üçünün kesişimi']],
['m15','A × B kartezyen çarpımının eleman sayısı [[s(A)·s(B)]]dir.',['s(A) + s(B)','s(A)²','2ˢ⁽ᴬ⁾'],['s(A) çarpı s(B)']],
['m15','“En az biri” ifadesi kümelerde [[birleşim]] ile, “her ikisi” ifadesi kesişim ile karşılanır.',['kesişim','fark','tümleyen'],['birleşim']],
['m15','“Yalnız A” ifadesi kümelerde [[A \\ B]] ile karşılanır.',['A ∩ B','A ∪ B','B \\ A'],['A fark B']],
['m15','“Hiçbiri” ifadesi kümelerde [[(A ∪ B)′]] ile karşılanır.',['A ∩ B','A \\ B','A′ ∪ B'],['birleşimin tümleyeni']]
);
const V=o=>SK.venn(o);
TSORU.push(
['m15',5,'A = {1, 2, 3, 4} kümesinin kaç tane alt kümesi vardır?',['4','8','15','16','24'],3,'n = 4 ⇒ 2⁴ = 16.',16],
['m15',5,'s(A) = 12, s(B) = 9 ve s(A ∩ B) = 4 olduğuna göre s(A ∪ B) kaçtır?',['13','16','17','21','25'],2,'12 + 9 − 4 = 17.',17],
['m15',5,'A = {x | x asal sayı ve x < 20} kümesinin eleman sayısı kaçtır?',['6','7','8','9','10'],2,'2, 3, 5, 7, 11, 13, 17, 19 ⇒ 8 eleman.',8],
['m15',6,'A = {1, 2, 3, 4, 5} ve B = {4, 5, 6} olduğuna göre (A \\ B) ∪ (B \\ A) kümesinin eleman sayısı kaçtır?',['2','3','4','5','6'],2,'A \\ B = {1, 2, 3}, B \\ A = {6} ⇒ birleşim 4 eleman.',4],
['m15',6,'5 elemanlı bir kümenin 2 elemanlı kaç tane alt kümesi vardır?',['5','8','10','20','25'],2,'C(5, 2) = 10.',10],
['m15',6,'Aşağıdaki Venn şemasında bölgelerdeki sayılar o bölgedeki eleman sayılarını göstermektedir.'+V({ad:['A','B'],bolge:{a:'7',ab:'3',b:'5',d:'4'}})+'Buna göre s(A′) kaçtır?',['5','7','9','12','15'],2,'A dışındaki bölgeler: yalnız B (5) ve hiçbiri (4) ⇒ 9.',9],
['m15',7,'30 kişilik bir sınıfta 18 öğrenci İngilizce, 15 öğrenci Almanca bilmektedir. 5 öğrenci bu dillerden hiçbirini bilmediğine göre her iki dili de bilen kaç öğrenci vardır?',['5','6','7','8','10'],3,'En az birini bilen 25. 18 + 15 − x = 25 ⇒ x = 8.',8],
['m15',7,'A ⊂ B, s(A) = 4 ve s(B) = 7 olduğuna göre s(A ∪ B) kaçtır?',['3','4','7','11','28'],2,'A, B’nin alt kümesi ⇒ A ∪ B = B ⇒ 7.',7],
['m15',8,'{1, 2, 3, 4, 5, 6} kümesinin alt kümelerinden kaç tanesinde 1 bulunur fakat 2 bulunmaz?',['8','12','16','24','32'],2,'1 kesin içeride, 2 kesin dışarıda; kalan 4 eleman serbest ⇒ 2⁴ = 16.',16],
['m15',8,'s(A) = 2 · s(B), s(A ∩ B) = 3 ve s(A ∪ B) = 24 olduğuna göre s(A) kaçtır?',['14','16','18','20','22'],2,'2b + b − 3 = 24 ⇒ b = 9 ⇒ s(A) = 18.',18],
['m15',8,'Aşağıdaki Venn şemasında bölgelerdeki sayılar o bölgedeki eleman sayılarını göstermektedir.'+V({uc:1,ad:['A','B','C'],bolge:{a:'6',b:'4',c:'5',ab:'2',ac:'3',bc:'1',abc:'2'}})+'Buna göre s((A ∪ B) \\ C) kaçtır?',['10','11','12','14','18'],2,'C dışında kalan A ∪ B bölgeleri: yalnız A (6), yalnız B (4), yalnız A ∩ B (2) ⇒ 12.',12],
['m15',8,'Alt küme sayısı 64 olan bir kümenin 3 elemanlı kaç alt kümesi vardır?',['15','18','20','24','35'],2,'2ⁿ = 64 ⇒ n = 6 ⇒ C(6, 3) = 20.',20],
['m15',9,'Bir sınıfta futbol oynayanların sayısı basketbol oynayanların sayısının 2 katıdır. Her iki sporu yapan 4, en az birini yapan 26 öğrenci olduğuna göre yalnız futbol oynayan kaç öğrenci vardır?',['12','14','16','18','20'],2,'2b + b − 4 = 26 ⇒ b = 10. Futbol 20 ⇒ yalnız futbol 20 − 4 = 16.',16],
['m15',9,'A = {x ∈ Z | −3 ≤ x < 4} ve B = {x ∈ Z | x² < 5} olduğuna göre s(A \\ B) kaçtır?',['1','2','3','4','5'],1,'A = {−3, …, 3}, B = {−2, …, 2} ⇒ A \\ B = {−3, 3} ⇒ 2.',2],
['m15',9,'s(E) = 40, s(A′) = 15, s(B′) = 22 ve s(A ∩ B) = 10 olduğuna göre s((A ∪ B)′) kaçtır?',['5','7','9','11','13'],1,'s(A) = 25, s(B) = 18 ⇒ s(A ∪ B) = 33 ⇒ tümleyeni 40 − 33 = 7.',7],
['m15',9,'s(A) = 5 ve s(B) = 3 olduğuna göre A × B kartezyen çarpımının alt kümelerinden kaç tanesi 2 elemanlıdır?',['15','45','105','210','225'],2,'s(A × B) = 15 ⇒ C(15, 2) = 105.',105],
['m15',9,'Bir kümenin 4 elemanlı alt küme sayısı 3 elemanlı alt küme sayısına eşittir. Bu kümenin eleman sayısı kaçtır?',['5','6','7','8','12'],2,'C(n, 4) = C(n, 3) ⇒ 4 + 3 = n ⇒ n = 7.',7],
['m15',10,'120 kişiyle yapılan bir ankette 70 kişi çay, 60 kişi kahve, 50 kişi meyve suyu sevdiğini söylemiştir. Çay ve kahve sevenler 30, çay ve meyve suyu sevenler 25, kahve ve meyve suyu sevenler 20, üçünü de sevenler 10 kişidir. Bu üç içecekten hiçbirini sevmeyen kaç kişi vardır?',['0','5','10','15','20'],1,'En az birini seven: 70 + 60 + 50 − 30 − 25 − 20 + 10 = 115 ⇒ hiçbiri 5.',5],
['m15',10,'s(A ∪ B) = 20, s(A) − s(B) = 4 ve s(A ∩ B) = 6 olduğuna göre yalnız A kümesine ait kaç eleman vardır?',['5','7','9','11','15'],2,'a + b − 6 = 20 ⇒ a + b = 26; a − b = 4 ⇒ a = 15 ⇒ yalnız A: 15 − 6 = 9.',9]
);
OZET.push(['m15','Kümeler',[
 'Gösterim: liste, ortak özellik, Venn. ∅ her kümenin alt kümesi; {∅} boş değildir.',
 'Alt küme sayısı 2ⁿ, öz alt küme 2ⁿ − 1, r elemanlı alt küme C(n, r). k eleman sabit içeride/dışarıda: 2ⁿ⁻ᵏ.',
 'Birleşim (veya), kesişim (ve), fark A \\ B (A’da olup B’de olmayan), tümleyen A′ = E \\ A.',
 'Birleşimin eleman sayısı: iki kümenin eleman sayıları toplanır, kesişim bir kez çıkarılır. Farkın eleman sayısı: s(A) eksi kesişim.',
 'Üç küme: s(A∪B∪C) = Σs − Σ ikili kesişimler + üçlü kesişim.',
 'De Morgan: birleşimin tümleyeni tümleyenlerin kesişimidir; kesişimin tümleyeni tümleyenlerin birleşimidir. A ⊂ B ise birleşim B, kesişim A olur.',
 'Kartezyen çarpım: s(A × B) = s(A)·s(B).',
 'Sözel karşılıklar: en az biri → birleşim; ikisi de → kesişim; yalnız A → A \\ B; hiçbiri → (A ∪ B)′.'],
 'Venn sorularında içten dışa doldur: önce üçlü kesişim, sonra ikililer, en son yalnız bölgeler.',
 [[SK.venn({ad:['A','B'],bolge:{a:'A \\ B',ab:'A ∩ B',b:'B \\ A',d:'(A∪B)′'}}),'İki kümenin bölgeleri']]]);
GEN.ekle({
 m15a:()=>{const a=R(8,30),b=R(6,25),k=R(1,Math.min(a,b)-1);const u=a+b-k;return SN(u,[a+b,a+b+k,u-1,Math.max(a,b)],'m15',1,`s(A) = ${a}, s(B) = ${b} ve s(A ∩ B) = ${k} olduğuna göre s(A ∪ B) kaçtır?`,`${a} + ${b} − ${k} = <b>${u}</b>.`)},
 m15b:()=>{const n=R(3,7);const t=P(['alt','öz alt']);const v=t==='alt'?2**n:2**n-1;return SN(v,[t==='alt'?2**n-1:2**n,n*n,2*n,2**(n-1)],'m15',1,`${n} elemanlı bir kümenin kaç tane ${t} kümesi vardır?`,`Alt küme sayısı 2ⁿ = ${2**n}${t==='öz alt'?'; öz alt küme sayısı 2ⁿ − 1':''} ⇒ <b>${v}</b>.`)},
 m15c:()=>{const n=R(4,9),r=R(2,Math.min(4,n-1));const v=C(n,r);return SN(v,[n*r,2**r,v+n,C(n,r-1)===v?v+1:C(n,r-1)],'m15',2,`${n} elemanlı bir kümenin ${r} elemanlı kaç tane alt kümesi vardır?`,`C(${n}, ${r}) = <b>${v}</b>.`)},
 m15d:()=>{const N=R(25,45),hic=R(2,8),a=R(10,N-hic-3),b=R(10,N-hic-3);const en=N-hic;const k=a+b-en;if(k<1||k>Math.min(a,b)-1)return null;return SN(k,[a+b-N,k+hic,en-a,k+1],'m15',2,`${N} kişilik bir sınıfta ${a} öğrenci satranç, ${b} öğrenci dama oynamaktadır. ${hic} öğrenci bu oyunlardan hiçbirini oynamadığına göre her ikisini de oynayan kaç öğrenci vardır?`,`En az birini oynayan ${en}. ${a} + ${b} − x = ${en} ⇒ x = <b>${k}</b>.`)},
 m15e:()=>{const n=R(5,8),k1=R(1,2),k2=R(1,2);const v=2**(n-k1-k2);const ic=Array.from({length:k1},(_,i)=>i+1).join(', '),dis=Array.from({length:k2},(_,i)=>k1+i+1).join(', ');return SN(v,[2**(n-k1),2**n,v*2,v/2],'m15',2,`{${Array.from({length:n},(_,i)=>i+1).join(', ')}} kümesinin alt kümelerinden kaç tanesinde ${ic} ${k1>1?'elemanları':'elemanı'} bulunur fakat ${dis} ${k2>1?'elemanları':'elemanı'} bulunmaz?`,`${k1+k2} elemanın durumu belli; kalan ${n-k1-k2} eleman serbest ⇒ 2<sup>${n-k1-k2}</sup> = <b>${v}</b>.`)},
 m15f:()=>{const a=R(3,12),ab=R(1,6),b=R(3,12),d=R(0,9);const t=P(['A′','B′','A ∪ B','A \\ B','B \\ A']);const v={"A′":b+d,"B′":a+d,"A ∪ B":a+ab+b,"A \\ B":a,"B \\ A":b}[t];return SN(v,[a+ab,b+ab,a+b+ab+d,v+ab].filter(x=>x!==v),'m15',1,`Aşağıdaki Venn şemasında bölgelerdeki sayılar eleman sayılarını göstermektedir.${V({ad:['A','B'],bolge:{a:String(a),ab:String(ab),b:String(b),d:String(d)}})}Buna göre s(${t}) kaçtır?`,`İlgili bölgeler toplanır: <b>${v}</b>.`)},
 m15g:()=>{const r={a:R(2,9),b:R(2,9),c:R(2,9),ab:R(1,5),ac:R(1,5),bc:R(1,5),abc:R(1,4)};const sor=P([['(A ∪ B) \\ C',r.a+r.b+r.ab],['A ∩ B',r.ab+r.abc],['yalnız bir kümeye ait elemanlar',r.a+r.b+r.c],['A ∪ B ∪ C',Object.values(r).reduce((x,y)=>x+y,0)],['(A ∩ C) \\ B',r.ac]]);const v=sor[1];return SN(v,[v+r.abc,v+2,v-1>0?v-1:v+3,v+r.ab+1],'m15',2,`Aşağıdaki Venn şemasında bölgelerdeki sayılar eleman sayılarını göstermektedir.${V({uc:1,ad:['A','B','C'],bolge:Object.fromEntries(Object.entries(r).map(([k,x])=>[k,String(x)]))})}Buna göre ${sor[0]==='yalnız bir kümeye ait elemanlar'?'yalnız bir kümeye ait eleman sayısı':'s('+sor[0]+')'} kaçtır?`,`İlgili bölgelerdeki sayılar toplanır: <b>${v}</b>.`)},
 m15h:()=>{const b=R(5,15),k=R(2,4),t=R(1,b-1);const a=k*b;const u=a+b-t;const sor=P(['yalnız A','A']);const v=sor==='A'?a:a-t;return SN(v,[b,a+t,u-b,v+k],'m15',3,`s(A) = ${k} · s(B), s(A ∩ B) = ${t} ve s(A ∪ B) = ${u} olduğuna göre ${sor==='A'?'s(A)':'yalnız A kümesine ait eleman sayısı'} kaçtır?`,`${k}b + b − ${t} = ${u} ⇒ b = ${b}, s(A) = ${a}${sor==='A'?'':', yalnız A = '+a+' − '+t} ⇒ <b>${v}</b>.`)},
 m15i:()=>{const E=R(30,60),a=R(10,E-10),b=R(10,E-10),k=R(2,Math.min(a,b)-2);const u=a+b-k;if(u>=E)return null;return SN(E-u,[E-a,E-b,k,E-u+k],'m15',3,`s(E) = ${E}, s(A′) = ${E-a}, s(B′) = ${E-b} ve s(A ∩ B) = ${k} olduğuna göre s((A ∪ B)′) kaçtır?`,`s(A) = ${a}, s(B) = ${b} ⇒ s(A ∪ B) = ${u} ⇒ tümleyeni ${E} − ${u} = <b>${E-u}</b>.`)},
 m15j:()=>{const a=R(2,6),b=R(2,5);const n=a*b;return SN(2**n>1e6?n:2**n,[n,2**(a+b),a+b,2**n-1],'m15',2,`s(A) = ${a} ve s(B) = ${b} olduğuna göre A × B kümesinin kaç tane alt kümesi vardır?`.replace('kaç tane alt kümesi vardır?',2**n>1e6?'eleman sayısı kaçtır?':'kaç tane alt kümesi vardır?'),`s(A × B) = ${a}·${b} = ${n}${2**n>1e6?'':' ⇒ alt küme sayısı 2<sup>'+n+'</sup>'} ⇒ <b>${2**n>1e6?n:2**n}</b>.`)}
});
})();
