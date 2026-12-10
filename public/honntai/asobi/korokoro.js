/* 荘園ころころ（落ち物合体ゲーム）。物理は Matter.js（cdnjs）。
   小物の大きさ・形・点数は ITEMS を編集する。数値は横幅420pxのときの大きさ */
{
/* ---------- 小物（形・当たり判定・絵。絵はすべてオリジナル） ----------
   t: c=円 / r=角丸の四角 / v=多角形。数値は横幅420pxのときの大きさ */
const ITEMS=[
 {n:'ボタン',t:'c',r:15,p:1,a:'<circle r="14.5" fill="#7c3aed" stroke="#4c1d95" stroke-width="1.5"/><circle r="10" fill="none" stroke="#c4b5fd" stroke-width="1.6"/><g fill="#2e1065"><circle cx="-3.6" cy="-3.6" r="1.9"/><circle cx="3.6" cy="-3.6" r="1.9"/><circle cx="-3.6" cy="3.6" r="1.9"/><circle cx="3.6" cy="3.6" r="1.9"/></g>'},
 {n:'ろうそく',t:'r',w:20,h:44,ch:9,p:3,a:'<circle cy="-13" r="9" fill="#fbbf24" opacity=".25"/><rect x="-8.5" y="-6" width="17" height="27.5" rx="3" fill="#fffbeb" stroke="#d6a84f" stroke-width="1.5"/><path d="M-8.5 -1q3 3 4 0t4 4 4-3" fill="none" stroke="#e7d3a3" stroke-width="1.4"/><path d="M0 -6v-3" stroke="#57534e" stroke-width="1.6"/><path d="M0 -21.5c5 6 6 10 0 13.5-6-3.5-5-7.5 0-13.5z" fill="#f97316"/><path d="M0 -16c2 3 2 5 0 7-2-2-2-4 0-7z" fill="#fef3c7"/>'},
 {n:'鍵',t:'r',w:58,h:26,ch:12,p:6,a:'<g stroke="#92400e" stroke-width="1.5"><circle cx="-17" r="11" fill="#f59e0b"/><rect x="-7" y="-3.8" width="35" height="7.6" rx="3" fill="#f59e0b"/><rect x="14" y="2.5" width="5" height="7.5" rx="1" fill="#f59e0b"/><rect x="21.5" y="2.5" width="5" height="10" rx="1" fill="#f59e0b"/></g><circle cx="-17" r="4.6" fill="#7c2d12"/><path d="M-22 -6q4-3 8 0" fill="none" stroke="#fde68a" stroke-width="1.4" stroke-linecap="round"/>'},
 {n:'懐中時計',t:'c',r:33,p:10,a:'<rect x="-5" y="-33" width="10" height="7" rx="2" fill="#9ca3af"/><circle cy="3" r="29" fill="#e5e7eb" stroke="#6b7280" stroke-width="3"/><circle cy="3" r="23" fill="#fffdf6"/><g stroke="#1e1b4b" stroke-linecap="round"><path d="M0 3V-13" stroke-width="3.2"/><path d="M0 3l10 7" stroke-width="2.8"/></g><circle cy="3" r="2.8" fill="#e11d48"/><g fill="#1e1b4b"><circle cy="-16" r="1.6"/><circle cx="19" cy="3" r="1.6"/><circle cy="22" r="1.6"/><circle cx="-19" cy="3" r="1.6"/></g>'},
 {n:'招待状',t:'r',w:84,h:58,ch:16,p:15,a:'<rect x="-41" y="-28" width="82" height="56" rx="13" fill="#fffdf6" stroke="#b45309" stroke-width="2"/><path d="M-41 -25L0 5 41 -25" fill="none" stroke="#b45309" stroke-width="2"/><path d="M-41 28L-12 0M41 28L12 0" stroke="#e7c9a0" stroke-width="1.6"/><circle cy="5" r="9" fill="#b91c1c"/><path d="M-4 5h8M0 1v8" stroke="#fecaca" stroke-width="1.8"/>'},
 {n:'仮面',t:'v',w:112,h:72,ch:12,v:[[-56,-15],[-34,-31],[34,-31],[56,-15],[47,18],[20,35],[-20,35],[-47,18]],p:21,a:'<path d="M-56 -15L-34 -31H34L56 -15 47 18 20 35H-20L-47 18z" fill="#fffdf6" stroke="#4c1d95" stroke-width="3" stroke-linejoin="round"/><path d="M-36 -3q12-10 24 0-12 11-24 0zM12 -3q12-10 24 0-12 11-24 0z" fill="#1e1b4b"/><path d="M-20 -24q20-8 40 0" fill="none" stroke="#a78bfa" stroke-width="2.5" stroke-linecap="round"/><path d="M0 -26l3 3-3 3-3-3z" fill="#fbbf24"/><path d="M-8 20q8 6 16 0" fill="none" stroke="#c4b5fd" stroke-width="2" stroke-linecap="round"/>'},
 {n:'オルゴール',t:'r',w:104,h:80,ch:22,p:28,a:'<path d="M-50 -12L-44 -38H44L50 -12z" fill="#94592c" stroke="#5b3a1e" stroke-width="2" stroke-linejoin="round"/><rect x="-50" y="-12" width="100" height="51" rx="16" fill="#7a4a22" stroke="#5b3a1e" stroke-width="2"/><rect x="-50" y="-2" width="100" height="5" fill="#fbbf24"/><circle cy="18" r="7" fill="#fbbf24"/><path d="M0 16v6" stroke="#5b3a1e" stroke-width="2.2" stroke-linecap="round"/><path d="M-22 -26q3-6 6 0M14 -30q3-6 6 0" fill="none" stroke="#fde68a" stroke-width="2.4" stroke-linecap="round"/><path d="M-19 -26v-8M17 -30v-8" stroke="#fde68a" stroke-width="2"/>'},
 {n:'ランタン',t:'v',w:92,h:130,ch:16,v:[[-26,-65],[26,-65],[46,-40],[46,45],[30,65],[-30,65],[-46,45],[-46,-40]],p:36,a:'<circle cy="4" r="56" fill="#fbbf24" opacity=".16"/><path d="M-13 -55q13-14 26 0" fill="none" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/><path d="M-24 -56H24L42 -40H-42z" fill="#92400e"/><rect x="-42" y="-41" width="84" height="87" rx="11" fill="#f59e0b" stroke="#92400e" stroke-width="4"/><rect x="-27" y="-30" width="54" height="64" rx="9" fill="#fff7d6"/><path d="M0 -18c9 11 11 19 0 27-11-8-9-16 0-27z" fill="#fb923c"/><path d="M0 -6c4 5 4 9 0 12-4-3-4-7 0-12z" fill="#fff"/><path d="M-40 45H40L28 64H-28z" fill="#92400e"/>'},
 {n:'古い地図',t:'r',w:150,h:104,ch:30,p:45,a:'<rect x="-62" y="-46" width="124" height="92" fill="#f5e6c8" stroke="#8b5a2b" stroke-width="2.5"/><rect x="-75" y="-52" width="17" height="104" rx="8.5" fill="#a0693a"/><rect x="58" y="-52" width="17" height="104" rx="8.5" fill="#a0693a"/><path d="M-44 26q16-28 32-10t30-22" fill="none" stroke="#8b5a2b" stroke-width="3" stroke-dasharray="5 5"/><path d="M14 -30l12 12M26 -30l-12 12" stroke="#b91c1c" stroke-width="5" stroke-linecap="round"/><path d="M-46 -18l10-10 10 10v12h-20z" fill="#5b3a1e"/><path d="M30 18l6 14M44 14l-4 18" stroke="#c9a878" stroke-width="2"/>'},
 {n:'荘園の月',t:'c',r:86,p:55,a:'<circle r="85" fill="#fde68a"/><path d="M30 -78a85 85 0 0 1 0 156 70 70 0 0 0 0-156z" fill="#f59e0b" opacity=".25"/><g fill="#fcd34d"><circle cx="-38" cy="-30" r="12"/><circle cx="34" cy="40" r="9"/><circle cx="-20" cy="46" r="6"/></g><path d="M-30 4q8-8 16 0M14 4q8-8 16 0" fill="none" stroke="#7c5a1a" stroke-width="5" stroke-linecap="round"/><ellipse cx="-34" cy="22" rx="10" ry="5" fill="#fb7185" opacity=".35"/><ellipse cx="34" cy="22" rx="10" ry="5" fill="#fb7185" opacity=".35"/>'},
 {n:'訪問者',t:'v',w:180,h:200,ch:22,v:[[0,-100],[48,-90],[70,-60],[72,-10],[90,100],[-90,100],[-72,-10],[-70,-60],[-48,-90]],p:66,a:'<path d="M-60 0C-68 45-80 78-90 100H90C80 78 68 45 60 0z" fill="#312e81"/><circle cy="-30" r="70" fill="#312e81"/><path d="M-4 -99c6-8 18-11 27-7-8 1-14 5-18 11z" fill="#312e81"/><ellipse cx="6" cy="-18" rx="45" ry="40" fill="#fdecd8"/><ellipse cx="-10" cy="-22" rx="6.5" ry="8" fill="#1e1b4b"/><ellipse cx="22" cy="-22" rx="6.5" ry="8" fill="#1e1b4b"/><circle cx="-8" cy="-25" r="2.2" fill="#fff"/><circle cx="24" cy="-25" r="2.2" fill="#fff"/><path d="M0 34l8 8-8 8-8-8z" fill="#fbbf24"/><circle cx="56" cy="68" r="18" fill="#fbbf24" opacity=".3"/><rect x="49" y="56" width="14" height="20" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="2.5"/><rect x="54" y="61" width="4" height="9" rx="2" fill="#fff7d6"/>'}
];
for(const it of ITEMS){if(it.t==='c'){it.w=it.h=it.r*2}}
const svg=it=>`<svg xmlns="http://www.w3.org/2000/svg" width="${it.w}" height="${it.h}" viewBox="${-it.w/2} ${-it.h/2} ${it.w} ${it.h}" overflow="visible">${it.a}</svg>`;
const url=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
const HERO=`<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40"><path d="M15.5 17.5c-.4 5.5-1.2 9.5-2.6 13.5h16.2c-1.4-4-2.2-8-2-13.5z" fill="#312e81"/><path d="M18 31v5M23 31v5" stroke="#0b0920" stroke-width="2.6" stroke-linecap="round"/><circle cx="21" cy="11.5" r="9" fill="#312e81"/><path d="M20 2.6c1.4-1.7 3.9-2.2 5.8-1.3-1.7.2-3.1 1.1-3.9 2.4z" fill="#312e81"/><ellipse cx="21" cy="13.2" rx="5.6" ry="4.9" fill="#fdecd8"/><ellipse cx="19" cy="12.6" rx=".95" ry="1.1" fill="#1e1b4b"/><ellipse cx="23" cy="12.6" rx=".95" ry="1.1" fill="#1e1b4b"/><circle cx="19.3" cy="12.2" r=".3" fill="#fff"/><circle cx="23.3" cy="12.2" r=".3" fill="#fff"/><path d="M19.6 19.4l1.4-1.4 1.4 1.4-1.4 1.4z" fill="#fbbf24"/><path d="M16 21l-2 8M26 21l2 8" stroke="#0b0920" stroke-width="2.2" stroke-linecap="round"/></svg>`;
const imgs=ITEMS.map(it=>{const i=new Image();i.src=url(svg(it));return i});
const hero=new Image();hero.src=url(HERO);

/* 進化表（小さい順） */
const order=document.getElementById('order');
order.innerHTML=ITEMS.map((it,i)=>`<li${i===ITEMS.length-1?' class="goal"':''}><span class="no">${i+1}</span><img src="${imgs[i].src}" alt=""><span>${it.n}${i===ITEMS.length-1?'（ゴール）':''}</span><span class="pt">+${it.p}</span></li>`).join('');

/* ---------- ゲーム ---------- */
const {Engine,Bodies,Composite,Events,Body,Vertices}=Matter;
const cv=document.getElementById('cv'),ctx=cv.getContext('2d');
const scoreEl=document.getElementById('score'),bestEl=document.getElementById('best'),
 nextImg=document.getElementById('nextImg'),nextName=document.getElementById('nextName'),over=document.getElementById('over');
let W,H,S,TOP,LINE,engine,items,cur,nxt,px,canDrop,score,best=0,fx,overT,warn=false,running,maxLv=-1;
try{best=+localStorage.getItem('korokoro-best')||0}catch(e){}

function size(){
 const w=cv.parentElement.clientWidth-20;W=Math.min(420,w);S=W/420;H=Math.round(W*1.42);
 const dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;cv.style.height=H+'px';
 ctx.setTransform(dpr,0,0,dpr,0,0);TOP=Math.round(118*S);LINE=TOP+Math.round(8*S);
}
const rnd=()=>Math.floor(Math.random()*5);
function setNext(n){nxt=n===undefined?rnd():n;if(nextImg){nextImg.src=imgs[nxt].src;nextName.textContent=ITEMS[nxt].n}}
const HW=l=>ITEMS[l].w*S/2,HH=l=>ITEMS[l].h*S/2;
/* 回したときの幅・高さ（落とす位置のはみ出し防止用） */
const HWa=(l,a)=>(Math.abs(ITEMS[l].w*Math.cos(a))+Math.abs(ITEMS[l].h*Math.sin(a)))*S/2,
 HHa=(l,a)=>(Math.abs(ITEMS[l].w*Math.sin(a))+Math.abs(ITEMS[l].h*Math.cos(a)))*S/2;
/* 丸以外の小物は、落とす前に回せる（45度ずつ） */
let curAng=0;
const rotBtn=document.getElementById('rotBtn');
const canRotate=l=>ITEMS[l].t!=='c';
function syncRot(){if(rotBtn)rotBtn.hidden=!(running&&canRotate(cur))}
function rotate(){if(!running||!canRotate(cur))return;curAng=(curAng+Math.PI/4)%(Math.PI*2);if(rotBtn){rotBtn.classList.remove('spin');void rotBtn.offsetWidth;rotBtn.classList.add('spin')}}
if(rotBtn)rotBtn.addEventListener('click',rotate);
function mark(l){if(l<=maxLv)return;maxLv=l;[...order.children].forEach((li,i)=>li.classList.toggle('here',i===maxLv))}

/* ---------- 途中保存（画面を閉じても続きから） ----------
   小物の種類・位置(横幅420px基準)・角度とスコアを localStorage に保存する */
const SAVE_KEY='korokoro-save';
function save(){
 if(!running||!engine)return;
 const data={v:1,score,cur,nxt,items:items.filter(b=>!b.gone).map(b=>[b.lv,+(b.position.x/S).toFixed(1),+(b.position.y/S).toFixed(1),+b.angle.toFixed(3)])};
 try{localStorage.setItem(SAVE_KEY,JSON.stringify(data))}catch(e){}
}
function clearSave(){try{localStorage.removeItem(SAVE_KEY)}catch(e){}}
function loadSave(){try{const d=JSON.parse(localStorage.getItem(SAVE_KEY));if(d&&d.v===1&&Array.isArray(d.items))return d}catch(e){}return null}

function start(saved){
 size();engine=Engine.create();engine.gravity.y=1.15;items=[];fx=[];score=0;overT=0;maxLv=-1;mark(0);
 const o={isStatic:true,friction:.1,label:'wall'};
 Composite.add(engine.world,[Bodies.rectangle(W/2,H+30,W*2,60,o),Bodies.rectangle(-30,H/2,60,H*3,o),Bodies.rectangle(W+30,H/2,60,H*3,o)]);
 Events.on(engine,'collisionStart',merge);Events.on(engine,'collisionActive',merge);
 cur=rnd();setNext();px=W/2;canDrop=true;
 if(saved){
  score=+saved.score||0;cur=saved.cur|0;setNext(saved.nxt|0);
  const now=performance.now();
  for(const [l,x,y,a] of saved.items){if(!ITEMS[l])continue;const b=add(l,x*S,y*S);Body.setAngle(b,a||0);b.born=now-600}
  popText(W/2,H*0.45,'続きから再開','#fbbf24');
 }
 scoreEl.textContent=score;bestEl.textContent='ベスト '+best;over.classList.remove('on');running=true;curAng=0;syncRot();
}
function add(l,x,y,vy=0,ang){
 const it=ITEMS[l],o={restitution:.15,friction:.08,frictionStatic:.15,frictionAir:.003,density:.0012,label:'item'};let b,off={x:0,y:0};
 if(it.t==='c')b=Bodies.circle(x,y,it.r*S,o);
 else if(it.t==='r')b=Bodies.rectangle(x,y,it.w*S,it.h*S,{...o,chamfer:{radius:it.ch*S}});
 else{const vs=Vertices.chamfer(it.v.map(p=>({x:p[0]*S,y:p[1]*S})),it.ch*S,-1,2,14);const c=Vertices.centre(vs);off={x:-c.x,y:-c.y};b=Bodies.fromVertices(x,y,[vs],o)}
 b.lv=l;b.off=off;b.born=performance.now();
 Body.setAngle(b,ang===undefined?(Math.random()-.5)*0.3:ang);Body.setVelocity(b,{x:0,y:vy});
 Composite.add(engine.world,b);items.push(b);mark(l);return b;
}
function drop(){
 if(!running||!canDrop)return;canDrop=false;
 const hw=HWa(cur,curAng);add(cur,Math.min(Math.max(px,hw+2),W-hw-2),TOP-HHa(cur,curAng)*0.2,2,curAng);
 cur=nxt;setNext();curAng=0;syncRot();setTimeout(()=>canDrop=true,520);
}

function burst(x,y,col){for(let i=0;i<14;i++){const a=Math.random()*Math.PI*2,v=1+Math.random()*3;fx.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:1,c:col,s:2+Math.random()*3*S})}}
function popText(x,y,t,c){fx.push({x,y,txt:t,t:1.2,c})}
function merge(e){
 for(const p of e.pairs){
  const a=p.bodyA,b=p.bodyB;
  if(a.label!=='item'||b.label!=='item'||a.lv!==b.lv||a.gone||b.gone)continue;
  a.gone=b.gone=true;
  const x=(a.position.x+b.position.x)/2,y=(a.position.y+b.position.y)/2,l=a.lv;
  Composite.remove(engine.world,a);Composite.remove(engine.world,b);
  items=items.filter(i=>i!==a&&i!==b);
  if(l===ITEMS.length-1){score+=300;escapeFx(x,y)}
  else{const n=add(l+1,x,y);n.born-=1000;score+=ITEMS[l+1].p;burst(x,y,'#fde68a');popText(x,y-HH(l+1)*0.4,'+'+ITEMS[l+1].p,'#fff')}
  scoreEl.textContent=score;
 }
}
function end(){
 running=false;clearSave();syncRot();if(score>best){best=score;try{localStorage.setItem('korokoro-best',best)}catch(e){}}
 document.getElementById('ovScore').textContent=score;
 document.getElementById('ovBest').textContent='ベスト '+best+'　／　'+ITEMS[Math.max(0,maxLv)].n+'まで作れた';
 bestEl.textContent='ベスト '+best;over.classList.add('on');over.scrollTop=0;
 rankCheck();
}

/* ---------- 脱出（訪問者どうしの合体）の演出 ---------- */
function escapeFx(x,y){
 const cols=['#fbbf24','#fde68a','#a78bfa','#f472b6','#60a5fa','#fff'];
 fx.push({k:'flash',t:1});
 fx.push({k:'rise',x,y,t:2.6,t0:2.6});
 fx.push({k:'banner',t:2.8,t0:2.8});
 for(let i=0;i<90;i++)fx.push({k:'conf',x:Math.random()*W,y:-20-Math.random()*H*0.5,vx:(Math.random()-.5)*1.6,vy:1.5+Math.random()*2.5,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:cols[i%cols.length],w:(5+Math.random()*5)*S,t:3});
 for(let i=0;i<3;i++)burst(x,y,i?'#fde68a':'#fff');
}
function drawFx(f){
 if(f.k==='flash'){f.t-=.04;ctx.globalAlpha=Math.max(0,f.t)*.85;ctx.fillStyle='#fff7d6';ctx.fillRect(0,0,W,H);return}
 if(f.k==='conf'){f.x+=f.vx;f.y+=f.vy;f.r+=f.vr;f.t-=.008;if(f.y>H+20)f.t=0;ctx.globalAlpha=Math.min(1,f.t);ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.r);ctx.fillStyle=f.c;ctx.fillRect(-f.w/2,-f.w/4,f.w,f.w/2);ctx.restore();return}
 if(f.k==='rise'){
  /* 合体した訪問者が、ランタンの光をまといながら空へのぼっていく */
  f.t-=1/60;const p=1-f.t/f.t0,e=p*p,sz=(ITEMS[ITEMS.length-1].w*S)*(1-p*0.6);
  const yy=f.y-(f.y+sz)*e,xx=f.x+Math.sin(p*9)*14*S;
  ctx.globalAlpha=Math.min(1,f.t*2);
  const g=ctx.createRadialGradient(xx,yy,0,xx,yy,sz*0.9);g.addColorStop(0,'rgba(251,191,36,.55)');g.addColorStop(1,'rgba(251,191,36,0)');
  ctx.fillStyle=g;ctx.beginPath();ctx.arc(xx,yy,sz*0.9,0,7);ctx.fill();
  ctx.drawImage(imgs[ITEMS.length-1],xx-sz/2,yy-sz*0.55,sz,sz*ITEMS[ITEMS.length-1].h/ITEMS[ITEMS.length-1].w);
  if(Math.random()<.6)fx.push({x:xx+(Math.random()-.5)*sz*.5,y:yy+sz*.4,vx:(Math.random()-.5),vy:1+Math.random(),t:1,c:'#fde68a',s:2+Math.random()*2*S});
  return}
 if(f.k==='banner'){
  f.t-=1/60;const p=1-f.t/f.t0,a=Math.min(1,p*6,f.t*2);const s=p<.12?.6+p/.12*.5:1.1-Math.min(.1,(p-.12));
  ctx.globalAlpha=a;ctx.fillStyle='rgba(15,12,46,.72)';ctx.fillRect(0,H*0.36,W,H*0.2);
  ctx.save();ctx.translate(W/2,H*0.45);ctx.scale(s,s);ctx.textAlign='center';
  ctx.font=`900 ${Math.round(40*S+6)}px "Shippori Mincho",serif`;ctx.lineWidth=6*S;ctx.strokeStyle='#1e1b4b';ctx.strokeText('脱出成功！',0,0);
  const tg=ctx.createLinearGradient(0,-30*S,0,10*S);tg.addColorStop(0,'#fff7d6');tg.addColorStop(1,'#fbbf24');ctx.fillStyle=tg;ctx.fillText('脱出成功！',0,0);
  ctx.font=`800 ${Math.round(18*S+4)}px "M PLUS Rounded 1c",sans-serif`;ctx.fillStyle='#fff';ctx.fillText('ボーナス +300',0,30*S);
  ctx.restore();return}
}

/* ---------- 結果のシェア ---------- */
function shareText(){
 return `荘園ころころで${score}点！（${ITEMS[Math.max(0,maxLv)].n}まで作れた）\n第五録のトップのどこかに、隠しゲームの入口があるで…\n#第五録 #荘園ころころ #第五人格`;
}
const SHARE_URL='https://daigoroku.com/';
document.getElementById('shareBtn').addEventListener('click',async()=>{
 const t=shareText(),msg=document.getElementById('shareMsg');
 if(navigator.share){try{await navigator.share({text:t,url:SHARE_URL});return}catch(e){if(e&&e.name==='AbortError')return}}
 try{await navigator.clipboard.writeText(t+'\n'+SHARE_URL);msg.textContent='結果の文章をコピーしたで'}catch(e){msg.textContent='コピーできへんかった…Xのボタンを使ってな'}
});
document.getElementById('shareX').addEventListener('click',e=>{
 e.currentTarget.href='https://twitter.com/intent/tweet?text='+encodeURIComponent(shareText())+'&url='+encodeURIComponent(SHARE_URL);
});

/* ---------- みんなのランキング（TOP10） ---------- */
const rankList=document.getElementById('rankList'),rankIn=document.getElementById('rankIn'),
 rankForm=document.getElementById('rankForm'),rankName=document.getElementById('rankName'),rankMsg=document.getElementById('rankMsg');
let myRankId=null,ranks=[];
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function rankReady(){return new Promise(r=>{if(window.KoroRank)r(window.KoroRank);else document.addEventListener('koro-rank-ready',()=>r(window.KoroRank),{once:true})})}
function showRanks(){
 if(!ranks.length){rankList.innerHTML='<li class="rank-empty">まだ誰もいない。1位はあなたかも</li>';return}
 rankList.innerHTML=ranks.map((r,i)=>`<li${r.id===myRankId?' class="me"':''}><span class="rk">${i+1}</span><span class="nm">${esc(r.name)}</span><span class="sc">${r.score}</span></li>`).join('');
}
async function loadRanks(){
 try{const K=await rankReady();ranks=await K.top10();showRanks();return true}
 catch(e){rankList.innerHTML='<li class="rank-empty">ランキングを読み込めへんかった</li>';return false}
}
async function rankCheck(){
 rankIn.hidden=true;rankMsg.textContent='';
 if(score<=0)return;
 if(!(await loadRanks()))return;
 const pos=ranks.filter(r=>r.score>=score).length+1;
 if(pos>10)return;
 document.getElementById('rankPos').textContent=pos;
 try{rankName.value=localStorage.getItem('korokoro-name')||''}catch(e){}
 rankIn.hidden=false;rankForm.querySelector('button').disabled=false;
}
rankForm.addEventListener('submit',async e=>{
 e.preventDefault();
 const name=rankName.value.trim().slice(0,12),btn=rankForm.querySelector('button');
 if(!name){rankMsg.textContent='名前を入れてな';return}
 if(window.ngcomentoIsBanned&&window.ngcomentoIsBanned(name)){rankMsg.textContent='その名前は使えへんみたい';return}
 btn.disabled=true;rankMsg.textContent='登録中…';
 try{
  const K=await rankReady();myRankId=await K.submit(name,score,Math.max(0,maxLv));
  try{localStorage.setItem('korokoro-name',name)}catch(e){}
  await loadRanks();rankIn.hidden=true;
  const p=ranks.findIndex(r=>r.id===myRankId);
  document.getElementById('rankDone').textContent=p>=0?`ランキング ${p+1}位に登録したで！`:'登録したで！';
 }catch(err){btn.disabled=false;rankMsg.textContent='登録できへんかった…時間をおいてもう一回試してな'}
});
loadRanks();
function bg(){
 const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#241d5c');g.addColorStop(1,'#15123a');
 ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 ctx.fillStyle='rgba(167,139,250,.07)';
 for(let y=TOP+20;y<H;y+=46)for(let x=(Math.round(y/46)%2)*23;x<W;x+=46){ctx.beginPath();ctx.moveTo(x,y-7);ctx.lineTo(x+6,y);ctx.lineTo(x,y+7);ctx.lineTo(x-6,y);ctx.fill()}
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(0,0,W,TOP);
 ctx.strokeStyle=(overT>0||warn)?`rgba(239,68,68,${.5+.5*Math.sin(performance.now()/90)})`:'rgba(239,68,68,.55)';
 ctx.setLineDash([8,7]);ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,LINE);ctx.lineTo(W,LINE);ctx.stroke();ctx.setLineDash([]);
}
function draw(l,x,y,ang,off,alpha=1){
 const w=ITEMS[l].w*S,h=ITEMS[l].h*S;ctx.save();ctx.globalAlpha=alpha;ctx.translate(x,y);ctx.rotate(ang);
 ctx.drawImage(imgs[l],-w/2+off.x,-h/2+off.y,w,h);ctx.restore();
}
function frame(){
 if(running){
  Engine.update(engine,1000/60);
  const now=performance.now();
  /* 置いたあと止まった小物が、赤い線を完全に越えて（小物の下の端まで線より上に）いたら終わり。
     線に触れているだけなら線が点滅するだけ */
  const settled=items.filter(b=>now-b.born>1200&&b.speed<1.2);
  warn=settled.some(b=>b.bounds.min.y<LINE);
  const out=settled.some(b=>b.bounds.max.y<LINE);
  overT=out?overT+1/60:0;if(overT>1.5)end();
 }
 ctx.clearRect(0,0,W,H);bg();
 if(running){
  const hw=HWa(cur,curAng),hh=HHa(cur,curAng),x=Math.min(Math.max(px,hw+2),W-hw-2),y=TOP-hh*0.2;
  ctx.strokeStyle='rgba(251,191,36,.25)';ctx.lineWidth=2;ctx.setLineDash([3,6]);
  ctx.beginPath();ctx.moveTo(x,TOP);ctx.lineTo(x,H);ctx.stroke();ctx.setLineDash([]);
  const hs=64*S;ctx.drawImage(hero,x-hs/2,Math.max(-hs*0.1,y-hh-hs*0.92),hs,hs);
  draw(cur,x,y,curAng,{x:0,y:0},canDrop?1:.35);
  /* 上に「つぎ」とスコア（スマホでも見えるように箱の中に出す） */
  const bw=58*S,bx=W-bw-8*S,by=8*S;
  ctx.fillStyle='rgba(255,255,255,.08)';ctx.strokeStyle='rgba(167,139,250,.45)';ctx.lineWidth=1.5;
  ctx.beginPath();ctx.roundRect(bx,by,bw,bw+16*S,10*S);ctx.fill();ctx.stroke();
  ctx.fillStyle='#c4b5fd';ctx.font=`700 ${Math.round(11*S+2)}px "M PLUS Rounded 1c",sans-serif`;ctx.textAlign='center';ctx.fillText('つぎ',bx+bw/2,by+14*S);
  const nw=ITEMS[nxt].w,nh=ITEMS[nxt].h,k=(bw-14*S)/Math.max(nw,nh);
  ctx.drawImage(imgs[nxt],bx+bw/2-nw*k/2,by+16*S+(bw-nh*k)/2-4*S,nw*k,nh*k);
  ctx.textAlign='left';ctx.fillStyle='#b3a9e0';ctx.font=`700 ${Math.round(11*S+2)}px "M PLUS Rounded 1c",sans-serif`;ctx.fillText('スコア',10*S,20*S);
  ctx.fillStyle='#fff';ctx.font=`800 ${Math.round(22*S+4)}px "M PLUS Rounded 1c",sans-serif`;ctx.fillText(String(score),10*S,46*S);
 }
 for(const b of items)draw(b.lv,b.position.x,b.position.y,b.angle,{x:b.off.x*Math.cos(0),y:b.off.y});
 fx=fx.filter(f=>f.t>0);
 for(const f of fx){
  if(f.k){drawFx(f);ctx.globalAlpha=1;continue}
  if(f.txt){f.y-=.6;f.t-=.02;ctx.globalAlpha=Math.min(1,f.t);ctx.fillStyle=f.c;ctx.font=`800 ${Math.round(18*S+4)}px "M PLUS Rounded 1c",sans-serif`;ctx.textAlign='center';ctx.fillText(f.txt,f.x,f.y)}
  else{f.x+=f.vx;f.y+=f.vy;f.vy+=.08;f.t-=.03;ctx.globalAlpha=Math.max(0,f.t);ctx.fillStyle=f.c;ctx.beginPath();ctx.arc(f.x,f.y,f.s,0,7);ctx.fill()}
  ctx.globalAlpha=1;
 }
 requestAnimationFrame(frame);
}
function pos(e){const r=cv.getBoundingClientRect();px=(e.clientX-r.left)*(W/r.width)}
cv.addEventListener('pointermove',pos);
cv.addEventListener('pointerdown',pos);
cv.addEventListener('pointerup',e=>{pos(e);drop()});
addEventListener('keydown',e=>{if(!running)return;
 if(e.key==='ArrowLeft')px-=14*S;else if(e.key==='ArrowRight')px+=14*S;else if(e.key===' '||e.key==='Enter'){e.preventDefault();drop()}else if(e.key==='ArrowUp'||e.key==='r'||e.key==='R'){e.preventDefault();rotate()}});
const restart=()=>{clearSave();document.getElementById('rankDone').textContent='';document.getElementById('shareMsg').textContent='';myRankId=null;showRanks();if(engine){Composite.clear(engine.world,false);Engine.clear(engine)}start()};
document.getElementById('retry').addEventListener('click',restart);
document.getElementById('reset').addEventListener('click',restart);

if(typeof Matter==='undefined'){cv.replaceWith(Object.assign(document.createElement('p'),{textContent:'読み込みに失敗しました。ページを再読み込みしてください。'}))}
else{
 start(loadSave());requestAnimationFrame(frame);
 setInterval(save,1500);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')save()});
 addEventListener('pagehide',save);
}
/* スマホで連続タップしたときに画面が拡大されないようにする */
document.addEventListener('dblclick',e=>e.preventDefault(),{passive:false});
document.addEventListener('gesturestart',e=>e.preventDefault(),{passive:false});
}
