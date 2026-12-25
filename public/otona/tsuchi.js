{
const {$,$$,V,S,save,snd,bindName,next,share,at,VW}=K;
// ---- 成績のつけ方（ここを変えると、きびしさが変わる）----
const LV=[90,75,55,35]; // 平均が 90以上=5、75以上=4、55以上=3、35以上=2、それより下=1
const five=v=>v==null?'':5-LV.filter(x=>v<x).length,mark=v=>v==null?'／':v>=80?'◎':v>=50?'○':'△';
const av=a=>{a=a.filter(x=>x!=null);return a.length?a.reduce((x,y)=>x+y,0)/a.length:null},R=p=>Object.entries(S.r).filter(([k])=>k.startsWith(p)).map(([,x])=>x),pt=p=>av(R(p).map(x=>x.p));
// 百ます: 満点に近く、はやいほど高い（100ますは2分以内で100点、25ますは30秒以内）
const speed=()=>av(Object.entries(S.r).filter(([k])=>k.startsWith('masu')).map(([k,x])=>{const base=/^masu.10-/.test(k)?120:30;return x.p<90?x.p*.5:Math.max(40,Math.min(100,100-(x.t/base-1)*35))}));
const works=()=>Object.values(S.saku).filter(x=>x.ok).length;
const KYO=()=>[
 ['国語',[['漢字を正しく読み書きする',pt('kanji')],['文章の内容を読み取る',av([pt('ex-国語'),pt('dan')])],['進んで読んだり書いたりする',S.yomiN||works()?Math.min(100,40+S.yomiN*8+works()*15):null]]],
 ['社会',[['日本の都道府県がわかる',S.chizu.a==null&&S.chizu.b==null&&!R('chizu').length?null:Math.max(pt('chizu')??S.chizu.a??0,(S.chizu.b??0)/47*100)],['社会のしくみや歴史がわかる',pt('ex-社会')]]],
 ['算数',[['正しく計算する',pt('drill')??av(Object.values(S.drill).map(x=>x.p))],['はやく正確に計算する',speed()],['筋道を立てて考える',pt('ex-算数')]]],
 ['理科',[['実験をして確かめる',S.teko],['自然のしくみがわかる',pt('ex-理科')]]],
 ['音楽',[['リコーダーを正しくふく',av(Object.values(S.reco))]]],
 ['体育',[['すばやく体を動かす',S.jump?Math.min(100,S.jump*1.2):null]]]];
const ACT=()=>[['基本的な生活習慣',!!S.name,'テストに名前を書く'],['健康・体力の向上',S.jump>=45,'反復横とびで45回以上'],['自主・自律',S.days.length>=3,'3日以上 登校する'],['責任感',S.yomiN>=5,'本読みを5回以上する'],['創意工夫',works()>=2,'作文を2つ以上 先生に見せる'],['公正・公平',R('kanji').some(x=>x.p<100),'漢字の丸つけで、自分にも✓をつける'],['勤労・奉仕',Object.keys(S.r).length>=20,'テストやドリルを20回分する'],['公共心・公徳心',R('ex-').length>=4,'30分テストを4回分 受ける']];
const now=new Date(),mo=now.getMonth()+1,Y=mo<4?now.getFullYear()-1:now.getFullYear(),TM=mo<4?3:mo<9?1:2;
function shoken(K5,n){const g=K5.filter(k=>k[2]),hi=[...g].sort((a,b)=>b[2]-a[2])[0],lo=[...g].sort((a,b)=>a[2]-b[2])[0];
 if(!g.length)return'まだ、成績をつけられるものがありません。教室では静かに過ごしています。まずは、机の上のテストに取り組んでみましょう。';
 const good={国語:'言葉や文章に、ていねいに向き合うことができました',社会:'地理や歴史への関心が高く、知識が身についています',算数:'計算の力がたしかで、落ち着いて問題に取り組めました',理科:'実験の結果をもとに、考えることができました',音楽:'美しい音でリコーダーをふくことができました',体育:'休み時間も、進んで体を動かす姿が見られました'},bad={国語:'漢字は、くり返し書くことで身につきます。毎日少しずつ練習しましょう',社会:'地図帳を、ときどき開いてみましょう',算数:'答えを出した後の見直しを、習慣にしましょう',理科:'「なぜだろう」と考える時間を、大切にしてほしいと思います',音楽:'指づかいを、ゆっくり確かめるところから始めましょう',体育:'外で体を動かす機会を、ふやしていきましょう'};
 const a=[hi[2]>=4?`${hi[0]}では、${good[hi[0]]}。`:`どの教科にも、あきらめずに取り組もうとしています。`];if(lo!==hi&&lo[2]<=3)a.push(`${lo[0]}については、${bad[lo[0]]}。`);else if(lo===hi&&hi[2]<=3)a.push(`${bad[hi[0]]}。`);
 if(g.length<6)a.push(`${K5.filter(k=>!k[2]).map(k=>k[0]).join('・')}は、まだ評定がついていません。次は、にげずに受けましょう。`);else if(g.every(k=>k[2]===5))a.push('全教科で5がつきました。先生が教えることは、もうありません。');
 a.push(n>=5?'学校生活の面でも、よい手本になっています。':S.yomiN>=5?'本読みを、よく続けています。':'お仕事との両立は大変ですが、早ね早起きを心がけましょう。');return a.join('')}
function tsuchi(){next();at('');const K5=KYO().map(([n,v])=>[n,v,five(av(v.map(x=>x[1])))]),act=ACT(),on=act.filter(a=>a[1]).length,key=Y+'-'+TM;S.tk[key]=Object.fromEntries(K5.map(k=>[k[0],k[2]]));save();
 const T=(t,n)=>t>TM?'':S.tk[Y+'-'+t]?.[n]||(t===TM?'／':''),f=S.days[0].split('-').map(Number),all=Math.round((new Date(now.getFullYear(),mo-1,now.getDate())-new Date(f[0],f[1]-1,f[2]))/864e5)+1,at2=S.days.length,gr=S.shindan?Math.min(6,S.shindan):'　',g=K5.filter(k=>k[2]);
 V.innerHTML=`<div class="tc cov2"><div class="fr2"><p>${Y}年度　第${TM}学期</p><h2>通　知　表</h2><svg viewBox="0 0 120 120" aria-hidden="true"><path d="M60 6l17 33 37 6-26 26 6 37-34-17-34 17 6-37-26-26 37-6z" fill="none" stroke="#25262d" stroke-width="3"/><circle cx="60" cy="60" r="20" fill="none" stroke="#25262d" stroke-width="2.5"/><text x="60" y="69" text-anchor="middle" font-size="25">小</text></svg><p class="sn">おとなの小学校</p><p>第 <b>${gr}</b> 学年　<b>1</b> 組</p><label>氏名<input id="nm" type="text" maxlength="12" autocomplete="off"><em id="nmx" hidden></em></label><table><tr><th>校長</th><th>担任</th></tr><tr><td><span class="in1">校長<br>之印</span></td><td><span class="in2">先生</span></td></tr></table></div></div>
 <div class="tc"><h3>学習の記録</h3><table class="t5"><colgroup><col style="width:34px"><col><col style="width:42px"><col style="width:38px"><col style="width:38px"><col style="width:38px"></colgroup><thead><tr><th rowspan="2">教科</th><th rowspan="2">観点</th><th rowspan="2" class="n">観点別</th><th colspan="3">評定</th></tr><tr>${[1,2,3].map(t=>`<th class="n ${t===TM?'cu':''}">${t}<small>学期</small></th>`).join('')}</tr></thead><tbody>${K5.map(([n,v])=>v.map((x,i)=>`<tr>${i?'':`<th rowspan="${v.length}" class="kj">${n}</th>`}<td>${x[0]}</td><td class="n">${mark(x[1])}</td>${i?'':[1,2,3].map(t=>`<td rowspan="${v.length}" class="n h ${t===TM?'cu':''}">${T(t,n)}</td>`).join('')}</tr>`).join('')).join('')}</tbody></table>
 <p class="nt">評定　5 十分満足できるもののうち、特に程度が高い　4 十分満足できる　3 おおむね満足できる　2 努力を要する　1 一層努力を要する<br>観点別　◎ よくできる　○ できる　△ もう少し　／ まだ評価していない</p>
 <h3>行動の記録</h3><div class="ac">${act.map(a=>`<span>${a[0]}</span><b>${a[1]?'○':''}</b>`).join('')}</div><details><summary>○がつくのは、どんな時？</summary><ul>${act.map(a=>`<li>${a[0]}：${a[2]}</li>`).join('')}</ul></details>
 <h3>出欠の記録</h3><table class="ab"><tr><th>授業日数</th><th>出席日数</th><th>欠席日数</th><th>花丸</th></tr><tr><td>${all}</td><td>${at2}</td><td>${Math.max(0,all-at2)}</td><td>${S.stamps}</td></tr></table>
 <h3>学校から</h3><p class="sk">${shoken(K5,on)}</p>
 <h3>家庭から</h3><div class="hg"><p>通知表を見たら、はんこをおして、先生に返してください。</p><button id="hg" aria-label="保護者印をおす"><small>保護者印</small>${S.hog[key]?'<span class="han">見た</span>':''}</button></div>
 <div class="row" style="margin-top:20px"><button class="btn" id="cp">共有する</button><button class="btn b" id="rs">記録を全部消す</button></div><p class="nt" style="text-align:center">記録は、この端末のこのブラウザにだけ残ります。</p></div>`;
 bindName();$('#hg').onclick=()=>{if(S.hog[key])return;S.hog[key]=1;save();snd.stamp();$('#hg').insertAdjacentHTML('beforeend','<span class="han">見た</span>')};
 $('#cp').onclick=()=>share(`${Y}年度 第${TM}学期 通知表`,null,0,$('#cp'),'',null,K5.map(k=>[k[0],k[2]||'／']));
 let y=0;$('#rs').onclick=()=>{if(!y){y=1;$('#rs').textContent='本当に消す';setTimeout(()=>{y=0;const b=$('#rs');if(b)b.textContent='記録を全部消す'},3000);return}K.reset();tsuchi()}}
VW.tsuchi=tsuchi;
}
