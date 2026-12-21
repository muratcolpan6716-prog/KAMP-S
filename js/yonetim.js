// ===== KAMPÜS — giriş şifresi, roller, yönetici paneli ve favoriler (tamamen çevrim dışı; hiçbir veri gönderilmez) =====
'use strict';
// ---------- Roller: öğrenci (İstanbul1453) / yönetici (M.Ç.1453) — şifreler uygulamada açık metin olarak tutulmaz ----------
function sifreOzet(p){return hash('KAMPUS|'+p)+hash(p+'|1453|SUBAT')}
const ROL_OZET={'r54k6nuiz6x2':'admin','swzgzs1nqhe7z':'ogrenci','gthni9d0jllk':'ogrenci','p9cpr5evhs8o':'ogrenci'};
function rolKur(rol){D.rol=rol;if(AND&&AND.rolAyarla){try{AND.rolAyarla(rol)}catch(e){}}kaydet(true)}
EKRAN.giris={tamEkran:1,ustYok:1,baslik:()=>'KAMPÜS',ciz(e){
  e.innerHTML=`<div class="girisKutu"><div class="girisLogo">🏛️</div><h1>KAMPÜS</h1><p class="soluk">YKS ve okul yazılılarına hazırlık</p>
   <div class="kart"><label class="alan">Kurulum şifresi<input type="password" id="gSifre" autocomplete="off" placeholder="Şifreyi yaz"></label>
   <label class="satir kucuk"><input type="checkbox" id="gGoster"> Şifreyi göster</label>
   <button class="btn tam" id="gTamam" style="margin-top:10px">Giriş yap</button><p class="kucuk kirmiziY" id="gHata"></p>
   <p class="soluk kucuk">Şifreyi okulundan / öğretmeninden öğrenebilirsin. Doğru şifre girilmeden uygulama kullanılamaz.</p></div></div>`;
  let hata=0;const dene=()=>{const p=$('#gSifre').value.trim();const rol=ROL_OZET[sifreOzet(p)];
    if(!rol){hata++;$('#gHata').textContent='Şifre hatalı. Lütfen tekrar dene.'+(hata>=3?' (Büyük-küçük harf ve noktalara dikkat et.)':'');titret(80);return}
    rolKur(rol);toast(rol==='admin'?'🛡️ Yönetici olarak giriş yapıldı. Bütün özellikler açık.':'Şifre doğru. Şimdi gizlilik metinlerini onayla.');
    acilisYonlendir()};
  $('#gTamam').onclick=dene;$('#gSifre').onkeydown=ev=>{if(ev.key==='Enter')dene()};$('#gGoster').onchange=ev=>{$('#gSifre').type=ev.target.checked?'text':'password'};
  setTimeout(()=>{const x=$('#gSifre');if(x)x.focus()},100)}};


// ---------- Çevrim dışı çalışma: uygulamanın internet izni yoktur; mesaj, rapor ya da veri hiçbir yere gönderilmez ----------
function agVar(){return false}
function okunmamis(){return 0}
function rozetGuncelle(){const m=$('#menuBtn');if(m)m.dataset.rozet=''}
function mesajSaati(t){const d=new Date(t);return d.toLocaleDateString('tr-TR',{day:'numeric',month:'short',year:'numeric'})+' '+d.toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'})}
function yuzde(a,b){return b?Math.round(a/b*100):0}
// 2.5.0 öncesi sürümlerden kalan iletişim ve rapor kayıtlarını telefondan kalıcı olarak siler
function eskiVerileriTemizle(){let n=0;['gelen','mesajlar','giden','kalici','ogrenciler','seriKayit','seriBF','kvkkBasvurular','kvkkLog','engel','engelZ','sonRapor','sonKontrol','seriCakisma','cihazId','yenilikBekle_ag'].forEach(k=>{if(D[k]!==undefined){delete D[k];n++}});
  if(D.ayar&&'raporPaylas' in D.ayar){delete D.ayar.raporPaylas;n++}if(D.taslak){['kvkkB','duyuru'].forEach(k=>{if(D.taslak[k]!==undefined){delete D.taslak[k];n++}})}
  if(D.profil){['seriNo','seriOnay','tel','eposta','veliTel','ogretmen'].forEach(k=>{if(D.profil[k]!==undefined){delete D.profil[k];n++}})}
  try{Object.keys(localStorage).filter(k=>k.startsWith('derskocum_guncelleme_oncesi_yedek_')&&k.endsWith('_v24')).forEach(k=>localStorage.removeItem(k))}catch(e){}
  if(n)kaydet(true);rozetGuncelle()}

// ---------- YÖNETİCİ: Panel ----------
EKRAN.yonetim={baslik:()=>'Yönetim Paneli',ciz(e){if(D.rol!=='admin'){git('ana');return}
  e.innerHTML=`<div class="kart"><h3>🛡️ Yönetici hesabı</h3><p class="kucuk soluk">Bu uygulamada başarı kilitleri yok: bütün konular, aşamalar, seviyeler ve temalar açık. Öğrenciler “İstanbul1453”, sen “M.Ç.1453” şifresiyle kuruluyorsun.</p></div>
   <div class="kart"><label class="alan">Adın soyadın (sağ üstte alt alta görünür)<input type="text" id="yonAd" maxlength="60" value="${esc(D.profil.yonAd||'')}" placeholder="Örnek: Murat ÇOLPAN" autocomplete="off"></label></div>
   <button class="btn tam gozBtn" id="ogGoz">👁️ Öğrencinin Gözünden</button><p class="soluk kucuk" style="margin:4px 2px 12px">Uygulama öğrenci uygulamasına dönüşür: kilitler, seviyeler, temalar ve menü öğrencideki gibi olur. Üstteki “Yöneticiye dön” şeridiyle istediğin an geri dönersin.</p>
   <div class="izgara2"><button class="btn ikincil" onclick="git('icerik')">📚 İçerik raporu</button><button class="btn ikincil" onclick="git('kvkkBelge')">🔒 Gizlilik metinleri</button></div>
   <div class="kart kucuk"><h3>🔐 Veri ve güvenlik</h3><ul style="padding-left:18px;margin:0;line-height:1.6"><li>Uygulamanın <b>internet izni yoktur</b>; Android, uygulamanın internete bağlanmasına izin vermez.</li><li>Öğrencilerin hiçbir bilgisi, ilerlemesi ya da mesajı sana veya başka birine gönderilmez. Herkes kendi ilerlemesini yalnızca kendi telefonunda görür.</li><li>Kayıtlar telefonun uygulamaya ayrılmış korumalı alanında durur; diğer uygulamalar okuyamaz, bulut yedeğine de alınmaz.</li></ul></div>`;
  $('#ogGoz').onclick=()=>ogrenciGozu(true);$('#yonAd').oninput=ev=>{D.profil.yonAd=ev.target.value.trim();kaydet();ustGuncelle()}}};

// ---------- Öğrencinin gözünden ----------
function ogrenciGozu(ac){D.ogrenciGibi=!!ac;kaydet(true);temaUygula();gecmis=[];ustGuncelle();gozSeridi();git(ac?'ana':'yonetim');toast(ac?'Öğrencinin gözünden görüyorsun. Dönmek için üstteki şeride dokun.':'Yönetici görünümüne döndün.')}
function gozSeridi(){let s=$('#gozSerit');if(D.rol==='admin'&&D.ogrenciGibi){if(!s){s=document.createElement('button');s.id='gozSerit';s.onclick=()=>ogrenciGozu(false);document.body.appendChild(s)}s.innerHTML='👁️ Öğrencinin gözünden · <b>Yöneticiye dön</b>';document.body.classList.add('gozModu')}else{if(s)s.remove();document.body.classList.remove('gozModu')}}

// ---------- YÖNETİCİ: İçerik raporu ----------
EKRAN.icerik={sekme:'yonetim',baslik:()=>'İçerik Raporu',ciz(e){const k=Object.keys(KONU);const tam=k.filter(x=>konuAkis(x)==='tam'),ur=k.filter(x=>konuAkis(x)==='uretec');const nB=Object.values(BILGI).reduce((a,L)=>a+L.length,0);const sv={};HAVUZ.forEach(q=>sv[q.sv]=(sv[q.sv]||0)+1);
  e.innerHTML=`<div class="kart"><h3>📊 Uygulamadaki içerik</h3><div class="raporIzgara"><span>Toplam konu</span><b>${k.length}</b><span>Tam akışlı konu</span><b>${tam.length}</b><span>Üretilen sorulu konu</span><b>${ur.length}</b><span>Hazırlanıyor</span><b>${k.length-tam.length-ur.length}</b><span>Bilgi cümlesi</span><b>${tamsay(nB)}</b><span>Özel sınav sorusu</span><b>${HAVUZ.length}</b><span>Başarı Testi havuzu (seviye 4-7)</span><b>${HAVUZ.filter(q=>q.sv>=4&&q.sv<=7).length}</b><span>Üst Düzey Test havuzu (seviye 8-10)</span><b>${HAVUZ.filter(q=>q.sv>=8).length}</b><span>Konu özeti</span><b>${(window.OZET||[]).length}</b></div></div>
   <div class="kart"><h3>Konu başına</h3>${tam.map(x=>`<div class="satir arada kucuk" style="padding:3px 0;border-bottom:1px solid var(--cizgi)"><span>${esc(KONU[x].ad)}</span><b>${(BILGI[x]||[]).length} bilgi · ${HAVUZ.filter(q=>q.k===x).length} soru</b></div>`).join('')}</div>`}};

// ---------- FAVORİ BİLGİLERİM ----------
EKRAN.favoriler={baslik:()=>'Favori Bilgilerim',ciz(e,a){const ara=(a&&a.ara)||'';let L=D.favoriler||[];if(ara)L=L.filter(f=>normal(duz(f.soru+' '+f.cevap)).includes(normal(ara)));
  e.innerHTML=`<div class="kart kucuk"><b>⭐ Favori Bilgilerim</b><p class="soluk" style="margin:4px 0 8px">Etkinliklerde yıldıza dokunduğun sorular ve bilgiler burada toplanır.</p><input type="search" id="fvAra" placeholder="Favorilerde ara" value="${esc(ara)}"></div>
   ${L.length?L.map(f=>`<div class="kart kucuk"><div class="satir arada"><span class="cip">${esc(f.konu&&KONU[f.konu]?KONU[f.konu].ad:f.tur)}</span><button class="link kucuk" data-sil="${esc(f.id)}">★ Çıkar</button></div><div style="margin-top:6px">${f.soru}</div>${f.cevap?`<p>✅ <b>${f.cevap}</b></p>`:''}${f.aciklama?`<div class="cozum">${f.aciklama}</div>`:''}</div>`).join('')+`<button class="btn ikincil tam" id="fvPdf">🖨️ Favorilerimi yazdır / PDF</button>`:bosKart('⭐','Henüz favori yok','Bir sorunun ya da bilginin yanındaki ☆ işaretine dokunarak buraya ekleyebilirsin.')}`;
  $('#fvAra').onchange=()=>git('favoriler',{ara:$('#fvAra').value},true);
  $$('[data-sil]',e).forEach(b=>b.onclick=()=>{anlik();const i=D.favoriler.findIndex(f=>f.id===b.dataset.sil);const f=D.favoriler.splice(i,1)[0];kaydet();EKRAN.favoriler.ciz(e,a);toast('Favorilerden çıkarıldı.',()=>{D.favoriler.splice(i,0,f);kaydet();EKRAN.favoriler.ciz(e,a)})});
  $('#fvPdf')&&($('#fvPdf').onclick=()=>onizlemeAc('Favori Bilgilerim',[`<h1 style="font-size:20px">Favori Bilgilerim</h1>${L.map((f,i)=>`<div style="margin:10px 0;padding-bottom:8px;border-bottom:1px solid #ddd"><b>${i+1}.</b> ${f.soru}${f.cevap?`<br><b>Cevap:</b> ${f.cevap}`:''}${f.aciklama?`<br><small>${f.aciklama}</small>`:''}</div>`).join('')}`],'Favori Bilgilerim'))}};
