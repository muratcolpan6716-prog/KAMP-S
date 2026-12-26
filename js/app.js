// ===== KAMPÜS — çekirdek (sürüm 3: konu fethi, 15 seviye, kişisel plan) =====
'use strict';
const $=(s,e=document)=>e.querySelector(s), $$=(s,e=document)=>[...e.querySelectorAll(s)];
const AND=window.Android||null;
const HARF='ABCDE';
const SURUM='5.1.0';
const gun=(d=new Date())=>{const x=new Date(d);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const satir=s=>esc(s).replace(/\n/g,'<br>');
const tamsay=x=>Math.round(x).toLocaleString('tr-TR');
function hash(s){let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return (h>>>0).toString(36)}
function karistir(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const GUNLER=['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar'];

// ---------- Ders / konu dizinleri ----------
const DERS={},KONU={};
DERSLER.forEach(d=>{DERS[d.id]=d;d.konular.forEach(k=>{KONU[k[0]]={id:k[0],ad:k[1],sinif:k[2],kapsam:k[3],ders:d.id}})});
Object.entries(window.GEN_KONU||{}).forEach(([id,[ad,sinif]])=>{const d=DERSLER.find(x=>x.gen&&x.gen.test(id));if(d&&!KONU[id]){const kap=/^(mt|pt|kt|bt)/.test(id)?'T':'SAY'+(/^ma/.test(id)?' EA':'');KONU[id]={id,ad,sinif,kapsam:kap,ders:d.id};d.konular.push([id,ad,sinif,kap])}});
// bilgi bankası ve el yazımı sorular
const BILGI={};(window.TBILGI||[]).forEach(b=>{const m=b[1].match(/\[\[([^\]]+)\]\]/);if(!m||!KONU[b[0]])return;const i=b[1].indexOf(m[0]);(BILGI[b[0]]=BILGI[b[0]]||[]).push({id:b[4]||'b'+hash(b[1]),k:b[0],on:b[1].slice(0,i),son:b[1].slice(i+m[0].length),c:m[1],y:b[2]||[],alt:b[3]||[]})});
const HAVUZ=[];
(window.TSORU||[]).forEach((s,i)=>{const k=KONU[s[0]];if(!k)return;HAVUZ.push({yeni:i>=(window.TSORU_YENI||0),t:'mc',id:typeof s[6]==='string'?s[6]:'t'+hash(s[2]+s[3].join('|')),k:s[0],d:k.ders,sv:s[1],q:s[2],o:s[3],a:s[4],c:s[5],kay:'el'})});
const GEN_CESIT={};function genCesit(k){if(GEN_CESIT[k]==null)GEN_CESIT[k]=window.GEN&&GEN.byKonu(k).length?genSet(k,35,0).length:0;return GEN_CESIT[k]}
function konuAkis(k){if((BILGI[k]||[]).length>=8)return 'tam';if(genCesit(k)>=30)return 'uretec';return 'yok'}
const ASAMALAR={tam:['dy','sur','kart','komando','bordo','tamam'],uretec:['isinma','komando','bordo','tamam']};
const ASAMA_AD={dy:'Doğru-Yanlış',sur:'Sürükle-Bırak',kart:'Kart Çevirme',komando:'Başarı Testi',bordo:'Üst Düzey Test',isinma:'Isınma Testi',tamam:'Başarıldı'};
const ASAMA_IKON={dy:'✔️',sur:'🧲',kart:'🃏',komando:'🏅',bordo:'🎓',isinma:'🔥',tamam:'🏆'};
const ESIK=70;

// ---------- Kapsam (öğrencinin bölümüne göre konu listesi) ----------
function puanTuru(){return D.profil.puanTuru||'SAY'}
function okulSinif(){const s=D.profil.okulSinif||D.profil.sinif;return s==='Mezun'?12:(+s||9)}
function okulModu(){return D.alan==='okul'}
function kapsamda(k){const K=KONU[k];if(!K)return false;if(okulModu())return K.sinif===okulSinif()&&K.ders!=='ydl';if(K.kapsam==='T'||yoneticiMi())return true;return K.kapsam.split(' ').includes(puanTuru())}
function kapsamKonular(){return Object.keys(KONU).filter(kapsamda)}
function kapsamDersler(){return DERSLER.filter(d=>d.konular.some(k=>kapsamda(k[0])))}

// ---------- Seviyeler ve temalar ----------
const SEVIYELER=[
 {no:1,ad:'Filiz',ikon:'🌱',ana:'#16a34a'},{no:2,ad:'Fidan',ikon:'🌿',ana:'#65a30d',bg:'#f5faef'},{no:3,ad:'Kâşif',ikon:'🧭',ana:'#0891b2',bg:'#eef9fb'},
 {no:4,ad:'Yolcu',ikon:'🎒',ana:'#0284c7',bg:'#eff7fc'},{no:5,ad:'Akıncı',ikon:'🏹',ana:'#0d9488',bg:'#effaf8'},{no:6,ad:'Alp',ikon:'🛡️',ana:'#4f46e5',bg:'#f2f2fd'},
 {no:7,ad:'Bilge',ikon:'📜',ana:'#7c3aed',bg:'#f6f2fe'},{no:8,ad:'Usta',ikon:'⚒️',ana:'#c026d3',bg:'#fcf1fd'},{no:9,ad:'Serdar',ikon:'🚩',ana:'#e11d48',bg:'#fef1f3'},
 {no:10,ad:'Kahraman',ikon:'⚔️',ana:'#ea580c',bg:'#fff4ec'},{no:11,ad:'Bey',ikon:'🏰',ana:'#047857',bg:'#effaf5'},{no:12,ad:'Han',ikon:'🦅',ana:'#b45309',bg:'#fbf6ee'},
 {no:13,ad:'Kağan',ikon:'👑',ana:'#c084fc',bg:'#140b1f',kart:'#21152f',yazi:'#f3e8ff',soluk:'#b9a6cf',cizgi:'#3b2a4f',koyu:1},
 {no:14,ad:'Yıldırım',ikon:'⚡',ana:'#22d3ee',bg:'#06121f',kart:'#0d1f33',yazi:'#e0f7ff',soluk:'#8fb3c7',cizgi:'#1c3550',koyu:1},
 {no:15,ad:'Gök Börü',ikon:'🐺',ana:'#fbbf24',bg:'#0b0b14',kart:'#171724',yazi:'#f5f3ea',soluk:'#a8a29e',cizgi:'#2e2e40',koyu:1}];
const SEVIYE_MESAJ=[
 'Her büyük yolculuk tek bir adımla başlar. İlk konularını başarıyla tamamladın, tohum toprağa düştü!',
 'Fidan oldun! Köklerin derinleşiyor. Düzenli çalışmak seni her gün biraz daha güçlendirecek.',
 'Artık bir kâşifsin. Bilinmeyen konular seni korkutmuyor, merak ettiriyor. İlk yıldızın da yolda!',
 'Yolcu seviyesindesin. Yol uzun ama sen artık yürümeyi biliyorsun. Yeni rengini Ayarlar’dan seçebilirsin.',
 'Akıncı! Hızlısın, cesursun. Zor sorular artık seni durduramıyor.',
 'Alp oldun: dayanıklı ve kararlı. Bu seviyeye gelen her öğrenci emeğinin karşılığını alıyor.',
 'Bilge seviyesi! Ezberden öteye geçtin; artık bilgiler arasında bağ kuruyorsun.',
 'Usta! Konuları sadece biliyor değil, kullanabiliyorsun. Bu fark sınavda net olarak dönecek.',
 'Serdar! Önde yürüyenlerdensin. Arkadaşlarına da örnek oluyorsun, devam!',
 'Kahraman! Pek az öğrenci buraya kadar gelebilir. Disiplinin en büyük silahın.',
 'Bey seviyesine ulaştın. Kendi çalışma düzenini kurdun, şimdi sıra onu korumakta.',
 'Han! Konuların büyük bölümü artık senin hâkimiyetinde. Son düzlüğe yaklaşıyorsun.',
 'Kağan! Kudretli bir bilgi birikimine sahipsin. Gece temaların açıldı; zirve göründü.',
 'Yıldırım! Hızın ve isabetin bir arada. Son seviyeye yalnızca birkaç konu kaldı.',
 'GÖK BÖRÜ! Bütün konuları başarıyla tamamladın. Sen artık efsanesin; bu kararlılık seni hedefine taşıyacak.'];
const YILDIZ_MESAJ=[
 'İlk yıldızın parlıyor! Üç seviyeyi geride bıraktın; düzenli çalışmanın meyvesini topluyorsun.',
 'İkinci yıldız! Artık sınava hazırlanan sıradan bir öğrenci değilsin; hedefi olan bir savaşçısın.',
 'Üçüncü yıldız! Yolun yarısından fazlasını geçtin. Şimdi bırakma zamanı değil.',
 'Dördüncü yıldız! Zirve çok yakın, ama asıl farkı son adımlar yaratır.',
 'Beşinci yıldız! Bütün seviyeleri tamamladın. Gök Börü unvanını hak ettin. Tebrikler!'];
// KAMPÜS Tasarım Sistemi: 11 ortak tema, aynı 22 renk adı. 1. seviyede Okul Mavisi ve Koyu açık; sonraki her seviye bir tema açar.
const TEMALAR={
 'okul-mavisi':{"surface": "#f6f8fb", "surface-raised": "#ffffff", "surface-sunken": "#ecf0f5", "bar": "#e6e8eb", "on-bar": "#1f2933", "ink": "#1a2433", "ink-muted": "#4f5b6b", "line": "#c9d2dd", "line-strong": "#7a8696", "primary": "#1f5fae", "on-primary": "#ffffff", "primary-soft": "#e1ecf9", "accent": "#f2b233", "on-accent": "#3a2600", "accent-ink": "#8a5300", "accent-soft": "#fdf1d8", "success": "#1e7a46", "success-soft": "#dff3e7", "danger": "#b42318", "danger-soft": "#fde7e5", "signature": "#8b95a3", "focus": "#1f5fae", "ad": "Okul Mavisi", "sv": 1, "koyu": 0, "shadow-card": "0 1px 2px rgba(26,36,51,0.08), 0 2px 8px rgba(26,36,51,0.06)", "shadow-pop": "0 8px 24px rgba(26,36,51,0.16)"},
 'koyu':{"surface": "#14181f", "surface-raised": "#1c222b", "surface-sunken": "#0f1218", "bar": "#262d38", "on-bar": "#e6eaf0", "ink": "#e8ecf2", "ink-muted": "#a7b1bf", "line": "#3a4452", "line-strong": "#7b8796", "primary": "#6fa8f0", "on-primary": "#0b1a2e", "primary-soft": "#1d2e46", "accent": "#f2b233", "on-accent": "#2a1b00", "accent-ink": "#f5c35c", "accent-soft": "#3a2c0d", "success": "#5cc38a", "success-soft": "#16301f", "danger": "#f07a6e", "danger-soft": "#3a1a17", "signature": "#6b7583", "focus": "#8dbbf5", "ad": "Koyu", "sv": 1, "koyu": 1, "shadow-card": "0 1px 2px rgba(0,0,0,0.5)", "shadow-pop": "0 8px 24px rgba(0,0,0,0.6)"},
 'klasik':{"surface": "#ffffff", "surface-raised": "#ffffff", "surface-sunken": "#f3f3f3", "bar": "#e6e6e6", "on-bar": "#1f1f1f", "ink": "#1f1f1f", "ink-muted": "#555555", "line": "#d4d4d4", "line-strong": "#7a7a7a", "primary": "#1d6b40", "on-primary": "#ffffff", "primary-soft": "#e3f1e8", "accent": "#f2b233", "on-accent": "#3a2600", "accent-ink": "#8a5300", "accent-soft": "#fdf1d8", "success": "#1e7a46", "success-soft": "#dff3e7", "danger": "#b42318", "danger-soft": "#fde7e5", "signature": "#8e8e8e", "focus": "#1d6b40", "ad": "Klasik (Excel)", "sv": 2, "koyu": 0, "shadow-card": "0 1px 2px rgba(26,36,51,0.08), 0 2px 8px rgba(26,36,51,0.06)", "shadow-pop": "0 8px 24px rgba(26,36,51,0.16)"},
 'orman-yesili':{"surface": "#f5f8f4", "surface-raised": "#ffffff", "surface-sunken": "#eaf0e8", "bar": "#e4e8e2", "on-bar": "#1e2a1f", "ink": "#18241a", "ink-muted": "#4d5c50", "line": "#c6d2c5", "line-strong": "#76857a", "primary": "#276b2b", "on-primary": "#ffffff", "primary-soft": "#e2f0e3", "accent": "#f2b233", "on-accent": "#3a2600", "accent-ink": "#7f4d00", "accent-soft": "#fdf1d8", "success": "#1b6e3f", "success-soft": "#dcefe0", "danger": "#b42318", "danger-soft": "#fde7e5", "signature": "#87938a", "focus": "#276b2b", "ad": "Orman Yeşili", "sv": 3, "koyu": 0, "shadow-card": "0 1px 2px rgba(26,36,51,0.08), 0 2px 8px rgba(26,36,51,0.06)", "shadow-pop": "0 8px 24px rgba(26,36,51,0.16)"},
 'mor':{"surface": "#f8f6fb", "surface-raised": "#ffffff", "surface-sunken": "#efebf5", "bar": "#e8e5ee", "on-bar": "#241f2e", "ink": "#221c2e", "ink-muted": "#55506a", "line": "#d3cde0", "line-strong": "#7f7892", "primary": "#6a3fb5", "on-primary": "#ffffff", "primary-soft": "#eee6fa", "accent": "#f2b233", "on-accent": "#3a2600", "accent-ink": "#8a5300", "accent-soft": "#fdf1d8", "success": "#1e7a46", "success-soft": "#dff3e7", "danger": "#b42318", "danger-soft": "#fde7e5", "signature": "#9a93a8", "focus": "#6a3fb5", "ad": "Mor", "sv": 4, "koyu": 0, "shadow-card": "0 1px 2px rgba(26,36,51,0.08), 0 2px 8px rgba(26,36,51,0.06)", "shadow-pop": "0 8px 24px rgba(26,36,51,0.16)"},
 'turkuaz':{"surface": "#f4f9fa", "surface-raised": "#ffffff", "surface-sunken": "#e8f2f4", "bar": "#e2eaec", "on-bar": "#18292d", "ink": "#162a2e", "ink-muted": "#4a5d61", "line": "#c8d9dc", "line-strong": "#738a8e", "primary": "#0b6e80", "on-primary": "#ffffff", "primary-soft": "#dff3f6", "accent": "#f2b233", "on-accent": "#3a2600", "accent-ink": "#8a5300", "accent-soft": "#fdf1d8", "success": "#1e7a46", "success-soft": "#dff3e7", "danger": "#b42318", "danger-soft": "#fde7e5", "signature": "#8fa2a5", "focus": "#0b6e80", "ad": "Turkuaz", "sv": 5, "koyu": 0, "shadow-card": "0 1px 2px rgba(26,36,51,0.08), 0 2px 8px rgba(26,36,51,0.06)", "shadow-pop": "0 8px 24px rgba(26,36,51,0.16)"},
 'gul-kurusu':{"surface": "#fbf7f7", "surface-raised": "#ffffff", "surface-sunken": "#f3ebec", "bar": "#ece6e7", "on-bar": "#2e1f22", "ink": "#2b1d20", "ink-muted": "#5e4c50", "line": "#ddd0d2", "line-strong": "#8a7a7d", "primary": "#94424f", "on-primary": "#ffffff", "primary-soft": "#f6e6e9", "accent": "#f2b233", "on-accent": "#3a2600", "accent-ink": "#8a5300", "accent-soft": "#fdf1d8", "success": "#1e7a46", "success-soft": "#dff3e7", "danger": "#b42318", "danger-soft": "#fde7e5", "signature": "#a8989b", "focus": "#94424f", "ad": "Gül Kurusu", "sv": 6, "koyu": 0, "shadow-card": "0 1px 2px rgba(26,36,51,0.08), 0 2px 8px rgba(26,36,51,0.06)", "shadow-pop": "0 8px 24px rgba(26,36,51,0.16)"},
 'kehribar':{"surface": "#fcf9f3", "surface-raised": "#ffffff", "surface-sunken": "#f4eee2", "bar": "#ede7db", "on-bar": "#2e2414", "ink": "#2b2112", "ink-muted": "#5f5340", "line": "#e0d5c2", "line-strong": "#8c7f6a", "primary": "#8f5400", "on-primary": "#ffffff", "primary-soft": "#fbeed6", "accent": "#f2b233", "on-accent": "#3a2600", "accent-ink": "#8a5300", "accent-soft": "#fdf1d8", "success": "#1e7a46", "success-soft": "#dff3e7", "danger": "#b42318", "danger-soft": "#fde7e5", "signature": "#a89c88", "focus": "#8f5400", "ad": "Kehribar", "sv": 7, "koyu": 0, "shadow-card": "0 1px 2px rgba(26,36,51,0.08), 0 2px 8px rgba(26,36,51,0.06)", "shadow-pop": "0 8px 24px rgba(26,36,51,0.16)"},
 'grafit':{"surface": "#f5f6f7", "surface-raised": "#ffffff", "surface-sunken": "#eceef0", "bar": "#e3e5e8", "on-bar": "#1d2228", "ink": "#1b2026", "ink-muted": "#50575f", "line": "#cfd3d8", "line-strong": "#7b828b", "primary": "#3d4a5c", "on-primary": "#ffffff", "primary-soft": "#e7eaee", "accent": "#f2b233", "on-accent": "#3a2600", "accent-ink": "#8a5300", "accent-soft": "#fdf1d8", "success": "#1e7a46", "success-soft": "#dff3e7", "danger": "#b42318", "danger-soft": "#fde7e5", "signature": "#959ba2", "focus": "#3d4a5c", "ad": "Grafit", "sv": 8, "koyu": 0, "shadow-card": "0 1px 2px rgba(26,36,51,0.08), 0 2px 8px rgba(26,36,51,0.06)", "shadow-pop": "0 8px 24px rgba(26,36,51,0.16)"},
 'gece-mavisi':{"surface": "#0e1626", "surface-raised": "#15203a", "surface-sunken": "#0a101c", "bar": "#1c2943", "on-bar": "#e3e9f5", "ink": "#e6ecf7", "ink-muted": "#a3b0c6", "line": "#2c3a57", "line-strong": "#6b7a96", "primary": "#7fb0ff", "on-primary": "#081325", "primary-soft": "#1a2d52", "accent": "#f2b233", "on-accent": "#2a1b00", "accent-ink": "#f5c35c", "accent-soft": "#3a2c0d", "success": "#5cc38a", "success-soft": "#14301f", "danger": "#f07a6e", "danger-soft": "#3a1a17", "signature": "#5b6884", "focus": "#9cc2ff", "ad": "Gece Mavisi", "sv": 9, "koyu": 1, "shadow-card": "0 1px 2px rgba(0,0,0,0.5)", "shadow-pop": "0 8px 24px rgba(0,0,0,0.6)"},
 'yuksek-kontrast':{"surface": "#000000", "surface-raised": "#000000", "surface-sunken": "#000000", "bar": "#000000", "on-bar": "#ffffff", "ink": "#ffffff", "ink-muted": "#e0e0e0", "line": "#ffffff", "line-strong": "#ffffff", "primary": "#ffe500", "on-primary": "#000000", "primary-soft": "#2b2600", "accent": "#00e5ff", "on-accent": "#000000", "accent-ink": "#00e5ff", "accent-soft": "#002a30", "success": "#3dff8b", "success-soft": "#003318", "danger": "#ff6b6b", "danger-soft": "#330000", "signature": "#bdbdbd", "focus": "#ffe500", "ad": "Yüksek Kontrast", "sv": 10, "koyu": 1, "shadow-card": "none", "shadow-pop": "none"}};
const TEMA_ESKI={gunduz:'okul-mavisi',gece:'koyu'};
function seviyeBilgi(){const L=kapsamKonular();const T=L.length;const C=L.filter(k=>(D.konu[k]||{}).asama==='tamam').length;
  const gerek=n=>Math.ceil(n*T/15);let tam=0;if(T)for(let n=1;n<=15;n++){if(C>=gerek(n))tam=n;else break}
  const su=Math.min(15,tam+1);return {T,C,tam,su,yildiz:tam>=15?5:Math.floor(tam/3),sonraki:tam<15?gerek(tam+1):T,onceki:tam?gerek(tam):0}}
function acikTemalar(){const diger=Object.values(D.alanVeri||{}).filter(Boolean).map(v=>v.enYuksekSeviye||1);const ust=(typeof yoneticiMi==='function'&&yoneticiMi())?15:Math.max(D.enYuksekSeviye||1,seviyeBilgi().su,...diger);return Object.keys(TEMALAR).filter(t=>(!TEMALAR[t].ek||yoneticiMi())&&(!TEMALAR[t].sv||TEMALAR[t].sv<=ust))}
const BAR_RENK=[['','Temanın çubuk rengi','#e6e8eb'],['#e6e8eb','Açık gri (varsayılan)'],['#ffffff','Beyaz'],['#dbeafe','Açık mavi'],['#dcfce7','Açık yeşil'],['#fef3c7','Açık sarı'],['#fce7f3','Açık pembe'],['#ede9fe','Açık mor'],['#1e3a8a','Lacivert'],['#14532d','Koyu yeşil'],['#1f2937','Antrasit'],['#000000','Siyah']];
function kontrastYazi(hex){const L=h=>{const c=String(h).replace('#','');const f=i=>{let v=parseInt(c.substr(i,2),16)/255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(0)+.7152*f(2)+.0722*f(4)};const l=L(hex),k=(a,b)=>(Math.max(a,b)+.05)/(Math.min(a,b)+.05);return k(l,L('#111827'))>=k(l,1)?'#111827':'#ffffff'}
function aktifTema(){let t=D.ayar.tema;if(!TEMALAR[t]){t=TEMA_ESKI[t]||'okul-mavisi';D.ayar.tema=t}return (acikTemalar().includes(t)&&TEMALAR[t])||TEMALAR['okul-mavisi']}
function temaUygula(){
  const t=aktifTema();const r=document.documentElement.style;const set=(a,b)=>r.setProperty(a,b);
  // Tasarım sistemi adları
  ['surface','surface-raised','surface-sunken','ink','ink-muted','line','line-strong','primary','on-primary','primary-soft','accent','on-accent','accent-ink','accent-soft','success','success-soft','danger','danger-soft','signature','focus','shadow-card','shadow-pop'].forEach(n=>set('--'+n,t[n]));
  // Uygulamanın eski değişken adları aynı değerlere bağlanır
  set('--bg',t.surface);set('--kart',t['surface-raised']);set('--batik',t['surface-sunken']);set('--yazi',t.ink);set('--soluk',t['ink-muted']);set('--cizgi',t.line);set('--cizgi2',t['line-strong']);
  set('--ana',t.primary);set('--anaYazi',t['on-primary']);set('--ana2',t['primary-soft']);
  set('--iyi',t.success);set('--iyi2',t['success-soft']);set('--kotu',t.danger);set('--kotu2',t['danger-soft']);set('--orta',t['accent-ink']);set('--orta2',t['accent-soft']);
  document.body.classList.toggle('odaOkul',okulModu());set('--golge',t['shadow-card']);set('--on-success',kontrastYazi(t.success));set('--on-danger',kontrastYazi(t.danger));set('--iyiYazi',kontrastYazi(t.success));set('--golge2',t['shadow-pop']);
  const bar=D.ayar.bar||t.bar;const barYazi=D.ayar.bar?kontrastYazi(bar):t['on-bar'];set('--bar',bar);set('--barYazi',barYazi);set('--on-bar',barYazi);
  set('--fs',Math.min(25,Math.max(17,D.ayar.fs||17))+'px');document.body.classList.toggle('koyuTema',!!t.koyu);document.body.classList.toggle('yuksekKontrast',D.ayar.tema==='yuksek-kontrast');
  if(AND&&AND.durumCubugu){try{if(document.getElementById('mcGiris'))AND.durumCubugu('#000000',false);else AND.durumCubugu(bar,kontrastYazi(bar)==='#111827')}catch(e){}}
}

// ---------- Durum / kayıt ----------
const ANAHTAR='derskocum_v1';
const musaitVarsayilan=()=>({0:{bas:'17:30',dk:120},1:{bas:'17:30',dk:120},2:{bas:'17:30',dk:120},3:{bas:'17:30',dk:120},4:{bas:'17:30',dk:120},5:{bas:'10:00',dk:300},6:{bas:'10:00',dk:300}});
const VARSAYILAN=()=>({v:3,olusturma:Date.now(),
  profil:{ad:'',okul:'',il:'',ilce:'',sinif:'12',okulTur:'',bolum:'',puanTuru:'SAY',sinavlar:['TYT','AYT'],tel:'',eposta:'',veliTel:'',ogretmen:'',diploma:'',unvan:'Öğrenci',ilk:true,adim:0,tarih:{}},
  musait:musaitVarsayilan(),
  ayar:{tema:'okul-mavisi',otoTema:true,bar:'',fs:17,ses:true,titres:true,bildirim:false,bildirimSaat:'19:00'},
  konu:{}, gorulen:{}, oturum:null, yanlis:[], denemeler:[], hedefler:[], plan:null, planGecmis:[], testler:[],
  gunluk:{}, notlar:[], oneri:[], taslak:{}, seri:{gun:0,son:'',enUzun:0}, enYuksekSeviye:1, yildizGor:0, alan:'yks', alanVeri:{}, yazililar:[]});
// YKS ve Okul Yazılıları alanlarının ilerlemeleri birbirinden ayrı tutulur
const ALAN_ALAN=['konu','plan','planGecmis','yanlis','enYuksekSeviye','yildizGor','oturum','testler'];
const ALAN_BOS=()=>({konu:{},plan:null,planGecmis:[],yanlis:[],enYuksekSeviye:1,yildizGor:0,oturum:null,testler:[]});
function alanDegistir(yeni){if(D.alan===yeni)return;anlik();const eski=D.alan||'yks';const sakla={};ALAN_ALAN.forEach(f=>sakla[f]=D[f]);D.alanVeri=D.alanVeri||{};D.alanVeri[eski]=sakla;const v=Object.assign(ALAN_BOS(),D.alanVeri[yeni]||{});ALAN_ALAN.forEach(f=>D[f]=v[f]);D.alanVeri[yeni]=null;D.alan=yeni;planGuncel();kaydet(true);temaUygula();gecmis=[];git('ana');toast(yeni==='okul'?'🏫 Okul Yazılıları alanına geçtin.':'🎓 YKS Hazırlık alanına geçtin.')}
let D;
// Bozuk ya da elle değiştirilmiş kayıt/yedek dosyalarında alan türlerini düzeltir (uygulama çökmesin, veri kaybolmasın)
function turDuzelt(x){const v=VARSAYILAN();if(!x||typeof x!=='object'||Array.isArray(x))return x;Object.keys(v).forEach(k=>{const d=v[k];if(x[k]==null)return;if(Array.isArray(d)&&!Array.isArray(x[k]))x[k]=d;else if(d&&typeof d==='object'&&!Array.isArray(d)&&(typeof x[k]!=='object'||Array.isArray(x[k])))x[k]=d});return x}
// Renkli not HTML’i için güvenli temizleyici: yalnız biçim etiketleri ve renk/kalınlık stilleri kalır, betik ve olay öznitelikleri atılır
function temizHtml(h){try{const doc=new DOMParser().parseFromString('<div>'+String(h||'')+'</div>','text/html');const IZIN={B:1,STRONG:1,I:1,EM:1,U:1,BR:1,DIV:1,P:1,SPAN:1,FONT:1,UL:1,OL:1,LI:1,S:1,MARK:1};
  const gez=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===1){if(!IZIN[c.tagName]){if(/^(SCRIPT|STYLE|IFRAME|OBJECT|EMBED|LINK|META|SVG|MATH|TEMPLATE)$/.test(c.tagName)){c.remove();return}const t=doc.createTextNode(c.textContent);c.replaceWith(t);return}
    [...c.attributes].forEach(at=>{const ad=at.name.toLowerCase();if(ad==='style'){const st=(at.value.match(/(?:^|;)\s*(color|background-color|font-weight|font-style|text-decoration)\s*:\s*[#\w\s(),.%-]+/gi)||[]).join(';');if(st&&!/url\(|expression/i.test(st))c.setAttribute('style',st.replace(/^;/,''));else c.removeAttribute('style')}else if(ad==='color'&&c.tagName==='FONT'&&/^[#\w]+$/.test(at.value)){}else c.removeAttribute(at.name)});gez(c)}else if(c.nodeType!==3)c.remove()})};
  const kok=doc.body.firstChild;gez(kok);return kok.innerHTML}catch(e){return esc(String(h||'').replace(/<[^>]*>/g,''))}}
function goc(v){ // eski sürümlerden veri taşıma: kişisel kayıtlar korunur
  if(!v||v.v>=3)return v;
  try{localStorage.setItem('derskocum_guncelleme_oncesi_yedek_'+gun()+'_v'+(v.v||1),JSON.stringify(v))}catch(e){}
  const n=VARSAYILAN();const p=v.profil||{};
  n.profil=Object.assign(n.profil,{ad:p.ad||'',okul:p.okul||'',il:p.il||'',ilce:p.ilce||'',sinif:p.sinif||'12',ogretmen:p.ogretmen||'',unvan:p.unvan||'Öğrenci',ilk:true,adim:0});
  const a=v.ayar||{};n.ayar=Object.assign(n.ayar,{bar:a.bar||'',fs:a.fs||16,ses:a.ses!==false,titres:a.titres!==false,bildirim:!!a.bildirim,bildirimSaat:a.bildirimSaat||'19:00',surum:a.surum});
  n.gunluk=v.gunluk||{};n.seri=Object.assign(n.seri,v.seri||{});n.notlar=v.notlar||[];n.oneri=v.oneri||[];
  n.denemeler=(v.denemeler||[]).filter(x=>!x.sim).map(x=>Object.assign({},x,{eski:1}));
  n.testler=(v.testler||[]).map(t=>({id:t.id,tarih:t.tarih,tur:'eski',baslik:t.baslik,top:t.top,d:t.d,y:t.y,b:t.b}));
  n.yanlis=(v.yanlis||[]).filter(w=>w.q&&(w.q.gen||String(w.q.id||'').startsWith('t'))).map(w=>({id:w.id,t:'mc',konu:w.q.k,veri:Object.assign({t:'mc'},w.q),tarih:w.tarih,kutu:w.kutu||0,vade:w.vade||Date.now(),ogrenildi:!!w.ogrenildi}));
  n.eski={surum:v.v||1,sev:v.sev||{},temaSeviye:v.temaSeviye||1};
  n.goc={tarih:Date.now(),eskiSurum:v.v||1};
  return n}
function yukle(){
  let ham=null;try{ham=localStorage.getItem(ANAHTAR)}catch(e){}
  let veri=null;
  if(ham){try{veri=JSON.parse(ham)}catch(e){veri=null;try{localStorage.setItem(ANAHTAR+'_bozuk_'+Date.now(),ham)}catch(_){}}}
  if(!veri&&AND&&AND.yedekOku){try{const y=AND.yedekOku();if(y){veri=JSON.parse(y);setTimeout(()=>toast('Kayıtların yedekten geri yüklendi.'),800)}}catch(e){}}
  veri=turDuzelt(goc(veri));
  D=Object.assign(VARSAYILAN(),veri||{});
  const v=VARSAYILAN();
  D.profil=Object.assign(v.profil,D.profil||{});D.ayar=Object.assign(v.ayar,D.ayar||{});D.seri=Object.assign(v.seri,D.seri||{});D.musait=Object.assign(v.musait,D.musait||{});
  if(!D.planGoc22){D.planGoc22=1;for(let g=0;g<7;g++){D.musait[g]=Object.assign({bas:g>=5?'10:00':'17:30'},D.musait[g]||{},{dk:g>=5?300:120})}if(D.plan)D.plan.hafta='';}
  if(!Array.isArray(D.profil.sinavlar))D.profil.sinavlar=['TYT','AYT'];
  if(!D.goc24){D.goc24=Date.now();const p=D.profil; // 2.4.0: isim ve iletişim bilgileri artık tutulmuyor
    try{if(p.ad||p.tel||p.eposta||p.veliTel)localStorage.setItem('derskocum_guncelleme_oncesi_yedek_'+gun()+'_v24',JSON.stringify({profil:{okul:p.okul,il:p.il,ilce:p.ilce,sinif:p.sinif,puanTuru:p.puanTuru}}))}catch(e){}
    ['tel','eposta','veliTel','ogretmen'].forEach(k=>p[k]='');if(!p.okulAlan&&{SAY:1,EA:1,'SÖZ':1,'DİL':1}[p.puanTuru]&&!p.ilk)p.okulAlan=p.puanTuru;
    if(p.il&&window.ILLER&&!ILLER[p.il]){const b=Object.keys(ILLER).find(x=>x.toLocaleLowerCase('tr')===String(p.il).trim().toLocaleLowerCase('tr'));p.il=b||'';if(!b)p.ilce=''}
    if(p.il&&p.ilce&&window.ILLER&&ILLER[p.il]){const b=ILLER[p.il].find(x=>x.toLocaleLowerCase('tr')===String(p.ilce).trim().toLocaleLowerCase('tr'));p.ilce=b||''}}
}
let kayitZ=null;window.__kayitHata='';
// Kayıt sonucu gerçekten yoklanır: yerel depoya yazılan metin geri okunarak doğrulanır, Android dosya yedeğinin sonucu da kontrol edilir.
function kayitYaz(){if(window.__silindi)return true;let s;try{s=JSON.stringify(D)}catch(e){return kayitSonuc('Veri hazırlanamadı.')}
  let yerelOk=false,dosyaOk=null,hata='';
  try{localStorage.setItem(ANAHTAR,s);yerelOk=localStorage.getItem(ANAHTAR)===s;if(!yerelOk)hata='Yazılan kayıt doğrulanamadı.'}catch(e){hata=(e&&e.name==='QuotaExceededError')?'Depolama dolu.':'Yerel depolamaya yazılamadı.'}
  if(AND&&AND.yedekYaz){try{const r=AND.yedekYaz(s);dosyaOk=(r===undefined||r===null)?true:(r===true||r==='tamam');if(!dosyaOk&&!hata)hata='Dosya yedeği yazılamadı'+(typeof r==='string'&&r?' ('+r+')':'')+'.'}catch(e){dosyaOk=false;if(!hata)hata='Dosya yedeği yazılamadı.'}}
  // En az bir kalıcı kopya sağlamsa veri kaybolmaz; ikisi de başarısızsa kayıt başarısızdır.
  const ok=yerelOk||dosyaOk===true;return kayitSonuc(ok?'':hata||'Kayıt yapılamadı.',ok&&hata?hata:'')}
function kayitSonuc(hata,uyari){const k=$('#kayitDurum');const t=new Date();const ss=String(t.getHours()).padStart(2,'0')+':'+String(t.getMinutes()).padStart(2,'0');
  if(hata){if(k){k.textContent='⚠️ Kaydedilemedi · '+ss;k.style.color='#dc2626'}if(window.__kayitHata!==hata||Date.now()-(window.__kayitHataZ||0)>4000){window.__kayitHataZ=Date.now();window.__kayitHata='';toast('⚠️ Kayıt yapılamadı: '+hata+' Lütfen yedek alın.')}window.__kayitHata=hata;return false}
  window.__kayitHata='';if(k){k.textContent=(uyari?'Kaydedildi (yedek uyarısı) · ':'Otomatik kaydedildi · ')+ss;k.style.color=uyari?'#b45309':''}return true}
function kaydet(hemen){if(window.__silindi)return true; // her değişiklik kendiliğinden kaydedilir
  clearTimeout(kayitZ);
  if(hemen)return kayitYaz();kayitZ=setTimeout(kayitYaz,300);return true}
// Kullanıcıya “kaydedildi” demeden önce kaydı hemen yapar ve sonucu yoklar
function kaydetBildir(mesaj){if(kaydet(true)){if(mesaj)toast(mesaj);return true}return false}
function dosyaSonucu(r){return typeof r==='string'&&r.length>0&&!/^Hata/i.test(r)}
window.addEventListener('pagehide',()=>kaydet(true));
document.addEventListener('visibilitychange',()=>{if(document.hidden)kaydet(true)});

// ---------- Geri Al / İleri Al ----------
const GERI=[];
function anlik(){GERI.push(JSON.stringify(Object.assign({},D,{oturum:null})));if(GERI.length>15)GERI.shift();}
function geriAl(){if(!GERI.length){toast('Geri alınacak işlem yok.');return}const at=D.oturum;D=JSON.parse(GERI.pop());D.oturum=at;sonrakiCiz('Geri alındı.')}
function sonrakiCiz(m){temaUygula();kaydet(true);git(mevcut,window._ekranArg,true);toast(m)}

// ---------- Sınav tarihleri ve geri sayım ----------
function sinavTarihi(kod){const o=(D.profil.tarih||{})[kod];if(o)return o;const s=SINAVLAR.find(x=>x[0]===kod);return s?s[2]:''}
function kalanGun(iso){if(!iso)return null;const ms=new Date(iso)-new Date();return ms<0?-1:Math.floor(ms/864e5)}
function yaklasanYazililar(){const bugun=gun();return (D.yazililar||[]).filter(y=>y.tarih&&y.tarih>=bugun).sort((a,b)=>a.tarih.localeCompare(b.tarih))}
function yksSayac(){const el=$('#sayac');if(!el)return;if(okulModu()){const y=yaklasanYazililar()[0];if(!y){el.innerHTML='📝 <small>Yazılı ekle</small>';el.title='Yazılı tarihlerini ekle';return}const g=Math.round((new Date(y.tarih)-new Date(gun()))/864e5);el.innerHTML=g>0?`📝 <b>${g}</b><small>gün</small>`:'📝 <b>Bugün!</b>';el.title=(DERS[y.ders]?DERS[y.ders].ad:'')+' yazılısına kalan gün';return}
  const iso=sinavTarihi('TYT')||YKS_TARIH;const g=kalanGun(iso);
  el.innerHTML=g==null?'⏳ YKS':g>0?`⏳ <b>${g}</b><small>gün</small>`:g===0?'⏳ <b>Son gün!</b>':'⏳ <small>Tarih geçti</small>';
  el.title='YKS’ye kalan gün'}
function sayacModal(){if(okulModu()&&!yaklasanYazililar().length){git('yazililar');return}const YZ=okulModu()?yaklasanYazililar().slice(0,6).map(y=>{const g=Math.round((new Date(y.tarih)-new Date(gun()))/864e5);return `<div class="liste"><div class="oge"><span style="font-size:1.4em">📝</span><div class="orta"><b>${esc(DERS[y.ders]?DERS[y.ders].ad:y.ders)} yazılısı</b><small class="soluk">${new Date(y.tarih).toLocaleDateString('tr-TR',{day:'numeric',month:'long',weekday:'long'})}</small></div><b>${g?g+' gün':'Bugün'}</b></div></div>`}).join(''):'';
const L=SINAVLAR.filter(s=>s[0]==='TYT'||D.profil.sinavlar.includes(s[0])).filter(s=>sinavTarihi(s[0]));
  const satirlar=L.map(s=>{const iso=sinavTarihi(s[0]);const ms=new Date(iso)-new Date();const g=Math.floor(ms/864e5),sa=Math.floor(ms%864e5/36e5);
    return `<div class="liste"><div class="oge"><span style="font-size:1.4em">${s[0]==='MSU'?'🎖️':'📅'}</span><div class="orta"><b>${esc(s[1])}</b><small class="soluk">${new Date(iso).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric',weekday:'long'})}</small></div><b>${ms>0?g+' gün '+sa+' sa':'Geçti'}</b></div></div>`}).join('');
  modal(`<h2>⏳ Sınavlarıma kalan süre</h2>${YZ}${satirlar||'<p class="soluk">Sınav seçmedin.</p>'}<p class="soluk kucuk">Tarihler ÖSYM 2027 Sınav Takvimi’ne göredir. ÖSYM bir tarihi değiştirirse Profil ekranından düzeltebilirsin.</p><div class="izgara2"><button class="btn cizgi" onclick="modalKapat();git('profil')">Tarihleri düzenle</button><button class="btn" onclick="modalKapat()">Tamam</button></div>`)}

// ---------- Yardımcılar ----------
let toastZ;
function toast(m,geriAlF,sure){m=String(m);if(window.__kayitHata&&/kaydedildi|eklendi|güncellendi|uygulandı|yerleşti|yüklendi/i.test(m)&&!/Kayıt yapılamadı|Kaydedilemedi/.test(m)){m='⚠️ İşlem yapıldı ama kaydedilemedi: '+window.__kayitHata+' Lütfen yedek alın.';geriAlF=null}m=m.replace(/(?:[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{2705}\u{274C}]\u{FE0F}?|\u{FE0F})\s?/gu,'').trim();const t=$('#toast');t.innerHTML='<span>'+m+'</span>'+(geriAlF?'<button>Geri Al</button>':'');t.classList.add('goster');clearTimeout(toastZ);if(geriAlF)t.querySelector('button').onclick=()=>{geriAlF();t.classList.remove('goster')};toastZ=setTimeout(()=>t.classList.remove('goster'),sure||(geriAlF?6000:2600))}
function modal(html,kapaninca){const m=$('#modal');m.innerHTML='<div class="pencere">'+html+'</div>';m.classList.remove('gizli');m.onclick=e=>{if(e.target===m)modalKapat()};m._kapan=kapaninca;return m.firstChild}
function modalKapat(){const m=$('#modal');if(m.classList.contains('gizli'))return;m.classList.add('gizli');m.innerHTML='';if(m._kapan){const f=m._kapan;m._kapan=null;f()}}
function onay(mesaj,evet,yazi){const p=modal('<h2>'+mesaj+'</h2><div class="izgara2"><button class="btn cizgi" id="oHayir">Vazgeç</button><button class="btn kirmizi" id="oEvet">'+(yazi||'Evet')+'</button></div>');$('#oHayir',p).onclick=modalKapat;$('#oEvet',p).onclick=()=>{modalKapat();evet()}}
function titret(ms){if(D.ayar.titres&&AND&&AND.titret){try{AND.titret(ms||30)}catch(e){}}else if(D.ayar.titres&&navigator.vibrate)navigator.vibrate(ms||30)}
let AC;function ses(tur){if(!D.ayar.ses)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const notlar={dogru:[[660,.08],[880,.12]],yanlis:[[220,.15]],kutlama:[[523,.1],[659,.1],[784,.1],[1047,.25]],bitti:[[880,.2],[660,.2],[880,.3]]}[tur]||[];let t=AC.currentTime;notlar.forEach(([f,d])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=tur==='yanlis'?'triangle':'sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.18,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.02);t+=d*.9})}catch(e){}}
function halka(oran,ic,renk,boyut){boyut=boyut||86;const r=boyut/2-8,c=2*Math.PI*r;return `<div class="halka" style="width:${boyut}px;height:${boyut}px"><svg width="${boyut}" height="${boyut}"><circle cx="${boyut/2}" cy="${boyut/2}" r="${r}" stroke="var(--cizgi)" stroke-width="9" fill="none"/><circle cx="${boyut/2}" cy="${boyut/2}" r="${r}" stroke="${renk||'var(--ana)'}" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-Math.max(0,Math.min(1,oran)))}" style="transition:stroke-dashoffset .8s"/></svg><b>${ic}</b></div>`}
function konfeti(guc){const cv=$('#konfeti'),ctx=cv.getContext('2d');cv.width=innerWidth*devicePixelRatio;cv.height=innerHeight*devicePixelRatio;ctx.scale(devicePixelRatio,devicePixelRatio);
  const renk=['#f43f5e','#f59e0b','#10b981','#3b82f6','#8b5cf6','#ec4899','#facc15','#22d3ee'];const n=guc||140;const P=[];
  for(let i=0;i<n;i++){const sol=i%2===0;P.push({x:sol?0:innerWidth,y:innerHeight*.75,vx:(sol?1:-1)*(4+Math.random()*9),vy:-(9+Math.random()*12),r:4+Math.random()*6,c:renk[i%renk.length],a:Math.random()*6,va:(Math.random()-.5)*.4,s:Math.random()<.5})}
  let t=0;(function ciz(){ctx.clearRect(0,0,innerWidth,innerHeight);P.forEach(p=>{p.vy+=.32;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.fillStyle=p.c;if(p.s)ctx.fillRect(-p.r,-p.r/2,p.r*2,p.r);else{ctx.beginPath();ctx.arc(0,0,p.r/1.4,0,7);ctx.fill()}ctx.restore()});t++;if(t<190)requestAnimationFrame(ciz);else ctx.clearRect(0,0,innerWidth,innerHeight)})()}
function bugunLog(){const g=gun();return D.gunluk[g]=D.gunluk[g]||{soru:0,dogru:0,dk:0,test:0}}
function seriGuncelle(){const g=gun();if(D.seri.son===g)return;const dun=gun(Date.now()-864e5);D.seri.gun=D.seri.son===dun?D.seri.gun+1:1;D.seri.son=g;D.seri.enUzun=Math.max(D.seri.enUzun,D.seri.gun);ustGuncelle()}
function yildizHtml(n,buyuk){let s='';for(let i=0;i<5;i++)s+=`<span class="yz${i<n?' dolu':''}${buyuk?' b':''}">★</span>`;return `<span class="yildizlar">${s}</span>`}

// ---------- Seviye atlama kontrolü ----------
function seviyeKontrol(){const b=seviyeBilgi();const once=D.enYuksekSeviye||1;const yOnce=D.yildizGor||0;
  if(b.su>once){D.enYuksekSeviye=b.su;const s=SEVIYELER[b.su-1];
    if(D.ayar.otoTema&&!yoneticiMi()&&b.su>=2){const yeni=Object.keys(TEMALAR).find(k=>TEMALAR[k].sv===b.su);if(yeni)D.ayar.tema=yeni}temaUygula();kaydet(true);
    setTimeout(()=>{konfeti(240);ses('kutlama');titret(90);
      modal(`<div class="kutlamaKutu" style="--c:${s.ana}"><div class="kIkon">${s.ikon}</div><h2>Seviye ${s.no}: ${s.ad}</h2><p>${esc(seviyeMesaj(b.su,b.tam))}</p>${b.su>=2?`<p class="soluk kucuk">Yeni tema açıldı: <b>${s.ikon} ${s.ad}</b>${D.ayar.otoTema?' (uygulandı)':''}</p>`:''}</div><button class="btn tam" id="kTamam">Harika!</button>`,()=>{git(mevcut,window._ekranArg,true);yildizKontrol()});$('#kTamam').onclick=modalKapat},500);
    return true}
  yildizKontrol();return false}
function seviyeMesaj(su,tam){return tam>=15?SEVIYE_MESAJ[14]:su===15?'Gök Börü seviyesine ulaştın! Son konuları da başar ve efsane ol.':SEVIYE_MESAJ[su-1]}
function yildizKontrol(){const b=seviyeBilgi();if(b.yildiz>(D.yildizGor||0)){D.yildizGor=b.yildiz;kaydet(true);
  setTimeout(()=>{konfeti(180);ses('kutlama');modal(`<div class="kutlamaKutu" style="--c:#f59e0b"><div class="kIkon">⭐</div><h2>${b.yildiz}. yıldız!</h2>${yildizHtml(b.yildiz,1)}<p>${esc(YILDIZ_MESAJ[b.yildiz-1])}</p></div><button class="btn tam" onclick="modalKapat()">Devam</button>`)},400)}}

// ---------- Rota ----------
const EKRAN={};let mevcut='ana',gecmis=[];
function git(ad,arg,geriDegil){if(!EKRAN[ad])return;if(!geriDegil&&mevcut!==ad&&mevcut!=='oturum'&&mevcut!=='yzEt')gecmis.push([mevcut,window._ekranArg]);if(gecmis.length>30)gecmis.shift();
  if(mevcut==='yarismaOyun'&&ad!=='yarismaOyun'&&typeof yrTemizle==='function'){yrTemizle();yrSesDur()}mevcut=ad;window._ekranArg=arg;document.body.classList.toggle('yrMod',ad==='yarismaOyun');$$('#alt button').forEach(b=>b.classList.toggle('aktif',b.dataset.git===ad||EKRAN[ad].sekme===b.dataset.git));
  const e=$('#ekran');e.scrollTop=0;$('#alt').classList.toggle('gizli',!!EKRAN[ad].tamEkran);$('#ust').classList.toggle('gizli',!!EKRAN[ad].ustYok);
  EKRAN[ad].ciz(e,arg);ustGuncelle(EKRAN[ad].baslik?EKRAN[ad].baslik(arg):null);geriDugme()}
const KOK_EKRAN=['ana','plan','dersler','yanlis','hedefler','yazililar'];
function geriDugme(){const m=$('#menuBtn');if(!m)return;const kok=KOK_EKRAN.includes(mevcut)||!!(EKRAN[mevcut]&&EKRAN[mevcut].tamEkran);m.textContent=kok?'☰':'‹';m.classList.toggle('geriBtn',!kok);m.setAttribute('aria-label',kok?'Menü':'Geri')}
function geri(){if(!$('#modal').classList.contains('gizli')){modalKapat();return true}if(!$('#cekmece').classList.contains('gizli')){$('#cekmece').classList.add('gizli');return true}
  if(mevcut==='oturum'){oturumCikis();return true}
  if(mevcut==='yzEt'){yzCik(window._ekranArg);return true}
  if(mevcut==='giris'&&!D.rol){return false}
  if(mevcut==='kurulum'&&D.profil.ilk){return false}
  if(gecmis.length){const [a,arg]=gecmis.pop();git(a,arg,true);return true}
  if(mevcut==='odalar')return false;if(mevcut!=='ana'){git('ana',null,true);return true}git('odalar',null,true);return true}
window.onAndroidBack=()=>geri()?'handled':'exit';
function ustGuncelle(baslik){const ub=$('#ust');if(ub)ub.classList.toggle('dar',mevcut!=='ana');const b5=$('#alt button:last-child');if(b5){const ok=okulModu();b5.dataset.git=ok?'yazililar':'hedefler';b5.innerHTML=ok?'<i>📝</i><span>Yazılılarım</span>':'<i>🎯</i><span>'+(yoneticiMi()?'YÖK Atlas':'Hedefim')+'</span>'}if(baslik!=null)$('#baslik').textContent=baslik;const p=D.profil;const sb=$('#seviyeRozet');if(sb){const ad=yoneticiMi()?'':p.ad||'';const L=ad.trim().split(/\s+/).filter(Boolean);if(L.length){const soy=L.length>1?L.pop():'';sb.classList.add('adRozet');sb.dataset.harf=((L[0]||soy)[0]+(L.length&&soy?soy[0]:'')).toLocaleUpperCase('tr');sb.setAttribute('aria-label','Profilim ve seviyem');sb.innerHTML=`<span>${esc(L.join(' '))}</span>${soy?`<span>${esc(soy)}</span>`:''}`;sb.title='Seviye '+seviyeBilgi().su+' · Seviyelerim'}else{sb.classList.remove('adRozet');sb.textContent=yoneticiMi()?'Öğretmen':'Seviye '+seviyeBilgi().su;sb.title=yoneticiMi()?'Öğretmen Paneli':'Seviyem'}}$('#imzaKisi').textContent=yoneticiMi()?(p.yonAd||p.ad||''):p.ad?(p.ad+(p.sinif?' · '+(p.sinif==='Mezun'?'Mezun':p.sinif+'. sınıf'):'')):'';yksSayac()}

// ---------- Çekmece menüsü ----------
function cekmeceAc(){const a=$('#cekmece aside');const b=seviyeBilgi();const s=SEVIYELER[b.su-1];
  a.innerHTML=`<div class="seviye" style="padding:6px 8px 14px"><div class="lv" style="background:${s.ana};color:${kontrastYazi(s.ana)}">${s.ikon}</div><div class="ckKimlik"><b>${esc(((yoneticiMi()&&D.profil.yonAd)||D.profil.ad||'').trim()||'Adını Bilgilerim’den yaz')}</b><div class="soluk kucuk">${yoneticiMi()?'Öğretmen':`Seviye ${s.no} · ${s.ad} ${yildizHtml(b.yildiz)}`}</div></div></div>`+
  (D.rol==='admin'&&D.ogrenciGibi?[['_goz','🛡️','Öğretmen görünümüne dön']]:[]).concat((yoneticiMi()?[['kocluk','👥','Koçluk Sistemi']]:[]).concat([['odalar','🚪','Odalar (YKS / Okul)']])).concat(window.simgeEkle?[['_simge','📲','Ekrana Simge Ekle']]:[]).concat([['yarisma','🏆','Genel Kültür Yarışması'],['favoriler','⭐','Favori Bilgilerim'],['gelisim','📈','Gelişimim'],['denemeler','📝','Deneme Netlerim'],['yontemler','🧠','Öğrenme Yöntemleri'],['notlar','🗒️','Notlarım'],['birlikte','💡','Öneriler'],['musait','🕒','Çalışma Saatlerim'],['profil','👤','Bilgilerim'],['yedek','💾','Yedekleme']]).concat(yoneticiMi()?[['yonetim','🎓','Öğretmen Paneli']]:[]).concat([['ayarlar','⚙️','Ayarlar'],['kvkkBelge','🔒','Gizlilik ve KVKK'],['hakkinda','ℹ️','Hakkında']]).map(x=>`<button data-c="${x[0]}"><i>${x[1]}</i>${x[2]}</button>`).join('');
  $('#cekmece').classList.remove('gizli');$$('button',a).forEach(b=>b.onclick=()=>{$('#cekmece').classList.add('gizli');if(b.dataset.c==='_goz'){ogrenciGozu(false);return}if(b.dataset.c==='_simge'){simgeEkle();return}git(b.dataset.c)})}

// ---------- Dışa aktarma ----------
function onizlemeAc(baslik,sayfalarHtml,dosyaAd){
  const p=modal(`<h2>🖨️ Baskı Önizleme</h2>
  <div class="satir" style="flex-wrap:wrap;gap:8px;margin-bottom:10px"><select id="oyon" style="width:auto"><option value="d">Dikey</option><option value="y">Yatay</option></select><select id="orenk" style="width:auto"><option value="r">Renkli</option><option value="s">Siyah-beyaz</option></select><label class="satir kucuk"><input type="checkbox" id="oimza" checked> İmza alanı</label></div>
  <div class="onizleme" id="oniz"></div>
  <div class="izgara2" style="margin-top:12px"><button class="btn" data-a="pdf">📄 PDF kaydet</button><button class="btn ikincil" data-a="png">🖼️ Resim kaydet</button><button class="btn yesil" data-a="paylasr">📤 Resim paylaş</button><button class="btn ikincil" data-a="paylasp">📤 PDF paylaş</button><button class="btn cizgi" data-a="yazdir">🖨️ Yazdır</button><button class="btn cizgi" data-a="kapat">Kapat</button></div>`);
  const ciz=()=>{if(!$('#oyon'))return;const yatay=$('#oyon').value==='y';const sb=$('#orenk').value==='s';const imza=$('#oimza').checked;const W=yatay?1123:794,H=yatay?794:1123;
    const kap=$('#oniz');kap.innerHTML=sayfalarHtml.map(h=>`<div class="sayfa${sb?' sb':''}" style="width:${W}px;min-height:${H}px">${raporBaslik(baslik)}${h}${imza?imzaAlani():''}</div>`).join('');
    const olcek=Math.min(1,(kap.clientWidth-24)/W);$$('.sayfa',kap).forEach(s=>{s.style.transform='scale('+olcek+')';s.style.marginBottom=(-(s.offsetHeight*(1-olcek))+12)+'px'})};
  ['oyon','orenk','oimza'].forEach(i=>$('#'+i).onchange=ciz);setTimeout(ciz,30);
  $$('[data-a]',p).forEach(b=>b.onclick=async()=>{const a=b.dataset.a;if(a==='kapat')return modalKapat();b.disabled=true;const eski=b.textContent;b.textContent='Hazırlanıyor…';
    try{const resimler=await sayfaResimleri(a==='paylasr'||a==='png'?3:2);await cikti(a,resimler,dosyaAd||'Rapor',$('#oyon').value==='y')}catch(e){toast('Hata: '+e.message)}b.disabled=false;b.textContent=eski})}
function raporBaslik(b){const p=D.profil;return `<div style="display:flex;justify-content:space-between;border-bottom:2px solid #222;padding-bottom:6px;margin-bottom:14px;font-size:13px"><div><b>${esc(p.okul||'')}</b>${p.il?'<br>'+esc(p.il+(p.ilce?' / '+p.ilce:'')):''}</div><div style="text-align:right"><b>${esc(b)}</b><br>${new Date().toLocaleDateString('tr-TR')}</div></div>`}
function imzaAlani(){const p=D.profil;return `<div style="margin-top:40px;display:flex;justify-content:space-between;font-size:13px"><div><b>Öğrenci</b><br>${esc(p.ad||'')}${p.sinif?' · '+esc(p.sinif)+(p.sinif==='Mezun'?'':'. sınıf'):''}<br><br>İmza: ..................</div><div style="text-align:right"><b>${esc(p.ogretmen?p.ogretmen:'Veli / Öğretmen')}</b><br><br><br>İmza: ..................</div></div>`}
async function sayfaResimleri(olcek){if(!window.html2canvas)await new Promise(r=>setTimeout(r,500));const sonuc=[];for(const s of $$('#oniz .sayfa')){const kl=s.cloneNode(true);kl.style.transform='none';kl.style.margin='0';kl.style.position='fixed';kl.style.left='-5000px';kl.style.top='0';document.body.appendChild(kl);
  const c=await html2canvas(kl,{scale:olcek,backgroundColor:'#ffffff',logging:false,useCORS:true});kl.remove();sonuc.push(c.toDataURL('image/png').split(',')[1])}return sonuc}
async function cikti(a,resimler,ad,yatay){const dosya=(ad+' '+gun()).replace(/[^\p{L}\p{N} _.-]/gu,'');
  if(AND){if(a==='png'){const yol=AND.dosyaKaydet(dosya+'.png',resimler[0],'image/png');toast(dosyaSonucu(yol)?'Resim kaydedildi: '+yol:'⚠️ Resim kaydedilemedi. '+(yol||''))}
    else if(a==='paylasr'){AND.paylas(dosya+'.png',resimler[0],'image/png','')}
    else{const r=AND.pdfYap(JSON.stringify(resimler),dosya+'.pdf',a==='pdf'?'kaydet':a==='paylasp'?'paylas':'yazdir',!!yatay);if(a==='pdf')toast(dosyaSonucu(r)?'PDF kaydedildi: '+r:'⚠️ PDF kaydedilemedi. '+(r||''));else if(!dosyaSonucu(r))toast('⚠️ İşlem yapılamadı. '+(r||''))}}
  else{const l=document.createElement('a');l.href='data:image/png;base64,'+resimler[0];l.download=dosya+'.png';l.click();toast('Resim indirildi')}}
function b64(metin){return btoa(unescape(encodeURIComponent(metin)))}
function dosyaIndir(ad,metin,mime){if(AND&&AND.dosyaKaydet)return AND.dosyaKaydet(ad,b64(metin),mime);const l=document.createElement('a');l.href=URL.createObjectURL(new Blob([metin],{type:mime}));l.download=ad;l.click();return ad}

// ---------- Başlangıç ----------
function basla(){yukle();temaUygula();
  $$('#alt button').forEach(b=>b.onclick=()=>{titret(15);gecmis=[];git(b.dataset.git)});
  $('#menuBtn').onclick=()=>{if($('#menuBtn').classList.contains('geriBtn'))geri();else cekmeceAc()};$('#sayac').onclick=sayacModal;$('#seviyeRozet').onclick=()=>yoneticiMi()?git('yonetim'):git('gelisim',{sek:'seviye'});
  $('#cekmece .perde').onclick=()=>$('#cekmece').classList.add('gizli');
  ustGuncelle();setInterval(yksSayac,60000);
  // 2.5.0: uygulama tamamen çevrim dışı. Eski sürümlerden kalan mesaj, rapor ve öğrenci kayıtları telefondan silinir.
  if(!D.cevrimdisi25){eskiVerileriTemizle();D.cevrimdisi25=Date.now();kaydet(true);if(AND&&AND.eskiYedekleriTemizle){try{AND.eskiYedekleriTemizle(JSON.stringify(D))}catch(e){}}}
  if(D.rol&&AND&&AND.rolAyarla){try{AND.rolAyarla(D.rol)}catch(e){}}
  acilisYonlendir();gozSeridi();rozetGuncelle();
  if(D.ayar.surum!==SURUM){const eski=D.ayar.surum;D.ayar.surum=SURUM;kaydet();if((eski||D.goc)&&!D.profil.ilk){if(kvkkTamam()&&kayitTamam())setTimeout(yenilikler,900);else D.yenilikBekle=1}}
  widgetGuncelle();cekYenileKur();
}
// ---------- Aşağı çekince yenile ----------
const YENILEME_YOK=['odalar','oturum','kurulum','giris','gizlilik','yarismaOyun','engel'];
function cekYenileKur(){const ek=$('#ekran');const g=document.createElement('div');g.id='cekYenile';g.innerHTML='<span>↻</span>';document.body.appendChild(g);
  let y0=null,dy=0,acik=false;
  ek.addEventListener('touchstart',ev=>{if(ek.scrollTop>0||YENILEME_YOK.includes(mevcut)||!$('#modal').classList.contains('gizli')){y0=null;return}y0=ev.touches[0].clientY;dy=0;acik=false},{passive:true});
  ek.addEventListener('touchmove',ev=>{if(y0==null)return;dy=ev.touches[0].clientY-y0;if(dy<=0||ek.scrollTop>0){g.classList.remove('goster');return}const m=Math.min(90,dy*.5);g.classList.add('goster');g.style.transform='translate(-50%,'+m+'px) rotate('+(m*4)+'deg)';acik=m>=60;g.classList.toggle('hazir',acik)},{passive:true});
  ek.addEventListener('touchend',()=>{if(y0==null)return;y0=null;if(acik){g.classList.add('donuyor');titret(20);setTimeout(()=>{sayfaYenile();g.classList.remove('goster','hazir','donuyor');g.style.transform=''},450)}else{g.classList.remove('goster','hazir');g.style.transform=''}},{passive:true})}
function sayfaYenile(){planGuncel();temaUygula();git(mevcut,window._ekranArg,true);rozetGuncelle&&rozetGuncelle();toast('Sayfa yenilendi')}
function widgetGuncelle(){if(AND&&AND.geriSayimAyarla){let t=sinavTarihi('TYT')||YKS_TARIH;if(t.length===16)t+=':00';try{AND.geriSayimAyarla('YKS (TYT)',t)}catch(e){}}}
function yenilikler(){modal(`<h2>✨ KAMPÜS · Sürüm ${SURUM}</h2><p><b>Tüm kişisel kayıtların korundu.</b> (${D.denemeler.length} deneme · ${D.notlar.length} not · ${D.oneri.length} öneri)</p>
  <ul class="kucuk" style="padding-left:18px;line-height:1.6"><li><b>10, 11 ve 12. sınıf Tarih eklendi:</b> 1. dönem yazılılarına giren 23 konunun hepsi hazır: 2.300 bilgi, 3.450 soru. (12. sınıf: T.C. İnkılap Tarihi)</li><li><b>Okul Yazılıları odası:</b> 9-12. sınıf Tarih için kendi soru havuzu. Dönem ve yazılı seç; sınava dahil konuları gör; 10 farklı etkinlikle çalış.</li><li><b>Yazılı Provası:</b> 6 açık uçlu soru, model cevap ve puanlama ölçütleri; yazdırılabilir.</li><li><b>Hata Defteri:</b> yanlışların nedenine göre etiketlenir ve 1, 3, 7 gün arayla yeniden sorulur.</li><li><b>Sürükle-Bırak:</b> kelimeler soruların üstünde sabit kalır.</li>${surumTuru()==='ozel'?ogYenilikler():'<li><b>İki oda:</b> girişte YKS Hazırlık ya da Okul Yazılıları odasını seçersin. Odanı ana sayfadaki renkli karttan ya da menüden değiştirebilirsin; her odanın ilerlemesi ayrı durur.</li>'}<li><b>Hedef bölüm yenilendi:</b> şehir, üniversite ve bölümü listeden seç; son 3 yılın taban puanı ve başarı sırası kendiliğinden gelsin. Birden çok bölüm ekleyip karşılaştırabilirsin.</li><li><b>Dersler:</b> kutular yan yana üçlü dizildi.</li></ul><button class="btn tam" onclick="modalKapat()">Başlayalım</button>`)}
document.addEventListener('DOMContentLoaded',()=>setTimeout(basla,0));
