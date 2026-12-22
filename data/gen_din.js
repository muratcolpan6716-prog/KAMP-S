// Din Kültürü soru üreticileri: eşleştirme tablolarından her seferinde yeni soru kurar. Bu uygulama için özgün olarak yazılmıştır.
(function(){if(!window.GENH||!window.GEN)return;const {P,S}=GENH;
const kar=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// [konu, tablo adı (soru kalıbı), [[sol, sağ], ...]]
const T=[
['d2','melek','Hangi melek “#” ile görevlidir?',[['Cebrail','vahyi peygamberlere iletmek'],['Mikail','tabiat olaylarını düzenlemek'],['İsrafil','sûra üflemek'],['Azrail','can almak'],['Kirâmen Kâtibîn','amelleri yazmak'],['Münker ve Nekir','kabirde sorgulamak']]],
['d2','kitap','Peygamberi “#” olan kitap hangisidir?',[['Tevrat','Hz. Musa'],['Zebur','Hz. Davud'],['İncil','Hz. İsa'],['Kur’an-ı Kerim','Hz. Muhammed']]],
['d2','sifat','Peygamberlerin hangi sıfatı “#” anlamına gelir?',[['Sıdk','doğru sözlülük'],['Emanet','güvenilirlik'],['Fetanet','üstün akıl ve zekâ'],['İsmet','günahtan korunmuşluk'],['Tebliğ','ilahî mesajı eksiksiz iletme']]],
['d3','ibadet','Aşağıdaki ibadetlerden hangisi “#” bir ibadettir?',[['Namaz','bedenî'],['Oruç','bedenî'],['Zekât','malî'],['Fitre','malî'],['Kurban','malî'],['Hac','hem malî hem bedenî']]],
['d6','delil','Allah’ın varlığına dair hangi delil “#” düşüncesine dayanır?',[['Kozmolojik delil','her şeyin bir ilk sebebi olması'],['Teleolojik delil','evrendeki düzen ve amaç'],['Ontolojik delil','mükemmel varlık kavramı'],['Dinî tecrübe delili','insanın iç dünyasında Allah’ı hissetmesi']]],
['d6','allahsifat','Allah’ın hangi sıfatı “#” anlamına gelir?',[['Kıdem','başlangıcının olmaması'],['Beka','sonunun olmaması'],['Vahdaniyet','bir olması'],['Muhalefetün lil-havadis','yaratılmışlara benzememesi'],['Kıyam bi-nefsihi','hiçbir şeye muhtaç olmaması'],['Semi','her şeyi işitmesi'],['Basar','her şeyi görmesi'],['Tekvin','yaratması'],['Kelam','konuşması'],['İlim','her şeyi bilmesi']]],
['d6','esma','Esmâ-i Hüsnâ’dan hangisi “#” anlamına gelir?',[['Rahman','dünyada bütün varlıklara merhamet eden'],['Gaffar','günahları çokça bağışlayan'],['Rezzak','rızık veren'],['Adl','mutlak adaletli olan'],['Halık','yoktan yaratan'],['Alîm','her şeyi bilen'],['Vedud','kullarını seven']]],
['d7','gorev','Hz. Muhammed’in hangi görevi “#” anlamına gelir?',[['Tebliğ','vahyi insanlara duyurmak'],['Tebyin','Kur’an’ı açıklamak'],['Teşri','hüküm koymak'],['Temsil','Kur’an’ı yaşayarak örnek olmak']]],
['d7','eser','Hz. Muhammed sevgisini yansıtan hangi tür “#” anlatır?',[['Hilye','onun görünüşünü ve ahlakını'],['Kaside-i Bürde','ona duyulan sevgiyi Arapça ünlü bir kasideyle'],['Naat','onu öven şiirle sevgiyi'],['Mevlid','onun doğumunu'],['Siyer','onun hayatını bilimsel olarak']]],
['d8','mezhep','Kurucusu “#” olarak kabul edilen mezhep hangisidir?',[['Maturidilik','Ebu Mansur el-Maturidi'],['Eşarilik','Ebu’l-Hasan el-Eşari'],['Hanefilik','Ebu Hanife'],['Malikilik','Malik bin Enes'],['Şafiilik','İmam Şafii'],['Hanbelilik','Ahmed bin Hanbel'],['Caferilik','Cafer es-Sadık']]],
['d9','kavram','Hangi kavram “#” anlamına gelir?',[['Hidayet','doğru yola iletilme'],['Dalalet','doğru yoldan sapma'],['İhsan','Allah’ı görüyormuşçasına yaşama'],['Tevekkül','çabadan sonra Allah’a güvenme'],['Salih amel','imana dayalı iyi iş'],['Şükür','nimeti bilip yerinde kullanma'],['Gaflet','hayatın amacını unutma'],['Zulüm','bir şeyi yerli yerine koymama']]],
['d11','ahiret','Ahiret hâllerinden hangisi “#” anlamına gelir?',[['Ba’s','yeniden diriliş'],['Haşir','hesap için toplanma'],['Mizan','amellerin tartılması'],['Sırat','cehennem üzerindeki yol'],['Şefaat','Allah’ın izniyle af dileme'],['Berzah','ölümden kıyamete kadar süren hayat']]],
['d13','kader','Hangi kavram “#” anlamına gelir?',[['Kader','Allah’ın her şeyi ezelde takdir etmesi'],['Kaza','takdir edilenin zamanı gelince gerçekleşmesi'],['Ecel','ölüm vakti'],['Rızık','canlılara verilen her türlü nimet'],['Cüzî irade','insanın seçme gücü'],['Küllî irade','Allah’ın sınırsız iradesi']]],
['d10','sahsiyet','“#” adlı eser hangi şahsiyete aittir?',[['Ahmed Yesevi','Divan-ı Hikmet'],['Hacı Bektaş Veli','Makâlât'],['Mevlana','Mesnevî'],['Yunus Emre','Risaletü’n-Nushiyye'],['Süleyman Çelebi','Vesîletü’n-Necât (Mevlid)'],['Elmalılı Hamdi Yazır','Hak Dini Kur’an Dili']]],
['d16','yol','Kurucusu “#” olarak bilinen tasavvufi yol hangisidir?',[['Yesevilik','Ahmed Yesevi'],['Kadirilik','Abdulkadir Geylani'],['Nakşibendilik','Bahaeddin Nakşibend'],['Rifailik','Ahmed er-Rifai'],['Bayramilik','Hacı Bayram Veli'],['Mevlevilik','Mevlana (Sultan Veled kurumsallaştırdı)']]],
['d12','dinmetin','Kutsal metni “#” olan din hangisidir?',[['Yahudilik','Tanah'],['Hristiyanlık','Kitab-ı Mukaddes'],['Hinduizm','Vedalar'],['Budizm','Tripitaka'],['Konfüçyanizm','Analektler']]],
['d12','dinkavram','“#” kavramı hangi dine aittir?',[['Yahudilik','Şabat'],['Hristiyanlık','teslis'],['Hinduizm','samsara'],['Budizm','nirvana'],['Konfüçyanizm','atalara saygı ve aile ahlakı']]],
['d14','bilgin','Aşağıdaki bilginlerden hangisi “#” alanındaki çalışmalarıyla tanınır?',[['İbn Sina','tıp'],['Harezmi','cebir'],['İbn Heysem','optik'],['Uluğ Bey','astronomi'],['Farabi','ilimlerin sınıflandırılması ve felsefe'],['Biruni','astronomi ve kültür tarihi']]],
['d15','izm','“#” şeklinde tanımlanan görüş hangisidir?',[['Teizm','yaratıcının evreni yönettiğine ve vahiy gönderdiğine inanma'],['Deizm','yaratıcıyı kabul edip vahyi reddetme'],['Ateizm','Tanrı’nın varlığını reddetme'],['Agnostisizm','Tanrı’nın bilinemeyeceğini savunma'],['Materyalizm','her şeyin maddeden ibaret olduğunu savunma'],['Pozitivizm','yalnız deneysel bilgiyi geçerli sayma'],['Nihilizm','bütün değerleri reddetme']]]
];
window.DIN_TABLO=T;
const G={};
T.forEach(([k,ad,kal,L])=>{
 const sagUniq=[...new Set(L.map(x=>x[1]))];
 G[`din_${k}_${ad}_sol`]=()=>{const x=P(L);const yan=kar(L.filter(y=>y[1]!==x[1]).map(y=>y[0]));if(yan.length<4)return null;return S(x[0],yan.slice(0,4),k,1,kal.replace('#',x[1]),`<b>${x[0]}</b>: ${x[1]}.`)};
 G[`din_${k}_${ad}_sag`]=()=>{const x=P(L);const yan=kar(sagUniq.filter(y=>y!==x[1]));if(yan.length<4)return null;return S(x[1],yan.slice(0,4),k,1,`<b>${x[0]}</b> ile ilgili olarak aşağıdakilerden hangisi doğrudur?`,`${x[0]} → <b>${x[1]}</b>.`)};
 G[`din_${k}_${ad}_yanlis`]=()=>{if(L.length<5)return null;const s=kar(L).slice(0,5);const i=Math.floor(Math.random()*5);const b=s[(i+1)%5];if(b[1]===s[i][1])return null;const yanlis=`${s[i][0]} – ${b[1]}`;const dog=s.filter((_,j)=>j!==i).map(y=>`${y[0]} – ${y[1]}`);return S(yanlis,dog,k,2,'Aşağıdaki eşleştirmelerden hangisi <u>yanlıştır</u>?',`${s[i][0]} → ${s[i][1]} olmalıdır; “${b[1]}” ${b[0]} ile ilgilidir.`)};
});
// Ahiret sırası
G.din_d11_sira=()=>{const s=['Kıyamet','Ba’s (diriliş)','Haşir (toplanma)','Mizan (tartı)','Sırat'];const sec=kar([0,1,2,3,4]).slice(0,3).sort((a,b)=>a-b);const no=['I','II','III'];const goster=kar(sec);const dogru=sec.map(v=>no[goster.indexOf(v)]).join(' – ');const tum=['I – II – III','I – III – II','II – I – III','II – III – I','III – I – II','III – II – I'];
 return S(dogru,tum.filter(t=>t!==dogru),'d11',2,goster.map((v,i)=>`${no[i]}. ${s[v]}`).join('<br>')+'<br>İslam inancına göre bu ahiret hâllerinin gerçekleşme sırası aşağıdakilerin hangisinde doğru verilmiştir?',`Sıra: ${s.join(' → ')}.`)};
GEN.ekle(G);
})();
