// ===== KAMPÜS — giriş odaları: YKS Hazırlık ve Okul Yazılıları (öğretmen ve öğrenci sürümünde aynı) =====
'use strict';
function ogAd(){return (D.profil.yonAd||D.profil.ad||'').trim()}
function odaAd(){return (yoneticiMi()?ogAd():D.profil.ad||'').trim()}
function odaHero(b){const o=okulModu();const ad=odaAd().split(' ')[0];return `<div class="odaHero" id="odaKart" role="button" tabindex="0" onclick="git('odalar')" onkeydown="if(event.key==='Enter')git('odalar')"><i>${o?'🏫':'🎓'}</i><div class="orta"><small>Merhaba${ad?' '+esc(ad):''}</small><b>${o?'OKUL YAZILILARI':'YKS HAZIRLIK'}</b><small>${o?okulSinif()+'. sınıf':'TYT - AYT - YDT'} · ${b.T} konu</small></div><span>🚪 Oda değiştir</span></div>`}
EKRAN.odalar={tamEkran:1,ustYok:1,baslik:()=>'KAMPÜS',ciz(e){const ad=odaAd();
  e.innerHTML=`<div class="odalar"><header><b>KAMPÜS</b><small>${ad?'Hoş geldin, '+esc(ad):yoneticiMi()?'Öğretmen':'Hoş geldin'}</small></header>
   <button class="oda yks" data-oda="yks"><i>🎓</i><b>YKS HAZIRLIK</b><span>TYT - AYT - YDT</span></button>
   <button class="oda okul" data-oda="okul"><i>🏫</i><b>OKUL YAZILILARI</b><span>9 - 10 - 11 - 12. sınıf</span></button></div>`;
  $$('[data-oda]',e).forEach(b=>b.onclick=()=>{titret(20);const o=b.dataset.oda;gecmis=[];if((o==='okul')!==okulModu())alanDegistir(o);else git('ana',null,true)})}};
