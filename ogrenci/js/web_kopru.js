// KAMPÜS · iPhone / iPad (Ana Ekran uygulaması) köprüsü.
// Android köprüsüyle aynı işlev adlarını sağlar; hiçbir veri dışarı gönderilmez, her şey telefonda kalır.
(function(){
  'use strict';
  if(window.Android)return;
  // Kayıtların tarayıcı tarafından silinmemesi için kalıcı depolama iste
  try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
  const YEDEK='kampus_ikinci_kopya';
  function b64Blob(b64,mime){const s=atob(b64||'');const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new Blob([u],{type:mime})}
  function indir(blob,ad){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=ad;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000)}
  // iPhone'da “Dosyalar’a kaydet”, WhatsApp, Mail vb. hepsi Paylaş menüsünden yapılır
  function paylasDosya(blob,ad,baslik){
    try{const f=new File([blob],ad,{type:blob.type});
      if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:baslik||ad}).catch(()=>{});return true}}catch(e){}
    indir(blob,ad);return false}
  function pdfOlustur(resimler,yatay){
    const J=window.jspdf&&window.jspdf.jsPDF;if(!J)return null;
    const doc=new J({orientation:yatay?'landscape':'portrait',unit:'mm',format:'a4',compress:true});
    const W=yatay?297:210,H=yatay?210:297;
    resimler.forEach((b,i)=>{if(i)doc.addPage('a4',yatay?'landscape':'portrait');
      const p=doc.getImageProperties('data:image/png;base64,'+b);let w=W,h=p.height*W/p.width;if(h>H){h=H;w=p.width*H/p.height}
      doc.addImage('data:image/png;base64,'+b,'PNG',(W-w)/2,0,w,h,undefined,'FAST')});
    return doc.output('blob')}
  function yazdir(resimler,yatay){
    let k=document.getElementById('yazdirAlani');if(k)k.remove();
    k=document.createElement('div');k.id='yazdirAlani';
    k.innerHTML=`<style>@media screen{#yazdirAlani{display:none}}@media print{@page{size:A4 ${yatay?'landscape':'portrait'};margin:0}body>*:not(#yazdirAlani){display:none!important}#yazdirAlani img{width:100%;display:block;page-break-after:always}}</style>`+resimler.map(b=>`<img src="data:image/png;base64,${b}">`).join('');
    document.body.appendChild(k);setTimeout(()=>{window.print();setTimeout(()=>k.remove(),1500)},300)}
  window.Android={
    yedekOku(){try{return localStorage.getItem(YEDEK)||''}catch(e){return ''}},
    // İkinci kopya: ana kayıt bozulursa buradan geri gelir. Depo dolarsa ikinci kopya silinip yer açılır, ana kayıt yeniden denenir; sonuç dürüstçe bildirilir.
    yedekYaz(s){
      if(typeof s!=='string'||s.length<60)return 'hata: boş veri yazılmadı';
      try{localStorage.setItem(YEDEK,s);if(localStorage.getItem(ANAHTAR)===s)return true}catch(e){}
      try{localStorage.removeItem(YEDEK);localStorage.setItem(ANAHTAR,s);return localStorage.getItem(ANAHTAR)===s?true:'hata: kayıt doğrulanamadı'}catch(e){return 'hata: telefonun tarayıcı deposu dolu'}},
    eskiYedekleriTemizle(s){return this.yedekYaz(s)},
    tumunuSil(){try{localStorage.removeItem(YEDEK)}catch(e){}return true},
    dosyaKaydet(ad,b64,mime){paylasDosya(b64Blob(b64,mime),ad,'KAMPÜS');return 'Paylaş menüsünden “Dosyalar’a Kaydet”i seçebilirsin'},
    paylas(ad,b64,mime,metin){
      if(mime==='text/plain'){if(navigator.share){navigator.share({title:'KAMPÜS',text:metin||''}).catch(()=>{})}else{try{navigator.clipboard.writeText(metin||'')}catch(e){}}return true}
      paylasDosya(b64Blob(b64,mime),ad,'KAMPÜS');return true},
    pdfYap(json,ad,mod,yatay){
      const R=JSON.parse(json||'[]');
      if(mod==='yazdir'){yazdir(R,!!yatay);return ''}
      const blob=pdfOlustur(R,!!yatay);if(!blob)return '';
      paylasDosya(blob,ad,'KAMPÜS');return 'Paylaş menüsünden “Dosyalar’a Kaydet”i seçebilirsin'},
    hatirlatici(){return true},titret(){try{navigator.vibrate&&navigator.vibrate(30)}catch(e){}return true},
    durumCubugu(renk){try{let m=document.querySelector('meta[name=theme-color]');if(m&&renk)m.content=renk}catch(e){}return true},
    rolAyarla(){return true},geriSayimAyarla(){return true}
  };
  window.IPHONE=true;
  // ---------- Ekrana Simge Ekle ----------
  // Apple, bir düğmenin simgeyi kendiliğinden eklemesine izin vermez; orada telefonun kendi menüsüne götüren kısa yol gösterilir.
  // Chrome / Edge (Android, bilgisayar) izin verdiği için orada tek dokunuşla eklenir.
  let istem=null;
  window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();istem=e});
  window.addEventListener('appinstalled',()=>{istem=null;try{toast('KAMPÜS simgesi eklendi.')}catch(e){}});
  const simgeden=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
  const PAY='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 10H5v11h14V10h-2"/></svg>',ART='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg>',NOK='<b style="font-size:20px;line-height:1">•••</b>';
  function tarayici(){const u=navigator.userAgent;const ios=/iPhone|iPad|iPod/.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1);
    const baska=/CriOS|FxiOS|EdgiOS|OPiOS|OPT\//.test(u),safari=ios&&!baska&&/Version\/[\d.]+.*Safari/.test(u);const v=+(u.match(/Version\/(\d+)/)||[0,0])[1];return {ios,baska,safari,v,ipad:/iPad|Macintosh/.test(u)}}
  window.simgeEkle=async function(){
    if(simgeden()){modal('<div style="text-align:center"><img src="apple-touch-icon.png" width="84" height="84" alt="" style="border-radius:18px"><h2>Simge zaten ekli ✅</h2><p>Uygulamayı şu anda ana ekrandaki KAMPÜS simgesinden kullanıyorsun.</p></div><button class="btn tam" onclick="modalKapat()">Tamam</button>');return}
    if(istem){const i=istem;istem=null;i.prompt();try{await i.userChoice}catch(e){}return}
    const t=tarayici();const adres=location.href.split('#')[0].split('?')[0].replace(/index\.html$/,'');
    const A=(ik,m)=>`<li style="display:flex;gap:12px;align-items:center;padding:11px 0;border-bottom:1px solid var(--cizgi)"><span style="flex:0 0 46px;height:46px;border-radius:12px;display:grid;place-items:center;background:var(--ana,#1f5fae);color:#fff">${ik}</span><span>${m}</span></li>`;
    let L;
    if(t.ios&&!t.safari&&!t.baska)L=[A('1','Aşağıdaki <b>Bağlantıyı kopyala</b> düğmesine dokun.'),A('2','<b>Safari</b>’yi aç, adres çubuğuna yapıştır ve git.'),A('3','Orada yine sol menüden <b>Ekrana Simge Ekle</b>’ye dokun.')];
    else if(t.ios)L=[t.safari&&t.v>=26&&!t.ipad?A(NOK,'Adres çubuğunun yanındaki <b>•••</b> düğmesine, sonra <b>Paylaş</b>’a dokun. (••• yoksa doğrudan Paylaş simgesine dokun.)'):A(PAY,t.safari&&!t.ipad?'Ekranın altındaki <b>Paylaş</b> simgesine dokun.':'Adres çubuğunun yanındaki <b>Paylaş</b> simgesine dokun.'),A(ART,'Listeyi yukarı kaydır, <b>Ana Ekrana Ekle</b>’ye dokun. Göremezsen önce <b>Daha Fazla</b>’ya dokun.'),A('✓','Sağ üstteki <b>Ekle</b>’ye dokun. Simge ana ekranına gelir.')];
    else L=[A(NOK,'Tarayıcının menüsünü aç.'),A(ART,'<b>Ana ekrana ekle</b> ya da <b>Uygulamayı yükle</b>’ye dokun.'),A('✓','<b>Ekle</b> ya da <b>Yükle</b> diyerek onayla.')];
    const p=modal(`<div style="text-align:center"><img src="apple-touch-icon.png" width="76" height="76" alt="KAMPÜS simgesi" style="border-radius:17px"><h2 style="margin:8px 0 2px">Ekrana Simge Ekle</h2>${t.ios?`<p class="kucuk soluk" style="margin:0">${!t.safari&&!t.baska?'Bu pencereden simge eklenemez; önce Safari’de açman gerekiyor:':'Apple, simgeyi yalnız senin eklemene izin veriyor. Birkaç dokunuş yeter:'}</p>`:''}</div><ol style="list-style:none;padding:0;margin:8px 0">${L.join('')}</ol><p class="kucuk"><b>Çalışmaya simgeden başla.</b> Burada, tarayıcıda yaptığın kayıtlar simgeden açılan uygulamaya geçmez. Kaydın varsa önce <b>Yedekleme</b>’den yedek al, simgeden açınca geri yükle.</p><div class="izgara2"><button class="btn cizgi" id="smKopya">Bağlantıyı kopyala</button><button class="btn" id="smTamam">Kapat, ekleyeceğim</button></div>`);
    p.querySelector('#smTamam').onclick=()=>modalKapat();
    p.querySelector('#smKopya').onclick=async()=>{try{await navigator.clipboard.writeText(adres);toast('Bağlantı kopyalandı.')}catch(e){toast('Kopyalanamadı. Adres: '+adres)}}};
  // Tarayıcıda ilk açılışta (kayıt oluşmadan önce) bir kez kendiliğinden gösterilir; sonra sol menüdeki düğmeden açılır
  window.addEventListener('load',()=>{const t=tarayici();if(!t.ios||simgeden())return;try{if(localStorage.getItem('kampus_simge_gosterildi'))return}catch(e){}
    let n=0;const z=setInterval(()=>{if(++n>40){clearInterval(z);return}const g=document.getElementById('modal');if(n<11||!g||!g.classList.contains('gizli'))return;clearInterval(z);try{localStorage.setItem('kampus_simge_gosterildi','1')}catch(e){}simgeEkle()},500)});
  // Çevrim dışı çalışma: dosyalar ilk açılışta telefona kaydedilir
  if('serviceWorker' in navigator&&location.protocol==='https:'){window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}
})();
document.documentElement.classList.add('iphone');
