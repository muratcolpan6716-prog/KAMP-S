// Türkçe soru üreticileri (ses bilgisi, yazım, yapı, fiilimsi, öge). Bu uygulama için özgün olarak yazılmıştır.
(function(){if(!window.GENH||!window.GEN)return;const {R,P,S}=GENH;
const karis=a=>a.slice().sort(()=>Math.random()-.5);
const sec=(dogru,havuz,n=4)=>karis(havuz.filter(x=>x!==dogru)).slice(0,n);
const KALIN='aıou',INCE='eiöü';
const BUU=w=>{const v=[...w.toLocaleLowerCase('tr')].filter(c=>(KALIN+INCE).includes(c));return v.every(c=>KALIN.includes(c))||v.every(c=>INCE.includes(c))};
const UYAN=['kapılar','okullar','çiçekler','güneşli','yolcular','gözlükçü','tavşanlar','bahçıvan','ördekler','sokaklar','yıldızlar','bilgiler','uçurtma','kırmızı','yüzücü','dondurma','pencereler'];
const UYMAZ=['kitap','kalem','elma','anne','kardeş','hangi','inanmak','muhteşem','otobüs','insan','çikolata','aile','dünya','tiyatro','televizyon','şoför'];
const SES=[
 ['Ünsüz yumuşaması',['kitabı','ağacı','dolabı','kanadı','köpeği','sokağı','yurdu','çorabı']],
 ['Ünsüz benzeşmesi',['yurtta','kitapçı','sokakta','dertçi','ağaçtan','saatte','topçu','kaşıkçı']],
 ['Ünlü düşmesi',['ağzı','burnu','oğlu','alnı','göğsü','beyni','şehri','fikri']],
 ['Ünlü daralması',['başlıyor','arıyor','söylüyor','bekliyor','izliyor','anlıyor','yiyor','diyor']],
 ['Ünsüz türemesi',['hakkı','hissi','zannı','affı','sırrı','hattı','tıbbı','haddi']]
];
const KI=[['Öyle yoruldu ki hemen uyudu.','bağlaç olan “ki” ayrı yazılmıştır'],['Duydum ki sınavı kazanmışsın.','bağlaç olan “ki” ayrı yazılmıştır'],['Evdeki eşyalar taşındı.','sıfat yapan “-ki” bitişik yazılmıştır'],['Yarınki toplantıya katılacağım.','sıfat yapan “-ki” bitişik yazılmıştır'],['Benimki daha uzun.','aitlik bildiren “-ki” bitişik yazılmıştır'],['Sen de bizimle gel.','bağlaç olan “de” ayrı yazılmıştır'],['Okulda kimse kalmadı.','bulunma hâli eki “-da” bitişik yazılmıştır'],['O da mı gelmedi?','bağlaç “da” ve soru eki “mı” ayrı yazılmıştır']];
const KIY=[['Öyleki hemen uyudu.','“Öyle ki” kalıbındaki ki bağlaçtır, ayrı yazılmalıdır.'],['Duydumki kazanmışsın.','Bağlaç olan “ki” ayrı yazılmalıdır.'],['Evde ki eşyalar taşındı.','Bulunma ekinden sonra gelen sıfat yapan “-ki” bitişik yazılmalıdır.'],['Yarın ki toplantıya gel.','Sıfat yapan “-ki” bitişik yazılmalıdır: yarınki.'],['Sende bizimle gel.','Bağlaç olan “de” ayrı yazılmalıdır: sen de.'],['Okul da kimse kalmadı.','Bulunma hâli eki bitişik yazılmalıdır: okulda.'],['Oda mı gelmedi?','Bağlaç olan “da” ayrı yazılmalıdır: o da.'],['Kitabımı getirdinmi?','Soru eki “mi” ayrı yazılmalıdır.']];
const FIM=[
 ['İsim-fiil',['okumak','yürüyüş','koşma','bakış','yazmak','gülüş','dinleme','gelmek']],
 ['Sıfat-fiil',['okunan','gelecek','bilinmez','yazılası','gördüğüm','akar','geçmiş','koşan']],
 ['Zarf-fiil',['okuyup','gelince','gülerek','baktıkça','sormadan','giderken','koşarak','görünce']]
];
const OGE=[
 ['Çocuklar <b>bahçede</b> top oynuyor.','Dolaylı tümleç','“Nerede oynuyor?”'],
 ['<b>Dün akşam</b> sinemaya gittik.','Zarf tümleci','“Ne zaman gittik?”'],
 ['Annem <b>kitabı</b> masaya koydu.','Nesne','“Neyi koydu?”'],
 ['<b>Kuşlar</b> sabah erkenden öttü.','Özne','“Öten ne?”'],
 ['Öğrenciler <b>sessizce</b> sınıfa girdi.','Zarf tümleci','“Nasıl girdi?”'],
 ['Babam <b>İzmir’den</b> yeni döndü.','Dolaylı tümleç','“Nereden döndü?”'],
 ['Kardeşim <b>bir mektup</b> yazdı.','Nesne','“Ne yazdı?”'],
 ['<b>Bütün sınıf</b> tiyatroya gitti.','Özne','“Giden kim?”'],
 ['Yağmur yağdığı için <b>maç</b> ertelendi.','Özne (sözde özne)','“Ertelenen ne?”'],
 ['Toplantı <b>saat üçte</b> başlayacak.','Zarf tümleci','“Ne zaman başlayacak?”']
];
const OGEL=['Özne','Nesne','Dolaylı tümleç','Zarf tümleci','Yüklem','Özne (sözde özne)'];
GEN.ekle({
 tr_buu:()=>{const d=P(UYMAZ);return S(d,sec(d,UYAN),'tr6',1,'Aşağıdaki sözcüklerden hangisi <b>büyük ünlü uyumuna uymaz</b>?',`“${d}” sözcüğünde kalın ve ince ünlüler bir arada bulunur.`)},
 tr_buu2:()=>{const d=P(UYAN);return S(d,sec(d,UYMAZ),'tr6',2,'Aşağıdaki sözcüklerden hangisi <b>büyük ünlü uyumuna uyar</b>?',`“${d}” sözcüğündeki ünlülerin hepsi ${BUU(d)&&[...d].some(c=>KALIN.includes(c))?'kalın':'ince'}dir.`)},
 tr_ses:()=>{const i=R(0,SES.length-1),o=SES[i];const d=P(o[1]);const yan=karis(SES.filter((_,j)=>j!==i)).slice(0,4).map(x=>P(x[1]));return S(d,yan,'tr6',2,`Aşağıdaki sözcüklerin hangisinde <b>${o[0].toLocaleLowerCase('tr')}</b> vardır?`,`“${d}” sözcüğünde ${o[0].toLocaleLowerCase('tr')} görülür.`)},
 tr_ses2:()=>{const i=R(0,SES.length-1),o=SES[i];const d=P(o[1]);return S(o[0],SES.filter((_,j)=>j!==i).map(x=>x[0]),'tr6',2,`“<b>${d}</b>” sözcüğünde hangi ses olayı vardır?`,`“${d}” sözcüğünde ${o[0].toLocaleLowerCase('tr')} vardır.`)},
 tr_ki:()=>{const y=P(KIY);const dg=karis(KI).slice(0,4).map(x=>x[0]);return S(y[0],dg,'tr7',3,'Aşağıdaki cümlelerin hangisinde <b>yazım yanlışı</b> vardır?',y[1])},
 tr_fim:()=>{const i=R(0,2),o=FIM[i];const d=P(o[1]);return S(o[0],['İsim-fiil','Sıfat-fiil','Zarf-fiil','Çekimli fiil','Birleşik fiil'].filter(x=>x!==o[0]),'tr13',2,`“<b>${d}</b>” sözcüğü hangi fiilimsi türüne örnektir?`,`“${d}” ${o[0].toLocaleLowerCase('tr')}dir.`)},
 tr_fim2:()=>{const i=R(0,2),o=FIM[i];const d=P(o[1]);const yan=FIM.filter((_,j)=>j!==i).flatMap(x=>karis(x[1]).slice(0,2));return S(d,yan,'tr13',2,`Aşağıdakilerden hangisi bir <b>${o[0].toLocaleLowerCase('tr')}</b>dir?`,`“${d}” ${o[0].toLocaleLowerCase('tr')} ekiyle oluşmuştur.`)},
 tr_oge:()=>{const o=P(OGE);return S(o[1],OGEL.filter(x=>x!==o[1]&&!(o[1].startsWith('Özne')&&x.startsWith('Özne'))),'tr14',2,`${o[0]}<br>Cümlede koyu yazılan bölüm hangi ögedir?`,`Yükleme ${o[2]} sorusu sorulur: ${o[1].toLocaleLowerCase('tr')}.`)}
});
})();
