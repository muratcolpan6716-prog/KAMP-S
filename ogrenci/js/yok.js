// ===== KAMPÜS — Hedef bölüm: şehir → üniversite → bölüm seçimi, son 3 yılın taban puanı ve başarı sırası (veri: YÖK Atlas) =====
'use strict';
let YOK_BEKLE=null;
// Veri dosyası büyük olduğu için yalnız bu ekran açılınca yüklenir (uygulamanın içindedir, internet gerekmez)
function yokYukle(bitince){if(window.YOK){bitince(true);return}if(YOK_BEKLE){YOK_BEKLE.push(bitince);return}YOK_BEKLE=[bitince];
  const son=ok=>{const L=YOK_BEKLE;YOK_BEKLE=null;if(ok)yokHazirla();L.forEach(f=>f(ok))};
  const s=document.createElement('script');s.src='data/yok.js';s.onload=()=>son(!!window.YOK);s.onerror=()=>{s.remove();son(false)};document.body.appendChild(s)}
function yokHazirla(){const Y=window.YOK;Y.kod={};Y.kucuk=Y.p.map((p,i)=>{Y.kod[p[0]]=i;return yokNorm([Y.bol[p[4]],Y.uni[p[2]][0],Y.il[p[1]],Y.fak[p[3]],Y.dil[p[7]],Y.bur[p[6]]].join(' '))})}
function yokNorm(s){return String(s||'').toLocaleLowerCase('tr').replace(/[âàá]/g,'a').replace(/î/g,'i').replace(/û/g,'u').replace(/[ıi]/g,'i').replace(/ş/g,'s').replace(/ç/g,'c').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ö/g,'o').replace(/[^a-z0-9]+/g,' ').trim()}
function yokKodBul(t){t=String(t||'');const m=t.match(/(?:[?&\/]y=|detay\/)(\d{6,12})/)||t.match(/\b(\d{9})\b/);return m?m[1]:''}
function yokLink(h){const kod=String(h.kod||'').replace(/\D/g,'');return 'https://yokatlas.yok.gov.tr/'+(kod?'detay/'+kod:'')}
function yokYer(h){return [h.uni,h.il&&!String(h.uni).includes(h.il)?h.il:''].filter(Boolean).join(' · ')}
function yokPuan(v){return +v>0?(+v).toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2}):'—'}
function yokSira(v){return +v>0?tamsay(+v):'—'}
// Program satırı: [kod, il, üniversite, fakülte, bölüm, puan türü, burs, dil, öğretim, kont26, puan26, sıra26, kont25, puan25, sıra25, kont24, puan24, sıra24]
function yokBilgi(i){const Y=window.YOK,p=Y.p[i];return {i,kod:String(p[0]),il:Y.il[p[1]],uni:Y.uni[p[2]][0],tur:Y.uni[p[2]][1],fak:Y.fak[p[3]],bolum:Y.bol[p[4]],pt:p[5],burs:Y.bur[p[6]],dil:Y.dil[p[7]],ogr:Y.ogr[p[8]],
  yillar:Y.y.map((y,n)=>({yil:y,kontenjan:p[9+n*3]||'',taban:p[10+n*3]||'',sira:p[11+n*3]||''})).reverse()}}
function yokHedef(i){const b=yokBilgi(i);return {id:'h'+Date.now()+'_'+b.kod,kod:b.kod,uni:b.uni,bolum:b.bolum,fak:b.fak,il:b.il,burs:b.burs,dil:b.dil,ogr:b.ogr,pt:b.pt,yillar:b.yillar,yk:1,tarih:Date.now()}}
function tabanCubuk(h){const y=(h.yillar||[]).filter(x=>+x.taban>0).sort((a,b)=>a.yil-b.yil);if(y.length<2)return '';const mx=Math.max(...y.map(x=>+x.taban)),mn=Math.min(...y.map(x=>+x.taban));
  return `<div class="cubuklar tabanC">${y.map(x=>`<div><i style="height:${20+((+x.taban-mn)/Math.max(1,mx-mn))*45}px"></i><small>${x.yil}</small><b>${(+x.taban).toFixed(0)}</b></div>`).join('')}</div>`}
function yokEtiket(h){return [h.burs,h.dil&&h.dil!=='Türkçe'?h.dil:'',h.ogr&&!/^Örgün/.test(h.ogr)?h.ogr:''].filter(Boolean).map(x=>`<span class="cip">${esc(x)}</span>`).join(' ')}
function yokTablo(h){const L=(h.yillar||[]).filter(y=>+y.taban>0||+y.sira>0||h.yk).slice().sort((a,b)=>b.yil-a.yil);if(!L.length)return '<p class="soluk kucuk">Bu bölüm için puan yazılmamış.</p>';
  return `<table class="tablo yokTablo"><tr><th>Yıl</th><th class="s">Taban puan</th><th class="s">Başarı sırası</th><th class="s">Kontenjan</th></tr>${L.map((y,i)=>{const o=L[i+1];const f=o&&+o.sira>0&&+y.sira>0?+o.sira- +y.sira:0;return `<tr><td>${esc(y.yil)}</td><td class="s"><b>${yokPuan(y.taban)}</b></td><td class="s">${yokSira(y.sira)}${f?` <small class="${f>0?'yokYuk':'yokDus'}" title="Bir önceki yıla göre">${f>0?'▲':'▼'}</small>`:''}</td><td class="s">${+y.kontenjan>0?tamsay(+y.kontenjan):'—'}</td></tr>`}).join('')}</table>`}

// ---------- Seçici: Hedef ekranı ve Koçluk Sistemi aynı seçiciyi kullanır ----------
// ayar: {ekli:kod=>bool, ekle:hedef=>void, cikar:kod=>void}
function yokSecici(kap,ayar){const F=D.taslak.yok=D.taslak.yok||{il:'',uni:'',tur:'',ara:''};const Y=window.YOK;let gos=30;
  const trs=(a,b)=>a.localeCompare(b,'tr');
  kap.innerHTML=`<label class="alan"><span><span class="adimNo">1</span> Şehir</span><select id="ykIl"><option value="">Bütün şehirler</option>${Y.il.map((x,i)=>[x,i]).sort((a,b)=>trs(a[0],b[0])).map(([x,i])=>`<option value="${i}" ${F.il===String(i)?'selected':''}>${esc(x)}</option>`).join('')}</select></label>
   <label class="alan"><span><span class="adimNo">2</span> Üniversite</span><select id="ykUni"></select></label>
   <label class="alan"><span><span class="adimNo">3</span> Bölüm</span><input type="search" id="ykAra" value="${esc(F.ara)}" placeholder="Bölüm adı (ör. hukuk)" autocomplete="off"></label>
   <div class="yokTur" role="group" aria-label="Program türü">${[['','Hepsi'],['L','4 yıllık ve üstü'],['O','2 yıllık']].map(x=>`<button data-yt="${x[0]}" class="${F.tur===x[0]?'aktif':''}">${x[1]}</button>`).join('')}</div>
   <div id="ykListe"></div>`;
  const uniDoldur=()=>{const s=new Set();Y.p.forEach(p=>{if(F.il===''||p[1]===+F.il)s.add(p[2])});if(F.uni!==''&&!s.has(+F.uni))F.uni='';
    $('#ykUni',kap).innerHTML=`<option value="">${F.il===''?'Bütün üniversiteler':'Bu şehirdeki bütün üniversiteler'} (${s.size})</option>`+[...s].map(i=>[Y.uni[i][0],i]).sort((a,b)=>trs(a[0],b[0])).map(([x,i])=>`<option value="${i}" ${F.uni===String(i)?'selected':''}>${esc(x)}</option>`).join('')};
  const liste=()=>{const k=$('#ykListe',kap);const kod=yokKodBul(F.ara);const w=yokNorm(F.ara).split(' ').filter(Boolean);
    if(!kod&&F.uni===''&&w.join('').length<3){k.innerHTML=`<p class="soluk kucuk yokBos">${F.il===''?'Önce şehrini ya da üniversiteni seç; istersen yalnız bölüm adını yazıp bütün Türkiye’de ara.':'Şimdi üniversiteni seç ya da bölüm adını yaz.'}</p>`;return}
    let L=[];if(kod){if(Y.kod[kod]!=null)L=[Y.kod[kod]]}
    else for(let i=0;i<Y.p.length;i++){const p=Y.p[i];if(F.il!==''&&p[1]!==+F.il)continue;if(F.uni!==''&&p[2]!==+F.uni)continue;if(F.tur&&(p[5]==='TYT')!==(F.tur==='O'))continue;const m=' '+Y.kucuk[i];if(w.length&&!w.every(x=>m.includes(' '+x)))continue;L.push(i)}
    const bn=F.ara&&!kod?w[0]:'';const pu=i=>{const p=Y.p[i];return bn&&(' '+yokNorm(Y.bol[p[4]])).includes(' '+bn)?0:1};
    const sr=i=>{const p=Y.p[i];return +p[11]||+p[14]||+p[17]||9e9};
    if(F.uni!==''&&!w.length)L.sort((a,b)=>trs(Y.bol[Y.p[a][4]],Y.bol[Y.p[b][4]])||sr(a)-sr(b));else L.sort((a,b)=>pu(a)-pu(b)||sr(a)-sr(b));
    if(!L.length){k.innerHTML=`<p class="soluk kucuk yokBos">${kod?'Bu bağlantıdaki program 2026 kılavuzunda bulunamadı.':'Bu seçimle bölüm bulunamadı. Yazdığın adı kısalt ya da şehir seçimini genişlet.'}</p>`;return}
    k.innerHTML=`<p class="soluk kucuk" style="margin:8px 2px">${tamsay(L.length)} bölüm bulundu${F.uni===''||w.length?' · başarı sırasına göre':''}</p>`+L.slice(0,gos).map(i=>{const b=yokBilgi(i);const s=b.yillar.slice().reverse().find(y=>+y.taban>0);const v=ayar.ekli(b.kod);
      return `<div class="yokSatir${v?' ekli':''}"><div class="orta"><b>${esc(b.bolum)}</b><small class="soluk">${esc(yokYer(b))}</small><small>${esc(b.pt)}${s?` · ${s.yil}: <b>${yokPuan(s.taban)}</b> puan · ${yokSira(s.sira)}. sıra`:' · taban puan yok'}</small>${yokEtiket(b)}</div><button class="btn ${v?'cizgi':''} kucukb" data-yek="${b.kod}" aria-label="${esc(b.bolum)} ${v?'çıkar':'ekle'}">${v?'✓ Eklendi':'＋ Ekle'}</button></div>`}).join('')+(L.length>gos?`<button class="btn cizgi tam" id="ykDaha">Daha fazla göster (${tamsay(L.length-gos)})</button>`:'');
    $$('[data-yek]',k).forEach(b=>b.onclick=()=>{const kd=b.dataset.yek;if(ayar.ekli(kd))ayar.cikar(kd);else ayar.ekle(yokHedef(Y.kod[kd]));liste()});
    const d=$('#ykDaha',k);if(d)d.onclick=()=>{gos+=60;liste()}};
  uniDoldur();liste();
  $('#ykIl',kap).onchange=ev=>{F.il=ev.target.value;gos=30;uniDoldur();kaydet();liste()};
  $('#ykUni',kap).onchange=ev=>{F.uni=ev.target.value;gos=30;kaydet();liste()};
  let z;$('#ykAra',kap).oninput=ev=>{F.ara=ev.target.value;gos=30;clearTimeout(z);z=setTimeout(()=>{kaydet();liste()},180)};
  $$('[data-yt]',kap).forEach(b=>b.onclick=()=>{F.tur=b.dataset.yt;gos=30;$$('[data-yt]',kap).forEach(x=>x.classList.toggle('aktif',x===b));kaydet();liste()})}
function yokYukleniyor(kap,bitince){if(window.YOK){bitince();return}kap.innerHTML='<p class="soluk kucuk yokBos">Bölüm listesi hazırlanıyor…</p>';yokYukle(ok=>{if(!kap.isConnected)return;if(ok)bitince();else kap.innerHTML='<p class="kucuk yokBos">⚠️ Bölüm listesi açılamadı. Uygulamayı kapatıp yeniden aç.</p>'})}

// ---------- HEDEFLERİM ----------
function hedefKarsilastirHtml(L){return `<table class="tablo" style="width:100%;font-size:11px;border-collapse:collapse"><tr><th>Üniversite / Bölüm</th><th>Tür</th>${YOK_YILLAR(L).map(y=>`<th>${y} puan</th><th>${y} sıra</th>`).join('')}</tr>${L.map(h=>`<tr><td><b>${esc(h.bolum||'Bölüm')}</b><br>${esc([yokYer(h),h.burs].filter(Boolean).join(' · '))}</td><td>${esc(h.pt)}</td>${YOK_YILLAR(L).map(y=>{const x=(h.yillar||[]).find(z=>+z.yil===y)||{};return `<td>${yokPuan(x.taban)}</td><td>${yokSira(x.sira)}</td>`}).join('')}</tr>`).join('')}</table><p style="font-size:10px">Kaynak: YÖK Atlas, tercih kılavuzu verileri (24.12.2026). “—”: o yıl için açıklanmış puan yok.</p>`}
function YOK_YILLAR(L){return [...new Set(L.flatMap(h=>(h.yillar||[]).filter(y=>+y.taban>0||h.yk).map(y=>+y.yil)))].sort((a,b)=>b-a).slice(0,3)}
EKRAN.hedefler={baslik:()=>yoneticiMi()?'YÖK Atlas':'Hedeflerim',ciz(e){const og=yoneticiMi();
  e.innerHTML=`<div class="kart yokKart"><h3 style="margin-top:0">🎯 ${og?'Bölüm ekle ve karşılaştır':'Hedef bölüm ekle'}</h3><div id="yokSec"></div>
    <a class="btn cizgi tam yokAtlas" href="https://yokatlas.yok.gov.tr/" target="_blank" rel="noopener noreferrer">🔗 YÖK Atlas’ı aç</a>
    <p class="soluk kucuk" style="margin:6px 0 0">YÖK Atlas’ta beğendiğin bölümün bağlantısını kopyalayıp <b>Bölüm</b> kutusuna yapıştırırsan o bölüm burada karşına çıkar.</p></div><div id="hdListe"></div>`;
  const kutu=$('#hdListe',e);
  const ciz=()=>{const L=D.hedefler;
    kutu.innerHTML=(L.length?`<div class="bolumBaslik satir arada"><span>${og?'Eklediğim bölümler':'Hedeflerim'} (${L.length})</span>${L.length>1?'<button class="link kucuk" id="hdKar">📊 Karşılaştır / yazdır</button>':''}</div><div id="hdKap">`+L.map(h=>{const r=hedefDonut(h);
      return `<div class="kart hedefKart ${og?'':r.tur||''}" data-id="${h.id}"><div class="satir arada" style="align-items:flex-start"><div class="orta"><b>${esc(h.bolum||'Bölüm adı yazılmadı')}</b><br><small>${esc(yokYer(h)||'Üniversite yazılmadı')}</small><br><small class="soluk">${esc([h.pt,h.fak].filter(Boolean).join(' · '))}</small> ${yokEtiket(h)}</div>${L.length>1?'<span class="tutamac" title="Sürükleyerek sırala">⋮⋮</span>':''}</div>
       ${yokTablo(h)}${tabanCubuk(h)}${og?'':`${r.t?`<div class="satir arada kucuk"><span>Tahmini yerleştirme puanın</span><b>${tamsay(r.t.yer)}</b></div>`:''}${r.m.map(m=>`<p class="kucuk">${m}</p>`).join('')}`}
       <div class="satir yokDugme"><a class="btn ikincil kucukb" href="${yokLink(h)}" target="_blank" rel="noopener noreferrer">🔗 ${h.kod?'YÖK Atlas sayfası':'YÖK Atlas'}</a>${h.yk?'':`<button class="btn cizgi kucukb" data-duz="${h.id}">✏️ Düzenle</button>`}<button class="btn cizgi kucukb" data-sil="${h.id}">🗑️ Sil</button></div></div>`}).join('')+'</div>'
      :bosKart('🎯',og?'Henüz bölüm eklemedin':'Henüz hedef eklemedin','Yukarıdan şehir, üniversite ve bölümü seçip “Ekle”ye bas. Birden çok bölüm ekleyebilirsin.'))+
     (og?'':`<p class="soluk kucuk">Tahmini puan; son girdiğin TYT ve AYT/YDT netlerine, yaygın kullanılan yaklaşık katsayılara ve diploma notuna göre hesaplanır. Gerçek puan ÖSYM’nin standart sapma hesabına bağlıdır; bu nedenle sonuç yol gösterici bir tahmindir.</p>`)+
     `<p class="soluk kucuk">Puan ve sıralamalar YÖK Atlas’ın 24.12.2026 tarihli verileridir ve uygulamanın içindedir. “—”, o yıl için açıklanmış puan olmadığını gösterir. ▲ sıralamanın yükseldiğini (daha iyi derece istendiğini), ▼ gerilediğini anlatır. Tercih yaparken ÖSYM kılavuzunu esas al.</p>`;
    $$('[data-duz]',kutu).forEach(b=>b.onclick=()=>git('hedef',{id:b.dataset.duz}));
    $$('[data-sil]',kutu).forEach(b=>b.onclick=()=>{anlik();const i=D.hedefler.findIndex(x=>x.id===b.dataset.sil);const h=D.hedefler.splice(i,1)[0];kaydet();hep();toast('Bölüm silindi.',()=>{D.hedefler.splice(i,0,h);kaydet();if(mevcut==='hedefler')git('hedefler',null,true)})});
    $('#hdKar')&&($('#hdKar').onclick=()=>onizlemeAc(og?'Bölüm Karşılaştırması':'Hedef Bölümlerim',[`<h1 style="font-size:20px;margin:0 0 8px">${og?'Bölüm Karşılaştırması':'Hedef Bölümlerim'}</h1>`+hedefKarsilastirHtml(D.hedefler)],'Hedef Bolumler'));
    if(L.length>1)surukle($('#hdKap'),'.hedefKart',ids=>{anlik();D.hedefler.sort((a,b)=>ids.indexOf(a.id)-ids.indexOf(b.id));kaydet()})};
  const sec=$('#yokSec',e);
  const secCiz=()=>yokSecici(sec,{ekli:k=>D.hedefler.some(h=>String(h.kod)===k),
    ekle:h=>{anlik();D.hedefler.unshift(h);kaydet();ciz();const k=$('.hedefKart',kutu);k&&k.classList.add('vurgu');toast(h.bolum+' eklendi. Son 3 yılın puanları aşağıda.')},
    cikar:k=>{anlik();D.hedefler=D.hedefler.filter(h=>String(h.kod)!==k);kaydet();ciz();toast('Bölüm listeden çıkarıldı.',()=>{geriAl()})}});
  const hep=()=>{ciz();if(window.YOK)secCiz()};
  ciz();yokYukleniyor(sec,secCiz)}};

// ---------- Elle girilmiş eski hedefler ----------
EKRAN.hedef={sekme:'hedefler',baslik:()=>'Hedef Bölüm',ciz(e,a){const h=a&&D.hedefler.find(x=>x.id===a.id);if(!h){git('hedefler',null,true);return}
  e.innerHTML=`<div class="kart"><h3 style="margin-top:0">✨ Son 3 yılı otomatik doldur</h3><p class="soluk kucuk">Bu hedefi önceki sürümde elle yazmıştın. Aşağıdan doğru bölümü seçersen puanlar YÖK Atlas verisiyle yenilenir.</p><div id="hOneri"></div></div>
   <div class="kart"><label class="alan">Üniversite<input type="text" data-f="uni" value="${esc(h.uni)}"></label><label class="alan">Bölüm<input type="text" data-f="bolum" value="${esc(h.bolum)}"></label>
   <label class="alan">Puan türü<select data-f="pt">${['SAY','EA','SÖZ','DİL','TYT'].map(x=>`<option ${h.pt===x?'selected':''}>${x}</option>`).join('')}</select></label>
   <table class="tablo hedefTablo"><tr><th>Yıl</th><th>Taban puan</th><th>Başarı sırası</th><th>Kontenjan</th></tr>${(h.yillar||[]).map((y,i)=>`<tr>${['yil','taban','sira','kontenjan'].map(f=>`<td><input type="number" step="any" data-y="${i}" data-a="${f}" value="${esc(y[f])}"></td>`).join('')}</tr>`).join('')}</table></div>
   <button class="btn tam" onclick="git('hedefler')">Tamam</button>`;
  alanBagla(e,h);$$('[data-y]',e).forEach(i=>i.oninput=()=>{h.yillar[+i.dataset.y][i.dataset.a]=i.value;kaydet()});
  const k=$('#hOneri');yokYukleniyor(k,()=>{const Y=window.YOK;let L=[];if(h.kod&&Y.kod[h.kod]!=null)L=[Y.kod[h.kod]];else{const w=yokNorm((h.uni||'')+' '+(h.bolum||'')).split(' ').filter(x=>x.length>2&&!/^(universitesi|universite)$/.test(x));if(w.length)for(let i=0;i<Y.p.length&&L.length<12;i++){const m=' '+Y.kucuk[i];if(w.every(x=>m.includes(' '+x)))L.push(i)}}
    k.innerHTML=L.length?L.map(i=>{const b=yokBilgi(i);return `<div class="yokSatir"><div class="orta"><b>${esc(b.bolum)}</b><small class="soluk">${esc(yokYer(b))}</small>${yokEtiket(b)}</div><button class="btn kucukb" data-yb="${i}">Bunu kullan</button></div>`}).join(''):'<p class="soluk kucuk">Yazdığın adla eşleşen bölüm bulunamadı. Hedeflerim ekranından listeden seçerek ekleyebilirsin.</p>';
    $$('[data-yb]',k).forEach(b=>b.onclick=()=>{anlik();const n=yokHedef(+b.dataset.yb);const eski=h.id;Object.assign(h,n,{id:eski});kaydet(true);toast('Son 3 yılın bilgileri yerleşti.',()=>{geriAl()});git('hedefler')})})}};
