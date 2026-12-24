// Fizik pt3 — İş, Güç ve Enerji (ek içerik). Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
window.TBILGI.push(
['pt3','Kuvvet ile yer değiştirme birbirine dik ise fiziksel anlamda [[iş yapılmaz]].',['en büyük iş yapılır','negatif iş yapılır','iki kat iş yapılır'],['iş sıfırdır']],
['pt3','Elinde çanta tutarak yatay yolda yürüyen kişi çantaya karşı fiziksel anlamda [[iş yapmaz]].',['iş yapar','negatif güç harcar','enerji üretir'],['iş sıfır']],
['pt3','Sürtünme kuvvetinin yaptığı iş genellikle [[negatiftir]] ve mekanik enerjiyi azaltır.',['pozitiftir','sıfırdır','sonsuzdur'],['negatif']],
['pt3','Kuvvet-yol grafiğinin altında kalan alan [[yapılan işi]] verir.',['gücü','ivmeyi','momentumu'],['iş']],
['pt3','1 kilowatt [[1000 watt]]a eşittir.',['100 watt','10 watt','1 000 000 watt'],['1000 W']],
['pt3','Elektrik faturalarında kullanılan enerji birimi [[kilowattsaat (kWh)]]tir.',['newton','pascal','amper'],['kWh']],
['pt3','Aynı işi daha kısa sürede yapan makinenin gücü [[daha büyüktür]].',['daha küçüktür','eşittir','sıfırdır'],['büyük']],
['pt3','Bir cismin kinetik enerjisi hızının [[karesiyle]] doğru orantılıdır.',['küpüyle','kendisiyle ters','kareköküyle'],['v²']],
['pt3','Hızı iki katına çıkan cismin kinetik enerjisi [[dört katına çıkar]].',['iki katına çıkar','değişmez','yarıya iner'],['4 kat']],
['pt3','Yer çekimi potansiyel enerjisi kütle, yer çekimi ivmesi ve [[yüksekliğe]] bağlıdır.',['hıza','renge','sıcaklığa'],['h']],
['pt3','Esnek bir yayda depolanan enerjiye [[esneklik potansiyel enerjisi]] denir.',['kinetik enerji','ısı enerjisi','nükleer enerji'],['yay enerjisi']],
['pt3','Yayda depolanan enerji [[½ k x²]] bağıntısıyla hesaplanır.',['k x','½ m v²','m g h'],['kx²/2']],
['pt3','Kinetik ve potansiyel enerjilerin toplamına [[mekanik enerji]] denir.',['iç enerji','kimyasal enerji','nükleer enerji'],['mekanik']],
['pt3','Net kuvvetin yaptığı iş cismin [[kinetik enerjisindeki değişime]] eşittir (iş-enerji teoremi).',['potansiyel enerjisine','kütlesine','ağırlığına'],['ΔEk']],
['pt3','Sürtünmeli yüzeyde kayan cismin kaybettiği mekanik enerji [[ısıya]] dönüşür.',['kütleye','ışığa','yok olur'],['iç enerji']],
['pt3','Enerji yoktan var edilemez, vardan yok edilemez; yalnızca [[bir türden diğerine dönüşür]].',['kaybolur','artarak çoğalır','sadece ısıya dönüşür'],['dönüşür']],
['pt3','Hidroelektrik santralinde suyun potansiyel enerjisi önce kinetik, sonra [[elektrik]] enerjisine dönüşür.',['nükleer','kimyasal','ses'],['elektrik']],
['pt3','Pillerde [[kimyasal]] enerji elektrik enerjisine dönüşür.',['nükleer','kinetik','ışık'],['kimyasal']],
['pt3','Fotosentezde güneş enerjisi bitkilerde [[kimyasal]] enerji olarak depolanır.',['elektrik','nükleer','ses'],['kimyasal']],
['pt3','Kömür, petrol ve doğal gaz [[yenilenemez]] enerji kaynaklarıdır.',['yenilenebilir','sınırsız','temiz'],['fosil']],
['pt3','Fosil yakıtların yanması atmosferdeki [[karbondioksit]] miktarını artırarak küresel ısınmaya katkı yapar.',['oksijen','azot','helyum'],['CO₂']],
['pt3','Türkiye, yer altı sıcak suları nedeniyle [[jeotermal]] enerji açısından zengin bir ülkedir.',['nükleer','gelgit','fosil'],['jeotermal']],
['pt3','Rüzgâr türbinlerinde havanın [[kinetik]] enerjisi elektrik enerjisine dönüştürülür.',['potansiyel','kimyasal','nükleer'],['kinetik']],
['pt3','Verim her zaman [[%100’den küçüktür]] çünkü enerjinin bir kısmı ısıya dönüşür.',['%100’den büyüktür','%100’e eşittir','sıfırdır'],['1’den küçük']],
['pt3','LED ampuller akkor ampullere göre [[daha verimlidir]], çünkü daha az enerjiyi ısıya dönüştürür.',['daha az verimlidir','eşit verimlidir','hiç ışık vermez'],['verimli']],
['pt3','Bina yalıtımı ısı kaybını azaltarak [[enerji tasarrufu]] sağlar.',['enerji israfı','kütle artışı','ses artışı'],['tasarruf']],
['pt3','Basit makineler işten kazanç sağlamaz; [[kuvvetten veya yoldan]] kazanç sağlar.',['enerjiden','işten','kütleden'],['kuvvet kazancı']],
['pt3','Eğik düzlemde eğim azaldıkça uygulanması gereken kuvvet [[azalır]] ama alınan yol artar.',['artar','değişmez','sıfırlanır'],['küçülür']],
['pt3','Bir makaranın kuvvet kazancı yük ağırlığının [[uygulanan kuvvete]] oranıdır.',['ip uzunluğuna','zamana','güce'],['kuvvet']],
['pt3','Sabit makara kuvvetten kazanç sağlamaz; yalnızca [[kuvvetin yönünü değiştirir]].',['kuvveti yarıya indirir','işi azaltır','enerji üretir'],['yön değiştirir']]
);
const E1=FZ.g({x:'x (m)',y:'F (N)',xmax:8,ymax:20,xadim:2,yadim:5,cizgiler:[{p:[[0,10],[4,10],[8,0]],r:'#2563eb'}],kesik:[[4,10]]});
window.TSORU.push(
['pt3',5,'Aşağıdaki durumların hangisinde fiziksel anlamda iş yapılmaz?',['Elindeki çantayla yatay yolda sabit hızla yürümek','Kutuyu yerden masaya kaldırmak','Arabayı yatay yolda itmek','Merdiven çıkmak','Yayı germek'],0,'Kuvvet (yukarı) ile yer değiştirme (yatay) dik olduğundan iş sıfırdır.'],
['pt3',6,'Yatay 20 N’luk kuvvet bir kutuyu kuvvet doğrultusunda 5 m hareket ettiriyor. Yapılan iş kaç J’dir?',['100','25','4','15','200'],0,'W = F · x = 20 · 5 = 100 J.',100],
['pt3',6,'Bir vinç 2000 J’lük işi 10 s’de yapıyor. Vincin gücü kaç W’tır?',['200','20000','20','2000','2'],0,'P = W / t = 2000 / 10 = 200 W.',200],
['pt3',7,'Kuvvet-yol grafiği verilen cisme 0–8 m arasında yapılan iş kaç J’dir?'+E1,['60','80','40','100','20'],0,'Alan = dikdörtgen (4·10 = 40) + üçgen (4·10/2 = 20) = 60 J.',60],
['pt3',7,'Bir vinç 6 kg’lık bir kasayı zeminden 5 m yukarıdaki rafa taşıyor. Kasanın kazandığı potansiyel enerji kaç J’dir? (g = 10 m/s²)',['300','30','60','150','50'],0,'Ep = m·g·h = 6 · 10 · 5 = 300 J.',300],
['pt3',8,'Hızı 3 katına çıkan bir cismin kinetik enerjisi kaç katına çıkar?',['9','3','6','27','1/3'],0,'Ek ∝ v²; 3² = 9.',9],
['pt3',8,'Sürtünmesiz ortamda 20 m yükseklikten serbest bırakılan bir cismin yere çarpma hızı kaç m/s’dir? (g = 10 m/s²)',['20','10','40','200','14'],0,'mgh = ½mv² ⇒ v = √(2·10·20) = 20 m/s.',20],
['pt3',8,'Bir elektrik motoru 500 J elektrik enerjisini kullanarak 400 J’lük mekanik iş yapıyor. Motorun verimi yüzde kaçtır?',['80','125','40','20','100'],0,'Verim = 400 / 500 × 100 = %80.',80],
['pt3',8,'Gücü 2 kW olan bir ısıtıcı 3 saat çalışıyor. Harcanan enerji kaç kWh’dir?',['6','1,5','0,67','5','2'],0,'E = P · t = 2 kW · 3 h = 6 kWh.',6],
['pt3',9,'Sürtünmesiz bir rampada K noktasından serbest bırakılan cisim, rampanın en alt noktası L’den geçip karşı taraftaki M noktasına çıkıyor. Bu hareketle ilgili hangisi doğrudur?',['M noktasının yüksekliği K’ninkine eşittir.','L’de potansiyel enerji en büyüktür.','M’de kinetik enerji en büyüktür.','Mekanik enerji azalmıştır.','L’de kinetik enerji sıfırdır.'],0,'Sürtünme yoksa mekanik enerji korunur; cisim çıktığı yüksekliğe kadar yükselebilir.'],
['pt3',9,'I. Kömür<br>II. Güneş<br>III. Doğal gaz<br>IV. Jeotermal<br>Yukarıdakilerden hangileri yenilenebilir enerji kaynağıdır?',['II ve IV','I ve III','Yalnız II','I, II ve IV','II, III ve IV'],0,'Kömür ve doğal gaz fosil (yenilenemez); güneş ve jeotermal yenilenebilirdir.'],
['pt3',9,'Hidroelektrik santralinde gerçekleşen enerji dönüşümlerinin doğru sırası aşağıdakilerden hangisidir?',['Potansiyel → kinetik → elektrik','Kimyasal → ısı → elektrik','Nükleer → ısı → kinetik','Elektrik → kinetik → potansiyel','Güneş → kimyasal → elektrik'],0,'Barajda biriken suyun potansiyel enerjisi akışta kinetik enerjiye, türbin-jeneratörde elektriğe dönüşür.'],
['pt3',10,'Yay sabiti 200 N/m olan bir yay 0,1 m sıkıştırılıyor. Yayda depolanan enerji kaç J’dir?',['1','2','20','10','0,5'],0,'E = ½ k x² = ½ · 200 · 0,01 = 1 J.',1],
['pt3',10,'Kütlesi 2 kg olan cisim yatay sürtünmeli yüzeyde 10 m/s hızla atılıyor ve bir süre sonra duruyor. Sürtünmenin yaptığı işin büyüklüğü kaç J’dir?',['100','200','20','50','10'],0,'İş-enerji teoremi: |W| = ½ · 2 · 10² = 100 J; bu enerji ısıya dönüşür.',100],
['pt3',10,'Aynı yükü aynı yüksekliğe çıkaran iki vinçten X 10 s’de, Y 20 s’de bu işi yapıyor. Hangisi doğrudur?',['İkisi eşit iş yapar; X’in gücü Y’nin iki katıdır.','X daha çok iş yapar.','Y’nin gücü daha büyüktür.','İkisinin gücü eşittir.','Y daha çok iş yapar.'],0,'İş = mgh aynıdır; güç = iş/zaman olduğundan X’in gücü 2 kattır.'],
['pt3',9,'Eğik düzlemle ilgili aşağıdakilerden hangisi <u>yanlıştır</u>?',['İşten kazanç sağlar.','Kuvvetten kazanç sağlar.','Eğim azaldıkça uygulanacak kuvvet azalır.','Yoldan kayıp vardır.','Rampalar eğik düzlem örneğidir.'],0,'Hiçbir basit makine işten kazanç sağlamaz.']
);
window.OZET.push(['pt3','İş, Güç ve Enerji',['W = F·x (kuvvet ve yer değiştirme aynı doğrultuda); dik ise W = 0. F–x alanı = iş.','P = W/t (W) · 1 kWh = 3,6·10⁶ J.','Ek = ½mv² (v iki kat → Ek dört kat) · Ep = mgh · yay: ½kx².','İş-enerji teoremi: W(net) = ΔEk; sürtünme enerjiyi ısıya çevirir.','Verim < %100 · Yenilenebilir: güneş, rüzgâr, su, jeotermal · Basit makineler işten kazandırmaz.'],'Sabit makara yalnız yön değiştirir.',[[FZ.g({x:'yol',y:'E',xmax:4,ymax:4,cizgiler:[{p:[[0,0],[4,4]],r:'#dc2626'},{p:[[0,4],[4,0]],r:'#2563eb'},{p:[[0,4],[4,4]],r:'#16a34a'}]}),'Serbest düşmede düşülen yola göre kırmızı: kinetik enerji (artar), mavi: potansiyel enerji (azalır), yeşil: toplam mekanik enerji (sabit).']]]);
