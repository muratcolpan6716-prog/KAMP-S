// ===== KAMPÜS — hedefler, denemeler, gelişim, seviyeler, profil, ayarlar ve diğerleri =====
'use strict';
// ---------- HEDEFLERİM (YÖK Atlas) ----------
function yokLink(h){const kod=String(h.kod||'').replace(/\D/g,'');if(!kod)return 'https://yokatlas.yok.gov.tr/';return 'https://yokatlas.yok.gov.tr/'+(h.pt==='TYT'?'onlisans':'lisans')+'.php?y='+kod}
function tabanCubuk(h){const y=(h.yillar||[]).filter(x=>+x.taban>0).sort((a,b)=>a.yil-b.yil);if(!y.length)return '';const mx=Math.max(...y.map(x=>+x.taban)),mn=Math.min(...y.map(x=>+x.taban));
  return `<div class="cubuklar tabanC">${y.map(x=>`<div><i style="height:${20+((+x.taban-mn)/Math.max(1,mx-mn))*60}px"></i><small>${x.yil}</small><b>${(+x.taban).toFixed(0)}</b></div>`).join('')}</div>`}
EKRAN.hedefler={baslik:()=>'Hedeflerim',ciz(e){const L=D.hedefler;
  e.innerHTML=`<div class="kart kucuk"><b>🎯 Hedef bölümlerin</b><p class="soluk" style="margin:4px 0 0">“Hedef bölüm ekle”ye bas, üç kısa adımı izle: bölümü yaz, YÖK Atlas sayfasını bul, tabloyu kopyalayıp yapıştır. Puanları ben ayıklarım, deneme netlerine göre sana yol gösteririm.</p></div>
   ${L.map(h=>{const r=hedefDonut(h);const son=r.son;return `<div class="kart hedefKart ${r.tur||''}" data-h="${h.id}"><div class="satir arada"><div><b>${esc(h.uni||'Üniversite')}</b><br><small>${esc(h.bolum||'Bölüm')} · ${esc(h.pt)}</small></div>${son?`<div style="text-align:right"><b>${(+son.taban).toFixed(2)}</b><br><small class="soluk">${son.yil} taban${son.sira?' · '+tamsay(+son.sira)+'. sıra':''}</small></div>`:''}</div>
     ${tabanCubuk(h)}${r.t?`<div class="satir arada kucuk"><span>Tahmini yerleştirme puanın</span><b>${tamsay(r.t.yer)}</b></div>`:''}${r.m.map(m=>`<p class="kucuk">${m}</p>`).join('')}
     <div class="satir" style="gap:14px"><button class="link kucuk" data-duz="${h.id}">✏️ Düzenle</button><a class="link kucuk" href="${yokLink(h)}" target="_blank" rel="noopener noreferrer">🔗 YÖK Atlas’ta aç</a><button class="link kucuk" data-sil="${h.id}">🗑️ Sil</button></div></div>`}).join('')}
   <button class="btn tam" id="hEkle">➕ Hedef bölüm ekle</button>
   <a class="btn cizgi tam" style="margin-top:8px;display:block;text-align:center" href="https://yokatlas.yok.gov.tr/" target="_blank" rel="noopener noreferrer">🔗 YÖK Atlas’ı aç</a>
   <p class="soluk kucuk">Tahmini puan; son girdiğin TYT ve AYT/YDT netlerine, yaygın kullanılan yaklaşık katsayılara ve diploma notuna göre hesaplanır. Gerçek puan ÖSYM’nin standart sapma hesabına bağlıdır; bu nedenle sonuç yol gösterici bir tahmindir.</p>`;
  $('#hEkle').onclick=()=>{anlik();const yil=new Date().getFullYear();const h={id:'h'+Date.now(),uni:'',bolum:'',pt:puanTuru()==='TYT'?'TYT':puanTuru(),kod:'',yillar:[1,2,3,4,5].map(i=>({yil:yil-i,taban:'',sira:'',kontenjan:''})).reverse(),tarih:Date.now()};D.hedefler.unshift(h);kaydet();git('hedef',{id:h.id})};
  $$('[data-duz]',e).forEach(b=>b.onclick=ev=>{ev.stopPropagation();git('hedef',{id:b.dataset.duz})});
  $$('[data-sil]',e).forEach(b=>b.onclick=ev=>{ev.stopPropagation();anlik();const i=D.hedefler.findIndex(x=>x.id===b.dataset.sil);const h=D.hedefler.splice(i,1)[0];kaydet();EKRAN.hedefler.ciz(e);toast('Hedef silindi.',()=>{D.hedefler.splice(i,0,h);kaydet();EKRAN.hedefler.ciz(e)})})}};
function trSayi(t){t=String(t).trim();if(!t||t==='---'||t==='-')return '';if(t.includes(','))t=t.replace(/\./g,'').replace(',','.');else if(/^\d{1,3}(\.\d{3})+$/.test(t))t=t.replace(/\./g,'');const n=parseFloat(t);return isNaN(n)?'':n}
function yokKodBul(t){t=String(t||'');const m=t.match(/[?&]y=(\d{6,12})/)||t.match(/\b(\d{9})\b/);return m?m[1]:''}
function yokTabloOku(metin){const satirlar=String(metin||'').split(/\r?\n/).map(x=>x.replace(/\s+/g,' ').trim()).filter(Boolean);const sonuc={};
  const sayilar=x=>(x.match(/\d[\d.,]*/g)||[]);
  // 1) Başlık satırında yıllar, alt satırlarda etiket + değerler
  let yillar=null;for(const l of satirlar){const y=(l.match(/\b20[0-4]\d\b/g)||[]);if(y.length>=2&&y.length>=sayilar(l).length-1){yillar=y.map(Number);continue}
    if(!yillar)continue;const k=l.toLocaleLowerCase('tr');let alan=null;
    if(/taban|en küçük puan|en düşük puan|0,12 puan|son kişinin puanı/.test(k))alan='taban';else if(/başarı sıra|sıralama|en büyük sıra/.test(k))alan='sira';else if(/kontenjan/.test(k)&&!/yerleşen|ek/.test(k))alan='kontenjan';
    if(!alan)continue;const v=sayilar(l.replace(/0,12/g,'')).map(trSayi).filter(x=>x!=='');const fazla=v.length-yillar.length;const vv=fazla>0?v.slice(fazla):v;
    yillar.forEach((yl,ix)=>{if(vv[ix]===undefined)return;(sonuc[yl]=sonuc[yl]||{})[alan]=vv[ix]})}
  // 2) Satır başında yıl, ardından taban, sıra, kontenjan
  if(!Object.keys(sonuc).length)for(const l of satirlar){const m=l.match(/^(20[0-4]\d)\b(.*)$/);if(!m)continue;const v=sayilar(m[2]).map(trSayi).filter(x=>x!=='');const o={};
    v.forEach(x=>{if(o.taban===undefined&&x>100&&x<600&&!Number.isInteger(x))o.taban=x;else if(o.sira===undefined&&x>=600)o.sira=x;else if(o.kontenjan===undefined&&Number.isInteger(x)&&x<600)o.kontenjan=x});
    if(Object.keys(o).length)sonuc[+m[1]]=o}
  return sonuc}
EKRAN.hedef={sekme:'hedefler',baslik:()=>'Hedef Bölüm',ciz(e,a){const h=a&&D.hedefler.find(x=>x.id===a.id);if(!h){git('hedefler');return}
  const araLink=()=>h.kod?yokLink(h):'https://www.google.com/search?q='+encodeURIComponent('yokatlas '+(h.uni||'')+' '+(h.bolum||'')+' '+(h.pt==='TYT'?'önlisans':'lisans'));
  const dolu=h.yillar.filter(y=>+y.taban>0).length;
  e.innerHTML=`<div class="kart adimKart"><h3><span class="adimNo">1</span> Hedefini yaz</h3>
   <label class="alan">Üniversite<input type="text" data-f="uni" value="${esc(h.uni)}" placeholder="Örnek: Ankara Üniversitesi"></label>
   <label class="alan">Bölüm / Program<input type="text" data-f="bolum" value="${esc(h.bolum)}" placeholder="Örnek: Tarih Öğretmenliği"></label>
   <label class="alan">Puan türü<select data-f="pt">${['SAY','EA','SÖZ','DİL','TYT'].map(x=>`<option ${h.pt===x?'selected':''}>${x}</option>`).join('')}</select></label></div>
  <div class="kart adimKart"><h3><span class="adimNo">2</span> YÖK Atlas sayfasını bul</h3>
   <a class="btn ikincil tam" style="display:block;text-align:center" id="yokAc" href="${araLink()}" target="_blank" rel="noopener noreferrer">🔎 ${h.kod?'Programın YÖK Atlas sayfasını aç':'YÖK Atlas’ta bu bölümü ara'}</a>
   <p class="soluk kucuk">Açılan sayfada doğru üniversite ve bölümü seç. Sonra tarayıcının adres çubuğundaki bağlantıyı kopyalayıp aşağıya yapıştır; program kodunu ben bulurum.</p>
   <label class="alan">Sayfa bağlantısı<input type="url" id="yokUrl" placeholder="https://yokatlas.yok.gov.tr/lisans.php?y=..." value=""></label>
   <p class="kucuk" id="kodDurum">${h.kod?`✅ Program kodu: <b>${esc(h.kod)}</b>`:'<span class="soluk">Program kodu henüz yok.</span>'}</p></div>
  <div class="kart adimKart"><h3><span class="adimNo">3</span> Puanları getir</h3>
   <p class="soluk kucuk">YÖK Atlas sayfasında “Genel Bilgiler” tablosunu parmağınla seçip kopyala ve aşağıya yapıştır. Yıl, taban puan, başarı sırası ve kontenjanı ben ayıklayıp tabloya yazarım.</p>
   <textarea id="yokMetin" rows="4" placeholder="Kopyaladığın tabloyu buraya yapıştır"></textarea>
   <button class="btn tam" id="yokOku">✨ Puanları tabloya yerleştir</button>
   <p class="kucuk" id="okuDurum"></p></div>
  <div class="kart"><details ${dolu?'open':''}><summary><b>Son 5 yıl ${dolu?'· '+dolu+' yıl dolu':'· elle de yazabilirsin'}</b></summary><table class="tablo hedefTablo" style="margin-top:8px"><tr><th>Yıl</th><th>Taban puan</th><th>Başarı sırası</th><th>Kontenjan</th></tr>${h.yillar.map((y,i)=>`<tr><td><input type="number" data-y="${i}" data-a="yil" value="${esc(y.yil)}"></td><td><input type="number" step="0.00001" data-y="${i}" data-a="taban" value="${esc(y.taban)}"></td><td><input type="number" data-y="${i}" data-a="sira" value="${esc(y.sira)}"></td><td><input type="number" data-y="${i}" data-a="kontenjan" value="${esc(y.kontenjan)}"></td></tr>`).join('')}</table>
   <p class="soluk kucuk">KAMPÜS internete bağlanmaz; veriler yalnız senin yapıştırdığın ya da yazdığın bilgilerden gelir. Yazdıkların kendiliğinden kaydedilir.</p></details></div>
   <div class="kart" id="donut"></div><button class="btn tam" onclick="git('hedefler')">Tamam</button>`;
  const donut=()=>{const r=hedefDonut(h);$('#donut').innerHTML=`<h3>Koçunun dönütü</h3>${tabanCubuk(h)}${r.m.map(m=>`<p class="kucuk">${m}</p>`).join('')}`;const ya=$('#yokAc');ya.href=araLink();ya.textContent='🔎 '+(h.kod?'Programın YÖK Atlas sayfasını aç':'YÖK Atlas’ta bu bölümü ara')};
  alanBagla(e,h,donut);$$('[data-y]',e).forEach(i=>i.oninput=()=>{h.yillar[+i.dataset.y][i.dataset.a]=i.value;kaydet();donut()});
  $('#yokUrl').oninput=ev=>{const k=yokKodBul(ev.target.value);if(k){anlik();h.kod=k;if(/onlisans/.test(ev.target.value))h.pt='TYT';kaydet();$('#kodDurum').innerHTML=`✅ Program kodu bulundu: <b>${esc(k)}</b>`;donut()}else if(ev.target.value.trim())$('#kodDurum').innerHTML='<span class="soluk">Bu bağlantıda program kodu bulamadım. YÖK Atlas’ta programın kendi sayfasını açtığından emin ol.</span>'};
  $('#yokOku').onclick=()=>{const t=$('#yokMetin').value;const k=yokKodBul(t);if(k&&!h.kod)h.kod=k;const r=yokTabloOku(t);const yl=Object.keys(r).map(Number).sort((x,y)=>y-x).slice(0,5);
    if(!yl.length){$('#okuDurum').innerHTML='⚠️ Metinde yıl ve puan bulamadım. Tabloyu yıllarla birlikte kopyaladığından emin ol ya da aşağıdaki tabloya elle yaz.';return}
    anlik();h.yillar=yl.slice().reverse().map(y=>({yil:y,taban:r[y].taban??'',sira:r[y].sira??'',kontenjan:r[y].kontenjan??''}));while(h.yillar.length<5)h.yillar.unshift({yil:(h.yillar[0]?h.yillar[0].yil:new Date().getFullYear())-1,taban:'',sira:'',kontenjan:''});
    kaydetBildir(yl.length+' yılın bilgisi tabloya yerleşti.');EKRAN.hedef.ciz(e,a)};
  donut()}};

// ---------- DENEME NETLERİM ----------
function denemeAlanlari(tur){if(tur==='TYT')return NET_ALAN.TYT;if(tur==='YDT')return NET_ALAN.YDT;const L=AYT_ALAN[puanTuru()]||[];return NET_ALAN.AYT.filter(a=>L.includes(a[0])||puanTuru()==='TYT')}
EKRAN.denemeler={baslik:()=>'Deneme Netlerim',ciz(e){const t=D.taslak.deneme=D.taslak.deneme||{ad:'',tur:'TYT',tarih:gun(),netler:{}};const A=denemeAlanlari(t.tur);
  const turler=['TYT'].concat(puanTuru()==='DİL'?['YDT']:puanTuru()==='TYT'?[]:['AYT']);
  const puanSatir=()=>{if(!Object.keys(t.netler).length)return '<span class="soluk">Netlerini yazınca bu denemeye göre tahmini puanın burada görünür.</span>';const n=Object.assign({},sonNetler().n,t.netler);const pt=t.tur==='TYT'?'TYT':puanTuru();const p=puanHesap(n,pt);return `Bu denemeyle tahmini ${pt} puanın: <b>${tamsay(p)}</b>${obpKatki()?' · OBP ile '+tamsay(p+obpKatki()):''}`};
  const L=D.denemeler;
  e.innerHTML=`<div class="kart"><h3>➕ Yeni deneme</h3><div class="izgara2"><label class="alan">Tür<select id="dTur">${turler.map(x=>`<option ${t.tur===x?'selected':''}>${x}</option>`).join('')}</select></label><label class="alan">Tarih<input type="date" id="dTarih" value="${esc(t.tarih)}"></label></div>
   <label class="alan">Deneme adı<input type="text" id="dAd" value="${esc(t.ad)}" placeholder="Örnek: MEB YKS Deneme 3"></label>
   <div class="netIzgara">${A.map(a=>`<label class="alan">${esc(a[1])} <small class="soluk">(${a[2]})</small><input type="number" step="0.25" min="-10" max="${a[2]}" data-n="${a[0]}" value="${esc(t.netler[a[0]]??'')}"></label>`).join('')}</div>
   <p class="kucuk" id="dPuan">${puanSatir()}</p><button class="btn tam" id="dKaydet">💾 Denemeyi listeye ekle</button></div>
   ${L.length?`<div class="bolumBaslik">Denemelerim (${L.length})</div>`+L.map(d=>{const top=d.netler?Object.values(d.netler).reduce((a,b)=>a+(+b||0),0):(+d.net||0);return `<div class="kart kucuk"><div class="satir arada"><b>${esc(d.ad||d.tur)}</b><span class="cip">${esc(d.tur)}</span></div><small class="soluk">${d.tarih?new Date(d.tarih).toLocaleDateString('tr-TR'):''}</small><div>${d.netler?Object.entries(d.netler).map(([k,v])=>{const a=NET_ALAN.TYT.concat(NET_ALAN.AYT,NET_ALAN.YDT).find(x=>x[0]===k);return a?`${a[1]}: <b>${v}</b>`:''}).filter(Boolean).join(' · '):''}</div><div class="satir arada"><span>Toplam net: <b>${top.toFixed(2)}</b></span><button class="link kucuk" data-sil="${d.id}">Sil</button></div></div>`}).join(''):bosKart('📝','Henüz deneme yok','Çözdüğün denemelerin netlerini gir; gelişimini ve hedeflerine yakınlığını takip et.')}`;
  const tas=()=>{t.ad=$('#dAd').value;t.tarih=$('#dTarih').value;$$('[data-n]',e).forEach(i=>{if(i.value==='')delete t.netler[i.dataset.n];else t.netler[i.dataset.n]=+i.value});kaydet();$('#dPuan').innerHTML=puanSatir()};
  ['dAd','dTarih'].forEach(i=>$('#'+i).oninput=tas);$$('[data-n]',e).forEach(i=>i.oninput=tas);
  $('#dTur').onchange=()=>{t.tur=$('#dTur').value;t.netler={};kaydet();EKRAN.denemeler.ciz(e)};
  $('#dKaydet').onclick=()=>{tas();if(!Object.keys(t.netler).length){toast('En az bir dersin netini yaz.');return}const mx=denemeAlanlari(t.tur);if(mx.some(a=>(t.netler[a[0]]||0)>a[2])){toast('Bir net, soru sayısından büyük olamaz.');return}
    anlik();D.denemeler.unshift({id:'d'+Date.now(),ad:t.ad||t.tur+' denemesi',tur:t.tur,tarih:t.tarih,netler:Object.assign({},t.netler)});D.taslak.deneme={ad:'',tur:t.tur,tarih:gun(),netler:{}};EKRAN.denemeler.ciz(e);kaydetBildir('Deneme eklendi. Hedeflerindeki dönütler güncellendi.')};
  $$('[data-sil]',e).forEach(b=>b.onclick=()=>{anlik();const i=D.denemeler.findIndex(x=>x.id===b.dataset.sil);const d=D.denemeler.splice(i,1)[0];kaydet();EKRAN.denemeler.ciz(e);toast('Silindi.',()=>{D.denemeler.splice(i,0,d);kaydet();EKRAN.denemeler.ciz(e)})})}};

// ---------- GELİŞİMİM ----------
EKRAN.gelisim={baslik:()=>'Gelişimim',ciz(e){const b=seviyeBilgi();const s=SEVIYELER[b.su-1];const ds=kapsamDersler();
  const g7=[];for(let i=6;i>=0;i--){const g=gun(Date.now()-i*864e5);g7.push([g,D.gunluk[g]||{soru:0,dogru:0}])}const mx=Math.max(10,...g7.map(x=>x[1].soru));
  const top=Object.values(D.gunluk).reduce((a,x)=>({s:a.s+(x.soru||0),d:a.d+(x.dogru||0),dk:a.dk+(x.dk||0)}),{s:0,d:0,dk:0});
  const dersSatir=ds.map(d=>{const L=d.konular.filter(k=>kapsamda(k[0])).map(k=>k[0]);const t=L.filter(k=>konuDurum(k).asama==='tamam').length;const bas=L.filter(k=>konuAkis(k)!=='yok'&&asamaSira(k)>0&&konuDurum(k).asama!=='tamam').length;return {d,L,t,bas}});
  const html=`<div class="kart"><div class="satir arada"><div>${sevRozet(b.su)}<div style="margin-top:6px">${yildizHtml(b.yildiz)}</div></div>${halka(b.T?b.C/b.T:0,b.C+'/'+b.T,null,80)}</div><p class="kucuk soluk">${b.T} konunun ${b.C} tanesini başarıyla tamamladın.${b.tam<15?' Sonraki seviye için '+(b.sonraki-b.C)+' konu daha.':''}</p></div>
   <div class="kart"><h3>Son 7 gün</h3><div class="cubuklar">${g7.map(([g,x])=>`<div><i style="height:${Math.max(3,x.soru/mx*110)}px;background:#86efac"></i><small>${new Date(g).toLocaleDateString('tr-TR',{weekday:'short'})}</small><b>${x.soru}</b></div>`).join('')}</div>
    <div class="izgara3" style="text-align:center;margin-top:10px"><div><b class="sayi">${tamsay(top.s)}</b><small class="soluk">çözülen</small></div><div><b class="sayi">%${top.s?Math.round(top.d/top.s*100):0}</b><small class="soluk">başarı</small></div><div><b class="sayi">${Math.round(top.dk/60)} sa</b><small class="soluk">çalışma</small></div></div></div>
   <div class="kart"><h3>Derslere göre konu başarısı</h3>${dersSatir.map(x=>`<div class="dersSatir"><span>${x.d.ikon} ${esc(x.d.ad)}</span><small class="soluk">${x.t}/${x.L.length}${x.bas?' · '+x.bas+' konu devam ediyor':''}</small><div class="ilerleme"><i style="width:${x.L.length?x.t/x.L.length*100:0}%;background:${x.d.renk}"></i></div></div>`).join('')}</div>
   ${D.planGecmis.length?`<div class="kart"><h3>Plan uyumum</h3><div class="cubuklar">${D.planGecmis.slice(0,8).reverse().map(p=>`<div><i style="height:${Math.max(3,p.yuzde*.9)}px"></i><small>${new Date(p.hafta).toLocaleDateString('tr-TR',{day:'numeric',month:'numeric'})}</small><b>%${p.yuzde}</b></div>`).join('')}</div></div>`:''}
   <div class="kart"><h3>Son etkinlikler</h3>${D.testler.slice(0,10).map(t=>`<div class="satir arada kucuk" style="padding:4px 0;border-bottom:1px solid var(--cizgi)"><span>${esc(OTURUM_AD[t.tur]||t.baslik||'Test')}${t.konu&&KONU[t.konu]?' · '+esc(KONU[t.konu].ad):''}</span><b style="color:${t.yuzde>=ESIK?'var(--iyi)':'var(--kotu)'}">%${t.yuzde??(t.top?Math.round(t.d/t.top*100):0)}</b></div>`).join('')||'<p class="soluk kucuk">Henüz etkinlik yok.</p>'}</div>`;
  e.innerHTML=html+`<button class="btn ikincil tam" id="rapor">🖨️ Gelişim raporu (PDF / resim)</button>`;
  $('#rapor').onclick=()=>onizlemeAc('Gelişim Raporu',[`<h1 style="font-size:20px">Gelişim Raporu</h1><p>${esc(D.profil.ad||'')} · ${esc(sinifAd(D.profil.sinif))} · ${esc(PUAN_TURLERI[puanTuru()].ad)}</p><p><b>Seviye ${s.no} · ${s.ad}</b> · ${b.yildiz} yıldız · ${b.C}/${b.T} konu başarıyla tamamlandı</p><table class="tablo" style="width:100%"><tr><th>Ders</th><th>Başarılan</th><th>Devam eden</th><th>Toplam</th></tr>${dersSatir.map(x=>`<tr><td>${esc(x.d.ad)}</td><td>${x.t}</td><td>${x.bas}</td><td>${x.L.length}</td></tr>`).join('')}</table><p>Toplam çözülen: ${tamsay(top.s)} · Başarı: %${top.s?Math.round(top.d/top.s*100):0} · Çalışma: ${Math.round(top.dk/60)} saat</p>${D.denemeler.length?'<h2 style="font-size:16px">Son denemeler</h2><table class="tablo" style="width:100%"><tr><th>Deneme</th><th>Tür</th><th>Toplam net</th></tr>'+D.denemeler.slice(0,8).map(d=>`<tr><td>${esc(d.ad)}</td><td>${esc(d.tur)}</td><td>${(d.netler?Object.values(d.netler).reduce((a,x)=>a+(+x||0),0):+d.net||0).toFixed(2)}</td></tr>`).join('')+'</table>':''}`],'Gelisim Raporu')}};

// ---------- SEVİYELER ----------
EKRAN.seviyeler={baslik:()=>'Seviyeler ve Yıldızlar',ciz(e){const b=seviyeBilgi();
  e.innerHTML=`<div class="kart kucuk"><p style="margin:0">Bölümündeki <b>${b.T} konu</b> 15 seviyeye bölündü. Her seviye için yaklaşık <b>${Math.ceil(b.T/15)} konu</b> başarıyla tamamlamalısın; farklı derslerden olabilir. Her 3 seviyede bir ⭐ kazanırsın. 2. seviyeden itibaren her seviye yeni bir renk teması açar.</p></div>
   <div class="svListe">${SEVIYELER.map(s=>{const gerek=Math.ceil(s.no*b.T/15);const dur=s.no<=b.tam?'tamam':s.no===b.su?'su':'kilit';return `<div class="svSatir ${dur}"><span class="svNo" style="background:${dur==='kilit'?'var(--cizgi)':s.ana};color:${dur==='kilit'?'var(--soluk)':kontrastYazi(s.ana)}">${dur==='kilit'?'🔒':s.ikon}</span><div class="orta"><b>${s.no}. ${s.ad}</b><small class="soluk">${gerek} konu başarıyla tamamlanınca biter${s.no>=2?' · '+s.ikon+' teması':' · Beyaz ve Siyah temalar'}</small>${dur!=='kilit'?`<small>${esc(seviyeMesaj(s.no,s.no<=b.tam?s.no:0))}</small>`:''}</div>${s.no%3===0?`<span class="yz${b.tam>=s.no?' dolu':''}">★</span>`:''}</div>`}).join('')}</div>`}};

// ---------- BİLGİLERİM VE BÖLÜMÜM ----------
EKRAN.profil={baslik:()=>'Bilgilerim',ciz(e){const p=D.profil;const ptOnce=p.puanTuru;
  e.innerHTML=`<div class="kart"><h3>🪪 Kayıt bilgilerim</h3><div id="pForm">${profilFormu(p,0)}</div></div><div class="kart"><h3>🎯 Hedef puan türü</h3>${profilFormu(p,1)}</div><div class="kart"><h3>📅 Sınavlar</h3>${profilFormu(p,2)}
   <h3 style="margin-top:12px">Sınav tarihleri</h3><p class="soluk kucuk">ÖSYM 2027 takvimine göre doldurulmuştur. Bir tarih değişirse buradan düzelt.</p>${SINAVLAR.filter(s=>s[2]).map(s=>`<label class="alan">${esc(s[1])}<input type="datetime-local" data-tarih="${s[0]}" value="${esc(sinavTarihi(s[0]).slice(0,16))}"></label>`).join('')}</div>
   <button class="btn tam" id="pTamam">Tamam</button>`;
  alanBagla(e,p,f=>{ustGuncelle();if(f==='puanTuru')$$('.secimKart',e).forEach(x=>{const i=x.querySelector('input');if(i.type==='radio')x.classList.toggle('secili',i.checked)})});sinavBagla(e,p);{const kf=$('#pForm');const yen=()=>{kf.innerHTML=profilFormu(p,0);kayitBagla(kf,p,yen)};kayitBagla(kf,p,yen)}
  $$('[data-tarih]',e).forEach(i=>i.onchange=()=>{p.tarih=p.tarih||{};p.tarih[i.dataset.tarih]=i.value;kaydet();yksSayac();widgetGuncelle()});
  $('#pTamam').onclick=()=>{const h=kayitHatasi(p,D.rol==='admin');if(h){toast(h);return}if(p.puanTuru!==ptOnce){planGuncel(true);toast('Bölümün değişti; planın ve seviye hesabın yenilendi.')}git('ana')}}};
EKRAN.musait={baslik:()=>'Çalışma Saatlerim',ciz(e){e.innerHTML=`<div class="kart"><p class="soluk kucuk">Her gün ders çalışabileceğin süreyi ve başlama saatini gir. Değişiklikten sonra “Planı güncelle” ile bu haftanın planını yenileyebilirsin.</p>${musaitFormu()}</div><button class="btn tam" id="mGuncelle">🔄 Planı güncelle</button>`;
  musaitBagla(e);$('#mGuncelle').onclick=()=>{anlik();planGuncel(true);toast('Planın çalışma saatlerine göre güncellendi.');git('plan')}}};

// ---------- TEMALAR VE AYARLAR ----------
EKRAN.ayarlar={baslik:()=>'Ayarlar',ciz(e){const A=D.ayar;const acik=acikTemalar();const b=seviyeBilgi();
  e.innerHTML=`<div class="kart"><h3>🎨 Temalar</h3><p class="soluk kucuk">KAMPÜS’te 11 tema vardır. 1. seviyede Okul Mavisi ve Koyu açıktır; her yeni seviye bir tema daha açar. Tema tercihin kalıcıdır.</p>
   <div class="temaIzgara">${Object.entries(TEMALAR).map(([id,t])=>{const kilit=!acik.includes(id);return `<button class="temaBtn${A.tema===id?' secili':''}${kilit?' kilitli':''}" data-t="${id}" ${kilit?'disabled':''}><i style="background:${t.surface};border-color:${t['line-strong']}"><span style="background:${t.primary}"></span><em style="background:${t.bar}"></em></i><small>${kilit?'🔒 ':''}${esc(t.ad)}</small>${kilit?`<small class="soluk">Seviye ${t.sv}</small>`:''}</button>`}).join('')}</div>
   <div class="satir arada" style="margin-top:10px"><span>Seviye atlayınca yeni temaya geç</span><label class="anahtar"><input type="checkbox" id="otoTema" ${A.otoTema?'checked':''}><span></span></label></div></div>
   <div class="kart"><h3>Üst ve alt çubuk rengi</h3><p class="soluk kucuk">Varsayılan, temanın açık gri çubuğudur. Kendi rengini de seçebilirsin; yazı rengi kendiliğinden ayarlanır.</p>
    <div class="barIzgara">${BAR_RENK.map(([v,ad,ornek])=>`<button class="barBtn${(A.bar||'')===v?' secili':''}" data-bar="${v}"><i style="background:${v||ornek||aktifTema().bar}"></i><small>${esc(ad)}</small></button>`).join('')}<label class="barBtn"><input type="color" id="barOzel" value="${A.bar||aktifTema().bar}"><small>Kendi rengim</small></label></div></div>
   <div class="kart"><h3>Genel</h3><label class="alan">Yazı boyutu: <b id="fsD">${Math.max(17,A.fs)}</b> px<input type="range" min="17" max="25" id="fs" value="${Math.max(17,A.fs)}"></label>
    ${[['ses','Sesler'],['titres','Titreşim'],['bildirim','Günlük çalışma hatırlatıcısı']].map(x=>`<div class="satir arada" style="padding:6px 0"><span>${x[1]}</span><label class="anahtar"><input type="checkbox" data-ay="${x[0]}" ${A[x[0]]?'checked':''}><span></span></label></div>`).join('')}
    <label class="alan">Hatırlatıcı saati<input type="time" id="bSaat" value="${esc(A.bildirimSaat)}"></label></div>`;
  $$('[data-t]',e).forEach(x=>x.onclick=()=>{anlik();A.tema=x.dataset.t;kaydet();temaUygula();EKRAN.ayarlar.ciz(e)});
  $$('[data-bar]',e).forEach(x=>x.onclick=()=>{anlik();A.bar=x.dataset.bar;kaydet();temaUygula();EKRAN.ayarlar.ciz(e)});
  $('#barOzel').onchange=ev=>{anlik();A.bar=ev.target.value;kaydet();temaUygula();EKRAN.ayarlar.ciz(e)};
  $('#otoTema').onchange=ev=>{A.otoTema=ev.target.checked;kaydet()};
  $('#fs').oninput=ev=>{A.fs=+ev.target.value;$('#fsD').textContent=A.fs;kaydet();temaUygula()};
  $$('[data-ay]',e).forEach(x=>x.onchange=()=>{A[x.dataset.ay]=x.checked;kaydet();if(x.dataset.ay==='bildirim')hatirlaticiAyarla()});
  $('#bSaat').onchange=ev=>{A.bildirimSaat=ev.target.value;kaydet();hatirlaticiAyarla()}}};
function hatirlaticiAyarla(){if(!(AND&&AND.hatirlatici))return;const [s,d]=(D.ayar.bildirimSaat||'19:00').split(':').map(Number);try{AND.hatirlatici(s,d,!!D.ayar.bildirim)}catch(e){}}

// ---------- BİRLİKTE GELİŞTİRELİM ----------
const ONERI_TUR=['Öneri','Eksik konu','Hatalı soru','Yeni özellik','Teşekkür'];
EKRAN.birlikte={baslik:()=>'Öneriler',ciz(e){const t=D.taslak.oneri||{tur:'Öneri',ders:'',metin:''};
  e.innerHTML=`<div class="kart"><h3>💡 Önerilerim ve hata notlarım</h3><p class="soluk kucuk">Eksik gördüğün konuları, hatalı bulduğun soruları ve önerilerini yaz. Yazdıkların yalnızca bu telefonda saklanır, hiçbir yere gönderilmez. İstersen bu notları öğretmenine kendin gösterebilirsin.</p>
   <label class="alan">Tür<select id="oTur">${ONERI_TUR.map(x=>`<option ${x===t.tur?'selected':''}>${x}</option>`).join('')}</select></label>
   <label class="alan">Ders<select id="oDers"><option value="">Genel</option>${DERSLER.map(d=>`<option value="${d.id}" ${d.id===t.ders?'selected':''}>${esc(d.ad)}</option>`).join('')}</select></label>
   <label class="alan">Açıklama<textarea id="oMetin" rows="4" placeholder="Örnek: Coğrafya konularının etkinlikleri de gelsin.">${esc(t.metin)}</textarea></label>
   <div class="izgara2"><button class="btn cizgi" id="oTemiz">Temizle</button><button class="btn" id="oKaydet">💾 Kaydet</button></div></div>
   ${D.oneri.length?`<div class="bolumBaslik">Kayıtlarım (${D.oneri.length}) · tutup sürükleyerek sıralayabilirsin</div><div id="oListe">`+D.oneri.map(o=>`<div class="kart oneriKart" data-id="${o.id}"><div class="satir arada"><span class="satir"><span class="tutamac">⋮⋮</span><b class="kucuk">${esc(o.tur)}${o.ders&&DERS[o.ders]?' · '+esc(DERS[o.ders].ad):''}</b></span><small class="soluk">${new Date(o.tarih).toLocaleDateString('tr-TR')}</small></div><div contenteditable="true" class="oMetin" data-id="${o.id}">${satir(o.metin)}</div><div class="satir" style="gap:12px;margin-top:6px"><button class="link kucuk" data-sil="${o.id}">🗑️ Sil</button></div></div>`).join('')+`</div>`:''}`;
  const taslak=()=>{D.taslak.oneri={tur:$('#oTur').value,ders:$('#oDers').value,metin:$('#oMetin').value};kaydet()};
  ['oTur','oDers','oMetin'].forEach(i=>{$('#'+i).oninput=taslak;$('#'+i).onchange=taslak});
  $('#oTemiz').onclick=()=>{D.taslak.oneri=null;kaydet();EKRAN.birlikte.ciz(e)};
  $('#oKaydet').onclick=()=>{const m=$('#oMetin').value.trim();if(!m){toast('Önce açıklama yaz.');return}if(m.length>1500){toast('Mesaj en fazla 1500 karakter olabilir.');return}anlik();const o={id:'o'+Date.now(),tur:$('#oTur').value,ders:$('#oDers').value,metin:m,tarih:Date.now()};
    D.oneri.unshift(o);D.taslak.oneri=null;kaydetBildir('Kaydedildi.');EKRAN.birlikte.ciz(e);setTimeout(()=>{const k=$('.oneriKart',e);k&&k.classList.add('vurgu')},50)};
  $$('.oMetin',e).forEach(x=>x.oninput=()=>{const o=D.oneri.find(z=>z.id===x.dataset.id);if(o){o.metin=x.innerText;kaydet()}});
  $$('[data-sil]',e).forEach(b=>b.onclick=()=>{anlik();const i=D.oneri.findIndex(o=>o.id===b.dataset.sil);const o=D.oneri.splice(i,1)[0];kaydet();EKRAN.birlikte.ciz(e);toast('Silindi.',()=>{D.oneri.splice(i,0,o);kaydet();EKRAN.birlikte.ciz(e)})});
  surukle($('#oListe'),'.oneriKart',sira=>{anlik();D.oneri=sira.map(id=>D.oneri.find(o=>o.id===id));kaydetBildir('Sıralama güncellendi.')})}};
function surukle(kap,sec,bitince){if(!kap)return;let tut=null;
  $$(sec,kap).forEach(k=>{const t=$('.tutamac',k);if(!t)return;t.addEventListener('touchstart',ev=>{tut=k;k.classList.add('surukleniyor')},{passive:true});t.addEventListener('mousedown',()=>{tut=k;k.classList.add('surukleniyor')})});
  const hareket=y=>{if(!tut)return;const digerleri=$$(sec,kap).filter(x=>x!==tut);const sonraki=digerleri.find(x=>{const r=x.getBoundingClientRect();return y<r.top+r.height/2});kap.insertBefore(tut,sonraki||null)};
  kap.addEventListener('touchmove',ev=>{if(tut){ev.preventDefault();hareket(ev.touches[0].clientY)}},{passive:false});document.addEventListener('mousemove',ev=>hareket(ev.clientY));
  const bit=()=>{if(!tut)return;tut.classList.remove('surukleniyor');tut=null;bitince($$(sec,kap).map(x=>x.dataset.id))};kap.addEventListener('touchend',bit);document.addEventListener('mouseup',bit)}

// ---------- ÖĞRENME YÖNTEMLERİ ----------
EKRAN.yontemler={baslik:()=>'Öğrenme Yöntemleri',ciz(e,a){const ds=kapsamDersler();const d=(a&&a.d)||ds[0].id;
  e.innerHTML=`<div class="kart kucuk"><h3>🏆 Bir konu nasıl başarılır?</h3><p>1) <b>Doğru-Yanlış:</b> 20 bilgi, en az %70.</p><p>2) <b>Sürükle-Bırak:</b> 15 kelimeyi doğru boşluğa yerleştir, en az %70.</p><p>3) <b>Kart Çevirme:</b> 30 bilgi kartının hepsini çevir ve oku.</p><p>4) <b>Başarı Testi:</b> 25 zor soru, en az %70.</p><p>5) <b>Üst Düzey Test:</b> 35 en zor soru, en az %80. Geçince konu başarıyla tamamlanır.</p><p class="soluk">Başaramazsan sorular yenilenir; yanlışların “Yanlışlarım”da öğretilir.</p></div>
   <div class="sekmeler">${ds.map(x=>`<button data-d="${x.id}" class="${x.id===d?'aktif':''}">${x.ikon} ${esc(x.ad)}</button>`).join('')}</div>`+yontemHtml(d);
  $$('.sekmeler button',e).forEach(b=>b.onclick=()=>git('yontemler',{d:b.dataset.d},true))}};

// ---------- NOTLARIM ----------
EKRAN.notlar={baslik:()=>'Notlarım',ciz(e){
  e.innerHTML=`<div class="kart"><textarea id="yeniNot" rows="2" placeholder="Kısa bir not yaz (Enter: ekle, Shift+Enter: alt satır)">${esc(D.taslak.not||'')}</textarea><div class="renkler" style="margin:8px 0">${['#1f2937','#dc2626','#16a34a','#2563eb','#c2710c','#7c3aed'].map(r=>`<button style="background:${r}" data-r="${r}"></button>`).join('')}<button class="btn cizgi kucukBtn" data-r="">Temizle</button></div><button class="btn tam" id="ekle">Ekle</button></div><div id="nListe">`+
   D.notlar.map(n=>`<div class="kart notKart" data-id="${n.id}"><div class="satir arada"><span class="tutamac">⋮⋮</span><small class="soluk">${new Date(n.tarih||Date.now()).toLocaleDateString('tr-TR')}</small><button class="link kucuk" data-sil="${n.id}">Sil</button></div><div contenteditable="true" class="nMetin" data-id="${n.id}" style="color:${n.renk||'inherit'}">${n.html?temizHtml(n.html):satir(n.metin||'')}</div></div>`).join('')+'</div>';
  let renk='';$$('[data-r]',e).forEach(b=>b.onclick=()=>{renk=b.dataset.r;$('#yeniNot').style.color=renk||''});
  const ekle=()=>{const m=$('#yeniNot').value.trim();if(!m)return;anlik();D.notlar.unshift({id:'n'+Date.now(),tarih:Date.now(),metin:m,renk});D.taslak.not='';kaydet();EKRAN.notlar.ciz(e);setTimeout(()=>{const k=$('.notKart',e);k&&k.classList.add('vurgu')},30)};
  $('#yeniNot').oninput=()=>{D.taslak.not=$('#yeniNot').value;kaydet()};
  $('#yeniNot').onkeydown=ev=>{if(ev.key==='Enter'&&!ev.shiftKey){ev.preventDefault();ekle()}};$('#ekle').onclick=ekle;
  $$('.nMetin',e).forEach(x=>x.oninput=()=>{const n=D.notlar.find(z=>z.id===x.dataset.id);if(n){n.metin=x.innerText;n.html=temizHtml(x.innerHTML);kaydet()}});
  $$('[data-sil]',e).forEach(b=>b.onclick=()=>{anlik();const i=D.notlar.findIndex(n=>n.id===b.dataset.sil);const n=D.notlar.splice(i,1)[0];kaydet();EKRAN.notlar.ciz(e);toast('Not silindi.',()=>{D.notlar.splice(i,0,n);kaydet();EKRAN.notlar.ciz(e)})});
  surukle($('#nListe'),'.notKart',sira=>{anlik();D.notlar=sira.map(id=>D.notlar.find(n=>n.id===id));kaydet()})}};

// ---------- YEDEK ----------
EKRAN.yedek={baslik:()=>'Yedekleme',ciz(e){
  e.innerHTML=`<div class="kart"><p class="kucuk">Kayıtların her değişiklikte telefonun içinde kendiliğinden yedeklenir. İstersen aşağıdan yedek dosyasını İndirilenler klasörüne kaydedebilir ya da paylaşabilirsin.</p>
   <button class="btn tam" id="yAl">💾 Yedek al (dosyaya kaydet)</button><button class="btn ikincil tam" style="margin-top:8px" id="yPay">📤 Yedeği paylaş</button>
   <label class="btn cizgi tam" style="margin-top:8px;text-align:center">📂 Yedekten aç<input type="file" id="yAc" accept=".json,application/json" style="display:none"></label></div>`;
  const ad='Kampus yedek '+gun()+'.json';
  $('#yAl').onclick=()=>{const y=dosyaIndir(ad,JSON.stringify(D),'application/json');toast(dosyaSonucu(y)?'Yedek kaydedildi: '+y:'⚠️ Yedek kaydedilemedi. '+(y||''))};
  $('#yPay').onclick=()=>{if(AND&&AND.paylas)AND.paylas(ad,b64(JSON.stringify(D)),'application/json','');else dosyaIndir(ad,JSON.stringify(D),'application/json')};
  $('#yAc').onchange=ev=>{const f=ev.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{if(String(r.result).length>30e6)throw 0;let v=JSON.parse(r.result);if(!v||typeof v!=='object'||Array.isArray(v))throw 0;v=turDuzelt(goc(v));if(!v||!v.profil||typeof v.profil!=='object')throw 0;onay('Yedekteki kayıtlar yüklensin mi? (Mevcut durum Geri Al ile geri getirilebilir.)',()=>{anlik();D=Object.assign(VARSAYILAN(),v);const ok=kaydet(true);temaUygula();git(D.profil.ilk?'kurulum':'ana');if(ok)toast('Yedek yüklendi.',()=>{geriAl()},10000)},'Yükle')}catch(x){toast('Bu dosya geçerli bir yedek değil.')}};r.readAsText(f)}}};

// ---------- HAKKINDA ----------
EKRAN.hakkinda={baslik:()=>'Hakkında',ciz(e){
  e.innerHTML=`<div class="kart"><h3>Nasıl kullanılır?</h3><ul class="kucuk" style="padding-left:18px;line-height:1.7"><li><b>Planım:</b> Bölümüne, sınıfına ve çalışma saatlerine göre her pazartesi yeni haftalık plan hazırlanır. Yarım kalanlar telafi olarak sonraki haftaya eklenir.</li><li><b>Konu başarısı:</b> Doğru-Yanlış (20 bilgi, %70) → Sürükle-Bırak (15 kelime, %70) → Kart Çevirme (30 bilgi kartı) → Başarı Testi (25 soru, %70) → Üst Düzey Test (35 soru, %80).</li><li><b>15 seviye:</b> Bölümündeki bütün konular 15 seviyeye bölünür. Her 3 seviyede bir yıldız kazanırsın; 15. seviyeyi bitirene 5 yıldız.</li><li><b>Temalar:</b> 1. seviyede Beyaz ve Siyah; 2. seviyeden itibaren her seviye kendi rengini açar.</li><li><b>Hedeflerim:</b> YÖK Atlas’tan istediğin bölümün son 5 yılını kaydet, netlerine göre dönüt al.</li><li>Üst çubukta YKS’ye kalan gün görünür; dokununca bütün sınavların listelenir. Her işlem kendiliğinden kaydedilir; ↶ ↷ ile geri alabilirsin.</li></ul></div>
  <div class="kart"><h3>İçerik ve telif</h3><p class="kucuk">Sorular, bilgi kartları ve konu özetleri MEB öğretim programları ile MEB, OGM, MEBİ ve EBA kaynaklarındaki kazanımlar esas alınarak bu uygulama için özgün olarak yazılmıştır. Hiçbir kaynaktan metin, soru ya da görsel kopyalanmamıştır. Tarih ve yer bilgilerinde MEB Talim ve Terbiye Kurulu Başkanlığı haritaları esas alınmıştır. Sınav tarihleri ÖSYM 2027 Sınav Takvimi’ne dayanır. Coğrafya bölümündeki haritalar, grafikler ve tablolar bu uygulama için özgün olarak çizilmiştir; Türkiye ve komşu ülke sınırlarının ana hatlarında kamu malı Natural Earth verisi kullanılmıştır.</p><p class="kucuk" style="margin-top:8px"><b>Güncellemelere ihtiyaç duyuldukça devam edilecektir.</b></p></div>
  <div class="kart"><h3>Lisanslar</h3><p class="kucuk">Uygulamada açık lisanslı şu bileşenler kullanılır:</p><ul class="kucuk" style="padding-left:18px;line-height:1.6">${(window.LISANSLAR?LISANSLAR.liste:[]).map(x=>`<li><b>${esc(x[0])}</b> · ${esc(x[2])}<br><span class="soluk">${esc(x[1])}</span></li>`).join('')}</ul><button class="btn ikincil tam" id="lisansMetin">Lisans metinlerini göster</button></div>
  <div class="kart hakkindaSon"><p class="kucuk" style="margin:0">KAMPÜS · Sürüm ${SURUM}</p><p class="mcNot">Sevgili öğrenciler, bu uygulama ve bunu geliştirmek için ortaya konulan her türlü emek, yalnızca sizin hayatta daha başarılı olabilmeniz içindir....</p><p class="mcNot mcImza">M . Ç .</p></div>`;
  const lb=$('#lisansMetin',e);if(lb)lb.onclick=()=>modal(`<h3>Lisans metinleri</h3><pre class="lisansPre">SIL OPEN FONT LICENSE 1.1\n\n${esc(LISANSLAR.ofl)}\n\n——————————\nMIT LICENSE (html2canvas)\nCopyright (c) 2022 Niklas von Hertzen\n\n${esc(LISANSLAR.mit)}\n\n——————————\nNATURAL EARTH\nMade with Natural Earth. Free vector and raster map data @ naturalearthdata.com\nNatural Earth verileri kamu malıdır (public domain); kullanım için izin gerekmez.</pre><button class="btn tam" onclick="modalKapat()">Kapat</button>`)}};

// ---------- YAZILILARIM (Okul alanı) ----------
EKRAN.yazililar={baslik:()=>'Yazılılarım',ciz(e){if(!okulModu()){alanDegistir('okul');return}
  const ds=kapsamDersler();const L=D.yazililar;const bugun=gun();
  const kart=y=>{const g=y.tarih?Math.round((new Date(y.tarih)-new Date(bugun))/864e5):null;const kon=DERS[y.ders]?DERS[y.ders].konular.filter(k=>kapsamda(k[0])||(y.konular||[]).includes(k[0])):[];
    return `<div class="kart yaziliKart${g!=null&&g<0?' gecti':''}" data-y="${y.id}"><div class="satir arada"><b>${DERS[y.ders]?DERS[y.ders].ikon+' '+esc(DERS[y.ders].ad):'Ders seç'}</b><span class="satir" style="gap:6px">${puanVar(y)?`<span class="cip ${y.puan>=85?'iyi':y.puan>=50?'orta':'kotu'}">🏅 ${esc(String(y.puan))}</span>`:''}<span class="cip ${g==null?'':g<0?'':g<=7?'kotu':'orta'}">${g==null?'Tarih yok':g<0?'Geçti':g===0?'Bugün':g+' gün'}</span></span></div>
     <div class="izgara2"><label class="alan">Ders<select data-yf="ders">${ds.map(d=>`<option value="${d.id}" ${d.id===y.ders?'selected':''}>${esc(d.ad)}</option>`).join('')}</select></label><label class="alan">Tarih<input type="date" data-yf="tarih" value="${esc(y.tarih||'')}"></label></div>
     <details><summary class="kucuk">📋 Yazılı konuları (${(y.konular||[]).length} seçili)</summary>${kon.map(k=>`<label class="satir kucuk" style="padding:4px 0"><input type="checkbox" data-yk="${k[0]}" ${(y.konular||[]).includes(k[0])?'checked':''}> ${esc(k[1])} ${asamaRozet(k[0])}</label>`).join('')||'<p class="soluk kucuk">Bu ders için konu yok.</p>'}</details>
     <div class="izgara2"><label class="alan yaziliPuan">Aldığım puan<input type="number" inputmode="decimal" min="0" max="100" step="0.5" data-yf="puan" value="${y.puan!=null&&y.puan!==''?esc(String(y.puan)):''}" placeholder="0-100"></label><label class="alan">Not<input type="text" data-yf="not" value="${esc(y.not||'')}" placeholder="Örnek: 2. dönem 1. yazılı"></label></div>
     <div class="satir" style="gap:14px"><button class="link kucuk" data-ycalis="${y.id}">▶️ Konulara çalış</button><button class="link kucuk" data-ysil="${y.id}">🗑️ Sil</button></div></div>`};
  e.innerHTML=alanSecici()+`<div class="kart kucuk"><b>📝 Yazılı tarihlerin</b><p class="soluk" style="margin:4px 0 0">Yazılı tarihini ve konularını ekle. Haftalık planın yaklaşan yazılıların derslerine daha çok zaman ayırır ve seçtiğin konuları öne alır. Üst çubuktaki sayaç en yakın yazılıyı gösterir.</p></div>
   ${puanOzetHtml(L)}
   <button class="btn tam" id="yEkle">➕ Yazılı ekle</button>
   ${L.length?L.map(kart).join(''):bosKart('📝','Henüz yazılı eklemedin','Okulunun yazılı takvimini buraya gir.')}
   ${L.length?`<button class="btn cizgi tam" id="yPlan">🔄 Planımı yazılılara göre güncelle</button>`:''}`;
  alanSeciciBagla(e);
  $('#yEkle').onclick=()=>{anlik();D.yazililar.unshift({id:'z'+Date.now(),ders:(ds[0]||{}).id||'',tarih:gun(Date.now()+7*864e5),konular:[],not:'',sinif:okulSinif()});kaydet();EKRAN.yazililar.ciz(e);setTimeout(()=>{const k=$('.yaziliKart',e);k&&k.classList.add('vurgu')},30)};
  $$('.yaziliKart',e).forEach(k=>{const y=D.yazililar.find(x=>x.id===k.dataset.y);
    $$('[data-yf]',k).forEach(i=>i.onchange=i.oninput=()=>{const f=i.dataset.yf;if(f==='ders'&&y.ders!==i.value){y.ders=i.value;y.konular=[];kaydet();EKRAN.yazililar.ciz(e);return}if(f==='puan'){if(i.value===''){delete y.puan}else{let v=parseFloat(String(i.value).replace(',','.'));if(isNaN(v))return;v=Math.max(0,Math.min(100,v));y.puan=v}kaydet();if(ev_puanZaman)clearTimeout(ev_puanZaman);ev_puanZaman=setTimeout(()=>{if(mevcut==='yazililar'&&document.activeElement!==i)EKRAN.yazililar.ciz(e)},900);return}y[f]=i.value;kaydet();yksSayac()});
    $$('[data-yf=puan]',k).forEach(i=>i.onblur=()=>setTimeout(()=>{if(mevcut==='yazililar')EKRAN.yazililar.ciz(e)},50));
    $$('[data-yk]',k).forEach(c=>c.onchange=()=>{y.konular=(y.konular||[]).filter(x=>x!==c.dataset.yk);if(c.checked)y.konular.push(c.dataset.yk);kaydet();k.querySelector('summary').textContent='📋 Yazılı konuları ('+y.konular.length+' seçili)'})});
  $$('[data-ysil]',e).forEach(b=>b.onclick=()=>{anlik();const i=D.yazililar.findIndex(x=>x.id===b.dataset.ysil);const y=D.yazililar.splice(i,1)[0];kaydet();EKRAN.yazililar.ciz(e);yksSayac();toast('Yazılı silindi.',()=>{D.yazililar.splice(i,0,y);kaydet();EKRAN.yazililar.ciz(e);yksSayac()})});
  $$('[data-ycalis]',e).forEach(b=>b.onclick=()=>{const y=D.yazililar.find(x=>x.id===b.dataset.ycalis);const k=(y.konular||[]).find(x=>KONU[x]&&konuDurum(x).asama!=='tamam')||(y.konular||[])[0];if(k)git('konu',{k});else git('ders',{d:y.ders})});
  $('#yPlan')&&($('#yPlan').onclick=()=>{anlik();planGuncel(true);toast('Planın yaklaşan yazılılara göre güncellendi.');git('plan')})}};


let ev_puanZaman=null;
function puanVar(y){return typeof y.puan==='number'&&!isNaN(y.puan)}
function puanOzetHtml(L){const p=L.filter(puanVar);if(!p.length)return `<div class="kart kucuk soluk">🏅 Yazılıların sonuçlanınca aldığın puanı kartına yaz; burada ders ders ortalamanı görürsün.</div>`;
  const g={};p.forEach(y=>{(g[y.ders]=g[y.ders]||[]).push(y.puan)});const ort=a=>a.reduce((x,y)=>x+y,0)/a.length;const genel=ort(p.map(y=>y.puan));
  return `<div class="kart"><div class="satir arada"><b>🏅 Yazılı puanlarım</b><span class="cip ${genel>=85?'iyi':genel>=50?'orta':'kotu'}">Genel ortalama ${genel.toFixed(1).replace('.',',')}</span></div>
   <div class="puanOzet">${Object.entries(g).map(([d,a])=>`<span class="cip">${DERS[d]?DERS[d].ikon+' '+esc(DERS[d].ad):'Ders'}: <b>${ort(a).toFixed(1).replace('.',',')}</b> <small class="soluk">(${a.length} yazılı)</small></span>`).join('')}</div></div>`}
