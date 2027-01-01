/* Una giornata da mamma: il motore (schermo, suoni, personaggi, comandi, dialoghi).
   I livelli, il negozio e l'album stanno in mamma.js. Gioco per adulti di Giocamizi, gennaio 2027.
   Salva solo sul dispositivo (chiavi in lib/contenuti/legal.ts): niente parte verso la rete. */
{
const META={"ceo": {"thB": [0, 0, 113, 147, 123, 278], "shB": [115, 0, 120, 135, 47, 390], "ftB": [237, 0, 65, 78, 28, 506], "thF": [304, 0, 128, 135, 245, 275], "shF": [434, 0, 68, 125, 307, 381], "ftF": [504, 0, 84, 66, 307, 487], "to": [590, 0, 181, 241, 141, 90], "he": [773, 0, 110, 121, 200, 16], "uB": [885, 0, 83, 104, 118, 134], "fB": [970, 0, 87, 54, 118, 184], "uF": [1059, 0, 62, 98, 275, 138], "fF": [1123, 0, 55, 103, 300, 133]}, "mom": {"thB": [0, 0, 113, 147, 123, 278], "shB": [115, 0, 120, 135, 47, 390], "ftB": [237, 0, 65, 78, 28, 506], "thF": [304, 0, 128, 135, 245, 275], "shF": [434, 0, 68, 125, 307, 381], "ftF": [504, 0, 84, 66, 307, 487], "to": [590, 0, 198, 241, 137, 90], "he": [790, 0, 110, 121, 200, 16], "uB": [902, 0, 108, 130, 105, 121], "fB": [1012, 0, 100, 67, 105, 184], "uF": [1114, 0, 86, 124, 263, 125], "fF": [1202, 0, 77, 115, 287, 133]}, "tec": {"thB": [0, 0, 113, 147, 123, 278], "shB": [115, 0, 120, 135, 47, 390], "ftB": [237, 0, 65, 78, 28, 506], "thF": [304, 0, 128, 135, 245, 275], "shF": [434, 0, 68, 125, 307, 381], "ftF": [504, 0, 84, 66, 307, 487], "to": [590, 0, 181, 241, 141, 90], "he": [773, 0, 110, 121, 200, 16], "uB": [885, 0, 83, 104, 118, 134], "fB": [970, 0, 87, 54, 118, 184], "uF": [1059, 0, 62, 98, 275, 138], "fF": [1123, 0, 55, 103, 300, 133]}, "str": {"thB": [0, 0, 113, 147, 123, 278], "shB": [115, 0, 120, 135, 47, 390], "ftB": [237, 0, 65, 78, 28, 506], "thF": [304, 0, 128, 135, 245, 275], "shF": [434, 0, 68, 125, 307, 381], "ftF": [504, 0, 84, 66, 307, 487], "to": [590, 0, 181, 241, 141, 90], "he": [773, 0, 110, 121, 200, 16], "uB": [885, 0, 83, 104, 118, 134], "fB": [970, 0, 87, 54, 118, 184], "uF": [1059, 0, 62, 98, 275, 138], "fF": [1123, 0, 55, 103, 300, 133]}, "kid": {"thB": [0, 0, 128, 140, 114, 296], "shB": [130, 0, 110, 150, 60, 380], "ftB": [242, 0, 80, 98, 22, 492], "thF": [324, 0, 138, 108, 234, 294], "shF": [464, 0, 58, 176, 314, 344], "ftF": [524, 0, 88, 80, 310, 482], "to": [614, 0, 152, 284, 164, 92], "he": [768, 0, 146, 154, 176, 2], "uB": [916, 0, 98, 122, 112, 124], "fB": [1016, 0, 98, 60, 114, 184], "uF": [1116, 0, 88, 122, 260, 126], "fF": [1206, 0, 62, 120, 298, 128]}, "kidw": {"thB": [0, 0, 128, 140, 114, 296], "shB": [130, 0, 110, 150, 60, 380], "ftB": [242, 0, 80, 98, 22, 492], "thF": [324, 0, 138, 108, 234, 294], "shF": [464, 0, 58, 176, 314, 344], "ftF": [524, 0, 88, 80, 310, 482], "to": [614, 0, 152, 284, 164, 92], "he": [768, 0, 146, 154, 176, 2], "uB": [916, 0, 98, 122, 112, 124], "fB": [1016, 0, 98, 60, 114, 184], "uF": [1116, 0, 88, 122, 260, 126], "fF": [1206, 0, 62, 120, 298, 128]}};
const $=i=>document.getElementById(i),cv=$('c'),g=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),RAD=Math.PI/180;
let scene='mmap',VW=1280,VH=720,acc=0,last=0,paused=false,look=0;
/* ---------- impostazioni ---------- */
let opt={mus:true,sfx:true,look:0};
try{Object.assign(opt,JSON.parse(localStorage.getItem('giocamizi-giornata-opzioni')||'{}'))}catch(e){}
look=LOOKOK(opt.look);function LOOKOK(n){return n>=0&&n<4?n|0:0}
const saveOpt=()=>{try{localStorage.setItem('giocamizi-giornata-opzioni',JSON.stringify({...opt,look}))}catch(e){}};
/* ---------- immagini ---------- */
const IM={};
const load=(k,src)=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=src;IM[k]=i});
const IDS=['ceo','mom','tec','str','kid','kidw'],IC=['cose',...Array.from({length:10},(_,i)=>'bg'+i)];
const ready=Promise.all([...IC.map(k=>load(k,`art/${k}.png`)),...IDS.map(k=>load(k,`art/${k}.png`))]);
/* ---------- audio ---------- */
let AC,noiseBuf,nextT=0,step=0;
function audio(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();noiseBuf=AC.createBuffer(1,AC.sampleRate*.5,AC.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}catch(e){return}}if(AC.state==='suspended')AC.resume().catch(()=>{})}
function tone(f,t,d,type,v,f2){const o=AC.createOscillator(),a=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(a).connect(AC.destination);o.start(t);o.stop(t+d)}
function noise(t,d,v,f){const s=AC.createBufferSource(),a=AC.createGain(),q=AC.createBiquadFilter();s.buffer=noiseBuf;q.type='lowpass';q.frequency.value=f;a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(q).connect(a).connect(AC.destination);s.start(t);s.stop(t+d)}
function sfx(k){if(!AC||!opt.sfx)return;const t=AC.currentTime;
 if(k==='whoosh')noise(t,.12,.12,1400);
 if(k==='hit'){noise(t,.13,.4,2600);tone(190,t,.13,'square',.16,60)}
 if(k==='big'){noise(t,.28,.55,1900);tone(140,t,.3,'sawtooth',.25,38)}
 if(k==='block'){tone(520,t,.07,'square',.09,300);noise(t,.06,.14,900)}
 if(k==='sp'){tone(220,t,.5,'sawtooth',.15,1400);tone(330,t+.06,.5,'square',.08,1900)}
 if(k==='ok')tone(660,t,.09,'square',.1,990);
 if(k==='bell'){tone(880,t,.6,'square',.1);tone(1320,t,.5,'triangle',.12)}
 if(k==='win')[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,t+i*.11,.2,'square',.11));
}

const BS2=[48,55,52,55,45,52,48,52,53,57,53,48,55,50,55,47],LD2=[76,0,79,0,84,79,0,76,72,0,76,0,81,0,79,76,77,0,81,0,84,0,81,77,79,0,77,76,74,0,71,74];

function music(){if(!AC||!opt.mus||scene!=='mam'){nextT=0;return}
 const mf=n=>440*2**((n-69)/12);if(nextT<AC.currentTime)nextT=AC.currentTime+.04;
 while(nextT<AC.currentTime+.15){const s=step%64,t=nextT,BASS=BS2,LEAD=LD2;
  tone(mf(BASS[(s>>2)%16]-(s%2?0:12)),t,.1,'sawtooth',.05);
  const n=LEAD[s%LEAD.length];if(n&&(step>>6)%4!==0)tone(mf(n),t,.14,'square',.028);
  if(s%4===0)tone(120,t,.1,'sine',.17,40);if(s%8===4)noise(t,.1,.08,4200);else if(s%2)noise(t,.03,.03,9000);
  nextT+=.108;step++}}
/* ---------- scheletro: coordinate del disegno originale ---------- */
const PEL=[235,300],ORI=[205,566],SC=.72;
const J={he:[245,126],shF:[288,154],elF:[322,222],fiF:[338,148],shB:[178,154],elB:[138,218],fiB:[190,203],hiF:[283,302],knF:[342,372],anF:[335,502],hiB:[196,314],knB:[140,408],anB:[76,515]};
const ang=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]),len=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1]);
const KEYS=['dx','dy','lean','head','uF','fF','uB','fB','fx','fy','fr','bx','by','br','tw'];
const Z=Object.fromEntries(KEYS.map(k=>[k,0]));
const PO={idle:{}};
for(const k in PO)PO[k]={...Z,...PO[k]};
const pelT=(p,v)=>{const a=p.lean*RAD,c=Math.cos(a),s=Math.sin(a),x=v[0]-PEL[0],y=v[1]-PEL[1];return[PEL[0]+p.dx+x*c-y*s,PEL[1]+p.dy+x*s+y*c]};
const add=(o,a,b,r)=>{const c=Math.cos(r),s=Math.sin(r),x=b[0]-a[0],y=b[1]-a[1];return[o[0]+x*c-y*s,o[1]+x*s+y*c]};
function leg(p,hi,kn,an,tx,ty){const h=pelT(p,hi),l1=len(hi,kn),l2=len(kn,an);let t=[an[0]+tx,an[1]+ty],d=len(h,t);const mx=(l1+l2)*.995,mn=Math.abs(l1-l2)+22;const a0=ang(h,t);if(d>mx||d<mn){d=clamp(d,mn,mx);t=[h[0]+Math.cos(a0)*d,h[1]+Math.sin(a0)*d]}
 const A=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)),k=[h[0]+Math.cos(a0-A)*l1,h[1]+Math.sin(a0-A)*l1];return{h,k,t,r1:ang(h,k)-ang(hi,kn),r2:ang(k,t)-ang(kn,an)}}
const SM={};function small(id){if(SM[id])return SM[id];const i=IM[id],c=document.createElement('canvas');c.width=Math.ceil(i.width*.4);c.height=Math.ceil(i.height*.4);const q=c.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(i,0,0,i.width*.4,i.height*.4);return SM[id]=c}
function drawBody(id,p,face,hs){const im=hs?small(id):IM[id],M=META[id],z=hs?.4:1;
 const pt=(k,at,pv,r)=>{const m=M[k];g.save();g.translate(at[0],at[1]);g.rotate(r);if(hs&&k[0]==='h')g.scale(hs,hs);g.drawImage(im,m[0]*z,m[1]*z,m[2]*z,m[3]*z,m[4]-pv[0],m[5]-pv[1],m[2],m[3]);g.restore()};
 const L=p.lean*RAD,B=leg(p,J.hiB,J.knB,J.anB,p.bx,p.by),F=leg(p,J.hiF,J.knF,J.anF,p.fx,p.fy);
 const a=(l,foot)=>{const s=foot==='B';pt('th'+foot,l.h,s?J.hiB:J.hiF,l.r1);pt('ft'+foot,l.t,s?J.anB:J.anF,(s?p.br:p.fr)*RAD);pt('sh'+foot,l.k,s?J.knB:J.knF,l.r2)};
 const high=p.by<-180;if(!high)a(B,'B');a(F,'F');
 if(M.ta)pt('ta',pelT(p,[104,286]),[104,286],L+Math.sin(performance.now()*.018)*.4);pt('to',pelT(p,PEL),PEL,L);pt(face<0&&M.hm?'hm':'he',pelT(p,J.he),J.he,L+p.head*RAD);if(high)a(B,'B');
 for(const s of['B','F']){const sh=J['sh'+s],el=J['el'+s],o=pelT(p,[sh[0]+p.tw*(s==='B'?1:-.55),sh[1]]),ru=L+p['u'+s]*RAD,e=add(o,sh,el,ru);pt('u'+s,o,sh,ru);pt('f'+s,e,el,L+p['f'+s]*RAD)}
}

/* ---------- disegno ---------- */
function text(s,x,y,z,c,al='left',sk){g.save();g.translate(x,y);if(sk)g.transform(1,0,-.18,1,0,0);g.font=`700 ${z}px 'Pixelify Sans','Courier New',monospace`;g.textAlign=al;g.textBaseline='middle';g.lineJoin='miter';g.miterLimit=3;if(sk){g.lineWidth=z*.24;g.strokeStyle='#150530';g.strokeText(s,z*.05,z*.07);g.fillStyle='#e822c8';g.fillText(s,z*.07,z*.08);g.lineWidth=z*.06;g.strokeText(s,0,0)}else{g.lineWidth=5;g.strokeStyle='#150530';g.strokeText(s,0,0)}g.fillStyle=c;g.fillText(s,0,0);g.restore()}
function size(){const r=cv.getBoundingClientRect(),as=r.width/Math.max(1,r.height);VW=Math.max(640,720*as);VH=VW/as;const k=Math.min(2,devicePixelRatio||1,1500/r.width),W=Math.round(r.width*k),H=Math.round(r.height*k);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
 const s=W/VW;g.setTransform(s,0,0,s,0,0);g.imageSmoothingEnabled=false}
const LOOK=[
 {id:'ceo',n:'CEO MODE',a:['Strategia +100','Negoziazione +90']},
 {id:'mom',n:'MOM MODE',a:['Multitasking +999','Pazienza +80']},
 {id:'tec',n:'TECH MODE',a:['Automazione +100','Analisi dati +95']},
 {id:'str',n:'STREET MODE',a:['Creatività +100','Problem solving +95']}];
const G='GIORGIA',inp={l:0,r:0,u:0,d:0,j:0,tp:0};
/* ---------- dialoghi ---------- */
let TK=null,ti=0,pk=null,rt=null,rb=null,back='mmap',pj=0;
function talk(o){TK=o;ti=0;$('th').textContent=o.n;$('tm').textContent=o.mi;show('talk');line()}
const nm=x=>x==='ASSISTENTE'?MAM.nome():x;
function line(){const o=TK,b=$('bub'),c=o.t[ti];if(!c){if(ti>o.t.length)return o.cb();b.className=o.who?'r':'n';b.children[0].textContent=nm(o.who||'');b.children[1].textContent=o.oc;$('tnext').textContent=o.btn;return}
 b.className=c[0]===G?'':c[0]?'r':'n';b.children[0].textContent=nm(c[0]);b.children[1].textContent=c[1];$('tnext').textContent='AVANTI'}
function looks(){$('looks').innerHTML=LOOK.map((l,i)=>`<button class="lk" id="k${i}" aria-pressed="${i===look}"><img src="art/look_${l.id}.jpg" alt=""><b>${l.n}</b>${l.a.map(x=>`<span>${x}</span>`).join('')}</button>`).join('');LOOK.forEach((l,i)=>$('k'+i).onclick=()=>{audio();sfx('ok');look=i;saveOpt();LOOK.forEach((_,j)=>$('k'+j).setAttribute('aria-pressed',j===i))})}
/* ---------- ciclo ---------- */
function loop(t){requestAnimationFrame(loop);const d=Math.min(60,t-last);last=t;if((scene!=='mam'&&scene!=='talk')||paused){acc=0;return}
 acc+=d;const m=scene==='mam';while(acc>=16.66){acc-=16.66;if(m){const j=inp.j||inp.u?1:0;MAM.tick({l:inp.l,r:inp.r,j,jp:j&&!pj,tp:inp.tp});pj=j;inp.tp=0;if(scene!=='mam')return}else MAM.W.t++}music();MAM.draw(m?0:TK.mam)}
/* ---------- schermate e comandi ---------- */
const SCR=['mmap','shop','album','sel','talk','opt','pause','over'];
function show(s){scene=s;SCR.forEach(k=>$(k).hidden=k!==s);$('app').classList.toggle('menuing',s!=='mam');$('bp').hidden=s!=='mam';Object.assign(inp,{l:0,r:0,u:0,d:0,j:0,tp:0});if(s!=='mam'){const b=$(s).querySelector('.first,.go');if(b&&!touch)b.focus({preventScroll:true})}}
let touch=matchMedia('(pointer:coarse)').matches;const setT=()=>{touch=true;$('app').classList.add('touch')};if(touch)setT();addEventListener('touchstart',()=>{if(!touch)setT()},{passive:true});
const on=(i,fn)=>$(i).addEventListener('click',()=>{audio();sfx('ok');fn()});
on('b-sel',()=>{const f=pk;pk=null;if(f)f();else MAM.menu()});
$('talk').addEventListener('click',e=>{if(e.target.closest('button'))return;audio();sfx('ok');ti++;line()});on('tnext',()=>{ti++;line()});on('tskip',()=>TK.cb());
on('b-opt',()=>{back='mmap';show('opt')});on('b-popt',()=>{back='pause';show('opt')});on('b-oback',()=>back==='mmap'?MAM.menu():show(back));
on('b-res',()=>show('mam'));on('b-quit',()=>MAM.menu());on('bp',()=>show('pause'));
on('b-retry',()=>{const f=rt;rt=rb=null;if(f)f()});on('b-menu',()=>{const f=rb;rt=rb=null;if(f)f()});
const po=()=>{$('o-mus').textContent=opt.mus?'ACCESA':'SPENTA';$('o-sfx').textContent=opt.sfx?'ACCESI':'SPENTI';saveOpt()};po();
on('o-mus',()=>{opt.mus=!opt.mus;po()});on('o-sfx',()=>{opt.sfx=!opt.sfx;po()});
const KD={ArrowLeft:'l',ArrowRight:'r',ArrowUp:'u',ArrowDown:'d'},PUP=['KeyA','KeyS','KeyZ'];
document.querySelectorAll('#at2 button').forEach(b=>{const k=b.dataset.m;b.addEventListener('pointerdown',e=>{if(k==='j')inp.j=1;else inp.tp=1;b.classList.add('on');try{b.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});for(const n of['pointerup','pointercancel'])b.addEventListener(n,()=>{if(k==='j')inp.j=0;b.classList.remove('on')})});
addEventListener('keydown',e=>{if(scene==='mam'){if(KD[e.code]){inp[KD[e.code]]=1;e.preventDefault()}else if(e.code==='Space'||e.code==='KeyX'){inp.j=1;e.preventDefault()}else if(PUP.includes(e.code)){if(!e.repeat)inp.tp=1}else if(e.code==='KeyP'||e.code==='Escape')show('pause');return}
 if(KD[e.code]){const b=[...$(scene).querySelectorAll('button:not(:disabled):not([hidden])')],i=b.indexOf(document.activeElement);b[(i+(e.code==='ArrowDown'||e.code==='ArrowRight'?1:-1)+b.length)%b.length]?.focus();e.preventDefault()}else if(scene==='pause'&&(e.code==='KeyP'||e.code==='Escape'))show('mam')});
addEventListener('keyup',e=>{if(e.code==='Space'||e.code==='KeyX')inp.j=0;if(KD[e.code])inp[KD[e.code]]=0});
const dp=$('dp');let pid=null;
function dpad(e){const r=dp.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*2-1,y=(e.clientY-r.top)/r.height*2-1,m=Math.hypot(x,y),a=Math.atan2(y,x)/RAD,o=m>.2,n={r:o&&Math.abs(a)<62?1:0,l:o&&Math.abs(a)>118?1:0,d:o&&a>28&&a<152?1:0,u:o&&a<-32&&a>-148?1:0};for(const k in n){if(n[k]!==inp[k])inp[k]=n[k];dp.querySelector('.'+k).classList.toggle('on',!!n[k])}}
const dend=e=>{if(e.pointerId!==pid)return;pid=null;for(const k of'lrud'){inp[k]=0;dp.querySelector('.'+k).classList.remove('on')}};
dp.addEventListener('pointerdown',e=>{pid=e.pointerId;try{dp.setPointerCapture(pid)}catch(_){}dpad(e);e.preventDefault()});dp.addEventListener('pointermove',e=>{if(e.pointerId===pid)dpad(e)});dp.addEventListener('pointerup',dend);dp.addEventListener('pointercancel',dend);
$('pad').addEventListener('touchstart',e=>e.preventDefault(),{passive:false});$('pad').addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('visibilitychange',()=>{if(document.hidden&&scene==='mam')show('pause')});
window.ARC={g,cv,IM,PO,calm,text,sfx,drawBody,size,talk,show,ready,get VW(){return VW},get VH(){return VH},get look(){return LOOK[look].id},pick(f){pk=f;looks();show('sel')},over(f,b){show('over');rt=f;rb=b}};
window.addEventListener('load',()=>{MAM.menu();requestAnimationFrame(loop)});
}
