/* ===== 飛ぶ椅子（隠しギミック） =====
   置き方: <div data-isu></div>（CSS は style/isu.css）
   訪問者をつまんで椅子に乗せる（または椅子をタップ）と、縛られて打ち上がる。
   打ち上げに成功すると #koro-secret（隠しゲーム「荘園ころころ」の入口）が出てくる。
   一度出したら localStorage に覚えて、次からは最初から表示する。
   椅子は第五録オリジナルのデザイン（ゲーム内の椅子の絵は使っていない） */
(function () {
  "use strict";

  var UNLOCK_KEY = "daigoroku-korokoro";
  var COUNT_KEY = "daigoroku-isu-count";

  function store(k, v) {
    try {
      if (v === undefined) return localStorage.getItem(k);
      localStorage.setItem(k, v);
    } catch (e) {
      return null;
    }
  }

  var CHAIR =
    '<svg viewBox="0 0 60 100" aria-hidden="true">' +
    '<ellipse class="shadow" cx="30" cy="97.5" rx="20" ry="2.2" fill="#1e1b4b" opacity=".12"/>' +
    '<g class="flame"><path d="M23 92q7 26 14 0z" fill="#f59e0b"/><path d="M26 92q4 15 8 0z" fill="#fff7d6"/></g>' +
    '<rect x="13" y="10" width="5" height="44" rx="2" fill="#7a4a22"/><rect x="42" y="10" width="5" height="44" rx="2" fill="#7a4a22"/>' +
    '<rect x="11" y="6" width="38" height="7" rx="3.5" fill="#94592c"/><rect x="18" y="22" width="24" height="4" rx="2" fill="#94592c"/>' +
    '<rect x="12" y="30" width="7" height="2.4" fill="#6b7280"/><rect x="41" y="30" width="7" height="2.4" fill="#6b7280"/>' +
    '<circle cx="30" cy="9.5" r="1.6" fill="#fbbf24"/>' +
    '<g class="seated">' +
    '<path d="M21 32c-.4 7-1.2 12-2.2 19h22.4c-1-7-1.8-12-2.2-19z" fill="#312e81"/>' +
    '<circle cx="30" cy="25" r="9" fill="#312e81"/>' +
    '<path class="ahoge" d="M29 16.1c1.4-1.7 3.9-2.2 5.8-1.3-1.7.2-3.1 1.1-3.9 2.4z" fill="#312e81"/>' +
    '<ellipse cx="30.4" cy="26.6" rx="5.6" ry="4.9" fill="#fdecd8"/>' +
    '<g class="calm"><ellipse cx="28.3" cy="26.2" rx="1" ry="1.3" fill="#1e1b4b"/><ellipse cx="32.5" cy="26.2" rx="1" ry="1.3" fill="#1e1b4b"/>' +
    '<circle cx="28.6" cy="25.7" r=".3" fill="#fff"/><circle cx="32.8" cy="25.7" r=".3" fill="#fff"/>' +
    '<path d="M25.5 21.5l1.6.8M35.3 21.5l-1.6.8" stroke="#1e1b4b" stroke-width=".7" stroke-linecap="round"/></g>' +
    '<g class="panic" fill="none" stroke="#1e1b4b" stroke-width=".8" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M27.2 25.2l1.6 1-1.6 1M33.6 25.2l-1.6 1 1.6 1"/><path d="M36.2 22.5q1 1.6 0 2.6" stroke="#93c5fd" stroke-width="1"/></g>' +
    '<path class="kick1" d="M26 57l-1 8" stroke="#1e1b4b" stroke-width="2.6" stroke-linecap="round"/>' +
    '<path class="kick2" d="M34 57l1 8" stroke="#1e1b4b" stroke-width="2.6" stroke-linecap="round"/>' +
    '<path d="M12 39h36M12 45h36" stroke="#b45309" stroke-width="1.8" stroke-linecap="round"/>' +
    '<path d="M15 38l1.5 2M44 44l1.5 2" stroke="#7c2d12" stroke-width="1" stroke-linecap="round"/>' +
    "</g>" +
    '<rect x="9" y="36" width="9" height="3.5" rx="1.7" fill="#94592c"/><rect x="42" y="36" width="9" height="3.5" rx="1.7" fill="#94592c"/>' +
    '<rect x="9" y="51" width="42" height="6" rx="2.5" fill="#a5683a"/><rect x="9" y="56" width="42" height="2.4" fill="#4b5563"/>' +
    '<path d="M21 77l-7 13h8zM39 77l7 13h-8z" fill="#b91c1c"/>' +
    '<rect x="21" y="58" width="18" height="32" rx="5" fill="#9ca3af"/><rect x="21" y="64" width="18" height="4" fill="#b91c1c"/>' +
    '<rect x="21" y="80" width="18" height="3" fill="#6b7280"/><rect x="23" y="59" width="3" height="30" rx="1.5" fill="#fff" opacity=".35"/>' +
    '<path d="M24 90h12l-2 4h-8z" fill="#374151"/>' +
    '<circle cx="30" cy="73" r="3.6" fill="#f9fafb" stroke="#374151" stroke-width="1"/>' +
    '<path d="M30 73l2-2" stroke="#e11d48" stroke-width=".9" stroke-linecap="round"/>' +
    "</svg>";

  var VISITOR =
    '<svg viewBox="0 0 40 40" aria-hidden="true">' +
    '<g class="canopy"><path d="M4 -6q16-16 32 0q-4-3-8 0q-4-3-8 0q-4-3-8 0q-4-3-8 0z" fill="#7c3aed"/>' +
    '<path d="M12 -8q8-9 16 0" fill="none" stroke="#c4b5fd" stroke-width="1"/><path d="M5 -6L16 18M35 -6L25 18" stroke="#1e1b4b" stroke-width=".5"/></g>' +
    '<g class="p1"><path d="M18 31l-1.6 5M23 31l2 4.6" fill="none" stroke="#1e1b4b" stroke-width="2.6" stroke-linecap="round"/></g>' +
    '<g class="p2"><path d="M19 31l.6 5.2M22.5 31l-.8 5.2" fill="none" stroke="#1e1b4b" stroke-width="2.6" stroke-linecap="round"/></g>' +
    '<g class="held"><path d="M19.2 31v6.6M22.8 31v6.6" fill="none" stroke="#1e1b4b" stroke-width="2.4" stroke-linecap="round"/></g>' +
    '<path d="M15.5 17.5c-.4 5.5-1.2 9.5-2.6 13.5h16.2c-1.4-4-2.2-8-2-13.5z" fill="#312e81"/>' +
    '<circle cx="21" cy="11.5" r="9" fill="#312e81"/>' +
    '<path d="M20 2.6c1.4-1.7 3.9-2.2 5.8-1.3-1.7.2-3.1 1.1-3.9 2.4z" fill="#312e81"/>' +
    '<ellipse cx="22.6" cy="13" rx="5.4" ry="4.9" fill="#fdecd8"/>' +
    '<g class="norm">' +
    '<ellipse cx="22.4" cy="12.6" rx=".95" ry="1.1" fill="#1e1b4b"/><ellipse cx="25.8" cy="12.6" rx=".95" ry="1.1" fill="#1e1b4b"/>' +
    '<circle cx="22.7" cy="12.2" r=".3" fill="#fff"/><circle cx="26.1" cy="12.2" r=".3" fill="#fff"/>' +
    '<path d="M25.6 21l2.6 5" fill="none" stroke="#1e1b4b" stroke-width="2.4" stroke-linecap="round"/>' +
    '<circle cx="29.6" cy="30.6" r="5.6" fill="#fbbf24" opacity=".3"/><path d="M28.6 26v2" stroke="#1e1b4b" stroke-width="1"/>' +
    '<rect x="26.8" y="28" width="3.6" height="5" rx="1" fill="#f59e0b" stroke="#92400e" stroke-width=".7"/>' +
    '<rect x="28.05" y="29.3" width="1.1" height="2.4" rx=".55" fill="#fff7d6"/></g>' +
    '<g class="held">' +
    '<path d="M21.4 12.8h2M24.8 12.8h2" stroke="#1e1b4b" stroke-width=".9" stroke-linecap="round"/>' +
    '<path d="M26 20.5l.8 7" fill="none" stroke="#1e1b4b" stroke-width="2.2" stroke-linecap="round"/>' +
    '<path d="M16.2 20.5l-.8 7" fill="none" stroke="#1e1b4b" stroke-width="2.2" stroke-linecap="round"/>' +
    '<path d="M26.9 27.5v2" stroke="#1e1b4b" stroke-width="1"/>' +
    '<rect x="25.1" y="29.5" width="3.6" height="5" rx="1" fill="#f59e0b" stroke="#92400e" stroke-width=".7"/>' +
    '<rect x="26.35" y="30.8" width="1.1" height="2.4" rx=".55" fill="#fff7d6"/>' +
    '<path d="M17.5 -3.5q3.5-3 7 0l-1.2 4.8q-2.3 1.2-4.6 0z" fill="#fde2c8" stroke="#1e1b4b" stroke-width=".6"/>' +
    '<path d="M19.4 1.2l.4-2.6M22.4 1.2l-.4-2.6" stroke="#1e1b4b" stroke-width=".5" stroke-linecap="round"/></g>' +
    "</svg>";

  function wait(ms) {
    return new Promise(function (r) {
      setTimeout(r, ms);
    });
  }

  function reveal(animate) {
    var card = document.getElementById("koro-secret");
    if (!card) return;
    card.hidden = false;
    if (animate) {
      card.classList.remove("koro-invite--appear");
      void card.offsetWidth;
      card.classList.add("koro-invite--appear");
    }
  }

  function mount(root) {
    root.classList.add("isu-stage");
    root.innerHTML =
      '<div class="isu-floor"></div>' +
      '<p class="isu-hint">訪問者をつまんで、椅子に座らせてみて…</p>' +
      '<p class="isu-count">飛んだ回数 <b>0</b></p>' +
      '<div class="isu-star"></div>' +
      '<svg class="isu-kira" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0l2.4 7.6L20 10l-7.6 2.4L10 20l-2.4-7.6L0 10l7.6-2.4z" fill="#fbbf24"/></svg>' +
      '<div class="isu-gauge"><i></i></div>' +
      '<div class="isu-bub"></div>' +
      '<div class="isu-chair" role="button" tabindex="0" aria-label="椅子。押すと訪問者が座りに行く">' + CHAIR + "</div>" +
      '<div class="isu-hv" aria-label="荘園の訪問者。つまんで動かせる">' + VISITOR + "</div>";

    var st = root,
      hv = root.querySelector(".isu-hv"),
      hsvg = hv.querySelector("svg"),
      isu = root.querySelector(".isu-chair"),
      gauge = root.querySelector(".isu-gauge"),
      bub = root.querySelector(".isu-bub"),
      star = root.querySelector(".isu-star"),
      kira = root.querySelector(".isu-kira"),
      cntEl = root.querySelector(".isu-count b");
    var busy = false,
      home = 0,
      drag = null,
      ang = 0,
      raf = 0,
      count = +store(COUNT_KEY) || 0;
    cntEl.textContent = count;

    function place() {
      home = Math.round(st.clientWidth * 0.14);
      if (!busy && !drag) hv.style.left = home + "px";
    }
    function seatX() {
      return isu.offsetLeft + isu.offsetWidth / 2 - hv.offsetWidth / 2;
    }
    function near() {
      var a = hv.getBoundingClientRect(),
        b = isu.getBoundingClientRect(),
        cx = a.left + a.width / 2;
      return cx > b.left - 10 && cx < b.right + 10 && a.bottom > b.top + 10 && a.top < b.bottom - 30;
    }
    function pop(el, text) {
      if (text) el.textContent = text;
      el.classList.remove("on");
      void el.offsetWidth;
      el.classList.add("on");
    }
    function puffs(n, spread, dy, delay) {
      var r = isu.getBoundingClientRect(),
        s = st.getBoundingClientRect(),
        x = r.left - s.left + r.width / 2,
        y = s.bottom - r.bottom;
      for (var i = 0; i < n; i++) {
        var p = document.createElement("i");
        p.className = "isu-puff";
        p.style.left = x - 13 + (Math.random() * 24 - 12) + "px";
        p.style.bottom = y - 8 + "px";
        p.style.setProperty("--dx", Math.random() * spread - spread / 2 + "px");
        p.style.setProperty("--dy", dy + Math.random() * 20 + "px");
        p.style.animationDelay = i * delay + "ms";
        st.appendChild(p);
        setTimeout(p.remove.bind(p), 1400 + i * delay);
      }
    }
    function sky(ms) {
      var end = Date.now() + ms;
      (function tick() {
        if (Date.now() > end) return;
        var c = document.createElement("i");
        c.className = Math.random() < 0.35 ? "isu-cloud" : "isu-line";
        c.style.left = Math.random() * 95 + "%";
        if (c.className === "isu-cloud") {
          c.style.animationDuration = 0.7 + Math.random() * 0.5 + "s";
          c.style.scale = String(0.6 + Math.random() * 0.7);
        }
        st.appendChild(c);
        setTimeout(c.remove.bind(c), 1400);
        setTimeout(tick, 90);
      })();
    }

    function walkTo() {
      busy = true;
      var from = hv.offsetLeft,
        to = seatX(),
        t = Math.max(0.4, Math.abs(to - from) / 260);
      hv.classList.add("walk");
      hsvg.style.transform = to < from ? "scaleX(-1)" : "";
      hv.style.transitionDuration = t + "s";
      hv.style.left = to + "px";
      wait(t * 1000).then(function () {
        hv.classList.remove("walk");
        hv.style.transitionDuration = "";
        hsvg.style.transform = "";
        tie();
      });
    }

    function tie() {
      busy = true;
      var H, up, trail;
      hv.classList.add("gone");
      isu.classList.add("tied", "s1");
      bub.textContent = "え、ちょっと待って…";
      bub.classList.add("on");
      gauge.classList.add("on");
      wait(1500)
        .then(function () {
          isu.classList.replace("s1", "s2");
          bub.textContent = "う、浮いてる…！";
          return wait(950);
        })
        .then(function () {
          bub.classList.remove("on");
          gauge.classList.remove("on");
          isu.classList.remove("s2");
          H = st.clientHeight;
          up = Math.max(30, H * 0.72 - isu.offsetHeight);
          isu.classList.add("lit", "lift");
          puffs(10, 140, -10, 30);
          isu.style.transform = "translateY(" + -up + "px)";
          pop(star, "ぴゅーん！");
          return wait(500);
        })
        .then(function () {
          st.classList.add("flying");
          isu.classList.remove("lift");
          isu.classList.add("cruise");
          sky(2400);
          trail = setInterval(function () {
            puffs(2, 30, -160, 0);
          }, 160);
          return wait(2400);
        })
        .then(function () {
          clearInterval(trail);
          isu.classList.remove("cruise");
          isu.classList.add("away");
          isu.style.transform = "translateY(" + (-up - H * 0.7) + "px) scale(.15)";
          return wait(800);
        })
        .then(function () {
          var r = isu.getBoundingClientRect(),
            s = st.getBoundingClientRect();
          kira.style.left = r.left - s.left + r.width / 2 - 11 + "px";
          kira.style.top = "6%";
          pop(kira);
          pop(star, "キラーン");
          count++;
          cntEl.textContent = count;
          store(COUNT_KEY, count);
          return wait(900);
        })
        .then(function () {
          isu.classList.remove("away", "lit", "tied");
          isu.classList.add("hide");
          isu.style.transform = "";
          st.classList.remove("flying");
          /* 隠しゲームの入口が出てくる */
          var first = store(UNLOCK_KEY) !== "1";
          store(UNLOCK_KEY, "1");
          reveal(true);
          if (first) pop(star, "…なにか落ちてきた？");
          return wait(500);
        })
        .then(function () {
          hv.style.left = home + "px";
          hv.style.bottom = "";
          hv.classList.remove("gone");
          hv.classList.add("para");
          return wait(2650);
        })
        .then(function () {
          hv.classList.remove("para");
          isu.classList.add("back");
          isu.classList.remove("hide");
          return wait(650);
        })
        .then(function () {
          isu.classList.remove("back");
          busy = false;
        });
    }

    /* つまむ（猫の首ねっこ方式）：フードの先をつまんで、体はぶら下がって揺れる */
    function swing() {
      if (!drag) return;
      drag.v *= 0.86;
      var target = Math.max(-28, Math.min(28, -drag.v * 2.2));
      ang += (target - ang) * 0.18;
      hsvg.style.transform = "rotate(" + ang.toFixed(2) + "deg) scaleY(1.05)";
      raf = requestAnimationFrame(swing);
    }
    function moveTo(e) {
      var r = st.getBoundingClientRect(),
        w = hv.offsetWidth;
      var x = Math.min(Math.max(e.clientX - r.left - w / 2, -w * 0.3), r.width - w * 0.7);
      var top = Math.min(Math.max(e.clientY - r.top - 2, -4), r.height * 0.82 - w);
      if (drag.lx !== null) drag.v += e.clientX - drag.lx;
      drag.lx = e.clientX;
      hv.style.left = x + "px";
      hv.style.bottom = r.height - top - w + "px";
    }
    hv.addEventListener("pointerdown", function (e) {
      if (busy) return;
      e.preventDefault();
      hv.setPointerCapture(e.pointerId);
      drag = { v: 0, lx: null };
      hv.classList.add("drag");
      moveTo(e);
      ang = 0;
      raf = requestAnimationFrame(swing);
    });
    hv.addEventListener("pointermove", function (e) {
      if (drag) moveTo(e);
    });
    function release() {
      if (!drag) return;
      drag = null;
      cancelAnimationFrame(raf);
      hv.classList.remove("drag");
      hsvg.style.transform = "";
      if (near()) {
        hv.style.left = seatX() + "px";
        hv.style.bottom = "";
        tie();
      } else {
        hv.style.bottom = "";
      }
    }
    hv.addEventListener("pointerup", release);
    hv.addEventListener("pointercancel", release);

    function start() {
      if (!busy && !drag) walkTo();
    }
    isu.addEventListener("click", start);
    isu.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        start();
      }
    });

    place();
    window.addEventListener("resize", place);
  }

  function init() {
    if (store(UNLOCK_KEY) === "1") reveal(false);
    var els = document.querySelectorAll("[data-isu]");
    for (var i = 0; i < els.length; i++) mount(els[i]);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
