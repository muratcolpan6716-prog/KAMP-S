// KAMPÜS — Coğrafya soruları için özgün çizimler (harita, iklim grafiği, nüfus piramidi, eş yükselti, sütun grafik).
// Bütün çizimler bu uygulama için kod ile üretilir; hiçbir kitaptan görsel alınmamıştır.
// Türkiye sınırları Natural Earth (kamu malı) verisinden sadeleştirilmiştir (data/harita_tr.js).
'use strict';
const CZ={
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
