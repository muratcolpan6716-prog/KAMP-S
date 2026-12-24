function kartBitti(x){return x===true||!!(x&&typeof x==='object'&&x.bil!==undefined)}
// ===== KAMPÜS — etkinlik oturumu, sonuç ve yanlışlarım =====
'use strict';
// Favori (yıldız) düğmesi: soru veya bilgiyi “Favori Bilgilerim”e kaydeder
function favAnahtar(o,j){return (o.t==='mc'?'q'+hash(o.q):(o.f||'x'))+(j!=null?'_'+j:'')}
function favVar(a){return (D.favoriler||[]).some(f=>f.id===a)}
function favDugme(o,j){const a=favAnahtar(o,j);return `<button class="favBtn${favVar(a)?' secili':''}" data-fav="${esc(a)}" data-favj="${j==null?'':j}" aria-label="Favorilere ekle" title="Favori Bilgilerim’e kaydet">${favVar(a)?'★':'☆'}</button>`}
// Çözümü çok kısa olan sorularda aynı konunun bilgi kartlarından cevabı açıklayan cümle eklenir
function ilgiliBilgi(o){if(!o||!o.k||o.kay==='gen'||duzM(o.c||'').split(/\s+/).filter(Boolean).length>6)return '';const s=x=>duzM(x).toLocaleLowerCase('tr').replace(/[.“”"’']/g,' ').replace(/\s+/g,' ').trim();
  const cev=s(o.o[o.a]);if(cev.length<4||!/[a-zçğıöşü]{4}/.test(cev)||/^(yalnız )?[ivx, ]+( ve [ivx]+)?$/.test(cev))return '';const kok=new Set(s(o.q).split(' ').filter(x=>x.length>4).map(x=>x.slice(0,5)));let en=null,p=0;
  (BILGI[o.k]||[]).forEach(b=>{const c=s(b.c);if(c!==cev&&!(c.length>6&&cev.startsWith(c+' ')))return;let n=0;new Set(s(b.on+' '+b.son).split(' ').filter(x=>x.length>4).map(x=>x.slice(0,5))).forEach(x=>{if(kok.has(x))n++});if(n>p){p=n;en=b}});
  if(!(en&&p>=2)){en=kavramKarti(o.k,o.o[o.a]);p=en?2:0}
  return en&&p>=2?`<div class="ilgili">💡 <b>İlgili bilgi:</b> ${en.on}<b>${en.c}</b>${en.son}</div>`:''}
// Yanlış şıklar aynı dersin bilgi kartlarında geçen bir kavramsa ne anlama geldikleri gösterilir
let KAVRAM=null;function kavramKarti(k,x){if(!KONU[k])return null;if(!KAVRAM){KAVRAM={};const say={};Object.keys(BILGI).forEach(kk=>{if(/^[mgy]\d/.test(kk))return;const d=KONU[kk].ders;(BILGI[kk]).forEach(b=>{const n=kavramAd(b.c);if(n.length<4||/\d/.test(n))return;const a=d+'|'+n;const tanim=/(denir|ad verilir|adı verilir|olarak bilinir|tanımlanır)/.test(b.on+b.son)||/^\s*’?[dt][ıiuü]r\b/.test(duzM(b.son))&&duzM(b.on).length>18?1:0;const e=KAVRAM[a];if(!e||(tanim&&!e.t))KAVRAM[a]={b,t:tanim,k:kk};if(tanim)KAVRAM[kk+'|'+n]={b,t:1}})})}
  const n=kavramAd(x);const e=KAVRAM[k+'|'+n]||KAVRAM[KONU[k].ders+'|'+n]||KAVRAM[KONU[k].ders+'|'+n.replace(/^yalnız /,'')];return e&&e.t?e.b:null}
function kavramAd(x){return duzM(x).toLocaleLowerCase('tr').replace(/\(.*?\)/g,'').replace(/[^a-zçğıöşüâîû0-9 -]/g,' ').replace(/\s+/g,' ').trim()}
function sikAciklama(o,c){const k=o&&o.k;if(!k||!KONU[k]||o.kay==='gen'||!o.o)return '';const L=[];const sira=o.o.map((_,j)=>j).filter(j=>j!==o.a).sort((a,b)=>(b===(c&&c.v))-(a===(c&&c.v)));
  sira.forEach(j=>{const b=kavramKarti(k,o.o[j]);if(b&&!L.some(x=>x.b===b))L.push({j,b})});if(!L.length)return '';
  const yaz=x=>`<li>${x.b.on}<b>${x.b.c}</b>${x.b.son}</li>`;const sec=c&&!c.ok&&L[0].j===c.v?L.shift():null;
  return `${sec?`<div class="ilgili">🔎 <b>Senin seçtiğin şık:</b> ${sec.b.on}<b>${sec.b.c}</b>${sec.b.son}</div>`:''}${L.length?`<details class="ilgili"><summary>Öbür şıklar ne demek?</summary><ul>${L.map(yaz).join('')}</ul></details>`:''}`}
function konuOzeti(k){return (window.OZET||[]).find(x=>x[0]===k)||null}
function ozetPenceresi(k){const z=konuOzeti(k);if(!z)return;modal(`<h2>📖 ${esc(KONU[k]?KONU[k].ad:z[1])}</h2><ul class="ozetMadde">${(z[2]||[]).map(x=>`<li>${x}</li>`).join('')}</ul><button class="btn tam" onclick="modalKapat()">Soruya dön</button>`)}
function duzM(x){return String(x??'').replace(/<[^>]+>/g,' ')}
function favIcerik(o,j){if(o.t==='mc')return {soru:o.q,cevap:o.o[o.a],aciklama:o.c||''};
  if(o.t==='sur'){const g=o.grup[j];return {soru:g.on+'<b>'+esc(g.c)+'</b>'+g.son,cevap:g.c,aciklama:''}}
  if(o.t==='dy')return {soru:o.duz,cevap:o.dogru?'Doğru bilgi':'Doğrusu: '+o.duz,aciklama:''};
  if(o.t==='kart')return {soru:o.on+'<b>'+esc(o.c)+'</b>'+o.son,cevap:o.c,aciklama:(o.y||[]).length?'Karıştırılmaması gerekenler: '+o.y.join(', '):''};
  return {soru:duz(o.q||''),cevap:'',aciklama:''}}
function favBagla(e,O){$$('[data-fav]',e).forEach(b=>b.onclick=ev=>{ev.stopPropagation();D.favoriler=D.favoriler||[];const a=b.dataset.fav;const i=D.favoriler.findIndex(f=>f.id===a);
  if(i>=0){D.favoriler.splice(i,1);b.classList.remove('secili');b.textContent='☆';toast('Favorilerden çıkarıldı.')}
  else{const o=O.ogeler[O.i];const j=b.dataset.favj===''?null:+b.dataset.favj;D.favoriler.unshift(Object.assign({id:a,tur:OTURUM_AD[O.tur]||'',konu:O.konu||o.k||'',tarih:Date.now()},favIcerik(o,j)));b.classList.add('secili');b.textContent='★';titret(20);toast('⭐ Favori Bilgilerim’e kaydedildi.')}
  kaydet()})}
EKRAN.oturum={tamEkran:1,baslik:()=>D.oturum?OTURUM_AD[D.oturum.tur]:'Etkinlik',ciz(e){const O=D.oturum;if(!O){git('ana');return}
  const o=O.ogeler[O.i];const c=O.cevap[O.i];const n=O.ogeler.length;
  const ust=`<div class="testUst"><button class="ikon" id="cik" aria-label="Çık">✕</button><div style="flex:1"><b>${esc(OTURUM_AD[O.tur])}</b><br><small class="soluk">${O.konu?esc(KONU[O.konu].ad):'Öğrenilmemiş yanlışlar'}</small></div><b>${O.i+1}/${n}</b></div><div class="ilerleme"><i style="width:${(O.i+(c!=null?1:0))/n*100}%"></i></div>`;
  let ic='';const cevapli=c!=null;let ileriYazi=O.i<n-1?'Devam ›':'Bitir ve sonucu gör';
  if(o.t==='dy'){ic=`<div class="soruKart"><div class="satir arada"><div class="no">Soru ${O.i+1}</div>${favDugme(o)}</div><div class="soruMetin buyukMetin">${o.s}</div></div>
    <div class="izgara2 dyBtnlar"><button class="dyBtn d${cevapli&&c.v===true?(c.ok?' dogru':' yanlis'):''}${cevapli&&o.dogru&&c.v!==true?' dogru':''}" data-dy="1" ${cevapli?'disabled':''}>✔ Doğru</button><button class="dyBtn y${cevapli&&c.v===false?(c.ok?' dogru':' yanlis'):''}${cevapli&&!o.dogru&&c.v!==false?' dogru':''}" data-dy="0" ${cevapli?'disabled':''}>✖ Yanlış</button></div>
    ${cevapli?`<div class="cozum ${c.ok?'iyi':'kotu'}">${c.ok?'✅ Doğru cevap!':'❌ Olmadı.'}${o.dogru?(c.ok?'':' Bu bilgi doğruydu.'):` Doğrusu: <b>${esc(o.duz)}</b>`}</div>`:''}`}
  else if(o.t==='bos'){ic=`<div class="soruKart"><div class="no">Soru ${O.i+1} · Boşluğu doldur</div><div class="soruMetin buyukMetin">${o.on}<span class="bosYer">${cevapli?`<b class="${c.ok?'yesilY':'kirmiziY'}">${esc(c.v||'—')}</b>`:'……'}</span>${o.son}</div></div>
    ${cevapli?`<div class="cozum ${c.ok?'iyi':'kotu'}">${c.ok?'✅ Doğru!':'❌ Doğru cevap: <b>'+esc(o.c)+'</b>'}</div>`:`<div class="bosSecenek">${(o.s||[o.c]).map((x,j)=>`<button class="bosBtn" data-bs="${j}">${esc(x)}</button>`).join('')}</div>`}`}
  else if(o.t==='sur'){if(!cevapli&&!(O._sur&&O._sur.i===O.i&&O._sur.id===O.id))O._sur={i:O.i,id:O.id,yer:o.grup.map(()=>null)};const yer=cevapli?c.slice():O._sur.yer;const kullanilan=yer.filter(Boolean);
    const banka=cevapli?'':`<div class="cipBank ust">${o.havuz.map(h=>kullanilan.includes(h)?`<span class="surCip bos">${esc(h)}</span>`:`<button class="surCip" data-cip="${esc(h)}" draggable="true">${esc(h)}</button>`).join('')}</div>`;
    ic=`<div class="soruKart"><div class="no">Soru ${O.i+1} · Üstteki kelimeleri doğru boşluklara sürükle ya da önce kelimeye, sonra boşluğa dokun</div>${banka}${o.grup.map((g,j)=>`<div class="surCumle">${favDugme(o,j)} ${g.on}<span class="surSlot${yer[j]?' dolu':''}${cevapli?(yer[j]===g.c?' dogru':' yanlis'):''}" data-slot="${j}">${yer[j]?esc(yer[j]):'&nbsp;'}</span>${g.son}${cevapli&&yer[j]!==g.c?` <small class="yesilY">→ ${esc(g.c)}</small>`:''}</div>`).join('')}</div>
    ${cevapli?`<div class="cozum">${o.grup.filter((g,j)=>yer[j]===g.c).length}/${o.grup.length} doğru yerleştirdin.</div>`:`<button class="btn tam" id="surKontrol" ${yer.every(Boolean)?'':'disabled'}>Kontrol et</button>`}`}
  else if(o.t==='kart'){const acik=!!c;const bilindi=c===true?true:(c&&typeof c==='object'?c.bil:undefined);const okunan=O.cevap.filter(kartBitti).length;
    ic=`<div class="cevirKart${acik?' cevrik':''}" id="kart"><div class="yuz on"><small>Bilgi kartı ${O.i+1}</small><div>${o.on}<span class="bosYer">……</span>${o.son}</div><small class="soluk">Düşün, sonra kartı çevirmek için dokun</small></div><div class="yuz arka"><small>Cevap</small><div class="buyukCevap">${esc(o.c)}</div><div class="kucuk">${o.on}<b>${esc(o.c)}</b>${o.son}</div>${(o.y||[]).length?`<div class="kucuk karisan">⚠️ Karıştırılmaması gerekenler: ${o.y.map(esc).join(', ')}</div>`:''}</div></div>
    ${acik?(bilindi===undefined?`<div class="izgara2 dyBtnlar" style="margin-top:10px"><button class="dyBtn d" data-kb="1">✔ Doğru bildim</button><button class="dyBtn y" data-kb="0">✖ Bilemedim</button></div>`:`<div class="cozum ${bilindi?'iyi':'kotu'}">${bilindi?'✅ Doğru bildin.':'📌 Bilemedin. Bu bilgi <b>Yanlışlarım</b> bölümüne eklendi; tekrarlarda karşına çıkacak.'} <button class="link kucuk" data-kb="${bilindi?0:1}">Değiştir</button></div>`):''}
    <div class="satir arada"><small class="soluk">İşaretlenen kart: ${okunan}/${n} · Kartı çevir, sonra “Doğru bildim” ya da “Bilemedim” seç</small>${favDugme(o)}</div>
    <div class="izgara2" style="margin-top:8px"><button class="btn cizgi" id="kOnceki" ${O.i?'':'disabled'}>‹ Önceki</button><button class="btn" id="kSonraki">${O.i<n-1?'Sonraki ›':'Bitir'}</button></div>`;ileriYazi=null}
  else if(o.t==='mc'){ic=`<div class="soruKart"><div class="satir arada"><div class="no">Soru ${O.i+1}</div>${favDugme(o)}</div><div class="soruMetin">${o.q}</div></div>
    ${o.o.map((x,j)=>`<button class="secenek${cevapli?(j===o.a?' dogru':j===c.v?' yanlis':''):''}" data-s="${j}" ${cevapli?'disabled':''}><span class="harf">${HARF[j]}</span><span class="metin">${x}</span>${cevapli&&j===o.a?'<em class="etiket">Doğru</em>':cevapli&&j===c.v?'<em class="etiket">Senin cevabın</em>':''}</button>`).join('')}
    ${cevapli?`<div class="cozum ${c.ok?'iyi':'kotu'}">${c.ok?'✅ Doğru!':`❌ Doğru cevap: <b>${HARF[o.a]}) ${o.o[o.a]}</b>`}${o.c?'<br>'+o.c:''}${ilgiliBilgi(o)}${sikAciklama(o,c)}</div>${!c.ok&&konuOzeti(o.k||O.konu)?'<button class="btn cizgi tam" id="ozetGor" style="margin-top:8px">📖 Bu konunun özetine bak</button>':''}<button class="link kucuk" id="hataBildir">Bu soruda hata mı var? Bildir</button>`:''}`}
  const geriBtn=O.i>0?`<button class="btn cizgi" id="geri">‹ Önceki</button>`:'';
  const nav=ileriYazi===null?'':(geriBtn||cevapli)?`<div class="${geriBtn&&cevapli?'izgara2':''}" style="margin-top:12px">${geriBtn}${cevapli?`<button class="btn${geriBtn?'':' tam'}" id="ileri">${ileriYazi}</button>`:''}</div>`:'';
  e.innerHTML=`<div class="oturum">${ust}${ic}${nav}${o.t==='mc'||o.t==='dy'?`<p class="klavyeIpucu kucuk soluk">Klavye: ${o.t==='dy'?'<b>D</b> doğru, <b>Y</b> yanlış':'<b>A–E</b> ile seç'}, <b>Enter</b> ile ilerle</p>`:''}</div>`;
  $('#geri')&&($('#geri').onclick=()=>{if(O.i>0){O.i--;kaydet(true);EKRAN.oturum.ciz(e);$('#ekran').scrollTop=0}});
  $('#cik').onclick=oturumCikis;$('#ozetGor')&&($('#ozetGor').onclick=()=>ozetPenceresi(o.k||O.konu));favBagla(e,O);
  const kaydetCevap=v=>{O.cevap[O.i]=v;kaydet(true);if(v===true||(v&&v.ok)){ses('dogru');titret(15)}else{ses('yanlis');titret(60)}EKRAN.oturum.ciz(e)};
  $$('[data-dy]',e).forEach(b=>b.onclick=()=>{const v=b.dataset.dy==='1';kaydetCevap({v,ok:v===o.dogru})});
  if(o.t==='bos'&&!cevapli)$$('[data-bs]',e).forEach(b=>b.onclick=()=>{const v=(o.s||[o.c])[+b.dataset.bs];kaydetCevap({v,ok:v===o.c})});
  if(o.t==='sur'&&!cevapli){let secili=null;const yer=O._sur.yer;
    const yerlestir=(j,deger)=>{const eski=yer.indexOf(deger);if(eski>=0)yer[eski]=null;yer[j]=deger;EKRAN.oturum.ciz(e)};
    $$('.surCip[data-cip]',e).forEach(b=>{b.onclick=()=>{$$('.surCip',e).forEach(x=>x.classList.remove('secili'));secili=b.dataset.cip;b.classList.add('secili')};
      b.ondragstart=ev=>{ev.dataTransfer.setData('text/plain',b.dataset.cip)};
      b.addEventListener('touchstart',()=>{secili=b.dataset.cip;b.classList.add('secili')},{passive:true});
      b.addEventListener('touchend',ev=>{const t=ev.changedTouches[0];const hedef=document.elementFromPoint(t.clientX,t.clientY);const sl=hedef&&hedef.closest('[data-slot]');if(sl){ev.preventDefault();yerlestir(+sl.dataset.slot,b.dataset.cip)}})});
    $$('[data-slot]',e).forEach(sl=>{sl.onclick=()=>{const j=+sl.dataset.slot;if(secili){yerlestir(j,secili);secili=null}else if(yer[j]){yer[j]=null;EKRAN.oturum.ciz(e)}};
      sl.ondragover=ev=>ev.preventDefault();sl.ondrop=ev=>{ev.preventDefault();yerlestir(+sl.dataset.slot,ev.dataTransfer.getData('text/plain'))}});
    $('#surKontrol').onclick=()=>{const v=yer.slice();if(v.some(x=>!x)){toast('Önce bütün boşlukları doldur.');return}O._sur=null;const tam=o.grup.every((g,j)=>v[j]===g.c);O.cevap[O.i]=v;kaydet(true);ses(tam?'dogru':'yanlis');EKRAN.oturum.ciz(e)}}
  if(o.t==='kart'){$('#kart').onclick=()=>{if(!c){O.cevap[O.i]={acik:1};kaydet();EKRAN.oturum.ciz(e)}};
    $$('[data-kb]',e).forEach(bt=>bt.onclick=()=>{const bil=bt.dataset.kb==='1';const kk=o.k||O.konu;const b=(BILGI[kk]||[]).find(x=>x.id===o.f);const yo=b?bosOge(b):o;const an=(yo.f||'')+yo.t;
      if(bil){D.yanlis=D.yanlis.filter(w=>!(w.anahtar===an&&!w.ogrenildi&&w.kaynak==='kart'))}else{yanlisEkle(yo,kk,null);const w=D.yanlis.find(x=>x.anahtar===an&&!x.ogrenildi);if(w&&!w.kaynak&&Date.now()-w.tarih<5000)w.kaynak='kart'}
      O.cevap[O.i]={acik:1,bil};kaydet(true);ses(bil?'dogru':'yanlis');titret(bil?15:40);if(!bil)toast('📌 Yanlışlarım’a eklendi');
      if(O.cevap.filter(kartBitti).length===n){toast('🎉 '+n+' kartın hepsini tamamladın! Sıradaki aşamaya geçiliyor…');EKRAN.oturum.ciz(e);setTimeout(()=>{if(D.oturum===O)oturumBitir()},1600);return}
      let sonraki=-1;for(let j=O.i+1;j<n;j++)if(!kartBitti(O.cevap[j])){sonraki=j;break}EKRAN.oturum.ciz(e);if(sonraki>=0)setTimeout(()=>{if(D.oturum===O&&O.i<n){O.i=sonraki;kaydet();EKRAN.oturum.ciz(e)}},bil?450:1200)});
    $('#kOnceki').onclick=()=>{if(O.i){O.i--;EKRAN.oturum.ciz(e)}};
    $('#kSonraki').onclick=()=>{if(O.i<n-1){O.i++;kaydet();EKRAN.oturum.ciz(e)}else{const ok=O.cevap.filter(kartBitti).length;if(ok<n){let ilk=-1;for(let j=0;j<n;j++)if(!kartBitti(O.cevap[j])){ilk=j;break}toast('Sıradaki aşamaya geçmek için bütün kartları çevirip işaretlemelisin. Kalan: '+(n-ok)+' kart.');O.i=ilk;kaydet();EKRAN.oturum.ciz(e);return}oturumBitir()}}}
  $$('[data-s]',e).forEach(b=>b.onclick=()=>{const v=+b.dataset.s;kaydetCevap({v,ok:v===o.a})});
  $('#hataBildir')&&($('#hataBildir').onclick=()=>hataBildir(o,O.konu));
  $('#ileri')&&($('#ileri').onclick=()=>{if(O.i<n-1){O.i++;kaydet(true);EKRAN.oturum.ciz(e);$('#ekran').scrollTop=0}else oturumBitir()})}};
function oturumCikis(){const O=D.oturum;if(!O){git('ana');return}const p=modal(`<h2>Etkinlikten çıkılsın mı?</h2><p class="soluk">Cevapların kaydedildi. Ana sayfadaki “Kaldığın yerden devam et” kartıyla dönebilirsin.</p><div class="izgara2"><button class="btn cizgi" id="cB">Şimdi bitir</button><button class="btn" id="cD">Sonra devam et</button></div>`);
  $('#cB',p).onclick=()=>{modalKapat();oturumBitir()};$('#cD',p).onclick=()=>{modalKapat();kaydet(true);git(O.konu?'konu':'ana',O.konu?{k:O.konu}:null)}}
function hataBildir(o,k){const metin=o.t==='mc'?duz(o.q):o.t==='dy'?o.s:(o.on||'')+'…'+(o.son||'');const kisa=duz(metin).slice(0,300);
  const p=modal(`<h2>⚠️ Hatalı soru notu</h2><p class="kucuk">Notun yalnızca bu telefonda, “Öneriler” bölümünde saklanır.</p><p class="kucuk soluk">${esc(kisa)}…</p><label class="alan">Sorun ne?<textarea id="hbMetin" rows="4" maxlength="1000" placeholder="Örnek: Doğru cevap C olmalı, çünkü…"></textarea></label><div class="izgara2"><button class="btn cizgi" onclick="modalKapat()">Vazgeç</button><button class="btn" id="hbGonder">💾 Kaydet</button></div>`);
  $('#hbGonder',p).onclick=()=>{const a=$('#hbMetin',p).value.trim();if(!a){toast('Kısaca sorunu yaz.');return}anlik();const kayit={id:'o'+Date.now(),tur:'Hatalı soru',ders:k?KONU[k].ders:'',metin:'Soru: '+kisa+'…\nAçıklama: '+a,tarih:Date.now()};
    D.oneri.unshift(kayit);modalKapat();kaydetBildir('Not kaydedildi.')}}

// ---------- SONUÇ ----------
EKRAN.sonuc={sekme:'dersler',baslik:()=>'Sonuç',ciz(e){const s=window._sonOturum;if(!s){git('ana');return}const k=s.konu;const esik=s.esik||70;const renk=s.gecti?'var(--iyi)':s.yuzde>=esik-15?'var(--orta)':'var(--kotu)';
  let baslik='',mesaj='',btn='';
  if(s.tur==='yanlis'){baslik='Yanlış tekrarı bitti';mesaj=`${s.d}/${s.top} doğru. Üst üste iki kez doğru cevapladığın yanlışlar “öğrenildi” sayılır.`;btn=`<button class="btn tam" onclick="git('yanlis')">Yanlışlarıma dön</button>`}
  else if(s.fetih){baslik='🏆 Konu başarıyla tamamlandı!';mesaj=`“${esc(KONU[k].ad)}” artık senin. Üst Düzey Test’i %${s.yuzde} ile geçtin. Bu fetih seviye ilerlemene eklendi.`}
  else if(s.yeniAsama){baslik='🎖️ '+OTURUM_AD[s.tur]+' geçildi!';mesaj=s.tur==='kart'?`${s.d}/${s.top} kartı okudun. Sıradaki aşama: <b>${ASAMA_AD[s.yeniAsama]}</b>.`:`%${s.yuzde} başarı (baraj %${esik}). Sıradaki aşama: <b>${ASAMA_AD[s.yeniAsama]}</b>.`}
  else if(!s.gecti){baslik=OTURUM_AD[s.tur]+': %'+s.yuzde;mesaj=`Geçmek için %${esik} gerekiyor. Pes etmek yok: bu kısım <b>farklı sorularla</b> baştan başlayacak. Yanlışların ayrıca “Yanlışlarım”da öğretiliyor.`}
  else {baslik=OTURUM_AD[s.tur]+': %'+s.yuzde;mesaj='Tekrar çalışması kaydedildi.'}
  if(!btn&&k){const st=konuDurum(k);if(st.asama!=='tamam')btn=`<button class="btn tam" data-bas="${st.asama}">${ASAMA_IKON[st.asama]} ${s.yeniAsama?trEk(ASAMA_AD[st.asama],'e')+' başla':'Farklı sorularla tekrar başla'}</button>`;
    btn+=`<button class="btn cizgi tam" style="margin-top:8px" onclick="git('konu',{k:'${k}'})">Konu sayfasına dön</button>`}
  const yanlislar=s.ogeler.map((o,i)=>({o,c:s.cevap[i]})).filter(x=>x.o.t!=='kart'&&x.c!=null&&ogeDogruSayisi(x.o,x.c)<ogePuan(x.o));
  e.innerHTML=`<div class="kart" style="text-align:center">${halka(s.yuzde/100,'%'+s.yuzde,renk,110)}<h2 style="margin:10px 0 4px">${baslik}</h2><p class="kucuk">${mesaj}</p><small class="soluk">${s.d}/${s.top} ${s.tur==='kart'?'kart okundu':'doğru'} · ${Math.floor(s.sureSn/60)} dk ${s.sureSn%60} sn${s.bos&&s.tur!=='kart'?` · ${s.bos} soru cevaplanmadan bırakıldı`:''}</small></div>
   ${btn}
   ${yanlislar.length?`<div class="bolumBaslik">Öğrenmen gerekenler (${yanlislar.length})</div>`+yanlislar.slice(0,35).map(({o,c})=>`<div class="kart kucuk">${ogrenHtml(o,c)}</div>`).join(''):''}`;
  $$('[data-bas]',e).forEach(b=>b.onclick=()=>oturumBaslat(b.dataset.bas,k))}};
function ogrenHtml(o,c){if(o.t==='mc')return `<div>${o.q}</div><p>✅ <b>${o.o[o.a]}</b>${c&&c.v!=null&&o.o[c.v]!==undefined?` <span class="soluk">(senin cevabın: ${o.o[c.v]})</span>`:''}</p>${o.c||ilgiliBilgi(o)?`<div class="cozum">${o.c||''}${ilgiliBilgi(o)}</div>`:''}`;
  if(o.t==='dy')return `<div>“${o.s}”</div><p>${o.dogru?'✅ Bu bilgi <b>doğruydu</b>.':'❌ Bu bilgi yanlıştı. Doğrusu: <b>'+esc(o.duz)+'</b>'}</p>`;
  if(o.t==='bos')return `<div>${o.on}<b class="yesilY">${esc(o.c)}</b>${o.son}</div>${c&&c.v?`<small class="soluk">Senin cevabın: ${esc(c.v)}</small>`:''}`;
  if(o.t==='sur')return o.grup.filter((g,j)=>!c||c[j]!==g.c).map(g=>`<div>${g.on}<b class="yesilY">${esc(g.c)}</b>${g.son}</div>`).join('');return ''}

// ---------- YANLIŞLARIM ----------
// Seçerek / toplu silme, toplu “öğrendim”, ders süzgeci ve daha fazla gösterme
window._ySec=window._ySec||new Set();
EKRAN.yanlis={baslik:()=>'Yanlışlarım',ciz(e,a){a=a||{};const sek=a.s||'acik';const ac=D.yanlis.filter(w=>!w.ogrenildi),og=D.yanlis.filter(w=>w.ogrenildi);const vadeli=ac.filter(w=>(w.vade||0)<=Date.now()).length;
  const tumL=sek==='acik'?ac:og;const dersOf=w=>w.konu&&KONU[w.konu]?KONU[w.konu].ders:(w.ders||'');
  const dersler=[...new Set(tumL.map(dersOf).filter(Boolean))];const fd=a.d&&dersler.includes(a.d)?a.d:'';
  const L=fd?tumL.filter(w=>dersOf(w)===fd):tumL;const lim=a.lim||60;const S=window._ySec;
  [...S].forEach(id=>{if(!L.some(w=>w.id===id))S.delete(id)});
  const dAd=d=>{const x=(window.DERSLER||[]).find(z=>z.id===d);return x?x.ad:d};
  const secMod=!!a.sec;
  e.innerHTML=`<div class="kart"><div class="izgara3" style="text-align:center"><div><b class="sayi">${ac.length}</b><small class="soluk">öğrenilecek</small></div><div><b class="sayi">${vadeli}</b><small class="soluk">bugün tekrar</small></div><div><b class="sayi">${og.length}</b><small class="soluk">öğrenildi</small></div></div>
    <button class="btn tam" style="margin-top:10px" onclick="yanlisOturumu()" ${ac.length?'':'disabled'}>🔁 Tekrar et (${Math.min(12,ac.length)} soru)</button><p class="soluk kucuk" style="margin:8px 0 0">Her yanlış 1, 3 ve 7 gün sonra yeniden sorulur. Üçünde de doğru yaptığında öğrenilmiş sayılır. Yarışmadaki yanlışların da buraya eklenir.</p></div>
   <div class="sekmeler"><button data-s="acik" class="${sek==='acik'?'aktif':''}">Öğrenilecekler (${ac.length})</button><button data-s="og" class="${sek==='og'?'aktif':''}">Öğrendiklerim (${og.length})</button></div>
   ${tumL.length?`<div class="satir" style="gap:8px;flex-wrap:wrap;margin:6px 0">${dersler.length>1?`<select id="ySuz" class="kucuk" style="flex:1;min-width:140px"><option value="">Tüm dersler (${tumL.length})</option>${dersler.map(d=>`<option value="${esc(d)}" ${d===fd?'selected':''}>${esc(dAd(d))} (${tumL.filter(w=>dersOf(w)===d).length})</option>`).join('')}</select>`:''}<button class="btn cizgi kucuk" id="ySecMod">${secMod?'✕ Seçimi kapat':'☑ Seç / toplu sil'}</button></div>`:''}
   ${secMod&&L.length?`<div class="kart kucuk ySecBar" style="position:sticky;top:0;z-index:5"><div class="satir arada" style="flex-wrap:wrap;gap:8px"><label class="satir" style="gap:6px"><input type="checkbox" id="yTum" ${L.length&&L.every(w=>S.has(w.id))?'checked':''}> Tümünü seç (${L.length})</label><b>${S.size} seçili</b></div><div class="izgara2" style="margin-top:8px">${sek==='acik'?`<button class="btn cizgi" id="yTopluOg" ${S.size?'':'disabled'}>✔ Öğrendim</button>`:`<button class="btn cizgi" id="yTopluGeri" ${S.size?'':'disabled'}>↩ Öğrenileceklere al</button>`}<button class="btn kotuBtn" id="yTopluSil" ${S.size?'':'disabled'}>🗑️ Seçilenleri sil</button></div></div>`:''}
   ${L.length?L.slice(0,lim).map(w=>`<div class="kart kucuk yanlisKart${S.has(w.id)?' secili':''}" ${secMod?`data-ysec="${w.id}" style="cursor:pointer"`:''}><div class="satir arada">${secMod?`<input type="checkbox" class="yCb" data-cb="${w.id}" ${S.has(w.id)?'checked':''} style="width:22px;height:22px">`:''}<span class="cip">${w.konu&&KONU[w.konu]?esc(KONU[w.konu].ad):(w.kaynak==='yarisma'?'Yarışma':'Genel')}</span><small class="soluk">${w.kaynak==='yarisma'?'🏆 ':''}${new Date(w.tarih).toLocaleDateString('tr-TR')}</small></div>${ogrenHtml(w.veri,w.t==='mc'?{v:w.secim}:w.t==='bos'?{v:w.secim}:null)}${secMod?'':`<div class="satir" style="gap:14px;margin-top:6px">${w.ogrenildi?`<button class="link kucuk" data-geri="${w.id}">↩ Öğrenileceklere al</button>`:`<button class="link kucuk" data-og="${w.id}">✔ Öğrendim</button>`}<button class="link kucuk" data-sil="${w.id}">🗑️ Sil</button></div>`}</div>`).join('')+(L.length>lim?`<button class="btn cizgi tam" id="yDaha">Daha fazla göster (${L.length-lim} kaldı)</button>`:''):bosKart(sek==='acik'?'🎯':'📚',sek==='acik'?'Öğrenilecek yanlışın yok':'Henüz öğrenilmiş yanlış yok',sek==='acik'?'Etkinliklerde ve yarışmada yaptığın yanlışlar burada toplanır ve sana öğretilir.':'Tekrarlarda doğru yaptıkların buraya taşınır.')}`;
  const yen=(ek)=>EKRAN.yanlis.ciz(e,Object.assign({},a,ek||{}));
  $$('.sekmeler button',e).forEach(b=>b.onclick=()=>{S.clear();git('yanlis',{s:b.dataset.s},true)});
  $('#ySuz')&&($('#ySuz').onchange=ev=>{S.clear();yen({d:ev.target.value,lim:60})});
  $('#ySecMod')&&($('#ySecMod').onclick=()=>{S.clear();yen({sec:!secMod})});
  $('#yDaha')&&($('#yDaha').onclick=()=>yen({lim:lim+60}));
  $$('[data-ysec]',e).forEach(k=>k.onclick=ev=>{const id=k.dataset.ysec;if(S.has(id))S.delete(id);else S.add(id);yen()});
  $('#yTum')&&($('#yTum').onchange=ev=>{if(ev.target.checked)L.forEach(w=>S.add(w.id));else S.clear();yen()});
  const toplu=(fn,msg)=>{if(!S.size)return;anlik();const n=S.size;fn([...S]);S.clear();kaydet();yen();toast(msg.replace('#',n),()=>{geriAl()})};
  $('#yTopluSil')&&($('#yTopluSil').onclick=()=>{const n=S.size;const p=modal(`<h2>🗑️ ${n} kayıt silinsin mi?</h2><p class="soluk kucuk">İstersen hemen ardından “Geri al” ile geri getirebilirsin.</p><div class="izgara2"><button class="btn cizgi" onclick="modalKapat()">Vazgeç</button><button class="btn" id="ySilEvet">Sil</button></div>`);$('#ySilEvet',p).onclick=()=>{modalKapat();toplu(ids=>{D.yanlis=D.yanlis.filter(w=>!ids.includes(w.id))},'# kayıt silindi.')}});
  $('#yTopluOg')&&($('#yTopluOg').onclick=()=>toplu(ids=>{D.yanlis.forEach(w=>{if(ids.includes(w.id)){w.ogrenildi=true;w.ogrenmeT=Date.now()}})},'# kayıt öğrenildi olarak işaretlendi.'));
  $('#yTopluGeri')&&($('#yTopluGeri').onclick=()=>toplu(ids=>{D.yanlis.forEach(w=>{if(ids.includes(w.id)){w.ogrenildi=false;w.kutu=0;w.vade=Date.now()}})},'# kayıt öğrenileceklere alındı.'));
  $$('[data-og]',e).forEach(b=>b.onclick=()=>{anlik();const w=D.yanlis.find(x=>x.id===b.dataset.og);if(w){w.ogrenildi=true;w.ogrenmeT=Date.now()}kaydet();yen();toast('Öğrenildi olarak işaretlendi.',()=>{geriAl()})});
  $$('[data-geri]',e).forEach(b=>b.onclick=()=>{anlik();const w=D.yanlis.find(x=>x.id===b.dataset.geri);if(w){w.ogrenildi=false;w.kutu=0;w.vade=Date.now()}kaydet();yen();toast('Öğrenileceklere alındı.',()=>{geriAl()})});
  $$('[data-sil]',e).forEach(b=>b.onclick=()=>{anlik();const i=D.yanlis.findIndex(x=>x.id===b.dataset.sil);const w=D.yanlis.splice(i,1)[0];kaydet();yen();toast('Silindi.',()=>{D.yanlis.splice(i,0,w);kaydet();yen()})})}};

// ---------- Klavye ile çalışma (bilgisayar, tablet klavyesi): A–E / 1–5 şık, D / Y doğru-yanlış, Boşluk kart, Enter ilerle ----------
document.addEventListener('keydown',ev=>{
  if(ev.ctrlKey||ev.altKey||ev.metaKey||ev.repeat||!D||!D.oturum||mevcut!=='oturum')return;
  if(!$('#modal').classList.contains('gizli')||!$('#cekmece').classList.contains('gizli')||/^(INPUT|TEXTAREA|SELECT)$/.test((ev.target||{}).tagName||''))return;
  const t=ev.key.toLocaleLowerCase('tr');const bas=x=>{const b=$(x);if(!b||b.disabled)return false;ev.preventDefault();b.click();return true};
  const n='abcde'.indexOf(t)>=0&&t.length===1?'abcde'.indexOf(t):/^[1-5]$/.test(t)?+t-1:-1;
  if(n>=0&&$('.secenek[data-s="'+n+'"]')){bas('.secenek[data-s="'+n+'"]');return}
  if(t==='d'&&bas('[data-dy="1"]'))return;if(t==='y'&&bas('[data-dy="0"]'))return;
  if(t===' '&&$('#kart')){bas('#kart');return}
  if((t==='enter'||t==='arrowright')&&!(t==='enter'&&/^(BUTTON|A|SUMMARY)$/.test((ev.target||{}).tagName||'')&&ev.target!==document.body)){bas('#ileri')||bas('#kSonraki')||bas('#surKontrol');return}
  if(t==='arrowleft')bas('#geri');
});
