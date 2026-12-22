function kartBitti(x){return x===true||!!(x&&typeof x==='object'&&x.bil!==undefined)}
// ===== KAMPÜS — etkinlik oturumu, sonuç ve yanlışlarım =====
'use strict';
// Favori (yıldız) düğmesi: soru veya bilgiyi “Favori Bilgilerim”e kaydeder
function favAnahtar(o,j){return (o.t==='mc'?'q'+hash(o.q):(o.f||'x'))+(j!=null?'_'+j:'')}
function favVar(a){return (D.favoriler||[]).some(f=>f.id===a)}
function favDugme(o,j){const a=favAnahtar(o,j);return `<button class="favBtn${favVar(a)?' secili':''}" data-fav="${esc(a)}" data-favj="${j==null?'':j}" aria-label="Favorilere ekle" title="Favori Bilgilerim’e kaydet">${favVar(a)?'★':'☆'}</button>`}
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
  if(o.t==='dy'){ic=`<div class="soruKart"><div class="satir arada"><div class="no">Bu bilgi doğru mu?</div>${favDugme(o)}</div><div class="soruMetin buyukMetin">${o.s}</div></div>
    <div class="izgara2 dyBtnlar"><button class="dyBtn d${cevapli&&c.v===true?(c.ok?' dogru':' yanlis'):''}${cevapli&&o.dogru&&c.v!==true?' dogru':''}" data-dy="1" ${cevapli?'disabled':''}>✔ Doğru</button><button class="dyBtn y${cevapli&&c.v===false?(c.ok?' dogru':' yanlis'):''}${cevapli&&!o.dogru&&c.v!==false?' dogru':''}" data-dy="0" ${cevapli?'disabled':''}>✖ Yanlış</button></div>
    ${cevapli?`<div class="cozum ${c.ok?'iyi':'kotu'}">${c.ok?'✅ Doğru cevap!':'❌ Olmadı.'} ${o.dogru?'Bu bilgi doğruydu.':'Doğrusu:'}<br>${o.dogru?'':'<b>'+esc(o.duz)+'</b>'}</div>`:''}`}
  else if(o.t==='bos'){ic=`<div class="soruKart"><div class="no">Boşluğu doldur</div><div class="soruMetin buyukMetin">${o.on}<span class="bosYer">${cevapli?`<b class="${c.ok?'yesilY':'kirmiziY'}">${esc(c.v||'—')}</b>`:'……'}</span>${o.son}</div></div>
    ${cevapli?`<div class="cozum ${c.ok?'iyi':'kotu'}">${c.ok?'✅ Doğru!':'❌ Doğru cevap: <b>'+esc(o.c)+'</b>'}</div>`:`<div class="bosSecenek">${(o.s||[o.c]).map((x,j)=>`<button class="bosBtn" data-bs="${j}">${esc(x)}</button>`).join('')}</div>`}`}
  else if(o.t==='sur'){if(!cevapli&&!(O._sur&&O._sur.i===O.i&&O._sur.id===O.id))O._sur={i:O.i,id:O.id,yer:o.grup.map(()=>null)};const yer=cevapli?c.slice():O._sur.yer;const kullanilan=yer.filter(Boolean);
    const banka=cevapli?'':`<div class="cipBank ust">${o.havuz.map(h=>kullanilan.includes(h)?`<span class="surCip bos">${esc(h)}</span>`:`<button class="surCip" data-cip="${esc(h)}" draggable="true">${esc(h)}</button>`).join('')}</div>`;
    ic=`<div class="soruKart"><div class="no">Üstteki kelimeleri doğru boşluklara sürükle ya da önce kelimeye, sonra boşluğa dokun</div>${banka}${o.grup.map((g,j)=>`<div class="surCumle">${favDugme(o,j)} ${g.on}<span class="surSlot${yer[j]?' dolu':''}${cevapli?(yer[j]===g.c?' dogru':' yanlis'):''}" data-slot="${j}">${yer[j]?esc(yer[j]):'&nbsp;'}</span>${g.son}${cevapli&&yer[j]!==g.c?` <small class="yesilY">→ ${esc(g.c)}</small>`:''}</div>`).join('')}</div>
    ${cevapli?`<div class="cozum">${o.grup.filter((g,j)=>yer[j]===g.c).length}/${o.grup.length} doğru yerleştirdin.</div>`:`<button class="btn tam" id="surKontrol" ${yer.every(Boolean)?'':'disabled'}>Kontrol et</button>`}`}
  else if(o.t==='kart'){const acik=!!c;const bilindi=c===true?true:(c&&typeof c==='object'?c.bil:undefined);const okunan=O.cevap.filter(kartBitti).length;
    ic=`<div class="cevirKart${acik?' cevrik':''}" id="kart"><div class="yuz on"><small>Bilgi kartı ${O.i+1}</small><div>${o.on}<span class="bosYer">……</span>${o.son}</div><small class="soluk">Düşün, sonra kartı çevirmek için dokun</small></div><div class="yuz arka"><small>Cevap</small><div class="buyukCevap">${esc(o.c)}</div><div class="kucuk">${o.on}<b>${esc(o.c)}</b>${o.son}</div>${(o.y||[]).length?`<div class="kucuk karisan">⚠️ Karıştırılmaması gerekenler: ${o.y.map(esc).join(', ')}</div>`:''}</div></div>
    ${acik?(bilindi===undefined?`<div class="izgara2 dyBtnlar" style="margin-top:10px"><button class="dyBtn d" data-kb="1">✔ Doğru bildim</button><button class="dyBtn y" data-kb="0">✖ Bilemedim</button></div>`:`<div class="cozum ${bilindi?'iyi':'kotu'}">${bilindi?'✅ Doğru bildin.':'📌 Bilemedin. Bu bilgi <b>Yanlışlarım</b> bölümüne eklendi; tekrarlarda karşına çıkacak.'} <button class="link kucuk" data-kb="${bilindi?0:1}">Değiştir</button></div>`):''}
    <div class="satir arada"><small class="soluk">İşaretlenen kart: ${okunan}/${n} · Kartı çevir, sonra “Doğru bildim” ya da “Bilemedim” seç</small>${favDugme(o)}</div>
    <div class="izgara2" style="margin-top:8px"><button class="btn cizgi" id="kOnceki" ${O.i?'':'disabled'}>‹ Önceki</button><button class="btn" id="kSonraki">${O.i<n-1?'Sonraki ›':'Bitir'}</button></div>`;ileriYazi=null}
  else if(o.t==='mc'){ic=`<div class="soruKart"><div class="satir arada"><div class="no">Soru ${O.i+1}</div>${favDugme(o)}</div><div class="soruMetin">${o.q}</div></div>
    ${o.o.map((x,j)=>`<button class="secenek${cevapli?(j===o.a?' dogru':j===c.v?' yanlis':''):''}" data-s="${j}" ${cevapli?'disabled':''}><span class="harf">${HARF[j]}</span><span class="metin">${x}</span>${cevapli&&j===o.a?'<em class="etiket">Doğru</em>':cevapli&&j===c.v?'<em class="etiket">Senin cevabın</em>':''}</button>`).join('')}
    ${cevapli?`<div class="cozum ${c.ok?'iyi':'kotu'}">${c.ok?'✅ Doğru!':'❌ Doğru cevap: '+HARF[o.a]}<br>${o.c||''}</div><button class="link kucuk" id="hataBildir">Bu soruda hata mı var? Bildir</button>`:''}`}
  e.innerHTML=`<div class="oturum">${ust}${ic}${cevapli&&ileriYazi?`<button class="btn tam" id="ileri" style="margin-top:12px">${ileriYazi}</button>`:''}</div>`;
  $('#cik').onclick=oturumCikis;favBagla(e,O);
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
    D.oneri.unshift(kayit);kaydet();modalKapat();toast('Not kaydedildi.')}}

// ---------- SONUÇ ----------
EKRAN.sonuc={sekme:'dersler',baslik:()=>'Sonuç',ciz(e){const s=window._sonOturum;if(!s){git('ana');return}const k=s.konu;const esik=s.esik||70;const renk=s.gecti?'var(--iyi)':s.yuzde>=esik-15?'var(--orta)':'var(--kotu)';
  let baslik='',mesaj='',btn='';
  if(s.tur==='yanlis'){baslik='Yanlış tekrarı bitti';mesaj=`${s.d}/${s.top} doğru. Üst üste iki kez doğru cevapladığın yanlışlar “öğrenildi” sayılır.`;btn=`<button class="btn tam" onclick="git('yanlis')">Yanlışlarıma dön</button>`}
  else if(s.fetih){baslik='🏆 Konu başarıyla tamamlandı!';mesaj=`“${esc(KONU[k].ad)}” artık senin. Üst Düzey Test’i %${s.yuzde} ile geçtin. Bu fetih seviye ilerlemene eklendi.`}
  else if(s.yeniAsama){baslik='🎖️ '+OTURUM_AD[s.tur]+' geçildi!';mesaj=s.tur==='kart'?`${s.d}/${s.top} kartı okudun. Sıradaki aşama: <b>${ASAMA_AD[s.yeniAsama]}</b>.`:`%${s.yuzde} başarı (baraj %${esik}). Sıradaki aşama: <b>${ASAMA_AD[s.yeniAsama]}</b>.`}
  else if(!s.gecti){baslik=OTURUM_AD[s.tur]+': %'+s.yuzde;mesaj=`Geçmek için %${esik} gerekiyor. Pes etmek yok: bu kısım <b>farklı sorularla</b> baştan başlayacak. Yanlışların ayrıca “Yanlışlarım”da öğretiliyor.`}
  else {baslik=OTURUM_AD[s.tur]+': %'+s.yuzde;mesaj='Tekrar çalışması kaydedildi.'}
  if(!btn&&k){const st=konuDurum(k);if(st.asama!=='tamam')btn=`<button class="btn tam" data-bas="${st.asama}">${ASAMA_IKON[st.asama]} ${s.yeniAsama?ASAMA_AD[st.asama]+'’ne başla':'Farklı sorularla tekrar başla'}</button>`;
    btn+=`<button class="btn cizgi tam" style="margin-top:8px" onclick="git('konu',{k:'${k}'})">Konu sayfasına dön</button>`}
  const yanlislar=s.ogeler.map((o,i)=>({o,c:s.cevap[i]})).filter(x=>x.o.t!=='kart'&&ogeDogruSayisi(x.o,x.c)<ogePuan(x.o));
  e.innerHTML=`<div class="kart" style="text-align:center">${halka(s.yuzde/100,'%'+s.yuzde,renk,110)}<h2 style="margin:10px 0 4px">${baslik}</h2><p class="kucuk">${mesaj}</p><small class="soluk">${s.d}/${s.top} ${s.tur==='kart'?'kart okundu':'doğru'} · ${Math.floor(s.sureSn/60)} dk ${s.sureSn%60} sn</small></div>
   ${btn}
   ${yanlislar.length?`<div class="bolumBaslik">Öğrenmen gerekenler (${yanlislar.length})</div>`+yanlislar.slice(0,35).map(({o,c})=>`<div class="kart kucuk">${ogrenHtml(o,c)}</div>`).join(''):''}`;
  $$('[data-bas]',e).forEach(b=>b.onclick=()=>oturumBaslat(b.dataset.bas,k))}};
function ogrenHtml(o,c){if(o.t==='mc')return `<div>${o.q}</div><p>✅ <b>${o.o[o.a]}</b>${c&&c.v!=null&&o.o[c.v]!==undefined?` <span class="soluk">(senin cevabın: ${o.o[c.v]})</span>`:''}</p><div class="cozum">${o.c||''}</div>`;
  if(o.t==='dy')return `<div>“${o.s}”</div><p>${o.dogru?'✅ Bu bilgi <b>doğruydu</b>.':'❌ Bu bilgi yanlıştı. Doğrusu: <b>'+esc(o.duz)+'</b>'}</p>`;
  if(o.t==='bos')return `<div>${o.on}<b class="yesilY">${esc(o.c)}</b>${o.son}</div>${c&&c.v?`<small class="soluk">Senin cevabın: ${esc(c.v)}</small>`:''}`;
  if(o.t==='sur')return o.grup.filter((g,j)=>!c||c[j]!==g.c).map(g=>`<div>${g.on}<b class="yesilY">${esc(g.c)}</b>${g.son}</div>`).join('');return ''}

// ---------- YANLIŞLARIM ----------
EKRAN.yanlis={baslik:()=>'Yanlışlarım',ciz(e,a){const sek=(a&&a.s)||'acik';const ac=D.yanlis.filter(w=>!w.ogrenildi),og=D.yanlis.filter(w=>w.ogrenildi);const vadeli=ac.filter(w=>(w.vade||0)<=Date.now()).length;
  const L=sek==='acik'?ac:og;
  e.innerHTML=`<div class="kart"><div class="izgara3" style="text-align:center"><div><b class="sayi">${ac.length}</b><small class="soluk">öğrenilecek</small></div><div><b class="sayi">${vadeli}</b><small class="soluk">bugün tekrar</small></div><div><b class="sayi">${og.length}</b><small class="soluk">öğrenildi</small></div></div>
    <button class="btn tam" style="margin-top:10px" onclick="yanlisOturumu()" ${ac.length?'':'disabled'}>🔁 Tekrar et (${Math.min(12,ac.length)} soru)</button><p class="soluk kucuk" style="margin:8px 0 0">Her yanlış 1, 3 ve 7 gün sonra yeniden sorulur (ana sayfada kırmızı halka). Üçünde de doğru yaptığında öğrenilmiş sayılır.</p></div>
   <div class="sekmeler"><button data-s="acik" class="${sek==='acik'?'aktif':''}">Öğrenilecekler</button><button data-s="og" class="${sek==='og'?'aktif':''}">Öğrendiklerim</button></div>
   ${L.length?L.slice(0,80).map(w=>`<div class="kart kucuk yanlisKart"><div class="satir arada"><span class="cip">${w.konu&&KONU[w.konu]?esc(KONU[w.konu].ad):'Genel'}</span><small class="soluk">${new Date(w.tarih).toLocaleDateString('tr-TR')}</small></div>${ogrenHtml(w.veri,w.t==='mc'?{v:w.secim}:w.t==='bos'?{v:w.secim}:null)}<div class="satir" style="gap:14px;margin-top:6px">${w.ogrenildi?'':`<button class="link kucuk" data-og="${w.id}">✔ Öğrendim</button>`}<button class="link kucuk" data-sil="${w.id}">🗑️ Sil</button></div></div>`).join(''):bosKart(sek==='acik'?'🎯':'📚',sek==='acik'?'Öğrenilecek yanlışın yok':'Henüz öğrenilmiş yanlış yok',sek==='acik'?'Etkinliklerde yaptığın yanlışlar burada toplanır ve sana öğretilir.':'Tekrarlarda doğru yaptıkların buraya taşınır.')}`;
  $$('.sekmeler button',e).forEach(b=>b.onclick=()=>git('yanlis',{s:b.dataset.s},true));
  $$('[data-og]',e).forEach(b=>b.onclick=()=>{anlik();const w=D.yanlis.find(x=>x.id===b.dataset.og);if(w){w.ogrenildi=true;w.ogrenmeT=Date.now()}kaydet();EKRAN.yanlis.ciz(e,a);toast('Öğrenildi olarak işaretlendi.',()=>{geriAl()})});
  $$('[data-sil]',e).forEach(b=>b.onclick=()=>{anlik();const i=D.yanlis.findIndex(x=>x.id===b.dataset.sil);const w=D.yanlis.splice(i,1)[0];kaydet();EKRAN.yanlis.ciz(e,a);toast('Silindi.',()=>{D.yanlis.splice(i,0,w);kaydet();EKRAN.yanlis.ciz(e,a)})})}};
