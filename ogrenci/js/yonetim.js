// ===== KAMPÜS — roller, öğretmen paneli ve favoriler (tamamen çevrim dışı; hiçbir veri gönderilmez) =====
'use strict';
// ---------- Roller: sürüm türüne göre kendiliğinden belirlenir; hiçbir aşamada şifre sorulmaz ----------
function rolKur(rol){D.rol=rol;if(AND&&AND.rolAyarla){try{AND.rolAyarla(rol)}catch(e){}}kaydet(true)}
EKRAN.giris={tamEkran:1,ustYok:1,baslik:()=>'KAMPÜS',ciz(e){e.innerHTML='';surumRolu();setTimeout(acilisYonlendir,0)}};


// ---------- Çevrim dışı çalışma: uygulamanın internet izni yoktur; mesaj, rapor ya da veri hiçbir yere gönderilmez ----------
function rozetGuncelle(){const m=$('#menuBtn');if(m)m.dataset.rozet=''}
// 2.5.0 öncesi sürümlerden kalan iletişim ve rapor kayıtlarını telefondan kalıcı olarak siler
function eskiVerileriTemizle(){let n=0;['gelen','mesajlar','giden','kalici','ogrenciler','seriKayit','seriBF','kvkkBasvurular','kvkkLog','engel','engelZ','sonRapor','sonKontrol','seriCakisma','cihazId','yenilikBekle_ag'].forEach(k=>{if(D[k]!==undefined){delete D[k];n++}});
  if(D.ayar&&'raporPaylas' in D.ayar){delete D.ayar.raporPaylas;n++}if(D.taslak){['kvkkB','duyuru'].forEach(k=>{if(D.taslak[k]!==undefined){delete D.taslak[k];n++}})}
  if(D.profil){['seriNo','seriOnay','tel','eposta','veliTel','ogretmen'].forEach(k=>{if(D.profil[k]!==undefined){delete D.profil[k];n++}})}
  try{Object.keys(localStorage).filter(k=>k.startsWith('derskocum_guncelleme_oncesi_yedek_')&&k.endsWith('_v24')).forEach(k=>localStorage.removeItem(k))}catch(e){}
  if(n)kaydet(true);rozetGuncelle()}

// ---------- ÖĞRETMEN: Panel ----------
EKRAN.yonetim={baslik:()=>'Öğretmen Paneli',ciz(e){if(D.rol!=='admin'){git('ana');return}
  const p=D.profil;
  e.innerHTML=`<div class="kart"><h3>🎓 Öğretmen bilgilerin</h3><label class="alan">Adın soyadın<input type="text" id="yonAd" maxlength="60" value="${esc(p.yonAd||p.ad||'')}" placeholder="Adın soyadın" autocomplete="off"></label><p class="kucuk soluk" style="margin:0">${esc([p.okul,p.ilce,p.il].filter(Boolean).join(' · ')||'Okul bilgisi girilmedi')} · <button class="link kucuk" onclick="git('profil')">Okul bilgilerini düzenle</button></p><p class="kucuk soluk" style="margin:6px 0 0">Adın ve okulun, öğrenci raporlarının başlığında ve imza alanında görünür.</p></div>
   <div class="panelIzgara">${[['kocluk','👥','Koçluk Sistemi','Öğrencilerini ekle, takip et, raporla'],['hedefler','🎯','YÖK Atlas','Taban puan ve başarı sırası'],['icerik','📚','İçerik raporu','Konu, kart ve soru sayıları'],['odalar','🚪','Odalar','YKS Hazırlık ve Okul Yazılıları'],['ayarlar','🎨','Tema ve ayarlar','20 tema rengi, yazı boyutu'],['yedek','💾','Yedekleme','Koçluk kayıtları da yedeğe girer']].map(x=>`<button class="panelKutu" data-pg="${x[0]}"><i>${x[1]}</i><b>${x[2]}</b><small>${x[3]}</small></button>`).join('')}</div>
   <button class="btn tam gozBtn" id="ogGoz">👁️ Öğrencinin Gözünden</button><p class="soluk kucuk" style="margin:4px 2px 12px">Uygulama öğrencinin gördüğü hâle gelir: kilitler, seviyeler, temalar ve menü öğrencideki gibi olur. Koçluk kayıtların bu görünümde gizlenir. Üstteki “Öğretmene dön” şeridiyle istediğin an geri dönersin.</p>
   <div class="kart kucuk"><h3>🔐 Veri ve güvenlik</h3><ul style="padding-left:18px;margin:0;line-height:1.6"><li>iPhone sürümü ilk açılışta ve güncellemelerde yalnız uygulama dosyalarını internetten indirir; yazdığın hiçbir şey gönderilmez. Dosyaların bulunduğu barındırma hizmeti (GitHub Pages), her internet sitesinde olduğu gibi IP adresi gibi standart erişim kayıtları tutabilir.</li><li>Koçluk bilgileri yalnız bu cihazda durur. Öğrencinin kendi KAMPÜS uygulamasıyla bağlantı kurulmaz; bilgileri sen girersin.</li><li>Yedek dosyası ve raporlar öğrenci bilgisi içerir; yalnız yetkili kişilerle paylaş.</li></ul><button class="link kucuk" onclick="git('kvkkBelge')">Gizlilik metinlerini aç</button></div>`;
  $$('[data-pg]',e).forEach(b=>b.onclick=()=>git(b.dataset.pg));
  $('#ogGoz').onclick=()=>ogrenciGozu(true);$('#yonAd').oninput=ev=>{D.profil.yonAd=D.profil.ad=ev.target.value.trim();kaydet();ustGuncelle()}}};

// ---------- Öğrencinin gözünden ----------
function ogrenciGozu(ac){D.ogrenciGibi=!!ac;kaydet(true);temaUygula();gecmis=[];ustGuncelle();gozSeridi();git(ac?'ana':'yonetim');toast(ac?'Öğrencinin gözünden görüyorsun. Dönmek için üstteki şeride dokun.':'Öğretmen görünümüne döndün.')}
function gozSeridi(){let s=$('#gozSerit');if(D.rol==='admin'&&D.ogrenciGibi){if(!s){s=document.createElement('button');s.id='gozSerit';s.onclick=()=>ogrenciGozu(false);document.body.appendChild(s)}s.innerHTML='👁️ Öğrencinin gözünden · <b>Öğretmene dön</b>';document.body.classList.add('gozModu')}else{if(s)s.remove();document.body.classList.remove('gozModu')}}

// ---------- ÖĞRETMEN: İçerik raporu ----------
EKRAN.icerik={sekme:'yonetim',baslik:()=>'İçerik Raporu',ciz(e){const k=Object.keys(KONU);const tam=k.filter(x=>konuAkis(x)==='tam'),ur=k.filter(x=>konuAkis(x)==='uretec');const nB=Object.values(BILGI).reduce((a,L)=>a+L.length,0);const sv={};HAVUZ.forEach(q=>sv[q.sv]=(sv[q.sv]||0)+1);
  e.innerHTML=`<div class="kart"><h3>📊 Uygulamadaki içerik</h3><div class="raporIzgara"><span>Toplam konu</span><b>${k.length}</b><span>Tam akışlı konu</span><b>${tam.length}</b><span>Üretilen sorulu konu</span><b>${ur.length}</b><span>Hazırlanıyor</span><b>${k.length-tam.length-ur.length}</b><span>Bilgi cümlesi</span><b>${tamsay(nB)}</b><span>Özel sınav sorusu</span><b>${HAVUZ.length}</b><span>Başarı Testi havuzu (seviye 4-7)</span><b>${HAVUZ.filter(q=>q.sv>=4&&q.sv<=7).length}</b><span>Üst Düzey Test havuzu (seviye 8-10)</span><b>${HAVUZ.filter(q=>q.sv>=8).length}</b><span>Konu özeti</span><b>${(window.OZET||[]).length}</b></div></div>
   <div class="kart"><h3>Konu başına</h3>${tam.map(x=>`<div class="satir arada kucuk" style="padding:3px 0;border-bottom:1px solid var(--cizgi)"><span>${esc(KONU[x].ad)}</span><b>${(BILGI[x]||[]).length} bilgi · ${HAVUZ.filter(q=>q.k===x).length} soru</b></div>`).join('')}</div>`}};

// ---------- FAVORİ BİLGİLERİM ----------
window._fSec=window._fSec||new Set();
EKRAN.favoriler={baslik:()=>'Favori Bilgilerim',ciz(e,a){a=a||{};const ara=a.ara||'';let L=D.favoriler||[];if(ara)L=L.filter(f=>normal(duz(f.soru+' '+f.cevap)).includes(normal(ara)));const S=window._fSec;[...S].forEach(id=>{if(!L.some(f=>f.id===id))S.delete(id)});const secMod=!!a.sec;
  e.innerHTML=`<div class="kart kucuk"><b>⭐ Favori Bilgilerim</b><p class="soluk" style="margin:4px 0 8px">Etkinliklerde yıldıza dokunduğun sorular ve bilgiler burada toplanır.</p><div class="satir" style="gap:8px"><input type="search" id="fvAra" placeholder="Favorilerde ara" value="${esc(ara)}" style="flex:1">${L.length?`<button class="btn cizgi kucuk" id="fvSecMod">${secMod?'✕ Kapat':'☑ Seç / toplu sil'}</button>`:''}</div></div>
   ${secMod&&L.length?`<div class="kart kucuk ySecBar" style="position:sticky;top:0;z-index:5"><div class="satir arada"><label class="satir" style="gap:6px"><input type="checkbox" id="fvTum" ${L.every(f=>S.has(f.id))?'checked':''}> Tümünü seç (${L.length})</label><b>${S.size} seçili</b></div><button class="btn kotuBtn tam" id="fvTopluSil" style="margin-top:8px" ${S.size?'':'disabled'}>🗑️ Seçilenleri favorilerden çıkar</button></div>`:''}
   ${L.length?L.map(f=>`<div class="kart kucuk yanlisKart${S.has(f.id)?' secili':''}" ${secMod?`data-fsec="${esc(f.id)}" style="cursor:pointer"`:''}><div class="satir arada">${secMod?`<input type="checkbox" ${S.has(f.id)?'checked':''} style="width:22px;height:22px">`:''}<span class="cip">${esc(f.konu&&KONU[f.konu]?KONU[f.konu].ad:f.tur)}</span>${secMod?'':`<button class="link kucuk" data-sil="${esc(f.id)}">★ Çıkar</button>`}</div><div style="margin-top:6px">${f.soru}</div>${f.cevap?`<p>✅ <b>${f.cevap}</b></p>`:''}${f.aciklama?`<div class="cozum">${f.aciklama}</div>`:''}</div>`).join('')+`<button class="btn ikincil tam" id="fvPdf">🖨️ Favorilerimi yazdır / PDF</button>`:bosKart('⭐','Henüz favori yok','Bir sorunun ya da bilginin yanındaki ☆ işaretine dokunarak buraya ekleyebilirsin.')}`;
  const yen=ek=>EKRAN.favoriler.ciz(e,Object.assign({},a,ek||{}));
  $('#fvAra').onchange=()=>{S.clear();git('favoriler',{ara:$('#fvAra').value},true)};
  $('#fvSecMod')&&($('#fvSecMod').onclick=()=>{S.clear();yen({sec:!secMod})});
  $$('[data-fsec]',e).forEach(k=>k.onclick=()=>{const id=k.dataset.fsec;S.has(id)?S.delete(id):S.add(id);yen()});
  $('#fvTum')&&($('#fvTum').onchange=ev=>{if(ev.target.checked)L.forEach(f=>S.add(f.id));else S.clear();yen()});
  $('#fvTopluSil')&&($('#fvTopluSil').onclick=()=>{if(!S.size)return;anlik();const n=S.size;const ids=[...S];D.favoriler=D.favoriler.filter(f=>!ids.includes(f.id));S.clear();kaydet();yen();toast(n+' favori çıkarıldı.',()=>{geriAl()})});
  $$('[data-sil]',e).forEach(b=>b.onclick=()=>{anlik();const i=D.favoriler.findIndex(f=>f.id===b.dataset.sil);const f=D.favoriler.splice(i,1)[0];kaydet();yen();toast('Favorilerden çıkarıldı.',()=>{D.favoriler.splice(i,0,f);kaydet();yen()})});
  $('#fvPdf')&&($('#fvPdf').onclick=()=>onizlemeAc('Favori Bilgilerim',[`<h1 style="font-size:20px">Favori Bilgilerim</h1>${L.map((f,i)=>`<div style="margin:10px 0;padding-bottom:8px;border-bottom:1px solid #ddd"><b>${i+1}.</b> ${f.soru}${f.cevap?`<br><b>Cevap:</b> ${f.cevap}`:''}${f.aciklama?`<br><small>${f.aciklama}</small>`:''}</div>`).join('')}`],'Favori Bilgilerim'))}};
