// ─────────────────────────────────────────────────────────────
//  Todo o conteúdo do site fica aqui. Edite à vontade.
//  Cada texto tem versão "pt" e "en".
// ─────────────────────────────────────────────────────────────
window.CONTENT = {
  i18n: {
    pt: {
      skip: "Pular para o conteúdo",
      "nav.about": "sobre",
      "nav.stack": "stack",
      "nav.work": "experiência",
      "nav.projects": "projetos",
      "nav.contact": "contato",
      "hero.status": "Recife, PE · aberto a conversas",
      "hero.hi": "Olá, eu sou",
      "hero.lede":
        "AI Software Engineer na <strong>Pronet</strong>. Construo <em>sistemas agênticos</em> — agentes que raciocinam, usam ferramentas e resolvem problemas reais — com Python, LangChain e LangGraph.",
      "hero.cta1": "Ver projetos",
      "hero.cta2": "Fale comigo",
      "about.title": "Sobre",
      "about.body":
        "<p>Sou engenheiro de software em Recife, focado em <strong>IA aplicada</strong>. No dia a dia, desenho e coloco em produção agentes baseados em LLMs: orquestração com LangGraph, integração com ferramentas e APIs, e todo o backend que faz isso funcionar de forma confiável.</p>" +
        "<p>Antes da IA tomar conta do meu tempo, passei por mobile (React Native, Flutter), web (Next.js, TypeScript), Java e até por <em>assembly x86</em> — só pela diversão. Gosto de entender as coisas desde a base.</p>" +
        "<p>Fora do código, sou do tipo que mantém um app só pra registrar os livros que lê. 📚</p>",
      "stack.title": "Stack",
      "work.title": "Experiência",
      "projects.title": "Projetos",
      "projects.more": "ver tudo no GitHub →",
      "projects.code": "Código",
      "projects.demo": "Ver app",
      "contact.title": "Contato",
      "contact.body":
        "Quer conversar sobre <em>agentes</em>, LLMs em produção ou um projeto novo? Me chama.",
      footer: "feito à mão com HTML, CSS e JS · hospedado no GitHub Pages",
    },
    en: {
      skip: "Skip to content",
      "nav.about": "about",
      "nav.stack": "stack",
      "nav.work": "experience",
      "nav.projects": "projects",
      "nav.contact": "contact",
      "hero.status": "Recife, Brazil · open to chat",
      "hero.hi": "Hi, I'm",
      "hero.lede":
        "AI Software Engineer at <strong>Pronet</strong>. I build <em>agentic systems</em> — agents that reason, use tools and solve real problems — with Python, LangChain and LangGraph.",
      "hero.cta1": "See projects",
      "hero.cta2": "Get in touch",
      "about.title": "About",
      "about.body":
        "<p>I'm a software engineer based in Recife, Brazil, focused on <strong>applied AI</strong>. Day to day I design and ship LLM-based agents: orchestration with LangGraph, tool and API integrations, and all the backend that makes it run reliably.</p>" +
        "<p>Before AI took over my time, I went through mobile (React Native, Flutter), web (Next.js, TypeScript), Java and even <em>x86 assembly</em> — just for fun. I like understanding things from the ground up.</p>" +
        "<p>Outside of code, I'm the kind of person who builds an app just to track the books I read. 📚</p>",
      "stack.title": "Stack",
      "work.title": "Experience",
      "projects.title": "Projects",
      "projects.more": "see everything on GitHub →",
      "projects.code": "Code",
      "projects.demo": "Get the app",
      "contact.title": "Contact",
      "contact.body":
        "Want to talk about <em>agents</em>, LLMs in production or a new project? Reach out.",
      footer: "handmade with HTML, CSS and JS · hosted on GitHub Pages",
    },
  },

  stack: [
    { group: { pt: "IA & LLMs", en: "AI & LLMs" }, items: ["LangChain", "LangGraph", "Agentes / Tool calling", "RAG", "Prompt engineering"] },
    { group: { pt: "Linguagens", en: "Languages" }, items: ["Python", "TypeScript", "JavaScript", "Java", "Dart", "C", "Assembly x86"] },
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
      title: "WordleX86",
      year: "2023",
      kind: { pt: "Jogo · bare metal", en: "Game · bare metal" },
      desc: {
        pt: "Wordle rodando direto em assembly x86, sem sistema operacional. Puro for fun.",
        en: "Wordle running straight on x86 assembly, no operating system. Just for fun.",
      },
      tags: ["Assembly x86", "NASM", "Docker"],
      code: "https://github.com/ThalesBezerra21/WordleX86",
      art: "wordle",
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
