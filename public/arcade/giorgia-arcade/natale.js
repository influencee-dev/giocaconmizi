/* Christmas Edition: corsa infinita nel paese innevato. Mezza Giorgia, mezza maialina.
   Un tasto solo: tieni premuto per saltare più in alto, tocca in aria per la «culata» che schiaccia i dolci. */
{
const A=window.ARC,$=i=>document.getElementById(i),COSE=["panettone", "pandoro", "torrone", "cotechino", "cartellate", "struffoli", "vola", "pacco", "stella", "scudo", "nonna"],rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.random()*a.length|0];
const GIORNI=[['24 DICEMBRE','Il cenone'],['25 DICEMBRE','Il pranzo, che finisce alle sei'],['26 DICEMBRE','Gli avanzi'],['31 DICEMBRE','Il secondo cenone'],['1 GENNAIO','Gli avanzi del secondo cenone'],['6 GENNAIO','La calza'],['7 GENNAIO','È finita! No: è già uscita la colomba']];
const TINTE=['#00000000','#ffd08a30','#ff9a7a2c','#1a064a50','#ffc8e02c','#5a2a9040','#9affc828'];
const CIBO={panettone:[86,.8],pandoro:[92,.72],torrone:[104,.6],cotechino:[88,.8],cartellate:[74,.8],struffoli:[84,.75]};
const PRESA=['Solo un assaggio','Era piccolino','Lo finisco io','Non si butta niente','Domani insalata'],PESTA=['SPLAT!','CULATA!','SPIACCICATO!','NIENTE BIS!'],NONNA=['Mangia, che sei sciupata!','Ne prendi ancora?','Te l\'ho già tagliato!','E il secondo?'];
let sv={best:0,alt:0,giorno:0};try{Object.assign(sv,JSON.parse(localStorage.getItem('giocamizi-arcade-natale')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('giocamizi-arcade-natale',JSON.stringify(sv))}catch(e){}};
const GT=600,X0=()=>A.VW*.26;let W=null;
function nuovo(){W={t:0,x:0,y:0,vy:0,gr:1,v:7,hold:0,slam:0,sq:0,hp:3,inv:0,sh:0,mo:0,pk:0,pts:0,hi:0,ph:0,ob:[],fx:[],tx:[],next:1100,day:-1,ban:0,slow:0,camy:0,neve:Array.from({length:70},()=>[Math.random(),Math.random(),rnd(2,6),rnd(.4,1.4)]),shake:0,n:0}}
const scritta=(s,x,y,c='#ffc531',z=30,t=60)=>W.tx.push({s,x,y,c,z,t,m:t});
const pop=(x,y,cs,n)=>{for(let i=0;i<n;i++){const a=rnd(0,6.28),v=rnd(2,9);W.fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-3,t:rnd(14,32),c:pick(cs),z:rnd(5,12)})}};
/* il percorso: più si corre, più spazio c'è tra un gruppo e l'altro, così si passa sempre */
function semina(w){while(w.next<w.x+A.VW+700){const d=Math.max(0,w.day),x=w.next,r=Math.random(),K=Object.keys(CIBO);w.n++;
  if(w.n%9===0)w.ob.push({k:'pacco',x,y:0,z:84});
  else if(w.n%13===0)w.ob.push({k:'scudo',x,y:rnd(150,230),z:72});
  else if(w.n>6&&r<.14)w.ob.push({k:'nonna',x,y:0,z:150,bad:1,w:.4,s:pick(NONNA),v:-1});
  else if(w.n>4&&r<.34)w.ob.push({k:'vola',x,y:rnd(210,330),z:80,bad:1,w:.7,fly:rnd(0,6)});
  else if(d>0&&r<.5){for(let i=0;i<2;i++){const k=pick(K);w.ob.push({k,x:x+i*74,y:0,z:CIBO[k][0]*.92,bad:1,w:CIBO[k][1]})}}
  else if(d>1&&r<.6){w.ob.push({k:'torrone',x,y:0,z:96,bad:1,w:.6},{k:'torrone',x,y:84,z:96,bad:1,w:.6})}
  else{const k=pick(K);w.ob.push({k,x,y:0,z:CIBO[k][0],bad:1,w:CIBO[k][1]})}
  if(Math.random()<.6){const h=rnd(200,330)+w.mo*26,m=w.v*24;for(let i=-2;i<=2;i++)w.ob.push({k:'stella',x:x+i*m/2.4,y:h-i*i*26,z:46})}
  w.next+=w.v*rnd(58,84)+190}}
function salta(){const w=W;if(!w||w.dead)return;if(w.gr){w.vy=18+w.mo*1.5+Math.min(w.day,12)*.5;w.gr=0;w.hold=20;w.pk=0;w.slam=0;w.pul=1;A.sfx('whoosh')}else if(!w.slam&&w.y>50){w.slam=1;w.vy=-30;w.hold=0;A.sfx('whoosh')}}
function colpo(o){const w=W;if(w.sh){w.sh=0;o.via=1;A.sfx('block');scritta('NO, GRAZIE!',w.x,w.y+190,'#ffffff',34);pop(w.x+40,GT-w.y-60,['#fff','#d62034'],12);w.inv=40;return}
 w.hp--;w.inv=95;w.mo=0;w.slow=70;w.shake=10;A.sfx('big');scritta(o.k==='nonna'?'Non si dice di no':pick(PRESA),w.x+20,w.y+200,'#ffb3c4',30,80);if(w.hp<=0)fine()}
function fine(){const w=W;w.dead=1;const r=w.pts>sv.best;sv.best=Math.max(sv.best,w.pts);sv.alt=Math.max(sv.alt,w.hi);sv.giorno=Math.max(sv.giorno,w.day);save();
 $('otxt').textContent=`Sei arrivata al ${GIORNI[Math.min(w.day,6)][0].toLowerCase()} con ${w.pts} punti${r?', nuovo record':''}. Salto più alto: ${(w.hi/60).toFixed(1).replace('.',',')} metri. Il divano ha vinto, per oggi.`;A.over(via,()=>apri())}
function tick(i){const w=W;if(!w||w.dead)return;w.t++;if(i.jp)salta();
 const base=7+Math.min(9,w.x/5200)+Math.max(0,w.x-46800)/30000;w.v+=((w.slow>0?base*.62:base)-w.v)*.05;if(w.slow>0)w.slow--;if(w.inv>0)w.inv--;if(w.sq>0)w.sq--;if(w.ban>0)w.ban--;w.shake*=.86;
 w.x+=w.v;w.ph+=w.v*.034;const d=Math.floor(w.x/5200);if(d!==w.day){w.day=d;w.ban=150;A.sfx('bell');if(d>0){w.pts+=250}}
 if(!w.gr){const g=w.slam?1.6:i.j&&w.hold>0&&w.vy>0?.34:.94;if(w.hold>0)w.hold--;if(!i.j)w.hold=0;w.vy-=g;w.y+=w.vy;w.pk=Math.max(w.pk,w.y);
  if(w.y<=0){w.y=0;w.gr=1;w.sq=10;const h=w.pk;pop(w.x,GT,['#fff','#dfe9ff'],w.slam?16:7);if(w.slam){w.shake=8;A.sfx('block')}
   if(h>60){const p=Math.round(h/6)*(1+w.mo);w.pts+=p;const al=h>w.hi;w.hi=Math.max(w.hi,h);if(w.saltati)w.mo=Math.min(6,w.mo+1);scritta('+'+p+(al&&h>260?'  PIÙ IN ALTO!':''),w.x,120,al&&h>260?'#ffffff':'#ffc531',al&&h>260?38:30)}w.slam=0;w.vy=0;w.saltati=0}}
 w.camy+=(Math.max(0,w.y-250)-w.camy)*.16;semina(w);
 for(const o of w.ob){if(o.v)o.x+=o.v;if(o.fly!==undefined)o.y+=Math.sin(w.t*.07+o.fly)*1.6;if(o.via)continue;const dx=Math.abs(o.x-w.x),hw=o.z*.5*(o.w||.9),top=o.y+o.z*.82;
  if(o.bad){if(!o.ok&&o.x<w.x-40&&!w.gr){o.ok=1;w.saltati=1}
   if(dx<hw+26&&w.y<top&&w.y+118>o.y){if(w.slam||(!w.gr&&w.vy<-4&&w.y>o.y+o.z*.45&&o.k!=='nonna')){if(o.k==='nonna'){if(!w.inv)colpo(o);continue}o.via=1;w.slam=0;w.vy=17+w.mo*1.2;w.hold=i.j?10:0;w.pk=w.y;w.saltati=1;const p=40*(1+w.mo);w.pts+=p;scritta(pick(PESTA)+' +'+p,o.x,o.y+120,'#ff8fc0',34);pop(o.x,GT-o.y-30,['#ce7a36','#f4c454','#fff','#d62034'],22);w.shake=7;A.sfx('big')}else if(!w.inv)colpo(o)}}
  else if(dx<hw+44&&w.y<o.y+o.z+14&&w.y+140>o.y){if(o.k==='stella'){o.via=1;w.pts+=10*(1+w.mo);A.sfx('ok');pop(o.x,GT-o.y-20,['#ffce32','#fff'],5)}
   else if(o.k==='scudo'){o.via=1;w.sh=1;A.sfx('sp');scritta('SONO PIENA, GRAZIE',o.x,o.y+110,'#ffffff',30)}
   else if(o.k==='pacco'&&w.y<o.z*.9){o.sq=14;w.y=Math.max(w.y,o.z*.7);w.vy=25+w.mo*1.5+Math.min(w.day,12)*.6;w.gr=0;w.slam=0;w.hold=0;w.pk=w.y;w.saltati=1;o.usato=1;A.sfx('sp');pop(o.x,GT-60,['#28a064','#ffd63c'],14);o.k='paccou'}}
  if(o.sq>0)o.sq--}
 w.ob=w.ob.filter(o=>o.x>w.x-700&&!(o.via));w.fx=w.fx.filter(f=>{f.x+=f.vx;f.y+=f.vy;f.vy+=.5;return--f.t>0});w.tx=w.tx.filter(f=>{f.y+=1;return--f.t>0})}
function cosa(n,x,y,z,sx=1,sy=1,r=0){const g=A.g,k=COSE.indexOf(n==='paccou'?'pacco':n);g.save();g.translate(x,y);if(r)g.rotate(r);g.scale(sx,sy);g.drawImage(A.IM.natale,k*26,0,26,26,-z/2,-z,z,z);g.restore()}
const P0=A.PO.idle;
function posa(w){if(!w.gr){if(w.slam)return{...P0,lean:-26,dy:10,fx:70,fy:-190,fr:-50,bx:170,by:-170,br:-60,uF:-100,fF:10,uB:110,fB:-50};const u=w.vy>0;return{...P0,lean:u?10:-4,fx:20,fy:u?-130:-60,fr:12,bx:40,by:u?-60:-130,br:34,uF:u?-96:-60,fF:10,uB:u?96:60,fB:-40}}
 const c=Math.cos(w.ph),s=Math.sin(w.ph);return{...P0,lean:13,dy:-Math.abs(s)*12,fx:-125+125*c,fy:Math.min(0,s)*110,fr:s<0?26:0,bx:134-125*c,by:-13+Math.min(0,-s)*110,br:s>0?26:0,uF:-36*c,fF:-14,uB:-34*c,fB:-18,head:-8}}
function draw(){A.size();const g=A.g,w=W;if(!w)return;const VW=A.VW,VH=A.VH,x0=X0(),sx=w.x-x0,oy=VH-720,B=A.IM.bgx,s=(oy+606)/206*.98,bw=640*s,py=w.camy*.35;
 g.fillStyle='#0e123e';g.fillRect(0,0,VW,VH);const o=((sx*.3)%bw+bw)%bw;for(let x=-o;x<VW;x+=bw){if(py>0){g.fillStyle='#0e123e';g.fillRect(x,0,bw+1,py+2)}g.drawImage(B,0,0,640,240,Math.floor(x),py,Math.ceil(bw)+1,240*s)}
 g.fillStyle=TINTE[clamp(w.day,0,6)];g.fillRect(0,0,VW,VH);
 g.save();g.translate(A.calm?0:rnd(-1,1)*(w.shake>.5?w.shake:0),oy+w.camy);g.translate(-sx,0);
 g.fillStyle='#8fa4d8';g.fillRect(sx-20,GT+6,VW+40,900);g.fillStyle='#f6f9ff';g.fillRect(sx-20,GT,VW+40,26);g.fillStyle='#d4e0fa';const c0=Math.floor((sx-60)/60);for(let c=c0;c<c0+VW/60+3;c++){const X=c*60,h=((c*37)%5+5)%5;g.fillStyle='#f6f9ff';g.fillRect(X,GT+26,34,6+h*3);g.fillStyle='#7c92ca';g.fillRect(X+14+h*5,GT+58+h*9,22,5);g.fillRect(X+38-h*4,GT+92-h*4,14,5)}
 for(const q of w.ob){if(q.x<sx-120||q.x>sx+VW+120)continue;const Y=GT-q.y+(q.y?0:5),p=q.sq>0?Math.sin(q.sq/14*Math.PI)*.4:0;if(q.k==='stella')cosa('stella',q.x,Y+Math.sin(w.t*.1+q.x)*4,46);else if(q.k==='nonna'){cosa('nonna',q.x,Y,q.z,-1,1+Math.sin(w.t*.2)*.02);if(q.x<sx+VW-40&&q.x>w.x-60)nuvola(q.s,q.x-20,GT-q.z-12)}else if(q.k==='scudo'){g.fillStyle='#ffffff44';g.fillRect(q.x-46,Y-76,92,76);cosa('scudo',q.x,Y,q.z)}else cosa(q.k,q.x,Y,q.z,1+p*.5,1-p+(q.bad&&!q.y?Math.sin(w.t*.16+q.x)*.05:0))}
 g.fillStyle='#4a5a9866';const sh=clamp(1-w.y/600,.3,1);g.fillRect(w.x-62*sh,GT+4,124*sh,9);
 if(w.v>11&&w.gr&&!A.calm){g.fillStyle='#ffffff90';for(let k=0;k<4;k++)g.fillRect(w.x-130-((w.t*17+k*53)%110),GT-34-k*34,46,5)}
 if(!(w.inv%10>5)){const q=w.sq>0?Math.sin(w.sq/10*Math.PI)*.16:0,S=.34;g.save();g.translate(w.x,GT-w.y+4);g.scale(S*(1+q*.5),S*(1-q));g.translate(-205,-576);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';A.drawBody('mai',posa(w),1,1.3);g.restore();g.imageSmoothingEnabled=false;if(w.sh)cosa('scudo',w.x+74,GT-w.y-186+Math.sin(w.t*.1)*4,62)}
 for(const f of w.fx){g.fillStyle=f.c;g.fillRect(f.x-f.z/2,f.y-f.z/2,f.z,f.z)}
 for(const f of w.tx){g.globalAlpha=Math.min(1,f.t/18);A.text(f.s,clamp(f.x,sx+150,sx+VW-150),GT-f.y,f.z,f.c,'center',1);g.globalAlpha=1}
 g.restore();
 g.fillStyle='#fff';if(!A.calm)for(const n of w.neve){const X=((n[0]*VW-w.x*.12*n[3])%VW+VW)%VW,Y=(n[1]*VH+w.t*n[3]*1.7+w.camy*.5)%VH;g.globalAlpha=.75;g.fillRect(X,Y,n[2],n[2])}g.globalAlpha=1;
 for(let k=0;k<3;k++){const c=k<w.hp?'#ff3f5e':'#3a1650';[[1,0,2,1],[4,0,2,1],[0,1,7,2],[1,3,5,1],[2,4,3,1],[3,5,1,1]].forEach(q=>{g.fillStyle=c;g.fillRect(20+k*46+q[0]*5,20+q[1]*5,q[2]*5,q[3]*5)})}
 A.text(String(w.pts),VW-20,38,40,'#ffc531','right');A.text('Record '+Math.max(sv.best,w.pts),VW-20,72,20,'#ffe9c9','right');
 A.text('MOLLA',20,74,18,'#ffe9c9');for(let k=0;k<6;k++){g.fillStyle='#150530';g.fillRect(92+k*20,64,18,20);g.fillStyle=k<w.mo?'#ff6f9f':'#3a1670';g.fillRect(94+k*20,66,14,16)}
 if(!w.gr&&w.y>130)A.text((w.y/60).toFixed(1).replace('.',',')+' m',x0+96,clamp(oy+w.camy+GT-w.y-110,120,VH-120),26,'#ffffff');
 if(w.ban>0){const G=GIORNI[Math.min(w.day,6)];A.text(G[0],VW/2,VH*.24,VW<900?58:84,'#ffc531','center',1);A.text(G[1],VW/2,VH*.24+(VW<900?52:68),VW<900?25:32,'#ffe9c9','center')}
 else if(w.x<2600)A.text(w.x<1300?'Tieni premuto: salti più in alto':'In aria, tocca ancora: culata!',VW/2,VH*.26,VW<900?30:36,'#ffffff','center')}
function nuvola(s,x,y){const g=A.g;g.font="700 20px 'Pixelify Sans','Courier New',monospace";const w=g.measureText(s).width+24;x-=w*.4;g.fillStyle='#1b0638';g.fillRect(x-4,y-40,w+8,38);g.fillRect(x+w*.5,y-4,14,12);g.fillStyle='#fff';g.fillRect(x,y-36,w,30);g.fillStyle='#1b0638';g.textAlign='left';g.textBaseline='middle';g.fillText(s,x+12,y-20)}
function via(){nuovo();A.show('nat')}
function apri(){$('xrec').textContent=sv.best?`Record ${sv.best} punti, salto di ${(sv.alt/60).toFixed(1).replace('.',',')} metri`:'Il Natale è lungo. Tu corri.';A.show('xmas')}
window.NAT={tick,draw,via,apri,get W(){return W}};
}
