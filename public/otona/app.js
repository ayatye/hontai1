{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],V=$('#v');
let rng=Math.random;
// 同じ番号なら、だれがやっても同じ問題になるように、乱数の種を決める
const fix=(key,f)=>{let h=2166136261;for(const c of key)h=Math.imul(h^c.charCodeAt(0),16777619);const old=rng;rng=()=>{h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};try{return f()}finally{rng=old}};
const R=n=>Math.floor(rng()*n),RR=(a,b)=>a+R(b-a+1),shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=R(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const KEY='otona-shou-v1',esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let S={name:'',mute:false,days:[],stamps:0,drill:{},kanji:{},masu:{},shindan:0,chizu:{},reco:{},teko:null,jump:0,exam:{},r:{},yomi:[],yomiN:0,saku:{},tk:{},hog:{}};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const now=new Date(),dkey=[now.getFullYear(),now.getMonth()+1,now.getDate()].join('-');
if(!S.days.includes(dkey)){S.days.push(dkey);save()}
$('#day').textContent=`${now.getMonth()+1}月${now.getDate()}日（${'日月火水木金土'[now.getDay()]}）`;
const mmss=t=>t>=60?`${Math.floor(t/60)}分${Math.floor(t%60)}秒`:`${Math.floor(t)}秒`;

/* 音 */
let ac;const AC=()=>{if(S.mute)return null;try{ac=ac||new (window.AudioContext||webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){return null}return ac};
function noise(d,f,g,q=1,at=0){const c=AC();if(!c)return;const n=c.createBufferSource(),b=c.createBuffer(1,c.sampleRate*d,c.sampleRate),x=b.getChannelData(0);
 for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/x.length);n.buffer=b;const l=c.createBiquadFilter();l.type='bandpass';l.frequency.value=f;l.Q.value=q;const v=c.createGain();v.gain.value=g;n.connect(l).connect(v).connect(c.destination);n.start(c.currentTime+at)}
function tone(f,d,g,at=0){const c=AC();if(!c)return;for(const [m,k] of [[1,1],[2,.35],[3.01,.15]]){const o=c.createOscillator(),v=c.createGain(),t=c.currentTime+at;o.frequency.value=f*m;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g*k,t+.015);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v).connect(c.destination);o.start(t);o.stop(t+d)}}
const snd={maru:()=>noise(.28,2600,.35,1.2),batsu:()=>{noise(.1,2200,.35);noise(.16,3000,.4,1,.1)},key:()=>noise(.05,3600,.18),
 stamp:()=>{noise(.09,180,1.4,.7);tone(90,.18,.25)},paper:()=>noise(.3,5200,.12,.6),
 chime:()=>[[440,349.23,392,261.63],[261.63,392,440,349.23]].flat().forEach((f,i)=>tone(f*1.0,1.8,.13,i*.62+(i>3?.5:0)))};
const sndLabel=()=>$('#snd').textContent=S.mute?'音 なし':'音 あり';sndLabel();
$('#snd').onclick=()=>{S.mute=!S.mute;save();sndLabel();if(S.mute){if(ac){ac.close();ac=null}}else snd.chime()};

/* 赤ペン */
const P=[ 'M44 8C18 2 4 22 8 40C12 58 42 62 54 44C64 26 54 8 34 6','M40 6C14 6 2 28 10 44C20 62 50 58 56 38C60 18 46 4 26 9'];
const maru=()=>`<svg class="mk" viewBox="0 0 64 62" preserveAspectRatio="none"><path pathLength="1" d="${P[R(2)]}"/></svg>`;
const batsu=()=>`<svg class="mk" viewBox="0 0 64 62"><path pathLength="1" d="M14 30L28 50L56 8"/></svg>`;
function hana(){let d='';for(let i=0;i<=90;i++){const a=i/90*Math.PI*5.2,r=6+i*.62;d+=(i?'L':'M')+(110+r*Math.cos(a)).toFixed(1)+' '+(110+r*Math.sin(a)).toFixed(1)}
 let p='';for(let i=0;i<=8;i++){const a=i/8*Math.PI*2-.3,b=a-Math.PI/8,x=110+70*Math.cos(a),y=110+70*Math.sin(a);p+=i?`Q${(110+124*Math.cos(b)).toFixed(1)} ${(110+124*Math.sin(b)).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`:`M${x.toFixed(1)} ${y.toFixed(1)}`}
 return `<svg class="hana" viewBox="0 0 220 220"><path pathLength="1" d="${d}"/><path pathLength="1" d="${p}"/></svg>`}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
let run=0; // 画面が変わったら前の丸つけを止める
const head=(t)=>`<div class="hd"><h2>${t}</h2><label class="nm">名前<input id="nm" type="text" maxlength="12" autocomplete="off"><em class="pen" id="nmx"></em></label><div class="sc"><span class="pen" id="pt"></span><i>点</i></div></div>`;
let pend=null;
function bindName(){const i=$('#nm');i.value=S.name;pend=null;i.oninput=()=>{S.name=i.value.trim();save();if(S.name&&pend){$('#nmx').textContent='よし';pend();pend=null;save()}}}
function record(f){if(S.name){f();save()}else{pend=f;$('#nmx').textContent='名前！'}}
const nameNote=()=>S.name?'':'<p class="pen" style="color:var(--red)">名前がないと、通知表につけられません。いま書いたら、つけてあげます。</p>';
const stampHTML=t=>`<div class="stamp pen">${t}</div>`;
const say=n=>n===100?'かんぺきです。先生、花丸をつけるの久しぶりです。':n>=80?'よくがんばりました。まちがえた所だけ、見直しておきましょう。':n>=50?'半分はできています。あわてず、もう一回。':'だいじょうぶ。昔はできていたはずです。';

/* キーパッド */
let kd=null;
const pad=dot=>`<div class="kp" id="kp">${[1,2,3,4,5].map(n=>`<button data-k="${n}">${n}</button>`).join('')}<button data-k="." ${dot?'':'disabled style="opacity:.3"'} aria-label="小数点">.</button><button data-k="x" aria-label="1文字消す">消</button>${[6,7,8,9,0].map(n=>`<button data-k="${n}">${n}</button>`).join('')}<button class="w2" data-k="n">つぎ</button></div>`;
function bindPad(f){kd=f;$('#kp').onclick=e=>{const b=e.target.closest('[data-k]');if(b&&!b.disabled){snd.key();f(b.dataset.k)}}}
addEventListener('keydown',e=>{if(!kd||e.target.tagName==='INPUT'||e.ctrlKey||e.metaKey)return;const k=/^[0-9.]$/.test(e.key)?e.key:e.key==='Backspace'?'x':(e.key==='Enter'||e.key==='Tab')&&!(e.target.closest&&e.target.closest('.btn,.t'))?'n':0;if(k){e.preventDefault();kd(k)}});

/* 第1回〜第n回をえらぶ */
function rounds(t,note,key,cnt,go,back,names){run++;at('');kd=null;V.innerHTML=`<div class="paper"><div class="hd" style="grid-template-columns:1fr"><h2>${t}</h2></div><p>${note}</p><p>同じ回は、だれがやっても同じ問題です。</p><div class="rd ${names?'nm2':''}">${Array.from({length:cnt},(_,i)=>{const r=S.r[key+'-'+(i+1)];return`<button data-n="${i+1}">第${i+1}回${names?`<small>${names[i]}</small>`:''}<b class="pen">${r?(r.l||r.p+'点'):''}</b></button>`}).join('')}</div>${back?'<div class="row" style="margin-top:18px"><button class="btn b" id="bk">もどる</button></div>':''}</div>`;scrollTo(0,0);$('.rd').onclick=e=>{const b=e.target.closest('[data-n]');if(b)go(+b.dataset.n)};if(back)$('#bk').onclick=back}
const best=(k,p,t)=>{const o=S.r[k];if(!o||p>o.p||p===o.p&&t<o.t)S.r[k]={p,t}};
/* 共有 */
const SITE=/claude|^$|localhost/.test(location.hostname)?'https://claude.ai/artifact/PvuhsAe798Lay6bHf9hEv9':location.origin+location.pathname; // 自分のドメインに置くと、そのURLになる
let here='',rival=null; // here=いま開いている回、rival=リンクで届いた相手の点
const at=k=>{here=k;const b=$('#riv');b.hidden=!(rival&&rival.k===k);if(!b.hidden)b.textContent=`ちょうせん状：相手は ${lab(rival.p)}。同じ問題で勝負です。`};
const lab=p=>here.startsWith('shindan')?(p>6?'卒業':`小学${p}年生`):p+'点';
const judge=p=>{const b=$('#riv');if(rival&&rival.k===here)b.textContent=`${p>rival.p?'あなたの勝ち！':p<rival.p?'相手の勝ち。もう一回どうぞ。':'引き分け！'}　あなた ${lab(p)}、相手 ${lab(rival.p)}`};
async function card(o,withName){const c=document.createElement('canvas'),W=c.width=1080,H=c.height=1080,x=c.getContext('2d'),red='#dd2f27',ink='#25262d',t=(s,X,Y,z,col=ink,f='"Klee One"',al='center')=>{x.font=`${f.includes('Klee')?600:400} ${z}px ${f},sans-serif`;x.fillStyle=col;x.textAlign=al;x.fillText(s,X,Y)},Y='"Yusei Magic"';
 const all='おとなの小学校同じ問題で何点とれる？名前点0123456789あなたは今小学何年生卒業たいへんよくできました進級'+o.ask+o.t+(o.big||'')+S.name+(o.sub||'');try{await Promise.all([document.fonts.load(`600 40px "Klee One"`,all),document.fonts.load(`40px ${Y}`,all)])}catch(e){}
 x.fillStyle='#c98d4e';x.fillRect(0,0,W,H);x.strokeStyle='#b97c3f';x.lineWidth=5;for(let y=70;y<H+80;y+=120){x.beginPath();x.moveTo(0,y);x.lineTo(W,y-30);x.stroke()}
 x.fillStyle='#1d5846';x.fillRect(0,0,W,170);x.fillStyle='#8a5a2c';x.fillRect(0,170,W,22);t('おとなの小学校',W/2,112,72,'#f6f6ee',Y);
 x.save();x.translate(W/2,625);x.rotate(-.025);x.fillStyle='#0003';x.fillRect(-418,-352,860,740);x.fillStyle='#fff';x.fillRect(-430,-370,860,740);
 let z=50;x.font=`600 ${z}px "Klee One"`;while(x.measureText(o.t).width>780){z-=2;x.font=`600 ${z}px "Klee One"`}t(o.t,0,-285,z);x.fillStyle=ink;x.fillRect(-390,-252,780,5);
 if(withName&&S.name)t('名前　'+S.name,-385,-195,36,ink,'"Klee One"','left');
 if(o.big){let q=230;x.font=`${q}px ${Y}`;while(x.measureText(o.big).width>720){q-=6;x.font=`${q}px ${Y}`}x.save();x.rotate(-.05);
  if(o.hana){x.strokeStyle='#dd2f2744';x.lineWidth=12;x.lineCap='round';for(const m of hana().matchAll(/ d="(.+?)"/g)){x.save();x.translate(-352,-300);x.scale(3.2,3.2);x.lineWidth=5;x.stroke(new Path2D(m[1]));x.restore()}}
  t(o.big,0,115,q,red,Y);x.restore()}
 if(o.rows)o.rows.forEach(([a,v],i)=>{const X=i%2?205:-205,Q=-85+(i/2|0)*118;x.strokeStyle=ink;x.lineWidth=3;x.strokeRect(X-180,Q-68,360,102);t(a,X-85,Q+2,52);x.fillStyle=ink;x.fillRect(X+10,Q-68,3,102);t(String(v),X+95,Q+18,86,v==='／'?ink:red,Y)});
 if(o.sub)t(o.sub,0,225,38);t(o.ask,0,310,46,ink,Y);x.restore();return c}
async function share(t,p,sec,b,key,big,rows){const ask=rows?'あなたの通知表は？':p==null?'机の上で、まってます。':big?'同じ問題で、何年生になる？':'同じ問題で、何点とれる？',o={t,ask,rows,big:rows?'':big||(p==null?'何年生？':p+'点'),sub:sec?`かかった時間 ${mmss(sec)}`:'',hana:p===100||big==='卒業'},url=SITE+(key?`#${key}${p!=null?'-'+p:''}`:''),txt=rows?`おとなの小学校　${t}\n${rows.map(r=>r[0]+r[1]).join('　')}\n${ask}`:p==null?'おとなの小学校\nもう一回、小学生。漢字、ドリル、本気の30分テスト。あなたは今、何年生？':`おとなの小学校　${t}\n${o.big}${sec?`（${mmss(sec)}）`:''}\n${ask}`,e=encodeURIComponent,full=txt+'\n'+url;
 const d=document.createElement('dialog');d.className='shr';d.setAttribute('aria-label','共有');d.innerHTML=`<button class="x" aria-label="とじる">×</button><img alt="けっかの画像">${S.name&&(rows||p!=null)?'<label><input type="checkbox" id="wn"> 画像に名前を入れる</label>':''}<div class="row"><a class="btn b" target="_blank" rel="noopener" href="https://x.com/intent/post?text=${e(full)}">Xに投稿</a><a class="btn b" target="_blank" rel="noopener" href="https://line.me/R/share?text=${e(full)}">LINEで送る</a><button class="btn" id="ct">文とリンクをコピー</button><button class="btn b" id="sv" hidden>画像を保存</button></div><p>${p==null?'':'リンクを開いた人には、同じ問題と、あなたの点数が出ます。'}画像は、長押しでも保存できます。</p>`;document.body.append(d);d.showModal();
 let c;const img=$('img',d),dr=async()=>{c=await card(o,$('#wn',d)?.checked);img.src=c.toDataURL('image/png')};dr();if($('#wn',d))$('#wn',d).onchange=dr;
 const end=()=>{d.close();d.remove()};$('.x',d).onclick=end;d.oncancel=()=>setTimeout(()=>d.remove());d.onclick=v=>{if(v.target===d)end()};$('#ct',d).onclick=()=>copy(full,$('#ct',d));
 const dl=window.claude?.use?await window.claude.use('downloads').catch(()=>null):null;if(dl){const v=$('#sv',d);v.hidden=false;v.onclick=()=>c.toBlob(async bl=>{try{await dl.save({filename:'otona-no-shougakkou.png',data:bl});v.textContent='保存した'}catch(_){v.textContent='保存できなかった'}})}else if(!SITE.includes('claude.ai')){const v=$('#sv',d);v.hidden=false;v.onclick=()=>c.toBlob(bl=>{const l=document.createElement('a');l.href=URL.createObjectURL(bl);l.download='otona-no-shougakkou.png';l.click();setTimeout(()=>URL.revokeObjectURL(l.href),5000);v.textContent='保存した'})}}
/* 計算ドリル */
const g=(a,b)=>b?g(b,a%b):a,fr=(a,b)=>`<span class="fr"><i>${a}</i><i>${b}</i></span>`,_='@',dec=(x,d)=>String(Math.round(x*10**d)/10**d);
const FR=`<span class="fr">${_}${_}</span>`;
const GEN={
1:[()=>{const a=RR(2,9),b=RR(2,9);return[`${a}＋${b}＝${_}`,a+b]},()=>{const b=RR(2,9),c=RR(2,9);return[`${b+c}−${b}＝${_}`,c]}],
2:[()=>{const a=RR(2,9),b=RR(2,9);return[`${a}×${b}＝${_}`,a*b]},()=>{const a=RR(14,69),b=RR(13,29);return[`${a}＋${b}＝${_}`,a+b]},()=>{const b=RR(13,48),c=RR(13,48);return[`${b+c}−${b}＝${_}`,c]}],
3:[()=>{const d=RR(3,9),q=RR(3,9),r=RR(1,d-1);return[`${d*q+r}÷${d}＝${_}あまり${_}`,q,r]},()=>{const a=RR(13,49),b=RR(3,9);return[`${a}×${b}＝${_}`,a*b]},()=>{const b=RR(123,480),c=RR(123,480);return[`${b+c}−${b}＝${_}`,c]}],
4:[()=>{const a=RR(12,89),b=RR(12,89);return[`${a/10}＋${b/10}＝${_}`,dec((a+b)/10,1)]},()=>{const d=RR(12,39),q=RR(3,9);return[`${d*q}÷${d}＝${_}`,q]},()=>{const a=RR(5,20),b=RR(3,9),c=RR(3,9);return[`${a}＋${b}×${c}＝${_}`,a+b*c]},()=>{const a=RR(12,30),b=RR(2,9),c=RR(3,7);return[`(${a}−${b})×${c}＝${_}`,(a-b)*c]}],
5:[()=>{const a=RR(12,48),b=RR(3,9);return[`${a/10}×0.${b}＝${_}`,dec(a*b/100,2)]},()=>{const q=RR(12,48),d=RR(3,8);return[`${dec(q*d/10,1)}÷${d}＝${_}`,dec(q/10,1)]},()=>{const a=RR(2,9)*50,p=RR(1,9)*10;return[`${a}円の${p}％は${_}円`,a*p/100]},()=>{const m=RR(12,40),x=RR(1,6),y=RR(1,6);return[`${m-x}、${m+x+y}、${m-y}の平均は${_}`,m]}],
6:[()=>{for(;;){const b=RR(3,9),a=RR(1,b-1),d=RR(3,9),c=RR(1,d-1),n=a*c,m=b*d,k=g(n,m);if(g(a,b)===1&&g(c,d)===1&&m/k>1)return[`${fr(a,b)}×${fr(c,d)}＝${FR}`,n/k,m/k]}},()=>{for(;;){const b=RR(3,9),a=RR(1,b-1),d=RR(3,9),c=RR(1,d-1),n=a*d,m=b*c,k=g(n,m);if(g(a,b)===1&&g(c,d)===1&&m/k>1)return[`${fr(a,b)}÷${fr(c,d)}＝${FR}`,n/k,m/k]}},()=>{const a=RR(2,5),b=a+RR(1,4),k=RR(3,9);return[`${a}：${b}＝${a*k}：${_}`,b*k]},()=>{const v=RR(3,9)*10,h=RR(2,5);return[`時速${v}kmで${h}時間。${_}km`,v*h]}]};
const DT={1:'たし算・ひき算',2:'九九・くり上がり',3:'あまりのあるわり算',4:'小数・計算の順番',5:'割合・平均',6:'分数・比・速さ'};
function drill(){V.innerHTML=`<div class="paper"><div class="hd" style="grid-template-columns:1fr"><h2>計算ドリル</h2></div><p>何年生のページをひらく？ 1ページ10問です。</p><div class="pick">${[1,2,3,4,5,6].map(n=>`<button data-g="${n}">${n}年<small>${DT[n]}</small>${S.drill[n]?`<small style="color:var(--red)">さいこう ${S.drill[n].p}点</small>`:''}</button>`).join('')}</div></div>`;
 $('.pick').onclick=e=>{const b=e.target.closest('[data-g]');if(b)drillR(+b.dataset.g)}}
const drillR=g=>rounds(`計算ドリル　${g}年`,DT[g]+'など、10問です。','drill'+g,10,n=>drillPage(g,n),drill);
function drillPage(gr,rn){const me=++run;at(`drill${gr}-${rn}`);snd.paper();const seen=new Set(),Q=[];
 fix(`drill${gr}-${rn}`,()=>{for(let i=0,t=0;i<10;t++){const x=GEN[gr][i%GEN[gr].length]();if(seen.has(x[0])&&t<99)continue;seen.add(x[0]);Q.push(x);i++}});
 const wide=gr===3||gr===5||gr===6;let si=0;
 V.innerHTML=`<div class="paper">${head(`計算ドリル　${gr}年 第${rn}回`)}<p class="tm" id="tm">時間 0秒</p><div class="dr ${wide?'w':''}">${Q.map((q,i)=>`<div class="q" data-i="${i}"><span class="no">(${i+1})</span><span>${q[0].replace(/@/g,()=>`<button class="sl pen" data-s="${si++}" aria-label="答え"></button>`)}</span></div>`).join('')}</div>${gr===6?'<p class="tm">分数は、約分して答えること。</p>':''}<div class="after" id="af"><button class="btn" id="go">先生に出す</button></div></div>${pad(gr===4||gr===5)}`;
 bindName();scrollTo(0,0);
 const sl=$$('.sl');let cur=0,t0=0,locked=false,live=sl;const val=sl.map(()=>'');
 const on=i=>{cur=i;sl.forEach((s,j)=>s.classList.toggle('on',j===i&&!locked));const s=sl[i],r=s.getBoundingClientRect();if(r.bottom>innerHeight-150||r.top<0)s.scrollIntoView({block:'center'})};
 sl.forEach((s,i)=>s.onclick=()=>{if(!locked&&live.includes(s))on(i)});on(0);
 const tick=setInterval(()=>{if(me!==run||locked)return clearInterval(tick);if(t0)$('#tm').textContent='時間 '+mmss((Date.now()-t0)/1000)},500);
 bindPad(k=>{if(locked)return;t0=t0||Date.now();if(k==='n'){const L=live.map(s=>sl.indexOf(s)),j=L.indexOf(cur);return on(L[(j+1)%L.length])}
  let v=val[cur];if(k==='x')v=v.slice(0,-1);else if(v.length<6&&!(k==='.'&&v.includes('.')))v+=k;val[cur]=v;sl[cur].textContent=v});
 const eq=(a,b)=>a!==''&&a!=='.'&&Number(a)===Number(b);let first=true,sec=0,left=[];
 const check=async()=>{if(locked)return;const todo=first?Q.map((_,i)=>i):left;
  if(first&&!val.some(v=>v)){$('#go').textContent='まだ白紙です';setTimeout(()=>{const g=$('#go');if(g)g.textContent='先生に出す'},1200);return}
  locked=true;$('#kp').hidden=true;on(cur);sec=sec||(Date.now()-t0)/1000;$('#go').hidden=true;left=[];
  for(const i of todo){const box=$(`.q[data-i="${i}"]`),ss=$$('.sl',box),ok=ss.every((s,j)=>eq(val[+s.dataset.s],Q[i][j+1]));$$('.mk,.fix',box).forEach(x=>x.remove());
   box.insertAdjacentHTML('afterbegin',ok?maru():batsu());ok?snd.maru():snd.batsu();if(!ok)left.push(i);await wait(300);if(me!==run)return}
  const af=$('#af');
  if(first){const p=100-left.length*10;$('#pt').textContent=p;
   record(()=>{const o=S.drill[gr];if(!o||p>o.p||(p===o.p&&sec<o.t))S.drill[gr]={p,t:sec};best(`drill${gr}-${rn}`,p,sec);if(p===100)S.stamps++});await wait(300);if(me!==run)return;
   if(p===100){$('.paper').insertAdjacentHTML('beforeend',hana());snd.chime()}
   af.innerHTML=`${p===100?stampHTML('たいへん<br>よく<br>できました'):''}<p class="pen" style="color:var(--red);font-size:20px">${say(p)}</p><p>かかった時間 ${mmss(sec)}</p>${nameNote()}`;if(p===100)snd.stamp()}
  else if(!left.length){af.innerHTML=`${stampHTML('なおし<br>できました')}`;snd.stamp()}
  else af.innerHTML='<p class="pen" style="color:var(--red)">おしい。もう一回だけ見て。</p>';
  af.insertAdjacentHTML('beforeend',`<div class="row">${left.length?'<button class="btn" id="fx">なおしをする</button><button class="btn b" id="sh">答えを見る</button>':''}<button class="btn b" id="ag">つぎの回</button><button class="btn b" id="cp">共有する</button><button class="btn b" id="bk">回をえらぶ</button></div>`);
  first=false;af.scrollIntoView({block:'center',behavior:'smooth'});
  $('#ag').onclick=()=>drillPage(gr,rn%10+1);$('#bk').onclick=()=>drillR(gr);$('#cp').onclick=()=>share(`計算ドリル ${gr}年 第${rn}回`,+$('#pt').textContent,sec,$('#cp'),here);
  if(left.length){$('#sh').onclick=e=>{e.target.remove();$('#fx').remove();left.forEach(i=>{const a=Q[i].slice(1);$(`.q[data-i="${i}"]`).insertAdjacentHTML('beforeend',`<span class="fix pen">${gr===6&&a.length>1?`${a[0]}/${a[1]}`:a.join(' あまり ')}</span>`)})};
   $('#fx').onclick=()=>{live=[];left.forEach(i=>{const b=$(`.q[data-i="${i}"]`);$$('.mk',b).forEach(x=>x.remove());$$('.sl',b).forEach(s=>{live.push(s);val[+s.dataset.s]='';s.textContent=''})});
    locked=false;$('#kp').hidden=false;af.innerHTML='<button class="btn" id="go">もう一回出す</button>';$('#go').onclick=check;on(sl.indexOf(live[0]))}}
 };$('#go').onclick=check}

/* 百ます計算 */
function masu(){V.innerHTML=`<div class="paper"><div class="hd" style="grid-template-columns:1fr"><h2>百ます計算</h2></div><p>左の数と上の数で計算して、ますをうめます。最初の数字を書いた時から、時間をはかります。</p><div class="pick">${[['+',5],['x',5],['+',10],['x',10]].map(([o,n])=>{const r=S.masu[o+n];return`<button data-o="${o}" data-n="${n}">${o==='+'?'たし算':'かけ算'}<small>${n*n}ます</small>${r?`<small style="color:var(--red)">満点さいそく ${mmss(r)}</small>`:''}</button>`}).join('')}</div></div>`;
 $('.pick').onclick=e=>{const b=e.target.closest('[data-n]');if(b)masuR(b.dataset.o,+b.dataset.n)}}
const masuR=(o,n)=>rounds(`百ます計算　${o==='+'?'たし算':'かけ算'}`,`${n*n}ますです。同じ回で、はやさをくらべましょう。`,'masu'+o+n,10,r=>masuPage(o,n,r),masu);
function masuPage(o,n,rn){const me=++run;at(`masu${o==='+'?'p':'x'}${n}-${rn}`);snd.paper();const A=fix(`m${o}${n}${rn}a`,()=>shuf(n===10?[0,1,2,3,4,5,6,7,8,9]:[2,3,4,5,6,7,8,9])).slice(0,n),B=fix(`m${o}${n}${rn}b`,()=>shuf(n===10?[0,1,2,3,4,5,6,7,8,9]:[2,3,4,5,6,7,8,9])).slice(0,n);
 const ans=B.flatMap(b=>A.map(a=>o==='+'?a+b:a*b)),val=ans.map(()=>'');
 V.innerHTML=`<div class="paper">${head(`百ます計算　${o==='+'?'たし算':'かけ算'} 第${rn}回`)}<p class="tm" id="tm">時間 0秒</p><table class="ms pen"><tr><th>${o==='+'?'＋':'×'}</th>${A.map(a=>`<th>${a}</th>`).join('')}</tr>${B.map((b,y)=>`<tr><th>${b}</th>${A.map((_,x)=>`<td data-c="${y*n+x}"></td>`).join('')}</tr>`).join('')}</table><div class="after" id="af"><button class="btn" id="go">先生に出す</button></div></div>${pad(0)}`;
 bindName();scrollTo(0,0);const td=$$('.ms td');let cur=0,t0=0,locked=false;
 const on=i=>{cur=i;td.forEach((s,j)=>s.classList.toggle('on',j===i&&!locked));const r=td[i].getBoundingClientRect();if(r.bottom>innerHeight-150||r.top<0)td[i].scrollIntoView({block:'center'})};on(0);
 $('.ms').onclick=e=>{const c=e.target.closest('[data-c]');if(c&&!locked)on(+c.dataset.c)};
 const tick=setInterval(()=>{if(me!==run||locked)return clearInterval(tick);if(t0)$('#tm').textContent='時間 '+mmss((Date.now()-t0)/1000)},500);
 bindPad(k=>{if(locked||k==='.')return;t0=t0||Date.now();if(k==='n')return on((cur+1)%td.length);let v=val[cur];if(k==='x'){if(!v&&cur)return on(cur-1);v=v.slice(0,-1)}else{const L=String(ans[cur]).length;if(v.length>=L)v='';v+=k;val[cur]=v;td[cur].textContent=v;if(v.length>=L&&cur<td.length-1)on(cur+1);return}val[cur]=v;td[cur].textContent=v});
 $('#go').onclick=()=>{if(!t0)return;locked=true;on(cur);$('#kp').hidden=true;const sec=(Date.now()-t0)/1000;let ok=0;ans.forEach((a,i)=>{if(val[i]===String(a))ok++;else{td[i].textContent=a;td[i].classList.add('ng')}});
  const p=Math.floor(ok/ans.length*100);$('#pt').textContent=p;record(()=>{best(`masu${o}${n}-${rn}`,p,sec);if(p===100){S.stamps++;if(!S.masu[o+n]||sec<S.masu[o+n])S.masu[o+n]=sec}});
  if(p===100){$('.paper').insertAdjacentHTML('beforeend',hana());snd.stamp();snd.chime()}else snd.batsu();
  $('#af').innerHTML=`${p===100?stampHTML('たいへん<br>よく<br>できました'):''}<p class="pen" style="color:var(--red);font-size:20px">${say(p)}</p><p>${ans.length}ます中 ${ok}ます正解、${mmss(sec)}${p<100?'。赤い所が、まちがえた所の答えです。':''}</p>${nameNote()}<div class="row"><button class="btn" id="ag">つぎの回</button><button class="btn b" id="cp">共有する</button><button class="btn b" id="bk">回をえらぶ</button></div>`;
  $('#ag').onclick=()=>masuPage(o,n,rn%10+1);$('#bk').onclick=()=>masuR(o,n);$('#cp').onclick=()=>share(`百ます計算 ${o==='+'?'たし算':'かけ算'}${n*n}ます 第${rn}回`,p,sec,$('#cp'),here)}}

/* 漢字 */
const KP=[['1・2年',[1,2]],['3・4年',[3,4]],['5・6年',[5,6]]];
function kanji(){V.innerHTML=`<div class="paper"><div class="hd" style="grid-template-columns:1fr"><h2>漢字の小テスト</h2></div><p>指やマウスで、ますに書きます。10問書いたら、となりの人になったつもりで自分で丸をつけます。</p><div class="pick">${KP.map(([t],i)=>`<button data-i="${i}">${t}${S.kanji[i]!=null?`<small style="color:var(--red)">さいこう ${S.kanji[i]}点</small>`:''}</button>`).join('')}</div></div>`;
 $('.pick').onclick=e=>{const b=e.target.closest('[data-i]');if(b)kanjiR(+b.dataset.i)}}
function ink(c,st){const r=c.getBoundingClientRect(),d=devicePixelRatio||1,w=c.clientWidth||r.width;if(c.width!==Math.round(w*d))c.width=c.height=Math.round(w*d);const x=c.getContext('2d'),W=c.width;x.clearRect(0,0,W,W);x.strokeStyle='#25262d';x.lineCap=x.lineJoin='round';x.lineWidth=W*.045;
 for(const s of st){x.beginPath();s.forEach(([a,b],i)=>{if(!i){x.moveTo(a*W,b*W);if(s.length===1)x.lineTo(a*W+.1,b*W)}else{const p=s[i-1];x.quadraticCurveTo(p[0]*W,p[1]*W,(p[0]+a)/2*W,(p[1]+b)/2*W);if(i===s.length-1)x.lineTo(a*W,b*W)}});x.stroke()}}
const sent=q=>`${q[1]}<u>${q[2]}</u>${q[4]}`;
const kanjiR=k=>rounds(`漢字の小テスト　${KP[k][0]}`,'10問ずつ、全部ちがう漢字です。','kanji'+k,10,n=>kanjiPage(k,n),kanji);
function kanjiPage(k,rn){const me=++run;at(`kanji${k+1}-${rn}`);snd.paper();const Q=fix('kanji'+k,()=>shuf(KW[k].split(/\s+/).map(w=>{const m=w.match(/^(.*?)\[(.+?)\|(.+?)\](.*)$/);return[0,m[1],m[2],m[3],m[4]]}))).slice(rn*10-10,rn*10),D=Q.map(q=>[...q[3]].map(()=>[]));let i=0,log=Q.map(()=>[]);
 function one(){const q=Q[i];V.innerHTML=`<div class="paper"><div class="hd" style="grid-template-columns:1fr"><h2>漢字の小テスト　${KP[k][0]} 第${rn}回</h2></div><p>線のところを、漢字で書きましょう。（${i+1} / 10）</p><p class="kq">${sent(q)}</p><div class="pads">${D[i].map((_,j)=>`<canvas class="cell" data-j="${j}" aria-label="漢字を書くます"></canvas>`).join('')}</div><div class="dots">${Q.map((_,j)=>`<i class="${j===i?'n':D[j].some(s=>s.length)?'d':''}"></i>`).join('')}</div><div class="row"><button class="btn b" id="ud">1画もどす</button><button class="btn b" id="cl">全部消す</button></div><div class="row" style="margin-top:14px">${i?'<button class="btn b" id="pv">まえ</button>':''}<button class="btn" id="nx">${i<9?'つぎ':'書けた。丸つけへ'}</button></div></div>`;
  const cs=$$('.cell'),all=()=>cs.forEach((c,j)=>ink(c,D[i][j]));all();
  cs.forEach((c,j)=>{let s=null;const pt=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
   c.onpointerdown=e=>{e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch(_){}s=[pt(e)];D[i][j].push(s);log[i].push(j);ink(c,D[i][j]);noise(.07,3200,.12)};
   c.onpointermove=e=>{if(!s)return;for(const v of(e.getCoalescedEvents&&e.getCoalescedEvents().length?e.getCoalescedEvents():[e]))s.push(pt(v));ink(c,D[i][j])};c.onpointerup=c.onpointercancel=()=>s=null});
  $('#ud').onclick=()=>{const j=log[i].pop();if(j!=null){D[i][j].pop();all()}};$('#cl').onclick=()=>{D[i]=D[i].map(()=>[]);log[i]=[];noise(.2,1500,.2);all()};
  if(i)$('#pv').onclick=()=>{i--;one()};$('#nx').onclick=()=>{if(i<9){i++;one()}else mark()}}
 function mark(){snd.paper();const M=Array(10).fill(null);
  V.innerHTML=`<div class="paper">${head(`漢字 ${KP[k][0]} 第${rn}回`)}<p id="tip">赤い字が答え。1問ずつ、○か✓をつけてください。<b>あまくしないこと。</b></p><div class="ks">${Q.map((q,n)=>`<div class="kc" data-n="${n}"><span class="v">${sent(q)}</span><div class="bx">${D[n].map(()=>'<canvas></canvas>').join('')}</div><span class="an">${q[3]}</span><div class="ox"><button data-m="1" aria-label="${n+1}問目 正解">○</button><button data-m="0" aria-label="${n+1}問目 まちがい">✓</button></div></div>`).join('')}</div><div class="after" id="af"></div></div>`;
  bindName();scrollTo(0,0);$$('.kc').forEach((c,n)=>$$('canvas',c).forEach((v,j)=>ink(v,D[n][j])));let done=false;
  $('.ks').onclick=e=>{const b=e.target.closest('[data-m]');if(!b||done)return;const c=b.closest('.kc'),ok=b.dataset.m==='1';M[+c.dataset.n]=ok;$$('.mk',c).forEach(x=>x.remove());c.insertAdjacentHTML('beforeend',ok?maru():batsu());ok?snd.maru():snd.batsu();
   if(M.every(m=>m!==null)&&!$('#fin')){$('#af').innerHTML='<button class="btn" id="fin">点数をつける</button>';$('#fin').onclick=fin}}
  function fin(){done=true;const p=M.filter(Boolean).length*10;$('#pt').textContent=p;$$('.ox').forEach(x=>x.hidden=true);record(()=>{best(`kanji${k}-${rn}`,p,0);S.kanji[k]=Math.max(p,S.kanji[k]??0);if(p===100)S.stamps++});if(p===100){$('.paper').insertAdjacentHTML('beforeend',hana());snd.chime()}snd.stamp();
   $('#af').innerHTML=`${p===100?stampHTML('たいへん<br>よく<br>できました'):''}<p class="pen" style="color:var(--red);font-size:20px">${say(p)}</p>${nameNote()}<div class="row">${p<100?'<button class="btn" id="re">まちがえた漢字を練習</button>':''}<button class="btn b" id="ag">つぎの回</button><button class="btn b" id="cp">共有する</button><button class="btn b" id="bk">回をえらぶ</button></div>`;
   $('#ag').onclick=()=>kanjiPage(k,rn%10+1);$('#bk').onclick=()=>kanjiR(k);$('#cp').onclick=()=>share(`漢字の小テスト ${KP[k][0]} 第${rn}回`,p,0,$('#cp'),here);if(p<100)$('#re').onclick=()=>prac(Q.filter((_,n)=>!M[n]))}}
 function prac(L){let n=0;const go=()=>{const q=L[n],ch=[...q[3]];V.innerHTML=`<div class="paper"><div class="hd" style="grid-template-columns:1fr"><h2>漢字練習</h2></div><p>うすい字を、なぞりましょう。（${n+1} / ${L.length}）</p><p class="kq">${sent(q)}</p><div class="pads">${ch.map(c=>`<div style="position:relative;width:100%;max-width:260px"><svg viewBox="0 0 100 100" style="position:absolute;inset:0"><text x="50" y="82" font-size="88" text-anchor="middle" fill="#f3b6b2">${c}</text></svg><canvas class="cell" style="position:relative"></canvas></div>`).join('')}</div><div class="row" style="margin-top:18px"><button class="btn b" id="cl">消す</button><button class="btn" id="nx">${n<L.length-1?'つぎ':'おわり'}</button></div></div>`;
   const d=ch.map(()=>[]);$$('.cell').forEach((c,j)=>{let s=null;const pt=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};c.onpointerdown=e=>{e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch(_){}s=[pt(e)];d[j].push(s);ink(c,d[j]);noise(.07,3200,.12)};c.onpointermove=e=>{if(s){s.push(pt(e));ink(c,d[j])}};c.onpointerup=c.onpointercancel=()=>s=null});
   $('#cl').onclick=()=>{d.forEach((_,j)=>d[j]=[]);$$('.cell').forEach(c=>ink(c,[]))};$('#nx').onclick=()=>{if(++n<L.length)go();else{run++;kanji()}}};go();scrollTo(0,0)}
 one();scrollTo(0,0)}

/* しんだんテスト */
const norm=s=>String(s).normalize('NFKC').replace(/[\s,、。]/g,'').replace(/(じ|時間|時|人|dl|cm²|cm2|cm|km|m|本|度|℃|円|g|つ)$/i,m=>/\d/.test(s.normalize('NFKC'))?'':m);
function shindan(){rounds('しんだんテスト','あなたは今、小学何年生？ 1年生から順に受けて、落ちた所で決まります。3回ぶんあります。','shindan',3,shinPage)}
function shinPage(rn){at('shindan-'+rn);let gr=1;const H=[];
 function sheet(){const me=++run;snd.paper();const Q=Object.entries(SHINDAN[gr]).map(([s,a])=>({s,...a[rn-1]})),A=Q.map(()=>'');fix(`shin${rn}-${gr}`,()=>Q.forEach(q=>{if(q.c)q.o=shuf(q.c)}));
  V.innerHTML=`<div class="paper">${head(`${gr}年生 しんだんテスト`)}<p>4問中3問できたら、${gr<6?`${gr+1}年生に進級`:'卒業'}です。</p>${Q.map((q,i)=>`<div class="q"><span class="no">${i+1}</span><span class="sj">${q.s==='図工音楽'?'図工・音楽':q.s}</span><p>${q.q}</p>${q.c?`<div class="ch">${q.o.map(c=>`<button data-i="${i}" data-c="${c}" aria-pressed="false">${c}</button>`).join('')}</div>`:`<input type="text" id="a${i}" data-i="${i}" ${q.n?'inputmode="decimal"':''} autocomplete="off" autocapitalize="off" aria-label="${i+1}の答え"> ${q.u||''}`}</div>`).join('')}<div class="after" id="af"><button class="btn" id="go">先生に出す</button></div></div>`;
  bindName();scrollTo(0,0);
  V.onclick=e=>{const b=e.target.closest('.ch [data-c]');if(!b||b.disabled)return;A[b.dataset.i]=b.dataset.c;snd.key();$$('button',b.parentNode).forEach(x=>x.setAttribute('aria-pressed',x===b))};
  $$('.q input').forEach(x=>x.oninput=()=>A[x.dataset.i]=x.value);let sure=false;
  $('#go').onclick=async()=>{const blank=A.filter(a=>!a.trim()).length;if(blank&&!sure){sure=true;$('#go').textContent=`空らん${blank}つ。このまま出す`;return}
   $('#go').hidden=true;$$('.q input,.ch button').forEach(x=>x.disabled=true);let ok=0;const box=$$('.q'),miss=[];
   for(let i=0;i<4;i++){const q=Q[i],good=q.c?A[i]===q.c[0]:q.a.some(a=>norm(a)===norm(A[i]));await wait(420);if(me!==run)return;box[i].insertAdjacentHTML('afterbegin',good?maru():batsu());good?snd.maru():snd.batsu();if(good)ok++;else{const a=(q.c||q.a)[0]+(q.u||'');box[i].insertAdjacentHTML('beforeend',`<div class="fix pen">${a}</div>`);miss.push([q.q,a])}}
   await wait(500);if(me!==run)return;$('#pt').textContent=ok*25;H.push({gr,ok,miss});const pass=ok>=3;if(!S.name)$('#nmx').textContent='名前！';if(ok===4)$('.paper').insertAdjacentHTML('beforeend',hana());snd.stamp();
   $('#af').innerHTML=`${stampHTML(pass?(gr<6?'進級':'卒業'):'もう<br>1年')}<div class="row"><button class="btn" id="nx">${pass&&gr<6?`${gr+1}年生へ`:'けっかを見る'}</button></div>`;$('#af').scrollIntoView({block:'center',behavior:'smooth'});
   $('#nx').onclick=()=>{if(pass&&gr<6){gr++;sheet()}else result(pass)}}}
 function result(grad){run++;V.onclick=null;const lv=grad?7:gr,tot=H.reduce((a,h)=>a+h.ok,0),miss=H.flatMap(h=>h.miss);if(S.name){const o=S.r['shindan-'+rn];if(!o||lv>o.p)S.r['shindan-'+rn]={p:lv,l:grad?'卒業':gr+'年生'};S.shindan=Math.max(S.shindan,lv);if(grad)S.stamps++;save()}snd.chime();
  const T=['','1年生。まずは、えんぴつの持ち方から。','2年生。ランドセルが、まだ少し大きいです。','3年生。理科と社会が、はじまった所です。','4年生。ここから急に、むずかしくなります。','5年生。あと少しで、最高学年です。','6年生。卒業式の練習は、もう始まっています。','6年間、よくがんばりました。胸をはって、大人にもどってください。'][lv],ttl=grad?'卒業':`小学${gr}年生`;
  V.innerHTML=`<div class="paper res"><div class="${grad?'cert':''}"><p style="margin:0"><span id="who"></span>さんは、いま</p><h3 class="pen">${ttl}</h3><p>${T}</p></div><ol class="steps">${[1,2,3,4,5,6].map(n=>{const h=H[n-1];return`<li class="${h?'':'z'}">${n}年生<span>${h?`<i style="width:${h.ok*25}%"></i>`:'まだ'}</span><b>${h?h.ok*25+'点':''}</b></li>`}).join('')}</ol>${S.name?'':'<p class="pen" style="color:var(--red)">名前がなかったので、通知表にはつけていません。</p>'}<div class="row"><button class="btn" id="cp">共有する</button><button class="btn b" id="ag">1年生からもう一回</button></div>${miss.length?`<div class="miss"><b>まちがえた問題</b><ul>${miss.map(m=>`<li>${m[0]}　<b class="pen">${m[1]}</b></li>`).join('')}</ul></div>`:''}</div>`;
  $('#who').textContent=S.name||'名なし';scrollTo(0,0);$('#ag').onclick=()=>shinPage(rn);judge(lv);$('#cp').onclick=()=>share(`しんだんテスト 第${rn}回`,lv,0,$('#cp'),here,ttl)}
 sheet()}
async function copy(t,b){const o=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent='コピーした'}catch(e){const a=document.createElement('textarea');a.value=t;a.rows=6;a.style.cssText='width:100%;font:inherit;font-size:16px;margin-top:12px';b.parentNode.after(a);a.select();b.textContent='下の文をコピー'}setTimeout(()=>b.textContent=o,2500)}

const reset=()=>{Object.assign(S,{name:'',days:[dkey],stamps:0,drill:{},kanji:{},masu:{},shindan:0,chizu:{},reco:{},teko:null,jump:0,exam:{},r:{},yomi:[],yomiN:0,saku:{},tk:{},hog:{}});save()};
/* 教室 */
function home(){const T=(x,y,t,s=20,c='#25262d',e='')=>`<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="middle" ${e}>${t}</text>`;
 const M=(x,y,k=1)=>`<path transform="translate(${x} ${y}) scale(${k})" d="${P[0]}" fill="none" stroke="#dd2f27" stroke-width="5" stroke-linecap="round"/>`;
 const o=[['o1','shindan','しんだんテスト','あなたは今、小学何年生？ 1年生から順に受けて、落ちた所で決まります。全4教科。',`<svg viewBox="0 0 260 190"><g stroke="#25262d" stroke-width="2" fill="none"><path d="M10 20H160M10 62H120M10 104H140M10 146H110"/><rect x="176" y="6" width="76" height="66"/></g>${M(4,-6,.8)}${M(6,36,.8)}${M(2,120,.8)}<path d="M14 100l10 16 24-34" fill="none" stroke="#dd2f27" stroke-width="5" stroke-linecap="round"/><g class="pen">${T(214,54,'75',42,'#dd2f27','transform="rotate(-6 214 54)"')}</g><g transform="translate(196 136) rotate(-12)"><circle r="42" fill="none" stroke="#dd2f27" stroke-width="5"/><circle r="34" fill="none" stroke="#dd2f27" stroke-width="2"/><g class="pen">${T(0,10,'進級',28,'#dd2f27')}</g></g></svg>`],
 ['o10','gachi','30分テスト','国語・算数・理科・社会。本気の100点満点。',`<svg viewBox="0 0 260 120">${[['国','#e2553f'],['算','#2f7fc0'],['理','#1d7a55'],['社','#c9871b']].map(([t,c],i)=>`<g transform="translate(${8+i*44} ${10+i*4}) rotate(${i*3-5})"><rect width="58" height="84" fill="#fff" stroke="#25262d" stroke-width="1.5"/><rect width="58" height="12" fill="${c}"/><text x="24" y="52" font-size="30" fill="${c}" text-anchor="middle">${t}</text></g>`).join('')}<circle cx="224" cy="60" r="31" fill="#fff" stroke="#25262d" stroke-width="4"/><path d="M224 60V38M224 60V82" stroke="#dd2f27" stroke-width="4" stroke-linecap="round"/><path d="M224 60V29A31 31 0 0 1 224 91Z" fill="#dd2f2733"/></svg>`],
 ['o2','drill','計算ドリル','1年〜6年、10問',`<svg viewBox="0 0 160 110"><circle cx="112" cy="52" r="46" fill="#fff"/><g class="pen">${T(40,48,'7',52,'#e2492f')}${T(68,96,'×',40,'#1d5846')}${T(112,72,'8',62,'#2f7fc0')}</g></svg>`],
 ['o3','kanji','漢字の小テスト','手で書いて、自分で丸つけ',`<svg viewBox="0 0 160 110"><g fill="none" stroke="#25262d" stroke-width="2"><rect x="52" y="4" width="100" height="100"/></g><path d="M102 4V104M52 54H152" stroke="#9fb9d6" stroke-width="2" stroke-dasharray="5 4"/><g class="pen">${T(102,88,'森',86)}</g><path d="M30 6v44" stroke="#dd2f27" stroke-width="3"/>${T(16,24,'も',19)}${T(16,48,'り',19)}</svg>`],
 ['o4','masu','百ます計算','はやさに挑戦',`<svg viewBox="0 0 160 110"><rect x="2" y="2" width="156" height="26" fill="#d6e8f6"/><rect x="2" y="2" width="31" height="104" fill="#d6e8f6"/><path d="M2 2H158V106H2ZM2 28H158M2 54H158M2 80H158M33 2V106M64 2V106M95 2V106M126 2V106" fill="none" stroke="#25262d" stroke-width="2"/><g class="pen">${['＋',3,8,5,9,4,7,12,9,13,6,9,14,11,'',2,'','','',''].map((v,i)=>v===''?'':T(17.5+i%5*31,22+(i/5|0)*26,v,19)).join('')}</g></svg>`],
 ['o6','chizu','白地図','47都道府県、言える？',`<svg viewBox="${MAPBOX}">${PREF.map((p,i)=>`<path d="${p[2]}" fill="${i===26?'#dd2f27':i%5===2?'#8cc6ea':'#fff'}" stroke="#25262d" stroke-width="1"/>`).join('')}</svg>`],
 ['o7','reco','リコーダー','ピーッと鳴らさずに',`<svg viewBox="0 0 160 110"><g transform="rotate(-32 80 55)"><path d="M4 46l22-5v28l-22-5z" fill="#3d2417"/><rect x="24" y="40" width="110" height="30" rx="6" fill="#f0e3bf"/><rect x="24" y="40" width="110" height="8" rx="4" fill="#fff8e2"/><rect x="32" y="37" width="8" height="36" fill="#3d2417"/><rect x="118" y="37" width="7" height="36" fill="#3d2417"/><path d="M133 38l24-4v42l-24-4z" fill="#3d2417"/>${[50,62,74,88,99,110].map(x=>`<circle cx="${x}" cy="56" r="4" fill="#3d2417"/>`).join('')}</g></svg>`],
 ['o8','teko','てこの実験','つり合わせよう',`<svg viewBox="0 0 160 110"><path d="M80 34l-12 66h24z" fill="#7a8794"/><rect x="48" y="98" width="64" height="8" fill="#4b5661"/><g transform="rotate(-7 80 32)"><rect x="6" y="27" width="148" height="10" rx="3" fill="#d9a05b" stroke="#25262d" stroke-width="1.5"/><g stroke="#25262d" stroke-width="1.5"><rect x="112" y="42" width="18" height="14" rx="2" fill="#ef6a5c"/><rect x="18" y="42" width="18" height="14" rx="2" fill="#4aa3dc"/><rect x="18" y="58" width="18" height="14" rx="2" fill="#4aa3dc"/></g></g></svg>`],
 ['o9','jump','反復横とび','20秒で何回？',`<svg viewBox="0 0 160 110"><path d="M22 104L34 40M80 104V40M138 104L126 40" stroke="#fff" stroke-width="7"/><g transform="translate(58 34) scale(.68)"><path d="M-9 60L-34 90M9 60L30 92" stroke="#f1c59c" stroke-width="10" stroke-linecap="round"/><path d="M-17 48h34l5 20h-44z" fill="#26407c"/><path d="M-15 12h30l3 40h-36z" fill="#fff"/><path d="M-15 18L-36 30M15 18L36 28" stroke="#f1c59c" stroke-width="8" stroke-linecap="round"/><circle cy="-8" r="19" fill="#f1c59c"/><path d="M-20-10a20 20 0 0 1 40 0z" fill="#dd2f27"/><path d="M8-11h20" stroke="#dd2f27" stroke-width="5" stroke-linecap="round"/></g></svg>`],
 ['o11','yomi','本読み','音読カードつき',`<svg viewBox="0 0 160 110"><path d="M80 24Q48 8 12 18V96Q48 86 80 102Q112 86 148 96V18Q112 8 80 24Z" fill="#fff" stroke="#25262d" stroke-width="2"/><path d="M80 24V102" stroke="#25262d" stroke-width="2"/><g stroke="#9aa3ad" stroke-width="2.5">${[24,34,44,54,64,96,106,116].map((x,i)=>`<path d="M${x} ${i<5?28+i:32}V${i===4?60:78}"/>`).join('')}</g><circle cx="131" cy="56" r="9" fill="#ef6a5c"/></svg>`],
 ['o12','danraku','段落つけ','番号をつけて、分けて',`<svg viewBox="0 0 160 110"><g stroke="#5c5f6b" stroke-width="3">${[146,134,122,104,92,74,62,50,32,20].map((x,i)=>`<path d="M${x} ${[0,3,5,8].includes(i)?38:28}V${i%3===2?74:100}"/>`).join('')}</g><g class="pen">${[[146,'①'],[104,'②'],[74,'③'],[32,'④']].map(([x,t])=>T(x,20,t,19,'#dd2f27')).join('')}</g><path d="M113 26V104M41 26V104" stroke="#dd2f27" stroke-width="3"/></svg>`],
 ['o13','sakubun','作文','400字づめ',`<svg viewBox="0 0 160 110"><g stroke="#c98d4e" stroke-width="1.5" fill="#fff">${Array.from({length:35},(_,i)=>`<rect x="${10+i%7*20}" y="${4+(i/7|0)*20}" width="18" height="20"/>`).join('')}</g><g class="pen">${[...'ゆめ'].map((c,i)=>T(139,39+i*20,c,16)).join('')}${[...'ぼくの'].map((c,i)=>T(99,39+i*20,c,16)).join('')}</g><path d="M40 104L84 66l7 8-44 36-10 2z" fill="#ffd23c" stroke="#25262d" stroke-width="1.5"/></svg>`],
 ['o5','tsuchi','通知表',S.name?'':'まだ、なにもついていません',`<svg viewBox="0 0 160 110"><path d="M80 6l14 26 30 4-22 21 6 30-28-15-28 15 6-30-22-21 30-4z" fill="#1d5846"/><circle cx="80" cy="50" r="17" fill="#bfe0c6"/>${T(80,58,'小',22,'#1d5846')}<path d="M20 104H140" stroke="#1d5846" stroke-width="2"/></svg>`]];
 const B=([c,h,t,s,g])=>`<button class="${c}" data-h="${h}"><span class="obj"><span><b>${t}</b><small>${s}</small></span>${g}</span></button>`,G=ids=>ids.map(i=>B(o.find(x=>x[0]==='o'+i))).join('');
 V.innerHTML=`<div class="desk"><h2 class="tape pen">テスト</h2>${G([1,10,2,3,4,6])}<h2 class="tape pen">教室でやること</h2>${G([11,12,13,7,8,9])}${G([5])}</div>`;
 if(S.name)$('.o5 small').textContent=S.name+' さん';$('.desk').onclick=e=>{const b=e.target.closest('[data-h]');if(b)location.hash=b.dataset.h}}
const WS=()=>[S.yomiN?`本読み${S.yomiN}回`:'',Object.keys(S.r).some(k=>k.startsWith('dan-'))?'段落つけ':'',Object.values(S.saku).some(x=>x.ok)?'作文':''].filter(Boolean);
const VW={shindan,drill,kanji,masu};
// リンクの # から、その回を直接ひらく
const X={};function deep(k,n){let m;if(n<1||n>10)return null;if(m=k.match(/^drill([1-6])$/))return()=>drillPage(+m[1],n);if(m=k.match(/^masu([px])(5|10)$/))return()=>masuPage(m[1]==='p'?'+':'x',+m[2],n);if(m=k.match(/^kanji([1-3])$/))return()=>kanjiPage(m[1]-1,n);if(k==='shindan')return n<4?()=>shinPage(n):null;return X[k]?()=>X[k](n):null}
new MutationObserver(()=>{const e=$('#pt');if(rival&&rival.k===here&&!here.startsWith('shindan')&&e&&e.textContent)judge(+e.textContent)}).observe(V,{childList:true,subtree:true});
$('#tell').onclick=()=>share('もう一回、小学生。',null,0,$('#tell'),'');
function route(){run++;kd=null;kf=null;pend=null;V.onclick=null;const h=location.hash.slice(1),m=h.match(/^([a-z]+\d*)-(\d+)(?:-(\d+))?$/),f=VW[h]||(m&&deep(m[1],+m[2]));rival=m&&m[3]&&+m[3]<=100?{k:m[1]+'-'+ +m[2],p:+m[3]}:null;at('');$('#board').classList.toggle('big',!f);$('#duty').textContent=S.name||'あなた';(f||home)();scrollTo(0,0)}
$('#home').onclick=()=>{location.hash='';if(location.hash==='')route()};
let kf=null;addEventListener('keydown',e=>{if(kf&&e.target.tagName!=='INPUT')kf(e)});
addEventListener('hashchange',route);
window.K={$,$$,V,R,RR,shuf,S,save,snd,noise,AC,head,bindName,record,nameNote,stampHTML,say,hana,maru,batsu,wait,mmss,ink,fix,rounds,best,share,copy,esc,at,X,reset,VW,route,next:()=>++run,run:()=>run,keys:f=>kf=f};
}
