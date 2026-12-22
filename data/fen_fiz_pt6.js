// Fizik pt6 — Elektrik ve Manyetizma (ek içerik). Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
window.TBILGI.push(
['pt6','Elektrik yükünün birimi [[coulomb (C)]]dur.',['amper','volt','ohm'],['C']],
['pt6','Bir cismin elektron kaybetmesi onu [[pozitif]] yüklü yapar.',['negatif','nötr','manyetik'],['artı']],
['pt6','Sürtünmeyle elektriklenmede yükler [[yoktan var edilmez]], bir cisimden diğerine aktarılır.',['yoktan var edilir','yok olur','çoğalır'],['korunur']],
['pt6','Dokunmayla elektriklenmede cisimler [[aynı cins]] yükle yüklenir.',['zıt cins','yüksüz','yarı yüklü'],['aynı']],
['pt6','Etkiyle elektriklenmede yaklaştırılan cisme yakın uçta [[zıt cins]] yük toplanır.',['aynı cins','hiç','iki katı'],['zıt']],
['pt6','Elektroskop bir cismin [[yüklü olup olmadığını]] anlamaya yarar.',['sıcaklığını','kütlesini','hızını'],['yük varlığı']],
['pt6','Topraklanan iletken cisim [[nötr hâle gelir]].',['pozitif yüklenir','negatif yüklenir','mıknatıslanır'],['nötrlenir']],
['pt6','Şimşek ve yıldırım, bulutlar arasında ya da bulutla yer arasında [[yük boşalmasıdır]].',['manyetik alan değişimidir','ses dalgasıdır','ısı iletimidir'],['elektrik boşalması']],
['pt6','Paratoner, yıldırımın oluşturduğu yükleri [[güvenli şekilde toprağa ileterek]] binaları korur.',['depolayarak','çoğaltarak','yansıtarak'],['toprağa ileterek']],
['pt6','Elektrik akımı ampermetre ile ölçülür ve ampermetre devreye [[seri]] bağlanır.',['paralel','çapraz','bağlanmadan'],['seri']],
['pt6','Potansiyel farkı voltmetre ile ölçülür ve voltmetre devreye [[paralel]] bağlanır.',['seri','çapraz','toprak hattına'],['paralel']],
['pt6','Direncin birimi [[ohm (Ω)]]dur.',['volt','amper','watt'],['Ω']],
['pt6','Seri bağlı dirençlerden geçen akım [[aynıdır]].',['farklıdır','dirençle doğru orantılıdır','sıfırdır'],['eşit']],
['pt6','Paralel bağlı dirençlerin eşdeğeri, dirençlerin en [[küçüğünden de küçüktür]].',['büyüğünden büyüktür','toplamına eşittir','ortalamasına eşittir'],['en küçükten küçük']],
['pt6','Özdeş n direnç paralel bağlanırsa eşdeğer direnç [[R/n]] olur.',['n·R','R + n','R²'],['R bölü n']],
['pt6','Bir iletkenin direnci, iletkenin cinsini gösteren [[özdirence]] de bağlıdır.',['rengine','kütlesine','şekline yalnızca'],['özdirenç']],
['pt6','İletkenin direnci [[R = ρ · L / A]] bağıntısıyla bulunur.',['R = ρ · A / L','R = L / ρ','R = ρ · L · A'],['ρL/A']],
['pt6','Bir direncin harcadığı elektriksel güç [[P = I² · R]] (ya da V·I) ile hesaplanır.',['P = I / R','P = R / I','P = V / I'],['güç']],
['pt6','Lambanın parlaklığı harcadığı [[güçle]] orantılıdır.',['direnciyle her zaman','rengiyle','boyuyla'],['güç']],
['pt6','Seri bağlı üreteçlerin toplam gerilimi, üreteç gerilimlerinin [[toplamına]] eşittir.',['farkına','en büyüğüne','çarpımına'],['toplam']],
['pt6','Özdeş üreteçler paralel bağlanırsa toplam gerilim [[bir üretecin gerilimine eşit]] olur ama kullanım süresi artar.',['toplam gerilim artar','sıfırlanır','yarıya iner'],['tek üreteç gerilimi']],
['pt6','Devrede direnci sıfır olan bir yol varsa akım o yolu tercih eder; buna [[kısa devre]] denir.',['açık devre','paralel devre','seri devre'],['kısa devre']],
['pt6','Sigorta, devreden aşırı akım geçtiğinde [[devreyi keserek]] cihazları korur.',['akımı artırarak','gerilimi yükselterek','direnci sıfırlayarak'],['devreyi açar']],
['pt6','Islak elle elektrikli cihazlara dokunmak tehlikelidir çünkü insan vücudunun direnci [[azalır]].',['artar','değişmez','sonsuz olur'],['düşer']],
['pt6','Mıknatısın manyetik etkisinin en güçlü olduğu yerler [[kutuplarıdır]].',['orta noktasıdır','yüzeyinin her yeridir','yalnız kenarlarıdır'],['kutuplar']],
['pt6','Bir mıknatıs ikiye bölünürse her parça yine [[iki kutuplu]] bir mıknatıs olur.',['tek kutuplu','kutupsuz','yüksüz'],['N ve S']],
['pt6','Manyetik alan çizgileri mıknatısın dışında [[N kutbundan S kutbuna]] doğrudur.',['S kutbundan N kutbuna','kutuptan kutba değil, kenarlara','dairesel ve kapalı değil'],['N’den S’ye']],
['pt6','Pusula iğnesi Dünya’nın [[manyetik alanı]] doğrultusunda yönelir.',['elektrik alanı','kütle çekimi','sıcaklık farkı'],['yer manyetizması']],
['pt6','Demir çekirdek etrafına sarılmış akım taşıyan tele [[elektromıknatıs]] denir.',['kalıcı mıknatıs','paratoner','sigorta'],['bobin']],
['pt6','Elektromıknatısın gücü akım şiddeti ve [[sarım sayısı]] arttıkça artar.',['telin rengi','pilin kütlesi','çekirdeğin sıcaklığı'],['sarım']],
['pt6','Akım taşıyan düz telin oluşturduğu manyetik alanın yönü [[sağ el kuralıyla]] bulunur.',['sol el kuralıyla','pusulasız bulunamaz','Ohm yasasıyla'],['sağ el']]
);
const D1=FZ.devre({ust:['2 Ω','4 Ω'],gerilim:'12 V'});
const D2=FZ.devre({paralel:['6 Ω','3 Ω'],gerilim:'6 V'});
window.TSORU.push(
['pt6',5,'Yünlü kumaşa sürtülen plastik çubuk negatif yükleniyor. Bu olayla ilgili hangisi doğrudur?',['Kumaştan çubuğa elektron geçmiştir.','Çubuktan kumaşa elektron geçmiştir.','Çubuğa proton geçmiştir.','Kumaş negatif yüklenmiştir.','Yük yoktan var olmuştur.'],0,'Çubuk elektron kazanmıştır; kumaş aynı miktarda elektron kaybedip pozitif yüklenir.'],
['pt6',6,'Bir devreye ampermetre ve voltmetre nasıl bağlanmalıdır?',['Ampermetre seri, voltmetre paralel','Ampermetre paralel, voltmetre seri','İkisi de seri','İkisi de paralel','Bağlantı biçimi önemsizdir'],0,'Ampermetre akımı ölçmek için seri, voltmetre gerilimi ölçmek için paralel bağlanır.'],
['pt6',7,'Şekildeki devrede dirençler seri bağlıdır.'+D1+'Devreden geçen akım kaç A’dir?',['2','6','3','1','4'],0,'Reş = 2 + 4 = 6 Ω; I = 12 / 6 = 2 A.',2],
['pt6',7,'Yukarıdaki devrede 4 Ω’luk direncin uçları arasındaki gerilim kaç V’tur?'+D1,['8','4','12','6','2'],0,'V = I·R = 2 · 4 = 8 V.',8],
['pt6',8,'Şekildeki devrede 6 Ω ve 3 Ω’luk dirençler paralel bağlıdır.'+D2+'Devrenin eşdeğer direnci kaç Ω’dur?',['2','9','4,5','3','18'],0,'1/R = 1/6 + 1/3 = 1/2 ⇒ R = 2 Ω.',2],
['pt6',8,'Yukarıdaki devrede üreteçten çekilen toplam akım kaç A’dir?'+D2,['3','1','2','0,67','6'],0,'I = V / Reş = 6 / 2 = 3 A.',3],
['pt6',8,'Aynı maddeden yapılmış X teli Y telinden 2 kat uzun ve kesit alanı 2 kat büyüktür. Dirençleri oranı RX/RY kaçtır?',['1','2','4','1/2','1/4'],0,'R = ρL/A; 2L ve 2A birbirini götürür ⇒ oran 1.',1],
['pt6',8,'12 V’luk gerilime bağlanan bir ısıtıcıdan 3 A akım geçiyor. Isıtıcının gücü kaç W’tır?',['36','4','15','9','144'],0,'P = V · I = 12 · 3 = 36 W.',36],
['pt6',9,'Özdeş üç lamba önce seri, sonra paralel olarak aynı üretece bağlanıyor. Paralel bağlamada bir lambanın parlaklığı seri bağlamadakine göre nasıl olur?',['9 kat artar','3 kat artar','Değişmez','3 kat azalır','9 kat azalır'],0,'Seride her lambaya V/3 düşer; paralelde V düşer. P ∝ V² olduğundan 9 kat artar.',9],
['pt6',9,'Pozitif yüklü bir çubuk, nötr bir elektroskopun topuzuna dokundurulmadan yaklaştırılıyor. Elektroskopun yaprakları için ne söylenebilir?',['Pozitif yüklenerek açılır.','Negatif yüklenerek açılır.','Hiç açılmaz.','Topuzla birlikte pozitif olur.','Önce açılıp hemen kapanır, yük kalmaz.'],0,'Etkiyle elektronlar topuza çekilir; yapraklarda pozitif yük toplanır ve aynı yükler itişir.'],
['pt6',9,'Evlerde kullanılan sigortanın görevi aşağıdakilerden hangisidir?',['Aşırı akımda devreyi keserek tesisatı korumak','Gerilimi yükseltmek','Akımı depolamak','Elektrik faturasını düşürmek','Manyetik alan oluşturmak'],0,'Sigorta, belirli bir değerin üzerindeki akımda devreyi açar.'],
['pt6',9,'Bir elektromıknatısın çekim gücünü artırmak için aşağıdakilerden hangisi yapılmalıdır?',['Sarım sayısı artırılmalı','Demir çekirdek çıkarılmalı','Akım azaltılmalı','Tel kısaltılıp sarım azaltılmalı','Pil ters bağlanmalı'],0,'Akım ve sarım sayısı arttıkça, demir çekirdek varken manyetik alan güçlenir.'],
['pt6',10,'Bir çubuk mıknatıs ortasından ikiye bölünüyor. Oluşan parçalar için hangisi doğrudur?',['Her parça N ve S kutbu olan ayrı bir mıknatıstır.','Bir parça yalnız N, diğeri yalnız S kutbudur.','Parçalar mıknatıslık özelliğini kaybeder.','Parçalar birbirini her durumda çeker.','Yalnız büyük parça mıknatıstır.'],0,'Tek kutuplu mıknatıs yoktur; her parçada iki kutup oluşur.'],
['pt6',10,'Islak zeminde elektrikli cihaz kullanmanın tehlikeli olmasının nedeni nedir?',['Vücuttan geçebilecek akımın artması','Gerilimin azalması','Cihazın direncinin artması','Suyun yalıtkan olması','Manyetik alanın kaybolması'],0,'Su vücudun direncini düşürür; aynı gerilimde daha büyük akım geçer.'],
['pt6',10,'Özdeş iki pil paralel bağlanarak bir lambaya bağlanıyor. Tek pille kurulan devreye göre hangisi doğrudur?',['Lamba aynı parlaklıkta yanar, piller daha uzun süre dayanır.','Lamba iki kat parlak yanar.','Lamba yanmaz.','Lamba daha sönük yanar.','Piller daha çabuk biter.'],0,'Paralel bağlı özdeş pillerde gerilim değişmez; yük paylaşıldığı için kullanım süresi uzar.'],
['pt6',9,'Dünya’nın manyetik alanıyla ilgili aşağıdakilerden hangisi <u>yanlıştır</u>?',['Pusulanın N kutbu coğrafi güneyi gösterir.','Pusula iğnesi manyetik alan doğrultusunda yönelir.','Kutuplarda manyetik alan daha güçlüdür.','Manyetik ve coğrafi kutuplar tam çakışmaz.','Manyetik alan bazı canlıların yön bulmasına yardımcı olur.'],0,'Pusulanın N kutbu coğrafi kuzeyi gösterir (orada manyetik güney kutup bulunur).']
);
window.OZET.push(['pt6','Elektrik ve Manyetizma',['Elektriklenme: sürtünme (zıt yük), dokunma (aynı yük), etki (yakın uçta zıt yük). Yük korunur.','Ampermetre seri, voltmetre paralel; V = I·R, P = V·I = I²R.','Seri: Reş = R₁+R₂, akım aynı · Paralel: 1/Reş = 1/R₁+1/R₂, gerilim aynı; n özdeş → R/n.','R = ρL/A. Seri pil: gerilim toplanır · paralel özdeş pil: gerilim aynı, süre uzar.','Mıknatıs: iki kutup, dışarıda N→S alan çizgileri; elektromıknatıs gücü akım ve sarımla artar.'],'Kısa devreye ve ıslak elle temasa dikkat; sigorta aşırı akımda devreyi keser.',[[FZ.devre({paralel:['R₁','R₂'],gerilim:'V'}),'Paralel bağlı dirençlerin uçları arasındaki gerilim aynıdır.']]]);
