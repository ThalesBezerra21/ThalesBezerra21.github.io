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
        s += `<text x="${x + 20}" y="${y + 24}" text-anchor="middle" font-family="JetBrains Mono" font-size="10" fill="${on ? "var(--accent)" : "var(--muted)"}">${v}</text>`;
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
    wordle: () => {
      const rows = ["CRANE", "SHOUT", "ASSEM"];
      const st = [[0, 2, 1, 0, 0], [1, 0, 0, 0, 2], [2, 2, 2, 2, 2]];
      let s = "";
      rows.forEach((r, j) => [...r].forEach((ch, i) => {
        const x = 128 + i * 34, y = 22 + j * 36, v = st[j][i];
        const fill = v === 2 ? "var(--accent)" : v === 1 ? "var(--accent-soft)" : "var(--card)";
        const col = v === 2 ? "var(--accent-ink)" : "var(--text)";
        s += `<rect x="${x}" y="${y}" width="30" height="30" rx="4" fill="${fill}" stroke="${v ? "var(--accent)" : "var(--line)"}"/>`;
        s += `<text x="${x + 15}" y="${y + 20}" text-anchor="middle" font-family="JetBrains Mono" font-weight="700" font-size="14" fill="${col}">${ch}</text>`;
      }));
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
        else if (c !== "0" && c !== "?") s += `<text x="${x + 15}" y="${y + 20}" text-anchor="middle" font-family="JetBrains Mono" font-size="13" fill="var(--muted)">${c}</text>`;
      }));
      return s;
    },
  };
  const svgArt = (k) => `<svg viewBox="0 0 420 150" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${(arts[k] || (() => ""))()}</svg>`;

  /* ---------- render ---------- */
  function render() {
    root.lang = lang === "pt" ? "pt-BR" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
    document.querySelectorAll("[data-i18n-html]").forEach((el) => (el.innerHTML = t(el.dataset.i18nHtml)));
    document.getElementById("lang-toggle").textContent = lang === "pt" ? "EN" : "PT";

    document.getElementById("stack-grid").innerHTML = C.stack.map((g) => `
      <div class="stack-card reveal"><h3>${esc(g.group[lang])}</h3>
      <div class="tags">${g.items.map((i) => `<span class="tag">${esc(i)}</span>`).join("")}</div></div>`).join("");

    document.getElementById("timeline").innerHTML = C.work.map((w) => `
      <li class="reveal"><span class="when">${esc(w.when[lang])}</span>
      <h3>${esc(w.role)} <span>· ${esc(w.org)}</span></h3><p>${esc(w.desc[lang])}</p></li>`).join("");

    document.getElementById("project-list").innerHTML = C.projects.map((p) => `
      <article class="project reveal">
        <div class="art">${svgArt(p.art)}</div>
        <div class="body">
          <div class="meta"><b>${esc(p.year)}</b><span>${esc(p.kind[lang])}</span></div>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.desc[lang])}</p>
          <div class="tags">${p.tags.map((x) => `<span class="tag">${esc(x)}</span>`).join("")}</div>
          <div class="links">
            ${p.code ? `<a href="${p.code}" target="_blank" rel="noopener">${t("projects.code")} ↗</a>` : ""}
            ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener">${t("projects.demo")} ↗</a>` : ""}
          </div>
        </div>
      </article>`).join("");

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
  document.querySelectorAll(".section-head, .about-grid, .contact-big, .contact-links").forEach((el) => el.classList.add("reveal"));

  /* ---------- toggles ---------- */
  document.getElementById("lang-toggle").addEventListener("click", () => {
    lang = lang === "pt" ? "en" : "pt";
    store.set("lang", lang);
    render();
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
    startTerminal();
  });
  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    store.set("theme", next);
  });

  /* ---------- nav state ---------- */
  const nav = document.querySelector(".nav");
  const links = [...document.querySelectorAll(".nav ul a")];
  const onScroll = () => {
    nav.classList.toggle("scrolled", scrollY > 10);
    let cur = "";
    document.querySelectorAll("main section[id]").forEach((s) => { if (s.getBoundingClientRect().top < 140) cur = s.id; });
    links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
  };
  addEventListener("scroll", onScroll, { passive: true });

  /* ---------- typing terminal ---------- */
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const script = {
    pt: [
      ["c", "# um agente simples com LangGraph\n"],
      ["k", "from"], ["", " langgraph.graph "], ["k", "import"], ["", " StateGraph\n\n"],
      ["", "graph = StateGraph(State)\n"],
      ["", "graph.add_node("], ["s", '"pensar"'], ["", ", llm_com_ferramentas)\n"],
      ["", "graph.add_node("], ["s", '"agir"'], ["", ", executar_ferramentas)\n"],
      ["", "graph.add_conditional_edges("], ["s", '"pensar"'], ["", ", precisa_agir)\n"],
      ["", "graph.add_edge("], ["s", '"agir"'], ["", ", "], ["s", '"pensar"'], ["", ")\n\n"],
      ["", "agente = graph.compile()\n"],
      ["", "agente.invoke({"], ["s", '"tarefa"'], ["", ": "], ["s", '"resolver problemas reais"'], ["", "})\n\n"],
      ["k", "> "], ["s", "✓ pronto para produção"],
    ],
    en: [
      ["c", "# a simple agent with LangGraph\n"],
      ["k", "from"], ["", " langgraph.graph "], ["k", "import"], ["", " StateGraph\n\n"],
      ["", "graph = StateGraph(State)\n"],
      ["", "graph.add_node("], ["s", '"think"'], ["", ", llm_with_tools)\n"],
      ["", "graph.add_node("], ["s", '"act"'], ["", ", run_tools)\n"],
      ["", "graph.add_conditional_edges("], ["s", '"think"'], ["", ", should_act)\n"],
      ["", "graph.add_edge("], ["s", '"act"'], ["", ", "], ["s", '"think"'], ["", ")\n\n"],
      ["", "agent = graph.compile()\n"],
      ["", "agent.invoke({"], ["s", '"task"'], ["", ": "], ["s", '"solve real problems"'], ["", "})\n\n"],
      ["k", "> "], ["s", "✓ ready for production"],
    ],
  };
  let termTimer;
  function startTerminal() {
    const el = document.getElementById("term");
    if (!el) return;
    clearTimeout(termTimer);
    const parts = script[lang];
    const full = () => parts.map(([c, s]) => (c ? `<span class="${c}">${esc(s)}</span>` : esc(s))).join("");
    if (reduced) { el.innerHTML = full() + '<span class="cursor"></span>'; return; }
    let pi = 0, ci = 0;
    const step = () => {
      if (pi >= parts.length) { el.innerHTML = full() + '<span class="cursor"></span>'; return; }
      ci++;
      if (ci > parts[pi][1].length) { pi++; ci = 0; return (termTimer = setTimeout(step, 0)); }
      const done = parts.slice(0, pi).map(([c, s]) => (c ? `<span class="${c}">${esc(s)}</span>` : esc(s))).join("");
      const [c, s] = parts[pi];
      const cur = esc(s.slice(0, ci));
      el.innerHTML = done + (c ? `<span class="${c}">${cur}</span>` : cur) + '<span class="cursor"></span>';
      termTimer = setTimeout(step, s[ci - 1] === "\n" ? 120 : 18 + Math.random() * 30);
    };
    step();
  }

  /* ---------- agent graph background ---------- */
  function graphBg() {
    const cv = document.getElementById("graph");
    if (!cv) return;
    const ctx = cv.getContext("2d");
    let W, H, nodes, dpr;
    const N = innerWidth < 700 ? 22 : 44;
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
    const col = () => getComputedStyle(root).getPropertyValue("--accent").trim();
    const lineCol = () => getComputedStyle(root).getPropertyValue("--muted").trim();
    let pulses = [];
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const a = col(), l = lineCol();
      for (let i = 0; i < N; i++) {
        const n = nodes[i];
        if (!reduced) { n.x += n.vx; n.y += n.vy; }
        if (n.x < 0 || n.x > W) n.vx *= -1;
        if (n.y < 0 || n.y > H) n.vy *= -1;
        for (let j = i + 1; j < N; j++) {
          const m = nodes[j], d = Math.hypot(n.x - m.x, n.y - m.y);
          if (d < 150) {
            ctx.globalAlpha = (1 - d / 150) * 0.35;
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
        ctx.globalAlpha = n.p > 0.8 ? 0.9 : 0.5;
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
  startTerminal();
  graphBg();
})();
