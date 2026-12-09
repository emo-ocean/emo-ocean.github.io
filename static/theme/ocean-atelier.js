(function () {
  "use strict";

  var AVATAR_URL = "https://avatars.githubusercontent.com/u/116006682?v=4";
  var GAMES = [
    {
      id: "elden-poker",
      num: "01",
      title: "Elden Poker",
      sub: "Tactical Poker Roguelike",
      genre: "ROGUELIKE // 15 FLOORS",
      desc: "Forge deadly poker hands across 15 perilous floors, wield class abilities and relics, and challenge demigod bosses with Persona-tribute battle BGM.",
      hint: "SELECT 1–5 CARDS TO STRIKE OR GUARD · BUILT-IN BGM & 5 CLASSES",
      url: "/games/elden-poker.html",
      storageKey: "emo_game_best_poker",
      unit: "FLR",
      defaultTag: "15 FLOORS",
      glyph: '<path d="M12 2.5 19.5 11 12 19.5 4.5 11Z"/><path d="M9 21.5h6M12 19.5v2"/>'
    },
    {
      id: "prism-chart",
      num: "02",
      title: "Prism Chart",
      sub: "Arcana Optics Puzzle",
      genre: "OPTICS // 10 CHARTS + ∞",
      desc: "Rotate cobalt reflectors and beam splitters across an astral grid to route multi-wavelength rays into every target beacon simultaneously.",
      hint: "CLICK MIRRORS TO ROTATE · ARROWS + SPACE · R TO RESET",
      url: "/games/prism-chart.html",
      storageKey: "emo_game_best_prism",
      unit: "★",
      defaultTag: "NO RECORD",
      glyph: '<polygon points="12,3 20,18 4,18"/><line x1="2" y1="13" x2="8.6" y2="11"/><line x1="15.2" y1="11" x2="22" y2="8"/><line x1="16" y1="13" x2="22" y2="15" opacity="0.55"/>'
    },
    {
      id: "echo-stones",
      num: "03",
      title: "Echo Stones",
      sub: "Velvet Arcana Synthesis",
      genre: "STRATEGY // ARCANA SHIFT",
      desc: "Slide and fuse numbered Arcana slabs from 0 Fool toward XXI The World. Charge Velvet Shift every 10 fusions to swap any two tiles out of deadlock.",
      hint: "ARROW KEYS / WASD / SWIPE · Z TO UNDO · R FOR NEW RUN",
      url: "/games/echo-stones.html",
      storageKey: "emo_game_best_echo",
      unit: "PTS",
      defaultTag: "NO RECORD",
      glyph: '<rect x="3.5" y="3.5" width="7" height="7" rx="1"/><rect x="13.5" y="3.5" width="7" height="7" rx="1" opacity="0.45"/><rect x="3.5" y="13.5" width="7" height="7" rx="1" opacity="0.45"/><rect x="13.5" y="13.5" width="7" height="7" rx="1"/>'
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
    if (raw === "dark") return "Mode: DARK HOUR (click for Auto)";
    if (raw === "auto") return "Mode: AUTO SYNC (click for Daytime)";
    return "Mode: DAYTIME BLUE (click for Dark Hour)";
  }

  function currentPersonaCalendar() {
    var now = new Date();
    var days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
    var mm = String(now.getMonth() + 1).padStart(2, "0");
    var dd = String(now.getDate()).padStart(2, "0");
    var hr = now.getHours();
    var slot = hr < 5 ? "DARK HOUR" : hr < 12 ? "MORNING" : hr < 18 ? "AFTER SCHOOL" : hr < 22 ? "EVENING" : "LATE NIGHT";
    return mm + "/" + dd + " " + days[now.getDay()] + " · " + slot;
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
        nodes[j].textContent = text === "—" ? (g.defaultTag || "NO RECORD") : "BEST · " + text;
      }
    }
  }

  /* ---- Persona 3 Reload Geometric Shard & Velvet Clockwork Canvas ---- */
  function initTideBackdrop() {
    if (document.getElementById("ea-tide-canvas")) return;
    var canvas = document.createElement("canvas");
    canvas.id = "ea-tide-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.prepend(canvas);

    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var w = 0, h = 0, dpr = 1;
    var shards = [];
    var bursts = [];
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
      shards = [];
      var count = Math.min(30, Math.max(14, Math.floor(w / 54)));
      for (var i = 0; i < count; i++) {
        shards.push({
          x: Math.random() * w,
          y: Math.random() * h,
          s: 4 + Math.random() * 11,
          vx: 0.12 + Math.random() * 0.28,
          vy: -0.22 - Math.random() * 0.45,
          rot: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.8,
          cyan: i % 3 === 0
        });
      }
    }

    function draw(dt) {
      t += dt;
      ctx.clearRect(0, 0, w, h);

      // Subtle Velvet Clockwork Astrolabe in top-right quadrant
      var gx = w * 0.84;
      var gy = h * 0.24;
      var gr = Math.min(w, h) * 0.34;
      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(t * 0.045);
      ctx.strokeStyle = isDark ? "rgba(0, 229, 255, 0.085)" : "rgba(13, 71, 225, 0.085)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, 0, gr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, gr * 0.76, 0, Math.PI * 2);
      ctx.setLineDash([8, 10]);
      ctx.stroke();
      ctx.setLineDash([]);
      for (var tick = 0; tick < 12; tick++) {
        var ta = (tick / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ta) * gr * 0.78, Math.sin(ta) * gr * 0.78);
        ctx.lineTo(Math.cos(ta) * gr * 0.98, Math.sin(ta) * gr * 0.98);
        ctx.stroke();
      }
      ctx.restore();

      // Diagonal kinetic light beams
      for (var b = 0; b < 3; b++) {
        var offset = ((t * 36 + b * 320) % (w + 500)) - 250;
        ctx.beginPath();
        ctx.moveTo(offset, h);
        ctx.lineTo(offset + 240, 0);
        ctx.strokeStyle = isDark ? "rgba(0, 229, 255, 0.055)" : "rgba(13, 71, 225, 0.055)";
        ctx.lineWidth = b === 1 ? 26 : 10;
        ctx.stroke();
      }

      // Drifting Persona geometric shards
      for (var i = 0; i < shards.length; i++) {
        var s = shards[i];
        s.x += s.vx;
        s.y += s.vy;
        s.rot += s.vr * dt;
        if (s.y < -24) { s.y = h + 24; s.x = Math.random() * w; }
        if (s.x > w + 24) s.x = -24;

        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rot);
        ctx.beginPath();
        ctx.moveTo(0, -s.s);
        ctx.lineTo(s.s * 0.82, s.s * 0.72);
        ctx.lineTo(-s.s * 0.88, s.s * 0.5);
        ctx.closePath();
        if (s.cyan) {
          ctx.fillStyle = isDark ? "rgba(0, 229, 255, 0.22)" : "rgba(0, 184, 235, 0.22)";
        } else {
          ctx.strokeStyle = isDark ? "rgba(70, 148, 255, 0.26)" : "rgba(13, 71, 225, 0.22)";
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
        if (s.cyan) ctx.fill();
        ctx.restore();
      }

      // Click shatter bursts
      for (var k = bursts.length - 1; k >= 0; k--) {
        var br = bursts[k];
        br.x += br.vx * dt;
        br.y += br.vy * dt;
        br.rot += br.vr * dt;
        br.life -= dt * 1.9;
        if (br.life <= 0) {
          bursts.splice(k, 1);
          continue;
        }
        ctx.save();
        ctx.translate(br.x, br.y);
        ctx.rotate(br.rot);
        ctx.globalAlpha = Math.max(0, br.life);
        ctx.fillStyle = br.col;
        var sz = br.s * br.life;
        ctx.beginPath();
        ctx.moveTo(0, -sz);
        ctx.lineTo(sz * 0.85, sz * 0.75);
        ctx.lineTo(-sz * 0.75, sz * 0.55);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.globalAlpha = 1;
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

    window.addEventListener("pointerdown", function (e) {
      if (bursts.length > 36) return;
      var cols = ["#00e5ff", "#1358ff", isDark ? "#ffffff" : "#050f26", "#ff295c"];
      for (var i = 0; i < 7; i++) {
        var a = (Math.PI * 2 * i) / 7 + (Math.random() - 0.5) * 0.4;
        var sp = 90 + Math.random() * 140;
        bursts.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          s: 5 + Math.random() * 6,
          rot: Math.random() * 6.28,
          vr: (Math.random() - 0.5) * 9,
          col: cols[i % cols.length],
          life: 1
        });
      }
    }, { passive: true });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) cancelAnimationFrame(raf);
      else { last = performance.now(); raf = requestAnimationFrame(loop); }
    });

    raf = requestAnimationFrame(loop);
  }

  /* ---- Velvet Lunar Chronograph (Hero Right Widget) ---- */
  function initHeroDial() {
    var canvas = document.getElementById("ea-dial-canvas");
    if (!canvas) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var size = 232;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var hover = 0.2;
    var targetHover = 0.2;
    var aimAngle = -Math.PI / 3;
    var pulse = 0;
    var t = 0;
    var ROMANS = ["XII", "III", "VI", "IX"];

    function syncSize() {
      var rect = canvas.getBoundingClientRect();
      size = Math.max(120, Math.round(rect.width || 232));
      canvas.width = Math.floor(size * dpr);
      canvas.height = Math.floor(size * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    syncSize();
    window.addEventListener("resize", syncSize);

    canvas.addEventListener("pointermove", function (e) {
      var r = canvas.getBoundingClientRect();
      var nx = (e.clientX - r.left) / r.width - 0.5;
      var ny = (e.clientY - r.top) / r.height - 0.5;
      targetHover = Math.min(1, 0.4 + Math.hypot(nx, ny) * 1.3);
      aimAngle = Math.atan2(ny, nx);
    });
    canvas.addEventListener("pointerleave", function () { targetHover = 0.2; });
    canvas.addEventListener("pointerdown", function () { pulse = 1; });

    var last = performance.now();
    function frame(now) {
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reduced) t += dt;
      hover += (targetHover - hover) * 0.1;
      pulse = Math.max(0, pulse - dt * 1.8);

      var cx = size / 2, cy = size / 2;
      var R = size * 0.4;
      ctx.clearRect(0, 0, size, size);

      // Outer cyan gear ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.18);
      ctx.strokeStyle = "rgba(0, 229, 255, 0.36)";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.arc(0, 0, R + 8, 0, Math.PI * 2);
      ctx.stroke();
      for (var i = 0; i < 24; i++) {
        var a = (i / 24) * Math.PI * 2;
        var major = i % 6 === 0;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * (R + (major ? 2 : 5)), Math.sin(a) * (R + (major ? 2 : 5)));
        ctx.lineTo(Math.cos(a) * (R + 12), Math.sin(a) * (R + 12));
        ctx.strokeStyle = major ? "#00e5ff" : "rgba(0, 229, 255, 0.3)";
        ctx.lineWidth = major ? 2 : 1;
        ctx.stroke();
      }
      ctx.restore();

      // Roman numerals
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = "rgba(180, 220, 255, 0.72)";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (var rIdx = 0; rIdx < 4; rIdx++) {
        var ra = (rIdx * Math.PI) / 2 - Math.PI / 2;
        ctx.fillText(ROMANS[rIdx], cx + Math.cos(ra) * (R - 11), cy + Math.sin(ra) * (R - 11));
      }

      // Counter-rotating polygon astrolabe
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-t * 0.32 + hover * 0.4);
      ctx.strokeStyle = "#1b66ff";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (var p = 0; p < 3; p++) {
        var pa = (p * Math.PI * 2) / 3;
        var pr = R * (0.68 + pulse * 0.12);
        if (p === 0) ctx.moveTo(Math.cos(pa) * pr, Math.sin(pa) * pr);
        else ctx.lineTo(Math.cos(pa) * pr, Math.sin(pa) * pr);
      }
      ctx.closePath();
      ctx.stroke();

      ctx.rotate(Math.PI / 3 + t * 0.5);
      ctx.strokeStyle = "#00e5ff";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (var q = 0; q < 3; q++) {
        var qa = (q * Math.PI * 2) / 3;
        var qr = R * 0.68;
        if (q === 0) ctx.moveTo(Math.cos(qa) * qr, Math.sin(qa) * qr);
        else ctx.lineTo(Math.cos(qa) * qr, Math.sin(qa) * qr);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      // Clock sweep hand
      var handA = aimAngle + Math.sin(t * 1.4) * 0.12;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(handA) * (R - 4), cy + Math.sin(handA) * (R - 4));
      ctx.strokeStyle = "#ff295c";
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // Click shockwave polygon
      if (pulse > 0) {
        ctx.beginPath();
        ctx.arc(cx, cy, R * (0.4 + (1 - pulse) * 0.8), 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(0, 229, 255, " + (pulse * 0.8).toFixed(3) + ")";
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      if (!reduced) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ---- Unified Persona HUD Header ---- */
  function mountNav(activeKey, extraIssueUrl) {
    if (document.getElementById("ea-nav")) return;
    var header = document.createElement("header");
    header.id = "ea-nav";
    var raw = currentRawTheme();

    header.innerHTML =
      '<a class="ea-brand" href="/">' +
      '  <span class="ea-avatar-frame"><img class="ea-brand-avatar" src="' + AVATAR_URL + '" alt="Emo-Ocean"></span>' +
      '  <span class="ea-brand-text">' +
      '    <span class="ea-brand-name">Emo-Ocean</span>' +
      '    <span class="ea-calendar-tag">☾ ' + currentPersonaCalendar() + "</span>" +
      "  </span>" +
      "</a>" +
      '<nav class="ea-nav-links" aria-label="Primary Navigation">' +
      '  <a class="ea-nav-link ' + (activeKey === "home" ? "is-active" : "") + '" href="/"><span>Records</span></a>' +
      '  <a class="ea-nav-link ' + (activeKey === "games" ? "is-active" : "") + '" href="/games/"><span><i class="ea-dot"></i>Arcade</span></a>' +
      '  <a class="ea-nav-link ' + (activeKey === "tag" ? "is-active" : "") + '" href="/tag.html"><span>Tags</span></a>' +
      "</nav>" +
      '<div class="ea-nav-actions">' +
      (extraIssueUrl
        ? '<a class="ea-icon-btn" href="' + extraIssueUrl + '" target="_blank" rel="noopener" title="View Source Issue on GitHub" aria-label="GitHub Issue"><svg viewBox="0 0 24 24"><path d="M9 19c-4.3 1.3-4.3-2.5-6-3m12 6v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V22"/></svg></a>'
        : "") +
      '  <a class="ea-icon-btn" href="/rss.xml" target="_blank" rel="noopener" title="RSS Feed" aria-label="RSS Feed"><svg viewBox="0 0 24 24"><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/><circle cx="5" cy="19" r="1.4" fill="currentColor" stroke="none"/></svg></a>' +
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

  /* ---- Decorate Post Command Rows ---- */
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
      var bg = lbl.style.backgroundColor || "#00d8ff";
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
          badge.title = "Comments";
          if (badge.textContent.indexOf("💬") === -1) {
            badge.textContent = "💬 " + badge.textContent.trim();
          }
        }
      }
      if (!right.querySelector(".ea-row-arrow")) {
        var arrow = document.createElement("span");
        arrow.className = "ea-row-arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "READ ▸";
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

    // Remove Gmeek's default subtitle block completely
    var firstDiv = content.firstElementChild;
    if (firstDiv && firstDiv !== sideNav && firstDiv.tagName === "DIV") {
      firstDiv.remove();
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

    // Persona Hero Banner (no subtitle paragraph!)
    var hero = document.createElement("section");
    hero.className = "ea-hero ea-reveal";
    hero.innerHTML =
      '<div class="ea-hero-slab">' +
      '  <div><span class="ea-eyebrow">VELVET ARCHIVE // S.E.E.S. TERMINAL</span></div>' +
      '  <h1 class="ea-hero-title">EMO-OCEAN<br><span class="ea-hero-subline">LEARNING RECORDS</span></h1>' +
      '  <div class="ea-hero-cta">' +
      '    <a class="ea-btn ea-btn-primary" href="#atelier-arcade"><span>ARCADE STAGE ▾</span></a>' +
      '    <a class="ea-btn ea-btn-ghost" href="/games/"><span>VELVET GALLERY ↗</span></a>' +
      '    <a class="ea-btn ea-btn-ghost" href="#atelier-notes"><span>BROWSE RECORDS</span></a>' +
      "  </div>" +
      "</div>" +
      '<aside class="ea-dial-card ea-reveal ea-reveal-delay-1" aria-label="Lunar Chronograph">' +
      '  <div class="ea-dial-wrap" title="Hover to shift astrolabe · Click for pulse">' +
      '    <canvas id="ea-dial-canvas"></canvas>' +
      '    <div class="ea-dial-caption"><span>MOON PHASE</span><b id="ea-dial-word">FULL</b></div>' +
      "  </div>" +
      '  <div class="ea-dial-metrics">' +
      '    <div><span class="ea-metric-val">' + String(rows.length).padStart(2, "0") + '</span><span class="ea-metric-lbl">Records</span></div>' +
      '    <div><span class="ea-metric-val">0' + GAMES.length + '</span><span class="ea-metric-lbl">Arcade</span></div>' +
      '    <div><span class="ea-metric-val" style="font-size:17px;padding-top:4px;">' + latestDate + '</span><span class="ea-metric-lbl">Updated</span></div>' +
      "  </div>" +
      "</aside>";

    // Embedded 3-Game Velvet Arcade
    var arcade = document.createElement("section");
    arcade.id = "atelier-arcade";
    arcade.className = "ea-arcade ea-reveal ea-reveal-delay-2";

    var tabsHtml = GAMES.map(function (g, idx) {
      return (
        '<button type="button" class="ea-game-tab ' + (idx === 0 ? "is-active" : "") + '" data-game-id="' + g.id + '">' +
        '  <div class="ea-game-tab-top">' +
        '    <span>ARCANA ' + g.num + "</span>" +
        '    <svg class="ea-game-tab-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + g.glyph + "</svg>" +
        "  </div>" +
        '  <div class="ea-game-tab-name">' + g.title + "</div>" +
        '  <div class="ea-game-tab-sub">' + g.sub + "</div>" +
        '  <div class="ea-game-tab-meta">' +
        '    <span>' + g.genre.split("//")[0].trim() + "</span>" +
        '    <span class="ea-game-tab-best" data-best-for="' + g.id + '">' + (g.defaultTag || "NO RECORD") + "</span>" +
        "  </div>" +
        "</button>"
      );
    }).join("");

    var first = GAMES[0];
    arcade.innerHTML =
      '<div class="ea-section-head">' +
      '  <div class="ea-section-title-wrap"><span class="ea-watermark">ARCADE</span><span class="ea-eyebrow">INTERACTIVE DECK // 01–03</span><h2 class="ea-section-title">Velvet Arcade<em>Embedded Play</em></h2></div>' +
      '  <a class="ea-section-link" href="/games/"><span>Full Gallery ↗</span></a>' +
      "</div>" +
      '<div class="ea-arcade-rail" role="tablist" aria-label="Select Mini-Game">' + tabsHtml + "</div>" +
      '<div class="ea-stage-shell" id="ea-stage-shell">' +
      '  <div class="ea-stage-bar">' +
      '    <div class="ea-stage-info"><strong id="ea-stage-title">' + first.title + '</strong><span id="ea-stage-desc">' + first.desc + "</span></div>" +
      '    <div class="ea-stage-tools">' +
      '      <button type="button" class="ea-chip-btn" id="ea-stage-reload"><span>↻ Reload</span></button>' +
      '      <button type="button" class="ea-chip-btn" id="ea-stage-fs"><span>⤢ Fullscreen</span></button>' +
      '      <a class="ea-chip-btn" id="ea-stage-open" href="' + first.url + '"><span>Standalone ↗</span></a>' +
      "    </div>" +
      "  </div>" +
      '  <div class="ea-stage-frame">' +
      '    <iframe id="ea-stage-iframe" data-atelier-game="' + first.id + '" src="' + first.url + '?embed=1" title="' + first.title + '" allow="fullscreen"></iframe>' +
      '    <div class="ea-stage-veil" id="ea-stage-veil">' +
      '      <span class="ea-stage-veil-tag" id="ea-veil-tag">' + first.genre + "</span>" +
      '      <h3 id="ea-veil-title">' + first.title + "</h3>" +
      '      <p id="ea-veil-desc">' + first.desc + "</p>" +
      '      <button type="button" class="ea-btn ea-btn-primary" id="ea-veil-play"><span>ENGAGE STAGE ▸</span></button>' +
      '      <span class="ea-stage-hint" id="ea-veil-hint">' + first.hint + "</span>" +
      "    </div>" +
      "  </div>" +
      "</div>";

    // Records Command Ledger
    var notesSection = document.createElement("section");
    notesSection.id = "atelier-notes";
    notesSection.className = "ea-reveal ea-reveal-delay-3";

    var sortedTags = Object.keys(tagMap).sort(function (a, b) {
      return tagMap[b].count - tagMap[a].count;
    });
    var pillsHtml =
      '<button type="button" class="ea-pill is-active" data-filter-tag="all"><span>ALL · ' + rows.length + "</span></button>" +
      sortedTags
        .map(function (tName) {
          return (
            '<button type="button" class="ea-pill" data-filter-tag="' + escapeAttr(tName) + '"><span>' +
            '<i class="ea-pill-dot" style="background:' + escapeAttr(tagMap[tName].color) + '"></i>' +
            escapeHtml(tName) + " · " + tagMap[tName].count +
            "</span></button>"
          );
        })
        .join("");

    notesSection.innerHTML =
      '<div class="ea-section-head">' +
      '  <div class="ea-section-title-wrap"><span class="ea-watermark">RECORDS</span><span class="ea-eyebrow">COMMAND LOG // ARCHIVE</span><h2 class="ea-section-title">Learning Records<em>Index</em></h2></div>' +
      '  <a class="ea-section-link" href="/tag.html" id="ea-notes-count"><span>Showing ' + rows.length + " / " + rows.length + " →</span></a>" +
      "</div>" +
      '<div class="ea-notes-controls">' +
      '  <div class="ea-filter-pills" role="group" aria-label="Filter by Tag">' + pillsHtml + "</div>" +
      '  <label class="ea-search-box" aria-label="Filter Records">' +
      '    <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>' +
      '    <input type="search" class="ea-search-input" id="ea-home-search" placeholder="Filter records...">' +
      "  </label>" +
      "</div>";

    var emptyState = document.createElement("div");
    emptyState.className = "ea-empty-state";
    emptyState.textContent = "NO MATCHING RECORDS FOUND IN ARCHIVE.";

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

    // Wire records filter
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
      countLink.innerHTML = "<span>Showing " + shown + " / " + rows.length + " →</span>";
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

    var hr = new Date().getHours();
    var phaseEl = document.getElementById("ea-dial-word");
    if (phaseEl) {
      phaseEl.textContent = hr < 5 ? "DARK" : hr < 12 ? "WAXING" : hr < 18 ? "CREST" : hr < 22 ? "HALF" : "FULL";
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
      '<a class="ea-post-back" href="/">← Back to All Records</a>' +
      "<h1>" + escapeHtml(titleText) + "</h1>" +
      '<div class="ea-post-meta">' +
      "  <span>~" + textLen + " CHARS</span>" +
      "  <span>//</span>" +
      "  <span>" + readMin + " MIN READ</span>" +
      (issueUrl ? '  <span>//</span><a href="' + escapeAttr(issueUrl) + '" target="_blank" rel="noopener">GITHUB ISSUE ↗</a>' : "") +
      "</div>";

    var layout = document.createElement("div");
    layout.className = "ea-post-layout ea-reveal ea-reveal-delay-1";
    var card = document.createElement("article");
    card.className = "ea-post-card";
    content.insertBefore(hero, postBody);
    content.insertBefore(layout, postBody);
    card.appendChild(postBody);
    layout.appendChild(card);

    var headings = Array.prototype.slice.call(postBody.querySelectorAll("h1, h2, h3"));
    if (headings.length >= 2) {
      layout.classList.add("has-toc");
      var toc = document.createElement("aside");
      toc.className = "ea-toc";
      toc.setAttribute("aria-label", "Table of Contents");
      toc.innerHTML = '<p class="ea-toc-title">On This Page</p>';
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

    var imgs = postBody.querySelectorAll("img");
    if (imgs.length > 0) {
      var lb = document.createElement("div");
      lb.id = "ea-lightbox";
      lb.innerHTML = '<img alt="Zoomed preview">';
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

    var outro = document.createElement("div");
    outro.className = "ea-post-outro";
    outro.innerHTML =
      "<p>END OF RECORD // READY FOR THE VELVET ARCADE?</p>" +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
      '  <a class="ea-btn ea-btn-ghost" href="/"><span>← All Records</span></a>' +
      '  <a class="ea-btn ea-btn-primary" href="/games/"><span>Enter Arcade ↗</span></a>' +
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
      '  <div><span class="ea-eyebrow">TAXONOMY // RETRIEVAL</span><h1 class="ea-tag-heading" id="ea-tag-heading">Tag Index</h1></div>' +
      '  <form class="ea-tag-search-form" id="ea-tag-form">' +
      '    <label class="ea-search-box">' +
      '      <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>' +
      '      <input type="search" class="ea-search-input" id="ea-tag-input" placeholder="Search keyword...">' +
      "    </label>" +
      '    <button type="submit" class="ea-btn ea-btn-primary" style="padding:8px 18px;font-size:12.5px;"><span>Search</span></button>' +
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
          var color = btn.style.backgroundColor || "#00d8ff";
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

  /* ---- Normalize Footer to English ---- */
  function normalizeFooter() {
    var runday = document.getElementById("runday");
    if (runday && runday.textContent) {
      runday.textContent = runday.textContent.replace("网站运行", "ONLINE").replace("天", "DAYS");
    }
    var cmBtn = document.getElementById("cmButton");
    if (cmBtn && cmBtn.textContent) {
      cmBtn.textContent = cmBtn.textContent.replace("评论", "Comments");
    }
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
    normalizeFooter();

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
