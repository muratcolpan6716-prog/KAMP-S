// ===== KAMPÜS — Genel Kültür Yarışması: 25 basamak, 3 joker, gerilim bekleyişi, özgün sesler =====
'use strict';
const YR_ODUL=[500,1000,2000,3000,5000,7500,10000,15000,20000,30000,50000,75000,100000,125000,150000,200000,250000,350000,500000,750000,1000000,2000000,3000000,4000000,5000000];
const YR_N=YR_ODUL.length; // 25 soru
const YR_BARAJ=[5,11,20]; // 6. (7.500), 12. (75.000) ve 21. (1.000.000) sorular (sıfırdan sayılır)
const YR_JOKER_GERI=20; // 1.000.000 basamağında joker geri verilir
const YR_BEKLE=i=>i<6?3:i<12?5:i<21?6:i<24?7:10; // cevap kilitlendikten sonra gerilim süresi (sn)
const YR_SURE=i=>i<12?45:i<21?75:120; // soru başına düşünme süresi (sn)
const YR_ZOR=i=>i<6?1:i<12?2:i<21?3:4;
const YR_KAT={mat:'Matematik',geo:'Geometri',tar:'Tarih',cog:'Coğrafya',edb:'Edebiyat',fel:'Felsefe',din:'Din Kültürü',kim:'Kimya',biy:'Biyoloji',fiz:'Fizik',trk:'Türkçe'};
const YR_JOKER={yari:['Eleme','İki yanlış şık silinir'],seyirci:['Sınıf Anketi','Sınıf arkadaşlarının tahminleri gösterilir'],cift:['İkinci Hak','Bir yanlışta ikinci hakkın olur']};
const para=n=>tamsay(n)+' TL';
function yrAlan(){const p=D.profil;return p.okulAlan||p.puanTuru||'EA'}
// Öğrencinin alanına ait kategoriler “Tümü” seçiliyken ağırlıklı gelir (yaklaşık %70)
const YR_ALAN={SAY:['mat','geo','fiz','kim','biy'],EA:['mat','geo','trk','edb','tar','cog'],'SÖZ':['trk','edb','tar','cog','fel','din'],SOZ:['trk','edb','tar','cog','fel','din'],'DİL':['trk','edb','tar','cog'],DIL:['trk','edb','tar','cog']};
function yrAlanKat(){return YR_ALAN[yrAlan()]||YR_ALAN.EA}
function yrKategoriler(){return ['mat','geo','tar','cog','edb','fel','din','kim','biy','fiz','trk']}
function yrEskiOyun(){if(D.yarismaOyun&&(D.yarismaOyun.sorular||[]).length!==YR_N)D.yarismaOyun=null}
function yrVeri(){yrEskiOyun();return D.yarisma=D.yarisma||{enIyi:0,oyun:0,gorulen:{},gecmis:[]}}
// Soru havuzu: yarışma soruları + uygun ders soruları (çok kolaydan çok zora 6 basamaklı ince zorluk: f=1…6)
const YR_GEO=new Set(['mt23','mt24','mt25','ma13','ma14','ma15']);
function yrDersKat(k){const K=KONU[k];if(!K)return null;const d=K.ders;if(d==='tr')return 'trk';if(d==='mat')return YR_GEO.has(k)||/üçgen|çember|dörtgen|çokgen|analitik|katı cisim|geometri/i.test(K.ad)?'geo':'mat';return YR_KAT[d]?d:null}
let YR_HAVUZ=null;
function yrHavuz(){if(YR_HAVUZ)return YR_HAVUZ;const L=[];const fY={1:1.5,2:3,3:4.5,4:6};
  (window.YARISMA_SORU||[]).forEach((x,i)=>L.push({key:i,k:x[0],f:fY[x[1]]||3,q:x[2],o:x[3],c:x[4],h:0}));
  (typeof HAVUZ!=='undefined'?HAVUZ:[]).forEach(s=>{const q=String(s.q),t=duz(q);if(t.length>230||/<svg|<img|<table|<canvas/i.test(q)||/şekil|grafik|tablo/i.test(t))return;if(!Array.isArray(s.o)||s.o.length<4||s.o.some(o=>duz(o).length>80))return;
    const kat=yrDersKat(s.k);if(!kat)return;const dg=s.o[s.a];const yan=s.o.filter((_,j)=>j!==s.a);L.push({key:s.id,k:kat,konu:s.k,f:Math.max(1,Math.min(6,s.sv-4)),q,o:[dg].concat(yan),c:s.c||'',h:1,cift:sabitSira(s.o)})});
  return YR_HAVUZ=L}
// Hedef zorluk: 1. soruda çok kolay (1), 25. soruda çok zor (6), arada düzgün artar
const YR_HEDEF=n=>1+5*n/(YR_N-1);
function yrSoruSec(secKat){const Y=yrVeri();const tum=yrKategoriler();const kat=(secKat&&secKat.length?secKat:tum).filter(k=>tum.includes(k));const hepsi=kat.length===tum.length;const L=yrHavuz().filter(o=>kat.includes(o.k)); // yalnız seçilen dersler; başka dersten soru asla eklenmez
  const sec=[];const kullanilan=new Set();
  const AK=yrAlanKat().filter(k=>kat.includes(k));const agirlik=hepsi&&AK.length&&AK.length<kat.length; // alan ağırlığı yalnız “Tümü” seçiliyken
  const dersSira=[];while(!hepsi&&dersSira.length<YR_N){let P=karistir(kat);if(P.length>1&&P[0]===dersSira[dersSira.length-1])P=P.slice(1).concat(P[0]);dersSira.push(...P)} // seçilen dersler eşit sayıda gelir
  const alanSira=karistir(Array.from({length:YR_N},(_,n)=>agirlik&&n<Math.round(YR_N*0.7)));
  const yakin=(H,h)=>{const A=H.filter(o=>!kullanilan.has(o.key));if(!A.length)return [];let tol=.55;let B=[];while(!B.length&&tol<6){B=A.filter(o=>Math.abs(o.f-h)<=tol);tol+=.5}return B};
  for(let n=0;n<YR_N;n++){const h=YR_HEDEF(n);const alanMi=alanSira[n];const havuz=!hepsi?L.filter(o=>o.k===dersSira[n]):agirlik?L.filter(o=>AK.includes(o.k)===alanMi):L;const H=havuz.length>5?havuz:L;
    let aday=yakin(H,h);if(!aday.length)aday=yakin(L,h);
    const son=sec.length?sec[sec.length-1].k:'';const farkli=aday.filter(o=>o.k!==son);if(hepsi&&farkli.length)aday=farkli;
    // aynı basamakta önce hedefe en yakın, sonra en az görülen
    aday=karistir(aday).sort((a,b)=>((Y.gorulen[a.key]||0)-(Y.gorulen[b.key]||0))||(Math.abs(a.f-h)-Math.abs(b.f-h)));const o=aday[0];kullanilan.add(o.key);sec.push(o)}
  return sec.map(o=>{let oo=o.o.slice(0,o.o.length);let a=0;
    if(oo.length>4){const yan=karistir(oo.slice(1));oo=[oo[0]].concat(yan.slice(0,3))}
    if(o.cift){const S=oncSirala(oo);a=S.findIndex(z=>z.j===0);oo=S.map(z=>z.x);return {i:o.key,key:o.key,k:o.k,konu:o.konu||null,q:o.q,o:oo,a,c:o.c,h:o.h,f:o.f}}
    const idx=karistir([0,1,2,3]);return {i:o.key,key:o.key,k:o.k,konu:o.konu||null,q:o.q,o:idx.map(j=>oo[j]),a:idx.indexOf(0),c:o.c,h:o.h,f:o.f}})}
// Derslere göre soru sayısı
function yrKatSay(){const c={};yrHavuz().forEach(x=>c[x.k]=(c[x.k]||0)+1);return c}
const YR_IKON={mat:'➗',geo:'📐',tar:'🏛️',cog:'🌍',edb:'📚',fel:'💭',din:'🕌',kim:'⚗️',biy:'🧬',fiz:'⚛️',trk:'🔤'};
// Uyarıdan sonra: “Hangi konulardan yarışmak istersiniz?” — altıgen ders seçimi (çoklu seçim + Tümü)
function yrDersSec(devam){const Y=yrVeri();const tum=yrKategoriler();const say=yrKatSay();let sec=new Set(); // hiçbiri seçili gelmez: dokunulan ders seçilir
  const p=modal(`<div class="yrSecim"><h2>Hangi konulardan yarışmak istersiniz?</h2><p class="kucuk soluk">Yarışmak istediğin derslere dokun. Yalnız <b>altın renkli ve ✓ işaretli</b> derslerden soru gelir.</p><div class="yrPetek" id="yrPetek"></div><p class="kucuk" id="yrSecBilgi"></p></div><div class="izgara2"><button class="btn cizgi" onclick="modalKapat()">Vazgeç</button><button class="btn" id="yrSecTamam">Yarışmaya başla</button></div>`);
  const ciz=()=>{const hepsi=tum.every(k=>sec.has(k));
    $('#yrPetek',p).innerHTML=`<button type="button" class="yrAltigen tumu${hepsi?' secili':''}" data-k="_tum" aria-pressed="${hepsi}"><span class="ik">⭐</span><span class="ad">Tümü</span></button>`+tum.map(k=>`<button type="button" class="yrAltigen${sec.has(k)&&!hepsi?' secili':''}" data-k="${k}" aria-pressed="${sec.has(k)}"><span class="ik">${YR_IKON[k]||'❓'}</span><span class="ad">${YR_KAT[k]}</span><small>${say[k]||0} soru</small></button>`).join('');
    const top=[...sec].reduce((a,k)=>a+(say[k]||0),0);const b=$('#yrSecBilgi',p);
    b.innerHTML=!sec.size?'<span style="color:var(--kotu,#c0392b)">Henüz ders seçmedin.</span>':hepsi?`<b>Tüm dersler</b> · ${tamsay(top)} soru`:`<b>Yalnız: ${tum.filter(k=>sec.has(k)).map(k=>YR_KAT[k]).join(', ')}</b> · ${tamsay(top)} soru`;
    $('#yrSecTamam',p).disabled=!sec.size;
    $$('.yrAltigen',p).forEach(el=>el.onclick=()=>{const k=el.dataset.k;titret(10);if(k==='_tum'){if(hepsi)sec.clear();else sec=new Set(tum)}else if(hepsi)sec=new Set([k]);else{sec.has(k)?sec.delete(k):sec.add(k)}ciz()})};
  ciz();$('#yrSecTamam',p).onclick=()=>{if(!sec.size)return;modalKapat();devam([...sec])}}

// ---------- Sesler (tamamen uygulama içinde üretilir, hiçbir hazır müzik kullanılmaz) ----------
const YRS={ac:null,dugum:[]};
function yrAC(){if(!D.ayar.ses)return null;try{YRS.ac=YRS.ac||new (window.AudioContext||window.webkitAudioContext)();if(YRS.ac.state==='suspended')YRS.ac.resume()}catch(e){return null}return YRS.ac}
function yrSesDur(){YRS.dugum.forEach(n=>{try{n.stop()}catch(e){}try{n.disconnect()}catch(e){}});YRS.dugum=[]}
function yrTon(ac,{f,t,d,tip='sine',ses=.2,hedefF=null,cikis=null,filtre=null}){const o=ac.createOscillator(),g=ac.createGain();o.type=tip;o.frequency.setValueAtTime(f,t);if(hedefF)o.frequency.exponentialRampToValueAtTime(hedefF,t+d);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(ses,t+Math.min(.04,d/4));g.gain.setValueAtTime(ses,t+d*.7);g.gain.exponentialRampToValueAtTime(0.0001,t+d);
  let son=g;if(filtre){const fl=ac.createBiquadFilter();fl.type='lowpass';fl.frequency.value=filtre;g.connect(fl);son=fl}o.connect(g);son.connect(cikis||ac.destination);o.start(t);o.stop(t+d+.05);YRS.dugum.push(o);return o}
// Gerilim: alçak uğultu + hızlanan kalp atışı + yükselen tiz nabız
function yrGerilim(sn){const ac=yrAC();if(!ac)return;yrSesDur();const t0=ac.currentTime+.02;const ana=ac.createGain();ana.gain.value=.9;ana.connect(ac.destination);
  const dr=ac.createOscillator(),dg=ac.createGain(),lp=ac.createBiquadFilter();dr.type='sawtooth';dr.frequency.setValueAtTime(55,t0);dr.frequency.linearRampToValueAtTime(62,t0+sn);lp.type='lowpass';lp.frequency.setValueAtTime(180,t0);lp.frequency.linearRampToValueAtTime(520,t0+sn);
  dg.gain.setValueAtTime(0.0001,t0);dg.gain.exponentialRampToValueAtTime(.16,t0+.6);dg.gain.setValueAtTime(.16,t0+sn-.15);dg.gain.exponentialRampToValueAtTime(0.0001,t0+sn);dr.connect(lp);lp.connect(dg);dg.connect(ana);dr.start(t0);dr.stop(t0+sn+.05);YRS.dugum.push(dr);
  let t=t0,aralik=.75;while(t<t0+sn-.2){yrTon(ac,{f:70,hedefF:42,t,d:.14,tip:'sine',ses:.55,cikis:ana});yrTon(ac,{f:62,hedefF:40,t:t+.2,d:.12,tip:'sine',ses:.35,cikis:ana});t+=aralik;aralik=Math.max(.42,aralik*.94)}
  const notalar=[392,415.3,440,466.2,493.9,523.3];let n=0;for(let u=t0+.4;u<t0+sn-.1;u+=.5){yrTon(ac,{f:notalar[Math.min(notalar.length-1,Math.floor(n/2))]*2,t:u,d:.09,tip:'triangle',ses:.05,cikis:ana});n++}}
function yrDogruSes(){const ac=yrAC();if(!ac)return;yrSesDur();const t=ac.currentTime+.02;[[523.3,0],[659.3,.12],[784,.24],[1046.5,.36]].forEach(([f,d])=>yrTon(ac,{f,t:t+d,d:.5,tip:'triangle',ses:.22}));yrTon(ac,{f:1046.5,t:t+.36,d:.9,tip:'sine',ses:.12});yrTon(ac,{f:261.6,t:t+.36,d:.9,tip:'sawtooth',ses:.06,filtre:900})}
// “dı dı dı dııı”: yavaşça inen dört nota, sonuncusu titreyerek uzar
function yrYanlisSes(){const ac=yrAC();if(!ac)return;yrSesDur();const t=ac.currentTime+.02;const N=[[311.1,0,.38],[293.7,.42,.38],[277.2,.84,.38],[261.6,1.26,1.5]];
  N.forEach(([f,d,u],i)=>{const o=yrTon(ac,{f,t:t+d,d:u,tip:'sawtooth',ses:.2,filtre:1100,hedefF:i===3?f*.94:null});if(i===3){const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=6;lg.gain.value=7;l.connect(lg);lg.connect(o.frequency);l.start(t+d);l.stop(t+d+u);YRS.dugum.push(l)}})}
function yrTikSes(){const ac=yrAC();if(!ac)return;yrTon(ac,{f:1200,t:ac.currentTime,d:.05,tip:'square',ses:.05})}

// ---------- Lobi ----------
function yrOyunDers(G){const K=[...new Set(G.kat&&G.kat.length?G.kat:G.sorular.map(s=>s.k))];return K.length>=yrKategoriler().length?'Tüm dersler':K.map(k=>YR_KAT[k]).join(', ')}
EKRAN.yarisma={baslik:()=>'Genel Kültür Yarışması',ciz(e){const Y=yrVeri();const G=D.yarismaOyun;
  e.innerHTML=`<div class="yrLobi"><div class="yrLogo" aria-hidden="true"><span>?</span></div><h2 style="text-align:center;margin:6px 0 2px">Genel Kültür Yarışması</h2><p class="soluk kucuk" style="text-align:center;margin:0 0 12px">25 soru · 3 joker · son ödül 5.000.000 TL Oyun Parası</p>
   <div class="izgara3" style="text-align:center"><div class="kart"><b class="sayi">${Y.enIyi?para(Y.enIyi).replace(' TL',''):'—'}</b><small class="soluk">en iyi (TL)</small></div><div class="kart"><b class="sayi">${Y.oyun||0}</b><small class="soluk">oyun</small></div><div class="kart"><b class="sayi">${(Y.gecmis||[]).filter(g=>g.son===(g.n||21)).length}</b><small class="soluk">büyük ödül</small></div></div>
   ${G&&!G.bitti?`<button class="btn tam yrBuyuk" id="yrDevam">▶ Oyuna devam et · ${G.i+1}. soru</button><p class="kucuk soluk" style="text-align:center;margin:6px 0 10px">Yarım kalan oyunun dersleri: <b>${yrOyunDers(G)}</b></p><button class="btn cizgi tam" id="yrBasla">🏁 Yeni oyun: ders seç</button>`:`<button class="btn tam yrBuyuk" id="yrBasla">🏁 Yarışmaya başla</button>`}
   <div class="kart"><h3>📜 Kurallar</h3><ul class="kucuk" style="padding-left:18px;line-height:1.65;margin:0">
    <li>Her biri 4 şıklı <b>25 soru</b> sorulur. İlk soru çok kolaydır; her soruda biraz daha zorlaşır, son sorular çok zordur.</li>
    <li>Başlamadan önce <b>hangi derslerden yarışmak istediğini seçersin</b> (bir ders, birkaç ders ya da Tümü). <b>Yalnız seçtiğin derslerden</b> soru gelir; birkaç ders seçersen sorular eşit dağılır.</li>
    <li>Tümü seçiliyken soruların çoğu alanından gelir: <b>${yrAlanKat().map(k=>YR_KAT[k]).join(', ')}</b>. Arada genel kültür soruları da çıkar. Her sorudan sonra kısa açıklamayı oku; yarışırken konu tekrarı yapmış olursun.</li>
    <li>Şıkkı işaretleyince <b>Cevabımı kilitle</b> dersin. Sonrasında heyecanlı bir bekleyiş olur: 1-6. sorularda 3 sn, 7-12’de 5 sn, 13-21’de 6 sn, 22-24’te 7 sn, son soruda 10 sn.</li>
    <li>Düşünme süresi: 1-12. sorularda 45 sn, 13-21’de 75 sn, 22-25’te 120 sn. Süre biterse cevap yanlış sayılır.</li>
    <li><b>Güvenli basamaklar:</b> 6. soru (7.500 TL), 12. soru (75.000 TL) ve 21. soru (1.000.000 TL). Yanlış cevapta son geçtiğin güvenli basamağın ödülünü alırsın.</li>
    <li>Soruyu cevaplamadan önce <b>Yarışmadan çekil</b> dersen o ana kadar kazandığın parayı alıp ayrılırsın; riske girmezsin.</li><li>Bir soruyu doğru bildikten sonra devam etmek istemezsen <b>Bitir</b> ile kazandığın parayı alıp oyunu bitirirsin. Hiç hata yapmasan da istediğin yerde bırakabilirsin.</li><li>Yanlış yaptığın ya da süresi dolan sorular <b>Yanlışlarım › Öğrenilecekler</b> bölümüne eklenir; sonra tekrar edersin.</li>
    <li><b>Jokerler</b> (her biri bir kez): Eleme, Sınıf Anketi ve İkinci Hak. 1.000.000 TL’lik 21. soruyu bilirsen kullandığın jokerlerden <b>birini geri alırsın</b>.</li>
    <li>Ödüller tamamen kurgusaldır, eğlence amaçlı oyun parasıdır.</li></ul></div>
   ${(Y.gecmis||[]).length?`<div class="kart"><h3>🕒 Son oyunların</h3>${Y.gecmis.slice(0,8).map(g=>`<div class="satir arada kucuk" style="padding:4px 0;border-bottom:1px solid var(--line)"><span>${new Date(g.t).toLocaleDateString('tr-TR')} · ${g.son}/${g.n||21} soru${g.cekildi?' · çekildi':''}</span><b>${para(g.odul)}</b></div>`).join('')}</div>`:''}</div>`;
  $('#yrDevam')&&($('#yrDevam').onclick=()=>git('yarismaOyun'));
  $('#yrBasla')&&($('#yrBasla').onclick=()=>{const p=modal(`<div class="yrUyari"><div class="kIkon">⚠️</div><h2>Bilgilendirme</h2><p><b>Oyun ödülleri tamamen kurgusal ve eğlence amaçlıdır.</b></p><p class="kucuk soluk">Yarışmadaki tutarlar gerçek para değildir; hiçbir şekilde ödenmez, başka bir ödüle ya da değere dönüştürülemez.</p></div><label class="onayKutu"><input type="checkbox" id="yrOk"><span>Okudum ve anladım.</span></label><div class="izgara2"><button class="btn cizgi" onclick="modalKapat()">Vazgeç</button><button class="btn" id="yrTamam" disabled>Başla</button></div>`);
    $('#yrOk',p).onchange=ev=>$('#yrTamam',p).disabled=!ev.target.checked;
    $('#yrTamam',p).onclick=()=>{modalKapat();yrAC();setTimeout(()=>yrDersSec(kat=>{D.yarismaOyun={id:Date.now(),kat,sorular:yrSoruSec(kat),i:0,joker:{yari:1,seyirci:1,cift:1},gizli:[],secim:null,durum:'soru',bas:Date.now(),geriAlindi:false,ciftAktif:false,ciftYanlis:null,seyirci:null};kaydet(true);git('yarismaOyun')}),120)}})}};

// ---------- Oyun ekranı ----------
let yrSaatZ=null,yrBekleZ=null;
function yrTemizle(){clearInterval(yrSaatZ);clearTimeout(yrBekleZ);yrSaatZ=null;yrBekleZ=null}
function yrBilinen(G){return G.durum==='dogru'?G.i+1:G.i}
function yrSimdiki(G){const n=yrBilinen(G);return n>0?YR_ODUL[n-1]:0}
// Yarışmadan çekilen: geçtiği son güvenli basamağın (barajın) bir üstündeki basamağın parasını alır; henüz baraj geçmediyse o ana kadar kazandığını alır
function yrAltDugmeler(G){const n=yrBilinen(G);return G.durum==='dogru'?`<button class="btn cizgi tam" id="yrBitirAl" style="margin-top:10px">🏁 Bitir · ${para(yrSimdiki(G))} Oyun Parasını al</button>`:`<button class="btn cizgi tam" id="yrCekil" style="margin-top:10px" ${n===0?'disabled':''}>🏳️ Yarışmadan çekil · ${para(yrSimdiki(G))} Oyun Parasını al</button>`}
function yrKazanc(G,yanlis){if(!yanlis)return G.i>0?YR_ODUL[G.i-1]:0;let b=0;YR_BARAJ.forEach(x=>{if(G.i>x)b=YR_ODUL[x]});return b}
EKRAN.yarismaOyun={tamEkran:1,baslik:()=>'Genel Kültür Yarışması',ciz(e){yrEskiOyun();const G=D.yarismaOyun;yrTemizle();if(!G||G.bitti){git('yarisma',null,true);return}
  const S=G.sorular[G.i];const kilit=G.durum!=='soru';
  const ladder=YR_ODUL.map((o,i)=>({o,i})).reverse().map(({o,i})=>`<li class="${i===G.i?'su':''}${i<G.i?' gecti':''}${YR_BARAJ.includes(i)?' baraj':''}"><span class="no">${i+1}</span><span class="pr">${para(o)}</span></li>`).join('');
  const sec=G.secim;
  e.innerHTML=`<div class="yrOyun${G.durum==='yanlis'?' kirmiziFlas':''}"><div class="yrSol">
    <div class="yrUst"><button class="link" id="yrCik" aria-label="Lobiye dön">‹ Lobi</button><span class="cip">${YR_KAT[S.k]}</span><span class="yrSaat${kilit?' durdu':''}" id="yrSaat" aria-live="off">${YR_SURE(G.i)}</span></div>
    <div class="yrSoruNo">${G.i+1}. soru · <b>${para(YR_ODUL[G.i])} Oyun Parası</b></div>
    <div class="yrSoru">${S.h?S.q:esc(S.q)}</div>
    <div class="yrSiklar">${S.o.map((t,j)=>{const gizli=G.gizli.includes(j);let c='';if(G.durum==='bekle'&&sec===j)c=' kilitli';if(G.durum==='dogru'||G.durum==='yanlis'||G.durum==='bitti'){if(j===S.a)c=' dogru';else if(sec===j)c=' yanlis'}if(G.ciftYanlis===j)c=' yanlis';if(G.durum==='soru'&&sec===j)c=' secili';
      return `<button class="yrSik${c}" data-sik="${j}" ${gizli||kilit||G.ciftYanlis===j?'disabled':''} ${gizli?'style="visibility:hidden"':''}><b>${'ABCD'[j]}</b><span>${esc(duz(t))}</span></button>`}).join('')}</div>
    ${G.seyirci?`<div class="yrSeyirci" aria-label="Sınıf anketi sonuçları">${S.o.map((t,j)=>G.gizli.includes(j)?'':`<div><i style="height:${G.seyirci[j]}%"></i><b>${G.seyirci[j]}%</b><small>${'ABCD'[j]}</small></div>`).join('')}</div>`:''}
    ${G.ciftAktif&&G.durum==='soru'?`<p class="kucuk yrNot">İkinci Hak açık: ${G.ciftYanlis!=null?'ilk cevabın yanlıştı, ikinci hakkını kullan.':'ilk cevabın yanlışsa bir hakkın daha olacak.'}</p>`:''}
    <div id="yrAlt">${G.durum==='soru'?`<button class="btn tam yrBuyuk" id="yrKilit" ${sec==null?'disabled':''}>🔒 Cevabımı kilitle</button>
      <div class="yrJokerler">${Object.entries(YR_JOKER).map(([k,[ad,ac]])=>`<button class="yrJoker" data-j="${k}" ${G.joker[k]&&!(k==='cift'&&G.ciftAktif)?'':'disabled'} title="${ac}" aria-label="${ad} jokeri: ${ac}">${ad}</button>`).join('')}</div>
      ${yrAltDugmeler(G)}`
     :G.durum==='bekle'?`<div class="yrBekle"><span class="nokta"></span><span class="nokta"></span><span class="nokta"></span><p>Cevabın kontrol ediliyor…</p></div>`
     :G.durum==='dogru'?`<div class="yrSonuc iyi"><b>Doğru cevap!</b><p class="kucuk">${esc(duz(S.c||''))}</p></div><button class="btn tam yrBuyuk" id="yrSonraki">${G.i===YR_N-1?'🏆 Ödülü al':'Sonraki soru · '+para(YR_ODUL[G.i+1])+' ›'}</button>${G.i<YR_N-1?yrAltDugmeler(G):''}`
     :`<div class="yrSonuc kotu"><b>${G.sureBitti?'Süre doldu!':'Yanlış cevap!'}</b><p class="kucuk">Doğrusu: <b>${'ABCD'[S.a]}) ${esc(duz(S.o[S.a]))}</b> · ${esc(duz(S.c||''))}</p><p class="kucuk soluk">📌 Bu soru <b>Yanlışlarım › Öğrenilecekler</b> bölümüne eklendi.</p></div><button class="btn tam yrBuyuk" id="yrBitir">Oyunu bitir · ${para(yrKazanc(G,true))} Oyun Parası</button>`}</div>
   </div><ol class="yrMerdiven" aria-label="Ödül basamakları">${ladder}</ol></div>`;
  $('#yrCik').onclick=()=>{yrTemizle();yrSesDur();git('yarisma',null,true)};
  $$('[data-sik]',e).forEach(b=>b.onclick=()=>{if(G.durum!=='soru')return;G.secim=+b.dataset.sik;kaydet();titret(15);yrTikSes();EKRAN.yarismaOyun.ciz(e)});
  $$('[data-j]',e).forEach(b=>b.onclick=()=>yrJoker(b.dataset.j,e));
  $('#yrKilit')&&($('#yrKilit').onclick=()=>yrKilitle(e));
  $('#yrCekil')&&($('#yrCekil').onclick=()=>onay('Yarışmadan çekilip '+para(yrSimdiki(G))+' Oyun Parası almak istiyor musun?',()=>yrBitir(yrSimdiki(G),true),'Çekil'));
  $('#yrBitirAl')&&($('#yrBitirAl').onclick=()=>onay(yrSimdiki(G)?'Oyunu burada bitirip '+para(yrSimdiki(G))+' Oyun Parası almak istiyor musun?':'Oyunu bitirmek istiyor musun? Henüz ödül kazanmadın.',()=>yrBitir(yrSimdiki(G),false,true),'Bitir'));
  $('#yrSonraki')&&($('#yrSonraki').onclick=()=>{if(G.i===YR_N-1){yrBitir(YR_ODUL[YR_N-1],false);return}G.i++;G.secim=null;G.gizli=[];G.seyirci=null;G.ciftAktif=false;G.ciftYanlis=null;G.sureBitti=false;G.durum='soru';G.bas=Date.now();kaydet(true);EKRAN.yarismaOyun.ciz(e);$('#ekran').scrollTop=0});
  $('#yrBitir')&&($('#yrBitir').onclick=()=>yrBitir(yrKazanc(G,true),false));
  // Süre sayacı
  if(G.durum==='soru'){const sure=YR_SURE(G.i);const guncel=()=>{if(mevcut!=='yarismaOyun'){yrTemizle();return}const k=Math.max(0,sure-Math.floor((Date.now()-G.bas)/1000));const el=$('#yrSaat');if(el){el.textContent=k;el.classList.toggle('az',k<=10)}
      if(k<=0){yrTemizle();G.sureBitti=true;G.secim=null;G.durum='yanlis';yrYanlisKaydet(G);kaydet(true);yrYanlisSes();titret(300);EKRAN.yarismaOyun.ciz(e)}};guncel();yrSaatZ=setInterval(guncel,500)}
  if(G.durum==='bekle'){const kalan=Math.max(300,G.bekleBitis-Date.now());yrBekleZ=setTimeout(()=>yrAcikla(e),kalan)}}};
// Yarışmada yanlış yapılan / süresi dolan soru “Öğrenilecekler”e eklenir
function yrYanlisKaydet(G){try{const S=G.sorular[G.i];if(!S||G._yk===G.i)return;G._yk=G.i;const anahtar=S.q;D.yanlis=D.yanlis||[];if(D.yanlis.some(w=>!w.ogrenildi&&w.anahtar===anahtar))return;
  const veri={t:'mc',q:S.h?S.q:esc(S.q),o:S.o.map(x=>S.h?x:esc(x)),a:S.a,c:S.h?(S.c||''):esc(S.c||''),sabit:1};const ders=S.k==='trk'?'tr':S.k==='geo'?'mat':S.k;
  D.yanlis.unshift({id:'y'+Date.now()+Math.floor(Math.random()*1e4),t:'mc',konu:S.konu&&KONU[S.konu]?S.konu:null,ders,kaynak:'yarisma',anahtar,veri,secim:G.ciftYanlis!=null?G.ciftYanlis:G.secim,tarih:Date.now(),kutu:0,vade:Date.now()+864e5,ogrenildi:false});if(D.yanlis.length>600)D.yanlis.length=600}catch(e){}}
function yrKilitle(e){const G=D.yarismaOyun;if(G.secim==null)return;yrTemizle();G.gecen=Date.now()-G.bas;G.durum='bekle';const sn=YR_BEKLE(G.i);G.bekleBitis=Date.now()+sn*1000;kaydet(true);yrGerilim(sn);titret(40);EKRAN.yarismaOyun.ciz(e)}
function yrAcikla(e){const G=D.yarismaOyun;if(!G||G.durum!=='bekle')return;const S=G.sorular[G.i];const Y=yrVeri();Y.gorulen[S.i]=(Y.gorulen[S.i]||0)+1;
  if(G.secim===S.a){G.durum='dogru';yrDogruSes();setTimeout(()=>{konfeti(G.i>=16?260:150);titret(60)},80);
    if(G.i===YR_JOKER_GERI&&!G.geriAlindi){const kul=Object.keys(G.joker).filter(k=>!G.joker[k]);if(kul.length){G.geriAlindi=true;kaydet(true);setTimeout(()=>{const p=modal(`<div class="yrUyari"><div class="kIkon">🎁</div><h2>1.000.000 TL Oyun Parası!</h2><p>Ödül olarak kullandığın jokerlerden birini geri alabilirsin. Hangisini istersin?</p></div><div class="izgara2">${kul.map(k=>`<button class="btn" data-geri="${k}">${YR_JOKER[k][0]}</button>`).join('')}</div>`);$$('[data-geri]',p).forEach(b=>b.onclick=()=>{G.joker[b.dataset.geri]=1;kaydet(true);modalKapat();toast(YR_JOKER[b.dataset.geri][0]+' jokeri geri verildi.')})},1200)}}
    if(YR_BARAJ.includes(G.i))setTimeout(()=>toast('Güvenli basamak geçildi: '+para(YR_ODUL[G.i])+' Oyun Parası artık güvende.'),900)}
  else if(G.ciftAktif&&G.ciftYanlis==null){G.ciftYanlis=G.secim;G.secim=null;G.durum='soru';G.bas=Date.now()-(G.gecen||0);yrSesDur();titret(120);toast('Yanlış! İkinci Hak sayesinde bir hakkın daha var.')}
  else{G.durum='yanlis';yrYanlisKaydet(G);yrYanlisSes();titret(300)}
  kaydet(true);if(mevcut==='yarismaOyun')EKRAN.yarismaOyun.ciz(e||$('#ekran'))}
function yrJoker(k,e){const G=D.yarismaOyun;if(!G||G.durum!=='soru'||!G.joker[k])return;const S=G.sorular[G.i];G.joker[k]=0;titret(25);
  if(k==='yari'){const yanl=karistir([0,1,2,3].filter(j=>j!==S.a&&j!==G.ciftYanlis&&!G.gizli.includes(j)));G.gizli=G.gizli.concat(yanl.slice(0,Math.max(0,yanl.length-1)).slice(0,2));if(G.gizli.includes(G.secim))G.secim=null}
  else if(k==='seyirci'){const zor=YR_ZOR(G.i);const acik=[0,1,2,3].filter(j=>!G.gizli.includes(j)&&j!==G.ciftYanlis);const tabanD={1:[60,82],2:[48,70],3:[34,56],4:[24,46]}[zor];
    let dog=tabanD[0]+Math.random()*(tabanD[1]-tabanD[0]);if(acik.length===2)dog=Math.min(92,dog+15);const p={};let kalan=100-dog;const dig=acik.filter(j=>j!==S.a);
    const w=dig.map(()=>.3+Math.random());const ws=w.reduce((a,b)=>a+b,0);dig.forEach((j,x)=>p[j]=kalan*w[x]/ws);p[S.a]=dog;
    // zor sorularda seyirci bazen yanılabilir
    if(zor===4&&dig.length&&Math.random()<.25){const j=dig[0];const t=p[j];p[j]=p[S.a];p[S.a]=t}
    const r={};let top=0;acik.forEach(j=>{r[j]=Math.round(p[j]);top+=r[j]});r[S.a]+=100-top;G.seyirci=r}
  else if(k==='cift'){G.ciftAktif=true;toast('İkinci Hak açıldı: ilk cevabın yanlışsa ikinci hakkın olacak.')}
  kaydet(true);EKRAN.yarismaOyun.ciz(e)}
function yrBitir(odul,cekildi,birakti){const G=D.yarismaOyun;yrTemizle();yrSesDur();const Y=yrVeri();const son=G.durum==='dogru'?G.i+1:G.i;
  Y.oyun=(Y.oyun||0)+1;Y.enIyi=Math.max(Y.enIyi||0,odul);Y.gecmis=Y.gecmis||[];Y.gecmis.unshift({t:Date.now(),odul,son,n:YR_N,cekildi:!!cekildi});if(Y.gecmis.length>50)Y.gecmis.length=50;
  D.yarismaOyun=null;kaydet(true);if(odul>=1000000||son===YR_N){konfeti(300);yrDogruSes()}
  modal(`<div class="yrUyari"><div class="kIkon">${son===YR_N?'🏆':odul?'🎉':'🙂'}</div><h2>${son===YR_N?'Büyük ödül!':cekildi?'Yarışmadan çekildin':birakti?'Oyunu bitirdin':'Oyun bitti'}</h2><p class="yrKazanc">${para(odul)} Oyun Parası</p><p class="kucuk soluk">${son}/${YR_N} soruyu doğru bildin. Ödüller kurgusaldır, eğlence amaçlıdır.</p></div><div class="izgara2"><button class="btn cizgi" id="yrLobi">Lobiye dön</button><button class="btn" id="yrYeni">Yeni oyun</button></div>`);
  $('#yrLobi').onclick=()=>{modalKapat();git('yarisma',null,true)};$('#yrYeni').onclick=()=>{modalKapat();git('yarisma',null,true);setTimeout(()=>$('#yrBasla')&&$('#yrBasla').click(),50)}}
