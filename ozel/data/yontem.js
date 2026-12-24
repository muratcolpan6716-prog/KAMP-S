// Derse özel öğrenme yöntemleri — bu uygulama için özgün olarak yazılmıştır.
// Biçim: dersId: [[yöntem başlığı, nasıl yapılır], ...]
window.YONTEM = {
 tar:[
  ['Zaman şeridi kur','Her konuyu bir zaman çizgisine yerleştir. Defterine yatay bir çizgi çek, önemli tarihleri üstüne, olayların kısa adını altına yaz. Sınavlarda sık çıkan sıralama soruları bu çizgiyle kolaylaşır.'],
  ['Neden → olay → sonuç zinciri','Her önemli olay için üç kutu çiz: neden oldu, ne oldu, neyi değiştirdi. Sonuç kutusunu bir sonraki olayın neden kutusuna bağla. Tarih soruları en çok bu zincirden gelir.'],
  ['Karşılaştırma tablosu','Benzer kurumları yan yana yaz: ikta ve tımar, kurultay ve divan, Tanzimat ve Islahat. Ortak ve farklı yönleri iki sütunda topla; “hangisi ortak özellik değildir” soruları için birebir.'],
  ['Harita ile çalış','Devletlerin yerini MEB haritaları üzerinde işaretle. Bir savaşın hangi ova ya da kentte geçtiğini bilmek, hem hatırlamayı hem de çıkarım sorularını kolaylaştırır.'],
  ['Kavram kartları','Kartın ön yüzüne kavramı (örnek: istimalet), arka yüzüne kendi cümlenle anlamını ve bir örneğini yaz. Her gün 10 kartı karıştırıp kendini sına.'],
  ['Kaynağı yorumla','Paragraf sorularında önce metnin ne söylediğini, sonra ne söylemediğini ayır. Metinde olmayan bilgiyi doğru bilsen bile “ulaşılabilir” sorusunda işaretleme.']],
 mat:[
  ['Önce çözümü gör, sonra kendin çöz','Yanlış yaptığın bir sorunun çözümünü oku, kapat ve aynı soruyu kâğıda kendin baştan çöz. Bir gün sonra benzer bir soruyla tekrar dene.'],
  ['Hata türü defteri','Yanlışlarını “işlem hatası”, “kural bilmiyorum”, “soruyu yanlış okudum” diye ayır. Hangi türü sık yaptığını görmek, nereye çalışacağını gösterir.'],
  ['Kademeli zorluk','Seviyeleri sırayla aç. Kolay sorularda hız, zor sorularda yöntem kazanılır; birini atlamak diğerini zayıflatır.'],
  ['Kısa ve sık tekrar','Günde 20 dakika düzenli soru çözmek, haftada bir uzun oturumdan daha kalıcıdır.']],
 fiz:[
  ['Şekil çiz','Her soruda kuvvetleri, hızları ya da devreyi kendi çizdiğin bir şekle aktar. Çoğu fizik sorusu doğru çizilen şekille yarı yarıya çözülür.'],
  ['Birimleri kontrol et','Formüle koymadan önce bütün değerleri aynı birim sistemine çevir. Sonucun birimi beklediğin büyüklüğü veriyorsa yöntemin doğrudur.'],
  ['Günlük hayattan örnek bul','Bir kavramı öğrendiğinde (sürtünme, kaldırma kuvveti) çevrende bir örneğini bul ve kendine anlat.']],
 kim:[
  ['Tabloyu tanı','Periyodik tablodaki grup ve periyot eğilimlerini bir kez anlayarak öğren; ezberi azaltır.'],
  ['Tepkimeleri denkleştirerek çalış','Her tepkimeyi önce kendin denkleştir, sonra mol hesabına geç. Hesap soruları denkleştirme hatasıyla bozulur.'],
  ['Kavram haritası','Asit-baz, çözünürlük gibi konuları birbirine bağlayan küçük haritalar çiz.']],
 biy:[
  ['Şemayla öğren','Hücre, sistemler ve döngüleri şema çizerek çalış; her parçanın görevini yanına yaz.'],
  ['Karşılaştırmalı tablo','Mitoz-mayoz, bitki-hayvan hücresi gibi benzer konuları tabloyla karşılaştır.'],
  ['Kendine anlat','Bir sistemi (örnek: dolaşım) sesli anlatmayı dene; takıldığın yer eksik olduğun yerdir.']],
 tr:[
  ['Her gün paragraf','Günde en az 10 paragraf sorusu çöz. Paragrafta önce soru kökünü oku, sonra metni amacına göre tara.'],
  ['Ana düşünceyi tek cümleyle yaz','Okuduğun her paragrafın ana fikrini kendi cümlenle yazmayı alışkanlık hâline getir.'],
  ['Kural defteri','Yazım ve noktalama kurallarını örnekleriyle küçük bir deftere topla; yanlış yaptığın her kuralı ekle.']],
 edb:[
  ['Dönem tablosu','Edebî dönemleri, temsilcileri ve özellikleriyle bir tabloya yerleştir; sanatçıyı dönemin genel çizgisiyle birlikte öğren.'],
  ['Metinden özellik çıkar','Bir şiir ya da metin okuduğunda biçim, konu ve dil özelliklerini kendin belirlemeye çalış.'],
  ['Eser-yazar kartları','Kartın bir yüzüne eseri, diğerine yazarı ve kısa konusunu yaz.']],
 cog:[
  ['Harita başında çalış','Her konuyu Türkiye ve dünya haritası üzerinde işaretleyerek çalış.'],
  ['Neden-sonuç bağı kur','İklim, yer şekli ve beşerî faaliyetler arasındaki ilişkiyi “çünkü” cümleleriyle kur.'],
  ['Grafik okuma','Nüfus ve iklim grafiklerini yorumlamaya alış; önce eksenleri ve birimleri oku.']],
 fel:[
  ['Kavramları kendi cümlenle tanımla','Felsefe terimlerini ezberlemek yerine kendi cümlenle ve bir örnekle açıkla.'],
  ['Filozof-görüş eşleştirme','Her filozofun temel görüşünü tek cümleyle yaz, benzer görüşleri karşılaştır.'],
  ['Tartışarak öğren','Bir görüşü savun, sonra karşı görüşü savunmaya çalış; iki tarafın gerekçesini görmek yorum sorularını kolaylaştırır.']],
 din:[
  ['Ana kavramları sırala','İnanç, ibadet ve ahlak konularındaki temel kavramları anlamlarıyla birlikte listele.'],
  ['Metin yorumu','Ayet ve hadis meali verilen sorularda metnin vurguladığı değeri bulmaya odaklan.'],
  ['Günlük hayatla ilişkilendir','Öğrendiğin ahlaki ilkeleri günlük hayattan bir örnekle eşleştir.']]
};
window.GENEL_YONTEM = [
 ['Aktif hatırlama','Okuduktan sonra kitabı kapat ve hatırladıklarını yaz. Hatırlamaya çalışmak, tekrar okumaktan daha kalıcıdır.'],
 ['Aralıklı tekrar','Yanlış yaptığın soruları 1, 3 ve 7 gün sonra tekrar çöz. Uygulamadaki “Yanlışlarım” bölümü bunu senin için sıralar.'],
 ['Odaklı kısa oturumlar','25 dakika çalış, 5 dakika dinlen. Telefon bildirimlerini oturum boyunca kapat.'],
 ['Uyku ve düzen','Öğrendiklerin uykuda pekişir. Sınav dönemlerinde bile düzenli uyku, gece geç saate kadar çalışmaktan daha verimlidir.']
];
window.YONTEM.ydl = [
 ['Kelimeyi cümlesiyle öğren','Yeni bir kelimeyi tek başına değil, içinde geçtiği kısa bir cümleyle birlikte deftere yaz. Sınavda kelime bağlam içinde sorulur; bağlamla öğrenilen kelime daha kalıcıdır.'],
 ['Her gün kısa okuma','Her gün yarım sayfalık bir yabancı dil metni oku, bilmediğin kelimelerin altını çiz ve paragrafın ana fikrini Türkçe tek cümleyle yaz.'],
 ['Bağlaç ve zaman haritası','Bağlaçları (çünkü, rağmen, bu nedenle…) ve zaman yapılarını anlamlarına göre gruplayan tek sayfalık bir tablo hazırla. Cümle tamamlama sorularının çoğu bu ipuçlarıyla çözülür.'],
 ['Çeviride önce iskelet','Çeviri sorularında önce özneyi, yüklemi ve zamanı bul; sonra ayrıntıları yerleştir. Seçenekleri bu iskelete göre elemek süreyi kısaltır.']];
