// KAMPÜS — Coğrafya soruları için özgün çizimler (harita, iklim grafiği, nüfus piramidi, eş yükselti, sütun grafik).
// Bütün çizimler bu uygulama için kod ile üretilir; hiçbir kitaptan görsel alınmamıştır.
// Türkiye sınırları Natural Earth (kamu malı) verisinden sadeleştirilmiştir (data/harita_tr.js).
'use strict';
const CZ={
  // ---------- Fiziki, sular, iklim, bitki örtüsü ve nüfus haritaları (şematik; konumlar yaklaşık) ----------
  _p(){const H=window.HARITA_TR;return (lon,lat)=>[+((lon-H.lon0)*H.k).toFixed(1),+((H.lat1-lat)*H.s).toFixed(1)]},
  _yazi(x,y,t,b,renk,hiza){return `<text x="${x}" y="${y}" font-size="${b||24}" font-weight="800" text-anchor="${hiza||'middle'}" fill="${renk||'#1f2937'}" stroke="#fff" stroke-width="5" stroke-linejoin="round" paint-order="stroke">${t}</text>`},
  _cerceve(ic,sec){const H=window.HARITA_TR;if(!H)return '';const id='trk'+(CZ._n=(CZ._n||0)+1);
    let s=`<svg class="czHarita" viewBox="0 0 ${H.w} ${H.h}" role="img" aria-label="${sec&&sec.ad||'Türkiye haritası'}" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="${id}"><path d="${H.tr}"/></clipPath></defs><rect width="${H.w}" height="${H.h}" fill="#bfe0f2"/><path d="${H.komsu}" fill="#e6e2d6" stroke="#9a9384" stroke-width="1.2"/><path d="${H.tr}" fill="${sec&&sec.zemin||'#f7f1d8'}"/>`;
    s+=`<g clip-path="url(#${id})">${ic.alan||''}</g><path d="${H.tr}" fill="none" stroke="#5d5440" stroke-width="2"/>${ic.ust||''}`;
    if(sec&&sec.lejant){const L=sec.lejant;const kol=L.length>2?2:1;const sat=Math.ceil(L.length/kol);const ek=sat*40+18;
      s=s.replace(`viewBox="0 0 ${H.w} ${H.h}"`,`viewBox="0 0 ${H.w} ${H.h+ek}"`);
      s+=`<rect x="0" y="${H.h}" width="${H.w}" height="${ek}" fill="#ffffff"/>`+L.map((l,i)=>{const c=Math.floor(i/sat),r=i%sat;const x=20+c*(H.w/kol),y=H.h+14+r*40;return `<rect x="${x}" y="${y}" width="30" height="24" rx="5" fill="${l[0]}" stroke="#475569" stroke-width="1"/><text x="${x+42}" y="${y+19}" font-size="24" font-weight="700" fill="#1f2937">${l[1]}</text>`}).join('')}
    return s+'</svg>'},
  _poly(L,p){return L.map(q=>p(q[0],q[1]).join(',')).join(' ')},

  _nokta(L,p){return (L||[]).map(n=>{const [x,y]=p(n[0],n[1]);const t=String(n[2]||'');const r=t.length>1?28:24;return `<circle cx="${x}" cy="${y}" r="${r}" fill="${n[3]||'#c1121f'}" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y+10}" font-size="${t.length>1?22:28}" font-weight="800" text-anchor="middle" fill="#fff">${t}</text>`}).join('')},
  // Tarih haritası: noktalar [[boylam, enlem, 'no', 'açıklama', 'renk'?]] — açıklamalar harita altında listelenir
  tarihHarita(noktalar,ad,sec){sec=sec||{};const p=CZ._p();const ust=CZ._nokta(noktalar.map(n=>[n[0],n[1],n[2],n[4]||'#7c2d12']),p);
    return CZ._cerceve({ust},{ad:ad||'Tarih haritası',lejant:sec.lejantYok?null:noktalar.map(n=>[n[4]||'#7c2d12',n[2]+': '+n[3]]),not:sec.not||'Konumlar yaklaşıktır'})},
  NEHIR:{'Kızılırmak':[[38.2,39.9],[37.0,39.75],[36.0,39.25],[35.4,38.95],[34.85,38.72],[34.1,39.15],[33.5,39.85],[33.45,40.25],[34.2,40.75],[34.8,40.98],[35.45,41.15],[35.9,41.72]],
   'Yeşilırmak':[[37.6,40.1],[36.55,40.3],[35.83,40.65],[36.3,40.95],[36.72,41.2],[36.9,41.38]],
   'Sakarya':[[31.0,39.35],[31.8,39.5],[32.15,39.58],[31.4,40.05],[30.6,40.1],[30.0,40.35],[30.4,40.78],[30.65,41.12]],
   'Fırat':[[41.3,39.9],[40.2,39.75],[39.5,39.55],[38.75,38.8],[38.35,38.4],[38.6,37.5],[37.98,37.02],[38.0,36.7]],
   'Murat':[[43.2,39.4],[41.5,38.75],[40.2,38.75],[38.95,38.85]],
   'Dicle':[[39.6,38.3],[40.22,37.9],[41.1,37.75],[41.6,37.55],[42.2,37.32]],
   'Seyhan':[[36.2,38.6],[35.8,38.0],[35.5,37.4],[35.32,37.0],[34.95,36.72]],
   'Ceyhan':[[37.2,38.2],[36.9,37.6],[36.4,37.3],[35.8,37.03],[35.6,36.72]],
   'Gediz':[[29.4,39.05],[28.6,38.6],[28.1,38.48],[27.4,38.62],[26.85,38.6]],
   'Büyük Menderes':[[30.15,38.07],[29.4,37.95],[29.0,37.95],[28.2,37.88],[27.84,37.85],[27.4,37.7],[27.2,37.55]],
   'Meriç':[[26.55,41.67],[26.35,41.2],[26.1,40.75]],
   'Aras':[[40.9,39.55],[41.6,39.95],[42.6,40.05],[43.5,40.05],[44.05,39.95],[44.8,39.7]],
   'Çoruh':[[40.2,40.25],[40.8,40.4],[41.55,40.82],[41.82,41.18],[41.75,41.55]],
   'Göksu':[[32.4,36.95],[33.0,36.75],[33.6,36.55],[33.95,36.3]]},
  GOL:{'Van':[42.95,38.65,44,30],'Tuz':[33.4,38.8,32,24],'Beyşehir':[31.55,37.75,16,24],'Eğirdir':[30.85,37.95,10,22],'Burdur':[30.2,37.72,14,8],'Atatürk Barajı':[38.6,37.55,22,9],'Keban':[38.95,38.85,24,8],'İznik':[29.55,40.43,16,7],'Sapanca':[30.25,40.72,10,5],'Ulubat':[28.6,40.17,12,7],'Manyas':[28.0,40.2,10,7],'Çıldır':[43.25,41.1,10,7],'Hazar':[39.4,38.48,10,5]},
  DAG:[['Kuzey Anadolu Dağları',[[29.6,40.85],[31.5,40.75],[33.8,41.05],[36.0,40.88],[38.5,40.62],[41.1,40.85],[42.5,41.15]]],
   ['Toros Dağları',[[28.6,36.75],[29.6,36.55],[30.3,36.6],[31.3,36.95],[32.6,36.9],[34.0,37.15],[34.6,37.42],[35.25,37.8],[36.4,38.0]]],
   ['Güneydoğu Toroslar',[[36.4,38.0],[37.6,38.1],[39.0,38.3],[40.4,38.35],[42.0,38.15],[43.4,37.55],[44.3,37.35]]],
   ['Istranca',[[26.9,41.75],[27.6,41.75],[28.1,41.45]]],
   ['Yıldız ve Köroğlu',[[31.5,40.75],[32.6,40.65]]]],
  VOLKAN:[['Ağrı',44.3,39.7],['Süphan',42.83,38.93],['Nemrut',42.23,38.65],['Erciyes',35.45,38.53],['Hasan',34.17,38.13],['Karacadağ',39.85,37.7]],
  fiziki(sec){sec=sec||{};const p=CZ._p();let alan='',ust='';
    // yükselti kuşakları (şematik): batıdan doğuya artan yükselti
    const kus=[['#cfe8b9',[[25,42],[31,42],[31,35],[25,35]]],['#e9e4a6',[[31,42],[36,42],[36,35],[31,35]]],['#e6c98e',[[36,42],[40,42],[40,35],[36,35]]],['#d6a873',[[40,42],[46,42],[46,35],[40,35]]]];
    if(sec.kusak!==false)kus.forEach(k=>alan+=`<polygon points="${CZ._poly(k[1],p)}" fill="${k[0]}"/>`);
    // kıyı ovaları ve iç ovalar (yeşil)
    [[35.3,36.9,55,30],[27.6,38.55,40,16],[27.9,37.85,45,12],[33.2,37.8,60,35],[39.0,37.0,45,25],[36.25,41.5,35,12],[26.8,41.3,50,30]].forEach(o=>{const [x,y]=p(o[0],o[1]);alan+=`<ellipse cx="${x}" cy="${y}" rx="${o[2]}" ry="${o[3]}" fill="#9fd38a" fill-opacity=".9"/>`});
    CZ.DAG.forEach(d=>{alan+=`<polyline points="${CZ._poly(d[1],p)}" fill="none" stroke="#8b5a2b" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".75"/><polyline points="${CZ._poly(d[1],p)}" fill="none" stroke="#5b3a1c" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round"/>`});
    if(sec.sular!==false){Object.entries(CZ.NEHIR).forEach(([a,L])=>ust+=`<polyline points="${CZ._poly(L,p)}" fill="none" stroke="#1d6fd1" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`);
      Object.entries(CZ.GOL).forEach(([a,g])=>{const [x,y]=p(g[0],g[1]);ust+=`<ellipse cx="${x}" cy="${y}" rx="${g[2]}" ry="${g[3]}" fill="#5aa9e6" stroke="#1d6fd1" stroke-width="2"/>`})}
    CZ.VOLKAN.forEach(v=>{const [x,y]=p(v[1],v[2]);ust+=`<polygon points="${x},${y-20} ${x-16},${y+10} ${x+16},${y+10}" fill="#7c2d12" stroke="#fff" stroke-width="2"/>`+(sec.etiket!==false&&['Ağrı','Erciyes','Hasan','Nemrut'].includes(v[0])?CZ._yazi(x+(v[0]==='Nemrut'?-46:0),y+(v[0]==='Ağrı'?-26:38),v[0],21):'')});
    if(sec.etiket!==false){[['Kuzey Anadolu Dağları',35.0,41.45],['Toroslar',32.3,36.45],['G.doğu Toroslar',39.3,37.75],['Erzurum-Kars Platosu',42.3,40.35],['Konya Ovası',33.1,37.55],['Çukurova',35.4,36.55],['Ergene Ovası',27.1,41.1]].forEach(t=>{const [x,y]=p(t[1],t[2]);ust+=CZ._yazi(x,y,t[0],22)})}
    ust+=CZ._nokta(sec.noktalar,p);
    return CZ._cerceve({alan,ust},{ad:'Türkiye fiziki haritası (şematik)',zemin:'#e9e4a6',not:sec.not||'Şematik; yükseklik doğuya doğru artar',
      lejant:sec.lejant===false?null:[['#9fd38a','Ovalar'],['#cfe8b9','Alçak alanlar'],['#e6c98e','Plato ve yüksek düzlükler'],['#8b5a2b','Sıradağlar'],['#7c2d12','Volkanik dağ (▲)'],['#5aa9e6','Göl ve akarsu']],lejantG:330})},
  sular(sec){sec=sec||{};const p=CZ._p();let ust='';const sec_n=sec.nehirler||Object.keys(CZ.NEHIR);
    sec_n.forEach(a=>{const L=CZ.NEHIR[a];if(!L)return;ust+=`<polyline points="${CZ._poly(L,p)}" fill="none" stroke="#1d6fd1" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`});
    Object.entries(CZ.GOL).forEach(([a,g])=>{const [x,y]=p(g[0],g[1]);ust+=`<ellipse cx="${x}" cy="${y}" rx="${g[2]}" ry="${g[3]}" fill="#5aa9e6" stroke="#1d6fd1" stroke-width="2"/>`});
    if(sec.etiket!==false){sec_n.forEach(a=>{const L=CZ.NEHIR[a];if(!L)return;const m=L[Math.floor(L.length/2)];const [x,y]=p(m[0],m[1]);ust+=sec.harf?CZ._nokta([[m[0],m[1],sec.harf[a]||'','#0b3d91']],p):CZ._yazi(x,y-12,a,20,'#0b3d91')});
      if(sec.golAd!==false)['Van','Tuz','Beyşehir','Eğirdir'].forEach(a=>{const g=CZ.GOL[a];const [x,y]=p(g[0],g[1]);ust+=CZ._yazi(x,y+g[3]+24,a,20,'#0b3d91')})}
    ust+=CZ._nokta(sec.noktalar,p);
    return CZ._cerceve({ust},{ad:'Türkiye’nin akarsuları ve gölleri (şematik)',not:sec.not||'Akarsu yatakları şematiktir'})},
  BOLGE_IKLIM:[['#2e7d32','Karadeniz iklimi',[[26,43],[46,43],[46,41.15],[42,41.2],[41.5,40.95],[40,40.85],[37,40.95],[35,41.25],[33,41.35],[31,41.05],[29.4,41.05],[29.4,43]]],
   ['#f4a261','Akdeniz iklimi',[[25,38.9],[27.4,38.9],[27.9,38.4],[28.8,37.6],[29.6,37.1],[30.5,37.25],[32.5,36.9],[34.2,37.0],[35.4,37.45],[36.4,37.6],[37.3,37.0],[37.3,35],[25,35]]],
   ['#90caf9','Marmara (geçiş) iklimi',[[25,43],[29.4,43],[29.4,41.05],[31,41.05],[30.6,40.3],[29.3,39.6],[27.4,38.9],[25,38.9]]],
   ['#e9c46a','Karasal iklim',[[29.3,39.6],[30.6,40.3],[31,41.05],[33,41.35],[35,41.25],[37,40.95],[40,40.85],[40.0,38.6],[38.5,37.7],[37.3,37.0],[36.4,37.6],[35.4,37.45],[34.2,37.0],[32.5,36.9],[30.5,37.25],[29.6,37.1],[28.8,37.6],[27.9,38.4],[27.4,38.9]]],
   ['#b39ddb','Sert karasal (Doğu Anadolu)',[[40,40.85],[41.5,40.95],[42,41.2],[46,41.15],[46,38.0],[43.5,37.6],[40.0,38.6]]],
   ['#ef9a9a','Kurak-sıcak karasal (Güneydoğu)',[[37.3,37.0],[38.5,37.7],[40.0,38.6],[43.5,37.6],[46,38.0],[46,35],[37.3,35]]]],
  iklimHarita(sec){sec=sec||{};const p=CZ._p();let alan='';CZ.BOLGE_IKLIM.forEach(b=>alan+=`<polygon points="${CZ._poly(b[2],p)}" fill="${b[0]}" fill-opacity=".8"/>`);
    let ust='';(sec.noktalar||[]).forEach(n=>{const [x,y]=p(n[0],n[1]);ust+=`<circle cx="${x}" cy="${y}" r="24" fill="#c1121f" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y+10}" font-size="28" font-weight="800" text-anchor="middle" fill="#fff">${n[2]}</text>`});
    return CZ._cerceve({alan,ust},{ad:'Türkiye iklim bölgeleri haritası (şematik)',lejant:sec.lejant===false?null:CZ.BOLGE_IKLIM.map(b=>[b[0],b[1]]),lejantG:340,not:'Sınırlar şematik ve geçişlidir'})},
  bitkiHarita(sec){sec=sec||{};const p=CZ._p();const Z=[['#1b5e20','Nemli orman (Karadeniz)',CZ.BOLGE_IKLIM[0][2]],['#d4a017','Maki ve kızılçam (Akdeniz, Ege)',CZ.BOLGE_IKLIM[1][2]],['#66bb6a','Karışık orman ve maki (Marmara)',CZ.BOLGE_IKLIM[2][2]],['#e8d9a8','Bozkır (İç Anadolu)',CZ.BOLGE_IKLIM[3][2]],['#a5d6a7','Dağ çayırları (Doğu Anadolu)',CZ.BOLGE_IKLIM[4][2]],['#e0c097','Bozkır (Güneydoğu)',CZ.BOLGE_IKLIM[5][2]]];
    let alan='';Z.forEach(z=>alan+=`<polygon points="${CZ._poly(z[2],p)}" fill="${z[0]}" fill-opacity=".85"/>`);
    return CZ._cerceve({alan,ust:CZ._nokta(sec.noktalar,p)},{ad:'Türkiye doğal bitki örtüsü haritası (şematik)',lejant:Z.map(z=>[z[0],z[1]]),lejantG:390,not:'Şematik; dağlarda yükseltiyle değişir'})},
  IL_NUFUS:[['İstanbul',28.98,41.02,15.7],['Ankara',32.85,39.93,5.9],['İzmir',27.14,38.42,4.5],['Bursa',29.06,40.19,3.2],['Antalya',30.7,36.89,2.7],['Konya',32.48,37.87,2.3],['Adana',35.32,37.0,2.3],['Şanlıurfa',38.79,37.17,2.2],['Gaziantep',37.38,37.06,2.2],['Kocaeli',29.92,40.77,2.1],['Mersin',34.63,36.81,1.9],['Diyarbakır',40.22,37.92,1.8],['Hatay',36.2,36.2,1.5],['Kayseri',35.48,38.72,1.4],['Samsun',36.33,41.29,1.4],['Van',43.38,38.5,1.1],['Trabzon',39.72,41.0,0.8],['Erzurum',41.27,39.9,0.75],['Malatya',38.31,38.35,0.73],['Sivas',37.02,39.75,0.64],['Tunceli',39.55,39.11,0.09],['Bayburt',40.22,40.26,0.09],['Ardahan',42.7,41.11,0.09]],
  nufusHarita(sec){sec=sec||{};const p=CZ._p();let ust='';const L=sec.iller||CZ.IL_NUFUS;
    L.slice().sort((a,b)=>b[3]-a[3]).forEach(i=>{const [x,y]=p(i[1],i[2]);const r=Math.max(6,Math.sqrt(i[3])*13);ust+=`<circle cx="${x}" cy="${y}" r="${r.toFixed(1)}" fill="#e63946" fill-opacity=".55" stroke="#9d0208" stroke-width="2"/>`});
    if(sec.etiket!==false)L.filter(i=>i[3]>=1.8||sec.hepsi).forEach(i=>{const [x,y]=p(i[1],i[2]);ust+=CZ._yazi(x,y-Math.max(6,Math.sqrt(i[3])*13)-6,i[0],21)});
    ust+=CZ._nokta(sec.noktalar,p);
    return CZ._cerceve({ust},{ad:'Türkiye nüfus dağılışı haritası',lejant:[['#e63946','Daire büyüklüğü il nüfusunu gösterir']],lejantG:420,not:sec.not||'İl nüfusları yaklaşık (2024)'})},

  // Türkiye haritası: noktalar [[boylam, enlem, 'etiket', 'renk'?], ...]; secenek: {alanlar:[[boylam,enlem,yarıçapKm,'etiket','renk']], cizgiler:[[[lon,lat],[lon,lat]...],'etiket']]}
  tr(noktalar,sec){sec=sec||{};const H=window.HARITA_TR;if(!H)return '';
    const p=(lon,lat)=>[((lon-H.lon0)*H.k).toFixed(1),((H.lat1-lat)*H.s).toFixed(1)];
    let s=`<svg class="czHarita" viewBox="0 0 ${H.w} ${H.h}" role="img" aria-label="Türkiye haritası" xmlns="http://www.w3.org/2000/svg"><rect width="${H.w}" height="${H.h}" fill="#bfe0f2"/><path d="${H.komsu}" fill="#e6e2d6" stroke="#9a9384" stroke-width="1.2"/><path d="${H.tr}" fill="#f7f1d8" stroke="#5d5440" stroke-width="2"/>`;
    (sec.alanlar||[]).forEach(a=>{const [x,y]=p(a[0],a[1]);const r=(a[2]/111*H.s).toFixed(1);s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${a[4]||'#e76f51'}" fill-opacity=".35" stroke="${a[4]||'#e76f51'}" stroke-width="2"/>`+(a[3]?`<text x="${x}" y="${(+y+8).toFixed(1)}" font-size="26" font-weight="800" text-anchor="middle" fill="#1f2937">${a[3]}</text>`:'')});
    (sec.cizgiler||[]).forEach(c=>{const P=c[0].map(q=>p(q[0],q[1]).join(','));s+=`<polyline points="${P.join(' ')}" fill="none" stroke="${c[2]||'#1d4ed8'}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;if(c[1]){const [x,y]=p(c[0][0][0],c[0][0][1]);s+=`<text x="${x}" y="${(+y-10).toFixed(1)}" font-size="24" font-weight="800" fill="#1f2937">${c[1]}</text>`}});
    noktalar.forEach(n=>{const [x,y]=p(n[0],n[1]);const r=n[2]&&n[2].length>1?30:24;s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${n[3]||'#c1121f'}" stroke="#fff" stroke-width="3"/><text x="${x}" y="${(+y+10).toFixed(1)}" font-size="${n[2]&&n[2].length>1?24:30}" font-weight="800" text-anchor="middle" fill="#fff">${n[2]||''}</text>`});
    if(sec.not)s+=`<text x="${H.w-14}" y="${H.h-14}" font-size="20" text-anchor="end" fill="#334155">${sec.not}</text>`;
    return s+'</svg>'},
  // İklim grafiği: s = 12 aylık ortalama sıcaklık (°C), y = 12 aylık yağış (mm)
  iklim(s,y,ad){const W=360,H=230,x0=40,x1=320,y0=20,y1=190;const tMin=Math.min(-10,Math.floor(Math.min(...s)/10)*10),tMax=Math.max(30,Math.ceil(Math.max(...s)/10)*10);const pMax=Math.max(100,Math.ceil(Math.max(...y)/100)*100);
    const gx=i=>x0+(i+.5)*(x1-x0)/12,gt=v=>y1-(v-tMin)/(tMax-tMin)*(y1-y0),gp=v=>y1-v/pMax*(y1-y0);const bw=(x1-x0)/12*.62;
    let g=`<svg class="czGrafik" viewBox="0 0 ${W} ${H}" role="img" aria-label="${ad||'İklim grafiği'}" xmlns="http://www.w3.org/2000/svg"><rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" fill="none" stroke="currentColor" stroke-opacity=".35"/>`;
    for(let v=tMin;v<=tMax;v+=10){const yy=gt(v).toFixed(1);g+=`<line x1="${x0}" x2="${x1}" y1="${yy}" y2="${yy}" stroke="currentColor" stroke-opacity=".12"/><text x="${x0-5}" y="${(+yy+4)}" font-size="10" text-anchor="end" fill="#c2410c">${v}</text>`}
    for(let k=0;k<=4;k++){const v=pMax*k/4;g+=`<text x="${x1+5}" y="${(gp(v)+4).toFixed(1)}" font-size="10" fill="#1d4ed8">${v}</text>`}
    y.forEach((v,i)=>{g+=`<rect x="${(gx(i)-bw/2).toFixed(1)}" y="${gp(v).toFixed(1)}" width="${bw.toFixed(1)}" height="${(y1-gp(v)).toFixed(1)}" fill="#3b82f6" fill-opacity=".75"/>`});
    g+=`<polyline points="${s.map((v,i)=>gx(i).toFixed(1)+','+gt(v).toFixed(1)).join(' ')}" fill="none" stroke="#ea580c" stroke-width="2.5"/>`+s.map((v,i)=>`<circle cx="${gx(i).toFixed(1)}" cy="${gt(v).toFixed(1)}" r="2.6" fill="#ea580c"/>`).join('');
    'OŞMNMHTAEEKA'.split('').forEach((a,i)=>{g+=`<text x="${gx(i).toFixed(1)}" y="${y1+14}" font-size="10" text-anchor="middle" fill="currentColor">${a}</text>`});
    g+=`<text x="${x0-30}" y="13" font-size="10" fill="#c2410c">°C</text><text x="${x1+2}" y="13" font-size="10" fill="#1d4ed8">mm</text>`;
    if(ad)g+=`<text x="${(x0+x1)/2}" y="13" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">${ad}</text>`;
    g+=`<text x="${x0}" y="${H-6}" font-size="9.5" fill="currentColor" fill-opacity=".75">— sıcaklık (°C)   ▮ yağış (mm)</text>`;
    return g+'</svg>'},
  // Nüfus piramidi: e ve k = yaş gruplarına göre yüzde (alttan üste), gruplar = etiketler
  piramit(e,k,ad,gruplar){gruplar=gruplar||['0-9','10-19','20-29','30-39','40-49','50-59','60-69','70+'];const n=e.length,W=340,H=34+n*20,cx=W/2,m=Math.max(...e,...k);const sc=(cx-46)/m;
    let g=`<svg class="czGrafik" viewBox="0 0 ${W} ${H}" role="img" aria-label="${ad||'Nüfus piramidi'}" xmlns="http://www.w3.org/2000/svg">`;
    if(ad)g+=`<text x="${cx}" y="12" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">${ad}</text>`;
    for(let i=0;i<n;i++){const y=H-22-(i+1)*20+2;g+=`<rect x="${(cx-14-e[i]*sc).toFixed(1)}" y="${y}" width="${(e[i]*sc).toFixed(1)}" height="16" fill="#3b82f6"/><rect x="${cx+14}" y="${y}" width="${(k[i]*sc).toFixed(1)}" height="16" fill="#e76f51"/><text x="${cx}" y="${y+12}" font-size="8.5" text-anchor="middle" fill="currentColor">${gruplar[i]||''}</text>`}
    g+=`<text x="${cx-16}" y="${H-6}" font-size="10" text-anchor="end" fill="#3b82f6">Erkek</text><text x="${cx+16}" y="${H-6}" font-size="10" fill="#e76f51">Kadın</text>`;
    return g+'</svg>'},
  // Sütun grafik: etiketler, değerler, birim
  sutun(et,v,birim,ad){const W=340,H=200,x0=34,x1=330,y0=22,y1=165,m=Math.max(...v)*1.12;const bw=(x1-x0)/v.length;
    let g=`<svg class="czGrafik" viewBox="0 0 ${W} ${H}" role="img" aria-label="${ad||'Grafik'}" xmlns="http://www.w3.org/2000/svg"><line x1="${x0}" x2="${x1}" y1="${y1}" y2="${y1}" stroke="currentColor" stroke-opacity=".5"/>`;
    if(ad)g+=`<text x="${(x0+x1)/2}" y="13" font-size="11" font-weight="700" text-anchor="middle" fill="currentColor">${ad}</text>`;
    v.forEach((x,i)=>{const h=x/m*(y1-y0),X=x0+i*bw+bw*.18;g+=`<rect x="${X.toFixed(1)}" y="${(y1-h).toFixed(1)}" width="${(bw*.64).toFixed(1)}" height="${h.toFixed(1)}" fill="#2a9d8f"/><text x="${(X+bw*.32).toFixed(1)}" y="${(y1-h-4).toFixed(1)}" font-size="10" text-anchor="middle" fill="currentColor">${x}</text><text x="${(X+bw*.32).toFixed(1)}" y="${y1+13}" font-size="10" text-anchor="middle" fill="currentColor">${et[i]}</text>`});
    if(birim)g+=`<text x="${x0}" y="${H-6}" font-size="9.5" fill="currentColor" fill-opacity=".75">${birim}</text>`;
    return g+'</svg>'},
  // Eş yükselti haritası: tepeler [[x,y,yükseklik,yatayYarıçap,dikeyYarıçap]], aralık (m), harfler [[x,y,'A']], deniz: true ise 0 m kıyı çizgisi
  esy(tepeler,aralik,harfler,sec){sec=sec||{};const W=360,H=220;const f=(x,y)=>tepeler.reduce((a,t)=>a+t[2]*Math.exp(-(((x-t[0])/t[3])**2+((y-t[1])/t[4])**2)),0)+(sec.taban||0);
    // kareler yürütme (marching squares) ile eğri parçaları
    const N=72,M=44,dx=W/N,dy=H/M;const V=[];for(let j=0;j<=M;j++){V.push([]);for(let i=0;i<=N;i++)V[j].push(f(i*dx,j*dy))}
    const mx=Math.max(...V.flat());let g=`<svg class="czGrafik" viewBox="0 0 ${W} ${H}" role="img" aria-label="Eş yükselti haritası" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${H}" fill="${sec.deniz?'#bfe0f2':'#f4f1e6'}"/>`;
    const seg=lv=>{let d='';for(let j=0;j<M;j++)for(let i=0;i<N;i++){const a=V[j][i],b=V[j][i+1],c=V[j+1][i+1],e=V[j+1][i];const k=(a>=lv?8:0)|(b>=lv?4:0)|(c>=lv?2:0)|(e>=lv?1:0);if(k===0||k===15)continue;
      const X=i*dx,Y=j*dy,t=(p,q)=>(lv-p)/(q-p);const pt={T:[X+dx*t(a,b),Y],R:[X+dx,Y+dy*t(b,c)],B:[X+dx*t(e,c),Y+dy],L:[X,Y+dy*t(a,e)]};
      const L={1:['L','B'],2:['B','R'],3:['L','R'],4:['T','R'],5:['T','L','B','R'],6:['T','B'],7:['T','L'],8:['T','L'],9:['T','B'],10:['T','R','L','B'],11:['T','R'],12:['L','R'],13:['B','R'],14:['L','B']}[k];
      for(let z=0;z<L.length;z+=2){const P=pt[L[z]],Q=pt[L[z+1]];d+=`M${P[0].toFixed(1)},${P[1].toFixed(1)}L${Q[0].toFixed(1)},${Q[1].toFixed(1)}`}}return d};
    if(sec.deniz){let r='';for(let j=0;j<M;j++){let bas=-1;for(let i=0;i<=N;i++){const k=i<N&&(V[j][i]+V[j][i+1]+V[j+1][i]+V[j+1][i+1])/4>=0;if(k&&bas<0)bas=i;if(!k&&bas>=0){r+=`M${(bas*dx).toFixed(1)},${(j*dy).toFixed(1)}h${((i-bas)*dx).toFixed(1)}v${dy.toFixed(1)}h${(-(i-bas)*dx).toFixed(1)}z`;bas=-1}}}g+=`<path d="${r}" fill="#f4f1e6"/>`}
    for(let lv=sec.deniz?0.0001:aralik;lv<mx;lv+=aralik){const kal=Math.round(lv)%(aralik*5)===0;g+=`<path d="${seg(lv)}" fill="none" stroke="${lv<1&&sec.deniz?'#1d4ed8':'#8a5a2b'}" stroke-width="${kal?1.8:1.1}"/>`}
    (harfler||[]).forEach(h=>{g+=`<circle cx="${h[0]}" cy="${h[1]}" r="9" fill="#c1121f" stroke="#fff" stroke-width="1.5"/><text x="${h[0]}" y="${h[1]+4}" font-size="11" font-weight="800" text-anchor="middle" fill="#fff">${h[2]}</text>`});
    if(sec.not)g+=`<text x="${W-6}" y="${H-6}" font-size="10" text-anchor="end" fill="#334155">${sec.not}</text>`;
    return g+'</svg>'},
  // Basit tablo
  tablo(baslik,satirlar){return `<table class="czTablo"><tr>${baslik.map(b=>`<th>${b}</th>`).join('')}</tr>${satirlar.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table>`}
};
window.CZ=CZ;
