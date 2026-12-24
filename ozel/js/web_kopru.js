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
  // Çevrim dışı çalışma: dosyalar ilk açılışta telefona kaydedilir
  if('serviceWorker' in navigator&&location.protocol==='https:'){window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}
})();
document.documentElement.classList.add('iphone');
