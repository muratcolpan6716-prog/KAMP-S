// ===== KAMPÜS — konu fethi motoru: soru üretimi, oturumlar, değerlendirme =====
'use strict';
// ---------- Cevap karşılaştırma (boşluk doldurma) ----------
function normal(s){return String(s||'').toLocaleLowerCase('tr').replace(/[’'`´]/g,'').replace(/[çğıöşüâîû]/g,c=>({'ç':'c','ğ':'g','ı':'i','ö':'o','ş':'s','ü':'u','â':'a','î':'i','û':'u'}[c])).replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim()}
function mesafe(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,i)=>i);for(let i=1;i<=m;i++){const q=[i];for(let j=1;j<=n;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=q}return p[n]}
function cevapUyar(yaz,b){const y=normal(yaz);if(!y)return false;const ys=y.replace(/ /g,'');
  return [b.c,...b.alt].some(c=>{const n=normal(c),ns=n.replace(/ /g,'');if(y===n||ys===ns)return true;const tol=ns.length>=9?2:ns.length>=5?1:0;return mesafe(ys,ns)<=tol})}
const bosluk=b=>b.on+'<span class="bosYer">……</span>'+b.son;
const tamCumle=b=>b.on+'<b>'+esc(b.c)+'</b>'+b.son;
const yanlisCumle=(b,w)=>b.on+w+b.son;
const duz=s=>String(s).replace(/<[^>]+>/g,'');

// ---------- Görülme takibi (aynı soruların sık tekrarını önler) ----------
function gor(id){if(Array.isArray(id)){id.forEach(gor);return}D.gorulen[id]=Date.now()}
function enAzGorulen(L,n){return karistir(L).sort((a,b)=>(D.gorulen[a.id]||0)-(D.gorulen[b.id]||0)).slice(0,n)}

// ---------- Bilgi bankasından öğe üretimi ----------
function dyOge(b){const dogru=Math.random()<.5||!b.y.length;const w=dogru?null:karistir(b.y)[0];return {t:'dy',f:b.id,k:b.k,s:dogru?b.on+b.c+b.son:yanlisCumle(b,w),dogru,duz:b.on+b.c+b.son}}
function bosOge(b){return {t:'bos',f:b.id,k:b.k,on:b.on,son:b.son,c:b.c,alt:b.alt,s:karistir([b.c,...karistir(b.y).slice(0,2)])}}
function kartOge(b){return {t:'kart',f:b.id,k:b.k,on:b.on,son:b.son,c:b.c,y:(b.y||[]).slice(0,3)}}
function surGrubu(L){return {t:'sur',k:L[0].k,grup:L.map(b=>({f:b.id,on:b.on,son:b.son,c:b.c})),havuz:karistir(L.map(b=>b.c))}}
function benzersizCevap(L,n){const out=[],gorulen=new Set();for(const b of L){const k=normal(b.c);if(gorulen.has(k))continue;gorulen.add(k);out.push(b);if(out.length>=n)break}return out}
// Üretilen 5 seçenekli sorular
function mcGen(q,o,a,c,sv,f){return {t:'mc',id:'g'+hash(q+o.join('|')),q,o,a,c,sv,kay:'gen',f}}
let KUL=new Set(),KULSAY={};
function secBilgi(L,n){const say=id=>KULSAY[id]||0;const c=karistir(L.filter(b=>b.y.length)).sort((a,b)=>say(a.id)-say(b.id)||(D.gorulen[a.id]||0)-(D.gorulen[b.id]||0));const sec=c.slice(0,n);sec.forEach(b=>{KUL.add(b.id);KULSAY[b.id]=say(b.id)+1});return karistir(sec)}
function g1Bosluk(b,L){const sayi=/\d/.test(b.c);const digerC=karistir(L.filter(x=>normal(x.c)!==normal(b.c)&&/\d/.test(x.c)===sayi).map(x=>x.c));let ops=[b.c,...karistir(b.y)];for(const c of digerC){if(ops.length>=5)break;if(!ops.some(o=>normal(o)===normal(c)))ops.push(c)}
  if(ops.length<5)return null;ops=ops.slice(0,5);const s=karistir(ops);
  return mcGen('Aşağıdaki cümlede boş bırakılan yere hangisi getirilmelidir?<div class="oncul">'+bosluk(b)+'</div>',s,s.indexOf(b.c),'Doğrusu: '+duz(tamCumle(b)),5,[b.id])}
function satirMetin(x){return x.dogru?x.b.on+x.b.c+x.b.son:yanlisCumle(x.b,x.w)}
function duzeltme(x){return x.dogru?'Doğru.':'Yanlış: “'+x.w+'” değil, “'+x.b.c+'” olmalı.'}
function g4Dogru(L,ters){ // ters=false: hangisi doğru (1 doğru 4 yanlış) · ters=true: hangisi yanlış (4 doğru 1 yanlış)
  const sec=secBilgi(L,5);if(sec.length<5)return null;
  const satirlar=sec.map((b,i)=>{const dogru=ters?(i!==0):(i===0);return {dogru,b,w:dogru?null:karistir(b.y)[0]}});
  const sira=karistir(satirlar);const a=sira.findIndex(x=>ters?!x.dogru:x.dogru);
  return mcGen(ters?'Aşağıdaki bilgilerden hangisi <u>yanlıştır</u>?':'Aşağıdaki bilgilerden hangisi doğrudur?',sira.map(satirMetin),a,sira.map((x,i)=>`${HARF[i]}) ${duzeltme(x)}`).join('<br>'),ters?7:6,sec.map(b=>b.id))}
const ROMEN=['I','II','III','IV','V'];
function kombAd(idx,n){if(idx.length===1)return 'Yalnız '+ROMEN[idx[0]];if(idx.length===2)return ROMEN[idx[0]]+' ve '+ROMEN[idx[1]];return idx.slice(0,-1).map(i=>ROMEN[i]).join(', ')+' ve '+ROMEN[idx[idx.length-1]]}
function oncullu(L,n,yanlisSor){ // n öncül; yanlisSor: “hangileri yanlıştır”
  const sec=secBilgi(L,n);if(sec.length<n)return null;
  let durum=sec.map(()=>Math.random()<.5);const hedef=yanlisSor?durum.map(d=>!d):durum;
  if(!hedef.some(x=>x)){const r=Math.floor(Math.random()*n);durum[r]=!durum[r]}
  if(hedef.every(x=>x)&&n>=4){const r=Math.floor(Math.random()*n);durum[r]=!durum[r]}
  const satirlar=sec.map((b,i)=>({b,dogru:durum[i],w:durum[i]?null:karistir(b.y)[0]}));
  const metin=satirlar.map((x,i)=>`<b>${ROMEN[i]}.</b> ${satirMetin(x)}`).join('<br>');
  const dogruIdx=satirlar.map((x,i)=>(yanlisSor?!x.dogru:x.dogru)?i:-1).filter(i=>i>=0);const dogruAd=kombAd(dogruIdx,n);
  const tum=[];for(let m=1;m<(1<<n);m++){const idx=[];for(let i=0;i<n;i++)if(m&(1<<i))idx.push(i);tum.push(idx)}
  const yakin=karistir(tum.filter(x=>kombAd(x,n)!==dogruAd)).sort((a,b)=>Math.abs(a.length-dogruIdx.length)-Math.abs(b.length-dogruIdx.length)).slice(0,4);
  const ops=[dogruIdx,...yakin].sort((a,b)=>a.length-b.length||a.join().localeCompare(b.join()));const o=ops.map(x=>kombAd(x,n));
  return mcGen(metin+'<br><br>Yukarıdaki bilgilerden hangileri '+(yanlisSor?'<u>yanlıştır</u>':'doğrudur')+'?',o,o.indexOf(dogruAd),satirlar.map((x,i)=>`${ROMEN[i]}. ${duzeltme(x)}`).join('<br>'),n>=5?10:n===4?9:7,sec.map(b=>b.id))}
function sayma(L,n){ // “kaç tanesi doğrudur”
  const sec=secBilgi(L,n);if(sec.length<n)return null;let durum=sec.map(()=>Math.random()<.5);if(!durum.some(x=>x))durum[0]=true;
  const satirlar=sec.map((b,i)=>({b,dogru:durum[i],w:durum[i]?null:karistir(b.y)[0]}));const say=durum.filter(Boolean).length;
  const o=[];for(let i=1;i<=n;i++)o.push(String(i));while(o.length<5)o.unshift('0');
  return mcGen(satirlar.map((x,i)=>`• ${satirMetin(x)}`).join('<br>')+'<br><br>Yukarıdaki bilgilerden <u>kaç tanesi</u> doğrudur?',o.slice(0,5),o.slice(0,5).indexOf(String(say)),satirlar.map(x=>'• '+duzeltme(x)).join('<br>'),10,sec.map(b=>b.id))}
// Kronoloji: tarih içeren bilgiler, yılları gizlenerek sıralatılır
const YIL_RE=/\b(1[0-9]{3}|[3-9][0-9]{2})\b/g;
function yilBilgi(b){const tam=b.on+b.c+b.son;const m=tam.match(YIL_RE);if(!m||m.length!==1)return null;if(/MÖ|M\.Ö\.|yüzyıl|XV|XVI/.test(tam))return null;return {b,yil:+m[0],metin:tam.replace(YIL_RE,'……')}}
function kronoloji(L,n){let aday=karistir(L.map(yilBilgi).filter(Boolean)).filter(x=>!KUL.has(x.b.id));const sec=[];const yillar=new Set();
  for(const x of aday.sort((a,b)=>(D.gorulen[a.b.id]||0)-(D.gorulen[b.b.id]||0))){if(yillar.has(x.yil))continue;sec.push(x);yillar.add(x.yil);if(sec.length>=n)break}
  if(sec.length<n)return null;sec.forEach(x=>{KUL.add(x.b.id);KULSAY[x.b.id]=(KULSAY[x.b.id]||0)+1});
  const dogruSira=sec.map((x,i)=>i).sort((a,b)=>sec[a].yil-sec[b].yil);const ad=s=>s.map(i=>ROMEN[i]).join(' - ');const dogru=ad(dogruSira);
  const set=new Set([dogru]);let deneme=0;while(set.size<5&&deneme<200){deneme++;const s=dogruSira.slice();const i=Math.floor(Math.random()*n),j=Math.floor(Math.random()*n);[s[i],s[j]]=[s[j],s[i]];if(Math.random()<.5){const k=Math.floor(Math.random()*n),l=Math.floor(Math.random()*n);[s[k],s[l]]=[s[l],s[k]]}set.add(ad(s))}
  if(set.size<5)return null;const o=[...set].sort();
  return mcGen(sec.map((x,i)=>`<b>${ROMEN[i]}.</b> ${x.metin}`).join('<br>')+'<br><br>Yukarıdaki gelişmelerin <u>yaşanış sırası</u> aşağıdakilerin hangisinde doğru verilmiştir?',o,o.indexOf(dogru),'Doğru sıra: '+dogruSira.map(i=>ROMEN[i]+' ('+sec[i].yil+')').join(' → '),n>=5?10:9,sec.map(x=>x.b.id))}
// El yazımı sorular (şıkları karıştırılır; öncüllü/kronoloji şıkları sabit kalır)
function sabitSira(o){return o.some(x=>/^(Yalnız [IV]+$|[IV]+ ve [IV]+$|[IV]+, [IV]+ ve [IV]+$|[IV]+( - [IV]+)+$)/.test(String(x).trim()))}
function soruHazirla(q){if(q.gen||sabitSira(q.o))return {...q};const idx=karistir([0,1,2,3,4]);return {...q,o:idx.map(i=>q.o[i]),a:idx.indexOf(q.a)}}
function elSec(k,n,svMin,svMax){const L=HAVUZ.filter(q=>q.k===k&&q.sv>=svMin&&q.sv<=svMax);
  // Önce kazanıma göre yeniden yazılmış sorular; eski sorular yalnızca eksik kalırsa kullanılır
  const yeni=enAzGorulen(L.filter(q=>q.yeni),n);const eski=yeni.length<n?enAzGorulen(L.filter(q=>!q.yeni),n-yeni.length):[];return yeni.concat(eski).map(soruHazirla)}
function uretVar(fn,adet,dene){const out=[];let t=0;while(out.length<adet&&t<adet*6){t++;const q=fn();if(q&&!out.some(x=>x.q===q.q))out.push(q)}return out}
function testSet(k,plan){ // plan: {el:[n,svMin,svMax], uretim:[[fonksiyon,adet],...]}
  KUL=new Set();KULSAY={};const L=BILGI[k]||[];const out=[];
  if(plan.el)out.push(...elSec(k,plan.el[0],plan.el[1],plan.el[2]));
  plan.uretim.forEach(([fn,adet])=>out.push(...uretVar(()=>fn(L),adet)));
  if(plan.gen&&window.GEN&&matGenler(k).length)out.push(...genSet(k,plan.gen,plan.zor||0));
  const hedef=plan.toplam;let t=0;while(out.length<hedef&&t<80){t++;const q=[()=>oncullu(L,4),()=>g4Dogru(L,true),()=>sayma(L,4),()=>oncullu(L,5,true)][t%4]();if(q&&!out.some(x=>x.q===q.q))out.push(q)}
  return karistir(out).slice(0,hedef)}
const KOMANDO_PLAN={toplam:25,el:[8,4,7],uretim:[[L=>g4Dogru(L,true),4],[L=>oncullu(L,4),5],[L=>kronoloji(L,4),3],[L=>sayma(L,4),3],[L=>oncullu(L,4,true),2]]};
const BORDO_PLAN={toplam:35,el:[10,8,10],uretim:[[L=>oncullu(L,5),7],[L=>oncullu(L,5,true),5],[L=>sayma(L,5),5],[L=>kronoloji(L,5),5],[L=>g4Dogru(L,true),3]]};
const MAT_KOMANDO={toplam:25,el:[8,4,7],gen:12,uretim:[[L=>g4Dogru(L,true),2],[L=>oncullu(L,4),3]]};
const MAT_BORDO={toplam:35,el:[10,8,10],gen:18,zor:2,uretim:[[L=>oncullu(L,5),4],[L=>oncullu(L,5,true),3]]};
// Üreticisi olan sözel/fen konularında testlere üretilmiş sorular da katılır
function genPlan(plan,k,n){return window.GEN&&matGenler(k).length?Object.assign({},plan,{gen:n}):plan}
function matKonu(k){return KONU[k]&&KONU[k].ders==='mat'}
// Matematik ve fen üreticileri
function matGenler(k){const L=GEN.byKonu(k).slice();((window.MAT_GEN||{})[k]||[]).forEach(e=>L.push(...GEN.byKonu(e)));return L}
function genSet(k,n,zorMin){const gens=window.GEN?matGenler(k):[];const out=[];let t=0;while(out.length<n&&gens.length&&t<n*40){t++;const g=gens[Math.floor(Math.random()*gens.length)];const q=GEN.make(g.n);if(!q)continue;if(zorMin&&(q.z||1)<zorMin&&t<n*8)continue;if(out.some(x=>x.q===q.q))continue;out.push(Object.assign(q,{k,t:'mc',d:(KONU[k]||{ders:'mat'}).ders,kay:'gen',id:'u'+hash(q.q+q.o.join('|'))}))}return out}

// ---------- Konu durumu ----------
const ESIKLER={pratik:70,dy:70,sur:70,kart:100,komando:70,isinma:70,bordo:80};
const ESKI_ASAMA={temel:'dy',kar:'dy',bos:'dy'};
function konuDurum(k){const akis=konuAkis(k);let s=D.konu[k];if(!s||!s.asama){s=D.konu[k]=Object.assign({asama:ASAMALAR[akis]?ASAMALAR[akis][0]:'yok',tur:1,deneme:{},en:{},d:0,y:0},s||{})}
  if(ESKI_ASAMA[s.asama])s.asama=ESKI_ASAMA[s.asama];
  if(akis!=='yok'&&!ASAMALAR[akis].includes(s.asama))s.asama=ASAMALAR[akis][0];return s}
function asamaSira(k){const a=ASAMALAR[konuAkis(k)]||[];return a.indexOf(konuDurum(k).asama)}
function konuIlerleme(k){const a=ASAMALAR[konuAkis(k)];if(!a)return 0;const s=konuDurum(k);if(s.asama==='tamam')return 1;return Math.min(.99,a.indexOf(s.asama)/(a.length-1))}
function siradakiIs(k){const s=konuDurum(k);return ASAMA_AD[s.asama]||''}

// ---------- Oturum başlatma ----------
const OTURUM_AD={dy:'Doğru-Yanlış',sur:'Sürükle-Bırak',kart:'Kart Çevirme',komando:'Başarı Testi',bordo:'Üst Düzey Test',isinma:'Isınma Testi',pratik:'Sınırsız Pratik',yanlis:'Yanlış Tekrarı',bos:'Boşluk Doldurma'};
const ADET={dy:20,sur:15,kart:30};
function turBilgileri(k,tur){const s=konuDurum(k);const L=BILGI[k]||[];s.fakt=s.fakt||{};const ids=new Set(L.map(b=>b.id));
  const kayit=s.fakt[tur];if(kayit&&kayit.tur===(s.deneme[tur]||0)&&kayit.ids.every(id=>ids.has(id)))return kayit.ids;
  // diğer etkinliklerde bu turda kullanılan bilgiler bu etkinliğe verilmez
  const diger=new Set();['dy','sur','kart'].filter(x=>x!==tur).forEach(x=>(s.fakt[x]&&s.fakt[x].ids||[]).forEach(id=>diger.add(id)));
  const sira=karistir(L).sort((a,b)=>(D.gorulen[a.id]||0)-(D.gorulen[b.id]||0));const n=ADET[tur];const out=[];
  const uygun=(b)=>tur!=='sur'||!out.some(x=>normal(x.c)===normal(b.c));
  for(const b of sira){if(out.length>=n)break;if(!diger.has(b.id)&&uygun(b))out.push(b)}
  for(const b of sira){if(out.length>=n)break;if(!out.includes(b)&&uygun(b))out.push(b)}
  s.fakt[tur]={tur:s.deneme[tur]||0,ids:out.map(b=>b.id)};return s.fakt[tur].ids}
function bilgiIdle(k,ids){const M={};(BILGI[k]||[]).forEach(b=>M[b.id]=b);return ids.map(i=>M[i]).filter(Boolean)}
function yoneticiMi(){return D.rol==='admin'&&!D.ogrenciGibi}
function oturumBaslat(tur,k){let ogeler=[];const A=ASAMALAR[konuAkis(k)]||[];
  if(!yoneticiMi()&&A.includes(tur)&&A.indexOf(tur)>asamaSira(k)){toast('🔒 Bu aşama henüz kilitli. Önce '+ASAMA_AD[konuDurum(k).asama]+' aşamasını geç.');return}
  if(tur==='dy')ogeler=karistir(bilgiIdle(k,turBilgileri(k,'dy'))).map(dyOge);
  else if(tur==='kart')ogeler=karistir(bilgiIdle(k,turBilgileri(k,'kart'))).map(kartOge);
  else if(tur==='sur'){const sec=karistir(bilgiIdle(k,turBilgileri(k,'sur')));for(let i=0;i+5<=sec.length;i+=5)ogeler.push(surGrubu(sec.slice(i,i+5)))}
  else if(tur==='komando')ogeler=konuAkis(k)==='uretec'?genSet(k,25,2):testSet(k,matKonu(k)?MAT_KOMANDO:genPlan(KOMANDO_PLAN,k,6));
  else if(tur==='bordo')ogeler=konuAkis(k)==='uretec'?genSet(k,35,2):testSet(k,matKonu(k)?MAT_BORDO:genPlan(BORDO_PLAN,k,8));
  else if(tur==='isinma')ogeler=genSet(k,15,0);
  else if(tur==='pratik')ogeler=genSet(k,20,0);
  if(!ogeler.length){toast('Bu bölüm için içerik hazırlanıyor.');return}
  ogeler.forEach(o=>{if(o.id)gor(o.id);if(o.f)gor(o.f);if(o.grup)o.grup.forEach(g=>gor(g.f))});
  D.sonKonu=k;D.oturum={id:Date.now(),tur,konu:k,ogeler,cevap:ogeler.map(()=>null),i:0,bas:Date.now()};kaydet(true);git('oturum')}
function yanlisOturumu(){const simdi=Date.now();let L=D.yanlis.filter(w=>!w.ogrenildi&&(w.vade||0)<=simdi);if(!L.length)L=D.yanlis.filter(w=>!w.ogrenildi);L=L.slice(0,12);
  if(!L.length){toast('Tekrar edilecek yanlışın yok. Harika! 🎉');return}
  const ogeler=L.map(w=>{let o=JSON.parse(JSON.stringify(w.veri));if(o.t==='mc')o=soruHazirla(o);if(o.t==='dy'){const b=(BILGI[w.konu]||[]).find(x=>x.id===o.f);if(b)o=dyOge(b)}if(o.t==='bos'){const b=(BILGI[w.konu]||[]).find(x=>x.id===o.f);if(b)o=bosOge(b);else if(!o.s)o.s=[o.c]}o._yid=w.id;return o});
  D.oturum={id:Date.now(),tur:'yanlis',konu:null,ogeler,cevap:ogeler.map(()=>null),i:0,bas:Date.now()};kaydet(true);git('oturum')}
function ogePuan(o){return o.t==='sur'?o.grup.length:1}
function ogeDogruSayisi(o,c){if(c==null)return 0;if(o.t==='sur')return o.grup.filter((g,i)=>c[i]===g.c).length;if(o.t==='kart')return c?1:0;return c.ok?1:0}

// ---------- Oturumu bitirme ve değerlendirme ----------
function yanlisEkle(o,k,secim){if(D.oturum&&D.oturum.tur==='yanlis')return;const anahtar=o.t==='mc'?o.q:(o.f||'')+o.t;
  if(D.yanlis.some(w=>!w.ogrenildi&&w.anahtar===anahtar))return;
  const veri=JSON.parse(JSON.stringify(o));D.yanlis.unshift({id:'y'+Date.now()+Math.floor(Math.random()*1e4),t:o.t,konu:k,anahtar,veri,secim,tarih:Date.now(),kutu:0,vade:Date.now()+864e5,ogrenildi:false});if(D.yanlis.length>600)D.yanlis.length=600}
function oturumBitir(){const O=D.oturum;if(!O)return;const log=bugunLog();let d=0,top=0;
  O.ogeler.forEach((o,i)=>{const c=O.cevap[i];const p=ogePuan(o);const dd=ogeDogruSayisi(o,c);top+=p;d+=dd;
    if(o.id)gor(o.id);if(o.f)gor(o.f);if(o.grup)o.grup.forEach(g=>gor(g.f));
    if(o.t!=='kart'){log.soru+=p;log.dogru+=dd}
    const k=o.k||O.konu;if(k&&D.konu[k]&&o.t!=='kart'){D.konu[k].d+=dd;D.konu[k].y+=p-dd}
    if(O.tur==='yanlis'){const w=D.yanlis.find(x=>x.id===o._yid);if(w){if(dd===p){w.kutu++;w.vade=Date.now()+[3,7,14][Math.min(w.kutu-1,2)]*864e5;if(w.kutu>=2){w.ogrenildi=true;w.ogrenmeT=Date.now()}}else{w.kutu=0;w.vade=Date.now()+864e5}}}
    else if(o.t==='sur'){o.grup.forEach((g,j)=>{if(c&&c[j]!==g.c){const b=(BILGI[k]||[]).find(x=>x.id===g.f);if(b)yanlisEkle(dyOge(Object.assign({},b,{y:[]})),k,c[j])}})}
    else if(o.t!=='kart'&&dd<p)yanlisEkle(o,k,c&&c.v)});
  const yuzde=top?Math.round(d/top*100):0;const sure=Math.round((Date.now()-O.bas)/1000);const esik=ESIKLER[O.tur]||70;
  log.test++;log.dk+=Math.min(150,Math.round(sure/60));
  const sonuc={id:O.id,tarih:Date.now(),tur:O.tur,konu:O.konu,d,top,yuzde,esik,sureSn:sure,gecti:yuzde>=esik,ogeler:O.ogeler,cevap:O.cevap};
  if(O.konu&&O.tur!=='yanlis'){const s=konuDurum(O.konu);s.deneme[O.tur]=(s.deneme[O.tur]||0)+1;s.en[O.tur]=Math.max(s.en[O.tur]||0,yuzde);s.son=Date.now();
    if(O.tur===s.asama&&sonuc.gecti){const a=ASAMALAR[konuAkis(O.konu)];s.asama=a[a.indexOf(s.asama)+1];sonuc.yeniAsama=s.asama;if(s.asama==='tamam'){s.tamamT=Date.now();sonuc.fetih=true}}
    planIsaretle(O.konu)}
  D.testler.unshift({id:O.id,tarih:Date.now(),tur:O.tur,konu:O.konu,d,top,yuzde,sureSn:sure});if(D.testler.length>400)D.testler.length=400;
  D.oturum=null;seriGuncelle();kaydet(true);window._sonOturum=sonuc;git('sonuc');
  if(sonuc.fetih){setTimeout(()=>{konfeti(260);ses('kutlama');titret(80)},300);setTimeout(seviyeKontrol,1800)}
  else if(sonuc.yeniAsama){ses('kutlama')}else if(sonuc.gecti)ses('kutlama');else ses('bitti')}
