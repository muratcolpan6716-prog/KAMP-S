// Matematik ek — 9. sınıf (TYMM 2. kitap) kazanımlarına göre tamamlayıcı bilgi ve sorular. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;
TBILGI.push(
// Mantık: niceleyiciler
['m16','“Her” anlamı taşıyan ∀ sembolüne [[evrensel niceleyici]] denir.',['varlıksal niceleyici','bağlaç','koşul'],['her niceleyicisi']],
['m16','“En az bir” anlamı taşıyan ∃ sembolüne [[varlıksal niceleyici]] denir.',['evrensel niceleyici','tümleyen','eşdeğerlik'],['bazı niceleyicisi']],
['m16','“∀x, p(x)” önermesinin olumsuzu [[“∃x, p′(x)”]]tir.',['“∀x, p′(x)”','“∃x, p(x)”','“∀x, p(x)”'],['en az bir x için değil']],
['m16','“∃x, p(x)” önermesinin olumsuzu [[“∀x, p′(x)”]]tir.',['“∃x, p′(x)”','“∀x, p(x)”','“∃x, p(x)”'],['her x için değil']],
['m16','“Her doğal sayı çifttir.” önermesini yanlışlamak için [[bir tane tek doğal sayı]] göstermek yeterlidir.',['bütün tek sayıları listelemek','iki çift sayı','hiçbir örnek'],['karşı örnek']],
['m16','Bir genellemeyi çürüten tek örneğe [[karşı örnek]] denir.',['ispat','aksiyom','teorem'],['karşıt örnek']],
// Veri: başkalarının verisi
['m27','Örneklem evreni temsil etmiyorsa elde edilen sonuçlar [[yanlı (taraflı)]] olabilir.',['kesin','her zaman doğru','evrenden bağımsız'],['güvenilmez']],
['m27','Grafiğin dikey ekseni sıfırdan başlatılmazsa küçük farklar [[olduğundan büyük]] görünebilir.',['olduğundan küçük','hiç','tam doğru'],['abartılı']],
['m27','Bir istatistiksel iddiayı değerlendirirken verinin [[kaynağı, örneklem büyüklüğü ve toplama yöntemi]] sorgulanmalıdır.',['yalnız grafiğin rengi','yalnız başlığı','yazarın adı'],['kaynak ve yöntem']],
['m27','İki değişken birlikte artıyor diye birinin diğerine [[neden olduğu]] sonucuna varılamaz.',['bağlı olmadığı','eşit olduğu','ters orantılı olduğu'],['nedensellik']],
['m27','Çok küçük örneklemlerden elde edilen yüzdeler [[yanıltıcı]] olabilir.',['her zaman güvenilir','kesin','evrene eşit'],['güvenilmez']],
// Olasılık: deneysel
['m26','Bir deneyin sonuçları gözlenerek hesaplanan olasılığa [[deneysel olasılık]] denir.',['teorik olasılık','koşullu olasılık','kesin olasılık'],['deneysel']],
['m26','Deneysel olasılık = olayın gerçekleşme sayısı / [[deneme sayısı]]dır.',['örnek uzayın eleman sayısı','olay sayısı','başarısızlık sayısı'],['toplam deneme']],
['m26','Deneme sayısı arttıkça deneysel olasılık teorik olasılığa [[yaklaşır]] (büyük sayılar yasası).',['uzaklaşır','eşit olmaz hiç','sıfıra iner'],['yakınsar']],
// Dönüşüm ve benzerlik
['g16','Bir şekil arka arkaya (a, b) ve (c, d) vektörleriyle ötelenirse sonuç [[(a + c, b + d)]] ötelemesine eşittir.',['(ac, bd)','(a − c, b − d)','(a + d, b + c)'],['vektörler toplanır']],
['g16','Yansıma, öteleme ve dönme şeklin [[uzunluklarını ve açılarını]] korur.',['yalnız rengini','yalnız konumunu','yalnız alanını değiştirir'],['ölçüleri']],
['g6','Bir üçgenin kenarları aynı oranda büyütülerek çizilen yeni üçgen ilkine [[benzerdir]].',['eştir','diktir','ikizkenardır'],['benzer']],
['g6','Benzer üçgen oluştururken açıları korumak, kenarları [[aynı oranda]] değiştirmek yeterlidir.',['farklı oranlarda','eşit miktarda ekleyerek','rastgele'],['orantılı']]
);
TSORU.push(
['m16',6,'“Her x gerçek sayısı için x² ≥ x’tir.” önermesini yanlışlayan bir karşı örnek aşağıdakilerden hangisidir?',['x = 1/2','x = 2','x = −3','x = 0','x = 1'],0,'x = 1/2 için x² = 1/4 < 1/2 olduğundan önerme yanlıştır. Diğer değerler eşitsizliği sağlar.'],
['m16',8,'“∃x ∈ N, x + 5 = 3” önermesinin doğruluk değeri ve olumsuzu hangisidir?',['Yanlış; ∀x ∈ N, x + 5 ≠ 3','Doğru; ∀x ∈ N, x + 5 ≠ 3','Yanlış; ∃x ∈ N, x + 5 ≠ 3','Doğru; ∃x ∈ N, x + 5 = 3','Yanlış; ∀x ∈ N, x + 5 = 3'],0,'x = −2 doğal sayı değildir ⇒ önerme yanlış. Olumsuzu: her doğal sayı için x + 5 ≠ 3.'],
['m27',7,'Bir okulda “öğrencilerin %90’ı kütüphaneyi seviyor” sonucu, yalnızca kütüphanede o anda bulunan 20 öğrenciye sorularak elde edilmiştir. Bu sonuçla ilgili en doğru değerlendirme hangisidir?',['Örneklem okulu temsil etmediği için sonuç yanlı olabilir.','Örneklem küçük olsa da sonuç kesin doğrudur.','Sonuç tüm Türkiye için geçerlidir.','20 kişi yeterli olduğu için yanılgı yoktur.','Yüzde hesabı yanlış yapılmıştır.'],0,'Kütüphanedekiler zaten kütüphaneye gelen öğrencilerdir; örneklem seçimi sonucu taraflı kılar.'],
['m27',9,'Bir haber sitesi iki şirketin satışlarını gösteren sütun grafiğinde dikey ekseni 980’den başlatmış; satışlar 1000 ve 1020 iken bir sütun diğerinin 2 katı gibi görünüyor. Gerçek fark yüzde kaçtır?',['%2','%20','%50','%100','%200'],0,'(1020 − 1000)/1000 = %2. Eksenin sıfırdan başlamaması farkı abartır.',2],
['m26',6,'Bir raptiye 200 kez atılmış ve 120 kez sivri ucu yukarı gelmiştir. Bu deneye göre sivri ucun yukarı gelme deneysel olasılığı kaçtır?',['3/5','2/5','1/2','3/4','1/3'],0,'120/200 = 3/5.',3/5],
['m26',8,'Hilesiz bir zar 600 kez atılıyor. Teorik olasılığa göre yaklaşık kaç kez 5 gelmesi beklenir?',['100','60','120','150','200'],0,'600 · 1/6 = 100.',100],
['g16',7,'A(−2, 3) noktası önce (4, −1), sonra (−3, 5) vektörü kadar ötelenirse son noktanın koordinatları toplamı kaçtır?',['6','4','5','7','8'],0,'Toplam öteleme (1, 4) ⇒ (−1, 7) ⇒ toplam 6.',6],
['g6',8,'Kenarları 4, 6 ve 7 cm olan bir üçgene benzer ve en kısa kenarı 10 cm olan üçgenin çevresi kaç cm’dir?',['42,5','34','40','45','51'],0,'Benzerlik oranı 10/4 = 2,5 ⇒ çevre 17·2,5 = 42,5.',42.5]
);
GEN.ekle({
 m26x:()=>{const N=P([50,80,100,120,150,200,250,300,400,500]),k=R(1,N-1);const d=fr(k,N);return Object.assign(S(d,[fr(N-k,N),fr(k,N+k),fr(k+1,N),fr(k,2*N)].filter((x,i,a)=>x!==d&&a.indexOf(x)===i),'m26',1,`Bir para ${N} kez atılmış ve ${k} kez yazı gelmiştir. Bu deneye göre yazı gelme deneysel olasılığı kaçtır?`,`${k}/${N} = <b>${d}</b>.`),{kontrol:k/N})},
 m27x:()=>{const p=P([1,2,3,4,5,8,10]),a=R(4,20)*100;const b=a*(100+p)/100;return SN(p,[p*10,100,p*5,50].filter(x=>x!==p),'m27',2,`Bir grafikte iki ürünün satışları ${a} ve ${b} olarak verilmiş; dikey eksen ${a-20}’den başladığı için biri diğerinin çok katı gibi görünüyor. Gerçek fark yüzde kaçtır?`,`(${b} − ${a})/${a} = <b>%${p}</b>. Eksen sıfırdan başlamadığı için grafik farkı abartıyor.`)}
});
})();
