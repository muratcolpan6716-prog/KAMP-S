// Matematik m18 — Bileşke Fonksiyon ve Fonksiyonlarda Dört İşlem. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;const t=(c,s)=>c===0?'':(c<0?' − ':' + ')+(Math.abs(c)===1&&s?'':Math.abs(c))+(s||'');const lin=(a,b)=>`${a===1?'':a===-1?'−':a}x${t(b)}`;
TBILGI.push(
['m18','(f + g)(x) = f(x) + [[g(x)]] biçiminde tanımlanır.',['f(x)','g(f(x))','f(g(x))'],['g(x) değeri']],
['m18','(f · g)(x) = f(x) · [[g(x)]] biçiminde tanımlanır.',['f(x)','f(g(x))','g(x) + f(x)'],['g(x)']],
['m18','(f / g)(x) = f(x) / g(x) işlemi g(x) ≠ [[0]] olan x’ler için tanımlıdır.',['1','f(x)','x'],['sıfır']],
['m18','f ile g’nin toplamının tanım kümesi, f ve g’nin tanım kümelerinin [[kesişimidir]].',['birleşimidir','farkıdır','tümleyenidir'],['ortak kısmıdır']],
['m18','(c · f)(x) = c · f(x) işlemine fonksiyonun bir sabitle [[çarpımı]] denir.',['bileşkesi','tersi','toplamı'],['skaler çarpımı']],
['m18','(f ∘ g)(x) = [[f(g(x))]] biçiminde tanımlanır.',['g(f(x))','f(x)·g(x)','f(x) + g(x)'],['f(g(x))']],
['m18','f ∘ g bileşkesinde önce [[g]] fonksiyonu uygulanır.',['f','f⁻¹','birim fonksiyon'],['içteki fonksiyon']],
['m18','Bileşke işleminin değişme özelliği [[yoktur]]; genellikle f ∘ g ≠ g ∘ f.',['vardır','her zaman vardır','yalnız doğrusal fonksiyonlarda yoktur'],['bulunmaz']],
['m18','Bileşke işleminin birleşme özelliği [[vardır]]: (f ∘ g) ∘ h = f ∘ (g ∘ h).',['yoktur','yalnız tek fonksiyonlarda vardır','tanımsızdır'],['geçerlidir']],
['m18','Bileşke işleminde birim (etkisiz) eleman [[I(x) = x]] birim fonksiyonudur.',['sıfır fonksiyonu','sabit fonksiyon','f⁻¹'],['birim fonksiyon']],
['m18','f ∘ f⁻¹ = f⁻¹ ∘ f = [[I]] (birim fonksiyon)dir.',['f','0','f²'],['birim fonksiyon']],
['m18','(f ∘ g)⁻¹ = [[g⁻¹ ∘ f⁻¹]] eşitliği vardır.',['f⁻¹ ∘ g⁻¹','f ∘ g','g ∘ f'],['g⁻¹∘f⁻¹']],
['m18','f ∘ g = h ise f = h ∘ [[g⁻¹]] yazılabilir.',['g','h⁻¹','f⁻¹'],['g’nin tersi']],
['m18','f ∘ g = h ise g = [[f⁻¹]] ∘ h yazılabilir.',['f','h⁻¹','g⁻¹'],['f’nin tersi']],
['m18','f(x) = ax + b ve g(x) = cx + d ise (f ∘ g)(x) = [[acx + ad + b]]dir.',['acx + bc + d','(a + c)x + b + d','acx + bd'],['a(cx + d) + b']],
['m18','f(x) = ax + b fonksiyonunun kendisiyle bileşkesi (f ∘ f)(x) = [[a²x + ab + b]]dir.',['a²x + b²','2ax + 2b','a²x + 2b'],['a(ax + b) + b']],
['m18','Tablo ya da grafikle verilen fonksiyonlarda bileşke değeri [[içten dışa]] doğru okunarak bulunur.',['dıştan içe','rastgele','sağdan sola grafikte'],['içeriden dışarıya']],
['m18','(f ∘ g)(a) değeri hesaplanırken önce g(a) bulunur, sonra bu değer [[f’de]] yerine konur.',['g’de','f⁻¹’de','a’da'],['f fonksiyonunda']],
['m18','f ∘ g’nin tanımlı olması için g’nin görüntülerinin f’nin [[tanım kümesinde]] bulunması gerekir.',['değer kümesinde','görüntü kümesinde','dışında'],['tanım bölgesinde']],
['m18','(f + g)(x) ile (f ∘ g)(x) genel olarak [[farklıdır]].',['eşittir','her zaman eşittir','tersidir'],['aynı değildir']],
['m18','f(x) = x² ve g(x) = x + 1 ise (f ∘ g)(x) = [[(x + 1)²]] olur.',['x² + 1','x² + x','2x + 1'],['x²+2x+1']],
['m18','Aynı örnekte (g ∘ f)(x) = [[x² + 1]] olur.',['(x + 1)²','x² + 2x','x + 1'],['x kare artı bir']],
['m18','f ∘ f ∘ f ifadesi kısaca [[f³]] biçiminde de yazılabilir (bileşke anlamında).',['f·f·f çarpımı','3f','f + f + f'],['f’nin üç kez bileşkesi']],
['m18','Birim fonksiyonla bileşke fonksiyonu [[değiştirmez]]: f ∘ I = f.',['değiştirir','sıfırlar','tersine çevirir'],['aynı bırakır']],
['m18','(f ∘ g)(x) = f(g(x)) değerini bulmak için önce g(x) bulunur, ardından f içine [[yerleştirilir]].',['eklenir','çarpılır','bölünür'],['yazılır']],
['m18','Fonksiyonlarla dört işlem yapılırken bileşkeden farklı olarak işlem [[aynı x değerinde]] yapılır.',['farklı x değerlerinde','içten dışa','yalnız tam sayılarda'],['aynı noktada']],
['m18','f ve g tek fonksiyonsa f ∘ g de [[tek]] fonksiyondur.',['çift','sabit','birim'],['tek fonksiyon']],
['m18','f çift fonksiyonsa f ∘ g fonksiyonunun çiftliği, [[g’nin]] yapısına bağlıdır; g çiftse sonuç çifttir.',['f’nin','I’nın','x’in'],['iç fonksiyonun']],
['m18','f(g(x)) = x ise g, f’nin [[tersidir]] (uygun tanım kümelerinde).',['karesidir','birim fonksiyonudur','türevidir'],['ters fonksiyonu']],
['m18','Bileşke soruları gerçek hayatta art arda uygulanan işlemleri (örneğin önce indirim, sonra vergi) [[modellemek]] için kullanılır.',['yok etmek','ölçmek','çizmek'],['modellemek']]
);
const tab=(xs,f,g)=>SK.tablo(['x',...xs.map(String)],[['f(x)',...xs.map(x=>String(f[x]))],['g(x)',...xs.map(x=>String(g[x]))]]);
TSORU.push(
['m18',5,'f(x) = 2x + 1 ve g(x) = x² olduğuna göre (f + g)(3) kaçtır?',['13','14','15','16','49'],3,'f(3) = 7, g(3) = 9 ⇒ 16.',16],
['m18',5,'f(x) = 3x − 1 ve g(x) = x + 2 olduğuna göre (f ∘ g)(1) kaçtır?',['4','5','7','8','10'],3,'g(1) = 3 ⇒ f(3) = 8.',8],
['m18',5,'f(x) = x + 4 ve g(x) = 2x olduğuna göre (g ∘ f)(x) aşağıdakilerden hangisidir?',['2x + 4','2x + 8','x + 8','2x² + 8x','2x − 4'],1,'g(f(x)) = 2(x + 4) = 2x + 8.'],
['m18',6,'f(x) = x² − 4 ve g(x) = x + 2 olduğuna göre (f / g)(x) ifadesinin x ≠ −2 için en sade biçimi hangisidir?',['x + 2','x − 2','x','x² − 4','2'],1,'Pay iki kare farkıdır; ortak çarpan x + 2 sadeleşir, geriye x − 2 kalır.'],
['m18',6,'f(x) = 2x − 3 olduğuna göre (f ∘ f)(x) aşağıdakilerden hangisidir?',['4x − 6','4x − 9','4x + 3','2x − 6','4x − 3'],1,'f(f(x)) = 2(2x − 3) − 3 = 4x − 9.'],
['m18',6,'Aşağıdaki tabloda f ve g fonksiyonlarının bazı değerleri verilmiştir.'+tab([1,2,3,4],{1:3,2:4,3:1,4:2},{1:2,2:3,3:4,4:1})+'Buna göre (f ∘ g)(2) + (g ∘ f)(4) kaçtır?',['3','4','5','6','7'],1,'(f ∘ g)(2): önce g(2) = 3, sonra f(3) = 1. (g ∘ f)(4): önce f(4) = 2, sonra g(2) = 3. Toplam 1 + 3 = 4.',4],
['m18',7,'f(x) = x + 2 ve (f ∘ g)(x) = 3x − 1 olduğuna göre g(x) aşağıdakilerden hangisidir?',['3x − 3','3x + 1','3x − 1','x − 3','3x'],0,'g(x) + 2 = 3x − 1 ⇒ g(x) = 3x − 3.'],
['m18',7,'f(x) = x² ve g(x) = x − 3 olduğuna göre (f ∘ g)(5) − (g ∘ f)(5) kaçtır?',['−18','−14','4','18','22'],0,'(f ∘ g)(5) = f(2) = 4; (g ∘ f)(5) = g(25) = 22 ⇒ 4 − 22 = −18.',-18],
['m18',8,'f(x) = 2x + 1 ve g(x) = 3x + a fonksiyonları için f ∘ g = g ∘ f olduğuna göre a kaçtır?',['1','2','3','4','6'],1,'f(g(x)) = 6x + 2a + 1, g(f(x)) = 6x + 3 + a ⇒ 2a + 1 = a + 3 ⇒ a = 2.',2],
['m18',8,'f(x) = (x + 1)/2 ve g(x) = 4x − 3 olduğuna göre (g ∘ f)⁻¹(7) kaçtır?',['2','3','4','5','6'],2,'(g ∘ f)(x) = 4(x + 1)/2 − 3 = 2x − 1. 2x − 1 = 7 ⇒ x = 4.',4],
['m18',8,'f(x) = 3x − 2 ve (g ∘ f)(x) = 6x + 1 olduğuna göre g(4) kaçtır?',['9','11','13','15','25'],2,'f(x) = 4 ⇒ x = 2 ⇒ g(4) = (g ∘ f)(2) = 13.',13],
['m18',8,'f(x) = x + 1 olduğuna göre (f ∘ f ∘ f ∘ … ∘ f)(0) ifadesinde 10 tane f bulunduğuna göre sonuç kaçtır?',['1','9','10','11','100'],2,'Her bileşke 1 ekler ⇒ 0 + 10 = 10.',10],
['m18',9,'f(x) = 2x + 3 ve g(x) = (x − 1)/2 olduğuna göre (f⁻¹ ∘ g⁻¹)(5) kaçtır?',['1','2','3','4','5'],3,'g⁻¹(x) = 2x + 1 ⇒ g⁻¹(5) = 11. f⁻¹(x) = (x − 3)/2 ⇒ f⁻¹(11) = 4.',4],
['m18',9,'Aşağıda f ve g fonksiyonlarının grafikleri verilmiştir.'+SK.grafik({aralik:[-1,5,-1,5],fonks:[{f:x=>x+1,ad:'f'},{f:x=>4-x,r:'#dc2626',ad:'g',adx:3.7}]})+'Buna göre (f ∘ g)(1) + (g ∘ f)(1) kaçtır?',['4','5','6','7','8'],2,'g(1) = 3 ⇒ f(3) = 4. f(1) = 2 ⇒ g(2) = 2. Toplam 6.',6],
['m18',9,'f(x) = ax + b ve (f ∘ f)(x) = 9x + 8 olduğuna göre a > 0 için f(1) kaçtır?',['3','4','5','6','7'],2,'a² = 9 ⇒ a = 3; ab + b = 4b = 8 ⇒ b = 2. f(1) = 5.',5],
['m18',9,'f(x − 1) = 2x + 5 ve g(x) = x² olduğuna göre (f ∘ g)(2) kaçtır?',['11','13','15','17','19'],2,'f(t) = 2(t + 1) + 5 = 2t + 7. g(2) = 4 ⇒ f(4) = 15.',15],
['m18',9,'Bir mağazada bir ürüne önce %20 indirim yapılıyor (f), ardından indirimli fiyata 30 TL kargo ekleniyor (g). Etiket fiyatı x olan ürün için ödenen tutar (g ∘ f)(x) olduğuna göre etiket fiyatı 450 TL olan ürün için kaç TL ödenir?',['360','390','396','420','480'],1,'f(450) = 360 ⇒ g(360) = 390.',390],
['m18',10,'f(x) = (x + 2)/(x − 1) olduğuna göre (f ∘ f)(x) aşağıdakilerden hangisidir? (Uygun x değerleri için)',['x','(2x + 1)/(x + 1)','(x + 2)/3','(x + 4)/(x + 1)','1/x'],0,'f kendi tersine eşittir: (ax + b)/(cx + d) için d = −a ⇒ f⁻¹ = f ⇒ f ∘ f = I(x) = x.'],
['m18',10,'f(x) = 3x + 1 olduğuna göre (f ∘ f ∘ f)(x) = ax + b ise a + b kaçtır?',['27','36','40','41','54'],2,'f∘f = 9x + 4, f∘f∘f = 3(9x + 4) + 1 = 27x + 13 ⇒ a + b = 40.',40]
);
OZET.push(['m18','Bileşke Fonksiyon ve Fonksiyonlarda Dört İşlem',[
 'Dört işlem aynı x noktasında yapılır: değerler toplanır, çıkarılır, çarpılır ya da bölünür (bölmede payda sıfır olamaz). Tanım kümesi iki kümenin ortak kısmıdır.',
 'Bileşke: (f ∘ g)(x) = f(g(x)); önce içteki g. Değişme yok, birleşme var; birim eleman I(x) = x.',
 'Ters ile: f ∘ f⁻¹ = I; (f ∘ g)⁻¹ = g⁻¹ ∘ f⁻¹; f ∘ g = h ⇒ f = h ∘ g⁻¹, g = f⁻¹ ∘ h.',
 'Doğrusal: f(x) = ax + b, g(x) = cx + d ⇒ f ∘ g = acx + ad + b; f ∘ f = a²x + ab + b.',
 'Tablo/grafik: içten dışa oku. (g ∘ f)(a) için önce f(a), sonra g.',
 'Bilinmeyen fonksiyon: f ∘ g verildi, f biliniyor ⇒ g’yi yalnız bırak; g biliniyorsa değeri yerine koyma yöntemiyle bul.'],
 'f ∘ g ile f·g’yi karıştırma: biri iç içe yerleştirme, diğeri çarpımdır.',
 [[SK.tablo(['x','g(x)','f(g(x))'],[['1','3','f(3)'],['2','5','f(5)'],['a','g(a)','f(g(a))']]),'Bileşke içten dışa okunur']]]);
GEN.ekle({
 m18a:()=>{const a=R(1,4),b=R(-5,5),c=R(1,4),d=R(-5,5),x=R(-3,4);const gx=c*x+d,v=a*gx+b;return SN(v,[c*(a*x+b)+d,a*x+b+gx,(a*x+b)*gx,v+a],'m18',1,`f(x) = ${lin(a,b)} ve g(x) = ${lin(c,d)} olduğuna göre (f ∘ g)(${fmt(x)}) kaçtır?`,`g(${fmt(x)}) = ${fmt(gx)} ⇒ f(${fmt(gx)}) = <b>${fmt(v)}</b>.`)},
 m18b:()=>{const a=R(1,4),b=R(-5,5),c=R(2,4),d=R(-5,5);const A=a*c,B=a*d+b;const dogru=lin(A,B);return S(dogru,[lin(A,c*b+d),lin(a+c,b+d),lin(A,b*d),lin(A,B+1)].filter(x=>x!==dogru),'m18',1,`f(x) = ${lin(a,b)} ve g(x) = ${lin(c,d)} olduğuna göre (f ∘ g)(x) aşağıdakilerden hangisidir?`,`f(g(x)) = ${a===1?'':a}(${lin(c,d)})${t(b)} = <b>${dogru}</b>.`)},
 m18c:()=>{const a=R(2,4),b=R(-5,5);const dogru=lin(a*a,a*b+b);return S(dogru,[lin(a*a,b*b),lin(2*a,2*b),lin(a*a,2*b)===dogru?lin(a*a,2*b+1):lin(a*a,2*b),lin(a*a,a*b)],'m18',2,`f(x) = ${lin(a,b)} olduğuna göre (f ∘ f)(x) aşağıdakilerden hangisidir?`,`f(f(x)) = ${a}(${lin(a,b)})${t(b)} = <b>${dogru}</b>.`)},
 m18d:()=>{const k=R(1,6),c=R(2,4),d=R(-6,6);const dogru=lin(c,d-k);return S(dogru,[lin(c,d+k),lin(c,d),lin(1,d-k),lin(c-k,d)],'m18',2,`f(x) = x + ${k} ve (f ∘ g)(x) = ${lin(c,d)} olduğuna göre g(x) aşağıdakilerden hangisidir?`,`g(x) + ${k} = ${lin(c,d)} ⇒ <b>g(x) = ${dogru}</b>.`)},
 m18e:()=>{const xs=[1,2,3,4];const p=xs.slice().sort(()=>Math.random()-.5),q=xs.slice().sort(()=>Math.random()-.5);const f={},g={};xs.forEach((x,i)=>{f[x]=p[i];g[x]=q[i]});const a=P(xs),b=P(xs);const v=f[g[a]]+g[f[b]];return SN(v,[f[a]+g[b],g[g[a]]+f[f[b]],v+1,v-1],'m18',2,`Aşağıdaki tabloda f ve g fonksiyonlarının bazı değerleri verilmiştir.${tab(xs,f,g)}Buna göre (f ∘ g)(${a}) + (g ∘ f)(${b}) kaçtır?`,`g(${a}) = ${g[a]} ⇒ f(${g[a]}) = ${f[g[a]]}; f(${b}) = ${f[b]} ⇒ g(${f[b]}) = ${g[f[b]]}. Toplam <b>${v}</b>.`)},
 m18f:()=>{const a=R(2,4),b=R(-5,5),c=R(2,5),d=R(-5,5),x=R(-2,4);// f(x)=a x+b, (g∘f)(x)=c x + d ; g(f(x0))
  const K=a*x+b;const v=c*x+d;return SN(v,[c*K+d,a*v+b,v+1,K],'m18',3,`f(x) = ${lin(a,b)} ve (g ∘ f)(x) = ${lin(c,d)} olduğuna göre g(${fmt(K)}) kaçtır?`,`f(x) = ${fmt(K)} ⇒ x = ${fmt(x)}. g(${fmt(K)}) = (g ∘ f)(${fmt(x)}) = <b>${fmt(v)}</b>.`)},
 m18g:()=>{const a=R(2,4),b=R(1,6),c=R(2,4);// f=a x + b, g = c x + k ; f∘g = g∘f -> a k + b = c b + k -> k(a-1) = b(c-1)
  const k=b*(c-1)/(a-1);if(!Number.isInteger(k)||a===c)return null;return SN(k,[k+1,b,k*2,-k],'m18',3,`f(x) = ${lin(a,b)} ve g(x) = ${c}x + k fonksiyonları için f ∘ g = g ∘ f olduğuna göre k kaçtır?`,`f(g(x)) = ${a*c}x + ${a}k + ${b}, g(f(x)) = ${a*c}x + ${c*b} + k ⇒ ${a}k + ${b} = ${c*b} + k ⇒ k = <b>${k}</b>.`)},
 m18h:()=>{const a=P([2,3,4,5]),b=R(1,6),s=P([1,1,-1]);const B=s>0?a*b+b:0;if(s<0)return null;const x=R(1,4);return SN(a*x+b,[a*a*x+B,a*x-b,b,a+b+x],'m18',3,`f(x) = ax + b ve (f ∘ f)(x) = ${a*a}x + ${B} olduğuna göre a > 0 için f(${x}) kaçtır?`,`a² = ${a*a} ⇒ a = ${a}; ab + b = ${B} ⇒ b = ${b}. f(${x}) = <b>${a*x+b}</b>.`)},
 m18i:()=>{const k=P([1,2,3]),n=R(5,20),x0=R(0,10);const v=x0+n*k;return SN(v,[x0+n,n*k,v+k,x0*n*k||v+2],'m18',2,`f(x) = x + ${k} olduğuna göre ${n} tane f fonksiyonunun bileşkesi olan (f ∘ f ∘ … ∘ f)(${x0}) kaçtır?`,`Her bileşke ${k} ekler ⇒ ${x0} + ${n}·${k} = <b>${v}</b>.`)},
 m18j:()=>{const a=R(2,4),b=R(-5,5);// fof of = a^3 x + b(a^2+a+1)
  const A=a**3,B=b*(a*a+a+1);return SN(A+B,[A+b,A+3*b,A+B+a,a*3+b*3],'m18',3,`f(x) = ${lin(a,b)} olduğuna göre (f ∘ f ∘ f)(x) = mx + n ise m + n kaçtır?`,`f∘f = ${lin(a*a,a*b+b)}, f∘f∘f = ${lin(A,B)} ⇒ m + n = <b>${fmt(A+B)}</b>.`)},
 m18k:()=>{const e=P([100,150,200,250,300,400,450,500,600,800]),i=P([10,20,25,30,40]),k=P([15,20,25,30,40,50]);const v=e*(100-i)/100+k;return SN(v,[e+k,(e+k)*(100-i)/100,e*i/100+k,v+10],'m18',2,`Bir ürüne önce %${i} indirim yapılıyor (f), ardından indirimli fiyata ${k} TL kargo ücreti ekleniyor (g). Etiket fiyatı ${e} TL olan ürün için ödenen (g ∘ f)(${e}) tutarı kaç TL’dir?`,`f(${e}) = ${fmt(e*(100-i)/100)} ⇒ g = ${fmt(e*(100-i)/100)} + ${k} = <b>${fmt(v)}</b> TL. (Önce indirim, sonra kargo.)`)}
});
})();
