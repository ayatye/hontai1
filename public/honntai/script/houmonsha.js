/* ===== 荘園の訪問者（第五録の看板キャラ）を、サイトのあちこちに置く =====
   読み込み：footer.js が自動で読み込む（footer.js のある全ページで動く）。404.html は直接読み込む。
   CSS はこのファイルの中に入っている。

   ・<span data-houmonsha="ポーズ"></span> を書くと、その場所に訪問者が出る
       ポーズ: tatu（立つ）/ kakageru（ランタンを掲げる）/ sasu（指さし）/ yorokobu（喜ぶ）
               mayoi（迷子）/ keeki（ケーキを持つ）/ nozoku（のぞく）
     あとから JS で追加した要素も自動で描く（MutationObserver）
   ・自動で付くもの
       右下の「上へ戻る」ボタン（少しスクロールすると出る）
       コメント投稿のあと、訪問者が跳ねて喜ぶ（minna.js が "houmonsha:yorokobu" を投げる）
       最新情報（saisinn.html）のいちばん上の記事に、ランタンで照らした NEW
       座談会まとめの「強化・弱体化まとめ」の見出しの横で指さし */
(function () {
  "use strict";
  if (window.HOUMONSHA) return;

  /* ---------- 絵（viewBox 0 0 40 40、口なし） ---------- */
  var NAVY = "#312e81",
    INK = "#1e1b4b",
    SKIN = "#fdecd8";

  function lantern(x, y, big) {
    return (
      '<circle cx="' + (x + 1) + '" cy="' + (y + 4.6) + '" r="' + (big ? 7 : 5.6) + '" fill="#fbbf24" opacity=".3"/>' +
      '<path d="M' + x + " " + y + 'v2" stroke="' + INK + '" stroke-width="1"/>' +
      '<rect x="' + (x - 1.8) + '" y="' + (y + 2) + '" width="3.6" height="5" rx="1" fill="#f59e0b" stroke="#92400e" stroke-width=".7"/>' +
      '<rect x="' + (x - 0.55) + '" y="' + (y + 3.3) + '" width="1.1" height="2.4" rx=".55" fill="#fff7d6"/>'
    );
  }
  function arm(d) {
    return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linecap="round"/>';
  }
  function hand(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="1.5" fill="' + SKIN + '" stroke="' + INK + '" stroke-width=".7"/>';
  }
  function eyes(kind) {
    if (kind === "happy")
      return '<path d="M21.3 13.2q1.1-1.3 2.2 0M24.7 13.2q1.1-1.3 2.2 0" fill="none" stroke="' + INK + '" stroke-width=".9" stroke-linecap="round"/>';
    var dy = kind === "down" ? 1 : kind === "up" ? -0.6 : 0;
    return (
      '<ellipse cx="22.4" cy="' + (12.6 + dy) + '" rx=".95" ry="1.1" fill="' + INK + '"/>' +
      '<ellipse cx="25.8" cy="' + (12.6 + dy) + '" rx=".95" ry="1.1" fill="' + INK + '"/>' +
      '<circle cx="22.7" cy="' + (12.2 + dy) + '" r=".3" fill="#fff"/><circle cx="26.1" cy="' + (12.2 + dy) + '" r=".3" fill="#fff"/>'
    );
  }
  function body(legs, eyeKind) {
    return (
      '<path d="' + (legs || "M18.6 31l-.6 5.2M22.6 31l.6 5.2") + '" fill="none" stroke="' + INK + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M15.5 17.5c-.4 5.5-1.2 9.5-2.6 13.5h16.2c-1.4-4-2.2-8-2-13.5z" fill="' + NAVY + '"/>' +
      '<circle cx="21" cy="11.5" r="9" fill="' + NAVY + '"/>' +
      '<path d="M20 2.6c1.4-1.7 3.9-2.2 5.8-1.3-1.7.2-3.1 1.1-3.9 2.4z" fill="' + NAVY + '"/>' +
      '<ellipse cx="22.6" cy="13" rx="5.4" ry="4.9" fill="' + SKIN + '"/>' +
      eyes(eyeKind) +
      '<path d="M20.6 19.2l1.4-1.4 1.4 1.4-1.4 1.4z" fill="#fbbf24"/>'
    );
  }

  var POSES = {
    tatu: function () {
      return body() + arm("M25.6 21l2.6 5") + lantern(28.6, 26);
    },
    kakageru: function () {
      return body(null, "up") + arm("M25.5 20.5l3.6-7.4") + lantern(29.6, 11, true) + hand(29.2, 12.8);
    },
    sasu: function () {
      return (
        lantern(15, 26.6) + arm("M16.3 20.5l-1.2 6") + body() + arm("M25.8 20.8l7.4 2.8") + hand(34, 23.9)
      );
    },
    yorokobu: function () {
      return (
        body("M18.4 31l-2.2 4.4M22.8 31l2.2 4.4", "happy") +
        arm("M16.2 19.5l-3.6-5.6") + hand(12.2, 13.4) + arm("M25.8 19.5l3.6-5.6") + hand(29.8, 13.4) +
        '<path d="M7 7l1 2 2 1-2 1-1 2-1-2-2-1 2-1zM33 4l.8 1.6 1.6.8-1.6.8-.8 1.6-.8-1.6-1.6-.8 1.6-.8z" fill="#fbbf24"/>'
      );
    },
    mayoi: function () {
      return (
        body(null, "down") + arm("M25.6 21l1.2 6.6") + lantern(27, 27.6) +
        '<path d="M29.6 9.4q1.4 2 0 3.2-1.4-1.2 0-3.2z" fill="#93c5fd"/>' +
        '<text x="31" y="5" font-size="7" font-weight="700" fill="#7c3aed" font-family="sans-serif">?</text>'
      );
    },
    keeki: function () {
      return (
        body() +
        '<ellipse cx="21" cy="28.6" rx="6.4" ry="1.4" fill="#e5e7eb"/>' +
        '<rect x="16.4" y="22.6" width="9.2" height="6" rx="1.2" fill="#fffdf6"/>' +
        '<path d="M16.4 24.4q1.15 1.4 2.3 0t2.3 0 2.3 0 2.3 0V23.8a1.2 1.2 0 0 0-1.2-1.2h-6.8a1.2 1.2 0 0 0-1.2 1.2z" fill="#f9a8d4"/>' +
        '<circle cx="19" cy="26.6" r=".7" fill="#e11d48"/><circle cx="23" cy="26.6" r=".7" fill="#e11d48"/>' +
        '<rect x="20.5" y="19.4" width="1" height="3.2" fill="#a78bfa"/>' +
        '<path d="M21 17.4c.9 1 .9 1.6 0 2.2-.9-.6-.9-1.2 0-2.2z" fill="#f97316"/>' +
        arm("M16.2 20.6l.6 5") + arm("M25.8 20.6l-.6 5") + hand(16.9, 26) + hand(25.1, 26)
      );
    },
    nozoku: function () {
      return (
        '<g transform="translate(0 8)">' +
        '<circle cx="20" cy="12" r="9" fill="' + NAVY + '"/>' +
        '<path d="M19 3.1c1.4-1.7 3.9-2.2 5.8-1.3-1.7.2-3.1 1.1-3.9 2.4z" fill="' + NAVY + '"/>' +
        '<ellipse cx="20" cy="13.4" rx="5.6" ry="4.8" fill="' + SKIN + '"/>' +
        '<ellipse cx="18" cy="12.6" rx=".95" ry="1.1" fill="' + INK + '"/><ellipse cx="22" cy="12.6" rx=".95" ry="1.1" fill="' + INK + '"/>' +
        '<circle cx="18.3" cy="12.2" r=".3" fill="#fff"/><circle cx="22.3" cy="12.2" r=".3" fill="#fff"/>' +
        hand(11.6, 19.2) + hand(28.4, 19.2) +
        "</g>"
      );
    },
  };
  var LABELS = {
    tatu: "ランタンを持った荘園の訪問者",
    kakageru: "ランタンを掲げる荘園の訪問者",
    sasu: "指さす荘園の訪問者",
    yorokobu: "喜ぶ荘園の訪問者",
    mayoi: "迷子の荘園の訪問者",
    keeki: "ケーキを持った荘園の訪問者",
    nozoku: "のぞく荘園の訪問者",
  };

  function svg(pose) {
    var f = POSES[pose] || POSES.tatu;
    return '<svg class="hm-svg hm-svg--' + pose + '" viewBox="0 0 40 40" aria-hidden="true" focusable="false">' + f() + "</svg>";
  }

  /* ---------- CSS ---------- */
  var css =
    "[data-houmonsha]{display:inline-block;width:56px;height:56px;vertical-align:middle;line-height:0}" +
    "[data-houmonsha] .hm-svg,.hm-svg{width:100%;height:100%;display:block;overflow:visible}" +
    "@keyframes hm-bob{50%{transform:translateY(-2px)}}" +
    "@keyframes hm-jump{0%,100%{transform:translateY(0)}35%{transform:translateY(-14px) scale(1.04,.96)}60%{transform:translateY(0) scale(1.08,.9)}75%{transform:translateY(-4px)}}" +
    "@keyframes hm-glow{50%{box-shadow:0 0 0 4px rgba(251,191,36,.25),0 0 18px rgba(251,191,36,.55)}}" +
    /* 上へ戻る */
    ".hm-top{position:fixed;right:14px;bottom:14px;z-index:9000;width:62px;height:70px;padding:0;border:0;background:none;cursor:pointer;" +
    "opacity:0;transform:translateY(16px);pointer-events:none;transition:opacity .25s,transform .25s;-webkit-tap-highlight-color:transparent}" +
    ".hm-top.on{opacity:1;transform:none;pointer-events:auto}" +
    ".hm-top .hm-svg{width:58px;height:58px;margin:auto;animation:hm-bob 2.4s ease-in-out infinite;filter:drop-shadow(0 4px 6px rgba(30,27,75,.25))}" +
    ".hm-top__label{display:block;margin:-4px auto 0;width:max-content;padding:1px 8px;border-radius:99px;background:#7c3aed;color:#fff;font-size:11px;font-weight:700;line-height:1.6}" +
    ".hm-top:hover .hm-svg{animation:hm-jump .6s ease}" +
    ".hm-top.jump .hm-svg{animation:hm-jump .5s ease}" +
    ".hm-top:focus-visible{outline:3px solid #fbbf24;outline-offset:2px;border-radius:12px}" +
    /* コメント：空のとき */
    ".hm-empty{display:flex;flex-direction:column;align-items:center;gap:2px;padding:14px 0 10px;text-align:center}" +
    ".hm-empty [data-houmonsha]{width:84px;height:60px;overflow:hidden}" +
    ".hm-empty .hm-empty__line{width:120px;height:2px;border-radius:2px;background:#ddd6fe;margin-top:-6px}" +
    ".hm-empty p{margin:8px 0 0;color:#6b5f86}" +
    /* コメント：投稿後に喜ぶ */
    ".hm-cheer{position:absolute;z-index:9001;width:64px;height:64px;pointer-events:none;animation:hm-cheer 1.9s ease forwards}" +
    ".hm-cheer .hm-svg{animation:hm-jump .5s ease 2}" +
    ".hm-cheer__bub{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);white-space:nowrap;background:#fff;color:#1e1b4b;font-size:13px;font-weight:700;padding:4px 10px;border-radius:12px;box-shadow:0 3px 10px rgba(30,27,75,.18)}" +
    "@keyframes hm-cheer{0%{opacity:0;transform:translateY(10px)}12%{opacity:1;transform:none}85%{opacity:1}100%{opacity:0}}" +
    /* 最新情報の NEW */
    ".hm-new{display:inline-flex;align-items:flex-end;gap:0;margin-left:8px;vertical-align:middle}" +
    ".hm-new [data-houmonsha]{width:40px;height:40px}" +
    ".hm-new b{display:inline-block;margin:0 0 6px -6px;padding:1px 9px;border-radius:99px;background:#fbbf24;color:#1e1b4b;font-size:12px;letter-spacing:.06em;line-height:1.6;animation:hm-glow 2.2s ease-in-out infinite}" +
    /* 座談会の指さし */
    ".hm-point{display:inline-block;width:44px;height:44px;vertical-align:middle;margin-left:6px}" +
    ".hm-point .hm-svg{animation:hm-bob 1.6s ease-in-out infinite}" +
    "@media (prefers-reduced-motion:reduce){.hm-svg,.hm-new b,.hm-cheer{animation:none!important}}" +
    "@media print{.hm-top{display:none}}";
  var st = document.createElement("style");
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  /* ---------- data-houmonsha を描く ---------- */
  function paint(el) {
    if (el.getAttribute("data-hm-done")) return;
    var pose = el.getAttribute("data-houmonsha") || "tatu";
    el.innerHTML = svg(pose);
    el.setAttribute("data-hm-done", "1");
    if (!el.hasAttribute("aria-label") && !el.closest("a,button")) {
      el.setAttribute("role", "img");
      el.setAttribute("aria-label", LABELS[pose] || LABELS.tatu);
    }
  }
  function paintAll(root) {
    var list = (root || document).querySelectorAll("[data-houmonsha]:not([data-hm-done])");
    for (var i = 0; i < list.length; i++) paint(list[i]);
  }

  window.HOUMONSHA = { svg: svg, paint: paintAll };

  /* ---------- 上へ戻るボタン ---------- */
  function topButton() {
    if (document.querySelector(".hm-top")) return;
    var b = document.createElement("button");
    b.type = "button";
    b.className = "hm-top";
    b.setAttribute("aria-label", "ページの上へ戻る");
    b.innerHTML = svg("kakageru") + '<span class="hm-top__label">上へ</span>';
    document.body.appendChild(b);
    var ticking = false;
    function check() {
      ticking = false;
      b.classList.toggle("on", window.scrollY > 500);
    }
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(check);
        }
      },
      { passive: true }
    );
    check();
    b.addEventListener("click", function () {
      b.classList.remove("jump");
      void b.offsetWidth;
      b.classList.add("jump");
      setTimeout(function () {
        var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }, 220);
    });
  }

  /* ---------- コメント投稿で喜ぶ ---------- */
  document.addEventListener("houmonsha:yorokobu", function () {
    var btn = document.querySelector('#comment-form button[type="submit"]');
    if (!btn) return;
    var r = btn.getBoundingClientRect();
    var c = document.createElement("div");
    c.className = "hm-cheer";
    c.innerHTML = svg("yorokobu") + '<span class="hm-cheer__bub">ありがとう！</span>';
    c.style.left = r.left + scrollX - 70 + "px";
    c.style.top = r.top + scrollY + r.height - 64 + "px";
    document.body.appendChild(c);
    setTimeout(function () {
      c.remove();
    }, 2000);
  });

  /* ---------- 最新情報：いちばん上の記事に NEW ---------- */
  function saisinnNew() {
    var h = document.querySelector("#updates-container .update-item h3");
    if (!h || h.querySelector(".hm-new")) return;
    var s = document.createElement("span");
    s.className = "hm-new";
    s.innerHTML = '<span data-houmonsha="kakageru" aria-hidden="true"></span><b>NEW</b>';
    h.appendChild(s);
  }

  /* ---------- 座談会：強化・弱体化まとめの見出しで指さし ---------- */
  function zadankaiPoint() {
    var h = document.querySelector(".zd-point.chara h3");
    if (!h || h.querySelector(".hm-point")) return;
    var s = document.createElement("span");
    s.className = "hm-point";
    s.setAttribute("data-houmonsha", "sasu");
    s.setAttribute("aria-hidden", "true");
    h.appendChild(s);
  }

  function init() {
    saisinnNew();
    zadankaiPoint();
    paintAll();
    if (!document.body.hasAttribute("data-hm-notop")) topButton();
    if (window.MutationObserver) {
      new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          if (muts[i].addedNodes.length) {
            paintAll();
            return;
          }
        }
      }).observe(document.body, { childList: true, subtree: true });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
