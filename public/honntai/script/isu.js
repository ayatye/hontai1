/* ===== 飛ぶ椅子（隠しギミック） =====
   置き方: <div data-isu data-isu-anchor="#comment-section"></div>（CSS は style/isu.css）
   広い画面ではコメント欄の左に訪問者・右に椅子。狭い画面ではこの div がコメント欄の下の余白になり、その左右に置く。
   訪問者はつまんでページ内のどこへでも動かせる（離すと少し落ちる）。
   椅子に乗せる（または椅子をタップ）と縛られて打ち上がり、画面が暗くなって
   隠しゲーム「荘園ころころ」(GOAL) へ移動する。 */
(function () {
  "use strict";

  var GOAL = "/honntai/asobi/korokoro.html";

  /* 椅子：木の枠に赤いクッション、両わきにロケット花火 */
  var CHAIR =
    '<svg viewBox="0 0 64 100" aria-hidden="true">' +
    '<ellipse class="shadow" cx="32" cy="97.5" rx="24" ry="2.4" fill="#1e1b4b" opacity=".14"/>' +
    /* 炎（打ち上げ時） */
    '<g class="flame"><path d="M3 86q4.5 20 9 0z" fill="#f59e0b"/><path d="M5 86q2.5 11 5 0z" fill="#fff7d6"/>' +
    '<path d="M52 86q4.5 20 9 0z" fill="#f59e0b"/><path d="M54 86q2.5 11 5 0z" fill="#fff7d6"/></g>' +
    /* ロケット（左右） */
    '<g class="rocket"><path d="M2.5 50L7.5 38 12.5 50z" fill="#c0273d"/><rect x="2.5" y="50" width="10" height="34" rx="2" fill="#c0273d"/>' +
    '<rect x="2.5" y="58" width="10" height="3.4" fill="#4c4f9e"/><rect x="2.5" y="68" width="10" height="3.4" fill="#4c4f9e"/>' +
    '<rect x="4" y="51" width="2" height="31" rx="1" fill="#fff" opacity=".25"/><path d="M3.5 84h8l-1 3h-6z" fill="#374151"/></g>' +
    '<g class="rocket"><path d="M51.5 50L56.5 38 61.5 50z" fill="#c0273d"/><rect x="51.5" y="50" width="10" height="34" rx="2" fill="#c0273d"/>' +
    '<rect x="51.5" y="58" width="10" height="3.4" fill="#4c4f9e"/><rect x="51.5" y="68" width="10" height="3.4" fill="#4c4f9e"/>' +
    '<rect x="53" y="51" width="2" height="31" rx="1" fill="#fff" opacity=".25"/><path d="M52.5 84h8l-1 3h-6z" fill="#374151"/></g>' +
    /* 背もたれ */
    '<path d="M15 56V12q0-6 6-7h22q6 1 6 7v44z" fill="#c98b4b" stroke="#8a5a2b" stroke-width="1"/>' +
    '<rect x="19" y="10" width="26" height="22" rx="4" fill="#b3263a"/>' +
    '<rect x="19" y="34" width="26" height="18" rx="4" fill="#b3263a"/>' +
    '<path d="M19 17l13 8 13-8M19 25l13-8 13 8M19 41l13 6 13-6" fill="none" stroke="#8f1d2e" stroke-width=".7"/>' +
    '<g fill="#e8a0aa"><circle cx="32" cy="21" r=".9"/><circle cx="25" cy="17" r=".8"/><circle cx="39" cy="17" r=".8"/><circle cx="32" cy="43.5" r=".9"/></g>' +
    /* 座った訪問者 */
    '<g class="seated">' +
    '<path d="M23 33c-.4 7-1.2 12-2.2 19h22.4c-1-7-1.8-12-2.2-19z" fill="#312e81"/>' +
    '<circle cx="32" cy="26" r="9" fill="#312e81"/>' +
    '<path class="ahoge" d="M31 17.1c1.4-1.7 3.9-2.2 5.8-1.3-1.7.2-3.1 1.1-3.9 2.4z" fill="#312e81"/>' +
    '<ellipse cx="32.4" cy="27.6" rx="5.6" ry="4.9" fill="#fdecd8"/>' +
    '<g class="calm"><ellipse cx="30.3" cy="27.2" rx="1" ry="1.3" fill="#1e1b4b"/><ellipse cx="34.5" cy="27.2" rx="1" ry="1.3" fill="#1e1b4b"/>' +
    '<circle cx="30.6" cy="26.7" r=".3" fill="#fff"/><circle cx="34.8" cy="26.7" r=".3" fill="#fff"/>' +
    '<path d="M27.5 22.5l1.6.8M37.3 22.5l-1.6.8" stroke="#1e1b4b" stroke-width=".7" stroke-linecap="round"/></g>' +
    '<g class="panic" fill="none" stroke="#1e1b4b" stroke-width=".8" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M29.2 26.2l1.6 1-1.6 1M35.6 26.2l-1.6 1 1.6 1"/><path d="M38.2 23.5q1 1.6 0 2.6" stroke="#93c5fd" stroke-width="1"/></g>' +
    '<path class="kick1" d="M28 60l-1 9" stroke="#1e1b4b" stroke-width="2.6" stroke-linecap="round"/>' +
    '<path class="kick2" d="M36 60l1 9" stroke="#1e1b4b" stroke-width="2.6" stroke-linecap="round"/>' +
    /* ロープ */
    '<path d="M14 39q18 4 36 0M14 45q18 -4 36 0M15 42q17 3 34 0" fill="none" stroke="#3b3566" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M46 40q4 2 1 6" fill="none" stroke="#3b3566" stroke-width="1.6" stroke-linecap="round"/>' +
    "</g>" +
    /* ひじかけ・座面・脚 */
    '<rect x="10" y="42" width="7" height="16" rx="3" fill="#c98b4b" stroke="#8a5a2b" stroke-width=".8"/>' +
    '<rect x="47" y="42" width="7" height="16" rx="3" fill="#c98b4b" stroke="#8a5a2b" stroke-width=".8"/>' +
    '<rect x="9" y="40" width="9" height="4" rx="2" fill="#b3263a"/><rect x="46" y="40" width="9" height="4" rx="2" fill="#b3263a"/>' +
    '<rect x="11" y="55" width="42" height="9" rx="3.5" fill="#b3263a"/>' +
    '<rect x="11" y="62" width="42" height="4" rx="1.5" fill="#c98b4b" stroke="#8a5a2b" stroke-width=".8"/>' +
    '<path d="M14 66q-1 14 2 26M50 66q1 14-2 26" fill="none" stroke="#a86f38" stroke-width="3.6" stroke-linecap="round"/>' +
    '<path d="M16 80h32" stroke="#a86f38" stroke-width="2"/>' +
    "</svg>";

  var VISITOR =
    '<svg viewBox="0 0 40 40" aria-hidden="true">' +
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

  function mount(strip) {
    strip.classList.add("isu-strip");
    var anchor = document.querySelector(strip.getAttribute("data-isu-anchor") || "#comment-section");

    /* 椅子・ゲージ・ふきだし・訪問者は body 直下（座標はページ基準）。
       広い画面ではコメント欄の左右、狭い画面では strip（コメント欄の下の余白）に置く */
    var layer = document.createElement("div");
    layer.className = "isu-layer";
    layer.innerHTML =
      '<div class="isu-chair" role="button" tabindex="0" aria-label="椅子。押すと訪問者が座りに行く">' + CHAIR + "</div>" +
      '<div class="isu-gauge"><i></i></div><div class="isu-bub"></div>';
    document.body.appendChild(layer);

    var hv = document.createElement("div");
    hv.className = "isu-hv";
    hv.setAttribute("aria-label", "荘園の訪問者。つまんで動かせる");
    hv.innerHTML = VISITOR;
    document.body.appendChild(hv);

    var hsvg = hv.querySelector("svg"),
      isu = layer.querySelector(".isu-chair"),
      gauge = layer.querySelector(".isu-gauge"),
      bub = layer.querySelector(".isu-bub");
    var busy = false,
      moved = false,
      drag = null,
      ang = 0,
      raf = 0,
      wide = true;

    function pageBox(el) {
      var r = el.getBoundingClientRect();
      return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height };
    }
    function put(el, x, y) {
      el.style.left = Math.round(x) + "px";
      el.style.top = Math.round(y) + "px";
    }
    var home = { x: 0, y: 0 };
    function layout() {
      if (busy) return;
      var docW = document.documentElement.clientWidth,
        cw = isu.offsetWidth,
        ch = isu.offsetHeight,
        vw = hv.offsetWidth;
      var a = anchor ? pageBox(anchor) : null;
      wide = !!a && a.x >= vw + 28 && docW - (a.x + a.w) >= cw + 28;
      strip.classList.toggle("isu-strip--narrow", !wide);
      var cx, base;
      if (wide) {
        base = a.y + a.h; /* コメント欄の下端にそろえる */
        cx = Math.min(a.x + a.w + 18, docW - cw - 8);
        home = { x: Math.max(8, a.x - vw - 18), y: base - vw };
      } else {
        var s = pageBox(strip);
        base = s.y + s.h - 4;
        cx = s.x + s.w - cw - Math.max(8, s.w * 0.02);
        home = { x: s.x + Math.max(8, s.w * 0.02), y: base - vw };
      }
      put(isu, cx, base - ch);
      put(gauge, cx, base - ch - 16);
      gauge.style.width = cw + "px";
      put(bub, cx - 8, base - ch * 0.72);
      if (!drag && !moved) put(hv, home.x, home.y);
    }
    function seatPos() {
      var c = pageBox(isu);
      return { x: c.x + c.w / 2 - hv.offsetWidth / 2, y: c.y + c.h * 0.12 };
    }
    function near() {
      var a = hv.getBoundingClientRect(),
        b = isu.getBoundingClientRect(),
        cx = a.left + a.width / 2,
        cy = a.top + a.height / 2;
      return cx > b.left - 16 && cx < b.right + 16 && cy > b.top - 30 && cy < b.bottom;
    }
    function puffs(n, spread, dy, delay) {
      var c = pageBox(isu);
      for (var i = 0; i < n; i++) {
        var p = document.createElement("i");
        p.className = "isu-puff";
        p.style.left = c.x + (i % 2 ? c.w * 0.9 : c.w * 0.1) - 12 + (Math.random() * 16 - 8) + "px";
        p.style.top = c.y + c.h * 0.86 + "px";
        p.style.setProperty("--dx", Math.random() * spread - spread / 2 + "px");
        p.style.setProperty("--dy", dy + Math.random() * 20 + "px");
        p.style.animationDelay = i * delay + "ms";
        document.body.appendChild(p);
        setTimeout(p.remove.bind(p), 1400 + i * delay);
      }
    }

    function goTo() {
      busy = true;
      var s = seatPos();
      hv.classList.add("hop");
      put(hv, s.x, s.y);
      wait(700).then(function () {
        hv.classList.remove("hop");
        tie();
      });
    }

    function tie() {
      busy = true;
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
          isu.classList.add("lit");
          puffs(12, 140, -10, 25);
          /* 画面の上の外まで飛んでいく */
          var top = isu.getBoundingClientRect().top;
          isu.classList.add("fly");
          isu.style.transform = "translateY(" + -(top + isu.offsetHeight + 120) + "px)";
          var trail = setInterval(function () {
            puffs(2, 30, 60, 0);
          }, 120);
          return wait(1700).then(function () {
            clearInterval(trail);
          });
        })
        .then(function () {
          /* 暗転して隠しゲームへ */
          var fade = document.createElement("div");
          fade.className = "isu-fade";
          fade.innerHTML = "<p>…荘園の外へ飛ばされた</p>";
          document.body.appendChild(fade);
          void fade.offsetWidth;
          fade.classList.add("on");
          return wait(1900);
        })
        .then(function () {
          location.href = GOAL;
        });
    }

    /* つまむ（猫の首ねっこ方式） */
    function swing() {
      if (!drag) return;
      drag.v *= 0.86;
      var target = Math.max(-28, Math.min(28, -drag.v * 2.2));
      ang += (target - ang) * 0.18;
      hsvg.style.transform = "rotate(" + ang.toFixed(2) + "deg) scaleY(1.05)";
      raf = requestAnimationFrame(swing);
    }
    function moveTo(e) {
      var w = hv.offsetWidth;
      var x = Math.min(Math.max(e.pageX - w / 2, scrollX), scrollX + document.documentElement.clientWidth - w);
      if (drag.lx !== null) drag.v += e.clientX - drag.lx;
      drag.lx = e.clientX;
      put(hv, x, e.pageY - 2);
    }
    hv.addEventListener("pointerdown", function (e) {
      if (busy) return;
      e.preventDefault();
      hv.setPointerCapture(e.pointerId);
      hv.classList.remove("fall", "land");
      drag = { v: 0, lx: null };
      moved = true;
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
        var s = seatPos();
        put(hv, s.x, s.y);
        tie();
        return;
      }
      /* 手をはなすと少し落ちて、着地でぽよん */
      var y = parseFloat(hv.style.top) || 0;
      hv.classList.add("fall");
      void hv.offsetWidth;
      hv.style.top = y + 46 + "px";
      wait(330).then(function () {
        hv.classList.remove("fall");
        hv.classList.add("land");
        return wait(380);
      }).then(function () {
        hv.classList.remove("land");
      });
    }
    hv.addEventListener("pointerup", release);
    hv.addEventListener("pointercancel", release);

    function start() {
      if (!busy && !drag) goTo();
    }
    isu.addEventListener("click", start);
    isu.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        start();
      }
    });

    layout();
    window.addEventListener("resize", layout);
    window.addEventListener("load", layout);
    if (window.ResizeObserver && anchor) new ResizeObserver(layout).observe(anchor);
    /* 画像・広告・コメントの読み込みで位置がずれるので、しばらく追いかける */
    var follow = setInterval(layout, 800);
    setTimeout(function () {
      clearInterval(follow);
    }, 30000);
  }

  function init() {
    var els = document.querySelectorAll("[data-isu]");
    for (var i = 0; i < els.length; i++) mount(els[i]);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
