// ===== KAMPÜS — haftalık plan, tahmini puan ve hedef dönütleri =====
'use strict';
function haftaBasi(d){const x=new Date(d||Date.now());x.setHours(0,0,0,0);const g=(x.getDay()+6)%7;x.setDate(x.getDate()-g);return gun(x)}
function bugunIdx(){return (new Date().getDay()+6)%7} // 0 = Pazartesi
// D.musait anahtarları: 0=Pazartesi … 6=Pazar
function yaziliCarpan(d){const y=yaklasanYazililar().find(x=>x.ders===d);if(!y)return 1;const g=(new Date(y.tarih)-new Date(gun()))/864e5;return g<=7?4:g<=14?3:g<=30?2:1}
function dersAgirlik(){if(okulModu()){const w={};kapsamDersler().forEach(d=>{const n=d.konular.filter(k=>kapsamda(k[0])).length;w[d.id]=Math.max(2,n)*yaziliCarpan(d.id)});return w}const p=D.profil;const pt=PUAN_TURLERI[puanTuru()]||PUAN_TURLERI.SAY;const s=p.sinif;
  let tyt=1,ayt=0;if(puanTuru()!=='TYT'){if(s==='9'){tyt=.9;ayt=.1}else if(s==='10'){tyt=.8;ayt=.2}else if(s==='11'){tyt=.6;ayt=.4}else{tyt=.45;ayt=.55}}
  const w={};Object.entries(TYT_AGIRLIK).forEach(([d,v])=>w[d]=(w[d]||0)+v*tyt);Object.entries(pt.ayt).forEach(([d,v])=>w[d]=(w[d]||0)+v*ayt);
  kapsamDersler().forEach(d=>{if(!w[d.id])w[d.id]=3});Object.keys(w).forEach(d=>{if(!DERS[d]||!kapsamDersler().includes(DERS[d]))delete w[d]});return w}
function dersSiradakiKonular(d){const s=D.profil.sinif;const sn=s==='Mezun'?12:+s||12;
  return DERS[d].konular.map(k=>k[0]).filter(kapsamda).filter(k=>konuDurum(k).asama!=='tamam')
   .map(k=>{const K=KONU[k],st=konuDurum(k);let p=0;const akis=konuAkis(k);
     if(akis!=='yok'&&(st.asama!==ASAMALAR[akis][0]||Object.keys(st.parca||{}).length))p-=100; // başlamış konu önce
     if(okulModu()&&yaklasanYazililar().some(y=>(y.konular||[]).includes(k)))p-=200; // yaklaşan yazılının konuları öne
     const bas=Object.values(st.deneme||{}).reduce((a,b)=>a+b,0);if(bas>=3&&akis!=='yok')p-=40; // zorlanılan konu: telafi
     p+=Math.abs(K.sinif-Math.min(sn,K.sinif))*3+(K.sinif>sn?30:0); // öğrencinin sınıfını aşanlar sona
     if(akis==='yok')p+=8;return {k,p}}).sort((a,b)=>a.p-b.p).map(x=>x.k)}
function blokIs(k){const akis=konuAkis(k);if(akis==='yok')return {tur:'kitap',is:'Ders kitabından konuyu çalış, özet çıkar, MEB/OGM kazanım testi çöz'};return {tur:'konu',is:siradakiIs(k)}}
// Günlük ders sınırı: hafta içi en fazla 2, hafta sonu en fazla 3 ders (deneme de bir ders sayılır)
const GUN_AD=['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar'];
const GUN_DERS_SINIR=g=>g>=5?3:2;
function planOlustur(eskiPlan,basGun){basGun=basGun||0;const hafta=haftaBasi();const w=dersAgirlik();const dersler=Object.keys(w);const top=dersler.reduce((a,d)=>a+w[d],0)||1;
  const kredi={};dersler.forEach(d=>kredi[d]=0);const kuyruk={};dersler.forEach(d=>kuyruk[d]=dersSiradakiKonular(d));const kullan={};
  const bloklar=[];const p=D.profil;const denemeAyi=(p.sinif==='12'||p.sinif==='Mezun');let id=0;const yeniId=()=>'p'+Date.now().toString(36)+(id++);
  const ozel=D.planModu==='ozel'&&D.ozelPlan;
  const telafi=eskiPlan?eskiPlan.bloklar.filter(b=>!b.ok&&b.tur!=='yanlis'&&b.tur!=='deneme'&&b.konu&&b.ders&&dersler.includes(b.ders)&&konuDurum(b.konu).asama!=='tamam').slice(0,4):[];
  const konuSec=d=>{const q=kuyruk[d]||[];let k=null;if(q.length){k=q[0];kullan[k]=(kullan[k]||0)+1;if(kullan[k]>=2){q.push(q.shift());kullan[k]=0}}return k};
  for(let g=basGun;g<7;g++){const m=D.musait[g]||{dk:0};let [sa,dd]=(m.bas||'17:00').split(':').map(Number);let dak=sa*60+dd;
    const saat=()=>String(Math.floor(dak/60)%24).padStart(2,'0')+':'+String(dak%60).padStart(2,'0');
    const ekle=(o)=>{bloklar.push(Object.assign({id:yeniId(),gun:g,bas:saat(),ok:false},o));dak+=o.dk+10};
    // dersin süresini 40 dakikalık bloklara böl (aralarda 10 dk mola)
    const dersCalis=(d,sure,telList)=>{if(sure<20)return;const n=Math.max(1,Math.round(sure/45));const uz=Math.round(sure/n/5)*5;const T=(telList||[]).slice();const gorulenK=new Set();
      for(let i=0;i<n;i++){const dk_=i===n-1?sure-uz*(n-1):uz;const t=T.shift();const k=t?t.konu:konuSec(d);const bi=k?blokIs(k):{tur:'kitap',is:'Genel tekrar ve soru çözümü'};if(k&&gorulenK.has(k))bi.is='Devam: aynı konunun bir sonraki aşaması';gorulenK.add(k);ekle(Object.assign({dk:dk_,tur:bi.tur,ders:d,konu:k,is:bi.is},t?{tel:1}:{}))}};
    if(ozel){const satirlar=(D.ozelPlan[g]||[]).filter(r=>r.ders&&(DERS[r.ders]||r.ders==='deneme')&&+r.dk>=20);
      satirlar.forEach(r=>{if(r.ders==='deneme'){const sure=Math.min(+r.dk,180);ekle({dk:sure,tur:'deneme',ders:null,konu:null,is:'Deneme sınavı çöz, sonra netlerini “Deneme Netlerim”e gir'})}else {const ti=telafi.findIndex(t=>t.ders===r.ders);dersCalis(r.ders,+r.dk,ti<0?[]:telafi.splice(ti,1))}});continue}
    let dk=+m.dk||0;if(dk<25)continue;let sinir=GUN_DERS_SINIR(g);
    if(!okulModu()&&denemeAyi&&g===5&&dk>=200&&puanTuru()!=='DİL'){const ayt=puanTuru()!=='TYT'&&(new Date(hafta).getDate()%2===0);const sure=ayt?180:165;
      ekle({dk:sure,tur:'deneme',ders:null,konu:null,is:(ayt?'AYT':'TYT')+' denemesi çöz (MEB/MEBİ), sonra netlerini “Deneme Netlerim”e gir'});dk-=sure;sinir--}
    const yanlisVar=D.yanlis.some(x=>!x.ogrenildi);const yanlisDk=yanlisVar&&dk>=90?20:0;dk-=yanlisDk;
    // günün derslerini seç: önce telafisi olan ders, sonra ağırlığa göre kredi sırası
    const secilen=[];const gunTel=telafi.splice(0,1);gunTel.forEach(t=>{if(secilen.length<sinir&&!secilen.includes(t.ders))secilen.push(t.ders)});
    dersler.forEach(d=>kredi[d]+=w[d]*(sinir));
    while(secilen.length<Math.min(sinir,dersler.length)&&dk>=25*(secilen.length+1)){const ad=dersler.filter(d=>!secilen.includes(d));const sec=ad.reduce((a,d)=>kredi[d]>kredi[a]?d:a,ad[0]);secilen.push(sec)}
    secilen.forEach(d=>kredi[d]-=top);
    // süreyi derslerin ağırlığına göre paylaştır (en az 30 dk)
    const tw=secilen.reduce((a,d)=>a+w[d],0)||1;let kalanDk=dk;
    let kalanW=tw;secilen.forEach((d,i)=>{const sonra=secilen.length-1-i;let pay=i===secilen.length-1?kalanDk:Math.round(kalanDk*w[d]/kalanW/10)*10;pay=Math.max(30,Math.min(pay,kalanDk-30*sonra));kalanDk-=pay;kalanW-=w[d];dersCalis(d,pay,gunTel.filter(t=>t.ders===d))});
    if(yanlisDk)ekle({dk:20,tur:'yanlis',ders:null,konu:null,is:'Yanlışlarını tekrar et'})}
  return {hafta,olustur:Date.now(),bloklar,mod:ozel?'ozel':'otomatik'}}
function ozelPlanUyari(){const U=[];if(!D.ozelPlan)return U;const w=dersAgirlik();const say={};let topDk=0;
  for(let g=0;g<7;g++){const L=(D.ozelPlan[g]||[]).filter(r=>r.ders);const ds=new Set(L.map(r=>r.ders));const dk=L.reduce((a,r)=>a+(+r.dk||0),0);topDk+=dk;L.forEach(r=>say[r.ders]=(say[r.ders]||0)+(+r.dk||0));
    if(ds.size>GUN_DERS_SINIR(g))U.push(`⚠️ <b>${GUN_AD[g]}</b> günü ${ds.size} ders var. ${g>=5?'Hafta sonu en fazla 3':'Okul günlerinde en fazla 2'} ders önerilir; çok fazla ders konuların karışmasına yol açar.`);
    if(g<5&&dk>180)U.push(`⏱️ <b>${GUN_AD[g]}</b>: ${dk} dakika okul günü için çok yüksek. 120 dakika civarı sürdürülebilir bir süredir.`);
    if(g>=5&&dk>420)U.push(`⏱️ <b>${GUN_AD[g]}</b>: ${dk} dakika yorucu olabilir. Uzun çalışmayı molalarla böl; 300 dakika iyi bir üst sınırdır.`);
    L.forEach(r=>{if(r.ders!=='deneme'&&+r.dk>0&&+r.dk<30)U.push(`🔹 <b>${GUN_AD[g]}</b> günündeki ${esc(DERS[r.ders]?DERS[r.ders].ad:'')} süresi kısa. Bir derse en az 30-40 dakika ayırmak verimi artırır.`)})}
  const onemli=Object.entries(w).sort((a,b)=>b[1]-a[1]).slice(0,4).map(x=>x[0]);onemli.forEach(d=>{if(!say[d])U.push(`📌 <b>${esc(DERS[d].ad)}</b> planında hiç yok. Bu ders hedefin için ağırlığı yüksek derslerden; haftada en az 2 gün ekle.`)});
  if(topDk&&topDk<420)U.push('📉 Haftalık toplam süre 7 saatin altında. Hedefine ulaşmak için hafta içi 2, hafta sonu 5 saat önerilir.');
  if(!U.length&&topDk)U.push('✅ Planın dengeli görünüyor. Plana uyumunu her hafta “Plan” ekranından takip et.');
  return U}
function planGuncel(zorla){const h=haftaBasi();if(!zorla&&D.plan&&D.plan.hafta===h)return;
  const eski=D.plan;if(eski&&eski.hafta!==h){const t=eski.bloklar.length,ok=eski.bloklar.filter(b=>b.ok).length;D.planGecmis.unshift({hafta:eski.hafta,yuzde:t?Math.round(ok/t*100):0,t,ok});if(D.planGecmis.length>60)D.planGecmis.length=60}
  D.plan=planOlustur(eski&&eski.hafta!==h?eski:null,bugunIdx());if(zorla&&eski&&eski.hafta===h){D.plan.bloklar=eski.bloklar.filter(b=>b.gun<bugunIdx()).concat(D.plan.bloklar)}if(zorla&&eski&&eski.hafta===h){eski.bloklar.filter(b=>b.ok).forEach(b=>{const n=D.plan.bloklar.find(x=>!x.ok&&x.gun===b.gun&&x.ders===b.ders);if(n)n.ok=true})}kaydet()}
function planIsaretle(k){if(!D.plan)return;const g=bugunIdx();const b=D.plan.bloklar.find(x=>x.konu===k&&!x.ok&&x.gun<=g)||D.plan.bloklar.find(x=>x.konu===k&&!x.ok);if(b){b.ok=true;b.otomatik=1}}
function planOzet(){if(!D.plan)return {t:0,ok:0,y:0};const t=D.plan.bloklar.length,ok=D.plan.bloklar.filter(b=>b.ok).length;return {t,ok,y:t?Math.round(ok/t*100):0}}
function eksikOnerileri(){const L=[];
  const zor=Object.entries(D.konu).filter(([k,s])=>KONU[k]&&kapsamda(k)&&s.asama!=='tamam'&&(s.deneme[s.asama]||0)>=2).sort((a,b)=>(b[1].deneme[b[1].asama]||0)-(a[1].deneme[a[1].asama]||0)).slice(0,3);
  zor.forEach(([k,s])=>L.push(`🔁 <b>${esc(KONU[k].ad)}</b>: ${ASAMA_AD[s.asama]} ${s.deneme[s.asama]} kez denendi. Önce konu özetini oku, sonra yanlışlarını tekrar et ve yeniden dene.`));
  const yk={};D.yanlis.filter(w=>!w.ogrenildi&&w.konu).forEach(w=>yk[w.konu]=(yk[w.konu]||0)+1);
  Object.entries(yk).sort((a,b)=>b[1]-a[1]).slice(0,2).forEach(([k,n])=>{if(KONU[k])L.push(`📌 <b>${esc(KONU[k].ad)}</b> konusunda ${n} öğrenilmemiş yanlışın var. “Yanlışlarım” bölümünde bunları kapat.`)});
  const son=D.planGecmis[0];if(son&&son.yuzde<60)L.push(`⏱️ Geçen haftanın planının %${trEk(son.yuzde,'ini')} tamamladın. Tamamlanmayan çalışmalar bu haftaya <b>telafi</b> olarak eklendi.`);
  if(okulModu()){const y=yaklasanYazililar()[0];if(y){const g=Math.round((new Date(y.tarih)-new Date(gun()))/864e5);L.unshift(`📝 <b>${esc(DERS[y.ders]?DERS[y.ders].ad:'')}</b> yazılına ${g?g+' gün':'bugün'} kaldı. Plan bu dersin ${(y.konular||[]).length?'yazılı konularını':'konularını'} öne aldı.`)}else L.push('📝 Yazılı tarihlerini “Yazılılarım” bölümüne eklersen planın yaklaşan yazılılara göre ağırlık verir.')}
  if(!okulModu()&&!D.denemeler.length&&(D.profil.sinif==='12'||D.profil.sinif==='Mezun'))L.push('📝 Henüz deneme neti girmedin. Hedeflerine ne kadar yakın olduğunu görmek için bir deneme çöz ve netlerini gir.');
  return L}

// ---------- Tahmini puan (yaklaşık katsayılarla) ----------
const NET_ALAN={TYT:[['tr','Türkçe',40],['sos','Sosyal Bilimler',20],['mat','Temel Matematik',40],['fen','Fen Bilimleri',20]],
 AYT:[['amat','Matematik',40],['fiz','Fizik',14],['kim','Kimya',13],['biy','Biyoloji',13],['edb','Edebiyat',24],['tar1','Tarih-1',10],['cog1','Coğrafya-1',6],['tar2','Tarih-2',11],['cog2','Coğrafya-2',11],['fel','Felsefe Grubu',12],['din','Din Kültürü',6]],
 YDT:[['dil','Yabancı Dil',80]]};
const AYT_ALAN={SAY:['amat','fiz','kim','biy'],EA:['amat','edb','tar1','cog1'],'SÖZ':['edb','tar1','cog1','tar2','cog2','fel','din'],'DİL':['dil'],TYT:[]};
const KATSAYI={tr:1.32,sos:1.36,mat:1.32,fen:1.36,amat:3,fiz:2.85,kim:3.07,biy:3.07,edb:3,tar1:2.8,cog1:3.33,tar2:2.91,cog2:2.91,fel:3,din:3.33,dil:3};
const TYT_TAM={tr:3.3,sos:3.4,mat:3.3,fen:3.4};
function sonNetler(){const n={};const sonT=D.denemeler.find(x=>x.tur==='TYT'&&x.netler);const sonA=D.denemeler.find(x=>(x.tur==='AYT'||x.tur==='YDT')&&x.netler);
  if(sonT)Object.assign(n,sonT.netler);if(sonA)Object.assign(n,sonA.netler);return {n,varT:!!sonT,varA:!!sonA}}
function obpKatki(){const d=parseFloat(String(D.profil.diploma).replace(',','.'));return d>=50&&d<=100?d*5*.12:0}
function puanHesap(n,pt){n=n||{};const v=x=>Math.max(0,+n[x]||0);
  if(pt==='TYT')return 100+v('tr')*TYT_TAM.tr+v('sos')*TYT_TAM.sos+v('mat')*TYT_TAM.mat+v('fen')*TYT_TAM.fen;
  let p=100+['tr','sos','mat','fen'].reduce((a,x)=>a+v(x)*KATSAYI[x],0);(AYT_ALAN[pt]||[]).forEach(x=>p+=v(x)*KATSAYI[x]);return p}
function tahminiPuan(pt){const {n,varT,varA}=sonNetler();if(!varT)return null;if(pt!=='TYT'&&!varA)return {ham:puanHesap(n,'TYT'),yer:puanHesap(n,'TYT')+obpKatki(),eksik:true};const ham=puanHesap(n,pt);return {ham,yer:ham+obpKatki()}}
function hedefDonut(h){const yil=(h.yillar||[]).filter(y=>+y.taban>0).sort((a,b)=>a.yil-b.yil);if(!yil.length)return {tur:'bilgi',m:[h.yk?'Bu bölüm için son 3 yılda açıklanmış taban puan yok; yeni açılmış ya da kontenjanı dolmamış olabilir.':'Bu hedefin puanları eksik. “Düzenle”ye basıp doğru bölümü seçersen son 3 yıl kendiliğinden dolar.']};
  const son=yil[yil.length-1];const ort=yil.reduce((a,y)=>a+ +y.taban,0)/yil.length;const M=[];
  if(yil.length>=3){const fark=+son.taban- +yil[0].taban;if(fark>15)M.push(`📈 Taban puanı ${trEk(yil[0].yil,'den')} bu yana yaklaşık ${tamsay(fark)} puan yükselmiş. Hedefini son yılın birkaç puan üzerinde tutmak akıllıca olur.`);else if(fark<-15)M.push(`📉 Taban puanı son yıllarda yaklaşık ${tamsay(-fark)} puan düşmüş; bu senin için bir fırsat ama işi şansa bırakma.`);else M.push('➖ Taban puanı son yıllarda dengeli seyrediyor; hedefin net ve ölçülebilir.')}
  if(!PUAN_TURLERI[h.pt])return {tur:'bilgi',son,ort,m:M.length?M:['Bu bölümün puan türü YÖK Atlas verisinde belirtilmemiş; karşılaştırma yapılamıyor.']};
  const t=tahminiPuan(h.pt);if(!t)return {tur:'bilgi',son,ort,m:[...M,'📝 Önce bir TYT'+(h.pt!=='TYT'?' ve AYT':'')+' deneme netini gir; tahmini puanını hesaplayıp hedefinle karşılaştırayım.']};
  if(t.eksik)M.push('ℹ️ AYT/YDT neti girmediğin için hesap yalnızca TYT netlerine dayanıyor; AYT netini de girersen daha doğru sonuç verir.');
  const fark=t.yer-(+son.taban);let tur;
  if(fark>=10){tur='iyi';M.unshift(`🎉 Harika! Tahmini yerleştirme puanın (${tamsay(t.yer)}) son yılın taban puanının yaklaşık ${tamsay(fark)} puan üzerinde. Bu farkı korumak için düzenli deneme çöz ve henüz başaramadığın konuları tamamla.`)}
  else if(fark>=0){tur='orta';M.unshift(`💪 Tam sınırdasın! Tahmini puanın (${tamsay(t.yer)}) taban puana çok yakın. Birkaç net fark yaratır; güvenli bölgeye geçmek için +10 puan hedefle.`)}
  else{tur=fark>-30?'orta':'kotu';const gerek=-fark+5;const aday=(h.pt==='TYT'?['tr','mat','sos','fen']:AYT_ALAN[h.pt].concat(['tr','mat'])).map(x=>({x,kat:h.pt==='TYT'?TYT_TAM[x]||KATSAYI[x]:KATSAYI[x],max:(NET_ALAN.TYT.concat(NET_ALAN.AYT,NET_ALAN.YDT).find(a=>a[0]===x)||[0,0,40])[2],net:+(sonNetler().n[x]||0)})).filter(a=>a.net<a.max-1).sort((a,b)=>(b.kat*(b.max-b.net))-(a.kat*(a.max-a.net))).slice(0,2);
    const ad=x=>(NET_ALAN.TYT.concat(NET_ALAN.AYT,NET_ALAN.YDT).find(a=>a[0]===x)||[0,x])[1];
    const plan=aday.length===2?`${trEk(ad(aday[0].x),'de')} yaklaşık ${Math.ceil(gerek*.6/aday[0].kat)} net ve ${trEk(ad(aday[1].x),'de')} yaklaşık ${Math.ceil(gerek*.4/aday[1].kat)} net artış`:aday.length?`${trEk(ad(aday[0].x),'de')} yaklaşık ${Math.ceil(gerek/aday[0].kat)} net artış`:'birkaç net artış';
    M.unshift(fark>-30?`🔥 Çok yakınsın! Hedefe yaklaşık ${tamsay(-fark)} puan var. Bu da ${plan} demek. Planındaki çalışmaları aksatmazsan bu fark kapanır.`:`🧭 Hedefine yaklaşık ${tamsay(-fark)} puan var. Bu bir hayal değil, bir plan meselesi: ${plan} seni hedefe taşır. Her hafta küçük artışlar biriktir; başardığın her konu bu farkı azaltır.`)}
  return {tur,son,ort,t,fark,m:M}}
