// Fizik çizim yardımcıları (grafik, kap, devre, ışın). Uygulamaya özel çizilmiştir.
(function(){
const R=x=>Math.round(x*10)/10;
const yz=(x,y,t,o={})=>`<text x="${R(x)}" y="${R(y)}" font-size="${o.fs||11}" font-family="sans-serif" text-anchor="${o.a||'middle'}" fill="${o.r||'#111827'}"${o.b?' font-weight="700"':''}>${t}</text>`;
const svg=(w,h,ic)=>`<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${w}px;display:block;margin:8px auto" xmlns="http://www.w3.org/2000/svg">${ic}</svg>`;
const ok=(x1,y1,x2,y2,r='#111827',k=1.6)=>{const a=Math.atan2(y2-y1,x2-x1),L=7;return `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${r}" stroke-width="${k}"/><path d="M${R(x2)} ${R(y2)} L${R(x2-L*Math.cos(a-0.4))} ${R(y2-L*Math.sin(a-0.4))} L${R(x2-L*Math.cos(a+0.4))} ${R(y2-L*Math.sin(a+0.4))} Z" fill="${r}"/>`};
// Grafik: o={x:'t (s)',y:'v (m/s)',xmax,ymax,ymin,xadim,yadim,cizgiler:[{p:[[x,y],...],r,ad}],kesik:[[x,y],...]}
function g(o){const w=290,h=215,L=38,B=175,T=26,Rt=262;const ymin=o.ymin||0;const sx=x=>L+x/o.xmax*(Rt-L),sy=y=>B-(y-ymin)/(o.ymax-ymin)*(B-T);let ic='';
 const y0=sy(0);ic+=ok(L,B+2,L,T-6)+ok(L-2,y0,Rt+12,y0);
 ic+=yz(L+6,T-12,o.y,{a:'start',fs:11,b:1})+yz(Rt+12,y0-7,o.x,{a:'end',fs:11,b:1});
 for(let x=o.xadim||1;x<=o.xmax+1e-9;x+=o.xadim||1)ic+=`<line x1="${R(sx(x))}" y1="${R(y0-3)}" x2="${R(sx(x))}" y2="${R(y0+3)}" stroke="#111827"/>`+yz(sx(x),y0+14,String(Math.round(x*100)/100).replace('.',','),{fs:10,r:'#374151'});
 for(let y=Math.ceil(ymin/(o.yadim||1))*(o.yadim||1);y<=o.ymax+1e-9;y+=o.yadim||1){if(Math.abs(y)<1e-9)continue;ic+=`<line x1="${L-3}" y1="${R(sy(y))}" x2="${L+3}" y2="${R(sy(y))}" stroke="#111827"/>`+yz(L-6,sy(y)+4,String(y).replace('-','−'),{fs:10,a:'end',r:'#374151'})}
 (o.kesik||[]).forEach(([x,y])=>{ic+=`<line x1="${R(sx(x))}" y1="${R(sy(y))}" x2="${R(sx(x))}" y2="${R(y0)}" stroke="#9ca3af" stroke-dasharray="3 3"/><line x1="${L}" y1="${R(sy(y))}" x2="${R(sx(x))}" y2="${R(sy(y))}" stroke="#9ca3af" stroke-dasharray="3 3"/>`});
 (o.cizgiler||[]).forEach(c=>{ic+=`<polyline points="${c.p.map(([x,y])=>R(sx(x))+','+R(sy(y))).join(' ')}" fill="none" stroke="${c.r||'#1d4ed8'}" stroke-width="2.4"/>`;if(c.ad){const q=c.p[c.p.length-1];const sag=sx(q[0])>200;ic+=yz(sx(q[0])+(sag?-4:4),sy(q[1])+(c.alt?14:-7),c.ad,{a:sag?'end':'start',b:1,r:c.r||'#1d4ed8'})}});
 return svg(w,h,ic)}
// Sıvı kabı: o={kaplar:[{x,gen,h,sivi,ad}],noktalar:[[x,y,ad]]}
function kap(o){const w=290,h=170;let ic='';(o.kaplar||[]).forEach(k=>{const x=k.x,b=150,gn=k.gen||60,yk=k.yuk||100;const sv=b-(k.sivi||70);ic+=`<rect x="${x}" y="${R(sv)}" width="${gn}" height="${R(b-sv)}" fill="#bfdbfe"/><path d="M${x} ${b-yk} L${x} ${b} L${x+gn} ${b} L${x+gn} ${b-yk}" fill="none" stroke="#111827" stroke-width="2"/>`;if(k.ad)ic+=yz(x+gn/2,b+15,k.ad,{b:1})});
 (o.noktalar||[]).forEach(([x,y,t])=>{ic+=`<circle cx="${x}" cy="${y}" r="3.2" fill="#dc2626"/>`+yz(x+10,y+4,t,{a:'start',b:1,r:'#dc2626'})});(o.yazi||[]).forEach(([x,y,t])=>ic+=yz(x,y,t,{fs:11}));return svg(w,h,ic)}
// Basit devre: o={ust:'etiket listesi', paralel:[...], gerilim:'12 V'}
function devre(o){const w=290,h=170;let ic=`<rect x="40" y="30" width="210" height="110" fill="none" stroke="#111827" stroke-width="2"/>`;
 ic+=`<rect x="128" y="133" width="4" height="14" fill="#fff" stroke="none"/><line x1="128" y1="128" x2="128" y2="152" stroke="#111827" stroke-width="3"/><line x1="138" y1="134" x2="138" y2="146" stroke="#111827" stroke-width="3"/><rect x="129" y="138" width="8" height="4" fill="#fff"/>`+yz(133,163,o.gerilim||'',{b:1});
 const dir=(x,y,t,dik)=>dik?`<rect x="${x-7}" y="${y-18}" width="14" height="36" fill="#fff" stroke="#111827" stroke-width="2"/>`+yz(x+20,y+4,t,{a:'start',b:1}):`<rect x="${x-18}" y="${y-7}" width="36" height="14" fill="#fff" stroke="#111827" stroke-width="2"/>`+yz(x,y-12,t,{b:1});
 const us=o.ust||[];us.forEach((t,i)=>{ic+=dir(40+210*(i+1)/(us.length+1),30,t)});
 const pr=o.paralel||[];if(pr.length){ic+=`<line x1="80" y1="30" x2="80" y2="100" stroke="#111827" stroke-width="2"/><line x1="210" y1="30" x2="210" y2="100" stroke="#111827" stroke-width="2"/>`;pr.forEach((t,i)=>{const y=62+i*30;ic+=`<line x1="80" y1="${y}" x2="210" y2="${y}" stroke="#111827" stroke-width="2"/>`+dir(145,y,t)})}
 (o.sag?[o.sag]:[]).forEach(t=>ic+=dir(250,85,t,true));return svg(w,h,ic)}
// Işın: düzlem ayna/kırılma şeması
function isin(o){const w=290,h=180;let ic=`<line x1="20" y1="90" x2="270" y2="90" stroke="#111827" stroke-width="2"/><line x1="145" y1="15" x2="145" y2="165" stroke="#6b7280" stroke-dasharray="4 4"/>`+yz(150,14,'N',{a:'start',fs:10});
 if(o.ust)ic+=yz(30,30,o.ust,{a:'start',b:1});if(o.alt)ic+=yz(30,165,o.alt,{a:'start',b:1});
 const a1=(o.gelme||40)*Math.PI/180;ic+=ok(145-90*Math.sin(a1),90-90*Math.cos(a1),145,90,'#dc2626',2);
 if(o.yansima)ic+=ok(145,90,145+90*Math.sin(a1),90-90*Math.cos(a1),'#dc2626',2);
 if(o.kirilma!=null){const a2=o.kirilma*Math.PI/180;ic+=ok(145,90,145+90*Math.sin(a2),90+90*Math.cos(a2),'#2563eb',2)}
 return svg(w,h,ic)}
window.FZ={g,kap,devre,isin,ok,yz,svg};
})();
