// Ders ve konu ağacı (sürüm 3). Konu başlıkları MEB ortaöğretim öğretim programları ve YKS ders yapısı esas alınarak düzenlenmiştir.
// konu: [id, ad, sınıf, kapsam]  kapsam: 'T' = TYT (tüm öğrenciler) · aksi hâlde AYT/YDT'de hangi puan türlerine girdiği (SAY EA SÖZ DİL)
window.DERSLER = [
 {id:'tar', ad:'Tarih', renk:'#a0522d', ikon:'🏛️', akis:'tam', konular:[
  ['tb1','Tarih ve Zaman',9,'T'],['tb2','İnsanlığın İlk Dönemleri: Tarih Öncesi ve Yazı',9,'T'],['tb3','İnsanlığın İlk Dönemleri: İlk Çağ Medeniyet Havzaları',9,'T'],
  ['tb21','Orta Çağ’da Dünya',9,'T'],['tb4','İlk ve Orta Çağlarda Türk Dünyası',9,'T'],['tb5','İslam Medeniyetinin Doğuşu',9,'T'],
  ['tb6','Türklerin İslamiyet’i Kabulü ve İlk Türk-İslam Devletleri',9,'T'],
  ['tb7','Yerleşme ve Devletleşme Sürecinde Selçuklu Türkiyesi',10,'T'],['tb8','Beylikten Devlete Osmanlı Siyaseti (1302-1453)',10,'T'],
  ['tb9','Devletleşme Sürecinde Savaşçılar ve Askerler',10,'T'],['tb22','Beylikten Devlete Osmanlı Medeniyeti',10,'T'],
  ['tb10','Dünya Gücü Osmanlı (1453-1595)',10,'T'],['tb23','Sultan ve Osmanlı Merkez Teşkilatı',10,'T'],['tb24','Klasik Çağda Osmanlı Toplum Düzeni',10,'T'],
  ['tb11','Değişen Dünya Dengeleri Karşısında Osmanlı Siyaseti (1595-1774)',11,'T'],['tb25','Değişim Çağında Avrupa ve Osmanlı',11,'T'],
  ['tb26','Devrimler Çağında Değişen Devlet-Toplum İlişkileri',11,'T'],['tb12','Uluslararası İlişkilerde Denge Stratejisi (1774-1914)',11,'T'],
  ['tb27','XIX ve XX. Yüzyılda Değişen Sosyo-Ekonomik Hayat',11,'T'],
  ['tb13','20. Yüzyıl Başlarında Osmanlı Devleti ve Dünya',12,'T'],['tb14','Millî Mücadele',12,'T'],['tb15','Atatürkçülük ve Türk İnkılabı',12,'T'],
  ['tb16','İki Savaş Arasındaki Dönemde Türkiye ve Dünya',12,'T'],['tb17','II. Dünya Savaşı Sürecinde Türkiye ve Dünya',12,'T'],
  ['tb18','II. Dünya Savaşı Sonrasında Türkiye ve Dünya (1945-1960)',12,'T'],['tb19','Toplumsal Devrim Çağında Dünya ve Türkiye (1960-1990)',12,'T'],
  ['tb20','21. Yüzyılın Eşiğinde Türkiye ve Dünya (1990 sonrası)',12,'T']]},
 {id:'tr', ad:'Türkçe', renk:'#e4572e', ikon:'📖', akis:'tam', konular:[
  ['tr1','Sözcükte Anlam',9,'T'],['tr2','Cümlede Anlam',9,'T'],['tr3','Paragrafta Anlatım Biçimleri ve Düşünceyi Geliştirme',10,'T'],
  ['tr4','Paragrafta Ana Düşünce ve Yardımcı Düşünce',10,'T'],['tr5','Paragrafın Yapısı (Akış, Giriş, Bölme)',10,'T'],['tr6','Ses Bilgisi',9,'T'],
  ['tr7','Yazım Kuralları',9,'T'],['tr8','Noktalama İşaretleri',9,'T'],['tr9','Sözcükte Yapı (Kök ve Ekler)',9,'T'],['tr10','İsim ve Sıfat',10,'T'],
  ['tr11','Zamir, Zarf, Edat, Bağlaç, Ünlem',10,'T'],['tr12','Fiil (Kip, Kişi, Çatı)',11,'T'],['tr13','Fiilimsi',11,'T'],
  ['tr14','Cümlenin Ögeleri',11,'T'],['tr15','Cümle Türleri',11,'T'],['tr16','Anlatım Bozuklukları',12,'T']]},
 {id:'mat', ad:'Matematik', renk:'#1d4ed8', ikon:'➗', akis:'tam', konular:[
  ['m1','Sayı Kümeleri, Temel Kavramlar ve İşlem Özellikleri',9,'T'],
  ['m2','Sayı Basamakları, Bölme ve Bölünebilme',10,'T'],
  ['m3','Asal Çarpanlar, Bölenler, EBOB ve EKOK',10,'T'],
  ['m4','Rasyonel Sayılar ve Ondalık Gösterim',9,'T'],
  ['m5','Üslü İfadeler',9,'T'],
  ['m6','Köklü İfadeler',9,'T'],
  ['m7','Gerçek Sayı Aralıkları ve Eşitsizlikler',9,'T'],
  ['m8','Mutlak Değer ve Mutlak Değer Fonksiyonu',9,'T'],
  ['m9','Cebirsel İfadeler, Özdeşlikler ve Çarpanlara Ayırma',9,'T'],
  ['m10','Birinci Dereceden Denklemler ve Doğrusal Fonksiyonlar',9,'T'],
  ['m11','Oran ve Orantı',9,'T'],
  ['m12','Sayı, Kesir ve Yaş Problemleri',9,'T'],
  ['m13','İşçi, Havuz, Hız ve Hareket Problemleri',9,'T'],
  ['m14','Yüzde, Kâr-Zarar, Faiz ve Karışım Problemleri',12,'T'],
  ['m15','Kümeler',9,'T'],
  ['m16','Önermeler ve Mantık',9,'T'],
  ['m17','Fonksiyon Kavramı, Fonksiyon Çeşitleri ve Ters Fonksiyon',10,'T'],
  ['m18','Bileşke Fonksiyon ve Fonksiyonlarda Dört İşlem',11,'T'],
  ['m19','Karesel Fonksiyon ve Parabol',10,'SAY EA'],
  ['m20','Karekök ve Rasyonel Fonksiyonlar',10,'SAY EA'],
  ['m21','Polinomlar',10,'SAY EA'],
  ['m22','İkinci Dereceden Denklemler ve Eşitsizlikler',10,'SAY EA'],
  ['m23','Karmaşık Sayılar',11,'SAY EA'],
  ['m24','Sayma Stratejileri: Permütasyon ve Kombinasyon',10,'T'],
  ['m25','Binom Açılımı',10,'SAY EA'],
  ['m26','Olasılık, Koşullu Olasılık ve Bayes Teoremi',10,'T'],
  ['m27','Veri, İstatistik ve Grafikler',9,'T'],
  ['m28','Algoritma ve Bilişim (Akış Şemaları)',10,'T'],
  ['m29','Trigonometrik Fonksiyonlar',11,'SAY EA'],
  ['m30','Toplam-Fark Formülleri ve Trigonometrik Denklemler',12,'SAY EA'],
  ['m31','Üstel Fonksiyon',11,'SAY EA'],
  ['m32','Logaritma, Üstel ve Logaritmik Denklemler',11,'SAY EA'],
  ['m33','Diziler: Aritmetik ve Geometrik Dizi',12,'SAY EA'],
  ['m34','Limit ve Süreklilik',12,'SAY EA'],
  ['m35','Türev ve Türev Alma Kuralları',12,'SAY EA'],
  ['m36','Türevin Uygulamaları: Artan-Azalan, Ekstremum, Optimizasyon',12,'SAY EA'],
  ['m37','Belirsiz İntegral',12,'SAY EA'],
  ['m38','Belirli İntegral ve Alan Hesabı',12,'SAY EA'],
  ['g1','Doğruda ve Üçgende Açılar',9,'T'],
  ['g2','Üçgende Açı-Kenar Bağıntıları ve Özel Üçgenler',9,'T'],
  ['g3','Dik Üçgen, Pisagor ve Öklid Bağıntıları',9,'T'],
  ['g4','Dik Üçgende Trigonometrik Oranlar',10,'T'],
  ['g5','Üçgende Yardımcı Elemanlar: Açıortay, Kenarortay, Yükseklik',10,'T'],
  ['g6','Üçgenlerde Eşlik ve Benzerlik',9,'T'],
  ['g7','Üçgenin Alanı',10,'T'],
  ['g8','Sinüs ve Kosinüs Teoremleri',10,'SAY EA'],
  ['g9','Çokgenler',11,'T'],
  ['g10','Dörtgenler ve Yamuk',11,'T'],
  ['g11','Paralelkenar, Eşkenar Dörtgen, Dikdörtgen ve Kare',11,'T'],
  ['g12','Çemberde Açı ve Uzunluk',11,'T'],
  ['g13','Dairede Çevre ve Alan',11,'T'],
  ['g14','Noktanın ve Doğrunun Analitik İncelemesi',10,'T'],
  ['g15','Çemberin Analitik İncelemesi',12,'SAY EA'],
  ['g16','Dönüşüm Geometrisi: Öteleme, Yansıma, Dönme',9,'T'],
  ['g17','Katı Cisimler: Prizma ve Piramit',12,'T'],
  ['g18','Katı Cisimler: Silindir, Koni ve Küre',12,'T']]},
 {id:'fiz', ad:'Fizik', renk:'#0891b2', ikon:'⚡', akis:'tam', gen:/^(pt|pa)/, konular:[]},
 {id:'kim', ad:'Kimya', renk:'#7c3aed', ikon:'⚗️', akis:'tam', gen:/^(kt|ka)/, konular:[]},
 {id:'biy', ad:'Biyoloji', renk:'#16a34a', ikon:'🧬', akis:'tam', gen:/^(bt|ba)/, konular:[]},
 {id:'edb', ad:'Türk Dili ve Edebiyatı', renk:'#be185d', ikon:'✒️', akis:'tam', konular:[
  ['e1','Edebiyat, Güzel Sanatlar ve Metinlerin Sınıflandırılması',9,'EA SÖZ'],['e2','Hikâye: Olay ve Durum Hikâyesi, Hikâyenin Unsurları',9,'EA SÖZ'],
  ['e3','Şiir Bilgisi: Nazım Birimi, Ölçü, Uyak ve Ahenk',9,'EA SÖZ'],['e4','Söz Sanatları (Edebî Sanatlar)',9,'EA SÖZ'],
  ['e5','Masal ve Fabl',9,'EA SÖZ'],['e6','Roman: Unsurlar, Anlatıcı ve Bakış Açısı',9,'EA SÖZ'],
  ['e7','Tiyatro: Temel Kavramlar ve Türler',9,'EA SÖZ'],['e8','Biyografi, Otobiyografi, Mektup, Günlük ve Blog',9,'EA SÖZ'],
  ['e9','Edebiyat-Tarih-Din İlişkisi, Türk Edebiyatının Dönemleri ve Türkçenin Gelişimi',10,'EA SÖZ'],['e10','İslamiyet Öncesi Türk Edebiyatı',10,'EA SÖZ'],
  ['e11','Geçiş Dönemi Türk Edebiyatı',10,'EA SÖZ'],['e12','Destan ve Efsane',10,'EA SÖZ'],
  ['e13','Halk Edebiyatı: Anonim, Âşık ve Tekke-Tasavvuf Şiiri',10,'EA SÖZ'],['e14','Dede Korkut, Halk Hikâyeleri ve Mesnevi',10,'EA SÖZ'],
  ['e15','Divan Edebiyatı: Genel Özellikler ve Nazım Biçimleri',10,'EA SÖZ'],['e16','Divan Şairleri ve Divan Nesri',10,'EA SÖZ'],
  ['e17','Tanzimat Dönemi Edebiyatı',10,'EA SÖZ'],['e18','Anı, Haber Metni ve Gezi Yazısı',10,'EA SÖZ'],
  ['e19','Edebiyat-Toplum İlişkisi ve Edebî Akımlar',11,'EA SÖZ'],['e20','Servetifünun ve Fecriati Edebiyatı',11,'EA SÖZ'],
  ['e21','Millî Edebiyat Dönemi',11,'EA SÖZ'],['e22','Cumhuriyet Dönemi Şiiri (1923-1960)',11,'EA SÖZ'],
  ['e23','Cumhuriyet Dönemi Hikâyesi (1923-1960)',11,'EA SÖZ'],['e24','Makale, Sohbet, Fıkra, Eleştiri ve Mülakat',11,'EA SÖZ'],
  ['e25','Cumhuriyet Dönemi Romanı (1923-1960)',11,'EA SÖZ'],['e26','Cumhuriyet Dönemi Tiyatrosu',11,'EA SÖZ'],
  ['e27','Cumhuriyet Dönemi Şiiri (1960 Sonrası)',12,'EA SÖZ'],['e28','Cumhuriyet Dönemi Hikâye ve Romanı (1960 Sonrası)',12,'EA SÖZ'],
  ['e29','Deneme ve Söylev (Nutuk)',12,'EA SÖZ'],['e30','Dünya Edebiyatı ve Edebî Akımların Türk Edebiyatına Yansımaları',12,'EA SÖZ']]},
 {id:'cog', ad:'Coğrafya', renk:'#2a9d8f', ikon:'🌍', akis:'tam', konular:[
  ['c1','Coğrafyanın Doğası: Konusu, Bölümleri ve Gelişimi',9,'T'],['c2','Dünya’nın Şekli, Hareketleri ve Sonuçları',9,'T'],
  ['c3','Koordinat Sistemi, Coğrafi Konum ve Türkiye’nin Konumu',9,'T'],['c4','Harita Bilgisi: Ölçek, Projeksiyon ve Harita Türleri',9,'T'],
  ['c5','Haritalarda Yer Şekilleri, CBS ve Uzaktan Algılama',9,'T'],['c6','Atmosfer, Hava Durumu ve Sıcaklık',9,'T'],
  ['c7','Basınç, Rüzgârlar, Nem ve Yağış',9,'T'],['c8','İklim Tipleri ve Türkiye’nin İklimi',9,'T'],
  ['c9','Yerleşmeler ve Türkiye’de Yerleşme',9,'T'],['c10','Bölgeler, Bölge Sınırları ve Ülkeler',9,'T'],['c11','İnsan ve Doğal Çevre Etkileşimi',9,'T'],
  ['c12','Dünya’nın İç Yapısı, Levha Tektoniği ve Jeolojik Zamanlar',10,'T'],['c13','İç Kuvvetler, Kayaçlar ve Türkiye’nin Ana Yer Şekilleri',10,'T'],
  ['c14','Dış Kuvvetler ve Oluşturdukları Yer Şekilleri',10,'T'],['c16','Su Varlıkları ve Türkiye’nin Suları',10,'T'],
  ['c17','Topraklar ve Bitki Örtüsü',10,'T'],['c19','Nüfus: Dünya Nüfusu, Dağılış ve Nüfus Piramitleri',10,'T'],
  ['c20','Türkiye’nin Nüfusu ve Göçler',10,'T'],['c21','Ekonomik Faaliyetler ve Uluslararası Ulaşım',10,'T'],['c22','Afetler ve Afetlerden Korunma',10,'T'],
  ['c23','Biyoçeşitlilik, Ekosistem ve Madde Döngüleri',11,'EA SÖZ'],['c24','Nüfus Politikaları ve Şehirlerin Fonksiyonları',11,'EA SÖZ'],
  ['c25','Ekonomi: Üretim, Dağıtım, Tüketim ve Doğal Kaynaklar',11,'EA SÖZ'],['c26','Türkiye’de Tarım, Hayvancılık, Ormancılık ve Balıkçılık',11,'EA SÖZ'],
  ['c27','Türkiye’de Maden, Enerji Kaynakları ve Sanayi',11,'EA SÖZ'],['c28','Kültür Bölgeleri, Küresel Ortam ve Çevre Sorunları',11,'EA SÖZ'],
  ['c29','Ekstrem Doğa Olayları ve Küresel İklim Değişikliği',12,'SÖZ'],['c30','Şehirleşme, Göç ve Türkiye’nin İşlevsel Bölgeleri',12,'SÖZ'],
  ['c31','Türkiye’de Hizmet Sektörü: Ulaşım, Ticaret ve Turizm',12,'SÖZ'],['c32','Jeopolitik Konum ve Ülkeler Arası Etkileşim',12,'SÖZ'],
  ['c33','Çevre Sorunlarına Yönelik Yaklaşımlar ve Ortak Miras',12,'SÖZ']]},
 {id:'fel', ad:'Felsefe Grubu', renk:'#6a4c93', ikon:'🦉', akis:'tam', konular:[
  ['f1','Felsefeyi Tanıma',10,'T'],['f2','Bilgi Felsefesi',10,'T'],['f3','Varlık Felsefesi',10,'T'],['f4','Ahlak Felsefesi',10,'T'],
  ['f5','Sanat Felsefesi',10,'T'],['f6','Din Felsefesi',10,'T'],['f7','Siyaset Felsefesi',11,'T'],['f8','Bilim Felsefesi',11,'T'],
  ['f9','Felsefe Tarihi (İlk Çağ’dan 20. Yüzyıla)',11,'SÖZ'],['f10','Mantığa Giriş ve Klasik Mantık',11,'SÖZ'],['f11','Mantık ve Dil, Sembolik Mantık',11,'SÖZ'],
  ['f12','Psikoloji Bilimini Tanıma',11,'SÖZ'],['f13','Psikolojinin Temel Süreçleri',11,'SÖZ'],['f14','Ruh Sağlığının Temelleri',11,'SÖZ'],
  ['f15','Sosyolojiye Giriş ve Birey-Toplum',11,'SÖZ'],['f16','Toplumsal Yapı, Değişme ve Kurumlar',11,'SÖZ'],
  ['f17','Çevre Sorunları ve Felsefe',11,'SÖZ'],['f18','Teknoloji ve Hayat',11,'SÖZ'],['f19','Akıl ve İnanç',11,'SÖZ'],
  ['f20','Edebiyat ve Felsefe',11,'SÖZ'],['f21','Hayatın Anlamı',11,'SÖZ'],['f22','Hukuk ve Felsefe',11,'SÖZ']]},
 {id:'din', ad:'Din Kültürü ve Ahlak Bilgisi', renk:'#3a86ff', ikon:'🕌', akis:'tam', konular:[
  ['d1','Bilgi, İnanç ve İslam’da Bilgi Kaynakları',9,'T'],['d2','Din, İman ve İslam’ın İnanç Esasları',9,'T'],['d3','İslam’da İbadetler',9,'T'],['d4','İslam’da Ahlak ve Değerler',9,'T'],
  ['d6','Allah-İnsan İlişkisi ve Allah’ı Tanımak',10,'T'],['d17','İslam’ın Evrensel Mesajları: Adalet, Barış, Çevre ve Teknoloji',10,'T'],['d5','Hz. Muhammed, Gençlik ve Sahabe',10,'T'],['d8','İslam Düşüncesinde İtikadi, Siyasi ve Fıkhi Yorumlar',10,'T'],
  ['d7','Kur’an’a Göre Hz. Muhammed',11,'T'],['d13','Kader, İrade ve Sorumluluk',11,'T'],['d14','Din, Felsefe, Bilim, Sanat ve İslam Medeniyeti',11,'T'],['d15','İnançla İlgili Meseleler ve Güncel Dinî Meseleler',11,'T'],
  ['d9','Kur’an’da Bazı Kavramlar',11,'T'],['d11','Dünya ve Ahiret',11,'T'],['d10','Anadolu’da İslam',12,'T'],['d16','İslam Düşüncesinde Tasavvufi Yorumlar',12,'T'],['d12','Yaşayan Dinler: Yahudilik, Hristiyanlık, Hint ve Çin Dinleri',12,'T']]},
 {id:'ydl', ad:'Yabancı Dil (YDT)', renk:'#0f766e', ikon:'🌐', akis:'tam', konular:[
  ['y1','Kelime Bilgisi',12,'DİL'],['y2','Dil Bilgisi',12,'DİL'],['y3','Cloze Test',12,'DİL'],['y4','Cümle Tamamlama',12,'DİL'],
  ['y5','Çeviri (Yabancı Dil → Türkçe)',12,'DİL'],['y6','Çeviri (Türkçe → Yabancı Dil)',12,'DİL'],['y7','Okuma Parçası',12,'DİL'],['y8','Diyalog Tamamlama',12,'DİL'],
  ['y9','Anlamca Yakın Cümle',12,'DİL'],['y10','Paragraf Tamamlama',12,'DİL'],['y11','Anlam Bütünlüğünü Bozan Cümle',12,'DİL']]}
];
// Matematik ve fen konu adları (üreticiler bu kimliklerle soru üretir). [ad, sınıf]
window.GEN_KONU = {"mt1": ["Temel Kavramlar ve Sayılar", 9], "mt2": ["Sayı Basamakları", 9], "mt3": ["Bölme ve Bölünebilme", 9], "mt4": ["EBOB-EKOK", 9], "mt5": ["Rasyonel ve Ondalık Sayılar", 9], "mt6": ["Basit Eşitsizlikler", 9], "mt7": ["Mutlak Değer", 9], "mt8": ["Üslü Sayılar", 9], "mt9": ["Köklü Sayılar", 9], "mt10": ["Çarpanlara Ayırma", 10], "mt11": ["Oran-Orantı", 9], "mt12": ["Denklem Çözme", 9], "mt13": ["Sayı-Kesir-Yaş Problemleri", 9], "mt14": ["İşçi-Hız-Hareket Problemleri", 9], "mt15": ["Yüzde-Kâr-Zarar-Faiz Problemleri", 9], "mt16": ["Karışım ve Grafik Problemleri", 9], "mt17": ["Kümeler ve Mantık", 9], "mt18": ["Fonksiyonlar", 10], "mt19": ["Permütasyon-Kombinasyon", 10], "mt20": ["Olasılık", 10], "mt21": ["Veri ve İstatistik", 9], "mt22": ["Polinomlar ve 2. Derece Denklemler", 10], "mt23": ["Üçgenlerde Açı ve Kenar", 9], "mt24": ["Alan, Dörtgenler ve Çokgenler", 10], "mt25": ["Çember-Daire ve Katı Cisimler", 11], "pt1": ["Fizik Bilimine Giriş ve Madde-Özellikleri", 9], "pt2": ["Hareket ve Kuvvet", 9], "pt3": ["İş, Güç ve Enerji", 9], "pt4": ["Isı, Sıcaklık ve Genleşme", 9], "pt5": ["Basınç ve Kaldırma Kuvveti", 10], "pt6": ["Elektrik ve Manyetizma", 10], "pt7": ["Dalgalar ve Optik", 10], "kt1": ["Kimya Bilimi ve Atom", 9], "kt2": ["Periyodik Sistem", 9], "kt3": ["Kimyasal Türler Arası Etkileşimler", 9], "kt4": ["Maddenin Halleri", 9], "kt5": ["Kimyanın Temel Kanunları ve Mol", 10], "kt6": ["Karışımlar, Asit-Baz-Tuz", 10], "bt1": ["Canlıların Ortak Özellikleri ve Temel Bileşenler", 9], "bt2": ["Hücre", 9], "bt3": ["Canlıların Sınıflandırılması", 9], "bt4": ["Hücre Bölünmeleri ve Kalıtım", 10], "bt5": ["Ekosistem Ekolojisi", 10], "ma1": ["Fonksiyonlar (İleri)", 11], "ma2": ["Polinomlar", 10], "ma3": ["İkinci Derece Denklemler ve Eşitsizlikler", 10], "ma4": ["Karmaşık Sayılar", 10], "ma5": ["Parabol", 11], "ma6": ["Trigonometri", 11], "ma7": ["Logaritma ve Üstel Fonksiyon", 12], "ma8": ["Diziler", 12], "ma9": ["Limit ve Süreklilik", 12], "ma10": ["Türev", 12], "ma11": ["İntegral", 12], "ma12": ["Permütasyon-Kombinasyon-Olasılık", 10], "ma13": ["Doğrunun Analitiği", 11], "ma14": ["Çember ve Analitik Geometri", 11], "ma15": ["Katı Cisimler", 12], "pa1": ["Vektörler ve Bağıl Hareket", 11], "pa2": ["Newton’un Hareket Yasaları", 11], "pa3": ["Atışlar", 11], "pa4": ["İş-Enerji ve Momentum", 11], "pa5": ["Tork ve Denge", 11], "pa6": ["Elektriksel Kuvvet ve Alan", 11], "pa7": ["Manyetizma ve İndüksiyon", 11], "pa8": ["Çembersel ve Basit Harmonik Hareket", 12], "pa9": ["Dalga Mekaniği", 12], "pa10": ["Modern Fizik", 12], "ka1": ["Modern Atom Teorisi", 11], "ka2": ["Gazlar", 11], "ka3": ["Sıvı Çözeltiler ve Çözünürlük", 11], "ka4": ["Kimyasal Tepkimelerde Enerji", 11], "ka5": ["Tepkime Hızı", 11], "ka6": ["Kimyasal Denge", 11], "ka7": ["Asit-Baz Dengesi", 11], "ka8": ["Elektrokimya", 12], "ka9": ["Organik Kimya", 12], "ba1": ["Sinir, Endokrin ve Duyu Sistemleri", 11], "ba2": ["Destek-Hareket, Sindirim, Dolaşım", 11], "ba3": ["Solunum, Boşaltım, Üreme", 11], "ba4": ["Komünite ve Popülasyon Ekolojisi", 11], "ba5": ["Nükleik Asitler, Protein Sentezi, Genetik Mühendisliği", 12], "ba6": ["Canlılarda Enerji Dönüşümleri", 12], "ba7": ["Bitki Biyolojisi", 12]};

// Puan türleri: AYT/YDT’de girilen dersler ve yaklaşık soru sayıları (plan ağırlığı)
window.PUAN_TURLERI = {
 SAY:{ad:'Sayısal (SAY)', ayt:{mat:40,fiz:14,kim:13,biy:13}},
 EA:{ad:'Eşit Ağırlık (EA)', ayt:{mat:40,edb:24,tar:10,cog:6}},
 'SÖZ':{ad:'Sözel (SÖZ)', ayt:{edb:24,tar:21,cog:17,fel:12,din:6}},
 'DİL':{ad:'Yabancı Dil (DİL)', ayt:{ydl:80}},
 TYT:{ad:'Yalnızca TYT (Ön lisans / 2 yıllık)', ayt:{}}
};
window.TYT_AGIRLIK = {tr:40,mat:40,fiz:7,kim:7,biy:6,tar:5,cog:5,fel:5,din:5};

window.LISE_TURLERI = ['Anadolu Lisesi','Fen Lisesi','Sosyal Bilimler Lisesi','Anadolu İmam Hatip Lisesi','Mesleki ve Teknik Anadolu Lisesi','Çok Programlı Anadolu Lisesi','Güzel Sanatlar Lisesi','Spor Lisesi','Özel Lise / Özel Fen Lisesi','Temel Lise','Açık Öğretim Lisesi','Mesleki Eğitim Merkezi','Mezun / Dershane / Kurs','Diğer'];
window.BOLUMLER = [
 ['Akademik alanlar',['Sayısal','Eşit Ağırlık','Sözel','Yabancı Dil','Henüz seçmedim (9-10. sınıf)']],
 ['Güzel sanatlar ve spor',['Beden Eğitimi ve Spor','Resim','Müzik','Görsel Sanatlar','Sahne Sanatları']],
 ['Meslekî ve teknik alanlar',['Bilişim Teknolojileri','Elektrik-Elektronik Teknolojisi','Makine ve Tasarım Teknolojisi','Motorlu Araçlar Teknolojisi','Metal Teknolojisi','İnşaat Teknolojisi','Mobilya ve İç Mekân Tasarımı','Tesisat Teknolojisi ve İklimlendirme','Kimya Teknolojisi','Gıda Teknolojisi','Biyomedikal Cihaz Teknolojileri','Uçak Bakım','Raylı Sistemler Teknolojisi','Denizcilik','Harita-Tapu-Kadastro','Yenilenebilir Enerji Teknolojileri','Matbaa Teknolojisi','Grafik ve Fotoğraf','Moda Tasarım Teknolojileri','Tekstil Teknolojisi','El Sanatları Teknolojisi','Güzellik ve Saç Bakım Hizmetleri','Sağlık Hizmetleri','Hemşirelik','Çocuk Gelişimi ve Eğitimi','Hasta ve Yaşlı Hizmetleri','Muhasebe ve Finansman','Büro Yönetimi ve Yönetici Asistanlığı','Pazarlama ve Perakende','Adalet','Halkla İlişkiler ve Organizasyon','Gazetecilik','Radyo-Televizyon','Konaklama ve Seyahat Hizmetleri','Yiyecek İçecek Hizmetleri','Ulaştırma Hizmetleri','Lojistik','Tarım','Hayvan Yetiştiriciliği ve Sağlığı','Ormancılık','Gemi Yapımı','Plastik Teknolojisi','Kuyumculuk Teknolojisi','İtfaiyecilik ve Yangın Güvenliği','Aile ve Tüketici Hizmetleri','Diğer meslekî alan']],
 ['Din eğitimi',['İmam Hatip (Sözel ağırlıklı)','İmam Hatip (Sayısal ağırlıklı)','Hafızlık']]
];
// Hazırlanılan sınavlar. Tarihler ÖSYM 2027 Sınav Takvimi’nden alınmıştır; profilden değiştirilebilir.
window.SINAVLAR = [
 ['TYT','TYT (YKS 1. oturum)','2027-06-19T10:15'],
 ['AYT','AYT (YKS 2. oturum)','2027-06-20T10:15'],
 ['YDT','YDT (YKS 3. oturum)','2027-06-20T15:45'],
 ['MSU','MSÜ (Askerî Öğrenci Aday Belirleme)','2027-03-20T10:15'],
 ['OYS','Özel Yetenek Sınavı (spor, resim, müzik)',''],
 ['YAZ','Okul yazılıları','']
];
window.YKS_TARIH = '2027-06-19T10:15';
// MEB YKS denemelerindeki yapı
window.SINAV_YAPI = {
 TYT:{sure:165,soru:125,bolum:[['Türkçe',40],['Sosyal Bilimler',25],['Temel Matematik',40],['Fen Bilimleri',20]]},
 AYT:{sure:180,soru:166,bolum:[['Türk Dili ve Edebiyatı-Sosyal Bilimler-1',40],['Sosyal Bilimler-2',46],['Matematik',40],['Fen Bilimleri',40]]}
};
