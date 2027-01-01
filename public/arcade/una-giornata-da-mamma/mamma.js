/* Una giornata da mamma: platform a livelli. Usa il motore comune (window.ARC) definito in index.html */
{
const A=window.ARC,T=60,$=i=>document.getElementById(i),rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const COSE=["sock", "pig", "mail", "cup", "panni", "chat", "brick", "drawer", "drawer0", "min", "coffee", "cake", "puff", "lamp", "lamp1", "plush", "heart", "zaino", "merenda", "diario", "giacca", "ombrello", "avviso", "badge", "cavo", "file", "borraccia", "felpa", "palla", "regalo", "biglietto", "candele", "pigiama", "libro", "acqua", "rec", "duck", "num", "cart", "sette", "foglio", "scarpe", "borsa", "muto", "toast", "latte", "pane", "boh", "cuffia", "occhiali", "asciuga", "matita", "gomma", "righello", "divano", "serie", "ciocco"];
/* ---------- pezzi di livello: righe 3..9 (12 righe in tutto), poi il pavimento ----------
 # pieno  = mensola  B cassetto  C cassetto col caffè  o minuto  I oggetto da trovare  s nemico che cammina
 n notifica che vola  p pila di panni  x mattoncino  T puff  h torta  K lampada  M mensola mobile  E uscita
 Q disegno nascosto  % mensola che cede  nel pavimento: > < nastro, ~ scivoloso */
const CH={
A:['','','','','','','  S     o o o ','################'],
B:['','','    ooo','   BCB','','','        s    ','################'],
C:['','','      ooo','','     =====','','  s','#####   ########'],
D:['         I','','','','   ===   ','','      s','################','        ==='],
F:['          I','        ooooo','        =====','','','','   T        p','################'],
G:['','','     oo','     BB','','','   p   x   x','################'],
H:['','','','     oo   oo','            n','','       s','####  ####  ####'],
I:['     I','','    ===    ooo','','===     =====','','      p','################'],
J:['','','','    B','','  ','  K    h','################'],
E:['','','','     oooooo','','    M','','####        ####'],
K:['','          n','','         ooo','          ##','       #####','    ########','################'],
L:['','','','','     oo   oo','     ==   ==','','###          ###'],
N:['','','      I','','          n','    ==','','####     #######'],
P:['','  ooo','  BBB      n','','        ====','   ','    s    x  ','################'],
Q:['','','','   oo  oo  oo','','   ##  ##  ##','','##              '],
X:['','','','','','','   o o o   E','################'],
Z:['','','','    ===      ===','','','          W','########################'],
U:['            Q','','           ===','','','  ===   ===','','################'],
O:['      Q','','','','   oo','','      T    x','################'],
V:['','','','','  ooo     ooo','','      x    s','##>>>>###<<<<<##'],
R:['','','','','    oo oo oo','    %% %% %%','','###          ###'],
W:['','','','','    ooo     oo','','   s       x','~~~~~~   ~~~~~~~'],
a:['          I','','         %%%','  o','','  ===   %%%','','################'],
b:['','   ooo    ooo','  o   o  o   o','','','','    ooooooo','################']};
const LV=[
{id:'col',ora:'7:12',n:'La colazione',mi:'trovare zaino, merenda e diario',it:['zaino','merenda','diario'],nm:['ZAINO','MERENDA','DIARIO'],w:'sock',k:'kid',ex:'USCITA',map:'ABDGJOFCIX',
 t:[['ASSISTENTE','Capo, oggi dovevamo portare una cosa a scuola.'],['GIORGIA','Cosa?'],['ASSISTENTE','Non me lo ricordo.'],['GIORGIA','E da quando lo sai?'],['ASSISTENTE','Da venerdì.']],
 fine:[['ASSISTENTE','Capo, ce l\'abbiamo fatta. Siamo puntuali!'],['GIORGIA','Sei in ciabatte.']],
 q:['I mattoncini non si pestano. Mai.','Se salti in testa ai calzini, spariscono.']},
{id:'tra',ora:'8:05',n:'Il tragitto',mi:'arrivare a scuola con giacca, ombrello e avviso firmato',it:['giacca','ombrello','avviso'],nm:['GIACCA','OMBRELLO','AVVISO'],w:'pig',k:'kidw',ex:'SCUOLA',map:'ACNBHJUDLFX',
 t:[['GIORGIA','Per una volta siamo in anticipo.'],['ASSISTENTE','Capo, oggi si entra alle otto.'],['GIORGIA','Corri.']],
 fine:[['GIORGIA','Consegnata. Adesso si lavora.'],['ASSISTENTE','Capo, hai lo zaino mio. Io ho il tuo computer.']],
 q:['Le notifiche volano. Aspettale o lancia il pupazzo.','Firma qui, qui e qui.']},
{id:'uff',ora:'10:30',n:'In ufficio',mi:'recuperare badge, caricatore e il file giusto',it:['badge','cavo','file'],nm:['BADGE','CARICATORE','FILE'],w:'mail',k:'kid',ex:'PRANZO',map:'AKNBEJIOPDX',
 t:[['ASSISTENTE','Capo, oggi la scuola chiude alle dieci.'],['GIORGIA','E io da chi dovevo saperlo?'],['ASSISTENTE','Dalla chat di classe. 184 messaggi fa.']],
 fine:[['ASSISTENTE','Ho detto io al cliente che richiami.'],['GIORGIA','E lui?'],['ASSISTENTE','Ha detto che sono più chiara di te.']],
 q:['Tu salta, alle email ci penso io.','Capo, sei in muto.']},
{id:'spe',ora:'13:15',n:'La spesa',mi:'uscire con latte, pane e quella cosa che non ricordi',it:['latte','pane','boh'],nm:['LATTE','PANE','QUELLA COSA'],w:'rec',k:'kidw',ex:'CASSE',bg:6,map:'AVBIRUJVDPFZX',
 boss:{k:'cart',n:'CARRELLO IMPAZZITO',hp:4,add:'rec',fine:'Parcheggiato. E ti ridà pure la moneta.'},
 t:[['GIORGIA','Entriamo, prendiamo tre cose e usciamo.'],['ASSISTENTE','Quali tre cose?'],['GIORGIA','Latte, pane e… quella cosa.'],['ASSISTENTE','Capo, la lista è sul frigo.'],['GIORGIA','Lo so dov\'è la lista.']],
 fine:[['GIORGIA','Settantaquattro euro per tre cose.'],['ASSISTENTE','Le altre diciannove le ho messe io.']],
 q:['Quando va a sbattere, saltagli sopra!','I nastri ti portano dove vogliono loro.']},
{id:'par',ora:'16:20',n:'Il parco',mi:'tornare a casa con borraccia, felpa e palla',it:['borraccia','felpa','palla'],nm:['BORRACCIA','FELPA','PALLA'],w:'pig',k:'kidw',ex:'CASA',map:'AFHLNJUEKGIX',
 t:[['ASSISTENTE','Ultimo giro e andiamo.'],['GIORGIA','L\'hai detto quattro giri fa.'],['ASSISTENTE','Quelli erano di prova.']],
 fine:[['GIORGIA','Hai sabbia nelle scarpe?'],['ASSISTENTE','No, capo. Ho scarpe nella sabbia.']],
 q:['Cinque minuti e andiamo. Dei miei, però.','Il puff ti manda in orbita.']},
{id:'pis',ora:'17:10',n:'Il corso di nuoto',mi:'entrare in vasca con cuffia, occhialini e asciugamano',it:['cuffia','occhiali','asciuga'],nm:['CUFFIA','OCCHIALINI','ASCIUGAMANO'],w:'duck',k:'kid',ex:'VASCA',bg:7,map:'AWRILUJWEDNX',
 t:[['ASSISTENTE','Capo, oggi c\'è nuoto.'],['GIORGIA','Nuoto è il giovedì.'],['ASSISTENTE','Oggi è giovedì.'],['GIORGIA','…Da quando?']],
 fine:[['GIORGIA','Quaranta minuti di vasca. Quasi quasi apro il computer.'],['ASSISTENTE','Capo, lo zaino con il computer è quello bagnato?']],
 q:['Qui si scivola. Frena in anticipo.','Le mensole traballano: non fermarti.']},
{id:'fes',ora:'18:00',n:'La festa di compleanno',mi:'arrivare con regalo, biglietto e candeline',it:['regalo','biglietto','candele'],nm:['REGALO','BIGLIETTO','CANDELINE'],w:'cup',k:'kid',ex:'TORTA',map:'APEDGNJOQLKFX',
 t:[['ASSISTENTE','Il regalo l\'hai preso tu, vero?'],['GIORGIA','Quale regalo?'],['ASSISTENTE','Capo…']],
 fine:[['GIORGIA','Ventidue bambini, una sola chitarra.'],['ASSISTENTE','Capo, l\'animatore chiede se hai un\'aspirina.']],
 q:['Tre fette di torta contano come cena?','Niente zucchero dopo le sette. Sono le sei e mezza.']},
{id:'com',ora:'19:30',n:'I compiti',mi:'recuperare matita, gomma e righello e battere la tabellina del 7',it:['matita','gomma','righello'],nm:['MATITA','GOMMA','RIGHELLO'],w:'num',k:'kid',ex:'CENA',bg:8,map:'AKRaPJUQVNBDZX',
 boss:{k:'sette',n:'LA TABELLINA DEL 7',hp:5,add:'num',fine:'Cinquantasei! Sette per otto fa cinquantasei!'},
 t:[['GIORGIA','Quanto manca?'],['ASSISTENTE','Ho quasi finito.'],['GIORGIA','Il foglio è bianco.'],['ASSISTENTE','Ho quasi finito di iniziare.']],
 fine:[['ASSISTENTE','Ai tuoi tempi si facevano le divisioni così?'],['GIORGIA','No. Ai miei tempi erano giuste.']],
 q:['Quanto fa sette per otto? Saltale in testa!','La matita è sempre la stessa. Le altre undici sono sparite.']},
{id:'nan',ora:'20:45',n:'Operazione nanna',mi:'trovare pigiama, libro e acqua, poi battere la Montagna di Panni',it:['pigiama','libro','acqua'],nm:['PIGIAMA','LIBRO','ACQUA'],w:'sock',k:'kid',ex:'NANNA',boss:{k:'panni',n:'MONTAGNA DI PANNI',hp:6,add:'sock',fine:'Piegata! Quindici minuti tutti tuoi.'},map:'AILKQJUENGFJZX',
 t:[['ASSISTENTE','Ho sete.'],['GIORGIA','Hai appena bevuto.'],['ASSISTENTE','Ho sete di nuovo.'],['GIORGIA','Chi ha messo lì tutti quei panni?'],['ASSISTENTE','Capo… si muovono.']],
 fine:[['GIORGIA','Dorme. Adesso ho un\'ora tutta per me.'],['ASSISTENTE','Capo? Domani dobbiamo portare una cosa a scuola.'],['GIORGIA','Cosa?'],['ASSISTENTE','Non me lo ricordo.']],
 q:['Saltale in testa, capo! Sei volte.','Un\'altra storia. Corta. Lunga.']},
 {id:'ora',ora:'21:30',n:'Un\'ora tutta per te',mi:'divano, una serie e il cioccolato nascosto',it:['divano','serie','ciocco'],nm:['DIVANO','SERIE','CIOCCOLATO'],w:'duck',k:'kid',ex:'RELAX',bg:9,calm:1,map:'AbOIbRFbbaX',
 t:[['GIORGIA','Dorme. Casa in silenzio. Nessuna notifica.'],['','…'],['GIORGIA','E adesso che si fa?']],
 fine:[['GIORGIA','Mi sono addormentata alla sigla.'],['ASSISTENTE','Buonanotte, capo.']],
 q:['(Dorme. Ma ti ha lasciato un disegno.)','Nessuno ti cerca. Davvero.']}];
const TH=[['#ffe0b8','#c9655c','#a84b4e','#3c1424'],['#d8d4e6','#7d7898','#646080','#2a2440'],['#9fb4ff','#3c4a92','#2e3a78','#10122e'],['#9be07a','#a8683e','#8a5232','#2a3a2a'],['#ffd75a','#9a3aa8','#7e2c8e','#2c0a40'],['#a890ff','#4a3590','#3a2876','#0c0824'],['#ffffff','#8fa6c4','#748cae','#26344e'],['#ffffff','#58b8d8','#419fc2','#0e5a9a'],['#8fd07a','#c58a52','#a87040','#4a2e22'],['#ffffff','#f2a6cc','#dd88b6','#8a4a9a']];
const BGI={col:0,tra:1,uff:2,par:3,fes:4,nan:5};LV.forEach(L=>{if(L.bg===undefined)L.bg=BGI[L.id]});
/* ---------- progressi ---------- */
let sv=null;try{sv=JSON.parse(localStorage.getItem('giocamizi-giornata-mamma')||'null')}catch(e){}
if(!sv)sv={done:{},wal:0,own:{},dis:{},nome:''};
const save=()=>{try{localStorage.setItem('giocamizi-giornata-mamma',JSON.stringify(sv))}catch(e){}};
const isDone=i=>sv.done[LV[i].id]!==undefined;
/* il negozio dei minuti */
const SHOP=[{k:'toast',n:'Colazione vera',d:'Parti con un cuore in più.',c:40},{k:'borsa',n:'Borsa senza fondo',d:'Attira i minuti vicini.',c:60},{k:'plush',n:'Pupazzo turbo',d:'Vola più lontano e torna prima.',c:80},{k:'scarpe',n:'Scarpe comode',d:'Doppio salto, finalmente.',c:120},{k:'muto',n:'Chat in silenzioso',d:'Le notifiche spariscono da tutti i livelli.',c:160}];
const DID=['Io e il capo.','In ritardo, però con stile.','Il capo che salva un grafico.','La spesa. Noi siamo quelli piccoli.','Cinque minuti e andiamo.','Ho nuotato. La papera ha vinto.','La torta era più grande di così.','Io contro il sette.','Il capo che dorme. Raro.','Questo è per te.'];
let W=null,lv=0;
function build(l){const L=LV[l],w={L,g:[],mv:[],en:[],it:[],mins:[],lamps:[],puff:[],got:[0,0,0],t:0,fx:[],cols:0,top:0};const rows=Array.from({length:12},()=>'');let n=0;
 for(const c of L.map){const d=CH[c],wd=d[7].length;for(let r=0;r<12;r++){let s='';if(r>=3&&r<=9)s=d[r-3];else if(r>=10)s=d[7];s=s.padEnd(wd).slice(0,wd);if(c==='D'&&r===4)s=d[8].padEnd(wd);rows[r]+=s}}
 w.cols=rows[0].length;w.g=rows.map((row,r)=>[...row].map((c,x)=>{const X=x*T+30,Y=(r+1)*T;if(r===11&&'<>~'.includes(c))return'#';
  if(c==='S'){w.sx=X;w.sy=Y}else if(c==='o')w.mins.push({x:X,y:Y-30});else if(c==='Q'){if(!sv.dis[L.id])w.it.push({x:X,y:Y-34,dis:1})}else if(c==='I')w.it.push({x:X,y:Y-34,i:n++});
  else if(c==='s')w.en.push({k:L.w,x:X,y:Y,v:-1.5,h:1});else if(c==='p')w.en.push({k:'panni',x:X,y:Y,v:-.8,h:2});else if(c==='n')w.en.push({k:'chat',x:X,y:Y,bx:X,by:Y,h:1,fly:1});else if(c==='x')w.en.push({k:'brick',x:X,y:Y,v:0,h:99});
  else if(c==='T')w.puff.push({x:X,y:Y,a:0});else if(c==='K')w.lamps.push({x:X,y:Y});else if(c==='h')w.it.push({x:X,y:Y-30,cake:1});
  else if(c==='M')w.mv.push({x0:x*T,y:r*T,x:x*T,w:150,r:5.5*T});else if(c==='E')w.ex={x:X,y:Y};else if(c==='W')w.boss={k:'boss',d:L.boss,x:X+120,y:Y,v:0,h:L.boss.hp,hm:L.boss.hp,vy:0,inv:0,t:0,x0:(x-9)*T,x1:(x+13)*T};
  return'#=BC%<>~'.includes(c)?c:0}));
 if(L.calm)w.en=[];if(sv.own.muto)w.en=w.en.filter(e=>!e.fly);
 w.p={x:w.sx,y:w.sy,vx:0,vy:0,f:1,gr:1,co:0,jb:0,hp:sv.own.toast?4:3,dj:sv.own.scarpe?1:0,ju:0,inv:0,cof:0,ph:0,min:0,cp:{x:w.sx,y:w.sy},sq:0};w.cr={};w.tr=[];w.kid={x:w.sx-70,y:w.sy,f:1,ph:0};w.pl=null;w.cd=0;w.cam=0;w.say='';w.st=0;return w}
const at=(w,c,r)=>r<0?0:c<0||c>=w.cols?'#':r>11?0:w.g[r][c];
const sol=c=>c==='#'||c==='>'||c==='<'||c==='~'||c==='B'||c==='C'||c==='b';
/* fisica del personaggio: separata, così si può verificare che ogni livello sia completabile */
const HW=21,HH=96;
function move(w,p,i){const sp=p.cof>0?8:6.4;const und=p.gr&&!p.on?at(w,Math.floor(p.x/T),Math.floor(p.y/T+.1)):0;p.vx+=((i.r?sp:0)-(i.l?sp:0)-p.vx)*(und==='~'?.045:p.gr?.2:.13);if(Math.abs(p.vx)<.05)p.vx=0;if(i.r)p.f=1;if(i.l)p.f=-1;
 if(i.jp)p.jb=8;else if(p.jb>0)p.jb--;if(p.gr){p.co=7;p.ju=0}else if(p.co>0)p.co--;
 if(p.jb>0&&p.co>0){p.vy=-18.6;p.jb=0;p.co=0;p.gr=0;p.bo=0;p.ev='jump'}
 if(p.dj&&i.jp&&!p.gr&&p.co<=0&&!p.ju){p.ju=1;p.vy=-15.5;p.jb=0;p.bo=0;p.ev='jump'}
 if(!i.j&&p.vy<-8&&!p.bo)p.vy=-8;p.vy=Math.min(17,p.vy+.86);
 for(const m of w.mv){m.x=m.x0+(1-Math.cos(w.t*.018))/2*m.r;if(p.on===m)p.x+=m.x-m.px;m.px=m.x}
 p.x+=p.vx+(und==='>'?3:und==='<'?-3:0);let c0=Math.floor((p.y-HH)/T),c1=Math.floor((p.y-1)/T);
 for(let r=c0;r<=c1;r++){const s=p.vx>0||(!p.vx&&p.on)?1:-1;const vv=p.vx+(und==='>'?3:und==='<'?-3:0),s2=vv?Math.sign(vv):s;for(const q of[s2,-s2]){const c=Math.floor((p.x+q*HW)/T);if(sol(at(w,c,r))){p.x=q>0?c*T-HW-.01:(c+1)*T+HW;p.vx=0}}}
 const oy=p.y;p.y+=p.vy;p.gr=0;p.on=null;const a=Math.floor((p.x-HW+2)/T),b=Math.floor((p.x+HW-2)/T);
 if(p.vy<0){const r=Math.floor((p.y-HH)/T);let hit=-1;for(let c=a;c<=b;c++)if(sol(at(w,c,r)))hit=hit<0||Math.abs(c*T+30-p.x)<Math.abs(hit*T+30-p.x)?c:hit;if(hit>=0){p.y=(r+1)*T+HH;p.vy=1;p.bump=[hit,r]}}
 else{const r=Math.floor(p.y/T);for(let c=a;c<=b;c++){const k=at(w,c,r);if(sol(k)||(k==='='||k==='%'&&!(w.cr[c+','+r]>28))&&oy<=r*T+.5){if(k==='%'&&!w.noc){const K=c+','+r;if(!w.cr[K])w.cr[K]=1}p.y=r*T;p.vy=0;p.gr=1}}
  for(const m of w.mv)if(oy<=m.y+8&&p.y>=m.y&&p.x+HW>m.x&&p.x-HW<m.x+m.w){p.y=m.y;p.vy=0;p.gr=1;p.on=m}
  for(const u of w.puff)if(Math.abs(p.x-u.x)<48&&oy<=u.y-30&&p.y>=u.y-34){p.y=u.y-34;p.vy=-26;p.bo=1;p.gr=0;u.a=14;p.ev='puff'}}
}
const talk=(s,t=130)=>{W.say=s;W.st=t};
const pop=(x,y,c,n=8)=>{for(let i=0;i<n;i++){const a=rnd(0,6.28),v=rnd(2,7);W.fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-2,t:rnd(12,26),c,z:rnd(6,11)})}};
function addMin(n,x,y){const p=W.p,o=Math.floor(p.min/30);p.min+=n;A.sfx('ok');pop(x,y,'#ffc531',5);if(Math.floor(p.min/30)>o&&p.hp<5){p.hp++;talk('Trenta minuti recuperati: un cuore in più!')}}
function hurt(why){const p=W.p;if(p.inv>0||p.cof>0)return;p.hp--;p.inv=100;p.vy=-10;p.vx=-p.f*7;p.gr=0;A.sfx('big');W.shake=9;if(why)talk(why,80);if(p.hp<=0)lose()}
const w0=()=>{W.cr={};if(W.boss){W.boss.t=0;W.boss.v=0;W.boss.st=0;for(const e of W.en)if(e.bs)e.h=0}};
function lose(){W.dead=1;$('otxt').textContent='Le energie sono finite, la giornata no. Riparti dall\'ultima lampada accesa.';A.over(()=>{const p=W.p;p.hp=sv.own.toast?4:3;w0();p.x=p.cp.x;p.y=p.cp.y;p.vx=p.vy=0;p.inv=120;p.cof=0;p.on=null;W.dead=0;W.tr=[];W.pl=null;if(W.boss&&W.boss.h>0){W.boss.h=W.boss.hm;W.boss.on=0}A.show('mam')},()=>menu())}
function kill(e){e.h=0;pop(e.x,e.y-30,'#fff',10);A.sfx('hit');W.p.min+=1}
function tick(i){const w=W,p=w.p;if(w.dead)return;w.t++;if(w.st>0)w.st--;if(w.shake)w.shake*=.85;
 for(const K in w.cr)if(++w.cr[K]>170)delete w.cr[K];
 w.fx=w.fx.filter(f=>{f.x+=f.vx;f.y+=f.vy;f.vy+=.4;return--f.t>0});for(const u of w.puff)if(u.a>0)u.a--;
 if(w.win){w.win++;follow(w);if(w.win===70)finish();return}
 if(p.inv>0)p.inv--;if(p.cof>0)p.cof--;p.ev='';p.bump=null;move(w,p,i);if(p.ev==='jump')A.sfx('whoosh');if(p.ev==='puff')A.sfx('sp');
 if(p.gr){p.ph+=Math.abs(p.vx)*.042;if(!p.on&&Math.abs(p.vx)>1&&!w.en.some(e=>e.k==='brick'&&Math.abs(e.x-p.x)<200)){const c=Math.floor(p.x/T),r=Math.floor(p.y/T+.1);if(sol(at(w,c-1,r))&&sol(at(w,c+1,r))&&sol(at(w,c,r)))w.safe={x:p.x,y:p.y}}}
 if(p.bump){const[c,r]=p.bump,k=w.g[r]?.[c];if(k==='B'||k==='C'){w.g[r][c]='b';const X=c*T+30,Y=r*T;if(k==='C'){w.it.push({x:X,y:Y-34,cof:1});A.sfx('sp')}else{addMin(3,X,Y-20);w.fx.push({x:X,y:Y-40,vx:0,vy:-7,t:26,min:1})}for(const e of w.en)if(e.h&&Math.abs(e.x-X)<50&&Math.abs(e.y-Y)<8)kill(e)}else A.sfx('block')}
 if(sv.own.borsa)for(const m of w.mins){const dx=p.x-m.x,dy=p.y-50-m.y,d=Math.hypot(dx,dy);if(d<210){m.x+=dx/d*9;m.y+=dy/d*9}}
 w.mins=w.mins.filter(m=>{if(Math.abs(m.x-p.x)<46&&Math.abs(m.y-(p.y-50))<76){addMin(1,m.x,m.y);return false}return true});
 w.it=w.it.filter(o=>{if(Math.abs(o.x-p.x)<50&&Math.abs(o.y-(p.y-50))<82){take(o);return false}return true});
 for(const l of w.lamps)if(!l.on&&Math.abs(l.x-p.x)<50&&Math.abs(l.y-p.y)<80){l.on=1;p.cp={x:l.x,y:l.y};A.sfx('bell');talk(w.L.q[1])}
 for(const e of w.en){if(!e.h)continue;if(Math.abs(e.x-p.x)>1100)continue;e.t=(e.t||0)+1;if(e.z>0)e.z--;
  if(e.fly){e.x=e.bx+Math.sin(e.t*.022)*120;e.y=e.by+Math.sin(e.t*.05)*26;e.v=Math.cos(e.t*.022)}
  else if(e.v&&!(e.z>0)){const nx=e.x+e.v*(e.k==='mail'||e.k==='num'?1.35:1)+Math.sign(e.v)*26,c=Math.floor(nx/T);if(sol(at(w,c,Math.floor((e.y-20)/T)))||!at(w,c,Math.floor((e.y+6)/T))||w.en.some(o=>o!==e&&o.h&&o.k==='brick'&&Math.abs(o.x-nx)<28&&Math.abs(o.y-e.y)<9))e.v*=-1;else e.x+=e.v*(e.k==='mail'||e.k==='num'?1.35:1)}
  const H=e.k==='brick'?30:56;if(Math.abs(e.x-p.x)<44&&p.y>e.y-H&&p.y-HH<e.y-6){
   if(p.cof>0&&e.k!=='brick')kill(e);
   else if(e.k!=='brick'&&p.vy>1&&p.y<e.y-H+30){e.h--;p.vy=i.j?-16:-11;p.bo=0;p.gr=0;if(e.h<=0)kill(e);else{A.sfx('hit');e.v*=2.1;e.z=10;pop(e.x,e.y-30,'#9fb4ff')}}
   else hurt(e.k==='brick'?'Ahi. Il mattoncino.':e.k==='chat'?'La chat di classe!':'')}}
 if(w.boss)bossTick(w,p,i);
 if(w.cd>0)w.cd--;if(i.tp&&!w.pl&&!w.cd){w.pl={x:w.kid.x,y:w.kid.y-50,f:p.f,t:0};A.sfx('whoosh')}
 if(w.pl){const q=w.pl;q.t++;const tb=sv.own.plush;if(q.t<(tb?34:24)){q.x+=q.f*(tb?21:17);q.y+=(p.y-55-q.y)*.08}else{const dx=w.kid.x-q.x,dy=w.kid.y-50-q.y,d=Math.hypot(dx,dy);if(d<30){w.pl=null;w.cd=tb?4:18}else{q.x+=dx/d*(tb?26:18);q.y+=dy/d*(tb?26:18)}}
  if(w.pl){for(const e of w.en)if(e.h&&e.k!=='brick'&&!(e.pz>w.t)&&Math.abs(e.x-q.x)<46&&Math.abs(e.y-30-q.y)<50){e.pz=w.t+30;if(--e.h<=0)kill(e);else{A.sfx('hit');e.z=60}}
   w.mins=w.mins.filter(m=>{if(Math.hypot(m.x-q.x,m.y-q.y)<44){addMin(1,m.x,m.y);return false}return true});
   const b=w.boss;if(b&&b.h>0&&b.on&&!b.st&&Math.abs(b.x-q.x)<100&&q.y>b.y-170){b.st=70;A.sfx('hit');pop(q.x,q.y,'#fff');q.t=Math.max(q.t,34)}}}
 if(p.y>12*T+140){p.hp--;A.sfx('big');if(p.hp<=0){p.y=-500;lose();return}const s=w.safe||p.cp;p.x=s.x;p.y=s.y;p.vx=p.vy=0;p.on=null;p.inv=110;w.tr=[];talk('Ti tengo, capo.')}
 if(w.ex&&Math.abs(p.x-w.ex.x)<46&&Math.abs(p.y-w.ex.y)<50&&p.gr){const m=w.got.findIndex(v=>!v);if(m>=0){if(w.st<=0)talk('Capo, manca ancora: '+w.L.nm[m].toLowerCase()+'.',120)}else if(!w.boss||w.boss.h<=0){w.win=1;A.sfx('win')}}
 follow(w);
 const VW=A.VW;w.cam+=(clamp(p.x+p.f*VW*.1+p.vx*9,VW/2,w.cols*T-VW/2)-w.cam)*.1}
function follow(w){const p=w.p,k=w.kid;w.tr.push([p.x,p.y,p.f,p.gr]);if(w.tr.length>15)w.tr.shift();let q=w.tr[0],ox=k.x;const near=Math.abs(p.x-q[0])<30&&p.gr;
 if(!near||Math.abs(k.x-p.x)>95||Math.abs(k.y-p.y)>10){const tx=q[0]-q[2]*58;k.x+=clamp(tx-k.x,-13,13);k.y+=clamp(q[1]-k.y,-24,24)}
 const c=Math.floor(k.x/T),r=Math.floor((k.y+4)/T);if(q[3]&&!at(w,c,r)&&!p.on)k.x+=clamp(p.x-k.x,-6,6);
 k.vx=k.x-ox;k.f=Math.abs(k.vx)>1?Math.sign(k.vx):p.f;k.gr=q[3]&&Math.abs(k.y-q[1])<4;k.ph+=Math.abs(k.vx)*.062;if(Math.abs(k.x-p.x)>500){k.x=p.x-p.f*60;k.y=p.y}}
function take(o){const p=W.p,w=W;if(o.dis){sv.dis[w.L.id]=1;save();A.sfx('win');pop(o.x,o.y,'#ffc531',26);talk('L\'ho fatto io! Lo trovi nell\'album.',150)}else if(o.cake){p.hp=Math.min(5,p.hp+1);A.sfx('ok');talk('Torta! Un cuore in più.',90)}else if(o.cof){p.cof=480;A.sfx('sp');talk('CAFFÈ! Adesso non ti ferma nessuno.',110)}
 else{w.got[o.i]=1;A.sfx('bell');pop(o.x,o.y,'#e822c8',18);const n=w.got.filter(v=>!v).length;talk(w.L.nm[o.i]+' trovato! '+(n?(n===1?'Ne manca uno.':'Ne mancano '+n+'.'):w.boss?'Ora il boss.':'Andiamo!'),130)}}
/* il carrello: prende la rincorsa, parte a razzo, sbatte e resta stordito */
function cart(b,p,w){b.t++;if(!b.v){if(b.t===1)A.sfx('whoosh');if(b.t>46){b.v=Math.sign(p.x-b.x||1)*(9+(b.hm-b.h)*1.3);b.t=0}return}
 b.x+=b.v;if(b.x<b.x0+120||b.x>b.x1-120){b.x=clamp(b.x,b.x0+120,b.x1-120);b.v=0;b.t=0;b.st=95;w.shake=12;A.sfx('big');if(Math.random()<.6&&w.en.filter(e=>e.bs&&e.h).length<2)w.en.push({k:b.d.add,x:b.x,y:b.y,v:Math.sign(p.x-b.x)*2,h:1,bs:1})}}
function bossTick(w,p,i){const b=w.boss;if(b.h<=0)return;if(!b.on){if(p.x>b.x0+120){b.on=1;talk(w.L.q[0],150);A.sfx('sp')}return}
 p.x=Math.max(p.x,b.x0+30);if(p.x>b.x1-60)p.x=b.x1-60;if(b.inv>0)b.inv--;if(b.st>0){b.st--}else if(b.d.k==='cart')cart(b,p,w);else{b.t++;const sp=1+(b.hm-b.h)*.12;if(b.gr!==0&&b.t>70/sp){b.t=0;b.gr=0;b.vy=-15;b.v=Math.sign(p.x-b.x)*rnd(3,5)*sp;if(Math.random()<.45&&w.en.filter(e=>e.bs&&e.h).length<2)w.en.push({k:b.d.add,x:b.x,y:b.y,v:Math.sign(p.x-b.x)*2,h:1,bs:1})}}
 if(b.gr===0){b.x=clamp(b.x+b.v,b.x0+110,b.x1-110);b.vy+=.8;b.y+=b.vy;if(b.y>=600){b.y=600;b.gr=1;w.shake=8;A.sfx('block')}}
 if(Math.abs(b.x-p.x)<98&&p.y>b.y-150&&p.y-HH<b.y){if(p.vy>0&&p.y<b.y-96&&!b.inv){b.h--;b.inv=55;b.st=0;p.vy=-17;p.bo=1;p.vx=(p.x<b.x?-1:1)*9;pop(b.x,b.y-130,'#fff',16);A.sfx('big');if(b.h<=0){pop(b.x,b.y-70,'#ffc531',50);A.sfx('win');for(const e of w.en)if(e.bs)e.h=0;w.p.min+=15;talk(b.d.fine,170)}}else if(!b.inv&&b.st<=0)hurt('')}}
/* ---------- disegno ---------- */
const P0=A.PO.idle,pose=o=>({...P0,...o});
function legs(ph,am){const c=Math.cos(ph),s=Math.sin(ph);return pose({lean:9*am,dy:-Math.abs(s)*8,fx:-130+100*c*am,fy:Math.min(0,s)*95*am,fr:s<0?28*am:0,bx:129-100*c*am,by:-13+Math.min(0,-s)*95*am,br:s>0?28*am:0,uF:-32*c*am,fF:-18,uB:-30*c*am,fB:-20,head:-5*am})}
const STAND=pose({fx:-78,bx:72,by:-13,uF:10,uB:-8}),AIR=pose({fx:-20,fy:-118,fr:14,bx:60,by:-70,br:36,uF:-44,fF:18,uB:38,fB:-26,lean:5}),HAP=pose({fx:-78,bx:72,by:-13,uF:-118,fF:-8,uB:128,fB:-62});
function fig(id,p,x,y,f,sc,hs,al){const g=A.g;g.save();g.translate(x,y);g.scale(f*sc,sc);g.translate(-205,-566);if(al!==undefined)g.globalAlpha=al;g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';A.drawBody(id,p,f,hs);g.restore();g.imageSmoothingEnabled=false}
function cosa(n,x,y,z,o={}){const g=A.g,k=COSE.indexOf(n);if(k<0)return;g.save();g.translate(x,y);if(o.r)g.rotate(o.r);g.scale((o.f||1)*(o.sx||1),o.sy||1);g.drawImage(A.IM.cose,k*26,0,26,26,-z/2,-z,z,z);g.restore()}
const PAT=[];
function tile(l){if(PAT[l])return PAT[l];const c=document.createElement('canvas');c.width=40;c.height=40;const q=c.getContext('2d'),[,b,d]=TH[l],R=(x,y,w,h,k)=>{q.fillStyle=k;q.fillRect(x,y,w,h)};R(0,0,40,40,b);
 if(l===3)for(const[x,y]of[[4,8],[22,4],[13,20],[31,24],[5,31],[24,34]])R(x,y,5,3,d);else if(l===1)for(const[x,y,w]of[[0,0,19],[20,0,19],[10,14,19],[30,14,9],[0,14,9],[0,27,19],[20,27,19]])R(x+w,y,1,13,d),R(x,y+12,w+1,1,d);else for(let y=0;y<4;y++){R(0,y*10+9,40,1,d);R((y%2)*20+8,y*10,1,10,d)}
 return PAT[l]=c}
function bubble(s,x,y){const g=A.g,z=22;g.font=`700 ${z}px 'Pixelify Sans','Courier New',monospace`;const ws=s.split(' '),ln=[''];for(const k of ws){const t=(ln[ln.length-1]+' '+k).trim();if(g.measureText(t).width>300)ln.push(k);else ln[ln.length-1]=t}
 const w=Math.max(...ln.map(t=>g.measureText(t).width))+28,h=ln.length*25+18,sx=W.cam-A.VW/2;let bx=clamp(x-w/2,sx+12,sx+A.VW-w-12),by=y-h-20;g.fillStyle='#1b0638';g.fillRect(bx-5,by,w+10,h);g.fillRect(bx,by-5,w,h+10);g.fillRect(x-9,by+h,18,14);g.fillStyle='#fff';g.fillRect(bx,by,w,h);g.fillRect(x-4,by+h-2,8,10);g.fillStyle='#1b0638';g.textAlign='left';g.textBaseline='middle';ln.forEach((t,i)=>g.fillText(t,bx+14,by+22+i*25))}
function draw(intro){A.size();const g=A.g,w=W;if(!w)return;const VW=A.VW,VH=A.VH,l=w.L.bg,L=w.L,p=w.p,oy=VH-720;if(intro)w.cam=Math.max(VW/2,p.x+Math.min(90,VW*.1));const sx=Math.round(w.cam-VW/2);
 const B=A.IM['bg'+l],s=(oy+606)/206,bw=640*s,o=((sx*.35)%bw+bw)%bw;for(let x=-o;x<VW;x+=bw)g.drawImage(B,0,0,640,240,Math.floor(x),0,Math.ceil(bw)+1,240*s);
 const[top,,,pit]=TH[l];g.fillStyle=['#fff6e640','#ffffff40','#0c103840','#ffffff30','#1a063850','#06031c40','#ffffff50','#ffffff50','#fffdf250','#3a145a30'][l];g.fillRect(0,0,VW,VH);g.save();g.translate(A.calm?0:rnd(-1,1)*(w.shake>.5?w.shake:0),oy);if(intro){const z=VH>900?1.9:1.5;g.translate(VW/2,606);g.scale(z,z);g.translate(-(p.x+(VW<900?75:105))+w.cam-VW/2,-606);}g.translate(-sx,0);
 const c0=Math.max(0,Math.floor(sx/T)-4),c1=Math.min(w.cols-1,Math.ceil((sx+VW)/T)+4),P=tile(l);
 for(let c=c0;c<=c1;c++){if(!w.g[10][c]){g.fillStyle=pit;g.fillRect(c*T,606,T,140);g.fillStyle='#00000055';g.fillRect(c*T,606,T,14)}}
 if(w.ex){const e=w.ex,ok=w.got.every(v=>v)&&(!w.boss||w.boss.h<=0);g.fillStyle='#1b0638';g.fillRect(e.x-62,e.y-176,124,176);g.fillStyle=ok?'#ffc531':'#8a6aa8';g.fillRect(e.x-56,e.y-170,112,170);g.fillStyle=ok?'#fff3c4':'#3a2058';g.fillRect(e.x-42,e.y-152,84,152);if(ok){g.fillStyle='#ffe08a';g.fillRect(e.x-28,e.y-132,56,132)}else{g.fillStyle='#ffc531';g.fillRect(e.x+22,e.y-76,10,14)}A.text(L.ex,e.x,e.y-198,28,ok?'#ffc531':'#ffe9c9','center')}
 for(const k of w.lamps){if(k.on){g.fillStyle='#ffd75a33';g.fillRect(k.x-70,k.y-130,140,130);g.fillRect(k.x-50,k.y-150,100,150)}cosa(k.on?'lamp1':'lamp',k.x,k.y+3,92)}
 for(let r=0;r<12;r++)for(let c=c0;c<=c1;c++){const k=w.g[r][c],X=c*T,Y=r*T;if(!k)continue;
  if(k==='#'||k==='~'||k==='>'||k==='<'){g.drawImage(P,X,Y,T,T);if(!sol(at(w,c,r-1))){g.fillStyle=top;g.fillRect(X,Y,T,12);g.fillStyle='#00000033';g.fillRect(X,Y+12,T,5)}if(k==='~'){g.fillStyle='#a8ecff';g.fillRect(X,Y,T,14);g.fillStyle='#fff';g.fillRect(X+8+(c%3)*9,Y+3,20,4)}else if(k!=='#'){const d=k==='>'?1:-1;g.fillStyle='#1b0638';g.fillRect(X,Y,T,20);g.fillStyle='#4a4f70';g.fillRect(X,Y+3,T,13);g.fillStyle='#ffc531';for(let v=-1;v<3;v++){const x0=X+((w.t*3*d%30)+30)%30+v*30;for(let y=0;y<3;y++){const x1=x0+(d>0?y:2-y)*5;if(x1>=X&&x1<X+T-5)g.fillRect(x1,Y+4+y*4,6,4)}}}g.fillStyle='#1b0638';if(!sol(at(w,c-1,r)))g.fillRect(X,Y,4,T);if(!sol(at(w,c+1,r)))g.fillRect(X+T-4,Y,4,T)}
  else if(k==='%'){const q=w.cr[c+','+r]||0;if(q<=28){const z=q?Math.sin(q*2)*3:0;g.fillStyle='#1b0638';g.fillRect(X-2,Y-3+z,T+4,24);g.fillStyle=q>12?'#ff8f6f':'#ffd75a';g.fillRect(X+2,Y+z,T-4,18);g.fillStyle='#1b0638';for(let v=0;v<3;v++)g.fillRect(X+10+v*18,Y+4+z,5,10)}else if(q<48){g.globalAlpha=1-(q-28)/20;g.fillStyle='#ff8f6f';g.fillRect(X+2,Y+(q-28)*7,T-4,18);g.globalAlpha=1}else if(q>150){g.globalAlpha=(q-150)/40;g.fillStyle='#ffd75a';g.fillRect(X+2,Y,T-4,18);g.globalAlpha=1}}
  else if(k==='='){const a=at(w,c-1,r)!=='=',b=at(w,c+1,r)!=='=';g.fillStyle='#1b0638';g.fillRect(X-(a?4:0),Y-3,T+(a?4:0)+(b?4:0),25);g.fillStyle=top;g.fillRect(X,Y,T,8);g.fillStyle=TH[l][1];g.fillRect(X,Y+8,T,10);if(a||b){g.fillStyle='#1b0638';g.fillRect(a?X+10:X+T-18,Y+20,8,12)}}
  else{const n=k==='b'?'drawer0':'drawer';cosa(n,X+30,Y+62,65)}}
 for(const m of w.mv){if(w.intro)m.x=m.x0;g.fillStyle='#1b0638';g.fillRect(m.x-4,m.y-4,m.w+8,30);g.fillStyle='#e822c8';g.fillRect(m.x,m.y,m.w,10);g.fillStyle='#8e0f7c';g.fillRect(m.x,m.y+10,m.w,12);g.fillStyle='#ffc531';for(let q=14;q<m.w-10;q+=34)g.fillRect(m.x+q,m.y+13,16,5)}
 for(const u of w.puff){const q=u.a>0?Math.sin(u.a/14*Math.PI)*.45:0;cosa('puff',u.x,u.y+4,92,{sy:1-q,sx:1+q*.4})}
 const bob=Math.sin(w.t*.09)*5;for(const m of w.mins)if(m.x>sx-40&&m.x<sx+VW+40)cosa('min',m.x,m.y+22+Math.sin(w.t*.09+m.x*.02)*4,44);
 for(const o of w.it){if(o.i!==undefined){g.save();g.translate(o.x,o.y+bob);g.rotate(A.calm?0:w.t*.01);g.fillStyle='#fff3';for(let q=0;q<8;q++){g.rotate(Math.PI/4);g.fillRect(-7,-62,14,50)}g.restore();cosa(L.it[o.i],o.x,o.y+38+bob,76)}else if(o.dis){g.fillStyle='#ffc53155';g.fillRect(o.x-40,o.y-42+bob,80,80);cosa('foglio',o.x,o.y+36+bob,70)}else cosa(o.cake?'cake':'coffee',o.x,o.y+30+(o.cof?0:bob*.5),60)}
 for(const e of w.en){if(!e.h||e.x<sx-90||e.x>sx+VW+90)continue;const z=e.k==='panni'?84:e.k==='brick'?58:70,q=e.fly||e.k==='brick'?0:Math.sin((e.t||0)*.22)*.07;cosa(e.k,e.x,e.y+4,z,{sx:1+q,sy:1-q+(e.k==='panni'&&e.h<2?-.3:0),f:e.v>0?(e.k==='sock'||e.k==='pig'?1:1):(['pig','sock','duck'].includes(e.k)?-1:1)})}
 const b=w.boss;if(b&&b.h>0){const q=b.gr===0?-.08:Math.sin(b.t*.12)*.03;if(!(b.inv%8>4))cosa(b.d.k,b.x+(b.d.k==='cart'&&!b.v&&b.st<=0&&b.t>12?Math.sin(b.t*2)*5:0),b.y+8,b.d.k==='panni'?250:220,{sx:(1+q)*(b.d.k==='cart'&&(b.v||p.x-b.x)<0?-1:1),sy:1-q-(b.inv>40?.2:0)});if(b.st>0){for(let k=0;k<3;k++)cosa('min',b.x+Math.cos(w.t*.1+k*2.1)*70,b.y-190+Math.sin(w.t*.1+k*2.1)*12,30)}}
 const k=w.kid,win=w.win||intro==='fine';if(win){k.f=1}if(L.calm&&intro!=='fine'){if(!w.pl)cosa('plush',intro?p.x+120:k.x,(intro?p.y:k.y)-8+Math.sin(w.t*.08)*6,intro?64:58)}else fig(L.k,win?HAP:!k.gr&&!intro?AIR:Math.abs(k.vx||0)>1&&!intro?legs(k.ph,1):STAND,intro?p.x+(VW<900?140:210):k.x,(intro?p.y:k.y)-(win?Math.abs(Math.sin(w.t*.16))*14:0),intro?-1:k.f,.128,1.5);
 if(w.pl)cosa('plush',w.pl.x,w.pl.y+28,56,{r:w.pl.t*.4*w.pl.f});
 if(p.cof>0&&!A.calm){g.fillStyle=w.t%12<6?'#ffc53155':'#e822c855';g.fillRect(p.x-44,p.y-130,88,130);g.fillRect(p.x-34,p.y-142,68,150)}
 if(!(p.inv%10>5))fig(A.look,win?HAP:!p.gr?AIR:Math.abs(p.vx)>.7?legs(p.ph,1):STAND,p.x,p.y+2-(win?Math.abs(Math.sin(w.t*.16+1))*14:0)+(p.gr&&Math.abs(p.vx)<=.7?Math.sin(w.t*.07)*.8:0),p.f,.196,1.45);
 for(const f of w.fx)if(f.min)cosa('min',f.x,f.y,46);else{g.fillStyle=f.c;g.fillRect(f.x-f.z/2,f.y-f.z/2,f.z,f.z)}
 if(w.st>0&&!intro)bubble(w.say,k.x,Math.min(k.y-112,Math.abs(k.x-p.x)<200?p.y-152:9999));
 g.restore();if(intro)return;
 for(let q=0;q<Math.max(3,p.hp);q++){g.globalAlpha=q<p.hp?1:.25;cosa('heart',36+q*42,58,40)}g.globalAlpha=1;cosa('min',36,106,38);A.text(p.min+(VW<900?'':' minuti per te'),62,90,24,'#ffc531');
 A.text('Ore '+L.ora,VW-20,34,26,'#ffe9c9','right');L.it.forEach((n,q)=>{const X=VW-44-(2-q)*54;g.fillStyle='#1b0638';g.fillRect(X-25,54,50,50);g.fillStyle=w.got[q]?'#e822c8':'#3a1670';g.fillRect(X-22,57,44,44);g.globalAlpha=w.got[q]?1:.35;cosa(n,X,99,40);g.globalAlpha=1});
 if(b&&b.on&&b.h>0){const q=Math.min(520,VW-60),X=(VW-q)/2;A.text(b.d.n,VW/2,VH-52,22,'#ffe9c9','center');g.fillStyle='#1b0638';g.fillRect(X-4,VH-36,q+8,20);g.fillStyle='#e822c8';g.fillRect(X,VH-32,q*b.h/b.hm,12)}}
/* ---------- schermate ---------- */
function start(l){lv=l;W=build(l);W.l=l;W.intro=1;const L=LV[l];A.talk({n:'Ore '+L.ora+': '+L.n.toLowerCase().replace(/^./,c=>c),mi:'Missione: '+L.mi,t:L.t,mam:1,btn:'VIA',oc:l===0?'Muoviti, salta, e quando serve aiuto lancio il pupazzo.':L.bg===6?'I nastri ti spostano e in fondo c\'è un carrello impazzito.':L.bg===7?'Il bordo è bagnato: si scivola.':L.bg===8?'Le mensole gialle cedono. Passa veloce.':L.calm?'Nessun nemico. Prenditela comoda.':'Trova i tre oggetti, poi raggiungi: '+L.ex.toLowerCase()+'.',who:l===0?'ASSISTENTE':'',cb:()=>{W.intro=0;A.show('mam');talk(L.boss?'Prima i tre oggetti, capo. Poi il resto.':L.q[0],170)},back:menu})}
function finish(){const p=W.p,L=W.L,l=lv,prima=isDone(l);sv.done[L.id]=Math.max(sv.done[L.id]||0,p.min);sv.wal+=p.min;save();W.win=0;W.fine=1;p.f=1;const N=LV.length;let pr=(l+1)%N;for(let k=1;k<N;k++)if(!isDone((l+k)%N)){pr=(l+k)%N;break}const tutti=LV.every((_,i)=>isDone(i)),last=tutti&&(!prima||l===N-1),tot=LV.reduce((a,x)=>a+(sv.done[x.id]||0),0);
 A.talk({n:last?'Giornata finita':'Livello completato',mi:`Minuti tutti per te: ${p.min}`+(last?`. Nell'intera giornata: ${tot}`:`. Da spendere: ${sv.wal}`),t:L.fine,mam:'fine',btn:last?'ALBUM':'PROSSIMO LIVELLO',oc:last?'Domani si ricomincia alle 7:12.':`Ore ${LV[pr].ora}: ${LV[pr].n[0].toLowerCase()+LV[pr].n.slice(1)}.`,cb:()=>last?album():start(pr),back:menu})}
const ico=(k,z)=>{const i=COSE.indexOf(k);return`<i class="ic" style="width:${z}px;height:${z}px;background-size:${COSE.length*z}px ${z}px;background-position:-${i*z}px 0"></i>`};
function menu(){const nx=LV.findIndex((_,i)=>!isDone(i));$('ml2').innerHTML=LV.map((L,i)=>`<button id="y${i}" class="${i===nx?'now':isDone(i)?'done':''}" style="background-image:url(art/bg${L.bg}.png)"><span><b>${L.ora}</b>${L.n}<small>${isDone(i)?'Minuti: '+sv.done[L.id]+(sv.dis[L.id]?', disegno trovato':', manca il disegno'):'Da giocare'}</small></span></button>`).join('');LV.forEach((L,i)=>$('y'+i).onclick=()=>A.ready.then(()=>{A.sfx('ok');start(i)}));$('b-caso').onclick=()=>A.ready.then(()=>{const d=LV.map((_,i)=>i).filter(i=>!isDone(i)&&i!==lv),q=d.length?d:LV.map((_,i)=>i).filter(i=>i!==lv);A.sfx('ok');start(q[Math.random()*q.length|0])});$('b-shop').textContent='NEGOZIO ('+sv.wal+')';$('b-alb').textContent='ALBUM ('+Object.keys(sv.dis).length+'/'+LV.length+')';A.show('mmap')}
function shop(msg){$('swal').innerHTML=ico('min',34)+`<span>${sv.wal} minuti da spendere</span>`;$('smsg').textContent=msg||'Si guadagnano finendo i livelli, anche rigiocandoli.';$('slist').innerHTML=SHOP.map((o,i)=>{const h=sv.own[o.k];return`<button id="z${i}" class="${h?'own':''}" ${h||sv.wal<o.c?'disabled':''}>${ico(o.k,52)}<span><b>${o.n}</b>${o.d}</span><em>${h?'TUO':o.c}</em></button>`}).join('');SHOP.forEach((o,i)=>$('z'+i).onclick=()=>{if(sv.own[o.k]||sv.wal<o.c)return;sv.wal-=o.c;sv.own[o.k]=1;save();A.sfx('win');shop(o.n+': da adesso vale in tutti i livelli.')});A.show('shop')}
function album(){const n=Object.keys(sv.dis).length;$('ahint').textContent=n>=LV.length?'Li hai trovati tutti. Sul frigo non c\'è più posto.':'In ogni livello c\'è un foglio nascosto in alto.';$('alist').innerHTML=LV.map((L,i)=>sv.dis[L.id]?`<figure><img src="art/dis${i}.png" alt=""><figcaption>${DID[i]}</figcaption></figure>`:`<figure class="no">${ico('foglio',60)}<figcaption>${L.ora}, ${L.n}</figcaption></figure>`).join('');A.show('album')}
const nome=()=>sv.nome||'ASSISTENTE';
$('b-shop').onclick=()=>{A.sfx('ok');shop()};$('b-alb').onclick=()=>{A.sfx('ok');album()};$('b-sback').onclick=$('b-aback').onclick=()=>{A.sfx('ok');menu()};$('b-look').onclick=()=>{A.sfx('ok');A.pick(menu)};
const nf=$('o-nome');nf.value=sv.nome;nf.addEventListener('input',()=>{sv.nome=nf.value.trim().toUpperCase().slice(0,14);save()});for(const e of['keydown','keyup'])nf.addEventListener(e,v=>v.stopPropagation());
window.MAM={tick,draw,menu,start,shop,album,nome,sv,LV,build,move,get W(){return W},set W(v){W=v}};
}
