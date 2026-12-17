// ─────────────────────────────────────────────────────────────
//  Todo o conteúdo do site fica aqui. Edite à vontade.
//  Cada texto tem versão "pt" e "en".
// ─────────────────────────────────────────────────────────────
window.CONTENT = {
  i18n: {
    pt: {
      skip: "Pular para o conteúdo",
      "nav.about": "sobre",
      "nav.stack": "ferramentas",
      "nav.work": "trabalho",
      "nav.projects": "projetos",
      "nav.contact": "contato",
      "theme.night": "noite",
      "theme.day": "dia",
      "hero.status": "Recife, PE — aberto a conversas",
      "hero.lede":
        "Engenheiro de software na <strong>Pronet</strong>. Hoje passo os dias construindo <span class=\"squiggle\">agentes</span>: programas que raciocinam, usam ferramentas e resolvem problemas de verdade, com Python, LangChain e LangGraph.",
      "hero.cta1": "ver o que eu fiz ↓",
      "hero.cta2": "me mande um oi →",
      "hero.caption": "esse sou eu :)",
      "hero.note": "antes da IA: mobile, web, Java… um pouco de tudo",
      "about.aside": "um pouco de mim",
      "about.title": "Sobre",
      "about.body":
        "<p>Sou engenheiro de software em Recife, focado em <strong>IA aplicada</strong>. No dia a dia, desenho e coloco em produção agentes baseados em LLMs: orquestração com LangGraph, integração com ferramentas e APIs, e todo o backend que faz isso funcionar de forma confiável.</p>" +
        "<p>Antes da IA tomar conta do meu tempo, passei por mobile (React Native, Flutter), web (Next.js, TypeScript) e Java. Gosto de entender as coisas desde a base.</p>" +
        "<p>Fora do código, sou do tipo que <span class=\"circled\">faz um app</span> só pra registrar os livros que lê.</p>",
      "stack.aside": "o que tem na caixa",
      "stack.title": "Ferramentas",
      "work.aside": "onde eu bato ponto",
      "work.title": "Trabalho",
      "projects.aside": "alguns por trabalho, outros por pura diversão",
      "projects.title": "Projetos",
      "projects.more": "tem mais no GitHub →",
      "projects.code": "código",
      "projects.demo": "baixar o app",
      "projects.site": "abrir o site",
      "contact.aside": "prometo responder",
      "contact.title": "Bora <span class=\"circled\">conversar</span>?",
      "contact.body":
        "Sobre <em>agentes</em>, LLMs em produção, um projeto novo ou livros bons. Me chama em qualquer um desses:",
      footer: "Recife, PE · Brasil",
    },
    en: {
      skip: "Skip to content",
      "nav.about": "about",
      "nav.stack": "toolbox",
      "nav.work": "work",
      "nav.projects": "projects",
      "nav.contact": "contact",
      "theme.night": "night",
      "theme.day": "day",
      "hero.status": "Recife, Brazil — open to chat",
      "hero.lede":
        "Software engineer at <strong>Pronet</strong>. These days I spend my time building <span class=\"squiggle\">agents</span>: programs that reason, use tools and solve real problems, with Python, LangChain and LangGraph.",
      "hero.cta1": "see what I've made ↓",
      "hero.cta2": "say hi →",
      "hero.caption": "that's me :)",
      "hero.note": "before AI: mobile, web, Java… a bit of everything",
      "about.aside": "a bit about me",
      "about.title": "About",
      "about.body":
        "<p>I'm a software engineer based in Recife, Brazil, focused on <strong>applied AI</strong>. Day to day I design and ship LLM-based agents: orchestration with LangGraph, tool and API integrations, and all the backend that makes it run reliably.</p>" +
        "<p>Before AI took over my time, I went through mobile (React Native, Flutter), web (Next.js, TypeScript) and Java. I like understanding things from the ground up.</p>" +
        "<p>Outside of code, I'm the kind of person who <span class=\"circled\">builds an app</span> just to track the books I read.</p>",
      "stack.aside": "what's in the box",
      "stack.title": "Toolbox",
      "work.aside": "where I clock in",
      "work.title": "Work",
      "projects.aside": "some for work, some just for fun",
      "projects.title": "Projects",
      "projects.more": "more on GitHub →",
      "projects.code": "code",
      "projects.demo": "get the app",
      "projects.site": "open the site",
      "contact.aside": "I promise to reply",
      "contact.title": "Let's <span class=\"circled\">talk</span>?",
      "contact.body":
        "About <em>agents</em>, LLMs in production, a new project or good books. Reach me on any of these:",
      footer: "Recife, Brazil",
    },
  },

  stack: [
    { group: { pt: "IA & LLMs", en: "AI & LLMs" }, items: ["LangChain", "LangGraph", "Agents & tool calling", "RAG", "Prompt engineering"] },
    { group: { pt: "Linguagens", en: "Languages" }, items: ["Python", "TypeScript", "JavaScript", "Java", "Dart", "C"] },
    { group: { pt: "Web & Backend", en: "Web & Backend" }, items: ["Next.js", "React", "Node.js", "Drizzle ORM", "SQLite", "Tailwind CSS"] },
    { group: { pt: "Mobile", en: "Mobile" }, items: ["React Native", "Expo", "Flutter"] },
    { group: { pt: "Qualidade & DevOps", en: "Quality & DevOps" }, items: ["Playwright", "Cucumber / BDD", "Docker", "Git", "Linux / WSL"] },
  ],

  // Adicione mais experiências (e datas) aqui — a mais recente primeiro.
  work: [
    {
      when: { pt: "Atual", en: "Present" },
      role: "AI Software Engineer",
      org: "Pronet",
      desc: {
        pt: "Desenvolvimento de sistemas agênticos com Python, LangChain e LangGraph — do desenho do fluxo do agente à integração com ferramentas e APIs.",
        en: "Building agentic systems with Python, LangChain and LangGraph — from agent flow design to tool and API integrations.",
      },
    },
  ],

  projects: [
    {
      title: "psy.ai",
      year: "2026",
      kind: { pt: "Web app · IA", en: "Web app · AI" },
      desc: {
        pt: "Ferramenta de autorreflexão baseada em TCC: você descreve uma situação, escolhe os pensamentos automáticos que reconhece e a IA aponta as distorções cognitivas por trás deles. Sem banco de dados: o histórico fica no navegador, e a chave da API fica protegida num proxy serverless.",
        en: "CBT-based self-reflection tool: describe a situation, pick the automatic thoughts you recognize, and the AI points out the cognitive distortions behind them. No database: history stays in the browser, and the API key is kept behind a serverless proxy.",
      },
      tags: ["React", "Vite", "OpenRouter", "OpenAI SDK", "Vercel Functions", "localStorage"],
      demo: "https://psy-ai.vercel.app/",
      demoLabel: "projects.site",
      art: "psy",
    },
    {
      title: "Modo Simples",
      year: "2026",
      kind: { pt: "Launcher Android", en: "Android launcher" },
      desc: {
        pt: "Launcher inspirado no Acesso Assistido do iPhone: só os apps escolhidos, em blocos grandes, e PIN para voltar ao celular normal. Com bloqueio total e resumo diário de uso.",
        en: "Launcher inspired by iPhone's Assistive Access: only the chosen apps, in large tiles, and a PIN to get back to the regular phone. With full lockdown and a daily usage summary.",
      },
      tags: ["Kotlin", "Android", "Device Policy", "Lock Task Mode"],
      code: "https://github.com/ThalesBezerra21/modo-simples-launcher",
      art: "launcher",
    },
    {
      title: "Vibe Prova",
      year: "2026",
      kind: { pt: "Web app", en: "Web app" },
      desc: {
        pt: "Banco de questões, montagem de provas com PDFs embaralhados em múltiplas versões e correção automática a partir de planilhas CSV.",
        en: "Question bank, exam builder with shuffled multi-version PDFs and automatic grading from CSV answer sheets.",
      },
      tags: ["Next.js", "Drizzle", "SQLite", "react-pdf", "Playwright", "Cucumber"],
      code: "https://github.com/ThalesBezerra21/vibe_prova",
      art: "prova",
    },
    {
      title: "Vibe Class",
      year: "2026",
      kind: { pt: "Web app", en: "Web app" },
      desc: {
        pt: "Gestão educacional: alunos, turmas, matrículas e avaliações por critério, com fila de e-mails assíncrona notificando novas notas.",
        en: "School management: students, classes, enrollments and rubric-based grading, with an async email queue notifying new grades.",
      },
      tags: ["Next.js", "TypeScript", "shadcn/ui", "node-cron", "Nodemailer", "BDD"],
      code: "https://github.com/ThalesBezerra21/vibe_class",
      art: "class",
    },
    {
      title: "Shelfmate",
      year: "2024",
      kind: { pt: "App mobile · Play Store", en: "Mobile app · Play Store" },
      desc: {
        pt: "App de acompanhamento de leitura: livros lendo e lidos, estatísticas, busca pela API do Google Books e armazenamento local.",
        en: "Reading tracker: books in progress and finished, stats, Google Books API search and local storage.",
      },
      tags: ["React Native", "Expo", "Google Books API"],
      code: "https://github.com/ThalesBezerra21/shelfmate",
      demo: "https://play.google.com/store/apps/details?id=com.thalesbezerra.booktracker",
      art: "shelf",
    },
    {
      title: "YouTube Downloader",
      year: "2025",
      kind: { pt: "CLI", en: "CLI" },
      desc: {
        pt: "Script interativo no terminal para baixar vídeo (MP4) ou áudio (MP3) do YouTube, com escolha de qualidade e downloads em lote.",
        en: "Interactive terminal script to download YouTube video (MP4) or audio (MP3), with quality selection and batch downloads.",
      },
      tags: ["Python", "FFmpeg", "CLI"],
      code: "https://github.com/ThalesBezerra21/youtube-downloader-python",
      art: "yt",
    },
    {
      title: "Campo Minado",
      year: "2021",
      kind: { pt: "Jogo desktop", en: "Desktop game" },
      desc: {
        pt: "O clássico campo minado implementado em Java — um dos meus primeiros projetos.",
        en: "The classic minesweeper implemented in Java — one of my first projects.",
      },
      tags: ["Java", "OOP"],
      code: "https://github.com/ThalesBezerra21/CampoMinado",
      art: "mines",
    },
  ],
};
