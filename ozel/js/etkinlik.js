// Etkinlikler: süreli eşleştirme, zaman şeridi (yüzyıla yerleştirme) ve 4 kartı sıraya dizme. İsteğe bağlıdır; konu aşamalarını etkilemez.
(function(){
const st=document.createElement('style');st.textContent=`
.etkUst{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}
.etkSure{font-weight:700;font-variant-numeric:tabular-nums;padding:4px 10px;border-radius:99px;background:var(--yumusak,#eef2ff)}
.etkSure.az{background:#fee2e2;color:#b91c1c}
.esIzgara{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.esKol{display:flex;flex-direction:column;gap:8px}
.esBtn{min-height:52px;padding:8px 10px;border-radius:12px;border:2px solid var(--cizgi,#d1d5db);background:var(--kart,#fff);color:inherit;font:inherit;font-size:14px;line-height:1.25;text-align:left;cursor:pointer;transition:transform .12s}
.esBtn.sec{border-color:#2563eb;background:#dbeafe}
.esBtn.tamam{border-color:#16a34a;background:#dcfce7;opacity:.75;cursor:default}
.esBtn.hata{border-color:#dc2626;background:#fee2e2;animation:etkSalla .3s}
.esSag .esBtn{text-align:center;font-weight:600}
@keyframes etkSalla{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
.srKart{display:flex;align-items:center;gap:10px;min-height:56px;padding:10px 12px;margin-bottom:8px;border-radius:12px;border:2px solid var(--cizgi,#d1d5db);background:var(--kart,#fff);cursor:pointer;font-size:15px}
.srNo{flex:0 0 32px;height:32px;border-radius:50%;display:grid;place-items:center;font-weight:800;background:#e5e7eb;color:#374151}
.srKart.dolu .srNo{background:#2563eb;color:#fff}
.srKart.dogru{border-color:#16a34a;background:#dcfce7}.srKart.dogru .srNo{background:#16a34a}
.srKart.yanlis{border-color:#dc2626;background:#fee2e2}.srKart.yanlis .srNo{background:#dc2626}
.srAlt{font-size:12px;opacity:.8;margin-top:2px}
.tekrarHalka{border:2px solid #fecaca}
.esAciklama{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;margin-bottom:8px;border-radius:12px;border:2px solid var(--cizgi,#d1d5db);background:var(--kart,#fff);cursor:pointer;font-size:14.5px;line-height:1.35}
.esAciklama.sec{border-color:#2563eb;background:#dbeafe}.esAciklama.tamam{border-color:#16a34a;background:#f0fdf4;cursor:default}.esAciklama.hata{border-color:#dc2626;animation:etkSalla .3s}
.esNo{flex:0 0 26px;height:26px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:13px;background:#e5e7eb}
.esAciklama.tamam .esNo{background:#16a34a;color:#fff}
.esCevap{font-weight:700;color:#15803d;margin-top:4px}.esCevap.kacti{color:#b91c1c}
.esCipler{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 4px;position:sticky;bottom:0;background:var(--zemin,#f8fafc);padding:8px 0}
.esCip{padding:9px 12px;border-radius:99px;border:2px solid #93c5fd;background:#eff6ff;color:#1e3a8a;font:inherit;font-size:14px;font-weight:600;cursor:pointer}
.esCip.tamam{display:none}.esCip.hata{border-color:#dc2626;background:#fee2e2;animation:etkSalla .3s}`;document.head.appendChild(st);

const kar=a=>karistir(a);
const kisalt=(t,n)=>t.length>n?t.slice(0,n-1)+'…':t;
const RM=n=>{const t=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];let o='';for(const [v,s] of t)while(n>=v){o+=s;n-=v}return o};
// Benzersiz sol ve sağ değerlerle n çift seç
function ciftSec(L,n){const out=[],sl=new Set(),sg=new Set();for(const x of kar(L)){if(sl.has(x[0])||sg.has(x[1]))continue;sl.add(x[0]);sg.add(x[1]);out.push(x);if(out.length===n)break}return out}
const ders=k=>KONU[k]&&KONU[k].ders;

// ---- Eşleştirme kaynakları: solda 1-3 cümlelik olay/açıklama, sağda ona ait kavram, kişi, savaş, eser vb. ----
function esleKaynak(k){const d=ders(k);const L=[];
 (window.TBILGI||[]).filter(x=>x[0]===k).forEach(x=>{const m=x[1].match(/\[\[([^\]]+)\]\]/);if(!m)return;const cev=m[1].replace(/<[^>]+>/g,'').trim();
  if(/^[−\-]?\d/.test(cev)||/yüzyıl|yılında|tarihinde/i.test(cev)||cev.length>38)return; // yıl/sayı karşılıkları alınmaz
  const cum=x[1].replace(/\[\[[^\]]+\]\]/,'……').replace(/<[^>]+>/g,'').trim();if(cum.length<35||cum.length>210)return;L.push([cum,cev])});
 if(d==='din'&&window.DIN_TABLO)window.DIN_TABLO.filter(t=>t[0]===k).forEach(t=>t[3].forEach(([kav,ac])=>{if(ac.length>=12)L.push([ac.charAt(0).toLocaleUpperCase('tr')+ac.slice(1)+'.',kav])}));
 const n=L.length>=7&&Math.random()<.35?7:6;let s=ciftSec(L,n);if(s.length<5)return null;return {baslik:'Açıklamayı ait olduğu kavramla eşleştir',ciftler:s}}
// Zaman şeridi: olayı yüzyılına yerleştir (yalnız Tarih)
function seritKaynak(k){if(ders(k)!=='tar'||!window.TARIH_OLAY)return null;const O=window.TARIH_OLAY;const kon=O.filter(x=>x[0]===k);if(!kon.length)return null;const orta=kon[0][2];
 const L=O.filter(x=>Math.abs(x[2]-orta)<500).map(x=>[x[1],RM(Math.ceil(x[2]/100))+'. yy',Math.ceil(x[2]/100)]);const s=ciftSec(L,5);if(s.length<4)return null;s.sort((a,b)=>a[2]-b[2]);return {baslik:'Olayı yüzyılına yerleştir',ciftler:s.map(x=>[x[0],x[1]]),serit:1}}
// ---- Sıralama kaynakları ----
const SIRA=[
['c12','Jeolojik zamanları eskiden yeniye sırala',['I. Jeolojik Zaman (Paleozoik)','II. Jeolojik Zaman (Mezozoik)','III. Jeolojik Zaman (Tersiyer)','IV. Jeolojik Zaman (Kuaterner)']],
['c12','Dünya’nın katmanlarını yüzeyden merkeze doğru sırala',['Yer kabuğu','Manto','Dış çekirdek','İç çekirdek']],
['c6','Atmosfer katmanlarını yerden yukarıya doğru sırala',['Troposfer','Stratosfer','Mezosfer','Termosfer']],
['c4','Ölçekleri büyükten küçüğe sırala',['1/10.000','1/100.000','1/1.000.000','1/10.000.000']],
['c19','Nüfus piramidi tiplerini doğum oranının yüksekten düşüğe doğru sırala',['Tabanı çok geniş, üçgen biçimli piramit','Tabanı geniş, gövdesi daralan piramit','Tabanı ile gövdesi yakın genişlikte piramit','Tabanı gövdesinden dar piramit']],
['d11','Ahiret hâllerini gerçekleşme sırasına göre diz',['Kıyamet','Ba’s (diriliş)','Haşir (toplanma)','Mizan (tartı)','Sırat']],
['d16','Tasavvufun tarihî dönemlerini sırala',['Zühd dönemi','Tasavvuf dönemi','Tarikat dönemi']],
['d13','Bir öğrencinin sınava hazırlığını, tevekkül anlayışına uygun sırala',['Hedef belirler','Plan yapar ve düzenli çalışır','Sınava girer, elinden geleni yapar','Sonucu Allah’a bırakır, tevekkül eder']],
['d10','Türk-İslam tarihindeki gelişmeleri eskiden yeniye sırala',['Talas Savaşı (751)','Karahanlıların İslam’ı kabulü (X. yy)','Malazgirt Zaferi (1071)','Elmalılı Hamdi Yazır’ın tefsiri (XX. yy)']],
['e15','Gazelin beyitlerini baştan sona doğru sırala',['Matla (ilk beyit)','Hüsn-i matla (ikinci beyit)','Ara beyitler','Makta (son beyit)']]];
const EDB_DONEM={e11:[1,'Geçiş Dönemi'],e16:[2,'Divan edebiyatı'],e17:[3,'Tanzimat'],e20:[4,'Servetifünun'],e21:[5,'Millî Edebiyat'],e22:[6,'Cumhuriyet (1923-1960)'],e23:[6,'Cumhuriyet (1923-1960)'],e25:[6,'Cumhuriyet (1923-1960)'],e29:[6,'Cumhuriyet (1923-1960)'],e18:[6,'Cumhuriyet (1923-1960)'],e28:[7,'1960 sonrası']};
function siraKaynak(k){const d=ders(k);
 if(d==='tar'&&window.TARIH_OLAY){const O=window.TARIH_OLAY;const kon=O.filter(x=>x[0]===k);if(kon.length){const orta=kon[0][2];const L=ciftSec(O.filter(x=>Math.abs(x[2]-orta)<250).map(x=>[x[1],x[2]]),4);if(L.length===4){L.sort((a,b)=>a[1]-b[1]);return {baslik:'Olayları eskiden yeniye sırala',dogru:L.map(x=>x[0]),alt:L.map(x=>String(x[1]))}}}}
 if(d==='edb'&&window.EDB_ESER&&EDB_DONEM[k]){const E=window.EDB_ESER.filter(x=>EDB_DONEM[x[2]]);const by={};kar(E).forEach(x=>{const i=EDB_DONEM[x[2]][0];if(!by[i])by[i]=x});const secim=kar(Object.keys(by)).slice(0,4).map(Number).sort((a,b)=>a-b);if(secim.length===4){const L=secim.map(i=>by[i]);return {baslik:'Eserleri ait oldukları döneme göre eskiden yeniye sırala',dogru:L.map(x=>`${x[0]} (${x[1]})`),alt:L.map(x=>EDB_DONEM[x[2]][1])}}}
 const S=SIRA.filter(x=>x[0]===k);if(S.length){const s=S[Math.floor(Math.random()*S.length)];let L=s[2].map((t,i)=>[t,i]);if(L.length>4){const sec=kar(L).slice(0,4).sort((a,b)=>a[1]-b[1]);L=sec}return {baslik:s[1],dogru:L.map(x=>x[0]),alt:null}}
 return null}
window.etkinlikVar=k=>({esle:!!esleKaynak(k),serit:!!seritKaynak(k),sirala:!!siraKaynak(k)});
function kayit(k,tur,deger){D.etk=D.etk||{};const r=D.etk[k]=D.etk[k]||{};r[tur]=r[tur]||{n:0};r[tur].n++;if(deger!=null&&(r[tur].enIyi==null||deger<r[tur].enIyi))r[tur].enIyi=deger;kaydet()}

// ---- Ekran ----
let zam=null;
EKRAN.etkinlik={sekme:'dersler',baslik:a=>({esle:'Eşleştirme',serit:'Zaman Şeridi',sirala:'Sıraya Diz'})[(a||{}).tur]||'Etkinlik',ciz(e,a){clearInterval(zam);if(!a||!a.k||!KONU[a.k]){e.innerHTML=bosKart('🧩','Etkinlik seçilmedi','Bir konu açıp alttaki Etkinlikler bölümünden seç.');return}const k=a.k,tur=a.tur;
 if(tur==='sirala')return siraCiz(e,a);
 if(tur==='esle')return esleCiz(e,a);
 const v=tur==='serit'?seritKaynak(k):esleKaynak(k);if(!v){e.innerHTML=bosKart('🧩','Bu konu için etkinlik hazırlanıyor','');return}
 const SURE=tur==='serit'?60:90;let kalan=SURE,hata=0,secili=null,bitti=0;const sol=kar(v.ciftler.map((c,i)=>[c[0],i])),sag=v.serit?v.ciftler.map((c,i)=>[c[1],i]):kar(v.ciftler.map((c,i)=>[c[1],i]));
 e.innerHTML=`<div class="kart"><div class="etkUst"><b>${esc(v.baslik)}</b><span class="etkSure" id="etkSure">${kalan} sn</span></div><small class="soluk">Soldan birini, sonra sağdan karşılığını seç. ${v.serit?'Yüzyıllar soldan sağa, eskiden yeniye sıralıdır.':''}</small></div>
  <div class="esIzgara"><div class="esKol">${sol.map(([t,i])=>`<button class="esBtn" data-s="${i}">${esc(kisalt(t,90))}</button>`).join('')}</div><div class="esKol esSag">${sag.map(([t,i])=>`<button class="esBtn" data-g="${i}">${esc(t)}</button>`).join('')}</div></div><div id="etkSonuc"></div>`;
 const son=(tamam)=>{clearInterval(zam);if(bitti)return;bitti=1;const gec=SURE-kalan;if(tamam)kayit(k,tur,gec);
  if(!tamam)$$('[data-s]',e).forEach(b=>{if(!b.classList.contains('tamam'))b.classList.add('hata')});
  $('#etkSonuc').innerHTML=`<div class="kart" style="margin-top:10px">${tamam?`<b>🎉 Tamamlandı: ${gec} saniye · ${hata} hata</b>`:`<b>⏰ Süre bitti.</b> Eşleşmeyenler kırmızı.`}<br><small class="soluk">${tamam&&D.etk[k][tur].enIyi===gec?'Bu konudaki en iyi süren!':'En iyi süren: '+((D.etk&&D.etk[k]&&D.etk[k][tur]&&D.etk[k][tur].enIyi!=null)?D.etk[k][tur].enIyi+' sn':'—')}</small>
   ${!tamam?`<ul class="kucuk" style="padding-left:18px;margin:6px 0 0">${v.ciftler.map(c=>`<li>${esc(kisalt(c[0],70))} → <b>${esc(c[1])}</b></li>`).join('')}</ul>`:''}
   <div class="izgara2" style="margin-top:8px"><button class="btn" id="etkYeni">🔄 Yeni tur</button><button class="btn ikincil" id="etkDon">Konuya dön</button></div></div>`;
  $('#etkYeni').onclick=()=>EKRAN.etkinlik.ciz(e,a);$('#etkDon').onclick=()=>geri()};
 zam=setInterval(()=>{if(!document.body.contains(e)||mevcut!=='etkinlik'){clearInterval(zam);return}kalan--;const s=$('#etkSure');if(s){s.textContent=kalan+' sn';if(kalan<=15)s.classList.add('az')}if(kalan<=0)son(false)},1000);
 $$('[data-s]',e).forEach(b=>b.onclick=()=>{if(bitti||b.classList.contains('tamam'))return;$$('[data-s]',e).forEach(x=>x.classList.remove('sec'));b.classList.add('sec');secili=b.dataset.s});
 $$('[data-g]',e).forEach(b=>b.onclick=()=>{if(bitti||secili==null||b.classList.contains('tamam'))return;const sb=$(`[data-s="${secili}"]`,e);
  const sagMetin=v.ciftler[+b.dataset.g][1],solCevap=v.ciftler[+secili][1];
  if(sagMetin===solCevap){sb.classList.remove('sec');sb.classList.add('tamam');b.classList.add('tamam');secili=null;if($$('.esSag .esBtn:not(.tamam)',e).length===0)son(true)}
  else{hata++;b.classList.add('hata');sb.classList.add('hata');setTimeout(()=>{b.classList.remove('hata');sb.classList.remove('hata')},350)}})}};

function esleCiz(e,a){clearInterval(zam);const k=a.k;const v=esleKaynak(k);if(!v){e.innerHTML=bosKart('🧩','Bu konu için eşleştirme hazırlanıyor','');return}
 const n=v.ciftler.length,SURE=n*20;let kalan=SURE,hata=0,secili=null,bitti=0;const sag=kar(v.ciftler.map((c,i)=>[c[1],i]));
 e.innerHTML=`<div class="kart"><div class="etkUst"><b>${esc(v.baslik)}</b><span class="etkSure" id="etkSure">${kalan} sn</span></div><small class="soluk">Önce bir açıklamaya, sonra alttaki karşılığına dokun. ${n} eşleştirme.</small></div>
  ${v.ciftler.map((c,i)=>`<div class="esAciklama" data-s="${i}"><span class="esNo">${i+1}</span><div><div>${esc(c[0])}</div><div class="esCevap" id="esC${i}"></div></div></div>`).join('')}
  <div class="esCipler">${sag.map(([t,i])=>`<button class="esCip" data-g="${i}">${esc(t)}</button>`).join('')}</div><div id="etkSonuc"></div>`;
 const son=(tamam)=>{clearInterval(zam);if(bitti)return;bitti=1;const gec=SURE-kalan;if(tamam)kayit(k,'esle',gec);
  if(!tamam)v.ciftler.forEach((c,i)=>{const el=$(`#esC${i}`,e);if(el&&!el.textContent){el.textContent='→ '+c[1];el.classList.add('kacti')}});
  $('#etkSonuc').innerHTML=`<div class="kart" style="margin-top:10px">${tamam?`<b>🎉 Tamamlandı: ${gec} saniye · ${hata} hata</b>`:`<b>⏰ Süre bitti.</b> Doğru karşılıklar kırmızıyla yazıldı.`}<br><small class="soluk">En iyi süren: ${(D.etk&&D.etk[k]&&D.etk[k].esle&&D.etk[k].esle.enIyi!=null)?D.etk[k].esle.enIyi+' sn':'—'}</small>
   <div class="izgara2" style="margin-top:8px"><button class="btn" id="etkYeni">🔄 Yeni tur</button><button class="btn ikincil" id="etkDon">Konuya dön</button></div></div>`;
  $('#etkYeni').onclick=()=>esleCiz(e,a);$('#etkDon').onclick=()=>geri()};
 zam=setInterval(()=>{if(!document.body.contains(e)||mevcut!=='etkinlik'){clearInterval(zam);return}kalan--;const t=$('#etkSure');if(t){t.textContent=kalan+' sn';if(kalan<=15)t.classList.add('az')}if(kalan<=0)son(false)},1000);
 $$('[data-s]',e).forEach(b=>b.onclick=()=>{if(bitti||b.classList.contains('tamam'))return;$$('[data-s]',e).forEach(x=>x.classList.remove('sec'));b.classList.add('sec');secili=+b.dataset.s});
 $$('[data-g]',e).forEach(b=>b.onclick=()=>{if(bitti||b.classList.contains('tamam'))return;if(secili==null){toast('Önce yukarıdan bir açıklama seç.');return}
  const sb=$(`[data-s="${secili}"]`,e);if(v.ciftler[+b.dataset.g][1]===v.ciftler[secili][1]){sb.classList.remove('sec');sb.classList.add('tamam');$(`#esC${secili}`,e).textContent='✓ '+v.ciftler[secili][1];b.classList.add('tamam');secili=null;if($$('.esCip:not(.tamam)',e).length===0)son(true)}
  else{hata++;b.classList.add('hata');sb.classList.add('hata');setTimeout(()=>{b.classList.remove('hata');sb.classList.remove('hata')},350)}})}
function siraCiz(e,a){const k=a.k;const v=siraKaynak(k);if(!v){e.innerHTML=bosKart('🧩','Bu konu için sıralama hazırlanıyor','');return}
 const n=v.dogru.length;const kartlar=kar(v.dogru.map((t,i)=>({t,i,alt:v.alt?v.alt[i]:''})));let sira=[],kontrol=0;
 const ciz=()=>{e.innerHTML=`<div class="kart"><b>${esc(v.baslik)}</b><br><small class="soluk">Kartlara sırayla dokun: ilk dokunduğun 1 numara olur. Numarayı kaldırmak için yeniden dokun.</small></div>
  ${kartlar.map((c,j)=>{const no=sira.indexOf(j);const durum=kontrol?(no===c.i?' dogru':' yanlis'):(no>=0?' dolu':'');return `<div class="srKart${durum}" data-j="${j}"><span class="srNo">${no>=0?no+1:''}</span><div>${esc(c.t)}${kontrol&&c.alt?`<div class="srAlt">${esc(c.alt)}</div>`:''}${kontrol&&no!==c.i?`<div class="srAlt">Doğru sıra: ${c.i+1}</div>`:''}</div></div>`}).join('')}
  ${kontrol?`<div class="kart"><b>${sira.every((j,p)=>kartlar[j].i===p)?'🎉 Doğru sıraladın!':'Bazı kartlar yanlış yerde.'}</b><br><small class="soluk">Doğru sıra: ${v.dogru.map((t,i)=>(i+1)+'. '+esc(kisalt(t,40))).join(' → ')}</small><div class="izgara2" style="margin-top:8px"><button class="btn" id="srYeni">🔄 Yeni tur</button><button class="btn ikincil" id="srDon">Konuya dön</button></div></div>`
   :`<button class="btn tam" id="srKontrol" ${sira.length<n?'disabled':''}>Kontrol et</button>`}`;
  $$('[data-j]',e).forEach(el=>el.onclick=()=>{if(kontrol)return;const j=+el.dataset.j;const p=sira.indexOf(j);if(p>=0)sira=sira.slice(0,p);else sira.push(j);ciz()});
  $('#srKontrol')&&($('#srKontrol').onclick=()=>{kontrol=1;const ok=sira.every((j,p)=>kartlar[j].i===p);kayit(k,'sirala',null);D.etk[k].sirala.dogru=(D.etk[k].sirala.dogru||0)+(ok?1:0);kaydet();ciz()});
  $('#srYeni')&&($('#srYeni').onclick=()=>siraCiz(e,a));$('#srDon')&&($('#srDon').onclick=()=>geri())};
 ciz()}
// Konu ekranı için etkinlik kartı
window.etkinlikKart=function(k){const v=etkinlikVar(k);if(!v.esle&&!v.serit&&!v.sirala)return '';const r=(D.etk||{})[k]||{};
 const b=(t,ik,ad)=>v[t]?`<button class="btn cizgi" data-etk="${t}" style="flex:1;min-width:120px">${ik} ${ad}${r[t]&&r[t].enIyi!=null?`<br><small class="soluk">en iyi ${r[t].enIyi} sn</small>`:''}</button>`:'';
 return `<div class="kart" style="margin-top:10px"><b>🧩 Etkinlikler</b><br><small class="soluk">İsteğe bağlı, kısa ve eğlenceli tekrar. Aşamaları etkilemez.</small><div class="satir" style="gap:8px;flex-wrap:wrap;margin-top:8px">${b('esle','🔗','Eşleştir')}${b('serit','🕰️','Zaman Şeridi')}${b('sirala','🔢','Sıraya Diz')}</div></div>`};
})();
