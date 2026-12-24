// ===== KAMPÜS — kayıt bilgileri, gizlilik bildirimi (aydınlatma metni), kullanım koşulları =====
// Uygulama tamamen çevrim dışıdır: internet izni yoktur, hiçbir bilgi telefondan dışarı gönderilmez.
'use strict';
const KVKK_SURUM=3; // metinler değişirse artırılır; kullanıcıdan yeniden onay istenir
const KVKK_TARIH='21.12.2026';
const ALANLAR=[['SAY','Sayısal'],['EA','Eşit Ağırlık'],['SÖZ','Sözel'],['DİL','Yabancı Dil'],['IHL','İmam Hatip'],['MES','Meslek Lisesi'],['DIGER','Diğer']];
const ALAN_PT={SAY:'SAY',EA:'EA','SÖZ':'SÖZ','DİL':'DİL'};
function alanAd(k){const a=ALANLAR.find(x=>x[0]===k);return a?a[1]:(k||'')}
function trSirala(L){return L.slice().sort((a,b)=>a.localeCompare(b,'tr'))}

// ---------- Metinler ----------
function kvkkAydinlatmaHtml(){return `<h3>GİZLİLİK BİLDİRİMİ VE AYDINLATMA METNİ</h3>
<p class="kucuk soluk">Sürüm ${KVKK_SURUM} · ${KVKK_TARIH}</p>
<p>Bu metin, KAMPÜS uygulamasını kullananları 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) çerçevesinde bilgilendirmek için hazırlanmıştır.</p>
<h4>1. Kısaca</h4>
<p><b>KAMPÜS hiçbir kişisel veriyi toplamaz, saklamaz, hiçbir yere göndermez ve kimseyle paylaşmaz.</b> iPhone sürümü ilk açılışta ve güncellemelerde yalnız uygulama dosyalarını internetten indirir; yazdığın hiçbir şey gönderilmez. Dosyaların bulunduğu barındırma hizmeti (GitHub Pages), her internet sitesinde olduğu gibi IP adresi gibi standart erişim kayıtları tutabilir. Uygulamaya yazdığın her şey yalnızca senin telefonunda durur ve yalnızca sen görürsün.</p>
<h4>2. Uygulamayı hazırlayan</h4>
<p>Uygulamayı hazırlayan kişinin, okul yönetiminin, öğretmenlerin ya da herhangi bir kurum veya şirketin telefonundaki bilgilere erişimi yoktur. Bu bilgiler hiçbir şekilde onlara ulaşmaz.</p>
<h4>3. Telefonunda tutulan bilgiler</h4>
<ul><li>İstersen yazdığın adın (zorunlu değildir),</li>
<li>il, ilçe, okul, sınıf, alan ve hedef puan türü,</li>
<li>çalışma planın, konu ilerlemen, cevapların, yanlışların, notların, deneme netlerin, hedeflerin, favorilerin ve yarışma skorların,</li>
<li>tema ve hatırlatıcı gibi ayarların.</li></ul>
<p>Bu bilgiler yalnızca sana özel çalışma planı hazırlamak, ilerlemeni sana göstermek ve uygulamanın çalışması için telefonunda kullanılır. Kimlik numarası, telefon numarası, e-posta, adres, konum, fotoğraf, rehber ya da sağlık bilgisi gibi bilgiler istenmez.</p>
<h4>4. Bilgilerin korunması</h4>
<ul><li>Bilgiler, telefonunda, bu uygulamaya ayrılan tarayıcı deposunda tutulur; ana ekrandaki simgeyi silersen kayıtlar da silinir.</li>
<li>Uygulamada reklam, analiz, takip veya istatistik aracı yoktur.</li>
<li>Uygulama verileri telefonun bulut yedeğine alınmaz.</li>
<li>Uygulama internetten hiçbir şey indirmez; dışarıdan bir içerik yüklenmesi teknik olarak engellenmiştir.</li></ul>
<h4>5. Senin kontrolünde olanlar</h4>
<p>“Yedek Al”, “PDF”, “Resim” veya “Paylaş” düğmeleriyle kendin bir dosya oluşturursan o dosya senin seçtiğin yere kaydedilir ya da senin seçtiğin uygulamayla paylaşılır. Bu dosyaları nerede saklayacağına ve kiminle paylaşacağına sen karar verirsin; yedek dosyalarını başkalarıyla paylaşmamanı öneririz. Fotoğraf veya dosya eklediğinde yalnızca senin seçtiğin dosya uygulamaya alınır ve telefonunda kalır.</p>
<h4>6. Silme</h4>
<p>Bütün bilgilerini istediğin an <b>Menü → Gizlilik ve KVKK → Bütün kayıtlarımı sil</b> ile silebilirsin. Uygulamayı telefondan kaldırdığında da bütün kayıtlar telefondan silinir.</p>
<h4>7. Uygulamanın kullandığı izinler</h4>
<p>Bildirim (yalnızca senin açtığın günlük hatırlatıcı için), titreşim ve telefon yeniden açıldığında hatırlatıcının yeniden kurulması. Bu izinlerin hiçbiri bilgi göndermek için kullanılmaz.</p>
<h4>8. Hakların</h4>
<p>KVKK’nın 11. maddesinde sayılan haklarını her zaman kullanabilirsin. KAMPÜS hiçbir kişisel veriyi telefonun dışına çıkarmadığı için bilgilerin üzerinde tam kontrol sendedir: görmek, düzeltmek veya silmek için uygulamanın kendi ekranlarını kullanabilirsin. Sorun olduğunu düşünürsen Kişisel Verileri Koruma Kurulu’na başvurma hakkın saklıdır.</p>
<h4>9. 18 yaşından küçükler</h4>
<p>18 yaşından küçüksen bu metni velinle birlikte okumanı öneririz.</p>
<h4>10. Değişiklikler</h4>
<p>Bu metin değişirse uygulama yeni metni gösterir ve yeniden onayını ister.</p>`}
function kosullarHtml(){return `<h3>KULLANIM KOŞULLARI</h3>
<p class="kucuk soluk">Sürüm ${KVKK_SURUM} · ${KVKK_TARIH}</p>
<h4>1. Konu</h4>
<p>Bu koşullar, KAMPÜS uygulamasının kullanımına ilişkin kuralları belirler. Uygulama ücretsizdir, reklam içermez ve YKS ile okul yazılılarına hazırlığa yardımcı olmak amacıyla sunulur.</p>
<h4>2. Hizmetin niteliği</h4>
<ul><li>Uygulamadaki bilgi, soru, özet ve çalışma planları özgün olarak hazırlanmıştır; ÖSYM’nin veya Millî Eğitim Bakanlığı’nın resmî yayını değildir. Sınav kuralları, tarihleri ve taban puanlar için resmî duyurular esas alınmalıdır.</li>
<li>Uygulama belirli bir sınav sonucunu veya başarıyı garanti etmez. İçerikte hata görürsen kendi notlarına kaydedebilir ve öğretmenine iletebilirsin.</li>
<li><b>Genel Kültür Yarışması</b>ndaki para tutarları tamamen kurgusal oyun puanlarıdır; gerçek para, ödül veya değer taşımaz, hiçbir şekilde ödenmez ve başka bir şeye dönüştürülemez.</li></ul>
<h4>3. Kullanıcının yükümlülükleri</h4>
<ul><li>uygulamayı değiştirmeye, kopyalamaya veya tersine mühendislikle çözmeye çalışmamak,</li>
<li>uygulamaya başkalarının kişisel bilgilerini yazmamak.</li></ul>
<h4>4. Kayıtların sorumluluğu</h4>
<p>Çalışma kayıtların yalnızca telefonunda tutulur ve başka bir yerde kopyası yoktur. Telefon değişikliği, arıza veya uygulamanın silinmesi gibi durumlarda kaybolmaması için <b>Menü → Yedekleme</b> bölümünü kullanmanı öneririz.</p>
<h4>5. Fikrî mülkiyet</h4>
<p>Uygulamanın tasarımı, yazılımı ve özgün içerikleri uygulamayı hazırlayana aittir. İzinsiz çoğaltılamaz, satılamaz veya başka bir yerde yayımlanamaz. Kişisel çalışma amacıyla çıktı almak serbesttir.</p>
<h4>6. Sorumluluk</h4>
<p>Uygulama olduğu gibi sunulur. Kanunen sorumluluğun sınırlanamayacağı hâller (kast ve ağır ihmal) saklı kalmak üzere; cihaz arızası veya kullanıcının kendi işlemlerinden doğan veri kayıplarından sorumluluk kabul edilmez.</p>
<h4>7. Değişiklikler ve yürürlük</h4>
<p>Bu koşullar değişirse uygulama yeni sürümü gösterir ve yeniden onay ister. Koşullar, onay kutusunun işaretlenmesiyle yürürlüğe girer. Uyuşmazlıklarda Türk hukuku uygulanır.</p>`}

// ---------- Gizlilik onay ekranı (kurulumda zorunlu) ----------
EKRAN.gizlilik={tamEkran:1,ustYok:1,baslik:()=>'Gizlilik ve KVKK',ciz(e){const t=D.taslak.kvkk=D.taslak.kvkk||{};
  e.innerHTML=`<div class="girisKutu gizlilikKutu"><div class="girisLogo">🔒</div><h1 style="font-size:24px;line-height:30px">Gizlilik ve KVKK</h1>
   <div class="kart kucuk" style="text-align:left"><b>✔️ KAMPÜS bilgilerini internete göndermez.</b> Yazdığın hiçbir şey telefonundan dışarı gönderilmez; okul yönetimi de dahil kimse senin bilgilerini göremez.</div>
   <p class="soluk kucuk">Devam etmeden önce iki metni oku ve kutuları işaretle. İşaretlenmeden uygulama kullanılamaz.</p>
   <details class="kart metinKart" open><summary><b>📄 Gizlilik Bildirimi ve Aydınlatma Metni</b></summary><div class="hukukMetin">${kvkkAydinlatmaHtml()}</div></details>
   <label class="onayKutu"><input type="checkbox" data-k="ayd" ${t.ayd?'checked':''}><span><b>Gizlilik Bildirimi ve Aydınlatma Metni’ni okudum ve anladım.</b></span></label>
   <details class="kart metinKart"><summary><b>📄 Kullanım Koşulları</b></summary><div class="hukukMetin">${kosullarHtml()}</div></details>
   <label class="onayKutu"><input type="checkbox" data-k="kos" ${t.kos?'checked':''}><span><b>Kullanım Koşulları’nı okudum, kabul ediyorum.</b></span></label>
   <label class="onayKutu"><input type="checkbox" data-k="yas" ${t.yas?'checked':''}><span>18 yaşından büyüğüm <b>ya da</b> bu metinleri velimle birlikte okudum ve velim uygulamayı kullanmama izin veriyor.</span></label>
   <button class="btn tam" id="kvDevam" style="margin-top:12px">Onayla ve devam et</button>
   <button class="btn cizgi tam" id="kvRed" style="margin-top:8px">Kabul etmiyorum</button>
   <p class="kucuk soluk" id="kvNot" style="margin-top:8px"></p></div>`;
  const durum=()=>{const ok=t.ayd&&t.kos&&t.yas;$('#kvDevam').disabled=!ok;$('#kvNot').textContent=ok?'':'Devam etmek için üç kutuyu da işaretlemelisin.'};
  $$('[data-k]',e).forEach(c=>c.onchange=()=>{t[c.dataset.k]=c.checked;kaydet();durum()});durum();
  $('#kvRed').onclick=()=>modal(`<h2>Uygulama kullanılamıyor</h2><p>Metinleri onaylamadan KAMPÜS kullanılamaz. Fikrini değiştirirsen metinleri okuyup kutuları işaretleyebilirsin.</p><button class="btn tam" onclick="modalKapat()">Tamam</button>`);
  $('#kvDevam').onclick=()=>{if(!(t.ayd&&t.kos&&t.yas)){toast('Üç kutuyu da işaretlemelisin.');return}
    D.kvkk={s:KVKK_SURUM,tarih:Date.now()};D.taslak.kvkk=null;kaydet(true);acilisYonlendir()}}};
function kvkkTamam(){return !!(D.kvkk&&D.kvkk.s>=KVKK_SURUM)}
function kayitTamam(){return D.rol==='admin'||!!D.profil.okulAlan}
function surumTuru(){return window.KAMPUS_TUR||'ogrenci'}
// Sürüm türüne göre rol: özel sürüm her şeyi açar; öğrenci ve mağaza sürümlerinde öğrenci kuralları geçerlidir. Şifre sorulmaz.
function surumRolu(){const t=surumTuru();const r=t==='ozel'?'admin':'ogrenci';if(D.rol!==r){rolKur(r);if(r==='ogrenci')D.ogrenciGibi=false}}
function acilisYonlendir(){surumRolu();if(!D.rol){git('giris');return}if(!kvkkTamam()){git('gizlilik');return}
  if(D.profil.ilk){git('kurulum');return}if(!kayitTamam()){git('kayitGuncelle');return}planGuncel();git(yoneticiMi()?'odalar':'ana');if(D.yenilikBekle){D.yenilikBekle=0;kaydet();setTimeout(yenilikler,700)}}

// ---------- Kayıt formu: ad (isteğe bağlı), il, ilçe, okul, sınıf, alan — hepsi yalnızca telefonda kalır ----------
function kayitFormu(p){const iller=trSirala(Object.keys(window.ILLER||{}));const ilceler=p.il&&ILLER[p.il]?trSirala(ILLER[p.il]):[];
  return `<p class="kucuk" style="margin:0 0 8px"><span class="cip iyi">🔒 Yalnızca bu telefonda kalır</span></p>
   <label class="alan">Adın soyadın${yoneticiMi()?'':' (isteğe bağlı)'}<input type="text" data-k="ad" value="${esc((yoneticiMi()&&p.yonAd)||p.ad||'')}" maxlength="60" placeholder="Örnek: Ayşe Yılmaz" autocomplete="off"></label>
   <label class="alan">İl *<select data-k="il"><option value="">İl seç</option>${iller.map(x=>`<option ${p.il===x?'selected':''}>${esc(x)}</option>`).join('')}</select></label>
   <label class="alan">İlçe *<select data-k="ilce" ${ilceler.length?'':'disabled'}><option value="">${p.il?'İlçe seç':'Önce il seç'}</option>${ilceler.map(x=>`<option ${p.ilce===x?'selected':''}>${esc(x)}</option>`).join('')}</select></label>
   <label class="alan">Okul *<input type="text" data-k="okul" value="${esc(p.okul||'')}" maxlength="90" placeholder="Okulunun adı (ör. Atatürk Anadolu Lisesi)"></label>
   ${yoneticiMi()?'':`<div class="izgara2"><label class="alan">Sınıf *<select data-k="sinif">${['9','10','11','12','Mezun'].map(s=>`<option value="${s}" ${p.sinif===s?'selected':''}>${sinifAd(s)}</option>`).join('')}</select></label>
   <label class="alan">Alan *<select data-k="okulAlan"><option value="">Seç</option>${ALANLAR.map(([k,a])=>`<option value="${k}" ${p.okulAlan===k?'selected':''}>${a}</option>`).join('')}</select></label></div>`}
   <p class="kucuk soluk" style="margin:0">${yoneticiMi()?'Bu bilgiler raporların başlığında ve imza alanında görünür.':'Bu bilgiler sana uygun çalışma planını hazırlamak ve çıktılarında göstermek için kullanılır.'} Hiçbir yere gönderilmez.</p>`}
function kayitBagla(kap,p,sonra){
  $$('[data-k]',kap).forEach(el=>{const f=el.dataset.k;const yaz=()=>{let v=el.value;if(f==='ad')v=v.replace(/\s+/g,' ').slice(0,60);
    p[f]=v;if(f==='ad'&&yoneticiMi())p.yonAd=v.trim();if(f==='il'){p.ilce='';kaydet();sonra&&sonra('il');return}if(f==='okulAlan'&&ALAN_PT[v])p.puanTuru=ALAN_PT[v];kaydet()};el.oninput=yaz;el.onchange=yaz})}
function kayitHatasi(p,adminMi){if(adminMi)return '';if(!p.il)return 'İlini seç.';if(!p.ilce)return 'İlçeni seç.';if(!String(p.okul||'').trim())return 'Okulunun adını yaz.';if(!p.okulAlan)return 'Alanını seç.';return ''}
// Güncellemeyle gelen öğrenciler için tek adımlık kayıt
EKRAN.kayitGuncelle={tamEkran:1,ustYok:1,baslik:()=>'Kayıt bilgilerin',ciz(e){const p=D.profil;
  e.innerHTML=`<div class="girisKutu"><div class="girisLogo">🪪</div><h1 style="font-size:24px;line-height:30px">Kayıt bilgilerin</h1><p class="soluk kucuk">Aşağıdaki bilgileri kontrol et. <b>Bütün çalışma kayıtların korunuyor.</b></p>
   <div class="kart" id="kgForm">${kayitFormu(p)}</div><button class="btn tam" id="kgTamam">Kaydet ve devam et</button></div>`;
  const yenile=()=>{$('#kgForm').innerHTML=kayitFormu(p);kayitBagla($('#kgForm'),p,yenile)};kayitBagla($('#kgForm'),p,yenile);
  $('#kgTamam').onclick=()=>{const h=kayitHatasi(p,D.rol==='admin');if(h){toast(h);return}if(!kaydetBildir('Kayıt bilgilerin kaydedildi.'))return;acilisYonlendir()}}};

// ---------- Okuma ekranı ve bütün kayıtları silme ----------
EKRAN.kvkkBelge={baslik:()=>'Gizlilik ve KVKK',ciz(e){const k=D.kvkk;
  e.innerHTML=`<div class="kart"><h3>🔐 Bilgilerin yalnızca sende</h3><ul class="kucuk" style="padding-left:18px;margin:0;line-height:1.6"><li>Yalnız uygulama dosyaları internetten indirilir; hiçbir bilgin telefondan dışarı gönderilmez.</li><li>Reklam, takip ya da analiz aracı yok.</li><li>Kayıtların yalnız telefonundaki uygulama deposunda durur.</li></ul>
    ${D.rol!=='admin'&&k?`<p class="kucuk soluk" style="margin:8px 0 0">✔️ ${new Date(k.tarih).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'})} tarihinde sürüm ${k.s} metinleri onaylandı.</p>`:''}</div>
   <details class="kart metinKart" open><summary><b>📄 Gizlilik Bildirimi ve Aydınlatma Metni</b></summary><div class="hukukMetin">${kvkkAydinlatmaHtml()}</div></details>
   <details class="kart metinKart"><summary><b>📄 Kullanım Koşulları</b></summary><div class="hukukMetin">${kosullarHtml()}</div></details>
   <button class="btn cizgi tam" id="kbPdf">🖨️ Metinleri yazdır / PDF</button>
   <div class="kart" style="margin-top:12px"><h3>🗑️ Bütün kayıtlarımı sil</h3><p class="kucuk soluk">Bu telefondaki bütün KAMPÜS kayıtların (plan, ilerleme, notlar, denemeler, ayarlar) kalıcı olarak silinir ve uygulama ilk açılış hâline döner. Önce <b>Yedek Al</b> ile yedek alabilirsin.</p><button class="btn kirmizi tam" id="kbSil">Bütün kayıtlarımı sil</button></div>`;
  $('#kbPdf').onclick=()=>onizlemeAc('Gizlilik ve KVKK Metinleri',[`<div style="font-size:12px;line-height:1.5">${kvkkAydinlatmaHtml()}</div>`,`<div style="font-size:12px;line-height:1.5">${kosullarHtml()}</div>`],'KAMPUS Gizlilik Metinleri');
  $('#kbSil').onclick=()=>onay('Bütün KAMPÜS kayıtların bu telefondan kalıcı olarak silinsin mi? Bu işlem geri alınamaz.',()=>onay('Emin misin? Planın, ilerlemen, notların ve denemelerin silinecek.',()=>{tumKayitlariSil()},'Evet, hepsini sil'),'Sil')}};
function tumKayitlariSil(){let kalan=1;try{Object.keys(localStorage).filter(k=>k.startsWith('derskocum')||k.startsWith('kampus')).forEach(k=>localStorage.removeItem(k));kalan=Object.keys(localStorage).filter(k=>k.startsWith('derskocum')||k.startsWith('kampus')).length}catch(x){}
  let dosyaOk=true;if(AND&&AND.tumunuSil){try{const r=AND.tumunuSil();dosyaOk=(r===undefined||r===null||r===true||r==='tamam')}catch(x){dosyaOk=false}}
  if(kalan||!dosyaOk){toast('⚠️ Kayıtların bir kısmı silinemedi. Uygulamayı kapatıp tekrar deneyin.');return}
  window.__silindi=true;location.reload()}
