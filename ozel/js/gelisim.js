// ===== KAMPÜS — Gelişimim: öğrencinin kendi ilerlemesini ve eksiklerini analiz ettiği ayrıntılı raporlar =====
// Bütün hesaplar telefondaki kayıtlardan yapılır; hiçbir bilgi dışarı gönderilmez.
'use strict';
const GL_SEKME=[['ozet','📊 Özet'],['ders','📚 Dersler'],['konu','📋 Konular'],['eksik','🎯 Eksiklerim'],['zaman','🕒 Zaman'],['deneme','📝 Denemeler'],['seviye','🏅 Seviyeler ve Yıldızlar']];
const GL_GUN=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'];
const AY_AD=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
function glYuzde(a,b){return b?Math.round(a/b*100):null}
function glYzd(v){return v==null?'—':'%'+v}
function glRenk(v){return v==null?'var(--ink-muted)':v>=80?'var(--success)':v>=60?'var(--accent-ink,#8a5300)':'var(--danger)'}
function glEtiket(v,n){if(v==null||n<10)return '<span class="cip">Veri az</span>';return v>=80?'<span class="cip iyi">Güçlü</span>':v>=60?'<span class="cip orta">Gelişiyor</span>':'<span class="cip kotu">Zayıf</span>'}
function glTarih(t){return t?new Date(t).toLocaleDateString('tr-TR',{day:'numeric',month:'short'}):'—'}
function glGunOnce(t){if(!t)return null;return Math.floor((Date.now()-t)/864e5)}
function glBar(v,renk){return `<div class="miniBar"><i style="width:${v||0}%;background:${renk||glRenk(v)}"></i></div>`}

// ---------- Veri toplama (yalnızca bu telefondaki kayıtlardan) ----------
function glVeri(){
  const ds=kapsamDersler();const tumGun=Object.entries(D.gunluk||{});
  const top=tumGun.reduce((a,[,x])=>({s:a.s+(x.soru||0),d:a.d+(x.dogru||0),dk:a.dk+(x.dk||0),t:a.t+(x.test||0)}),{s:0,d:0,dk:0,t:0});
  const testSon={};(D.testler||[]).forEach(t=>{if(t.konu&&!testSon[t.konu])testSon[t.konu]=t.tarih});
  const konular=[];const dersler=ds.map(d=>{const L=d.konular.filter(k=>kapsamda(k[0])).map(k=>k[0]);
    const r={d,L,f:0,bas:0,yok:0,dg:0,yn:0,son:0,konu:[]};
    L.forEach(k=>{const s=D.konu[k]||{};const akis=konuAkis(k);const asama=s.asama||(ASAMALAR[akis]?ASAMALAR[akis][0]:'yok');const A=ASAMALAR[akis]||[];
      const sira=A.indexOf(asama);const dg=s.d||0,yn=s.y||0;const son=s.son||testSon[k]||0;
      const durum=asama==='tamam'?'tamam':(akis==='yok'?'hazirlaniyor':(sira>0||dg+yn>0?'devam':'baslanmadi'));
      const takil=A.filter(x=>x!=='tamam'&&(s.deneme||{})[x]>=2&&((s.en||{})[x]||0)<(ESIKLER[x]||70));
      const kk={k,ad:KONU[k]?KONU[k].ad:k,ders:d.id,asama,sira,adim:A.length-1,durum,dg,yn,dogruluk:glYuzde(dg,dg+yn),son,deneme:s.deneme||{},en:s.en||{},takil,tamamT:s.tamamT||0};
      r.konu.push(kk);konular.push(kk);
      if(durum==='tamam')r.f++;else if(durum==='devam')r.bas++;else if(durum==='baslanmadi')r.yok++;r.dg+=dg;r.yn+=yn;r.son=Math.max(r.son,son)});
    r.dogruluk=glYuzde(r.dg,r.dg+r.yn);
    r.ilerleme=r.L.length?Math.round(r.konu.reduce((a,x)=>a+(x.durum==='tamam'?1:x.adim>0?Math.max(0,x.sira)/x.adim:0),0)/r.L.length*100):0;
    return r});
  const yanlisAcik=(D.yanlis||[]).filter(w=>!w.ogrenildi);const yanlisKonu={};yanlisAcik.forEach(w=>{if(w.konu)yanlisKonu[w.konu]=(yanlisKonu[w.konu]||0)+1});
  // etkinlik türlerine göre
  const tur={};(D.testler||[]).forEach(t=>{const x=tur[t.tur]=tur[t.tur]||{n:0,top:0,gec:0,sure:0,en:0};x.n++;const y=t.yuzde??glYuzde(t.d,t.top)??0;x.top+=y;x.en=Math.max(x.en,y);x.sure+=t.sureSn||0;if(y>=(ESIKLER[t.tur]||70))x.gec++});
  return {ds:dersler,konular,top,yanlisAcik,yanlisKonu,tur,b:seviyeBilgi()}}

// ---------- Otomatik yorum: güçlü yanlar ve geliştirilecekler ----------
function glYorumlar(V){const iyi=[],gel=[];
  const yeterli=V.ds.filter(r=>r.dg+r.yn>=20);
  const enIyi=yeterli.slice().sort((a,b)=>b.dogruluk-a.dogruluk)[0];const enKotu=yeterli.slice().sort((a,b)=>a.dogruluk-b.dogruluk)[0];
  if(enIyi&&enIyi.dogruluk>=70)iyi.push(`<b>${esc(enIyi.d.ad)}</b> dersinde doğruluk oranın %${enIyi.dogruluk}. En güçlü dersin bu.`);
  if(enKotu&&enKotu!==enIyi&&enKotu.dogruluk<70)gel.push(`<b>${esc(enKotu.d.ad)}</b> dersinde doğruluk oranın %${enKotu.dogruluk}. Bu dersin yanlışlarını tekrar etmeye öncelik ver.`);
  const cokFetih=V.ds.slice().sort((a,b)=>b.f-a.f)[0];if(cokFetih&&cokFetih.f>0)iyi.push(`En çok konuyu başarıyla tamamladığın ders <b>${esc(cokFetih.d.ad)}</b> (${cokFetih.f} konu).`);
  const bos=V.ds.filter(r=>r.L.length&&r.f===0&&r.bas===0&&r.konu.some(k=>k.durum==='baslanmadi'));if(bos.length)gel.push(`Henüz hiç başlamadığın dersler: <b>${bos.slice(0,4).map(r=>esc(r.d.ad)).join(', ')}</b>${bos.length>4?' ve '+(bos.length-4)+' ders daha':''}.`);
  const takil=V.konular.filter(k=>k.takil.length);if(takil.length)gel.push(`<b>${takil.length}</b> konuda bir aşamayı en az iki denemede geçemedin. “Eksiklerim” sekmesinde listeyi görebilirsin.`);
  const unut=V.konular.filter(k=>k.durum==='devam'&&glGunOnce(k.son)>=14);if(unut.length)gel.push(`Başlayıp 14 günden uzun süredir dönmediğin <b>${unut.length}</b> konu var; unutmadan devam et.`);
  if(V.yanlisAcik.length>=20)gel.push(`Tekrar bekleyen <b>${V.yanlisAcik.length}</b> yanlışın var. Her gün birkaç “Yanlış tekrarı” yapmak bunları kalıcı hâle getirir.`);
  if((D.seri||{}).gun>=3)iyi.push(`<b>${D.seri.gun}</b> gündür aralıksız çalışıyorsun. Serini koru!`);
  const p=planOzet();if(p.y>=80)iyi.push(`Bu hafta planına %${p.y} uydun.`);else if(p.y<50&&p.t>0)gel.push(`Bu hafta plan uyumun %${p.y}. Çalışma saatlerini gözden geçirmek planı daha gerçekçi yapabilir.`);
  const g=glGunluk(14);const s7=g.slice(7).reduce((a,x)=>a+x.soru,0),s14=g.slice(0,7).reduce((a,x)=>a+x.soru,0);
  if(s7>s14&&s14>0)iyi.push(`Son 7 günde önceki haftaya göre <b>%${Math.round((s7-s14)/s14*100)}</b> daha fazla soru çözdün.`);else if(s14>0&&s7<s14*.7)gel.push(`Son 7 günde çözdüğün soru sayısı önceki haftaya göre azaldı (${s14} → ${s7}).`);
  if(!iyi.length)iyi.push('Çalıştıkça güçlü yönlerin burada görünecek.');if(!gel.length)gel.push('Şu an belirgin bir eksiğin görünmüyor. Böyle devam!');
  return {iyi,gel}}
function glGunluk(n){const L=[];for(let i=n-1;i>=0;i--){const g=gun(Date.now()-i*864e5);const x=(D.gunluk||{})[g]||{};L.push({g,soru:x.soru||0,dogru:x.dogru||0,dk:x.dk||0,test:x.test||0})}return L}

// ---------- Sekmeler ----------
function glOzet(V){const b=V.b;const yr=glYorumlar(V);const g7=glGunluk(7);const mx=Math.max(10,...g7.map(x=>x.soru));const T=V.top;const seri=D.seri||{};
  const testN=(D.testler||[]).length;const testOrt=testN?Math.round(D.testler.reduce((a,t)=>a+(t.yuzde??0),0)/testN):null;const ogr=(D.yanlis||[]).filter(w=>w.ogrenildi).length;
  return `<div class="kart"><div class="satir arada"><div>${sevRozet(b.su)}<div style="margin-top:6px">${yildizHtml(b.yildiz)}</div></div>${halka(b.T?b.C/b.T:0,b.C+'/'+b.T,null,80)}</div><p class="kucuk soluk">${b.T} konunun ${b.C} tanesini başarıyla tamamladın.${b.tam<15?' Sonraki seviye için '+(b.sonraki-b.C)+' konu daha.':''}</p></div>
   <div class="glKutular">${[['Çözülen soru',tamsay(T.s)],['Doğruluk',glYzd(glYuzde(T.d,T.s))],['Çalışma süresi',(T.dk>=60?Math.floor(T.dk/60)+' sa ':'')+(T.dk%60)+' dk'],['Etkinlik',tamsay(testN)],['Etkinlik ortalaması',glYzd(testOrt)],['Seri',(seri.gun||0)+' gün'],['En uzun seri',(seri.enUzun||0)+' gün'],['Açık yanlış',tamsay(V.yanlisAcik.length)],['Öğrenilen yanlış',tamsay(ogr)]].map(([a,v])=>`<div><b>${v}</b><small>${a}</small></div>`).join('')}</div>
   <div class="kart"><h3>✅ Güçlü yanların</h3><ul class="glListe">${yr.iyi.map(x=>`<li>${x}</li>`).join('')}</ul><h3 style="margin-top:12px">🎯 Geliştirmen gerekenler</h3><ul class="glListe">${yr.gel.map(x=>`<li>${x}</li>`).join('')}</ul></div>
   <div class="kart"><h3>Son 7 gün</h3><div class="cubuklar">${g7.map(x=>`<div><i style="height:${Math.max(3,x.soru/mx*110)}px;background:${x.soru?'#86efac':'var(--line)'}"></i><small>${new Date(x.g).toLocaleDateString('tr-TR',{weekday:'short'})}</small><b>${x.soru}</b></div>`).join('')}</div>
    <table class="tablo dersTablo" style="margin-top:8px"><tr><th>Gün</th><th>Soru</th><th>Doğru</th><th>Doğruluk</th><th>Süre</th></tr>${g7.slice().reverse().map(x=>`<tr><td>${new Date(x.g).toLocaleDateString('tr-TR',{weekday:'long',day:'numeric'})}</td><td>${x.soru}</td><td>${x.dogru}</td><td style="color:${glRenk(glYuzde(x.dogru,x.soru))}">${glYzd(glYuzde(x.dogru,x.soru))}</td><td>${x.dk} dk</td></tr>`).join('')}</table></div>
   ${D.planGecmis&&D.planGecmis.length?`<div class="kart"><h3>Plan uyumum (haftalık)</h3><div class="cubuklar">${D.planGecmis.slice(0,8).reverse().map(p=>`<div><i style="height:${Math.max(3,p.yuzde*.9)}px"></i><small>${new Date(p.hafta).toLocaleDateString('tr-TR',{day:'numeric',month:'numeric'})}</small><b>%${p.yuzde}</b></div>`).join('')}</div></div>`:''}`}
function glDers(V){const asamaOrt={};V.konular.forEach(k=>Object.entries(k.en).forEach(([t,v])=>{const x=asamaOrt[t]=asamaOrt[t]||{n:0,top:0,den:0,gec:0};x.n++;x.top+=v;x.den+=k.deneme[t]||0;if(v>=(ESIKLER[t]||70))x.gec++}));
  return `<div class="kart"><h3>📚 Derslere göre durum</h3><p class="kucuk soluk">Doğruluk, o dersin konularında çözdüğün bütün soruların doğru oranıdır. İlerleme, aşamalardaki yerini de hesaba katar.</p>
   <div class="tabloKutu"><table class="tablo dersTablo"><tr><th>Ders</th><th>Konu</th><th>Fetih</th><th>Devam</th><th>Başlanmadı</th><th>Çözülen</th><th>Doğruluk</th><th>İlerleme</th><th>Son çalışma</th><th>Durum</th></tr>
   ${V.ds.map(r=>`<tr><td><b>${r.d.ikon} ${esc(r.d.ad)}</b></td><td>${r.L.length}</td><td>${r.f}</td><td>${r.bas}</td><td>${r.yok}</td><td>${tamsay(r.dg+r.yn)}</td><td style="color:${glRenk(r.dogruluk)}"><b>${glYzd(r.dogruluk)}</b></td><td>${glBar(r.ilerleme,'var(--primary)')}<small>%${r.ilerleme}</small></td><td>${r.son?glTarih(r.son):'—'}</td><td>${glEtiket(r.dogruluk,r.dg+r.yn)}</td></tr>`).join('')}</table></div></div>
   <div class="kart"><h3>Doğruluk oranları</h3>${V.ds.filter(r=>r.dg+r.yn>0).sort((a,b)=>b.dogruluk-a.dogruluk).map(r=>`<div class="grupSatir"><span class="gAd">${r.d.ikon} ${esc(r.d.ad)}</span>${glBar(r.dogruluk)}<b style="color:${glRenk(r.dogruluk)}">%${r.dogruluk}</b><small class="soluk">${tamsay(r.dg+r.yn)} soru</small></div>`).join('')||'<p class="soluk kucuk">Soru çözdükçe burada görünecek.</p>'}</div>
   <div class="kart"><h3>Etkinlik türlerine göre</h3><div class="tabloKutu"><table class="tablo dersTablo"><tr><th>Etkinlik</th><th>Sayı</th><th>Ortalama</th><th>En iyi</th><th>Geçme oranı</th><th>Ort. süre</th></tr>${Object.entries(V.tur).map(([t,x])=>{const o=Math.round(x.top/x.n);return `<tr><td>${esc(OTURUM_AD[t]||t)}</td><td>${x.n}</td><td style="color:${glRenk(o)}">%${o}</td><td>%${x.en}</td><td>%${Math.round(x.gec/x.n*100)}</td><td>${Math.round(x.sure/x.n/60)} dk</td></tr>`}).join('')||'<tr><td colspan="6" class="soluk">Henüz etkinlik yok.</td></tr>'}</table></div></div>
   <div class="kart"><h3>Aşamalara göre en iyi sonuçların</h3><div class="tabloKutu"><table class="tablo dersTablo"><tr><th>Aşama</th><th>Konu</th><th>Ort. en iyi</th><th>Toplam deneme</th><th>Geçilen</th></tr>${['dy','sur','kart','isinma','komando','bordo'].filter(t=>asamaOrt[t]).map(t=>{const x=asamaOrt[t];const o=Math.round(x.top/x.n);return `<tr><td>${esc(OTURUM_AD[t])}</td><td>${x.n}</td><td style="color:${glRenk(o)}">%${o}</td><td>${x.den}</td><td>${x.gec}/${x.n}</td></tr>`}).join('')||'<tr><td colspan="5" class="soluk">Henüz aşama sonucu yok.</td></tr>'}</table></div></div>`}
function glKonu(V,a){const dersId=a.ders||(V.ds.find(r=>r.dg+r.yn>0)||V.ds[0]||{d:{}}).d.id;const sira=a.sira||'sira';const r=V.ds.find(x=>x.d.id===dersId);if(!r)return '<p class="soluk">Ders bulunamadı.</p>';
  let L=r.konu.slice();if(sira==='zayif')L.sort((x,y)=>(x.dogruluk??101)-(y.dogruluk??101));else if(sira==='son')L.sort((x,y)=>(y.son||0)-(x.son||0));else if(sira==='durum')L.sort((x,y)=>({devam:0,baslanmadi:1,tamam:2,hazirlaniyor:3}[x.durum]-{devam:0,baslanmadi:1,tamam:2,hazirlaniyor:3}[y.durum]));
  const durumAd={tamam:'<span class="cip iyi">Başarıldı</span>',devam:'<span class="cip orta">Devam ediyor</span>',baslanmadi:'<span class="cip">Başlanmadı</span>',hazirlaniyor:'<span class="cip">Hazırlanıyor</span>'};
  return `<div class="kart"><div class="izgara2"><label class="alan">Ders<select id="glDers">${V.ds.map(x=>`<option value="${x.d.id}" ${x.d.id===dersId?'selected':''}>${esc(x.d.ad)}</option>`).join('')}</select></label><label class="alan">Sırala<select id="glSira">${[['sira','Konu sırası'],['zayif','En zayıftan'],['son','En son çalışılan'],['durum','Duruma göre']].map(([v,t])=>`<option value="${v}" ${sira===v?'selected':''}>${t}</option>`).join('')}</select></label></div>
    <p class="kucuk soluk" style="margin:0">${esc(r.d.ad)}: ${r.L.length} konu · ${r.f} başarıldı · ${r.bas} devam ediyor · ${r.yok} başlanmadı · doğruluk ${glYzd(r.dogruluk)}</p></div>
   ${L.map(k=>{const A=ASAMALAR[konuAkis(k.k)]||[];return `<div class="kart glKonu" data-git="${k.k}"><div class="satir arada"><b>${esc(k.ad)}</b>${durumAd[k.durum]}</div>
     ${A.length?`<div class="glAsamalar">${A.filter(x=>x!=='tamam').map((x,i)=>{const gec=k.durum==='tamam'||i<k.sira;const su=k.asama===x;const en=k.en[x];return `<span class="${gec?'gec':su?'su':''}" title="${esc(OTURUM_AD[x])}">${esc((OTURUM_AD[x]||x).split(' ')[0])}${en!=null?` <b>%${en}</b>`:''}${k.deneme[x]?` <small>×${k.deneme[x]}</small>`:''}</span>`}).join('')}</div>`:''}
     <div class="glKonuAlt"><span>✔️ ${k.dg} doğru</span><span>✖️ ${k.yn} yanlış</span><span style="color:${glRenk(k.dogruluk)}">${glYzd(k.dogruluk)}</span><span>🕒 ${k.son?glTarih(k.son):'—'}</span>${V.yanlisKonu[k.k]?`<span>🔁 ${V.yanlisKonu[k.k]} yanlış bekliyor</span>`:''}</div></div>`}).join('')}`}
function glEksik(V){const zayif=V.konular.filter(k=>k.dg+k.yn>=10&&k.dogruluk<70).sort((a,b)=>a.dogruluk-b.dogruluk).slice(0,12);
  const takil=V.konular.filter(k=>k.takil.length&&k.durum!=='tamam');const unut=V.konular.filter(k=>k.durum==='devam'&&glGunOnce(k.son)>=14).sort((a,b)=>(a.son||0)-(b.son||0));
  const yk=Object.entries(V.yanlisKonu).sort((a,b)=>b[1]-a[1]).slice(0,10);const bos=V.ds.filter(r=>r.yok===r.L.length&&r.L.length&&r.konu.some(k=>k.durum==='baslanmadi'));
  const satir=(k,ek)=>`<div class="glEksikSatir" data-git="${k.k}"><div><b>${esc(k.ad)}</b><p class="kucuk soluk" style="margin:2px 0 0">${esc(DERS[k.ders]?DERS[k.ders].ad:'')}${ek?' · '+ek:''}</p></div><span aria-hidden="true">›</span></div>`;
  return `<div class="kart"><h3>🔻 Doğruluğu en düşük konular</h3><p class="kucuk soluk">En az 10 soru çözdüğün ve doğruluğu %70’in altında kalan konular.</p>${zayif.length?`<div class="glEksikListe">${zayif.map(k=>satir(k,`<span style="color:${glRenk(k.dogruluk)};font-weight:800">%${k.dogruluk}</span> doğruluk · ${k.dg+k.yn} soru`)).join('')}</div>`:'<p class="soluk kucuk">Bu ölçüte uyan konu yok. 👏</p>'}</div>
   <div class="kart"><h3>⛔ Takıldığın aşamalar</h3><p class="kucuk soluk">En az iki kez denediğin hâlde geçme sınırına ulaşamadığın aşamalar.</p>${takil.length?`<div class="glEksikListe">${takil.map(k=>satir(k,k.takil.map(t=>`${esc(OTURUM_AD[t])}: en iyi %${k.en[t]||0}, ${k.deneme[t]} deneme (gereken %${ESIKLER[t]||70})`).join(' · '))).join('')}</div>`:'<p class="soluk kucuk">Takıldığın bir aşama yok.</p>'}</div>
   <div class="kart"><h3>🔁 Yanlışların en çok olduğu konular</h3>${yk.length?`<table class="tablo dersTablo"><tr><th>Konu</th><th>Ders</th><th>Bekleyen yanlış</th></tr>${yk.map(([k,n])=>`<tr data-git="${k}"><td>${esc(KONU[k]?KONU[k].ad:k)}</td><td>${esc(KONU[k]&&DERS[KONU[k].ders]?DERS[KONU[k].ders].ad:'')}</td><td><b>${n}</b></td></tr>`).join('')}</table><button class="btn tam" id="glTekrar" style="margin-top:8px">🔁 Yanlışlarımı tekrar et</button>`:'<p class="soluk kucuk">Tekrar bekleyen yanlışın yok.</p>'}</div>
   <div class="kart"><h3>⏳ Uzun süredir dönmediğin konular</h3>${unut.length?`<div class="glEksikListe">${unut.slice(0,12).map(k=>satir(k,`${glGunOnce(k.son)} gün önce`)).join('')}</div>`:'<p class="soluk kucuk">Başlayıp unuttuğun bir konu yok.</p>'}</div>
   <div class="kart"><h3>🚪 Hiç başlamadığın dersler</h3>${bos.length?bos.map(r=>`<p class="kucuk" style="margin:4px 0">${r.d.ikon} <b>${esc(r.d.ad)}</b> · ${r.L.length} konu</p>`).join(''):'<p class="soluk kucuk">Bütün derslerine başlamışsın.</p>'}</div>`}
function glZaman(V){const now=new Date();const y=now.getFullYear(),m=now.getMonth();const gs=new Date(y,m+1,0).getDate();const ilk=(new Date(y,m,1).getDay()+6)%7;
  const ayGun=[];for(let i=1;i<=gs;i++){const g=gun(new Date(y,m,i,12).getTime());const x=(D.gunluk||{})[g]||{};ayGun.push({i,soru:x.soru||0,dk:x.dk||0,g})}const mxA=Math.max(1,...ayGun.map(x=>x.soru));
  const hg=[0,0,0,0,0,0,0],hs=[0,0,0,0,0,0,0];glGunluk(56).forEach(x=>{const d=(new Date(x.g).getDay()+6)%7;hg[d]+=x.soru;hs[d]+=x.dk});const mxH=Math.max(1,...hg);
  const aylar=[];for(let i=5;i>=0;i--){const t=new Date(y,m-i,1);const on=t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0');const a={ad:AY_AD[t.getMonth()]+' '+t.getFullYear(),s:0,d:0,dk:0,t:0,gun:0};Object.entries(D.gunluk||{}).forEach(([g,x])=>{if(g.startsWith(on)){a.s+=x.soru||0;a.d+=x.dogru||0;a.dk+=x.dk||0;a.t+=x.test||0;if(x.soru||x.dk)a.gun++}});aylar.push(a)}
  return `<div class="kart"><h3>🗓️ ${AY_AD[m]} ${y} çalışma takvimi</h3><div class="glTakvim">${GL_GUN.map(g=>`<b>${g}</b>`).join('')}${'<span></span>'.repeat(ilk)}${ayGun.map(x=>{const o=x.soru/mxA;return `<span class="${x.soru?'dolu':''}${x.g===gun()?' bugun':''}" style="${x.soru?`background:color-mix(in srgb,var(--success) ${Math.round(20+o*80)}%,var(--surface-raised))`:''}" title="${x.soru} soru · ${x.dk} dk">${x.i}${x.soru?`<small>${x.soru}</small>`:''}</span>`}).join('')}</div><p class="kucuk soluk" style="margin:6px 0 0">Renk ne kadar koyuysa o gün o kadar çok soru çözdün. Bu ay ${ayGun.filter(x=>x.soru).length} gün çalıştın.</p></div>
   <div class="kart"><h3>Haftanın günlerine göre (son 8 hafta)</h3><div class="cubuklar">${hg.map((v,i)=>`<div><i style="height:${Math.max(3,v/mxH*110)}px"></i><small>${GL_GUN[i]}</small><b>${v}</b></div>`).join('')}</div><p class="kucuk soluk">En verimli günün: <b>${GL_GUN[hg.indexOf(Math.max(...hg))]}</b>${Math.max(...hg)?'':' (henüz veri yok)'}.</p></div>
   <div class="kart"><h3>Aylık özet</h3><div class="tabloKutu"><table class="tablo dersTablo"><tr><th>Ay</th><th>Çalışılan gün</th><th>Soru</th><th>Doğruluk</th><th>Süre</th><th>Etkinlik</th></tr>${aylar.slice().reverse().map(a=>`<tr><td>${a.ad}</td><td>${a.gun}</td><td>${tamsay(a.s)}</td><td style="color:${glRenk(glYuzde(a.d,a.s))}">${glYzd(glYuzde(a.d,a.s))}</td><td>${Math.round(a.dk/60*10)/10} sa</td><td>${a.t}</td></tr>`).join('')}</table></div></div>
   <div class="kart"><h3>Son etkinliklerin</h3>${(D.testler||[]).slice(0,25).map(t=>`<div class="satir arada kucuk" style="padding:5px 0;border-bottom:1px solid var(--line)"><span>${glTarih(t.tarih)} · ${esc(OTURUM_AD[t.tur]||'Test')}${t.konu&&KONU[t.konu]?' · '+esc(KONU[t.konu].ad):''}</span><b style="color:${glRenk(t.yuzde)}">%${t.yuzde??0}</b></div>`).join('')||'<p class="soluk kucuk">Henüz etkinlik yok.</p>'}</div>`}
function glDeneme(V){const L=(D.denemeler||[]).filter(d=>d.netler);if(!L.length)return `<div class="kart"><h3>📝 Deneme analizi</h3><p class="soluk kucuk">Deneme netlerini “Deneme Netlerim” bölümüne yazdıkça burada ders ders gelişimin, en iyi, son ve ortalama netlerin görünür.</p><button class="btn tam" onclick="git('denemeler')">Deneme ekle</button></div>`;
  const turler=[...new Set(L.map(d=>d.tur))];
  return turler.map(tur=>{const T=L.filter(d=>d.tur===tur).slice().sort((a,b)=>String(a.tarih).localeCompare(String(b.tarih)));const alan=(NET_ALAN[tur]||[]).filter(a=>T.some(d=>d.netler[a[0]]!=null));
    const toplam=d=>Object.values(d.netler).reduce((a,x)=>a+(+x||0),0);const tops=T.map(toplam);const en=Math.max(...tops),son=tops[tops.length-1],ort=tops.reduce((a,b)=>a+b,0)/tops.length;
    const W=320,H=120,p=12;const mn=Math.min(...tops,0),mx=Math.max(...tops,1);const pt=tops.map((v,i)=>[p+(W-2*p)*(tops.length>1?i/(tops.length-1):.5),H-p-(H-2*p)*((v-mn)/Math.max(1,mx-mn))]);
    return `<div class="kart"><h3>📝 ${esc(tur)} denemeleri (${T.length})</h3><div class="glKutular">${[['Son',son.toFixed(2)],['En iyi',en.toFixed(2)],['Ortalama',ort.toFixed(2)],['Değişim',(tops.length>1?(son-tops[0]>=0?'+':'')+(son-tops[0]).toFixed(2):'—')]].map(([a,v])=>`<div><b>${v}</b><small>${a} net</small></div>`).join('')}</div>
     ${tops.length>1?`<svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" role="img" aria-label="${esc(tur)} toplam net değişimi"><polyline fill="none" stroke="var(--primary)" stroke-width="3" points="${pt.map(x=>x.join(',')).join(' ')}"/>${pt.map((x,i)=>`<circle cx="${x[0]}" cy="${x[1]}" r="4" fill="var(--primary)"><title>${tops[i].toFixed(2)} net</title></circle>`).join('')}</svg>`:''}
     <div class="tabloKutu"><table class="tablo dersTablo"><tr><th>Ders</th><th>Son</th><th>En iyi</th><th>Ortalama</th><th>Değişim</th><th>Başarı</th></tr>${alan.map(([k,ad,soru])=>{const v=T.map(d=>d.netler[k]).filter(x=>x!=null).map(Number);const s=v[v.length-1],e=Math.max(...v),o=v.reduce((a,b)=>a+b,0)/v.length,deg=v.length>1?s-v[0]:null;const bs=Math.round(s/soru*100);
       return `<tr><td>${esc(ad)}</td><td><b>${s.toFixed(2)}</b></td><td>${e.toFixed(2)}</td><td>${o.toFixed(2)}</td><td style="color:${deg==null?'inherit':deg>=0?'var(--success)':'var(--danger)'}">${deg==null?'—':(deg>=0?'+':'')+deg.toFixed(2)}</td><td>${glBar(bs)}<small>%${bs} (${soru} soruda)</small></td></tr>`}).join('')}</table></div>
     <div class="tabloKutu" style="margin-top:8px"><table class="tablo dersTablo"><tr><th>Deneme</th><th>Tarih</th><th>Toplam net</th></tr>${T.slice().reverse().map(d=>`<tr><td>${esc(d.ad||d.tur)}</td><td>${d.tarih?new Date(d.tarih).toLocaleDateString('tr-TR'):'—'}</td><td><b>${toplam(d).toFixed(2)}</b></td></tr>`).join('')}</table></div></div>`}).join('')}

EKRAN.gelisim={baslik:()=>'Gelişimim',ciz(e,a){a=a||{};const sek=a.sek||D.ayar.glSekme||'ozet';const V=glVeri();
  const ic={ozet:glOzet,ders:glDers,konu:glKonu,eksik:glEksik,zaman:glZaman,deneme:glDeneme,seviye:glSeviye}[sek]||glOzet;
  e.innerHTML=`<div class="sekmeler glSekmeler">${GL_SEKME.map(([k,t])=>`<button data-gs="${k}" class="${sek===k?'aktif':''}">${t}</button>`).join('')}</div>${ic(V,a)}
   <div class="izgara2" style="margin-top:8px"><button class="btn ikincil" id="glPdf">🖨️ Ayrıntılı rapor (PDF / resim)</button><button class="btn ikincil" data-gs2="seviye">🏅 Seviyeler ve Yıldızlar</button></div>`;
  $$('[data-gs2]',e).forEach(b=>b.onclick=()=>{D.ayar.glSekme='seviye';kaydet();git('gelisim',{sek:'seviye'},true);$('#ekran').scrollTop=0});
  $$('[data-gs]',e).forEach(b=>b.onclick=()=>{D.ayar.glSekme=b.dataset.gs;kaydet();git('gelisim',{sek:b.dataset.gs},true);$('#ekran').scrollTop=0});
  $('#glDers')&&($('#glDers').onchange=()=>git('gelisim',{sek:'konu',ders:$('#glDers').value,sira:$('#glSira').value},true));
  $('#glSira')&&($('#glSira').onchange=()=>git('gelisim',{sek:'konu',ders:$('#glDers').value,sira:$('#glSira').value},true));
  $$('[data-git]',e).forEach(x=>x.onclick=()=>{if(KONU[x.dataset.git])git('konu',{k:x.dataset.git})});
  $('#glTekrar')&&($('#glTekrar').onclick=()=>yanlisOturumu());
  $('#glPdf').onclick=()=>glRaporPdf(V)}};
function glRaporPdf(V){const p=D.profil;const b=V.b;const s=SEVIYELER[b.su-1]||{};const yr=glYorumlar(V);const T=V.top;
  const st='style="width:100%;font-size:11px;border-collapse:collapse"';
  const s1=`<h1 style="font-size:20px;margin:0 0 4px">Gelişim Raporu</h1><p style="margin:0 0 10px">${esc(p.ad||'')}${p.ad?' · ':''}${esc(p.okul||'')} · ${esc(sinifAd(p.sinif))} · ${esc(PUAN_TURLERI[puanTuru()].ad)} · ${new Date().toLocaleDateString('tr-TR')}</p>
   <p><b>Seviye ${b.su} · ${esc(s.ad||'')}</b> · ${b.yildiz} yıldız · ${b.C}/${b.T} konu başarıldı · ${tamsay(T.s)} soru · doğruluk ${glYzd(glYuzde(T.d,T.s))} · ${Math.round(T.dk/60)} saat çalışma</p>
   <h3>Güçlü yanlar</h3><ul>${yr.iyi.map(x=>`<li>${x}</li>`).join('')}</ul><h3>Geliştirilecekler</h3><ul>${yr.gel.map(x=>`<li>${x}</li>`).join('')}</ul>
   <h3>Derslere göre</h3><table class="tablo" ${st}><tr><th>Ders</th><th>Konu</th><th>Fetih</th><th>Devam</th><th>Başlanmadı</th><th>Çözülen</th><th>Doğruluk</th><th>İlerleme</th></tr>${V.ds.map(r=>`<tr><td>${esc(r.d.ad)}</td><td>${r.L.length}</td><td>${r.f}</td><td>${r.bas}</td><td>${r.yok}</td><td>${r.dg+r.yn}</td><td>${glYzd(r.dogruluk)}</td><td>%${r.ilerleme}</td></tr>`).join('')}</table>`;
  const cal=V.konular.filter(k=>k.durum!=='baslanmadi'&&k.durum!=='hazirlaniyor');
  const s2=`<h2 style="font-size:16px">Çalışılan konular (${cal.length})</h2><table class="tablo" ${st}><tr><th>Konu</th><th>Ders</th><th>Durum</th><th>Doğru</th><th>Yanlış</th><th>Doğruluk</th><th>Son çalışma</th></tr>${cal.map(k=>`<tr><td>${esc(k.ad)}</td><td>${esc(DERS[k.ders]?DERS[k.ders].ad:'')}</td><td>${k.durum==='tamam'?'Başarıldı':esc(OTURUM_AD[k.asama]||k.asama)}</td><td>${k.dg}</td><td>${k.yn}</td><td>${glYzd(k.dogruluk)}</td><td>${k.son?new Date(k.son).toLocaleDateString('tr-TR'):'—'}</td></tr>`).join('')||'<tr><td colspan="7">Henüz çalışılan konu yok.</td></tr>'}</table>`;
  onizlemeAc('Gelişim Raporu',[s1,s2],'Gelisim Raporu')}

function glSeviye(){const d=document.createElement('div');EKRAN.seviyeler.ciz(d);return d.innerHTML}
