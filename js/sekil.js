// Matematik ve geometri şekilleri: bu uygulama için yazılmış basit SVG çizim yardımcıları (telifsiz).
(function(){
const R2=x=>Math.round(x*10)/10;
const css='font-family:Nunito,Arial,sans-serif';
function kutu(w,h,ic,gen){return `<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${gen||300}px;display:block;margin:8px auto;${css}" xmlns="http://www.w3.org/2000/svg">${ic}</svg>`}
function yazi(x,y,t,o){o=o||{};return `<text x="${R2(x)}" y="${R2(y)}" font-size="${o.fs||13}" font-weight="${o.b?700:500}" fill="${o.r||'#111827'}" text-anchor="${o.a||'middle'}" dominant-baseline="middle"${o.i?' font-style="italic"':''}>${t}</text>`}
function cizgi(a,b,o){o=o||{};return `<line x1="${R2(a[0])}" y1="${R2(a[1])}" x2="${R2(b[0])}" y2="${R2(b[1])}" stroke="${o.r||'#1f2937'}" stroke-width="${o.k||1.8}"${o.kesik?' stroke-dasharray="5 4"':''}/>`}
function nokta(p,o){o=o||{};return `<circle cx="${R2(p[0])}" cy="${R2(p[1])}" r="${o.y||2.8}" fill="${o.r||'#111827'}"/>`}
// Köşe etiketi: şeklin ağırlık merkezinden dışarı doğru it
function etiket(p,mrk,t,uz){const dx=p[0]-mrk[0],dy=p[1]-mrk[1];const L=Math.hypot(dx,dy)||1;uz=uz||14;return yazi(p[0]+dx/L*uz,p[1]+dy/L*uz,t,{b:1})}
// Kenar etiketi: kenarın ortasından dışarı doğru
function kenarYazi(a,b,mrk,t,uz){const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];let nx=-(b[1]-a[1]),ny=b[0]-a[0];const L=Math.hypot(nx,ny)||1;nx/=L;ny/=L;if((m[0]-mrk[0])*nx+(m[1]-mrk[1])*ny<0){nx=-nx;ny=-ny}uz=uz||(10+Math.min(String(t).length,12)*Math.abs(nx)*3.2+Math.abs(ny)*2);return yazi(m[0]+nx*uz,m[1]+ny*uz,t,{r:'#1d4ed8'})}
// Açı yayı ve etiketi (p köşesi, a ve b komşu noktalar)
function aciYay(p,a,b,t,o){o=o||{};const r=o.yr||22;const a1=Math.atan2(a[1]-p[1],a[0]-p[0]),a2=Math.atan2(b[1]-p[1],b[0]-p[0]);let d=a2-a1;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;
  const s=[p[0]+r*Math.cos(a1),p[1]+r*Math.sin(a1)],e=[p[0]+r*Math.cos(a1+d),p[1]+r*Math.sin(a1+d)];const ort=a1+d/2;
  if(o.dik){const q=12,u1=[Math.cos(a1),Math.sin(a1)],u2=[Math.cos(a2),Math.sin(a2)];return `<path d="M${R2(p[0]+u1[0]*q)} ${R2(p[1]+u1[1]*q)} L${R2(p[0]+u1[0]*q+u2[0]*q)} ${R2(p[1]+u1[1]*q+u2[1]*q)} L${R2(p[0]+u2[0]*q)} ${R2(p[1]+u2[1]*q)}" fill="none" stroke="#dc2626" stroke-width="1.4"/>`}
  return `<path d="M${R2(s[0])} ${R2(s[1])} A${r} ${r} 0 0 ${d>0?1:0} ${R2(e[0])} ${R2(e[1])}" fill="none" stroke="#dc2626" stroke-width="1.4"/>`+(t?yazi(p[0]+(r+13)*Math.cos(ort),p[1]+(r+13)*Math.sin(ort),t,{r:'#b91c1c',fs:12}):'')}
// Genel çokgen: P noktalar [[x,y]...] (birim: piksel), opt: {ad:['A','B',..], kenar:{i:'etiket'}, aci:{i:'etiket'}, dik:[i], ek:'svg'}
function cokgen(P,o){o=o||{};const w=o.w||300,h=o.h||220;const m=[P.reduce((s,p)=>s+p[0],0)/P.length,P.reduce((s,p)=>s+p[1],0)/P.length];let ic=`<polygon points="${P.map(p=>R2(p[0])+','+R2(p[1])).join(' ')}" fill="${o.dolgu||'#eef2ff'}" stroke="#1f2937" stroke-width="1.8"/>`;
  (o.dik||[]).forEach(i=>{ic+=aciYay(P[i],P[(i+P.length-1)%P.length],P[(i+1)%P.length],'',{dik:1})});
  Object.entries(o.aci||{}).forEach(([i,t])=>{i=+i;ic+=aciYay(P[i],P[(i+P.length-1)%P.length],P[(i+1)%P.length],t)});
  Object.entries(o.kenar||{}).forEach(([i,t])=>{i=+i;ic+=kenarYazi(P[i],P[(i+1)%P.length],m,t)});
  if(o.ek)ic+=o.ek;(o.ad||[]).forEach((t,i)=>{if(t)ic+=etiket(P[i],m,t)});return kutu(w,h,ic,o.gen)}
// Üçgeni kenar uzunluklarından kur ve sığdır: a=BC, b=AC, c=AB
function ucgenNokta(a,b,c,w,h,pad){pad=pad||28;const B=[0,0],C=[a,0];const x=(c*c-b*b+a*a)/(2*a);const y=-Math.sqrt(Math.max(c*c-x*x,0.01));const A=[x,y];const xs=[A[0],B[0],C[0]],ys=[A[1],B[1],C[1]];const mnx=Math.min(...xs),mxx=Math.max(...xs),mny=Math.min(...ys),mxy=Math.max(...ys);const k=Math.min((w-2*pad)/(mxx-mnx||1),(h-2*pad)/(mxy-mny||1));const f=p=>[pad+(p[0]-mnx)*k+((w-2*pad)-(mxx-mnx)*k)/2,pad+(p[1]-mny)*k+((h-2*pad)-(mxy-mny)*k)/2];return [f(A),f(B),f(C)]}
// Koordinat düzlemi ve grafik: fonks: [{f:x=>.., r:'renk', ad:'f'}], nokta: [[x,y,'etiket']], aralik [x1,x2,y1,y2]
function grafik(o){const [x1,x2,y1,y2]=o.aralik||[-5,5,-5,5];const w=o.w||300,h=o.h||260,pad=20;const sx=x=>pad+(x-x1)/(x2-x1)*(w-2*pad),sy=y=>h-pad-(y-y1)/(y2-y1)*(h-2*pad);let ic='';
  if(o.izgara!==false){for(let x=Math.ceil(x1);x<=x2;x++)ic+=`<line x1="${R2(sx(x))}" y1="${pad}" x2="${R2(sx(x))}" y2="${h-pad}" stroke="#e5e7eb" stroke-width="1"/>`;for(let y=Math.ceil(y1);y<=y2;y++)ic+=`<line x1="${pad}" y1="${R2(sy(y))}" x2="${w-pad}" y2="${R2(sy(y))}" stroke="#e5e7eb" stroke-width="1"/>`}
  ic+=`<line x1="${pad}" y1="${R2(sy(0))}" x2="${w-pad+6}" y2="${R2(sy(0))}" stroke="#111827" stroke-width="1.4"/><line x1="${R2(sx(0))}" y1="${h-pad}" x2="${R2(sx(0))}" y2="${pad-6}" stroke="#111827" stroke-width="1.4"/>`+yazi(w-pad+4,sy(0)+12,'x',{i:1})+yazi(sx(0)-10,pad-4,'y',{i:1})+yazi(sx(0)-8,sy(0)+11,'O',{fs:11});
  if(o.isaret!==false){for(let x=Math.ceil(x1);x<=x2;x+=o.adim||1)if(x)ic+=yazi(sx(x),sy(0)+11,String(x).replace('-','−'),{fs:9,r:'#6b7280'});for(let y=Math.ceil(y1);y<=y2;y+=o.adim||1)if(y)ic+=yazi(sx(0)-9,sy(y),String(y).replace('-','−'),{fs:9,r:'#6b7280'})}
  (o.fonks||[]).forEach(F=>{let d='',on=false;const n=240;const [a,b]=F.tan||[x1,x2];for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;const y=F.f(x);if(!isFinite(y)||y<y1-0.5||y>y2+0.5){on=false;continue}d+=(on?'L':'M')+R2(sx(x))+' '+R2(sy(y))+' ';on=true}ic+=`<path d="${d}" fill="none" stroke="${F.r||'#1d4ed8'}" stroke-width="2.2"/>`;if(F.ad){const xx=F.adx!=null?F.adx:b-(b-a)*0.12;ic+=yazi(sx(xx)+8,sy(F.f(xx))-10,F.ad,{r:F.r||'#1d4ed8',i:1,b:1})}});
  (o.dogru||[]).forEach(([p,q,r])=>{ic+=cizgi([sx(p[0]),sy(p[1])],[sx(q[0]),sy(q[1])],{r:r||'#1d4ed8',k:2.2})});
  (o.nokta||[]).forEach(([x,y,t,bos])=>{ic+=bos?`<circle cx="${R2(sx(x))}" cy="${R2(sy(y))}" r="3.4" fill="#fff" stroke="#111827" stroke-width="1.5"/>`:nokta([sx(x),sy(y)]);if(t)ic+=yazi(sx(x)+10,sy(y)-10,t,{fs:12,b:1})});
  (o.yazi||[]).forEach(([x,y,t])=>{ic+=yazi(sx(x),sy(y),t,{fs:12})});
  return kutu(w,h,ic,o.gen||300)}
// Sayı doğrusu: isaret [[x,'etiket',bos]], aralik [a,b, dolu1, dolu2] tarama
function sayiDogrusu(o){const [x1,x2]=o.aralik||[-5,5];const w=o.w||300,h=56,pad=18;const sx=x=>pad+(x-x1)/(x2-x1)*(w-2*pad);let ic=`<line x1="${pad-8}" y1="28" x2="${w-pad+8}" y2="28" stroke="#111827" stroke-width="1.5"/>`;
  (o.tara||[]).forEach(([a,b])=>{ic+=`<line x1="${R2(sx(a))}" y1="28" x2="${R2(sx(b))}" y2="28" stroke="#1d4ed8" stroke-width="5"/>`});
  for(let x=Math.ceil(x1);x<=x2;x++)ic+=`<line x1="${R2(sx(x))}" y1="24" x2="${R2(sx(x))}" y2="32" stroke="#111827"/>`+(o.sayi!==false?yazi(sx(x),44,String(x).replace('-','−'),{fs:10,r:'#6b7280'}):'');
  (o.isaret||[]).forEach(([x,t,bos])=>{ic+=bos?`<circle cx="${R2(sx(x))}" cy="28" r="4" fill="#fff" stroke="#1d4ed8" stroke-width="1.8"/>`:`<circle cx="${R2(sx(x))}" cy="28" r="4" fill="#1d4ed8"/>`;if(t)ic+=yazi(sx(x),12,t,{fs:12,b:1})});return kutu(w,h,ic,o.gen||300)}
// Venn şeması: iki ya da üç küme, bölge yazıları
function venn(o){const w=300,h=o.uc?230:170;let ic=`<rect x="4" y="4" width="${w-8}" height="${h-8}" rx="8" fill="none" stroke="#6b7280"/>`+yazi(16,16,o.E||'E',{fs:12,b:1});
  const C=o.uc?[[120,90,62],[180,90,62],[150,145,62]]:[[120,88,64],[180,88,64]];const rk=['#2563eb','#dc2626','#16a34a'];C.forEach((c,i)=>{ic+=`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="${rk[i]}" fill-opacity=".08" stroke="${rk[i]}" stroke-width="1.8"/>`});
  (o.ad||[]).forEach((t,i)=>{const c=C[i];ic+=yazi(c[0]+(i===0?-48:i===1?48:0),c[1]+(i===2?72:-58),t,{b:1,r:rk[i]})});
  const B=o.uc?{a:[95,75],b:[205,75],c:[150,175],ab:[150,62],ac:[118,128],bc:[182,128],abc:[150,105],d:[270,205]}:{a:[92,88],b:[208,88],ab:[150,88],d:[268,150]};
  Object.entries(o.bolge||{}).forEach(([k,t])=>{if(B[k])ic+=yazi(B[k][0],B[k][1],t,{fs:13,b:1})});return kutu(w,h,ic,300)}
// Çember şekli: merkez, yarıçap, üzerinde noktalar (açı derece), kirişler
function cember(o){const w=o.w||280,h=o.h||240,cx=w/2,cy=h/2,r=o.r||85;let ic=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f8fafc" stroke="#1f2937" stroke-width="1.8"/>`;const P={};
  Object.entries(o.nokta||{}).forEach(([ad,ac])=>{P[ad]=ac==='M'?[cx,cy]:[cx+r*Math.cos(-ac*Math.PI/180),cy+r*Math.sin(-ac*Math.PI/180)]});
  Object.entries(o.dis||{}).forEach(([ad,p])=>{P[ad]=[cx+p[0]*r,cy-p[1]*r]});
  (o.dogru||[]).forEach(([a,b,k])=>{ic+=cizgi(P[a],P[b],{kesik:k})});
  (o.aci||[]).forEach(([p,a,b,t])=>{ic+=aciYay(P[p],P[a],P[b],t,{yr:18})});
  Object.entries(P).forEach(([ad,p])=>{ic+=nokta(p);const d=ad==='M'||o.merkez===ad?[0,-14]:[(p[0]-cx),(p[1]-cy)];const L=Math.hypot(d[0],d[1])||1;ic+=yazi(p[0]+d[0]/L*14,p[1]+d[1]/L*14,ad,{b:1})});
  (o.yazi||[]).forEach(([x,y,t])=>{ic+=yazi(cx+x*r,cy-y*r,t,{fs:12,r:'#1d4ed8'})});return kutu(w,h,ic,o.gen||260)}
// Basit sütun grafiği
function sutun(o){const L=o.veri;const w=300,h=200,pad=34;const mx=o.max||Math.max(...L.map(x=>x[1]))*1.15;const bw=(w-pad-10)/L.length;let ic=`<line x1="${pad}" y1="${h-26}" x2="${w-6}" y2="${h-26}" stroke="#111827"/><line x1="${pad}" y1="10" x2="${pad}" y2="${h-26}" stroke="#111827"/>`;
  const adim=o.adim||Math.ceil(mx/5);for(let v=0;v<=mx;v+=adim){const y=h-26-(v/mx)*(h-40);ic+=`<line x1="${pad-3}" y1="${R2(y)}" x2="${w-6}" y2="${R2(y)}" stroke="#e5e7eb"/>`+yazi(pad-6,y,v,{fs:9,a:'end',r:'#6b7280'})}
  L.forEach(([t,v],i)=>{const x=pad+6+i*bw,bh=(v/mx)*(h-40);ic+=`<rect x="${R2(x)}" y="${R2(h-26-bh)}" width="${R2(bw-12)}" height="${R2(bh)}" fill="#3b82f6" rx="3"/>`+yazi(x+(bw-12)/2,h-14,t,{fs:10})+(o.degerYaz?yazi(x+(bw-12)/2,h-32-bh,v,{fs:10,b:1}):'')});
  if(o.baslik)ic+=yazi(w/2,8,o.baslik,{fs:11,b:1});return kutu(w,h,ic,300)}
// Daire grafiği: veri [[ad, derece]]
function daire(o){const w=280,h=200,cx=100,cy=100,r=80;let ic='',a=-90;const rk=['#3b82f6','#f59e0b','#10b981','#ef4444','#8b5cf6','#14b8a6'];
  o.veri.forEach(([t,d],i)=>{const a2=a+d;const p1=[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)],p2=[cx+r*Math.cos(a2*Math.PI/180),cy+r*Math.sin(a2*Math.PI/180)];ic+=`<path d="M${cx} ${cy} L${R2(p1[0])} ${R2(p1[1])} A${r} ${r} 0 ${d>180?1:0} 1 ${R2(p2[0])} ${R2(p2[1])} Z" fill="${rk[i%6]}" stroke="#fff" stroke-width="1.5"/>`;const m=(a+a2)/2*Math.PI/180;if(o.aciYaz)ic+=yazi(cx+r*0.62*Math.cos(m),cy+r*0.62*Math.sin(m),d+'°',{fs:10,r:'#fff',b:1});ic+=`<rect x="196" y="${20+i*22}" width="12" height="12" fill="${rk[i%6]}"/>`+yazi(214,26+i*22,t,{a:'start',fs:12});a=a2});return kutu(w,h,ic,280)}
// Katı cisimler (eğik izdüşüm)
function kutuCisim(o){const w=260,h=200;const a=o.a||120,b=o.b||70,c=o.c||90,dx=b*0.55,dy=-b*0.45;const x0=40,y0=170;const P=[[x0,y0],[x0+a,y0],[x0+a,y0-c],[x0,y0-c]];const Q=P.map(p=>[p[0]+dx,p[1]+dy]);
  let ic=`<polygon points="${P.map(p=>p.join(',')).join(' ')}" fill="#dbeafe" stroke="#1f2937" stroke-width="1.6"/>`+`<polygon points="${[P[3],P[2],Q[2],Q[3]].map(p=>p.join(',')).join(' ')}" fill="#bfdbfe" stroke="#1f2937" stroke-width="1.6"/>`+`<polygon points="${[P[1],Q[1],Q[2],P[2]].map(p=>p.join(',')).join(' ')}" fill="#93c5fd" stroke="#1f2937" stroke-width="1.6"/>`+cizgi(P[0],Q[0],{kesik:1,k:1.2})+cizgi(Q[0],Q[1],{kesik:1,k:1.2})+cizgi(Q[0],Q[3],{kesik:1,k:1.2});
  if(o.e)ic+=yazi((P[0][0]+P[1][0])/2,y0+14,o.e[0],{r:'#1d4ed8'})+yazi(P[1][0]+dx/2+12,y0+dy/2+4,o.e[1],{r:'#1d4ed8'})+yazi(x0-12,y0-c/2,o.e[2],{r:'#1d4ed8'});return kutu(w,h,ic,240)}
function silindir(o){const w=220,h=210,cx=110,r=o.r||60,ry=r*0.32,hh=o.h||120,y1=40,y2=y1+hh;let ic=`<path d="M${cx-r} ${y1} L${cx-r} ${y2} A${r} ${ry} 0 0 0 ${cx+r} ${y2} L${cx+r} ${y1}" fill="#dbeafe" stroke="#1f2937" stroke-width="1.6"/><ellipse cx="${cx}" cy="${y1}" rx="${r}" ry="${ry}" fill="#bfdbfe" stroke="#1f2937" stroke-width="1.6"/><path d="M${cx-r} ${y2} A${r} ${ry} 0 0 1 ${cx+r} ${y2}" fill="none" stroke="#1f2937" stroke-dasharray="4 4"/>`;
  if(o.koni)ic=`<path d="M${cx-r} ${y2} L${cx} ${y1} L${cx+r} ${y2} A${r} ${ry} 0 0 1 ${cx-r} ${y2}" fill="#dbeafe" stroke="#1f2937" stroke-width="1.6"/><path d="M${cx-r} ${y2} A${r} ${ry} 0 0 1 ${cx+r} ${y2}" fill="none" stroke="#1f2937" stroke-dasharray="4 4"/>`+cizgi([cx,y1],[cx,y2],{kesik:1,k:1.2});
  ic+=cizgi([cx,y2],[cx+r,y2],{k:1.2})+(o.re?yazi(cx+r/2,y2-9,o.re,{r:'#1d4ed8'}):'')+(o.he?yazi(cx+r+16,(y1+y2)/2,o.he,{r:'#1d4ed8'}):'');return kutu(w,h,ic,200)}
function kure(o){const w=200,h=190,cx=100,cy=95,r=o.r||75;return kutu(w,h,`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#dbeafe" stroke="#1f2937" stroke-width="1.6"/><ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r*0.28}" fill="none" stroke="#1f2937" stroke-dasharray="4 4"/>`+cizgi([cx,cy],[cx+r,cy],{k:1.2})+nokta([cx,cy])+(o.re?yazi(cx+r/2,cy-10,o.re,{r:'#1d4ed8'}):''),180)}
// Tablo (HTML)
function tablo(bas,satir){return `<table class="tablo" style="margin:8px auto;font-size:14px"><tr>${bas.map(x=>`<th>${x}</th>`).join('')}</tr>${satir.map(r=>`<tr>${r.map(x=>`<td style="text-align:center">${x}</td>`).join('')}</tr>`).join('')}</table>`}
window.SK={kutu,yazi,cizgi,nokta,etiket,kenarYazi,aciYay,cokgen,ucgenNokta,grafik,sayiDogrusu,venn,cember,sutun,daire,kutuCisim,silindir,kure,tablo};
})();
