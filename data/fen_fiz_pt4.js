// Fizik pt4 — Isı, Sıcaklık ve Genleşme (ek içerik). Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
window.TBILGI.push(
['pt4','Sıcaklık termometre ile ölçülür; ısı ise [[kalorimetre kabı]] yardımıyla hesaplanır.',['dinamometre','barometre','ampermetre'],['kalorimetre']],
['pt4','Celsius ölçeğinde suyun donma noktası 0 °C, kaynama noktası [[100 °C]]dir (deniz seviyesinde).',['212 °C','373 °C','80 °C'],['100']],
['pt4','Fahrenheit ölçeğinde suyun donma noktası [[32 °F]]tır.',['0 °F','100 °F','273 °F'],['32']],
['pt4','Kelvin ölçeğinde sıcaklık [[negatif değer almaz]].',['negatif olabilir','100’de başlar','Celsius’tan küçüktür'],['mutlak sıfır']],
['pt4','Sıcaklık farkı Celsius ve Kelvin ölçeklerinde [[aynı sayıyla]] ifade edilir.',['farklı sayılarla','yarı değerle','iki katıyla'],['eşit']],
['pt4','Bir maddenin sıcaklığını 1 °C değiştirmek için gereken ısıya [[ısı sığası]] denir; m·c’ye eşittir.',['öz ısı','erime ısısı','genleşme katsayısı'],['ısı kapasitesi']],
['pt4','Öz ısı maddenin [[ayırt edici]] bir özelliğidir.',['ortak','değişken','kütleye bağlı'],['ayırt edici']],
['pt4','Suyun öz ısısı büyük olduğu için deniz kıyısındaki yerlerde gece-gündüz sıcaklık farkı [[azdır]].',['çoktur','sıfırdır','sonsuzdur'],['küçük']],
['pt4','Kütleleri eşit iki maddeye eşit ısı verilirse öz ısısı küçük olanın sıcaklığı [[daha çok artar]].',['daha az artar','hiç artmaz','azalır'],['fazla artar']],
['pt4','Sıcaklıkları farklı iki madde temas ettirildiğinde ısı alışverişi [[sıcaklıklar eşitlenene kadar]] sürer.',['kütleler eşitlenene kadar','sonsuza dek','hacimler eşitlenene kadar'],['ısıl denge']],
['pt4','Isıl dengede sıcak maddenin verdiği ısı, soğuk maddenin [[aldığı ısıya]] eşittir (ısı kaybı yoksa).',['kütlesine','hacmine','öz ısısına'],['aldığı ısı']],
['pt4','Saf bir katının erimesi için birim kütle başına gereken ısıya [[erime ısısı]] denir.',['öz ısı','buharlaşma ısısı','yanma ısısı'],['erime gizli ısısı']],
['pt4','Hâl değişimi için gereken ısı [[Q = m · L]] bağıntısıyla hesaplanır.',['Q = m·c·ΔT','Q = F·x','Q = m·g·h'],['mL']],
['pt4','Saf bir maddenin erime sıcaklığı ile donma sıcaklığı aynı basınçta [[eşittir]].',['farklıdır','her zaman 0 °C’dir','birbirinin iki katıdır'],['aynı']],
['pt4','Buharlaşma her sıcaklıkta olur; kaynama ise yalnızca [[belirli bir sıcaklıkta]] ve sıvının her yerinde olur.',['her sıcaklıkta','yalnız yüzeyde','sadece katılarda'],['kaynama noktası']],
['pt4','Buharlaşma, ortamdan ısı aldığı için [[serinletici]] bir etki yapar.',['ısıtıcı','etkisiz','kurutmayan'],['soğutucu']],
['pt4','Yüzey alanı arttıkça ve rüzgâr hızlandıkça buharlaşma [[hızlanır]].',['yavaşlar','durur','değişmez'],['artar']],
['pt4','Tuzlu suyun kaynama noktası saf suya göre [[daha yüksektir]].',['daha düşüktür','aynıdır','sıfırdır'],['yüksek']],
['pt4','Düdüklü tencerede basınç arttığı için suyun kaynama sıcaklığı [[yükselir]] ve yemek çabuk pişer.',['düşer','değişmez','sıfırlanır'],['artar']],
['pt4','Metaller ısıyı iyi ilettiği için [[iletken]], tahta ve plastik ise yalıtkandır.',['yalıtkan','yarı geçirgen','şeffaf'],['iyi iletken']],
['pt4','Termos şişesindeki iki çeper arası boşluk ısının [[iletim ve konveksiyonla]] aktarımını önler.',['yalnız ışımayla','yalnız buharlaşmayla','yalnız yoğuşmayla'],['iletim-konveksiyon']],
['pt4','Termos şişesinin iç yüzeyinin parlak olması ısının [[ışımayla]] kaybını azaltır.',['iletimle','konveksiyonla','buharlaşmayla'],['radyasyon']],
['pt4','Odadaki sıcak havanın yükselmesi, soğuk havanın alçalması [[konveksiyon]] akımıdır.',['iletim','ışıma','yansıma'],['taşıma']],
['pt4','Koyu renkli yüzeyler ışıma yoluyla gelen ısıyı açık renklilere göre [[daha çok soğurur]].',['daha az soğurur','hiç soğurmaz','tamamen yansıtır'],['fazla soğurur']],
['pt4','Genleşme miktarı ilk boy, sıcaklık değişimi ve [[maddenin cinsine]] bağlıdır.',['rengine','şekline','kütlesine yalnızca'],['genleşme katsayısı']],
['pt4','Boyca genleşme ΔL = L₀ · λ · ΔT bağıntısıyla bulunur; burada λ [[boyca uzama katsayısıdır]].',['öz ısıdır','dalga boyudur','yoğunluktur'],['genleşme katsayısı']],
['pt4','Köprülerde ve raylarda bırakılan boşluklar [[genleşme payı]] içindir.',['süs','ses yalıtımı','ağırlık azaltma'],['dilatasyon']],
['pt4','Bimetal şerit ısıtılınca genleşme katsayısı [[küçük olan metal]] tarafına doğru bükülür.',['büyük olan metal','her iki yöne eşit','hiç bükülmez'],['az genleşen']],
['pt4','Su en büyük özkütleye [[+4 °C]]de ulaşır.',['0 °C','100 °C','−4 °C'],['4 derece']],
['pt4','Göllerin yüzeyden donması ve altta suyun sıvı kalması [[suyun düzensiz genleşmesi]] sayesindedir.',['suyun yüksek öz ısısı yalnızca','tuzlu su','basınç azalması'],['anomali']],
['pt4','Gazlar katı ve sıvılara göre [[daha çok genleşir]].',['daha az genleşir','hiç genleşmez','aynı genleşir'],['fazla']]
);
const I1=FZ.g({x:'Q (kJ)',y:'T (°C)',xmax:10,ymax:120,ymin:-20,xadim:2,yadim:40,cizgiler:[{p:[[0,-20],[1,0],[4,0],[6,100],[10,100]],r:'#dc2626'}]});
const I2=FZ.g({x:'t (dk)',y:'T (°C)',xmax:8,ymax:80,xadim:2,yadim:20,cizgiler:[{p:[[0,20],[4,60]],r:'#2563eb',ad:'X'},{p:[[0,20],[4,40]],r:'#16a34a',ad:'Y'}]});
window.TSORU.push(
['pt4',5,'Isı ve sıcaklık ile ilgili aşağıdakilerden hangisi doğrudur?',['Isı bir enerji türüdür, sıcaklık ise bir enerji türü değildir.','Isı termometre ile ölçülür.','Sıcaklık maddeler arasında aktarılan enerjidir.','Isının birimi kelvindir.','Sıcaklık maddenin miktarına bağlıdır.'],0,'Isı aktarılan enerjidir (J); sıcaklık ise ortalama kinetik enerjinin göstergesidir.'],
['pt4',5,'27 °C kaç kelvindir?',['300','246','27','327','273'],0,'T = 27 + 273 = 300 K.',300],
['pt4',6,'Öz ısısı 4 J/g°C olan 50 g suyun sıcaklığını 10 °C artırmak için kaç J ısı gerekir?',['2000','500','200','4000','1250'],0,'Q = m·c·ΔT = 50 · 4 · 10 = 2000 J.',2000],
['pt4',7,'Saf bir maddeye ait sıcaklık-ısı grafiği verilmiştir.'+I1+'Maddenin erimesi için harcanan ısı kaç kJ’dir?',['3','1','2','4','6'],0,'0 °C’deki yatay bölüm erimedir: 4 − 1 = 3 kJ.',3],
['pt4',7,'Yukarıdaki grafiğe göre maddenin kaynama sıcaklığı kaç °C’dir?'+I1,['100','0','−20','120','50'],0,'İkinci yatay bölüm 100 °C’dedir; bu kaynama sıcaklığıdır.',100],
['pt4',8,'Eşit kütleli X ve Y sıvıları özdeş ısıtıcılarla ısıtılıyor.'+I2+'X ve Y’nin öz ısıları oranı cX/cY kaçtır?',['1/2','2','1','4','1/4'],0,'Eşit sürede eşit ısı alırlar; X’in sıcaklığı 2 kat artmış ⇒ öz ısısı yarıdır.'],
['pt4',8,'Deniz kıyısındaki şehirlerde gece ile gündüz arasındaki sıcaklık farkının iç bölgelere göre az olmasının temel nedeni nedir?',['Suyun öz ısısının büyük olması','Suyun yalıtkan olması','Denizin tuzlu olması','Rüzgârın olmaması','Suyun özkütlesinin küçük olması'],0,'Su geç ısınıp geç soğuduğu için kıyıdaki sıcaklık dalgalanmalarını yumuşatır.'],
['pt4',8,'60 °C’deki 200 g su ile 20 °C’deki 200 g su karıştırılıyor. Isı kaybı olmadığına göre denge sıcaklığı kaç °C’dir?',['40','80','30','50','20'],0,'Eşit kütle ve aynı madde: (60 + 20)/2 = 40 °C.',40],
['pt4',9,'80 °C’deki 100 g su ile 20 °C’deki 200 g su karıştırılıyor. Denge sıcaklığı kaç °C olur?',['40','50','60','30','45'],0,'100·(80 − T) = 200·(T − 20) ⇒ 8000 − 100T = 200T − 4000 ⇒ T = 40 °C.',40],
['pt4',8,'Aşağıdakilerden hangisi ısının konveksiyonla aktarılmasına örnektir?',['Kaloriferin odadaki havayı ısıtması','Güneş’in Dünya’yı ısıtması','Metal çubuğun bir ucunun ısınınca diğer ucunun da ısınması','Sobaya yakın durunca yüzün ısınması','Ütünün kumaşı ısıtması'],0,'Kalorifer çevresinde ısınan hava yükselir, soğuk hava iner; akım oluşur.'],
['pt4',9,'Bir termos şişesinde I. çift çeper arası boşluk, II. iç yüzeyin parlak olması, III. kapağın yalıtkan olması özellikleri bulunur. Hangisi ışımayla ısı kaybını azaltır?',['Yalnız II','Yalnız I','Yalnız III','I ve III','I, II ve III'],0,'Parlak yüzey ışımayı yansıtır; boşluk iletim ve konveksiyonu, kapak konveksiyonu engeller.'],
['pt4',9,'Bakır ve demirden yapılmış bir bimetal şerit ısıtıldığında bakır tarafı dışa gelecek şekilde bükülüyor. Bu durumda hangisi doğrudur?',['Bakırın genleşme katsayısı demirinkinden büyüktür.','Demir daha çok genleşmiştir.','İki metal eşit genleşmiştir.','Bakır büzülmüştür.','Isıtılınca bimetal düzleşir.'],0,'Çok genleşen metal yayın dış tarafında kalır; bakır daha çok genleşmiştir.'],
['pt4',9,'Kış aylarında göllerin tamamen donmayıp yalnızca yüzeyinin buzla kaplanmasının temel nedeni nedir?',['Suyun +4 °C’de en yoğun olması','Buzun özkütlesinin sudan büyük olması','Suyun öz ısısının küçük olması','Göllerin tuzlu olması','Basıncın göl tabanında düşük olması'],0,'+4 °C’deki en yoğun su dibe çöker; buz ise hafif olduğu için yüzeyde kalıp alttaki suyu yalıtır.'],
['pt4',10,'Düdüklü tencerede yemeklerin normal tencereye göre daha çabuk pişmesinin nedeni nedir?',['Basınç arttığı için suyun kaynama sıcaklığının yükselmesi','Kaynama sıcaklığının düşmesi','Suyun öz ısısının azalması','Buharlaşmanın durması','Isıtıcının gücünün artması'],0,'Kapalı kapta basınç artınca su 100 °C’nin üzerinde kaynar.'],
['pt4',10,'Islak çamaşırlar aşağıdaki koşulların hangisinde en çabuk kurur?',['Sıcak, rüzgârlı ve açılarak serilmiş','Soğuk, rüzgârsız ve katlanmış','Sıcak, rüzgârsız ve katlanmış','Soğuk, rüzgârlı ve katlanmış','Nemli ve kapalı ortamda'],0,'Sıcaklık, rüzgâr ve yüzey alanı buharlaşmayı hızlandırır.'],
['pt4',10,'Boyları eşit K ve L metal çubukları aynı miktar ısıtıldığında K daha çok uzuyor. Bu bilgiye göre hangisi kesinlikle doğrudur?',['K’nin boyca uzama katsayısı L’ninkinden büyüktür.','K’nin kütlesi büyüktür.','L daha çok ısı almıştır.','K’nin öz ısısı küçüktür.','İki çubuk aynı maddedendir.'],0,'Aynı ilk boy ve aynı sıcaklık değişiminde uzama, genleşme katsayısıyla orantılıdır.'],
['pt4',9,'Aynı ortamda bulunan koyu ve açık renkli iki araçtan güneş altında hangisi neden daha çok ısınır?',['Koyu renkli olan; ışımayı daha çok soğurur.','Açık renkli olan; ışımayı daha çok soğurur.','İkisi eşit ısınır.','Koyu renkli olan; iletkenliği fazladır.','Açık renkli olan; öz ısısı küçüktür.'],0,'Koyu yüzeyler gelen ışımanın büyük kısmını soğurur.']
);
window.OZET.push(['pt4','Isı, Sıcaklık ve Genleşme',['Sıcaklık: ortalama kinetik enerji (termometre) · Isı: aktarılan enerji (J, cal).','K = °C + 273 · su: 0 °C donar, 100 °C kaynar (deniz seviyesi), 32 °F donma.','Q = m·c·ΔT · hâl değişimi Q = m·L (sıcaklık sabit).','Isıl denge: verilen ısı = alınan ısı. Eşit kütle aynı madde → ortalama sıcaklık.','Aktarım: iletim (katı), konveksiyon (akışkan), ışıma (boşluk). Genleşme ΔL = L₀λΔT; su +4 °C’de en yoğun.'],'Basınç artınca kaynama noktası yükselir (düdüklü tencere).',[[FZ.g({x:'Q',y:'T',xmax:10,ymax:120,ymin:-20,xadim:2,yadim:40,cizgiler:[{p:[[0,-20],[1,0],[4,0],[6,100],[10,100]],r:'#dc2626'}]}),'Hâl değişiminde (yatay bölümler) sıcaklık sabit kalır.']]]);
