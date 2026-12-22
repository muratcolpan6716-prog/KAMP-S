// Geometri g1 — Doğruda ve Üçgende Açılar. Bu uygulama için özgün olarak yazılmıştır.
window.TBILGI=window.TBILGI||[];window.TSORU=window.TSORU||[];window.OZET=window.OZET||[];
(function(){const {R,P,S,SN,fmt,fr}=GENH;
// açılardan üçgen kur (A, B, C açıları derece)
const ucA=(A,B,o)=>{const C=180-A-B;const r=Math.PI/180;const a=Math.sin(A*r),b=Math.sin(B*r),c=Math.sin(C*r);const p=SK.ucgenNokta(a,b,c,300,210);return SK.cokgen(p,Object.assign({ad:['A','B','C']},o||{}))};
// paralel iki doğru ve kesen
const paralel=(aci,etk)=>{const w=300,h=200;const t=aci*Math.PI/180;const cx=150;const y1=60,y2=140;const dx=(y2-y1)/Math.tan(t);const p1=[cx-dx/2,y2],p2=[cx+dx/2,y1];const k=0.9;let ic=SK.cizgi([20,y1],[280,y1])+SK.cizgi([20,y2],[280,y2])+SK.cizgi([p1[0]-(p2[0]-p1[0])*0.5,p1[1]+(y2-y1)*0.5],[p2[0]+(p2[0]-p1[0])*0.5,p2[1]-(y2-y1)*0.5]);ic+=SK.yazi(290,y1,'d₁',{fs:12})+SK.yazi(290,y2,'d₂',{fs:12});(etk||[]).forEach(([x,y,s])=>{ic+=SK.yazi(x,y,s,{r:'#dc2626',b:1})});return SK.kutu(w,h,ic,300)};
TBILGI.push(
['g1','Ölçüsü 0° ile 90° arasında olan açıya [[dar açı]] denir.',['geniş açı','dik açı','doğru açı'],['dar']],
['g1','Ölçüsü 90° olan açıya [[dik açı]] denir.',['dar açı','geniş açı','tam açı'],['dik']],
['g1','Ölçüsü 90° ile 180° arasında olan açıya [[geniş açı]] denir.',['dar açı','dik açı','tam açı'],['geniş']],
['g1','Ölçüleri toplamı 90° olan iki açıya [[tümler açılar]] denir.',['bütünler açılar','ters açılar','komşu açılar'],['tümler']],
['g1','Ölçüleri toplamı 180° olan iki açıya [[bütünler açılar]] denir.',['tümler açılar','ters açılar','eş açılar'],['bütünler']],
['g1','Kesişen iki doğrunun oluşturduğu ters açıların ölçüleri [[eşittir]].',['bütünlerdir','tümlerdir','farklıdır'],['eş']],
['g1','Paralel iki doğru bir kesenle kesildiğinde yöndeş açılar [[eşittir]].',['bütünlerdir','tümlerdir','farklıdır'],['eş']],
['g1','Paralel iki doğruda iç ters açılar [[eşittir]].',['bütünlerdir','tümlerdir','farklıdır'],['eş']],
['g1','Paralel iki doğruda karşı durumlu (aynı taraftaki iç) açılar [[bütünlerdir]].',['eşittir','tümlerdir','dik açıdır'],['toplamı 180°']],
['g1','Bir noktanın etrafındaki açıların toplamı [[360°]]dir.',['180°','90°','270°'],['tam açı']],
['g1','Paralel iki doğru arasındaki kırık çizgide sola bakan açıların toplamı [[sağa bakan açıların toplamına]] eşittir.',['180°’ye','90°’ye','sıfıra'],['diğer yöndeki açılar toplamına']],
['g1','Bir açıyı iki eş açıya ayıran ışına [[açıortay]] denir.',['kenarortay','yükseklik','orta dikme'],['açıortay']],
['g1','Komşu bütünler iki açının açıortayları arasındaki açı [[90°]]dir.',['45°','180°','60°'],['dik açı']],
['g1','Üçgenin iç açılarının ölçüleri toplamı [[180°]]dir.',['360°','90°','270°'],['bir doğru açı']],
['g1','Üçgenin dış açılarının ölçüleri toplamı [[360°]]dir.',['180°','540°','270°'],['tam açı']],
['g1','Bir üçgenin herhangi bir köşesindeki dış açı, öbür iki köşedeki iç açıların [[ölçüleri toplamına]] eşittir.',['farkına','çarpımına','ortalamasına'],['toplamına']],
['g1','Bir üçgende en fazla [[bir]] tane dik ya da geniş açı bulunabilir.',['iki','üç','hiç'],['1']],
['g1','İç açılarından biri dik olan üçgene [[dik üçgen]] denir.',['geniş açılı üçgen','dar açılı üçgen','eşkenar üçgen'],['dik']],
['g1','Bütün iç açıları dar olan üçgene [[dar açılı üçgen]] denir.',['geniş açılı üçgen','dik üçgen','ikizkenar üçgen'],['dar açılı']],
['g1','ABC üçgeninde B ve C iç açıortaylarının kesişiminde oluşan açı [[90° + A/2]]dir.',['90° − A/2','180° − A','A/2'],['90+A/2']],
['g1','ABC üçgeninde B ve C dış açıortaylarının kesişiminde oluşan açı [[90° − A/2]]dir.',['90° + A/2','A','180° − A/2'],['90−A/2']],
['g1','Bir iç ve bir dış açıortayın kesişiminde oluşan açı, üçüncü köşedeki açının [[yarısına]] eşittir.',['iki katına','tümlerine','bütünlerine'],['A/2']],
['g1','Kenarları karşılıklı paralel olan iki açı ya [[eşit ya da bütünlerdir]].',['tümlerdir','her zaman eşittir','her zaman bütünlerdir'],['eş veya bütünler']],
['g1','Kenarları karşılıklı dik olan iki açı ya [[eşit ya da bütünlerdir]].',['tümlerdir','farkı 90°dir','toplamı 90°dir'],['eş veya bütünler']],
['g1','İçbükey dörtgende (ok ucu şeklinde) içteki açı, diğer üç açının [[toplamına]] eşittir (360° kuralıyla).',['farkına','yarısına','iki katına'],['toplamı']],
['g1','Bir açının tümlerinin ölçüsü 90° − x, bütünlerinin ölçüsü [[180° − x]]dir.',['90° + x','360° − x','x − 90°'],['180−x']],
['g1','Bir açının bütünleri her zaman tümlerinden [[90°]] fazladır.',['45°','180°','60°'],['dik açı kadar']],
['g1','Doğru açının ölçüsü [[180°]]dir.',['90°','360°','270°'],['yüz seksen derece']],
['g1','Eşkenar üçgenin her bir iç açısı [[60°]]dir.',['45°','90°','30°'],['altmış derece']],
['g1','İkizkenar dik üçgenin dar açıları [[45°]]dir.',['30°','60°','90°'],['kırk beş derece']]
);
TSORU.push(
['g1',5,'Bir açının bütünleri, tümlerinin 4 katıdır. Bu açı kaç derecedir?',['30','45','50','60','75'],3,'180 − x = 4(90 − x) ⇒ 3x = 180 ⇒ x = 60.',60],
['g1',5,'Aşağıdaki ABC üçgeninde A açısı 70°, B açısı 45° olarak verilmiştir.'+ucA(70,45,{aci:{0:'70°',1:'45°',2:'x'}})+'Buna göre x kaç derecedir?',['55','60','65','70','75'],2,'180 − 70 − 45 = 65.',65],
['g1',5,'Bir üçgenin dış açılarından biri 130°, bu açıya komşu olmayan iç açılardan biri 55°’dir. Diğer komşu olmayan iç açı kaç derecedir?',['50','55','65','75','85'],3,'130 = 55 + y ⇒ y = 75.',75],
['g1',6,'d₁ ∥ d₂ olmak üzere bir kesen d₁ ile 3x + 10, d₂ ile aynı taraftaki iç açısı 2x + 20 olacak şekilde açılar oluşturuyor. (Karşı durumlu açılar) Buna göre x kaçtır?',['20','25','30','35','40'],2,'Karşı durumlu açılar bütünlerdir: 5x + 30 = 180 ⇒ x = 30.',30],
['g1',6,'Bir üçgenin iç açıları 2, 3 ve 4 sayılarıyla orantılıdır. En büyük açı kaç derecedir?',['60','70','80','90','100'],2,'9k = 180 ⇒ k = 20 ⇒ 4k = 80.',80],
['g1',6,'ABC üçgeninde A açısı 50° ve B ile C açılarının iç açıortayları D noktasında kesişiyor. BDC açısı kaç derecedir?',['100','105','110','115','130'],3,'90 + 50/2 = 115.',115],
['g1',7,'Aşağıda d₁ ∥ d₂ olup bir kesenin oluşturduğu açılardan biri 3x − 15, ona yöndeş açı x + 45 olarak verilmiştir. Buna göre x kaçtır?',['20','25','30','35','40'],2,'Yöndeş açılar eşittir: 3x − 15 = x + 45 ⇒ x = 30.',30],
['g1',7,'Bir üçgende açılardan biri diğerinin 2 katı, üçüncüsü ise küçük olanın 3 katından 12° eksiktir. En küçük açı kaç derecedir?',['28','30','32','34','36'],2,'x + 2x + 3x − 12 = 180 ⇒ 6x = 192 ⇒ x = 32.',32],
['g1',8,'d₁ ∥ d₂ olmak üzere iki paralel doğru arasında bir kırık çizgi çizilmiştir. Kırık çizginin d₁ ile yaptığı açı 35°, d₂ ile yaptığı açı 50° (her ikisi de kırılma noktasına doğru, iç bölgede) olduğuna göre kırılma noktasındaki açı kaç derecedir?',['75','80','85','90','95'],2,'Kırık noktadan paralel çizilince açı iki parçaya ayrılır: 35 + 50 = 85.',85],
['g1',8,'ABC üçgeninde A açısı 64° olup B ve C köşelerindeki dış açıortaylar E noktasında kesişmektedir. BEC açısı kaç derecedir?',['32','58','64','116','122'],1,'90 − 64/2 = 58.',58],
['g1',8,'Bir ABC üçgeninde AB = AC ve A açısı 40°’dir. B açısı kaç derecedir?',['40','50','60','70','80'],3,'(180 − 40)/2 = 70.',70],
['g1',8,'Ölçüleri x, 2x ve 3x olan üç açı bir noktanın çevresinde ve tam açının içinde, aralarında boşluk bırakmadan yer almaktadır; kalan açı 120°’dir. x kaç derecedir?',['30','36','40','45','60'],2,'x + 2x + 3x + 120 = 360 ⇒ 6x = 240 ⇒ x = 40.',40],
['g1',9,'ABC üçgeninde B açısının iç açıortayı ile C açısının dış açıortayı E noktasında kesişiyor. BEC açısı 28° olduğuna göre A açısı kaç derecedir?',['28','42','56','62','84'],2,'BEC = A/2 ⇒ A = 56.',56],
['g1',9,'ABC üçgeninde D noktası BC üzerindedir. AB = AD = DC ve C açısı 25° olduğuna göre BAC açısı kaç derecedir?',['75','80','85','90','105'],4,'DA = DC ⇒ DAC = 25°; ADB dış açı ⇒ 50°. AB = AD ⇒ ABD = 50° ⇒ BAD = 80°. BAC = 80 + 25 = 105°.',105],
['g1',9,'Bir ABC üçgeninde A − B = 20° ve B − C = 20° olduğuna göre A açısı kaç derecedir?',['70','75','80','85','90'],2,'B = A − 20, C = A − 40 ⇒ 3A − 60 = 180 ⇒ A = 80.',80],
['g1',9,'Kenarları karşılıklı paralel iki açıdan biri 3x + 20, diğeri 5x − 40’tır. Açılar eşit değilse x kaçtır?',['20','25','30','35','40'],1,'Eşit değillerse bütünlerdir: 8x − 20 = 180 ⇒ x = 25.',25],
['g1',10,'ABC üçgeninde AB = AC olup B açısının açıortayı AC’yi D noktasında kesiyor. BD = BC olduğuna göre A açısı kaç derecedir?',['30','36','40','45','54'],1,'B = C = 2α; BDC’de BD = BC ⇒ BDC = C = 2α; BDC = A + α (dış açı) ⇒ A = α. A + 4α = 180 ⇒ 5α = 180 ⇒ A = 36.',36],
['g1',10,'Bir ok ucu biçimindeki (içbükey) dörtgende uç açıları 30°, 40° ve 25°’dir. İçbükey köşedeki iç bölgeye bakan (yansı olmayan) açı kaç derecedir?',['85','90','95','100','105'],2,'İçbükey köşedeki açı = 30 + 40 + 25 = 95.',95],
['g1',10,'Bir üçgenin iç açıları x, y, z’dir. x + y = 3z ve x − y = 30° olduğuna göre x kaç derecedir?',['75','80','82,5','85','90'],2,'4z = 180 ⇒ z = 45 ⇒ x + y = 135, x − y = 30 ⇒ x = 82,5.',82.5]
);
OZET.push(['g1','Doğruda ve Üçgende Açılar',[
 'Açı türleri: dar (< 90°), dik (90°), geniş (90°–180°), doğru (180°). Tümler toplam 90°, bütünler 180°.',
 'Kesişen doğrularda ters açılar eş. Paralel doğrularda yöndeş ve iç ters açılar eş, karşı durumlu açılar bütünler.',
 'Kırık çizgi: iki paralel arasında bir yöne bakan açıların toplamı diğer yöne bakanların toplamına eşit.',
 'Üçgen: iç açılar 180°, dış açılar 360°; dış açı = komşu olmayan iki iç açının toplamı.',
 'Açıortay kesişimleri: iki iç → 90° + A/2; iki dış → 90° − A/2; bir iç bir dış → A/2.',
 'Kenarları paralel ya da dik açılar eş ya da bütünlerdir. İçbükey dörtgende içteki açı diğer üç açının toplamıdır.',
 'İkizkenar üçgende taban açıları eş; eşkenar üçgende her açı 60°.'],
 'Paralel doğru sorularında kırılma noktalarından da paralel çizerek açıları parçalara ayır.',
 [[ucA(65,50,{aci:{0:'α',1:'β',2:'θ'}}),'α + β + θ = 180°']]]);
GEN.ekle({
 g1a:()=>{const A=R(30,100),B=R(20,150-A);const C=180-A-B;if(C<15)return null;return SN(C,[180-A,A+B,C+10,Math.abs(A-B)].filter((x,i,ar)=>x!==C&&ar.indexOf(x)===i),'g1',1,`Aşağıdaki ABC üçgeninde A açısı ${A}°, B açısı ${B}°’dir.${ucA(A,B,{aci:{0:A+'°',1:B+'°',2:'x'}})}Buna göre x kaç derecedir?`,`180 − ${A} − ${B} = <b>${C}°</b>.`)},
 g1b:()=>{const k=P([2,3,4,5]);// supplement = k * complement -> 180 - x = k(90 - x) -> x = 90(k-2)/(k-1)... (k-1)x = 90k - 180
  const x=(90*k-180)/(k-1);if(!Number.isInteger(x)||x<=0)return null;return SN(x,[90-x,180-x,x+15,x-15].filter((v,i,a)=>v!==x&&v>0&&a.indexOf(v)===i),'g1',1,`Bir açının bütünleri, tümlerinin ${k} katıdır. Bu açı kaç derecedir?`,`180 − x = ${k}(90 − x) ⇒ ${k-1}x = ${90*k-180} ⇒ <b>x = ${x}°</b>.`)},
 g1c:()=>{const p=R(1,5),q=R(1,5),r=R(1,6);const s=p+q+r;if(180%s)return null;const k=180/s;const m=Math.max(p,q,r)*k;return SN(m,[Math.min(p,q,r)*k,k,m+k,180-m].filter((v,i,a)=>v!==m&&a.indexOf(v)===i),'g1',1,`Bir üçgenin iç açıları ${p}, ${q} ve ${r} sayılarıyla orantılıdır. En büyük açı kaç derecedir?`,`${s}k = 180 ⇒ k = ${k} ⇒ en büyük ${Math.max(p,q,r)}k = <b>${m}°</b>.`)},
 g1d:()=>{const A=2*R(15,60);const tip=P(['iç','dış','karma']);const v=tip==='iç'?90+A/2:tip==='dış'?90-A/2:A/2;const ad={iç:'B ve C açılarının iç açıortayları D noktasında kesişiyor. BDC',dış:'B ve C köşelerindeki dış açıortaylar D noktasında kesişiyor. BDC',karma:'B açısının iç açıortayı ile C açısının dış açıortayı D noktasında kesişiyor. BDC'}[tip];return SN(v,[90+A/2,90-A/2,A/2,180-A].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g1',2,`ABC üçgeninde A açısı ${A}° ve ${ad} açısı kaç derecedir?`,`${tip==='iç'?'90° + A/2':tip==='dış'?'90° − A/2':'A/2'} = <b>${v}°</b>.`)},
 g1e:()=>{const x=R(10,40),a=R(2,5),b=R(1,a-1),c=R(-20,20);// a x + c = b x + d (yöndeş)
  const d=(a-b)*x+c;return SN(x,[x+5,x-5,d,x*2].filter((v,i,ar)=>v!==x&&ar.indexOf(v)===i),'g1',2,`d₁ ∥ d₂ olmak üzere bir kesenin oluşturduğu açılardan biri ${a}x ${c<0?'− '+(-c):c?'+ '+c:''}, ona yöndeş açı ${b===1?'':b}x ${d<0?'− '+(-d):d?'+ '+d:''} olarak verilmiştir. Buna göre x kaçtır?`.replace(/  /g,' '),`Yöndeş açılar eşit: ${a}x ${c<0?'− '+(-c):'+ '+c} = ${b}x ${d<0?'− '+(-d):'+ '+d} ⇒ <b>x = ${x}</b>.`)},
 g1f:()=>{const x=R(15,45),a=R(1,4),b=R(1,4),c=R(-10,30);const d=180-(a+b)*x-c;if(d<-30||d>100)return null;return SN(x,[x+10,x-10,(180-c-d)/(a+b+1)|0||x+3,d].filter((v,i,ar)=>v!==x&&ar.indexOf(v)===i),'g1',2,`d₁ ∥ d₂ olmak üzere bir kesenle oluşan karşı durumlu (aynı taraftaki iç) açılardan biri ${a===1?'':a}x ${c<0?'− '+(-c):c?'+ '+c:''}, diğeri ${b===1?'':b}x ${d<0?'− '+(-d):d?'+ '+d:''} olduğuna göre x kaçtır?`.replace(/  /g,' '),`Karşı durumlu açılar bütünler: ${a+b}x ${c+d<0?'− '+(-(c+d)):'+ '+(c+d)} = 180 ⇒ <b>x = ${x}</b>.`)},
 g1g:()=>{const a=R(20,70),b=R(20,70);const v=a+b;return SN(v,[180-v,Math.abs(a-b),360-v,v+10].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g1',2,`d₁ ∥ d₂ olmak üzere iki paralel doğru arasında bir kırık çizgi çizilmiştir. Kırık çizginin d₁ ile yaptığı iç açı ${a}°, d₂ ile yaptığı iç açı ${b}° olduğuna göre kırılma noktasındaki (paralellere doğru açılan) açı kaç derecedir?`,`Kırılma noktasından paralel çizilince açı ${a}° ve ${b}° olmak üzere ikiye ayrılır ⇒ <b>${v}°</b>.`)},
 g1h:()=>{const A=2*R(10,50);const B=(180-A)/2;const ask=P(['tepe','taban']);const given=ask==='tepe'?B:A;const v=ask==='tepe'?A:B;return SN(v,[180-2*v>0?180-2*v:v+10,given,v+10,90-v>0?90-v:v+5].filter((x,i,a)=>x!==v&&a.indexOf(x)===i),'g1',1,ask==='taban'?`Bir ABC üçgeninde AB = AC ve A açısı ${A}°’dir. B açısı kaç derecedir?`:`Bir ABC üçgeninde AB = AC ve B açısı ${B}°’dir. A açısı kaç derecedir?`,ask==='taban'?`Taban açıları eş: (180 − ${A})/2 = <b>${B}°</b>.`:`A = 180 − 2·${B} = <b>${A}°</b>.`)},
 g1i:()=>{const a=R(15,50),b=R(15,50),c=R(15,50);const v=a+b+c;if(v>=180)return null;return SN(v,[360-v,180-v,v-10,v+20].filter((x,i,ar)=>x!==v&&ar.indexOf(x)===i),'g1',3,`Bir ok ucu biçimindeki (içbükey) dörtgende uç açıları ${a}°, ${b}° ve ${c}°’dir. İçbükey köşedeki iç bölgeye bakan (yansı olmayan) açı kaç derecedir?`,`İçbükey köşedeki açı = ${a} + ${b} + ${c} = <b>${v}°</b>.`)},
 g1j:()=>{const x=R(10,40),a=R(2,5),b=R(2,5),c=R(-30,30);const d=180-(a+b)*x-c;if(Math.abs(d)>60||a*x+c===b*x+d)return null;return SN(x,[x+5,x-5,(c-d)/(b-a)||x+7,d].filter((v,i,ar)=>v!==x&&Number.isFinite(v)&&ar.indexOf(v)===i),'g1',3,`Kenarları karşılıklı paralel iki açıdan biri ${a}x ${c<0?'− '+(-c):c?'+ '+c:''}, diğeri ${b}x ${d<0?'− '+(-d):d?'+ '+d:''}’dir. Açılar eşit olmadığına göre x kaçtır?`.replace(/  /g,' ').replace(/ ’dir/,'’dir'),`Eşit değillerse bütünlerdir: ${a+b}x ${c+d<0?'− '+(-(c+d)):'+ '+(c+d)} = 180 ⇒ <b>x = ${x}</b>.`)},
 g1k:()=>{const z=P([30,36,40,45,50,60]);const t=180-z;// x + y = (t/z) z ... choose diff d
  const d=2*R(5,20);const x=(t+d)/2,y=(t-d)/2;if(y<=0)return null;return SN(x,[y,z,x+5,t].filter((v,i,ar)=>v!==x&&ar.indexOf(v)===i),'g1',3,`Bir üçgenin iç açıları x, y, z’dir. z = ${z}° ve x − y = ${d}° olduğuna göre x kaç derecedir?`,`x + y = 180 − ${z} = ${t}; x − y = ${d} ⇒ <b>x = ${x}°</b>.`)}
});
})();
