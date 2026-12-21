// ===== KAMPÜS — ekranlar: kurulum, ana sayfa, plan, dersler, konu =====
'use strict';
function sevRozet(no,kucuk){const s=SEVIYELER[no-1];return `<span class="svRozet${kucuk?' k':''}" style="background:${s.ana};color:${kontrastYazi(s.ana)}">${s.ikon} ${kucuk?no:('Seviye '+no+' · '+s.ad)}</span>`}
function bosKart(e,baslik,metin){return `<div class="bos"><div class="e">${e}</div><b>${baslik}</b><p class="soluk">${metin}</p></div>`}
const GUN_KISA=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'];
function sinifAd(s){return s==='Mezun'?'Mezun':s+'. sınıf'}
function alanBagla(kap,nesne,sonra){$$('[data-f]',kap).forEach(el=>{const f=el.dataset.f;const yaz=()=>{nesne[f]=el.type==='checkbox'?el.checked:el.value;kaydet();sonra&&sonra(f)};el.oninput=yaz;el.onchange=yaz})}
function asamaRozet(k){const akis=konuAkis(k);if(akis==='yok')return '<span class="cip">⏳ Hazırlanıyor</span>';const s=konuDurum(k);return `<span class="cip asama-${s.asama}">${ASAMA_IKON[s.asama]} ${ASAMA_AD[s.asama]}</span>`}

// ---------- İLK KURULUM SİHİRBAZI ----------
const KURULUM_ADIM=['Kayıt bilgileri','Hedef puan türü','Sınavlar','Çalışma saatleri','Hazır'];
function profilFormu(p,bolum){
  if(bolum===0)return kayitFormu(p);
  if(bolum===1)return `<div class="alan"><b class="kucuk">YKS’de hedeflediğin puan türü *</b><div class="secimIzgara">${Object.entries(PUAN_TURLERI).map(([k,v])=>`<label class="secimKart${p.puanTuru===k?' secili':''}"><input type="radio" name="pt" data-f="puanTuru" value="${k}" ${p.puanTuru===k?'checked':''}><b>${esc(v.ad)}</b><small class="soluk">${Object.keys(v.ayt).map(d=>DERS[d]?DERS[d].ad:d).join(', ')||'TYT dersleri'}</small></label>`).join('')}</div></div>
   <p class="soluk kucuk">Çalışma planın ve seviye sistemin bu puan türündeki bütün konulara göre hazırlanır. İstediğin zaman “Bilgilerim ve Bölümüm” ekranından değiştirebilirsin.</p>`;
  if(bolum===2)return `<div class="alan"><b class="kucuk">Hangi sınavlara hazırlanıyorsun?</b><div class="secimIzgara">${SINAVLAR.map(s=>`<label class="secimKart${p.sinavlar.includes(s[0])?' secili':''}"><input type="checkbox" data-sinav="${s[0]}" ${p.sinavlar.includes(s[0])?'checked':''}><b>${esc(s[1])}</b><small class="soluk">${s[2]?new Date(sinavTarihi(s[0])).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'}):'Tarih okuluna / kuruma göre'}</small></label>`).join('')}</div></div>
   <label class="alan">Diploma notu (ortalama, isteğe bağlı)<input type="number" step="0.01" min="50" max="100" data-f="diploma" value="${esc(p.diploma)}" placeholder="Örnek: 87,50"></label><p class="soluk kucuk">Diploma notun, hedeflerindeki yerleştirme puanı tahminine OBP katkısı olarak eklenir.</p>`;
  return ''}
function sinavBagla(kap,p){$$('[data-sinav]',kap).forEach(c=>c.onchange=()=>{const k=c.dataset.sinav;p.sinavlar=p.sinavlar.filter(x=>x!==k);if(c.checked)p.sinavlar.push(k);c.closest('.secimKart').classList.toggle('secili',c.checked);kaydet()})}
function musaitFormu(){return `<div class="musaitTablo">${GUNLER.map((g,i)=>{const m=D.musait[i]||{bas:'17:00',dk:0};return `<div class="musaitSatir"><b>${g}</b><input type="time" data-mg="${i}" data-mk="bas" value="${esc(m.bas)}"><select data-mg="${i}" data-mk="dk">${[0,30,45,60,90,120,150,180,210,240,300,360].map(v=>`<option value="${v}" ${+m.dk===v?'selected':''}>${v?(v>=60?Math.floor(v/60)+' sa'+(v%60?' '+v%60+' dk':''):v+' dk'):'Bu gün çalışmayacağım'}</option>`).join('')}</select></div>`}).join('')}</div>
  <p class="soluk kucuk" id="musaitToplam"></p>`}
function musaitBagla(kap){const top=()=>{const t=Object.values(D.musait).reduce((a,m)=>a+(+m.dk||0),0);const e=$('#musaitToplam',kap);if(e)e.textContent='Haftalık toplam: '+Math.floor(t/60)+' saat '+(t%60?t%60+' dakika':'')+' · Plan 40 dakikalık çalışma ve 10 dakikalık mola bloklarıyla hazırlanır.'};
  $$('[data-mg]',kap).forEach(el=>{const f=()=>{const g=el.dataset.mg;D.musait[g]=D.musait[g]||{};D.musait[g][el.dataset.mk]=el.dataset.mk==='dk'?+el.value:el.value;kaydet();top()};el.onchange=f;el.oninput=f});top()}
EKRAN.kurulum={tamEkran:1,baslik:()=>'Hoş geldin',ciz(e){const p=D.profil;const a=Math.min(4,p.adim||0);
  const ust=`<div class="adimlar">${KURULUM_ADIM.map((x,i)=>`<span class="${i<a?'tamam':i===a?'su':''}">${i<a?'✓':i+1}</span>`).join('<i></i>')}</div><h2 style="margin:6px 0 2px">${esc(KURULUM_ADIM[a])}</h2>`;
  let ic='';
  if(a===0)ic=`<p class="soluk kucuk">KAMPÜS’e hoş geldin! Adını, telefonunu ya da e-postanı istemiyoruz. Yalnızca aşağıdaki bilgileri gir; yazdıkların kendiliğinden kaydedilir.</p><div id="kForm">`+profilFormu(p,0)+'</div>';
  if(a===1)ic=profilFormu(p,1);if(a===2)ic=profilFormu(p,2);
  if(a===3)ic=`<p class="soluk kucuk">Her gün ders çalışmaya ayırabileceğin süreyi ve başlama saatini seç. Gerçekçi ol; düzenli 2 saat, düzensiz 5 saatten daha verimlidir.</p>`+musaitFormu();
  if(a===4){const L=kapsamKonular();const ds=kapsamDersler();ic=`<div class="kart"><b>${esc(p.ad||'Öğrenci')}</b> · ${esc(sinifAd(p.sinif))} · ${esc(alanAd(p.okulAlan))}<br><span class="soluk kucuk">${esc(p.okul||'')} · ${esc([p.ilce,p.il].filter(Boolean).join(' / '))}</span><br><span class="cip iyi">${esc(PUAN_TURLERI[puanTuru()].ad)}</span></div>
   <div class="kart"><p>Bölümüne göre <b>${ds.length} ders</b> ve <b>${L.length} konu</b> senin yol haritanda. Bu konuları 15 seviyeye böldüm: her seviye için yaklaşık <b>${Math.ceil(L.length/15)} konu</b> başarıyla tamamlaman gerekiyor. Her 3 seviyede bir ⭐ kazanırsın; 15. seviyenin sonunda 5 yıldızın olur.</p>
   <p class="kucuk soluk">Her konuda sırasıyla: Doğru-Yanlış (20 bilgi, %70) → Sürükle-Bırak (15 kelime, %70) → Kart Çevirme (30 bilgi kartı) → Başarı Testi (25 soru, %70) → Üst Düzey Test (35 soru, %80). Başaramazsan sorular yenilenir; yanlışların ayrıca öğretilir.</p></div>`}
  e.innerHTML=`<div class="kurulum">${ust}<div class="kart">${ic}</div><div class="izgara2">${a>0?'<button class="btn cizgi" id="kGeri">‹ Geri</button>':'<span></span>'}<button class="btn" id="kIleri">${a===4?'🚀 Planımı oluştur':'Devam ›'}</button></div></div>`;
  alanBagla(e,p,f=>{if(f==='puanTuru'){$$('.secimKart',e).forEach(x=>x.classList.toggle('secili',x.querySelector('input').checked))}});if(a===0){const kf=$('#kForm');const yen=()=>{kf.innerHTML=profilFormu(p,0);kayitBagla(kf,p,yen)};kayitBagla(kf,p,yen)}sinavBagla(e,p);if(a===3)musaitBagla(e);
  $('#kGeri')&&($('#kGeri').onclick=()=>{p.adim=a-1;kaydet();EKRAN.kurulum.ciz(e)});
  $('#kIleri').onclick=()=>{if(a===0){const h=kayitHatasi(p,D.rol==='admin');if(h){toast(h);return}}
    if(a===1&&!p.puanTuru){toast('Hedeflediğin puan türünü seç.');return}
    if(a===3&&!Object.values(D.musait).some(m=>+m.dk>=25)){toast('En az bir gün için çalışma süresi seç.');return}
    if(a<4){p.adim=a+1;kaydet();EKRAN.kurulum.ciz(e);$('#ekran').scrollTop=0;return}
    p.ilk=false;p.adim=0;D.plan=null;planGuncel(true);kaydet(true);ustGuncelle();widgetGuncelle();git('ana');konfeti(120);toast('Planın hazır! İlk çalışman ana sayfada seni bekliyor.');if(D.goc)setTimeout(yenilikler,900)}}};

// ---------- ALAN SEÇİCİ (YKS / Okul Yazılıları) ----------
function alanSecici(){return `<div class="alanSec"><button data-alan="yks" class="${okulModu()?'':'aktif'}">🎓 YKS Hazırlık</button><button data-alan="okul" class="${okulModu()?'aktif':''}">🏫 Okul Yazılıları</button></div>`}
function alanSeciciBagla(e){$$('[data-alan]',e).forEach(b=>b.onclick=()=>{if((b.dataset.alan==='okul')!==okulModu()){titret(20);alanDegistir(b.dataset.alan)}})}
function yaziliOzetKart(){const y=yaklasanYazililar()[0];if(!y)return `<div class="kart aksiyon" onclick="git('yazililar')"><span class="em">📝</span><div><b>Yazılı tarihlerini ekle</b><small class="soluk">Yaklaşan yazılılarına göre planın o derslere ağırlık verir.</small></div></div>`;
  const g=Math.round((new Date(y.tarih)-new Date(gun()))/864e5);const L=(y.konular||[]).filter(k=>KONU[k]);const t=L.filter(k=>konuDurum(k).asama==='tamam').length;
  return `<div class="kart hedefMini" onclick="git('yazililar')"><b>📝 ${esc(DERS[y.ders]?DERS[y.ders].ad:'')} yazılısı · ${g?g+' gün kaldı':'bugün'}</b><p class="kucuk">${L.length?`Yazılı konularından ${t}/${L.length} tanesini başarıyla tamamladın.`:'Yazılı konularını seçersen plan önce onları çalıştırır.'}</p></div>`}
// ---------- ANA SAYFA ----------
function blokHtml(b,kisa){const D_=b.ders?DERS[b.ders]:null;const K=b.konu?KONU[b.konu]:null;const ikon=b.tur==='deneme'?'📝':b.tur==='yanlis'?'🔁':D_?D_.ikon:'📚';
  return `<div class="blok${b.ok?' bitti':''}${b.tel?' telafi':''}" data-blok="${b.id}"><button class="tik" data-tik="${b.id}" aria-label="Tamamlandı">${b.ok?'✓':''}</button><div class="orta"><b>${ikon} ${D_?esc(D_.ad):b.tur==='deneme'?'Deneme':b.tur==='yanlis'?'Yanlış tekrarı':'Çalışma'}${b.tel?' <span class="cip orta">Telafi</span>':''}</b><small>${K?esc(K.ad)+' · ':''}${esc(b.is)}</small></div><span class="saat">${esc(b.bas)}<small>${b.dk} dk</small></span></div>`}
function blokKare(b){const D_=b.ders?DERS[b.ders]:null;const K=b.konu?KONU[b.konu]:null;const ikon=b.tur==='deneme'?'📝':b.tur==='yanlis'?'🔁':D_?D_.ikon:'📚';
  return `<div class="planKare${b.ok?' bitti':''}${b.tel?' telafi':''}" data-blok="${b.id}" role="button" tabindex="0"><div class="pkUst"><span class="pkIkon">${ikon}</span><button class="tik" data-tik="${b.id}" aria-label="Tamamlandı olarak işaretle">${b.ok?'✓':''}</button></div><b class="pkDers">${D_?esc(D_.ad):b.tur==='deneme'?'Deneme':b.tur==='yanlis'?'Yanlış tekrarı':'Çalışma'}</b><small class="pkKonu">${K?esc(K.ad):esc(b.is)}</small><div class="pkAlt"><span>${esc(b.bas)}</span><span>${b.dk} dk</span></div>${b.tel?'<span class="cip orta pkTel">Telafi</span>':''}</div>`}
function blokBagla(kap,yenile){$$('[data-tik]',kap).forEach(t=>t.onclick=ev=>{ev.stopPropagation();const b=D.plan.bloklar.find(x=>x.id===t.dataset.tik);if(!b)return;anlik();b.ok=!b.ok;kaydet();if(b.ok){ses('dogru');titret(20)}yenile()});
  $$('[data-blok]',kap).forEach(el=>el.onclick=()=>{const b=D.plan.bloklar.find(x=>x.id===el.dataset.blok);if(!b)return;if(b.tur==='yanlis')git('yanlis');else if(b.tur==='deneme')git('denemeler');else if(b.konu)git('konu',{k:b.konu})})}
EKRAN.ana={baslik:()=>'KAMPÜS',ciz(e){planGuncel();const b=seviyeBilgi();const s=SEVIYELER[b.su-1];const p=D.profil;
  const oran=b.tam>=15?1:(b.C-b.onceki)/Math.max(1,b.sonraki-b.onceki);const koyuHero=!!s.koyu;
  const bugun=D.plan?D.plan.bloklar.filter(x=>x.gun===bugunIdx()):[];const po=planOzet();
  const hedef=D.hedefler[0];const hd=hedef?hedefDonut(hedef):null;const oneri=eksikOnerileri()[0];
  const devam=D.oturum&&D.oturum.ogeler?`<div class="kart aksiyon" id="devamEt"><span class="em">▶️</span><div><b>Kaldığın yerden devam et</b><small class="soluk">${esc(OTURUM_AD[D.oturum.tur])}${D.oturum.konu?' · '+esc(KONU[D.oturum.konu].ad):''} · ${D.oturum.i+1}/${D.oturum.ogeler.length}</small></div></div>`:'';
  e.innerHTML=alanSecici()+`<div class="hero" id="heroKart">
    <div class="satir arada"><div><small style="opacity:.85">Merhaba${p.ad&&!yoneticiMi()?' '+esc(String(p.ad).split(' ')[0]):''} · ${okulModu()?'Okul Yazılıları · '+okulSinif()+'. sınıf':'YKS Hazırlık'}</small><div class="buyuk">${s.ikon} Seviye ${s.no} · ${s.ad}</div></div>${(()=>{const sk=D.sonKonu&&KONU[D.sonKonu]&&kapsamda(D.sonKonu)?D.sonKonu:null;const yz=sk?Math.round(konuIlerleme(sk)*100):0;return `<div class="heroKonu" title="Çalıştığın konunun ilerlemesi">${halka(yz/100,'%'+yz,koyuHero?'#1a1405':'#fff',74)}<small>${sk?esc(KONU[sk].ad):'Konu seç'}</small></div>`})()}</div>
    <div class="satir arada" style="margin-top:8px">${yildizHtml(b.yildiz)}<small style="opacity:.9">${b.C}/${b.T} konu başarıyla tamamlandı${b.tam<15?' · sonraki seviye: '+(b.sonraki-b.C)+' konu':''}</small></div></div>
   ${devam}
   <div class="bolumBaslik satir arada"><span>📅 Bugünkü planın · ${GUNLER[bugunIdx()]}</span><button class="link kucuk" onclick="git('plan')">Haftalık plan ›</button></div>
   <div id="bugunListe" class="${bugun.length?'planIzgara':''}">${bugun.length?bugun.map(x=>blokKare(x)).join(''):`<div class="kart soluk kucuk">Bugün için çalışma saati girmedin. ${'<button class="link" onclick="git(\'musait\')">Çalışma saatlerimi düzenle</button>'}</div>`}</div>
   <div class="kart kucuk satir arada"><span>Bu haftanın ilerlemesi</span><b>%${po.y} · ${po.ok}/${po.t}</b></div><div class="ilerleme"><i style="width:${po.y}%"></i></div>
   ${okulModu()?yaziliOzetKart():hd?`<div class="kart hedefMini" onclick="git('hedefler')"><b>🎯 ${esc(hedef.uni||'')} · ${esc(hedef.bolum||'')}</b><p class="kucuk">${hd.m[0]}</p></div>`:`<div class="kart aksiyon" onclick="git('hedefler')"><span class="em">🎯</span><div><b>Hedefini belirle</b><small class="soluk">YÖK Atlas’tan istediğin bölümün son 5 yılını kaydet, netlerine göre dönüt al.</small></div></div>`}
   ${oneri?`<div class="kart kucuk">💡 ${oneri}</div>`:''}
   <div class="izgara2"><button class="btn ikincil" onclick="git('dersler')">📚 Derslerim</button><button class="btn ikincil" onclick="yanlisOturumu()">🔁 Yanlış tekrarı</button></div>
   <div class="kart aksiyon" onclick="git('yarisma')"><span class="em">🏆</span><div><b>Genel Kültür Yarışması</b><small class="soluk">25 soru, 3 joker. ${D.yarisma&&D.yarisma.enIyi?'En iyi skorun: '+tamsay(D.yarisma.enIyi)+' TL Oyun Parası':'Bilgini sına, eğlen.'}</small></div></div>`;
  blokBagla($('#bugunListe'),()=>EKRAN.ana.ciz(e));alanSeciciBagla(e);$('#devamEt')&&($('#devamEt').onclick=()=>git('oturum'));$('#heroKart').onclick=()=>git('gelisim',{sek:'seviye'})}};

// ---------- HAFTALIK PLAN ----------
function ozelDoldur(P){D.ozelPlan={};for(let g=0;g<7;g++){const m={};(P?P.bloklar.filter(b=>b.gun===g):[]).forEach(b=>{const k=b.tur==='deneme'?'deneme':b.ders;if(k)m[k]=(m[k]||0)+b.dk+10});D.ozelPlan[g]=Object.entries(m).map(([ders,dk])=>({ders,dk:Math.round(dk/10)*10}))}}
EKRAN.ozelPlan={sekme:'plan',baslik:()=>'Kendi Planım',ciz(e){if(!D.ozelPlan){ozelDoldur(D.plan);kaydet()}
  const dl=kapsamDersler();const sec=r=>`<select data-alan="ders"><option value="">Ders seç</option>${dl.map(d=>`<option value="${d.id}" ${r.ders===d.id?'selected':''}>${esc(d.ad)}</option>`).join('')}<option value="deneme" ${r.ders==='deneme'?'selected':''}>📝 Deneme sınavı</option></select>`;
  const U=ozelPlanUyari();
  e.innerHTML=`<div class="kart kucuk"><b>✍️ Kendi haftalık planın</b><p class="soluk" style="margin:4px 0 0">Her gün hangi derse kaç dakika çalışacağını yaz. Uygulama süreyi 40 dakikalık bloklara böler, araya 10 dakika mola koyar ve konuları sıradaki aşamaya göre yerleştirir. Değişiklikler yazarken kaydedilir.</p></div>
   ${GUN_AD.map((ad,g)=>{const L=D.ozelPlan[g]||[];const dk=L.reduce((a,r)=>a+(+r.dk||0),0);return `<div class="kart ozelGun"><div class="satir arada"><b>${ad}</b><small class="soluk">${dk} dk · ${new Set(L.filter(r=>r.ders).map(r=>r.ders)).size}/${GUN_DERS_SINIR(g)} ders</small></div>
     ${L.map((r,i)=>`<div class="ozelSatir" data-g="${g}" data-i="${i}">${sec(r)}<input type="number" data-alan="dk" min="0" max="600" step="10" value="${+r.dk||0}" aria-label="Dakika"><span class="soluk kucuk">dk</span><button class="ikon" data-sil aria-label="Satırı sil">🗑️</button></div>`).join('')}
     <button class="link kucuk" data-ekle="${g}">＋ Ders ekle</button></div>`}).join('')}
   <div class="kart"><h3>💡 Öneriler</h3><div id="opOneri">${U.map(x=>`<p class="kucuk">${x}</p>`).join('')||'<p class="soluk kucuk">Ders ekledikçe burada öneriler görünecek.</p>'}</div>
    <p class="soluk kucuk">Genel tavsiyeler: Zor dersi günün başına koy. Aynı gün iki sayısal ya da iki sözel dersi art arda koymak yerine karıştır. Haftada en az bir deneme çöz. Uykundan ve okul ödevlerinden çalma.</p></div>
   <div class="izgara2"><button class="btn cizgi" id="opOto">🤖 Otomatik öneriyle doldur</button><button class="btn" id="opUygula">✅ Planımı uygula</button></div>`;
  const oneriYenile=()=>{const L=ozelPlanUyari();$('#opOneri').innerHTML=L.map(x=>`<p class="kucuk">${x}</p>`).join('')};
  $$('.ozelSatir',e).forEach(s=>{const r=D.ozelPlan[s.dataset.g][+s.dataset.i];$$('[data-alan]',s).forEach(x=>{const f=()=>{r[x.dataset.alan]=x.dataset.alan==='dk'?+x.value:x.value;kaydet();if(x.tagName==='SELECT')EKRAN.ozelPlan.ciz(e);else oneriYenile()};x.onfocus=()=>anlik();x.oninput=x.tagName==='SELECT'?null:f;x.onchange=f});
    $('[data-sil]',s).onclick=()=>{anlik();D.ozelPlan[s.dataset.g].splice(+s.dataset.i,1);kaydet();EKRAN.ozelPlan.ciz(e)}});
  $$('[data-ekle]',e).forEach(b=>b.onclick=()=>{const g=+b.dataset.ekle;const L=D.ozelPlan[g]=D.ozelPlan[g]||[];if(new Set(L.map(r=>r.ders).filter(Boolean)).size>=GUN_DERS_SINIR(g))toast('Not: Bu gün için önerilen ders sınırına ulaştın.');anlik();L.unshift({ders:'',dk:40});kaydet();EKRAN.ozelPlan.ciz(e)});
  $('#opOto').onclick=()=>onay('Otomatik plan önerisi bu tabloya yazılsın mı? Geri Al ile dönebilirsin.',()=>{anlik();const eskiMod=D.planModu;D.planModu='otomatik';const P=planOlustur(null,0);D.planModu=eskiMod;ozelDoldur(P);kaydet();EKRAN.ozelPlan.ciz(e)},'Doldur');
  $('#opUygula').onclick=()=>{anlik();D.planModu='ozel';planGuncel(true);kaydet();toast('Kendi planın uygulandı.');git('plan')}}};
EKRAN.plan={baslik:()=>'Haftalık Planım',ciz(e,a){planGuncel();const g=a&&a.g!=null?a.g:bugunIdx();const P=D.plan;const po=planOzet();const ex=eksikOnerileri();
  const gunBlok=P.bloklar.filter(x=>x.gun===g);const bas=new Date(P.hafta);
  e.innerHTML=`<div class="kart"><div class="satir arada"><div><b>${new Date(P.hafta).toLocaleDateString('tr-TR',{day:'numeric',month:'long'})} haftası</b><br><small class="soluk">${okulModu()?'Okul yazılıları · '+okulSinif()+'. sınıf':esc(PUAN_TURLERI[puanTuru()].ad)+' · '+esc(sinifAd(D.profil.sinif))}</small></div>${halka(po.y/100,'%'+po.y,null,64)}</div></div>
   <div class="gunSekme">${GUNLER.map((x,i)=>{const d=new Date(bas);d.setDate(d.getDate()+i);const L=P.bloklar.filter(b=>b.gun===i);const ok=L.length&&L.every(b=>b.ok);return `<button data-g="${i}" class="${i===g?'aktif':''}${i===bugunIdx()?' bugun':''}"><small>${GUN_KISA[i]}</small><b>${d.getDate()}</b><i>${L.length?(ok?'✓':L.filter(b=>b.ok).length+'/'+L.length):'–'}</i></button>`}).join('')}</div>
   <div id="gunListe">${gunBlok.length?gunBlok.map(x=>blokHtml(x)).join(''):bosKart('🌙','Bu gün dinlenme günü','Çalışma saati girmediğin günler boş bırakılır.')}</div>
   ${ex.length?`<div class="kart"><h3>🛠️ Eksiklerin için öneriler</h3>${ex.map(x=>`<p class="kucuk">${x}</p>`).join('')}</div>`:''}
   <div class="kart"><div class="satir arada"><div><b>Plan türü</b><br><small class="soluk">${D.planModu==='ozel'?'Kendi planın: dersleri ve süreleri sen belirliyorsun.':'Otomatik: hafta içi en fazla 2 ders / 120 dk, hafta sonu en fazla 3 ders / 300 dk.'}</small></div><button class="btn cizgi" id="pMod" style="width:auto">${D.planModu==='ozel'?'⚙️ Otomatiğe dön':'✍️ Kendi planımı yap'}</button></div>${D.planModu==='ozel'?'<button class="btn ikincil tam" style="margin-top:8px" id="pOzelDuz">✏️ Kendi planımı düzenle</button>':''}</div>
   <div class="izgara2"><button class="btn cizgi" id="pYenile">🔄 Planı yeniden oluştur</button><button class="btn cizgi" onclick="git('musait')">🕒 Çalışma saatlerim</button></div>
   <button class="btn ikincil tam" style="margin-top:8px" id="pYazdir">🖨️ Haftalık planı yazdır / paylaş</button>
   <p class="soluk kucuk">Plan her pazartesi kendiliğinden yenilenir. Bir çalışmayı bitirdiğinde ✓ işaretle; konu aşamalarını tamamladığında işaret kendiliğinden konur. Tamamlanmayanlar sonraki haftaya telafi olarak eklenir.</p>`;
  $$('.gunSekme button',e).forEach(b=>b.onclick=()=>git('plan',{g:+b.dataset.g},true));
  blokBagla($('#gunListe'),()=>EKRAN.plan.ciz(e,{g}));
  $('#pMod').onclick=()=>{if(D.planModu==='ozel'){onay('Otomatik plana dönülsün mü? Kendi planın silinmez, sonra yeniden açabilirsin.',()=>{anlik();D.planModu='otomatik';planGuncel(true);kaydet();EKRAN.plan.ciz(e,{g})},'Otomatiğe dön')}else git('ozelPlan')};
  $('#pOzelDuz')&&($('#pOzelDuz').onclick=()=>git('ozelPlan'));
  $('#pYenile').onclick=()=>onay('Bu haftanın planı bölümüne ve güncel durumuna göre yeniden oluşturulsun mu? (İşaretlediklerin korunur.)',()=>{anlik();planGuncel(true);EKRAN.plan.ciz(e,{g});toast('Plan yenilendi.')},'Yenile');
  $('#pYazdir').onclick=()=>{const satirlar=GUNLER.map((x,i)=>{const L=P.bloklar.filter(b=>b.gun===i);return L.length?`<tr><td style="vertical-align:top"><b>${x}</b></td><td>${L.map(b=>`${b.ok?'☑':'☐'} ${esc(b.bas)} (${b.dk} dk) · ${b.ders?esc(DERS[b.ders].ad):b.tur==='deneme'?'Deneme':'Yanlış tekrarı'}${b.konu?' – '+esc(KONU[b.konu].ad):''}<br><small>${esc(b.is)}</small>`).join('<br>')}</td></tr>`:''}).join('');
    onizlemeAc('Haftalık Çalışma Planı',[`<h1 style="font-size:20px">Haftalık Çalışma Planı · ${new Date(P.hafta).toLocaleDateString('tr-TR')}</h1><table class="tablo" style="width:100%"><tr><th style="width:110px">Gün</th><th>Çalışmalar</th></tr>${satirlar}</table>`],'Haftalik Plan')}}};

// ---------- DERSLER ----------
EKRAN.dersler={baslik:()=>'Derslerim',ciz(e){const ds=kapsamDersler();
  e.innerHTML=alanSecici()+(okulModu()?`<div class="kart satir arada"><span>Yazılılarına hazırlandığın sınıf</span><select id="okSinif" style="width:auto">${[9,10,11,12].map(x=>`<option value="${x}" ${okulSinif()===x?'selected':''}>${x}. sınıf</option>`).join('')}</select></div>`:'')+`<p class="soluk kucuk" style="margin:0 2px 10px">${okulModu()?okulSinif()+'. sınıf okul yazılıları için dersler. Bu alandaki ilerlemen YKS alanından ayrı tutulur.':esc(PUAN_TURLERI[puanTuru()].ad)+' puan türüne göre dersler. Bir dersin konularını başarıyla geçtikçe seviye atlarsın.'}</p><div class="dersIzgara">${ds.map(d=>{const L=d.konular.filter(k=>kapsamda(k[0])).map(k=>k[0]);const t=L.filter(k=>konuDurum(k).asama==='tamam').length;const icerik=L.filter(k=>konuAkis(k)!=='yok').length;
   return `<button class="dersKart${icerik?'':' pasif'}" data-d="${d.id}" style="--dr:${d.renk}"><i>${d.ikon}</i><b>${esc(d.ad)}</b><small>${t}/${L.length} konu başarıldı${icerik?'':' · hazırlanıyor'}</small><span class="ilerleme"><i style="width:${L.length?t/L.length*100:0}%;background:${d.renk}"></i></span></button>`}).join('')}</div>`;
  $$('[data-d]',e).forEach(b=>b.onclick=()=>git('ders',{d:b.dataset.d}));alanSeciciBagla(e,()=>EKRAN.dersler.ciz(e));
  $('#okSinif')&&($('#okSinif').onchange=ev=>{anlik();D.profil.okulSinif=ev.target.value;planGuncel(true);kaydet();EKRAN.dersler.ciz(e);toast(ev.target.value+'. sınıf konularına göre planın güncellendi.')})}};
EKRAN.ders={sekme:'dersler',baslik:a=>DERS[a.d].ad,ciz(e,a){const d=a.d;const sek=a.s||'konu';const L=DERS[d].konular.filter(k=>kapsamda(k[0]));
  e.innerHTML=`<div class="sekmeler${d==='din'?' dinSekme':''}"><button data-s="konu" class="${sek==='konu'?'aktif':''}">📋 Konular</button><button data-s="yontem" class="${sek==='yontem'?'aktif':''}">🧠 Nasıl çalışmalı?</button>${d==='din'?`<span class="besmele" lang="ar" dir="rtl">${BESMELE}</span>`:''}</div>${dersSozHtml(d)}`+
   (sek==='konu'?`<div class="liste kart" style="padding:4px 12px">${L.map(k=>`<div class="oge konuSatir" data-k="${k[0]}"><div class="orta"><b>${esc(k[1])}</b><small class="soluk">${k[2]}. sınıf${okulModu()?' · okul yazılısı':' · '+(k[3]==='T'?'TYT':'AYT')}</small><span class="ilerleme ince"><i style="width:${konuIlerleme(k[0])*100}%"></i></span></div>${asamaRozet(k[0])}</div>`).join('')}</div>`:yontemHtml(d));
  $$('.sekmeler button',e).forEach(b=>b.onclick=()=>git('ders',{d,s:b.dataset.s},true));$$('[data-k]',e).forEach(x=>x.onclick=()=>git('konu',{k:x.dataset.k}))}};

// ---------- KONU (aşama yolu) ----------
EKRAN.konu={sekme:'dersler',baslik:a=>DERS[KONU[a.k].ders].ad,ciz(e,a){const k=a.k;const K=KONU[k];const akis=konuAkis(k);const ozet=(window.OZET||[]).some(o=>o[0]===k);
  if(akis==='yok'){e.innerHTML=`<div class="kart"><h3>${esc(K.ad)}</h3><small class="soluk">${K.sinif}. sınıf · ${esc(DERS[K.ders].ad)}</small></div>${bosKart('⏳','Bu konunun etkinlikleri hazırlanıyor','Kaynaklar geldikçe Doğru-Yanlış, Boşluk Doldurma, Sürükle-Bırak, Kart ve Başarı Testi etkinlikleri eklenecek. Şimdilik planındaki bu bloklarda ders kitabından konuyu çalış, özet çıkar ve MEB/OGM kazanım testlerini çöz.')}<button class="btn cizgi tam" onclick="git('birlikte')">🤝 Bu konunun önce gelmesini iste</button>`;return}
  const s=konuDurum(k);const A=ASAMALAR[akis];const su=A.indexOf(s.asama);const yon=yoneticiMi();
  const ACIKLAMA={dy:'20 bilgi: doğru mu yanlış mı? En az %70 ile Sürükle-Bırak açılır.',sur:'15 kelimeyi doğru boşluklara yerleştir. En az %70 ile Kart Çevirme açılır.',kart:'30 bilgi kartı: çevir ve oku. Hepsini çevirdiğinde Başarı Testi kendiliğinden açılır.',isinma:'15 soru, her seferinde yeni sayılarla. %70 ile Başarı Testi açılır.',komando:'25 zor, ayrıntı isteyen sınav sorusu. Cevap anında değerlendirilir. %70 ile Üst Düzey Test açılır.',bordo:'35 soruluk en zor test: 5 öncüllü, sıralama ve “kaç tanesi doğru” soruları. %80 ile konu başarıyla tamamlanır.',tamam:'Konu başarıyla tamamlandı; seviye ilerlemene sayılır.'};
  let yol='';A.forEach((ad,i)=>{const dur=i<su?'tamam':i===su?'su':'kilit';let ic=`<small class="soluk">${ACIKLAMA[ad]}</small>`;
    if(s.en[ad])ic+=`<small> · En iyi: %${s.en[ad]} · ${s.deneme[ad]} deneme</small>`;
    if(ad!=='tamam'&&(i===su||yon||(i<su)))ic+=`<button class="btn ${i===su?'':'cizgi '}tam" data-bas="${ad}" style="margin-top:8px">${ASAMA_IKON[ad]} ${i<su?'Tekrar çalış':ASAMA_AD[ad]+'’ne başla'}</button>`;
    yol+=`<div class="asamaAdim ${yon&&dur==='kilit'?'su':dur}"><span class="no">${dur==='tamam'?'✓':dur==='kilit'&&!yon?'🔒':ASAMA_IKON[ad]}</span><div class="orta"><b>${ASAMA_AD[ad]}</b>${ic}</div></div>`});
  e.innerHTML=`<div class="kart"><h3 style="margin-bottom:2px">${esc(K.ad)}</h3><small class="soluk">${K.sinif}. sınıf · ${esc(DERS[K.ders].ad)} · ${(BILGI[k]||[]).length?((BILGI[k]||[]).length+' bilgi · '+HAVUZ.filter(q=>q.k===k).length+' özel soru'):'her seferinde yeni üretilen sorular'}</small>
   <div class="satir arada" style="margin-top:8px"><div class="ilerleme" style="flex:1;margin:0"><i style="width:${konuIlerleme(k)*100}%"></i></div><b style="margin-left:8px">%${Math.round(konuIlerleme(k)*100)}</b></div></div>
   ${ozet?`<button class="btn ikincil tam" id="ozetAc" style="margin-bottom:10px">📖 Konu özetini oku</button>`:''}
   <div class="asamaYol">${yol}</div>`;
  $$('[data-bas]',e).forEach(b=>b.onclick=()=>oturumBaslat(b.dataset.bas,k));
  $('#ozetAc')&&($('#ozetAc').onclick=()=>git('ozet',{k}))}};
EKRAN.ozet={sekme:'dersler',baslik:()=>'Konu Özeti',ciz(e,a){const o=(window.OZET||[]).find(x=>x[0]===a.k);if(!o){e.innerHTML=bosKart('📖','Özet hazırlanıyor','');return}
  e.innerHTML=`<div class="kart"><h3>${esc(o[1])}</h3><ul class="ozetListe">${o[2].map(m=>`<li>${esc(m)}</li>`).join('')}</ul>${o[3]?`<div class="cozum">⚠️ <b>Dikkat:</b> ${esc(o[3])}</div>`:''}${(o[4]||[]).map(f=>`<figure class="ozetCizim">${f[0]}<figcaption>${esc(f[1]||'')}</figcaption></figure>`).join('')}</div>
   <div class="kart"><h3>🃏 Bu konunun anahtar bilgileri</h3><ul class="ozetListe">${(BILGI[a.k]||[]).map(b=>`<li>${b.on}<b>${esc(b.c)}</b>${b.son}</li>`).join('')}</ul></div>
   <div class="izgara2"><button class="btn" onclick="git('konu',{k:'${a.k}'})">Etkinliklere dön</button><button class="btn cizgi" id="oPdf">🖨️ Yazdır / PDF</button></div>`;
  $('#oPdf').onclick=()=>onizlemeAc('Konu Özeti',[`<h1 style="font-size:20px">${esc(o[1])}</h1><ul>${o[2].map(m=>`<li style="margin:6px 0">${esc(m)}</li>`).join('')}</ul>${o[3]?`<p><b>Dikkat:</b> ${esc(o[3])}</p>`:''}${(o[4]||[]).map(f=>`<div style="max-width:420px;margin:8px auto">${f[0]}<p style="text-align:center;font-size:11px">${esc(f[1]||'')}</p></div>`).join('')}<h2 style="font-size:16px">Anahtar bilgiler</h2><ul>${(BILGI[a.k]||[]).map(b=>`<li>${b.on}<b>${esc(b.c)}</b>${b.son}</li>`).join('')}</ul>`],'Konu Ozeti')}};
function yontemHtml(d){const Y=(window.YONTEM||{})[d]||[];const D_=DERS[d];const G=window.GENEL_YONTEM||[];
  return (Y.length?`<div class="kart"><h3>${D_.ikon} ${esc(D_.ad)} için öğrenme yöntemleri</h3>${Y.map((y,i)=>`<div class="yontem"><b>${i+1}. ${esc(y[0])}</b><p>${esc(y[1])}</p></div>`).join('')}</div>`:'')+
   `<div class="kart"><h3>🧠 Her ders için</h3>${G.map(y=>`<div class="yontem"><b>${esc(y[0])}</b><p>${esc(y[1])}</p></div>`).join('')}</div>`}

function dersSozHtml(d){const z=(window.DERS_SOZ||{})[d];if(!z)return '';return `<div class="dersSoz${d==='din'?' ayet':''}"><i>“${esc(z[0])}”</i><span>${d==='din'?'('+esc(z[1])+')':'— '+esc(z[1])}</span></div>`}
