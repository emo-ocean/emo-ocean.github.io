(function () {
  "use strict";

  var AVATAR_URL = "https://avatars.githubusercontent.com/u/116006682?v=4";
  var GAMES = [
    {
      id: "tide-lantern",
      num: "01",
      title: "潮汐弈灯",
      en: "Tide Lantern",
      genre: "涟漪共振 · Arcade",
      desc: "轻触水面荡开涟漪，引燃漂泊的浮灯并借次生波纹织出连环共振；避开暗礁漩涡。",
      hint: "点击/长按水面发波 · 空格键同效 · M 静音",
      url: "/games/tide-lantern.html",
      storageKey: "emo_game_best_tide",
      unit: "PTS",
      glyph: '<circle cx="12" cy="12" r="2.2" fill="currentColor"/><circle cx="12" cy="12" r="6" opacity="0.65"/><circle cx="12" cy="12" r="9.8" opacity="0.3" stroke-dasharray="2.4 2.4"/>'
    },
    {
      id: "prism-chart",
      num: "02",
      title: "折光海图",
      en: "Prism Chart",
      genre: "光学解谜 · Puzzle",
      desc: "旋转黄铜镜面与分光棱镜，折射双色灯塔光束，同时点亮海图上的每一座航标。",
      hint: "点击旋转镜片 · 10 张手作星图 + 无限生成",
      url: "/games/prism-chart.html",
      storageKey: "emo_game_best_prism",
      unit: "★",
      glyph: '<polygon points="12,3 20,18 4,18"/><line x1="2" y1="13" x2="8.6" y2="11"/><line x1="15.2" y1="11" x2="22" y2="8"/><line x1="16" y1="13" x2="22" y2="15" opacity="0.55"/>'
    },
    {
      id: "paper-skiff",
      num: "03",
      title: "孤舟乘风",
      en: "Paper Skiff",
      genre: "乘浪滑翔 · Flow",
      desc: "驾一叶折纸孤舟掠过水墨潮峰，腾空后按住优雅空翻，顺着浪坡落水触发乘风疾驰。",
      hint: "按住 空格 / 上键 / 鼠标 跃起与空翻",
      url: "/games/paper-skiff.html",
      storageKey: "emo_game_best_skiff",
      unit: "M",
      glyph: '<path d="M3 14.5L12 5l9 9.5-9 3.2-9-3.2Z"/><path d="M12 5v12.7" opacity="0.45"/><path d="M2 20c2.5-1.4 5-1.4 7.5 0s5 1.4 7.5 0 3.5-1 5 0" opacity="0.55"/>'
    },
    {
      id: "echo-stones",
      num: "04",
      title: "回声石阵",
      en: "Echo Stones",
      genre: "金缮合瓷 · Strategy",
      desc: "滑动温润陶瓷潮石，由露入渊逐阶合成；蓄满金缮印记后可任意对调两枚石瓷破局。",
      hint: "方向键 / WASD / 滑动合成 · Z 撤销一步",
      url: "/games/echo-stones.html",
      storageKey: "emo_game_best_echo",
      unit: "PTS",
      glyph: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.6" opacity="0.45"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.6" opacity="0.45"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.6"/>'
    }
  ];

  function resolveEffectiveTheme() {
    var mode = document.documentElement.getAttribute("data-color-mode") || localStorage.getItem("meek_theme") || "light";
    if (mode === "auto") {
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return mode === "dark" ? "dark" : "light";
  }

  function currentRawTheme() {
    return document.documentElement.getAttribute("data-color-mode") || localStorage.getItem("meek_theme") || "light";
  }

  function themeIconSvg(raw) {
    if (raw === "dark") {
      return '<svg viewBox="0 0 24 24"><path d="M20.2 14.4A8.2 8.2 0 1 1 9.6 3.8a6.5 6.5 0 0 0 10.6 10.6Z"/></svg>';
    }
    if (raw === "auto") {
      return '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" stroke="none"/></svg>';
    }
    return '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M4.7 4.7l1.6 1.6M17.7 17.7l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.7 19.3l1.6-1.6M17.7 6.3l1.6-1.6"/></svg>';
  }

  function themeLabel(raw) {
    if (raw === "dark") return "主题：深渊夜潮（点击切换跟随系统）";
    if (raw === "auto") return "主题：跟随系统（点击切换晨潮浅色）";
    return "主题：晨潮浅色（点击切换深渊夜潮）";
  }

  function broadcastTheme() {
    var raw = currentRawTheme();
    var effective = resolveEffectiveTheme();
    var btn = document.getElementById("ea-theme-btn");
    if (btn) {
      btn.innerHTML = themeIconSvg(raw);
      btn.setAttribute("title", themeLabel(raw));
      btn.setAttribute("aria-label", themeLabel(raw));
    }
    var iframes = document.querySelectorAll("iframe[data-atelier-game]");
    for (var i = 0; i < iframes.length; i++) {
      try {
        iframes[i].contentWindow.postMessage({ type: "atelier-theme", mode: raw, effective: effective }, "*");
      } catch (_) {}
    }
    window.dispatchEvent(new CustomEvent("atelier-theme-change", { detail: { mode: raw, effective: effective } }));
  }

  function toggleTheme() {
    if (typeof window.modeSwitch === "function" && document.getElementById("themeSwitch")) {
      window.modeSwitch();
    } else {
      var cur = currentRawTheme();
      var next = cur === "light" ? "dark" : cur === "dark" ? "auto" : "light";
      localStorage.setItem("meek_theme", next);
      document.documentElement.setAttribute("data-color-mode", next);
    }
    broadcastTheme();
  }

  function observeTheme() {
    var observer = new MutationObserver(broadcastTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-color-mode"] });
    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      if (mq.addEventListener) mq.addEventListener("change", broadcastTheme);
    }
    window.addEventListener("storage", function (e) {
      if (e.key === "meek_theme" && e.newValue) {
        document.documentElement.setAttribute("data-color-mode", e.newValue);
        broadcastTheme();
      }
      refreshBestBadges();
    });
  }

  function readBest(game) {
    try {
      var v = localStorage.getItem(game.storageKey);
      if (v === null || v === "" || Number(v) <= 0) return "—";
      return v + " " + game.unit;
    } catch (_) {
      return "—";
    }
  }

  function refreshBestBadges() {
    for (var i = 0; i < GAMES.length; i++) {
      var g = GAMES[i];
      var nodes = document.querySelectorAll('[data-best-for="' + g.id + '"]');
      var text = readBest(g);
      for (var j = 0; j < nodes.length; j++) {
        nodes[j].textContent = text === "—" ? "未记录" : text;
      }
    }
  }

  /* ---- Living Ambient Tide Contour Canvas ---- */
  function initTideBackdrop() {
    if (document.getElementById("ea-tide-canvas")) return;
    var canvas = document.createElement("canvas");
    canvas.id = "ea-tide-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.prepend(canvas);

    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var w = 0;
    var h = 0;
    var dpr = 1;
    var pointer = { x: -999, y: -999, tx: -999, ty: -999, active: false };
    var ripples = [];
    var motes = [];
    var t = 0;
    var raf = 0;
    var isDark = resolveEffectiveTheme() === "dark";

    window.addEventListener("atelier-theme-change", function (e) {
      isDark = e.detail.effective === "dark";
      if (reduced) draw(0);
    });

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      motes = [];
      var count = Math.min(34, Math.max(14, Math.floor(w / 46)));
      for (var i = 0; i < count; i++) {
        motes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.9 + Math.random() * 1.8,
          vx: (Math.random() - 0.5) * 0.16,
          vy: -0.06 - Math.random() * 0.16,
          phase: Math.random() * Math.PI * 2,
          warm: i % 5 === 0
        });
      }
    }

    function draw(dt) {
      t += dt;
      ctx.clearRect(0, 0, w, h);

      if (pointer.active) {
        pointer.x += (pointer.tx - pointer.x) * 0.08;
        pointer.y += (pointer.ty - pointer.y) * 0.08;
      }

      var ribbons = 7;
      for (var r = 0; r < ribbons; r++) {
        var frac = r / (ribbons - 1);
        var baseY = h * (0.2 + frac * 0.72);
        var amp = 14 + r * 4.5;
        var freq = 0.0021 + r * 0.00028;
        var speed = 0.24 + r * 0.055;

        ctx.beginPath();
        var step = Math.max(24, Math.floor(w / 44));
        for (var x = -step; x <= w + step; x += step) {
          var y =
            baseY +
            Math.sin(x * freq + t * speed + r * 1.15) * amp +
            Math.cos(x * freq * 1.85 - t * speed * 0.65 + r) * (amp * 0.42);
          if (pointer.active) {
            var dx = x - pointer.x;
            var dy = y - pointer.y;
            var distSq = dx * dx + dy * dy;
            if (distSq < 57600) {
              var influence = 1 - Math.sqrt(distSq) / 240;
              y += influence * influence * Math.sin(Math.sqrt(distSq) * 0.045 - t * 2.4) * 18;
            }
          }
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        var alpha = isDark ? 0.045 + frac * 0.055 : 0.045 + frac * 0.05;
        ctx.strokeStyle = isDark
          ? "rgba(116, 206, 219, " + alpha.toFixed(3) + ")"
          : "rgba(14, 74, 92, " + alpha.toFixed(3) + ")";
        ctx.lineWidth = r === 2 || r === 5 ? 1.15 : 0.75;
        ctx.stroke();
      }

      for (var i = 0; i < motes.length; i++) {
        var m = motes[i];
        m.x += m.vx + Math.sin(t * 0.4 + m.phase) * 0.08;
        m.y += m.vy;
        if (m.y < -10) {
          m.y = h + 10;
          m.x = Math.random() * w;
        }
        if (m.x < -10) m.x = w + 10;
        if (m.x > w + 10) m.x = -10;
        var glow = 0.25 + 0.25 * Math.sin(t * 1.1 + m.phase);
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        if (m.warm) {
          ctx.fillStyle = isDark
            ? "rgba(232, 146, 90, " + (glow * 0.85).toFixed(3) + ")"
            : "rgba(194, 85, 45, " + (glow * 0.55).toFixed(3) + ")";
        } else {
          ctx.fillStyle = isDark
            ? "rgba(128, 218, 230, " + (glow * 0.7).toFixed(3) + ")"
            : "rgba(13, 92, 110, " + (glow * 0.48).toFixed(3) + ")";
        }
        ctx.fill();
      }

      for (var k = ripples.length - 1; k >= 0; k--) {
        var rp = ripples[k];
        rp.r += dt * 115;
        rp.life -= dt * 0.62;
        if (rp.life <= 0) {
          ripples.splice(k, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? "rgba(232, 146, 90, " + (rp.life * 0.28).toFixed(3) + ")"
          : "rgba(194, 85, 45, " + (rp.life * 0.22).toFixed(3) + ")";
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    var last = performance.now();
    function loop(now) {
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      draw(dt);
      raf = requestAnimationFrame(loop);
    }

    resize();
    window.addEventListener("resize", resize);

    if (reduced) {
      draw(0);
      return;
    }

    window.addEventListener("pointermove", function (e) {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      if (!pointer.active) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
      }
    }, { passive: true });

    window.addEventListener("pointerdown", function (e) {
      if (ripples.length < 6) {
        ripples.push({ x: e.clientX, y: e.clientY, r: 8, life: 1 });
      }
    }, { passive: true });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        cancelAnimationFrame(raf);
      } else {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    });

    raf = requestAnimationFrame(loop);
  }

  /* ---- Interactive Tide Astrolabe Dial (Hero Widget) ---- */
  function initHeroDial() {
    var canvas = document.getElementById("ea-dial-canvas");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var size = 260;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var hoverEnergy = 0.25;
    var targetEnergy = 0.25;
    var tiltAngle = 0;
    var targetAngle = 0;
    var pulse = 0;
    var t = 0;
    var isDark = resolveEffectiveTheme() === "dark";

    window.addEventListener("atelier-theme-change", function (e) {
      isDark = e.detail.effective === "dark";
    });

    function syncSize() {
      var rect = canvas.getBoundingClientRect();
      size = Math.max(120, Math.round(rect.width || 260));
      canvas.width = Math.floor(size * dpr);
      canvas.height = Math.floor(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    syncSize();
    window.addEventListener("resize", syncSize);

    canvas.addEventListener("pointermove", function (e) {
      var rect = canvas.getBoundingClientRect();
      var nx = (e.clientX - rect.left) / rect.width - 0.5;
      var ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetEnergy = Math.min(1, 0.35 + Math.hypot(nx, ny) * 1.4);
      targetAngle = Math.atan2(ny, nx);
    });

    canvas.addEventListener("pointerleave", function () {
      targetEnergy = 0.25;
    });

    canvas.addEventListener("pointerdown", function () {
      pulse = 1;
    });

    var last = performance.now();
    function frame(now) {
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reduced) t += dt;
      hoverEnergy += (targetEnergy - hoverEnergy) * 0.08;
      tiltAngle += (targetAngle - tiltAngle) * 0.06;
      pulse = Math.max(0, pulse - dt * 1.4);

      var cx = size / 2;
      var cy = size / 2;
      var baseR = size * 0.39;
      ctx.clearRect(0, 0, size, size);

      var inkLine = isDark ? "rgba(186,220,230,0.16)" : "rgba(16,33,46,0.14)";
      var accent = isDark ? "#63cddb" : "#0d5c6e";
      var warm = isDark ? "#e8925a" : "#c2552d";

      // Engraved compass ticks
      for (var i = 0; i < 48; i++) {
        var a = (i / 48) * Math.PI * 2 + t * 0.04;
        var major = i % 6 === 0;
        var r1 = baseR + (major ? 14 : 10);
        var r2 = baseR + 18;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
        ctx.strokeStyle = major ? (isDark ? "rgba(186,220,230,0.4)" : "rgba(16,33,46,0.34)") : inkLine;
        ctx.lineWidth = major ? 1.2 : 0.75;
        ctx.stroke();
      }

      // Outer hairline circle
      ctx.beginPath();
      ctx.arc(cx, cy, baseR + 6, 0, Math.PI * 2);
      ctx.strokeStyle = inkLine;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      // Three harmonic polar tide rings
      for (var ring = 0; ring < 3; ring++) {
        ctx.beginPath();
        var steps = 96;
        for (var s = 0; s <= steps; s++) {
          var theta = (s / steps) * Math.PI * 2;
          var harmonic =
            Math.sin(theta * (3 + ring) + t * (0.9 + ring * 0.35) + tiltAngle) * (4.5 + hoverEnergy * 7.5) +
            Math.cos(theta * 2 - t * 0.7 + ring * 1.4) * (3 + pulse * 10);
          var rad = baseR - ring * 9 + harmonic * (1 - ring * 0.14);
          var px = cx + Math.cos(theta) * rad;
          var py = cy + Math.sin(theta) * rad;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.globalAlpha = ring === 0 ? 0.82 : ring === 1 ? 0.45 : 0.28;
        ctx.strokeStyle = ring === 1 ? warm : accent;
        ctx.lineWidth = ring === 0 ? 1.4 : 1;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Orbiting beacon dot
      var oa = t * 0.52 + tiltAngle * 0.4;
      var ox = cx + Math.cos(oa) * (baseR + 6);
      var oy = cy + Math.sin(oa) * (baseR + 6);
      ctx.beginPath();
      ctx.arc(ox, oy, 3.6 + pulse * 2.4, 0, Math.PI * 2);
      ctx.fillStyle = warm;
      ctx.fill();

      // Click expansion ripple
      if (pulse > 0) {
        ctx.beginPath();
        ctx.arc(cx, cy, baseR * (0.65 + (1 - pulse) * 0.56), 0, Math.PI * 2);
        ctx.strokeStyle = warm;
        ctx.globalAlpha = pulse * 0.48;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      if (!reduced) requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  /* ---- Unified Header ---- */
  function mountNav(activeKey, extraIssueUrl) {
    if (document.getElementById("ea-nav")) return;
    var header = document.createElement("header");
    header.id = "ea-nav";
    var raw = currentRawTheme();

    header.innerHTML =
      '<a class="ea-brand" href="/">' +
      '  <img class="ea-brand-avatar" src="' + AVATAR_URL + '" alt="Emo-Ocean">' +
      '  <span class="ea-brand-text"><span class="ea-brand-name">Emo-Ocean</span><span class="ea-brand-mark">Atelier</span></span>' +
      "</a>" +
      '<nav class="ea-nav-links" aria-label="主导航">' +
      '  <a class="ea-nav-link ' + (activeKey === "home" ? "is-active" : "") + '" href="/">笔记</a>' +
      '  <a class="ea-nav-link ' + (activeKey === "games" ? "is-active" : "") + '" href="/games/"><span class="ea-dot"></span>游艺厅</a>' +
      '  <a class="ea-nav-link ' + (activeKey === "tag" ? "is-active" : "") + '" href="/tag.html">标签</a>' +
      "</nav>" +
      '<div class="ea-nav-actions">' +
      (extraIssueUrl
        ? '<a class="ea-icon-btn" href="' + extraIssueUrl + '" target="_blank" rel="noopener" title="在 GitHub Issue 查看原文" aria-label="GitHub Issue"><svg viewBox="0 0 24 24"><path d="M9 19c-4.3 1.3-4.3-2.5-6-3m12 6v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V22"/></svg></a>'
        : "") +
      '  <a class="ea-icon-btn" href="/rss.xml" target="_blank" rel="noopener" title="RSS 订阅" aria-label="RSS"><svg viewBox="0 0 24 24"><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1.4" fill="currentColor" stroke="none"/></svg></a>' +
      '  <button type="button" id="ea-theme-btn" class="ea-icon-btn" title="' + themeLabel(raw) + '" aria-label="' + themeLabel(raw) + '">' + themeIconSvg(raw) + "</button>" +
      "</div>";

    var firstEl = document.getElementById("header") || document.body.firstElementChild;
    if (firstEl && firstEl.id === "ea-tide-canvas") {
      firstEl.insertAdjacentElement("afterend", header);
    } else {
      document.body.insertBefore(header, firstEl);
    }

    document.getElementById("ea-theme-btn").addEventListener("click", toggleTheme);
  }

  /* ---- Restyle Ledger Row Pills ---- */
  function decorateLedgerRow(item, index) {
    if (item.dataset.eaDecorated) return;
    item.dataset.eaDecorated = "1";
    var left = item.querySelector(".d-flex");
    if (left && !left.querySelector(".ea-row-index")) {
      var idx = document.createElement("span");
      idx.className = "ea-row-index";
      idx.textContent = String(index + 1).padStart(2, "0");
      left.prepend(idx);
    }
    var labels = item.querySelectorAll(".LabelName");
    for (var i = 0; i < labels.length; i++) {
      var lbl = labels[i];
      var bg = lbl.style.backgroundColor || "#0d5c6e";
      if (!lbl.querySelector(".ea-pill-dot")) {
        var dot = document.createElement("span");
        dot.className = "ea-pill-dot";
        dot.style.backgroundColor = bg;
        lbl.prepend(dot);
      }
      lbl.dataset.tagColor = bg;
      lbl.dataset.tagName = lbl.textContent.trim();
    }
    var right = item.querySelector(".listLabels");
    if (right) {
      var allBadges = right.querySelectorAll(".Label");
      for (var b = 0; b < allBadges.length; b++) {
        var badge = allBadges[b];
        if (!badge.classList.contains("LabelName") && !badge.classList.contains("LabelTime")) {
          badge.title = "评论数";
          if (badge.textContent.indexOf("评") === -1) {
            badge.textContent = "◌ " + badge.textContent.trim();
          }
        }
      }
      if (!right.querySelector(".ea-row-arrow")) {
        var arrow = document.createElement("span");
        arrow.className = "ea-row-arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "→";
        right.appendChild(arrow);
      }
    }
  }

  /* ---- Homepage Enhancement ---- */
  function enhanceHome() {
    document.body.classList.add("ea-enhanced-home");
    mountNav("home");

    var content = document.getElementById("content");
    if (!content) return;
    var sideNav = content.querySelector("nav.SideNav");
    if (!sideNav) return;

    // Extract original subtitle and remove bare text node wrapper
    var firstDiv = content.firstElementChild;
    var subtitleText = "不定时更新兄弟";
    if (firstDiv && firstDiv !== sideNav && firstDiv.tagName === "DIV") {
      subtitleText = (firstDiv.textContent || subtitleText).trim();
      firstDiv.style.display = "none";
    }

    var rows = Array.prototype.slice.call(sideNav.querySelectorAll("a.SideNav-item"));
    var tagMap = {};
    var latestDate = "—";
    rows.forEach(function (row, idx) {
      decorateLedgerRow(row, idx);
      if (idx === 0) {
        var dtEl = row.querySelector(".LabelTime");
        if (dtEl) latestDate = dtEl.textContent.trim().replace(/-/g, ".");
      }
      var rowTags = [];
      row.querySelectorAll(".LabelName").forEach(function (lbl) {
        var name = lbl.dataset.tagName;
        var color = lbl.dataset.tagColor;
        if (name) {
          rowTags.push(name);
          if (!tagMap[name]) tagMap[name] = { count: 0, color: color };
          tagMap[name].count++;
        }
      });
      row.dataset.tags = rowTags.join(",");
      var titleEl = row.querySelector(".listTitle");
      row.dataset.title = titleEl ? titleEl.textContent.trim().toLowerCase() : "";
    });

    // Hero
    var hero = document.createElement("section");
    hero.className = "ea-hero ea-reveal";
    hero.innerHTML =
      '<div>' +
      '  <span class="ea-eyebrow">Pelagic Archive · Digital Notes &amp; Play</span>' +
      '  <h1 class="ea-hero-title">Emo-Ocean<span class="ea-hero-italic">Learning Records</span></h1>' +
      '  <p class="ea-hero-sub"><strong>' + escapeHtml(subtitleText) + "</strong> —— 收录硬件逻辑、半导体与网络实验的长期手记，并在潮汐之间内置四件原创可交互的 HTML 艺术小游艺。</p>" +
      '  <div class="ea-hero-cta">' +
      '    <a class="ea-btn ea-btn-primary" href="#atelier-arcade">启动游艺展台 <span>↓</span></a>' +
      '    <a class="ea-btn ea-btn-ghost" href="/games/">进入独立游艺厅 <span>↗</span></a>' +
      '    <a class="ea-btn ea-btn-ghost" href="#atelier-notes">浏览全部笔记</a>' +
      "  </div>" +
      "</div>" +
      '<aside class="ea-dial-card ea-reveal ea-reveal-delay-1" aria-label="站点潮汐仪表">' +
      '  <div class="ea-dial-wrap" title="移动指针扰动谐波，点击荡开脉冲">' +
      '    <canvas id="ea-dial-canvas"></canvas>' +
      '    <div class="ea-dial-caption"><span>TIDE PHASE</span><b id="ea-dial-word">Calm</b></div>' +
      "  </div>" +
      '  <div class="ea-dial-metrics">' +
      '    <div><span class="ea-metric-val">' + String(rows.length).padStart(2, "0") + '</span><span class="ea-metric-lbl">篇手记</span></div>' +
      '    <div><span class="ea-metric-val">0' + GAMES.length + '</span><span class="ea-metric-lbl">款游艺</span></div>' +
      '    <div><span class="ea-metric-val" style="font-size:17px;padding-top:5px;">' + latestDate + '</span><span class="ea-metric-lbl">最近更新</span></div>' +
      "  </div>" +
      "</aside>";

    // Embedded Arcade Pavilion
    var arcade = document.createElement("section");
    arcade.id = "atelier-arcade";
    arcade.className = "ea-arcade ea-reveal ea-reveal-delay-2";

    var tabsHtml = GAMES.map(function (g, idx) {
      return (
        '<button type="button" class="ea-game-tab ' + (idx === 0 ? "is-active" : "") + '" data-game-id="' + g.id + '">' +
        '  <div class="ea-game-tab-top">' +
        '    <span>NO.' + g.num + "</span>" +
        '    <svg class="ea-game-tab-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + g.glyph + "</svg>" +
        "  </div>" +
        '  <div class="ea-game-tab-name">' + g.title + "</div>" +
        '  <div class="ea-game-tab-en">' + g.en + "</div>" +
        '  <div class="ea-game-tab-meta">' +
        '    <span>' + g.genre.split("·")[0].trim() + "</span>" +
        '    <span class="ea-game-tab-best" data-best-for="' + g.id + '">未记录</span>' +
        "  </div>" +
        "</button>"
      );
    }).join("");

    var first = GAMES[0];
    arcade.innerHTML =
      '<div class="ea-section-head">' +
      '  <div><span class="ea-eyebrow">Interactive Pavilion · 01–04</span><h2 class="ea-section-title">潮汐游艺厅<em>Arcade</em></h2></div>' +
      '  <a class="ea-section-link" href="/games/">完整画廊视图 →</a>' +
      "</div>" +
      '<div class="ea-arcade-rail" role="tablist" aria-label="选择小游戏">' + tabsHtml + "</div>" +
      '<div class="ea-stage-shell" id="ea-stage-shell">' +
      '  <div class="ea-stage-bar">' +
      '    <div class="ea-stage-info"><strong id="ea-stage-title">' + first.title + '</strong><span id="ea-stage-desc">' + first.desc + "</span></div>" +
      '    <div class="ea-stage-tools">' +
      '      <button type="button" class="ea-chip-btn" id="ea-stage-reload">↻ 重载</button>' +
      '      <button type="button" class="ea-chip-btn" id="ea-stage-fs">⤢ 全屏</button>' +
      '      <a class="ea-chip-btn" id="ea-stage-open" href="' + first.url + '">独立页 ↗</a>' +
      "    </div>" +
      "  </div>" +
      '  <div class="ea-stage-frame">' +
      '    <iframe id="ea-stage-iframe" data-atelier-game="' + first.id + '" src="' + first.url + '?embed=1" title="' + first.title + '" allow="fullscreen"></iframe>' +
      '    <div class="ea-stage-veil" id="ea-stage-veil">' +
      '      <span class="ea-stage-veil-tag" id="ea-veil-tag">' + first.genre + "</span>" +
      '      <h3 id="ea-veil-title">' + first.title + "</h3>" +
      '      <p id="ea-veil-desc">' + first.desc + "</p>" +
      '      <button type="button" class="ea-btn ea-btn-primary" id="ea-veil-play">进入画布游玩 →</button>' +
      '      <span class="ea-stage-hint" id="ea-veil-hint">' + first.hint + "</span>" +
      "    </div>" +
      "  </div>" +
      "</div>";

    // Notes Ledger Header & Inline Filter
    var notesSection = document.createElement("section");
    notesSection.id = "atelier-notes";
    notesSection.className = "ea-reveal ea-reveal-delay-3";

    var sortedTags = Object.keys(tagMap).sort(function (a, b) {
      return tagMap[b].count - tagMap[a].count;
    });
    var pillsHtml =
      '<button type="button" class="ea-pill is-active" data-filter-tag="all">全部 · ' + rows.length + "</button>" +
      sortedTags
        .map(function (tName) {
          return (
            '<button type="button" class="ea-pill" data-filter-tag="' + escapeAttr(tName) + '">' +
            '<span class="ea-pill-dot" style="background:' + escapeAttr(tagMap[tName].color) + '"></span>' +
            escapeHtml(tName) + " · " + tagMap[tName].count +
            "</button>"
          );
        })
        .join("");

    notesSection.innerHTML =
      '<div class="ea-section-head">' +
      '  <div><span class="ea-eyebrow">Editorial Ledger · Index</span><h2 class="ea-section-title">学习手记<em>Notes</em></h2></div>' +
      '  <a class="ea-section-link" href="/tag.html" id="ea-notes-count">显示 ' + rows.length + " / " + rows.length + " 篇 →</a>" +
      "</div>" +
      '<div class="ea-notes-controls">' +
      '  <div class="ea-filter-pills" role="group" aria-label="按标签筛选">' + pillsHtml + "</div>" +
      '  <label class="ea-search-box" aria-label="筛选文章标题">' +
      '    <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>' +
      '    <input type="search" class="ea-search-input" id="ea-home-search" placeholder="筛选手记关键词…">' +
      "  </label>" +
      "</div>";

    var emptyState = document.createElement("div");
    emptyState.className = "ea-empty-state";
    emptyState.textContent = "潮退无痕，没有匹配到相关手记。";

    content.insertBefore(hero, sideNav);
    content.insertBefore(arcade, sideNav);
    content.insertBefore(notesSection, sideNav);
    notesSection.appendChild(sideNav);
    notesSection.appendChild(emptyState);

    // Wire game selector
    var activeGame = first;
    var iframe = document.getElementById("ea-stage-iframe");
    var veil = document.getElementById("ea-stage-veil");
    var stageShell = document.getElementById("ea-stage-shell");

    function selectGame(game, autoEnter) {
      activeGame = game;
      var tabs = arcade.querySelectorAll(".ea-game-tab");
      for (var i = 0; i < tabs.length; i++) {
        tabs[i].classList.toggle("is-active", tabs[i].dataset.gameId === game.id);
      }
      document.getElementById("ea-stage-title").textContent = game.title;
      document.getElementById("ea-stage-desc").textContent = game.desc;
      document.getElementById("ea-stage-open").setAttribute("href", game.url);
      document.getElementById("ea-veil-tag").textContent = game.genre;
      document.getElementById("ea-veil-title").textContent = game.title;
      document.getElementById("ea-veil-desc").textContent = game.desc;
      document.getElementById("ea-veil-hint").textContent = game.hint;
      iframe.setAttribute("data-atelier-game", game.id);
      iframe.setAttribute("title", game.title);
      iframe.src = game.url + "?embed=1";
      if (autoEnter) {
        veil.classList.add("is-hidden");
        setTimeout(function () {
          try { iframe.contentWindow.focus(); } catch (_) {}
        }, 120);
      } else {
        veil.classList.remove("is-hidden");
      }
    }

    arcade.querySelectorAll(".ea-game-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        var found = GAMES.find(function (g) { return g.id === tab.dataset.gameId; });
        if (found) selectGame(found, true);
      });
    });

    document.getElementById("ea-veil-play").addEventListener("click", function () {
      veil.classList.add("is-hidden");
      try {
        iframe.contentWindow.focus();
        iframe.contentWindow.postMessage({ type: "atelier-focus" }, "*");
      } catch (_) {}
    });

    document.getElementById("ea-stage-reload").addEventListener("click", function () {
      iframe.src = activeGame.url + "?embed=1&r=" + Date.now();
      veil.classList.add("is-hidden");
    });

    document.getElementById("ea-stage-fs").addEventListener("click", function () {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else if (stageShell.requestFullscreen) {
        stageShell.requestFullscreen();
      } else {
        window.location.href = activeGame.url;
      }
    });

    iframe.addEventListener("load", broadcastTheme);

    // Wire notes filter
    var activeTag = "all";
    var searchInput = document.getElementById("ea-home-search");
    var countLink = document.getElementById("ea-notes-count");

    function applyFilter() {
      var q = (searchInput.value || "").trim().toLowerCase();
      var shown = 0;
      rows.forEach(function (row) {
        var tagList = row.dataset.tags ? row.dataset.tags.split(",") : [];
        var matchTag = activeTag === "all" || tagList.indexOf(activeTag) !== -1;
        var matchQuery = !q || row.dataset.title.indexOf(q) !== -1 || tagList.join(" ").toLowerCase().indexOf(q) !== -1;
        row.style.setProperty("display", matchTag && matchQuery ? "flex" : "none", "important");
        if (matchTag && matchQuery) shown++;
      });
      countLink.textContent = "显示 " + shown + " / " + rows.length + " 篇 →";
      emptyState.classList.toggle("is-visible", shown === 0);
    }

    notesSection.querySelectorAll(".ea-pill").forEach(function (pill) {
      pill.addEventListener("click", function () {
        activeTag = pill.dataset.filterTag;
        notesSection.querySelectorAll(".ea-pill").forEach(function (p) {
          p.classList.toggle("is-active", p === pill);
        });
        applyFilter();
      });
    });

    searchInput.addEventListener("input", applyFilter);

    // Update tide phase poetic label based on local hour
    var hr = new Date().getHours();
    var phaseEl = document.getElementById("ea-dial-word");
    if (phaseEl) {
      phaseEl.textContent = hr < 6 ? "Abyss" : hr < 11 ? "Dawn" : hr < 16 ? "Crest" : hr < 20 ? "Dusk" : "Nocturne";
    }

    initHeroDial();
    refreshBestBadges();
  }

  /* ---- Article Page Enhancement ---- */
  function enhancePost() {
    document.body.classList.add("ea-enhanced-post");

    var issueLink = document.querySelector('#header a[title="Issue"]');
    var issueUrl = issueLink ? issueLink.getAttribute("href") : "";
    mountNav("home", issueUrl);

    // Scroll reading progress hairline
    var bar = document.createElement("div");
    bar.id = "ea-progress";
    bar.innerHTML = "<span></span>";
    document.body.appendChild(bar);
    var fill = bar.firstElementChild;
    function updateProgress() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      fill.style.width = pct.toFixed(2) + "%";
    }
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    var postBody = document.getElementById("postBody");
    var content = document.getElementById("content");
    if (!postBody || !content) return;

    var rawTitle = document.querySelector("#header .postTitle");
    var titleText = rawTitle ? rawTitle.textContent.trim() : document.title;
    var textLen = (postBody.textContent || "").replace(/\s+/g, "").length;
    var readMin = Math.max(1, Math.ceil(textLen / 380));

    var hero = document.createElement("div");
    hero.className = "ea-post-hero ea-reveal";
    hero.innerHTML =
      '<a class="ea-post-back" href="/">← 返回全部学习手记</a>' +
      "<h1>" + escapeHtml(titleText) + "</h1>" +
      '<div class="ea-post-meta">' +
      "  <span>约 " + textLen + " 字</span>" +
      "  <span>·</span>" +
      "  <span>预计阅读 " + readMin + " 分钟</span>" +
      (issueUrl ? '  <span>·</span><a href="' + escapeAttr(issueUrl) + '" target="_blank" rel="noopener">GitHub Issue 原文 ↗</a>' : "") +
      "</div>";

    var layout = document.createElement("div");
    layout.className = "ea-post-layout ea-reveal ea-reveal-delay-1";
    var card = document.createElement("article");
    card.className = "ea-post-card";
    content.insertBefore(hero, postBody);
    content.insertBefore(layout, postBody);
    card.appendChild(postBody);
    layout.appendChild(card);

    // Build floating TOC when article has 2+ headings
    var headings = Array.prototype.slice.call(postBody.querySelectorAll("h1, h2, h3"));
    if (headings.length >= 2) {
      layout.classList.add("has-toc");
      var toc = document.createElement("aside");
      toc.className = "ea-toc";
      toc.setAttribute("aria-label", "文章目录");
      toc.innerHTML = '<p class="ea-toc-title">On this page</p>';
      var tocLinks = [];
      headings.forEach(function (h, idx) {
        if (!h.id) h.id = "sec-" + (idx + 1);
        var a = document.createElement("a");
        a.href = "#" + h.id;
        a.textContent = h.textContent.trim();
        a.className = h.tagName === "H3" ? "lvl-3" : "lvl-2";
        toc.appendChild(a);
        tocLinks.push({ id: h.id, el: h, link: a });
      });
      layout.appendChild(toc);

      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                tocLinks.forEach(function (t) {
                  t.link.classList.toggle("is-active", t.id === entry.target.id);
                });
              }
            });
          },
          { rootMargin: "-18% 0px -70% 0px" }
        );
        tocLinks.forEach(function (t) { io.observe(t.el); });
      }
    }

    // Lightbox for article figures
    var imgs = postBody.querySelectorAll("img");
    if (imgs.length > 0) {
      var lb = document.createElement("div");
      lb.id = "ea-lightbox";
      lb.innerHTML = '<img alt="放大预览">';
      document.body.appendChild(lb);
      var lbImg = lb.firstElementChild;
      imgs.forEach(function (img) {
        img.addEventListener("click", function (e) {
          e.preventDefault();
          lbImg.src = img.currentSrc || img.src;
          lb.classList.add("is-open");
        });
      });
      lb.addEventListener("click", function () { lb.classList.remove("is-open"); });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") lb.classList.remove("is-open");
      });
    }

    // Quiet invitation to Arcade after reading
    var outro = document.createElement("div");
    outro.className = "ea-post-outro";
    outro.innerHTML =
      "<p>读完一篇手记，不妨去听听潮汐声。</p>" +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
      '  <a class="ea-btn ea-btn-ghost" href="/">← 笔记目录</a>' +
      '  <a class="ea-btn ea-btn-primary" href="/games/">去潮汐游艺厅 ↗</a>' +
      "</div>";
    layout.insertAdjacentElement("afterend", outro);
  }

  /* ---- Tag / Search Page Enhancement ---- */
  function enhanceTag() {
    document.body.classList.add("ea-enhanced-tag");
    mountNav("tag");

    var content = document.getElementById("content");
    if (!content) return;
    var oldTitle = document.querySelector("#header .tagTitle");
    var oldInput = document.querySelector("#header .subnav-search-input");

    var hero = document.createElement("section");
    hero.className = "ea-tag-hero ea-reveal";
    hero.innerHTML =
      '<div class="ea-tag-bar">' +
      '  <div><span class="ea-eyebrow">Taxonomy &amp; Retrieval</span><h1 class="ea-tag-heading" id="ea-tag-heading">标签索引</h1></div>' +
      '  <form class="ea-tag-search-form" id="ea-tag-form">' +
      '    <label class="ea-search-box">' +
      '      <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>' +
      '      <input type="search" class="ea-search-input" id="ea-tag-input" placeholder="输入关键词回车搜索…">' +
      "    </label>" +
      '    <button type="submit" class="ea-btn ea-btn-primary" style="padding:8px 18px;font-size:13px;">搜索</button>' +
      "  </form>" +
      "</div>";

    content.prepend(hero);
    var heading = document.getElementById("ea-tag-heading");
    var input = document.getElementById("ea-tag-input");

    document.getElementById("ea-tag-form").addEventListener("submit", function (e) {
      e.preventDefault();
      if (oldInput) oldInput.value = input.value;
      if (typeof window.searchShow === "function") window.searchShow();
    });

    function syncFromGmeek() {
      if (oldTitle && heading) heading.textContent = oldTitle.textContent.trim();
      var items = content.querySelectorAll("nav.SideNav a.SideNav-item");
      for (var i = 0; i < items.length; i++) decorateLedgerRow(items[i], i);
      var tagBtns = document.querySelectorAll("#taglabel .Label");
      for (var j = 0; j < tagBtns.length; j++) {
        var btn = tagBtns[j];
        if (!btn.dataset.eaStyled) {
          btn.dataset.eaStyled = "1";
          var color = btn.style.backgroundColor || "#0d5c6e";
          var dot = document.createElement("span");
          dot.className = "ea-pill-dot";
          dot.style.backgroundColor = color;
          btn.prepend(dot);
        }
      }
    }

    var mo = new MutationObserver(syncFromGmeek);
    mo.observe(content, { childList: true, subtree: true });
    if (oldTitle) mo.observe(oldTitle, { childList: true, subtree: true, characterData: true });
    syncFromGmeek();
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function escapeAttr(s) {
    return escapeHtml(s);
  }

  window.addEventListener("message", function (e) {
    if (!e.data || typeof e.data !== "object") return;
    if (e.data.type === "atelier-score" && e.data.game) {
      refreshBestBadges();
    } else if (e.data.type === "atelier-request-theme") {
      broadcastTheme();
    }
  });

  window.OceanAtelier = {
    GAMES: GAMES,
    initTideBackdrop: initTideBackdrop,
    mountNav: mountNav,
    toggleTheme: toggleTheme,
    broadcastTheme: broadcastTheme,
    resolveEffectiveTheme: resolveEffectiveTheme,
    readBest: readBest
  };

  function boot() {
    observeTheme();
    initTideBackdrop();

    if (document.body.dataset.atelierPage === "games") {
      broadcastTheme();
      return;
    }

    if (document.getElementById("postBody")) {
      enhancePost();
    } else if (document.getElementById("taglabel")) {
      enhanceTag();
    } else if (document.querySelector(".blogTitle")) {
      enhanceHome();
    }
    broadcastTheme();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
