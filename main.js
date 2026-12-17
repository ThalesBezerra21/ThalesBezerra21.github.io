(() => {
  const C = window.CONTENT;
  const root = document.documentElement;
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} },
  };

  let lang = store.get("lang") || ((navigator.language || "pt").toLowerCase().startsWith("pt") ? "pt" : "en");
  if (!C.i18n[lang]) lang = "pt";

  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const t = (k) => C.i18n[lang][k] ?? k;

  /* ---------- project cover art (generated SVG) ---------- */
  const arts = {
    psy: () => {
      // balão de pensamento com pensamentos selecionados e um trecho destacado
      let s = `<path d="M110 22 h200 a14 14 0 0 1 14 14 v62 a14 14 0 0 1 -14 14 h-176 l-16 14 v-14 h-8 a14 14 0 0 1 -14 -14 v-62 a14 14 0 0 1 14 -14 z" fill="var(--card)" stroke="var(--line)"/>`;
      [44, 66, 88].forEach((y, i) => {
        const on = i !== 1;
        s += `<rect x="122" y="${y - 7}" width="14" height="14" rx="4" fill="${on ? "var(--accent)" : "none"}" stroke="${on ? "var(--accent)" : "var(--line)"}"/>`;
        if (on) s += `<path d="M125.5 ${y} l3 3 l5 -6" fill="none" stroke="var(--card)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`;
        s += `<rect x="146" y="${y - 3}" width="${[130, 96, 150][i]}" height="6" rx="3" fill="var(--line)"/>`;
      });
      s += `<rect x="188" y="${88 - 6}" width="70" height="12" rx="3" fill="var(--accent-soft)"/>`;
      s += `<circle cx="104" cy="134" r="5" fill="var(--card)" stroke="var(--line)"/><circle cx="92" cy="144" r="3" fill="var(--card)" stroke="var(--line)"/>`;
      return s;
    },
    launcher: () => {
      // celular com 4 blocos grandes e o cadeado no canto
      let s = `<rect x="160" y="8" width="100" height="136" rx="16" fill="var(--card)" stroke="var(--line)"/>`;
      s += `<rect x="172" y="24" width="34" height="7" rx="3.5" fill="var(--line)"/>`;
      s += `<circle cx="242" cy="27" r="7" fill="none" stroke="var(--accent)"/>`;
      s += `<path d="M239 27 v-2.5 a3 3 0 0 1 6 0 V27" fill="none" stroke="var(--accent)" stroke-width="1.2"/>`;
      [[172, 44], [214, 44], [172, 86], [214, 86]].forEach(([x, y], i) => {
        s += `<rect x="${x}" y="${y}" width="34" height="34" rx="8" fill="${i === 0 ? "var(--accent-soft)" : "var(--card)"}" stroke="${i === 0 ? "var(--accent)" : "var(--line)"}"/>`;
        s += `<circle cx="${x + 17}" cy="${y + 14}" r="6" fill="${i === 0 ? "var(--accent)" : "var(--line)"}"/>`;
        s += `<rect x="${x + 9}" y="${y + 24}" width="16" height="4" rx="2" fill="var(--line)"/>`;
      });
      return s;
    },
    prova: () => {
      let s = "";
      for (let i = 0; i < 3; i++) {
        const x = 110 + i * 26, y = 18 + i * 10;
        s += `<rect x="${x}" y="${y}" width="120" height="150" rx="8" fill="var(--card)" stroke="var(--line)"/>`;
      }
      for (let i = 0; i < 5; i++) {
        const y = 62 + i * 20;
        s += `<circle cx="178" cy="${y}" r="5" fill="${i === 1 || i === 3 ? "var(--accent)" : "none"}" stroke="var(--accent)"/>`;
        s += `<rect x="190" y="${y - 3}" width="${40 + (i * 13) % 30}" height="6" rx="3" fill="var(--line)"/>`;
      }
      return s;
    },
    class: () => {
      let s = "";
      const g = ["MA", "MPA", "MANA", "MA", "MPA", "MA", "MA", "MANA", "MPA", "MA", "MA", "MPA"];
      g.forEach((v, i) => {
        const x = 70 + (i % 6) * 48, y = 34 + Math.floor(i / 6) * 48;
        const on = v === "MA";
        s += `<rect x="${x}" y="${y}" width="40" height="40" rx="8" fill="${on ? "var(--accent-soft)" : "var(--card)"}" stroke="${on ? "var(--accent)" : "var(--line)"}"/>`;
        s += `<text x="${x + 20}" y="${y + 24}" text-anchor="middle" font-family="DM Mono" font-size="10" fill="${on ? "var(--accent)" : "var(--muted)"}">${v}</text>`;
      });
      return s;
    },
    shelf: () => {
      let s = `<rect x="60" y="128" width="300" height="4" rx="2" fill="var(--line)"/>`;
      const w = [18, 26, 14, 22, 30, 16, 24, 20, 28, 15, 22];
      let x = 76;
      w.forEach((bw, i) => {
        const h = 60 + ((i * 37) % 40);
        const tilt = i === 7 ? `transform="rotate(-12 ${x + bw} 128)"` : "";
        s += `<rect x="${x}" y="${128 - h}" width="${bw}" height="${h}" rx="3" ${tilt} fill="${i % 4 === 1 ? "var(--accent)" : "var(--card)"}" stroke="var(--line)"/>`;
        x += bw + 4;
      });
      return s;
    },
    yt: () => `
      <rect x="130" y="30" width="160" height="90" rx="14" fill="var(--card)" stroke="var(--line)"/>
      <path d="M198 58 L228 75 L198 92 Z" fill="var(--accent)"/>
      <path d="M210 128 v10 m-8 -6 l8 8 l8 -8" stroke="var(--accent)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="130" y="128" width="50" height="6" rx="3" fill="var(--line)"/><rect x="240" y="128" width="50" height="6" rx="3" fill="var(--line)"/>`,
    mines: () => {
      const map = ["1 1 0 0 1 F 1", "F 2 1 0 1 1 1", "2 F 1 0 0 0 0", "1 1 1 0 0 ? ?"];
      let s = "";
      map.forEach((r, j) => r.split(" ").forEach((c, i) => {
        const x = 92 + i * 34, y = 10 + j * 34;
        const hidden = c === "?" || c === "F";
        s += `<rect x="${x}" y="${y}" width="30" height="30" rx="5" fill="${hidden ? "var(--line)" : "var(--card)"}" stroke="var(--line)"/>`;
        if (c === "F") s += `<path d="M${x + 12} ${y + 22} V${y + 8} L${x + 22} ${y + 12} L${x + 12} ${y + 16}" fill="var(--accent)" stroke="var(--accent)" stroke-width="1.5"/>`;
        else if (c !== "0" && c !== "?") s += `<text x="${x + 15}" y="${y + 20}" text-anchor="middle" font-family="DM Mono" font-size="13" fill="var(--muted)">${c}</text>`;
      }));
      return s;
    },
  };
  const svgArt = (k) => `<svg viewBox="0 0 420 150" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${(arts[k] || (() => ""))()}</svg>`;

  /* ---------- hand-drawn bits ---------- */
  const circleSvg = () => `<svg class="scrawl" viewBox="0 0 220 80" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M28 44 C 14 20, 90 6, 160 10 C 214 14, 218 52, 168 64 C 110 78, 30 74, 12 52 C 2 38, 40 18, 96 14"/></svg>`;
  const squiggleSvg = () => `<svg class="squig" viewBox="0 0 200 14" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M3 9 C 22 2, 34 13, 52 7 S 84 2, 104 8 S 140 13, 160 6 S 188 4, 197 8"/></svg>`;
  function decorate() {
    document.querySelectorAll(".circled:not(.done)").forEach((el) => { el.classList.add("done"); el.insertAdjacentHTML("beforeend", circleSvg()); });
    document.querySelectorAll(".squiggle:not(.done)").forEach((el) => { el.classList.add("done"); el.insertAdjacentHTML("beforeend", squiggleSvg()); });
  }

  /* ---------- render ---------- */
  function render() {
    root.lang = lang === "pt" ? "pt-BR" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    document.querySelectorAll("[data-i18n-html]").forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)));
    document.getElementById("lang-toggle").textContent = lang === "pt" ? "EN" : "PT";

    document.getElementById("stack-grid").innerHTML = C.stack.map((g) => `
      <div class="tool-row reveal"><h3 class="hand">${esc(g.group[lang])}</h3>
      <p>${g.items.map((i) => `<span>${esc(i)}</span>`).join('<i aria-hidden="true"> / </i>')}</p></div>`).join("");

    document.getElementById("timeline").innerHTML = C.work.map((w) => `
      <li class="reveal"><span class="when hand">${esc(w.when[lang])}</span>
      <div><h3>${esc(w.role)} <em>— ${esc(w.org)}</em></h3><p>${esc(w.desc[lang])}</p></div></li>`).join("");

    document.getElementById("project-list").innerHTML = C.projects.map((p, i) => `
      <article class="card reveal">
        <span class="tape" aria-hidden="true"></span>
        <div class="card-top"><span class="no">nº ${String(i + 1).padStart(2, "0")}</span><span class="kind">${esc(p.kind[lang])} · ${esc(p.year)}</span></div>
        <div class="art">${svgArt(p.art)}</div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.desc[lang])}</p>
        <p class="tags">${p.tags.map(esc).join(" · ")}</p>
        <div class="links">
          ${p.code ? `<a href="${p.code}" target="_blank" rel="noopener">${t("projects.code")} ↗</a>` : ""}
          ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener">${t(p.demoLabel || "projects.demo")} ↗</a>` : ""}
        </div>
      </article>`).join("");

    decorate();
    observeReveal();
  }

  /* ---------- reveal on scroll ---------- */
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 })
    : null;
  function observeReveal() {
    document.querySelectorAll(".reveal:not(.in)").forEach((el, i) => {
      el.style.transitionDelay = `${(i % 6) * 60}ms`;
      io ? io.observe(el) : el.classList.add("in");
    });
  }
  document.querySelectorAll(".head, .prose, .contact-big, .contact-sub, .contact-links, .hero-text, .polaroid, .margin-note").forEach((el) => el.classList.add("reveal"));

  /* ---------- toggles ---------- */
  document.getElementById("lang-toggle").addEventListener("click", () => {
    lang = lang === "pt" ? "en" : "pt";
    store.set("lang", lang);
    render();
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
  });
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    store.set("theme", next);
  });

  /* ---------- nav state ---------- */
  const links = [...document.querySelectorAll(".top ul a")];
  const onScroll = () => {
    let cur = "";
    document.querySelectorAll("main section[id]").forEach((s) => { if (s.getBoundingClientRect().top < 160) cur = s.id; });
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
  };
  addEventListener("scroll", onScroll, { passive: true });

  /* ---------- partículas ---------- */
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function graphBg() {
    const cv = document.getElementById("graph");
    if (!cv) return;
    const ctx = cv.getContext("2d");
    let W, H, nodes, dpr;
    const N = innerWidth < 700 ? 22 : 46;
    const resize = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = Array.from({ length: N }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
        r: 1.5 + Math.random() * 2, p: Math.random(),
      }));
    };
    resize();
    addEventListener("resize", resize);
    const cssVar = (v) => getComputedStyle(root).getPropertyValue(v).trim();
    let pulses = [];
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const a = cssVar("--pen"), l = cssVar("--ink-soft");
      for (let i = 0; i < N; i++) {
        const n = nodes[i];
        if (!reduced) { n.x += n.vx; n.y += n.vy; }
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
        for (let j = i + 1; j < N; j++) {
          const m = nodes[j], d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < 150) {
            ctx.globalAlpha = (1 - d / 150) * 0.28;
            ctx.strokeStyle = l; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(m.x, m.y); ctx.stroke();
            if (!reduced && Math.random() < 0.0008 && pulses.length < 8) pulses.push({ a: n, b: m, t: 0 });
          }
        }
      }
      ctx.globalAlpha = 1;
      pulses = pulses.filter((p) => (p.t += 0.02) < 1);
      pulses.forEach((p) => {
        const x = p.a.x + (p.b.x - p.a.x) * p.t, y = p.a.y + (p.b.y - p.a.y) * p.t;
        ctx.fillStyle = a; ctx.beginPath(); ctx.arc(x, y, 2.5, 0, 7); ctx.fill();
      });
      nodes.forEach((n) => {
        ctx.fillStyle = n.p > 0.8 ? a : l;
        ctx.globalAlpha = n.p > 0.8 ? 0.85 : 0.45;
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, 7); ctx.fill();
      });
      ctx.globalAlpha = 1;
      if (!reduced) requestAnimationFrame(draw);
    };
    draw();
  }

  document.getElementById("year").textContent = new Date().getFullYear();
  render();
  onScroll();
  graphBg();
})();
