/* 座談会まとめ 2026年11月 — データは DATA 配列 */
(function(){
  var STATUS = {now:"今週実装", date:"時期確定", plan:"対応予定", think:"検討中", no:"予定なし", info:"情報"};
  var GUESS_KEYS = ["now","date","plan","think","no"];
  var CATS = ["手記の加筆","対戦バランス","アップデート日程","娯楽モード","居館","その他"];
  // 本気度（5段階）と、ひとこと翻訳（第五録の独自解釈）
  var LEVEL = {now:5, date:4, plan:3, think:2, no:0};
  var TRANS = {
    now:"次のメンテを待つだけ！",
    date:"カレンダーに書いてOK",
    plan:"やる気はある。いつかは来る",
    think:"検討中。ここからが長い…かも",
    careful:"「慎重に」付き。期待しすぎ注意",
    no:"今のところナシ。またの機会に"
  };

  var DATA = [
    // ===== 手記の加筆 =====
    {cat:"手記の加筆", no:1, s:"now",
     q:"デイリータスクの羽根報酬を常設化してほしい",
     a:"承知しました！今週実装します。", when:"今週"},
    {cat:"手記の加筆", no:2, s:"plan",
     q:"「ムトゥラの核」のドロップ率を上げて、運の偏りを縮めてほしい",
     a:"早急に対応・最適化を行います。"},
    {cat:"手記の加筆", no:3, s:"now",
     q:"「燐光症」マップがまだ暗い。ランタンの耐久値を増やすか、マップを明るくしてほしい",
     a:"視界・明るさは複数の意見があり、ひとつずつ対応中。",
     list:[
       "燐光症の状態で「虚妄の眼」を使うと視界がぼやける問題は、すでに最適化済み",
       "ランタンの耐久値は今週引き上げ予定",
       "霧エフェクト・鉱石・一部部屋の明るさの不統一、色や明暗の変化による負担も今後最適化",
       "燐光症の効果そのものも引き続き評価・検討"
     ], when:"ランタン耐久値：今週"},
    {cat:"手記の加筆", no:4, s:"no",
     q:"気つけの箱の調整は元に戻る？",
     a:"体力・積載時移動速度の強化と連動した調整のため、完全な差し戻しは予定なし。今後、耐性値を適度に下げて中盤〜終盤の探索体験を向上させる予定。"},
    {cat:"手記の加筆", no:5, s:"plan",
     q:"チームチャットで、歩きながら音声入力で文字起こしできるようにしてほしい",
     a:"了解です！対応します。"},
    {cat:"手記の加筆", no:6, s:"plan",
     q:"バッグでロックしている詞章などを別の倉庫に分けたい（売却時のスクロールが大変）",
     a:"この部分の操作体験を最適化していきます。"},
    {cat:"手記の加筆", no:7, s:"plan",
     q:"倉庫の容量をさらに拡張してほしい",
     a:"さらに拡張を追加していきます。"},
    {cat:"手記の加筆", no:8, s:"think",
     q:"武器洗練のスロットを増やしてほしい",
     a:"検討していきます。"},
    {cat:"手記の加筆", no:9, s:"now",
     q:"「燐光症」のハンターモードはいつ実装？",
     a:"今週実装されます！", when:"今週"},
    {cat:"手記の加筆", no:10, s:"date",
     q:"形態切り替えがまだ実装されないのはなぜ？",
     a:"現在開発中で、12月頃の実装を予定しています。", when:"12月頃"},
    {cat:"手記の加筆", no:11, s:"plan",
     q:"「庇護者」が憑依した後、憑依された側がアクションできなくなるのはなぜ？",
     a:"不具合のため、早急に修正します。"},
    {cat:"手記の加筆", no:12, s:"no",
     q:"煉獄モードは登場する？",
     a:"今のところ予定はありません。"},
    {cat:"手記の加筆", no:13, s:"info",
     q:"今後のマップにもナイチンゲールのようなボスは登場する？",
     a:"すべてのマップにボスが登場するわけではない。「燐光症」には登場します。"},
    {cat:"手記の加筆", no:14, s:"think",
     q:"今後のマップでは、古い詞章を排出対象から外してほしい",
     a:"慎重に検討させていただきます。"},

    // ===== 対戦バランス =====
    {cat:"対戦バランス", no:1, s:"plan",
     q:"大会がサバイバー有利。解読速度や複数の「危機一髪」の弱体化はある？",
     a:"大会だけでなく今シーズンのランク戦でもハンター勝率はやや低下。段位ごとの状況を総合的に見てバランス調整を行うが、解決策が解読速度や「危機一髪」の調整とは限らない。"},
    {cat:"対戦バランス", no:2, s:"no",
     q:"大会で「ビリヤードプレイヤー」が厳しい。調整の差し戻しを検討してほしい",
     a:"ランク戦では使用率中位・勝率は非常に高いため、差し戻しは検討していない。ただ制圧型ハンターは熟練4人フルPT相手に立ち回りにくいので、改善方法を考えていく。"},
    {cat:"対戦バランス", no:3, s:"no",
     q:"「リッスン」の数値が強すぎない？弱体化される？",
     a:"使用率・勝率は正常範囲。今のところ調整は行わず、経過を観察します。"},
    {cat:"対戦バランス", no:4, s:"think",
     q:"闘牛士を弱体化してほしい（BAN率上位が続いている）",
     a:"闘牛士の弱体化を慎重に検討していきます。"},
    {cat:"対戦バランス", no:5, s:"think",
     q:"弁護士が今の環境から取り残されている。調整してほしい",
     a:"現環境では活躍しにくいため、いくつかの小規模な調整を検討していきます。"},
    {cat:"対戦バランス", no:6, s:"think",
     q:"ランキング上位の魔トカゲでも勝率57%。強化してほしい",
     a:"操作難易度が高く、現環境での強さもやや控えめなため、強化を検討していきます。"},
    {cat:"対戦バランス", no:7, s:"plan",
     q:"昆虫学者の【虫の群れのコード優先度】が低すぎて、新ハンターの移動スキルに減速が効かない",
     a:"この点については今後調整を行っていきます。"},
    {cat:"対戦バランス", no:8, s:"think",
     q:"試合中に味方4人の内在人格を確認できるようにしてほしい",
     a:"両陣営の勝率バランスを総合的に調整する際、こうした情報表示の最適化も検討していきます。"},
    {cat:"対戦バランス", no:9, s:"plan",
     q:"庭師の演繹得点ルールを最適化してほしい（守護でダメージを防いだ加点がほぼない）",
     a:"庭師の演繹得点ルールを最適化していきます。"},

    // ===== アップデート日程 =====
    {cat:"アップデート日程", no:1, s:"info",
     q:"大理寺日誌コラボ第2弾は呪術師・彫刻師・「騎士」？",
     a:"はい！アニメ第15話のネタバレ画面に登場していました。"},
    {cat:"アップデート日程", no:2, s:"info",
     q:"次のCOAのUR衣装について、一文字だけでもヒントがほしい",
     a:"回答：血の女王、弓使い、幻灯師、闘牛士、気象学者、「脱出マスター」。"},
    {cat:"アップデート日程", no:3, s:"date",
     q:"「少女」の衣装予定はいつ？",
     a:"今年の旧正月限定衣装です！", when:"旧正月"},
    {cat:"アップデート日程", no:4, s:"date",
     q:"2027年に日本のコラボ真髄の復刻はある？",
     a:"あります！来年3月の情報番組で公開予定です。", when:"2027年3月の情報番組で公開"},

    // ===== 娯楽モード =====
    {cat:"娯楽モード", no:1, s:"date",
     q:"コピーキャットに新役職が追加される予定は？",
     a:"旧正月ごろにコピーキャットのアップデートがあり、新役職も含まれています。", when:"旧正月ごろ"},

    // ===== 居館 =====
    {cat:"居館", no:1, s:"think",
     q:"期間限定家具の大規模復刻をしてほしい（逃すと1年待ち）",
     a:"家具の復刻ペースについてはしっかり検討していきます。"},

    // ===== その他 =====
    {cat:"その他", no:1, s:"plan",
     q:"登場アニメーションをプロフィールページに表示したい。自由に選べるのはいつ？",
     a:"今後開発を進め、登場アニメーションか特殊待機アニメーションの2択から自由に設定できるようにする予定。"},
    {cat:"その他", no:2, s:"info",
     q:"医師のランプ限定衣装「命を贖う」は今も排出されている？",
     a:"排出されています！今後、出現率も適度に引き上げる予定です。"},
    {cat:"その他", no:3, s:"think",
     q:"ノートの未読の赤点を一括消去したい",
     a:"関連機能を検討中。スキンアイテム系のリソースは、外側のノートの赤点に連動しないようにする予定。"}
  ];

  DATA.forEach(function(d){
    d.id = d.cat + "-" + d.no;
    d.careful = d.s==="think" && d.a.indexOf("慎重")>=0;
  });

  var curCat="すべて", curStatus="すべて", game=false;
  var guesses={};     // id -> 予想したキー
  var done={};        // id -> true
  try{ done = JSON.parse(localStorage.getItem("zd-2026-11-done")||"{}"); }catch(e){ done={}; }
  function saveDone(){ try{ localStorage.setItem("zd-2026-11-done", JSON.stringify(done)); }catch(e){} }

  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}

  // ===== 本気度グラフ =====
  (function(){
    var order=["now","date","plan","think","no","info"], col={now:"#d9485a",date:"#7a5cc4",plan:"#3f9a85",think:"#d08a2e",no:"#8b7a70",info:"#4f7fb8"};
    var cnt={}; DATA.forEach(function(d){cnt[d.s]=(cnt[d.s]||0)+1;});
    var bar="", leg="";
    order.forEach(function(k){ if(!cnt[k]) return;
      bar+='<div style="flex:'+cnt[k]+';background:'+col[k]+'">'+cnt[k]+'</div>';
      leg+='<span><span style="color:'+col[k]+'">■</span> '+STATUS[k]+' '+cnt[k]+'問</span>'; });
    var yes=(cnt.now||0)+(cnt.date||0)+(cnt.plan||0), asks=DATA.length-(cnt.info||0);
    document.getElementById("zd-graph").innerHTML =
      '<h4>今回の回答の内訳 ― 要望'+asks+'件のうち「やる」と明言したのは'+yes+'件（'+Math.round(yes/asks*100)+'%）</h4>'
      +'<div class="zd-bar">'+bar+'</div><div class="zd-bar-legend">'+leg+'</div>';
  })();

  function chip(label, active, onClick){
    var b=document.createElement("button"); b.type="button";
    b.className="zd-chip"+(active?" on":""); b.textContent=label; b.addEventListener("click",onClick); return b;
  }
  function renderFilters(){
    var c=document.getElementById("zd-filter-cat"), s=document.getElementById("zd-filter-status");
    c.innerHTML=""; s.innerHTML="";
    ["すべて"].concat(CATS).forEach(function(cat){
      c.appendChild(chip(cat, curCat===cat, function(){curCat=cat;render();}));
    });
    if(game) return; // 予想モード中は答えがバレるので状態フィルターは隠す
    ["すべて"].concat(Object.keys(STATUS)).forEach(function(k){
      s.appendChild(chip(k==="すべて"?"状態：すべて":STATUS[k], curStatus===k, function(){curStatus=k;render();}));
    });
  }

  function meter(d){
    if(d.s==="info") return "";
    var lv = d.careful ? 1 : LEVEL[d.s], h='<span class="zd-meter">本気度';
    for(var i=1;i<=5;i++) h+='<i class="'+(i<=lv?"on":"")+'"></i>';
    return h+'</span><span class="zd-trans">'+(d.careful?TRANS.careful:TRANS[d.s])+'</span>';
  }

  function item(d){
    var g=guesses[d.id], open = !game || g!==undefined || d.s==="info";
    var cls="zd-qa"+(open?" is-open":"")+(done[d.id]?" is-done":"");
    var h='<div class="'+cls+'" data-id="'+esc(d.id)+'">'
      +'<div class="zd-qrow"><div class="zd-qno"><span><b>Q'+d.no+'</b></span></div>'
      +'<div class="zd-q">'+esc(d.q)+'</div></div>';
    // 予想ボタン
    h+='<div class="zd-guess"><p>運営の回答はどれ？</p>';
    GUESS_KEYS.forEach(function(k){
      h+='<button type="button" class="zd-tagcolor" data-guess="'+k+'" style="color:var(--zd-'+k+')">'+STATUS[k]+'</button>';
    });
    h+='</div>';
    // 回答
    h+='<div class="zd-ans'+(game&&g!==undefined?" pop":"")+'"><span class="zd-alabel">A.</span>'+esc(d.a);
    if(d.list) h+='<ol>'+d.list.map(function(l){return "<li>"+esc(l)+"</li>";}).join("")+'</ol>';
    h+='</div><div class="zd-meta"><span class="zd-tag '+d.s+'">'+STATUS[d.s]+'</span>';
    if(d.when) h+='<span class="zd-when">⏱ '+esc(d.when)+'</span>';
    h+=meter(d);
    if(game && g!==undefined){
      h+= g===d.s ? '<span class="zd-result ok">⭕ 的中！</span>' : '<span class="zd-result ng">❌ 予想：'+STATUS[g]+'</span>';
    } else if(d.s!=="info" && d.s!=="no"){
      h+='<button type="button" class="zd-done'+(done[d.id]?" on":"")+'" data-done="1">'+(done[d.id]?"✔ 実装された":"実装された？")+'</button>';
    }
    return h+'</div></div>';
  }

  function updateScore(){
    var targets=DATA.filter(function(d){return d.s!=="info";});
    var answered=0, hit=0;
    targets.forEach(function(d){ var g=guesses[d.id]; if(g!==undefined){answered++; if(g===d.s) hit++;} });
    document.getElementById("zd-score").textContent=hit;
    document.getElementById("zd-total").textContent=answered;
    document.getElementById("zd-left").textContent= answered<targets.length ? "残り"+(targets.length-answered)+"問" : "全問回答！";
    return {hit:hit, answered:answered, all:targets.length};
  }

  function rank(hit, all){
    var r=hit/all;
    if(r>=0.8) return ["荘園の主","運営の心、完全に読めてます"];
    if(r>=0.6) return ["敏腕記者","座談会の行間が読める人"];
    if(r>=0.4) return ["常連の荘園客","いい線いってる！"];
    return ["新米の招待客","運営の気持ちは奥が深い…"];
  }

  function render(){
    renderFilters();
    document.getElementById("zd-wrap").classList.toggle("zd-game", game);
    document.getElementById("zd-game-btn").classList.toggle("on", game);
    document.getElementById("zd-game-btn").textContent = game ? "🎯 予想モード中（タップで終了）" : "🎯 回答予想モード";
    var html="";
    CATS.forEach(function(cat){
      if(curCat!=="すべて" && curCat!==cat) return;
      var items=DATA.filter(function(d){return d.cat===cat && (game || curStatus==="すべて" || d.s===curStatus);});
      if(!items.length) return;
      html+='<div class="zd-sec">'+esc(cat)+'</div><div class="zd-sheet"><div class="zd-inner">'+items.map(item).join("")+'</div></div>';
    });
    document.getElementById("zd-list").innerHTML = html || '<p class="zd-empty">該当する質問はありません</p>';
    updateScore();
  }

  // クリック処理（まとめて委譲）
  document.getElementById("zd-list").addEventListener("click", function(e){
    var qa=e.target.closest(".zd-qa"); if(!qa) return;
    var id=qa.getAttribute("data-id");
    var gb=e.target.closest("[data-guess]");
    if(gb){
      guesses[id]=gb.getAttribute("data-guess");
      var y=window.scrollY; render(); window.scrollTo(0,y);
      var s=updateScore();
      if(s.answered===s.all) showStamp(s);
      return;
    }
    if(e.target.closest("[data-done]")){
      if(done[id]) delete done[id]; else done[id]=true;
      saveDone(); var y2=window.scrollY; render(); window.scrollTo(0,y2);
    }
  });

  function showStamp(s){
    var r=rank(s.hit,s.all), st=document.getElementById("zd-stamp");
    st.innerHTML='<small>運営の気持ち読み度 '+s.hit+' / '+s.all+'</small><big>'+r[0]+'</big><small>'+r[1]+'</small><br><small style="opacity:.7">（タップで閉じる）</small>';
    st.classList.remove("show"); void st.offsetWidth; st.classList.add("show");
  }
  document.getElementById("zd-stamp").addEventListener("click", function(){ this.classList.remove("show"); });

  document.getElementById("zd-game-btn").addEventListener("click", function(){
    game=!game; curStatus="すべて"; render();
    document.getElementById("zd-tabs").scrollIntoView({behavior:"smooth"});
  });
  document.getElementById("zd-reset").addEventListener("click", function(){ guesses={}; render(); });

  // 要点のキャラ調整 → 該当Q&Aへジャンプ
  document.querySelectorAll("[data-jump]").forEach(function(a){
    a.addEventListener("click", function(e){
      e.preventDefault();
      var id=a.getAttribute("data-jump");
      if(game){ game=false; }
      curCat="すべて"; curStatus="すべて"; render();
      var el=document.querySelector('.zd-qa[data-id="'+id+'"]');
      if(!el) return;
      el.scrollIntoView({behavior:"smooth", block:"center"});
      el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
    });
  });

  // ヘッダー(sticky)の下にタブが止まるようにする
  function tabsTop(){
    var h=document.querySelector("header");
    document.getElementById("zd-tabs").style.top=(h?h.offsetHeight:0)+"px";
  }
  tabsTop(); window.addEventListener("resize", tabsTop);

  render();
})();
