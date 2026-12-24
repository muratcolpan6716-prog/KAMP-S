// ===== KAMPÜS Öğretmen — kurulum, iki oda, 20 tema, gizlilik metni ekleri (yalnız öğretmen sürümünde çalışır) =====
'use strict';
const OG=surumTuru()==='ozel';
function ogAd(){return (D.profil.yonAd||D.profil.ad||'').trim()}
function odaHero(b){const o=okulModu();const ad=ogAd().split(' ')[0];return `<div class="odaHero" id="heroKart" role="button" tabindex="0"><i>${o?'🏫':'🎓'}</i><div class="orta"><small>Merhaba${ad?' '+esc(ad):''}</small><b>${o?'OKUL YAZILILARI':'YKS HAZIRLIK'}</b><small>${o?okulSinif()+'. sınıf':'TYT - AYT - YDT'} · ${b.T} konu</small></div><span>🚪 Oda değiştir</span></div>`}
function ogYenilikler(){return `<li><b>Öğretmen sürümü:</b> uygulama artık “Öğretmen” adıyla açılır; kurulumda sınıf, alan, puan türü ve çalışma saati sorulmaz.</li><li><b>İki oda:</b> girişte YKS Hazırlık ya da Okul Yazılıları odasını seçersin.</li><li><b>Koçluk Sistemi (sol menü):</b> öğrenci bilgileri, denemeler, yazılılar, görevler, görüşmeler, çalışma ve konu takibi, hedef bölüm, ayrıntılı rapor.</li><li><b>20 tema rengi</b> yuvarlak düğmelerle seçilir.</li>`}

if(OG){
// ---------- 20 tema: 11 ortak tema + öğretmen sürümüne 9 renk ----------
(()=>{const T=TEMALAR['okul-mavisi'];
 const ek=(id,ad,primary,surface,sunken,bar,soft,line,strong,ink,muted)=>{TEMALAR[id]=Object.assign({},T,{ad,ek:1,sv:0,primary,focus:primary,surface,'surface-sunken':sunken,bar,'on-bar':ink,'primary-soft':soft,line,'line-strong':strong,ink,'ink-muted':muted})};
 ek('yakut','Yakut Kırmızısı','#a81c2e','#fcf6f6','#f5eaeb','#efe4e5','#fae3e6','#e0cdcf','#8c787a','#2c1a1c','#5f4a4d');
 ek('mercan','Mercan','#b0452a','#fdf7f4','#f7ebe5','#f1e5df','#fbe5dc','#e4d2c9','#8f7c73','#2e1d16','#62504a');
 ek('hardal','Hardal','#7a6000','#fbf9f1','#f3eedb','#ebe6d3','#f6eec9','#dcd4b8','#857d62','#28230f','#585136');
 ek('zeytin','Zeytin Yeşili','#566414','#f8f9f2','#eef0e0','#e6e8d9','#ecf1cf','#d3d8bd','#7d8367','#22260f','#535939');
 ek('zumrut','Zümrüt','#04704f','#f3faf7','#e5f2ec','#dfeae5','#d6f2e6','#c2d9cf','#6f887d','#12271f','#475d54');
 ek('petrol','Petrol Mavisi','#0c5a73','#f4f8fa','#e6eef2','#e0e7eb','#dbeef6','#c4d3da','#6f838c','#13252d','#495b64');
 ek('safir','Safir','#2f3fb0','#f6f7fd','#eaecf8','#e4e6f1','#e2e6fb','#cbd0e6','#777d97','#191d35','#4e536e');
 ek('fusya','Fuşya','#a3216f','#fcf6fa','#f6e9f1','#efe3ea','#fbe1ef','#e2cdd9','#8c7883','#2c1724','#604a57');
 ek('kahve','Kahve','#6f4426','#faf7f4','#f1eae4','#e9e2dc','#f3e6dc','#d9ccc1','#857669','#291d14','#594a3e')})();

// ---------- Kurulum: sınıf, alan, puan türü ve çalışma saati sorulmaz ----------
const ogKurulumEski=EKRAN.kurulum.ciz;
EKRAN.kurulum.ciz=function(e){if(!OG)return ogKurulumEski.call(this,e);const p=D.profil;const a=Math.min(1,p.adim||0);const AD=['Öğretmen bilgileri','Hazır'];
  const ust=`<div class="adimlar">${AD.map((x,i)=>`<span class="${i<a?'tamam':i===a?'su':''}">${i<a?'✓':i+1}</span>`).join('<i></i>')}</div><h2 style="margin:6px 0 2px">${AD[a]}</h2>`;
  const ic=a===0?`<p class="soluk kucuk">Hoş geldin öğretmenim! Yalnızca aşağıdaki bilgileri gir; yazdıkların kendiliğinden kaydedilir. İstersen boş bırakıp sonra Öğretmen Paneli’nden doldurabilirsin.</p><div id="kForm">${kayitFormu(p)}</div>`
   :`<ul class="kurulumList"><li>🎓 <b>YKS Hazırlık</b> ve 🏫 <b>Okul Yazılıları</b> iki ayrı oda. Bütün dersler, konular ve testler açık.</li><li>👥 <b>Koçluk Sistemi</b> sol menüde: öğrencilerini ekle, denemelerini, görevlerini ve görüşmelerini izle, ayrıntılı rapor al.</li><li>🎯 <b>YÖK Atlas</b>: şehir, üniversite ve bölümü seçince son 3 yılın taban puanı ve sıralaması gelir.</li><li>👁️ <b>Öğrencinin Gözünden</b>: öğrencinin ne gördüğünü Öğretmen Paneli’nden görebilirsin.</li></ul>`;
  e.innerHTML=`<div class="kurulum">${ust}<div class="kart">${ic}</div><div class="izgara2">${a?'<button class="btn cizgi" id="kGeri">‹ Geri</button>':'<span></span>'}<button class="btn" id="kIleri">${a?'🚀 Başla':'Devam ›'}</button></div></div>`;
  if(!a){const kf=$('#kForm');const yen=()=>{kf.innerHTML=kayitFormu(p);kayitBagla(kf,p,yen)};kayitBagla(kf,p,yen)}
  $('#kGeri')&&($('#kGeri').onclick=()=>{p.adim=0;kaydet();EKRAN.kurulum.ciz(e)});
  $('#kIleri').onclick=()=>{if(!a){p.adim=1;kaydet();EKRAN.kurulum.ciz(e);$('#ekran').scrollTop=0;return}
    p.ilk=false;p.adim=0;p.unvan='Öğretmen';D.plan=null;planGuncel(true);kaydet(true);ustGuncelle();widgetGuncelle();gecmis=[];git('odalar',null,true);if(D.goc)setTimeout(yenilikler,900)}};

// ---------- İki oda ----------
EKRAN.odalar={tamEkran:1,ustYok:1,baslik:()=>'KAMPÜS',ciz(e){if(!yoneticiMi()){git('ana',null,true);return}
  e.innerHTML=`<div class="odalar"><header><b>KAMPÜS</b><small>${ogAd()?'Hoş geldin, '+esc(ogAd()):'Öğretmen'}</small></header>
   <button class="oda yks" data-oda="yks"><i>🎓</i><b>YKS HAZIRLIK</b><span>TYT - AYT - YDT</span></button>
   <button class="oda okul" data-oda="okul"><i>🏫</i><b>OKUL YAZILILARI</b><span>9 - 10 - 11 - 12. sınıf</span></button></div>`;
  $$('[data-oda]',e).forEach(b=>b.onclick=()=>{titret(20);const o=b.dataset.oda;gecmis=[];if((o==='okul')!==okulModu())alanDegistir(o);else git('ana',null,true)})}};

// ---------- Çıktılar: imza alanında öğretmen, varsa öğrenci ----------
const ogImzaEski=imzaAlani;
imzaAlani=function(){if(!yoneticiMi())return ogImzaEski();const o=window._kcImza;
  return `<div style="margin-top:32px;display:flex;justify-content:space-between;font-size:13px"><div>${o?`<b>Öğrenci</b><br>${esc(o)}<br><br>İmza: ..................`:''}</div><div style="text-align:right"><b>Öğretmen</b><br>${esc(ogAd())}<br><br>İmza: ..................</div></div>`};

// ---------- Gizlilik: öğretmen öğrenci bilgisi girdiği için metinlere ek bölüm ----------
const ogAydEski=kvkkAydinlatmaHtml,ogKosEski=kosullarHtml;
kvkkAydinlatmaHtml=function(){return ogAydEski().replace('Uygulamaya yazdığın her şey yalnızca senin telefonunda durur ve yalnızca sen görürsün.','Uygulamaya yazdığın her şey yalnızca senin cihazında durur ve yalnızca sen görürsün.')+`<h4>11. Koçluk Sistemi (öğretmen sürümü)</h4>
<p>Koçluk Sistemi’ne öğrencilerinle ilgili ad, sınıf, okul, veli ve iletişim bilgisi, sınav sonucu, görev, görüşme notu gibi bilgiler yazabilirsin. Bu bilgiler de yalnızca bu cihazda tutulur; uygulamayı hazırlayana, okula ya da öğrencinin kendi uygulamasına gönderilmez.</p>
<ul><li>Öğrenci bilgilerini hangi amaçla ve hangi izinle tuttuğundan <b>sen</b> sorumlusun. Yalnız koçluk için gereken bilgiyi yaz; 18 yaşından küçük öğrencilerde velinin bilgisi ve onayıyla çalış.</li>
<li>Sağlık, inanç, aile sorunu gibi özel nitelikli bilgileri yazmamanı öneririz.</li>
<li>Cihazına ekran kilidi koy; yedek dosyalarını ve raporları yalnız yetkili kişilerle paylaş.</li>
<li>Koçluğu biten öğrencinin kaydını Koçluk Sistemi’nden silebilirsin. Geri Al seçeneği uygulama kapanınca biter; daha önce aldığın yedek dosyalarında kayıt durmaya devam eder.</li></ul>`};
kosullarHtml=function(){return ogKosEski().replace('uygulamaya başkalarının kişisel bilgilerini yazmamak.','Koçluk Sistemi’ne öğrenci bilgisi yazarken KVKK’ya ve okulunun kurallarına uymak; Koçluk Sistemi dışında başkalarının kişisel bilgilerini yazmamak.')};
// Metin değiştiği için onay bir kez yenilenir
const ogKvkkEski=kvkkTamam;kvkkTamam=function(){return ogKvkkEski()&&!!D.kvkk.og};
const ogGizEski=EKRAN.gizlilik.ciz;
EKRAN.gizlilik.ciz=function(e){ogGizEski.call(this,e);const y=$('[data-k="yas"]',e);if(y){const t=D.taslak.kvkk;const s=y.closest('label').querySelector('span');s.innerHTML='<b>Öğretmenim.</b> Koçluk Sistemi’ne yazacağım öğrenci bilgilerini izinli ve yalnız koçluk amacıyla kullanacağım.'}
  const b=$('#kvDevam',e),f=b.onclick;b.onclick=ev=>{D.ogOnay=Date.now();f.call(b,ev);}};
const ogYonEski=acilisYonlendir;
acilisYonlendir=function(){if(D.kvkk&&D.ogOnay&&!D.kvkk.og){D.kvkk.og=D.ogOnay;kaydet(true)}ogYonEski()};

// ---------- Okunurluk: çubuk rengi temayla çakışırsa seçili sekme ve kayıt yazısı çubuğun yazı rengini alır ----------
const ogTemaEski=temaUygula;
temaUygula=function(){ogTemaEski();const r=document.documentElement.style,t=aktifTema(),bar=D.ayar.bar||t.bar;const L=h=>{const c=String(h).replace('#','');const f=i=>{const v=parseInt(c.substr(i,2),16)/255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(0)+.7152*f(2)+.0722*f(4)};const k=(a,b)=>{const x=L(a),y=L(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
  const y=D.ayar.bar?kontrastYazi(bar):t['on-bar'];r.setProperty('--bar-aktif',k(t.primary,bar)>=4.5?t.primary:y);r.setProperty('--bar-soluk',k(t['ink-muted'],bar)>=4.5?t['ink-muted']:y);document.body.classList.toggle('ogretmen',yoneticiMi());document.body.classList.toggle('odaOkul',yoneticiMi()&&okulModu())};

// ---------- Ayarlar: 20 tema, orta boy yuvarlak düğmeler ----------
const ogAyarEski=EKRAN.ayarlar.ciz;
EKRAN.ayarlar.ciz=function(e){ogAyarEski.call(this,e);if(!yoneticiMi())return;const A=D.ayar;const k=$('.temaIzgara',e).closest('.kart');
  k.innerHTML=`<h3>🎨 Tema rengi</h3><p class="soluk kucuk">20 renkten birine dokun; hemen uygulanır ve kalıcı olur.</p><div class="temaYuvar">${Object.entries(TEMALAR).map(([id,t])=>`<button data-ty="${id}" class="${A.tema===id?'secili':''}" aria-label="${esc(t.ad)}" aria-pressed="${A.tema===id}"><i style="background:linear-gradient(135deg,${t.primary} 0 62%,${t.surface} 62%);border-color:${t.koyu?t.surface:t['line-strong']}">${A.tema===id?`<em style="color:${t['on-primary']}">✓</em>`:''}</i><small>${esc(t.ad)}</small></button>`).join('')}</div>`;
  $$('[data-ty]',k).forEach(b=>b.onclick=()=>{anlik();A.tema=b.dataset.ty;kaydet();temaUygula();EKRAN.ayarlar.ciz(e)})};
}
