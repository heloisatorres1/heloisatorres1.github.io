/**
 * All visible text, in both languages. Copy follows the verified content: nothing here
 * should claim more than the résumé or the public repositories show.
 */

export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/heloisa-torres-94250814a',
  github: 'https://github.com/heloisatorres1',
};

export const LOCALES = {
  en: {
    lang: 'en',
    label: 'English',
    title: 'Heloisa Oller Torres · QA Test Lead / Senior QA',
    description:
      'Portfolio of Heloisa Oller Torres, QA Test Lead and Senior QA with 6+ years in game QA: experience, games worked on, and public QA projects.',
    skip: 'Skip to content',
    nav: { label: 'Sections', about: 'About', experience: 'Experience', how: 'How I work', projects: 'Projects', news: 'Updates', contact: 'Contact' },
    langSwitch: 'Language',
    hero: {
      eyebrow: 'QA Test Lead / Senior QA',
      headline: 'I help teams deliver quality experiences.',
      intro:
        "I'm Heloisa, a QA Test Lead and Senior QA with 6+ years in game QA, bringing team leadership, hands-on testing and automation to games and software.",
      explore: 'Explore my work',
      resume: 'Download résumé',
      resumeFile: 'resume/resume-heloisa-oller-torres-en.pdf',
      resumeHint: 'PDF, English',
      demo: 'Watch automation demo',
      portraitAlt: 'Heloisa Oller Torres',
      expertiseLabel: 'Expertise',
      expertise: ['QA leadership', 'Exploratory testing', 'Automation', 'Performance', 'ISTQB CTFL'],
    },
    experience: {
      heading: 'Experience',
      jobs: [
        { company: 'Fortis Games', role: 'Test Lead', dates: 'Mar 2022 – Nov 2026', start: '2022-03', end: '2026-11', summary: 'Led internal and external QA teams, defined test strategy and supported releases with clear evidence.', highlights: [
          'Led internal and external QA teams (6+ testers) and vendors, managing two game projects at once.',
          'Worked on singleplayer and multiplayer games for mobile and PC, from development to soft launch.',
          'Defined test strategy and plans: functional, regression, smoke, exploratory, performance and telemetry testing on Unity, Godot and web games (PC and mobile).',
          'Built a CI smoke test and Playwright, Unity and Godot automations, plus GitHub Actions and Zapier workflows for TestRail test plans, Slack-to-ClickUp bug reports and QA alerts.',
          'Delivered weekly and delivery reports, and mentored testers on their career growth.',
        ] },
        { company: 'Oktagon Games', role: 'Assistant QA (Lead)', dates: 'Jan 2020 – Mar 2022', start: '2020-01', end: '2022-03', summary: 'Tested games from development to launch, contributing test cases, exploratory testing and actionable bug reports.', highlights: [
          'Supported QA on the live title Magic: Puzzle Quest and on Rapala Fishing, PIGGY: Hunt and Mini Golf: Battle Royale, from development to launch.',
          'Worked on singleplayer and multiplayer games for mobile and PC, including live ops games.',
          'Worked as QA lead on some games, from development to release.',
          'Ran exploratory, regression and smoke testing on PC (Windows, macOS) and mobile, contributing test cases and bug reports in Agile teams.',
        ] },
        { company: 'Veltec Soluções Tecnológicas', role: 'IT Intern', dates: 'Dec 2018 – Dec 2019', start: '2018-12', end: '2019-12' },
      ],
      education: 'Systems Analysis and Development, Instituto Federal do Paraná (2017–2019) · ISTQB Certified Tester Foundation Level',
      languages: 'Portuguese (native) · English (fluent)',
    },
    recommendations: {
      eyebrow: 'Recommendations',
      heading: 'What people I worked with say',
      more: 'Read the full recommendations on LinkedIn',
      roles: {
        kenneth: 'QA Manager, Fortis Games',
        rodrigo: 'Producer, Fortis Games',
        guilherme: 'QA Manager, Oktagon Games and Fortis Games',
        camila: 'Senior QA Lead, Fortis Games',
      },
      orgs: {
        kenneth: 'Previously at EA',
        rodrigo: 'Previously at PUGA Studios and Gazeus Games',
        guilherme: 'Now at Epic Games',
        camila: 'Now at Netflix Games',
      },
    },
    games: {
      heading: 'Games I worked on',
      caption: 'QA contributions at Oktagon Games. Short edits of gameplay published on YouTube; each clip credits its channel.',
      watch: 'Watch gameplay',
      full: 'Full video on YouTube',
      footage: 'Footage',
      pause: 'Pause previews',
      play: 'Play previews',
      close: 'Close',
      unreleased: {
        heading: "Unreleased games I've worked on",
        caption: 'Soft-launch gameplay (US and Philippines), recorded and published on YouTube by players.',
        video: 'Video',
        titles: { puzzle: 'Puzzle game', merge: 'Merge game', cozy: 'Multiplayer cozy game' },
      },
    },
    skills: {
      heading: 'Skills & tools',
      groups: [
        ['QA & leadership', ['Test strategy & planning', 'Test case design', 'Bug reporting', 'Root cause analysis', 'Risk management', 'Release tracking', 'Vendor management', 'Mentoring', 'Agile (Scrum, Kanban)']],
        ['Testing', ['Functional', 'Regression', 'Smoke', 'Exploratory', 'End-to-end', 'Performance', 'Telemetry', 'API', 'Accessibility', 'Cross-browser', 'BDD (Gherkin)']],
        ['Automation & AI', ['Playwright', 'TypeScript', 'Postman', 'Newman', 'Allure', 'axe', 'Unity', 'Godot', 'CI/CD', 'GitHub Actions', 'Git', 'Zapier', 'AI-assisted testing', 'Claude Code', 'MCP']],
        ['Test management', ['Jira', 'TestRail', 'QASE', 'Testmo', 'ClickUp', 'Slack', 'GitHub']],
        ['Platforms', ['Windows', 'macOS', 'iOS', 'Android', 'Web']],
      ],
    },
    personal: {
      eyebrow: 'Beyond QA',
      heading: 'A player first. A tester by curiosity.',
      text: [
        "I've been passionate about games and technology since I was a kid. I taught myself to use a computer and to play games, and that curiosity is still part of how I explore, learn and test.",
        'Away from the screen, I love making things by hand: keychains with shrink paper and Hama beads, and my own nails, fake nails included. I also enjoy makeup and watching videos about it.',
        'I love Pilates and swimming too. I learned to swim as an adult, and it was one of the best things I ever did.',
      ],
      lunaAlt: "Luna, Heloisa's brown dog, looking up at the camera",
    },
    how: {
      eyebrow: 'How I work',
      heading: 'AI speeds up my work. Quality stays my responsibility.',
      intro: 'AI is now part of everyday work at most companies, and I have adopted it too, but consciously. It is a powerful tool when used the right way, and I never trust it 100%.',
      steps: [
        ['Analyze and plan', 'I read the specs and documents and, with Claude, analyze the code. Then I build a risk-based test plan: happy paths, negative paths and edge cases, using techniques such as boundary values, equivalence partitioning and state transitions.'],
        ['Review everything', 'I check everything AI produces before I use it. When it reports a bug, I ask for evidence (steps, screenshots, logs) and reproduce it myself.'],
        ['Automate and prove', 'With the plan reviewed, I build the automation and QA tools with Claude. A test only counts when it passes reliably and fails when the bug is present, and it runs automatically in CI.'],
        ['Report with evidence', 'Every bug report has clear steps, expected and actual results, and evidence. Every release gets a clear recommendation, based on what was tested and the risks that remain.'],
      ],
      curious: "I'm curious by nature: I love exploring new tools and new ways to use AI. That curiosity is what led me to build the projects below.",
      closing: "AI doesn't replace QA work. It speeds up the process and gives me better tools to raise quality.",
    },
    projects: {
      heading: 'Projects you can explore',
      note: 'Personal projects, built with AI-assisted development under my QA direction. They are not products of, or endorsed by, any former employer.',
      source: 'Source code',
      opensNew: '(opens in a new tab)',
      thumbAlt: (name) => `Screenshot of ${name}`,
      items: {
        'cosplay-runway': { blurb: 'A Roblox dress-up game: each round spins a theme, players pick a character, build a cosplay from the Roblox catalog, walk the runway and vote with stars. In English and Portuguese, with 146 automated tests. Designed and tested by me, built with Claude.', label: 'Game', tags: ['Roblox', 'Multiplayer', 'Game design'], primary: 'Play on Roblox' },
        'midnight-clinic': { blurb: 'A cozy Unity game for phones and the browser: care for 30 magical visitors by dragging the right tool from the shelf. Designed and tested by me, built with Claude.', label: 'Game', tags: ['Unity', 'Mobile', 'Game design'], primary: 'Play on itch.io' },
        'pixel-swarm': { blurb: 'A playable puzzle game with QA built in, from game design and test strategy to reproducible bug evidence.', label: 'Game + QA', tags: ['Game design', 'Test strategy'], primary: 'Play demo' },
        'qa-workspace': { blurb: 'A QA workspace for findings, test runs and release recommendations backed by evidence.', label: 'Mock integrations', tags: ['Workflow design', 'Release decisions'], primary: 'View demo' },
        'performance-lab': { blurb: 'Explore performance sessions, synchronized telemetry and screenshots, comparisons and reports.', label: 'Simulated telemetry', tags: ['Performance analysis', 'Reporting'], primary: 'View demo' },
        'qa-skills': { blurb: 'QA workflows for web and games: test-case design with automation and CI/CD plans, root cause analysis with proven fixes, plus game testing with reproducible findings, screenshots, video and example reports.', label: 'AI-assisted QA workflows', tags: ['Test design', 'Bug evidence', 'Test reports'], primary: 'View reports' },
      },
    },
    featured: {
      status: 'Published · runs every night',
      headline: 'From test strategy to reproducible web testing.',
      text: 'A web and API testing project on four public systems: test plan, exploratory testing and traceable test cases; Playwright automation in four browsers; API tests in Postman and Playwright, checked against the Swagger contract; Gherkin scenarios; and a CI pipeline that publishes the report.',
      facts: [
        ['379', 'automated checks per run'],
        ['11', 'defects documented with evidence'],
        ['4', 'systems under test'],
      ],
      tags: ['Playwright · TypeScript', 'Postman · API', 'BDD · CI'],
      primary: 'Project page',
      report: 'Test report',
      thumbAlt: 'Bug reports from Web Testing Lab, each with a screenshot of the defect',
    },
    skillList: {
      eyebrow: 'QA Skills',
      heading: 'What each skill does',
      text: 'Twelve skills I created for Claude Code, built and tested with Claude. Three work on any software; the other nine test games in any engine. Every result comes with proof: screenshots, video, logs or the exact line of code.',
      groups: { any: 'Any software', games: 'Games' },
      link: 'View skill',
      items: {
        'test-design': 'Reads a website, app, API, code or spec and suggests test cases (happy path, negative and edge cases) with named techniques, ranked by risk. It also suggests what to automate, a CI/CD plan and the tools. Nothing is built until I approve the cases and tools.',
        'root-cause-analysis': 'Takes one bug and finds the exact file and line that cause it. It proves the cause by switching it off, lists what else the same cause breaks, and adds a regression test that fails before the fix and passes after. Every conclusion has a confidence level.',
        'qa-evidence': 'The shared standard every skill follows: how to reach the software, how to capture proof (screenshots, video, logs, save files), the result statuses, the bug report format and the final HTML or Markdown report.',
        'test-game-full': 'A full QA pass of a game. It detects which features the game has, plans the testing, runs a quick smoke check, then runs the matching game skills and merges everything into one report with a release verdict.',
        'full-playthrough': 'Plays the whole game the way a player would: every level, world, mode and unlock. It keeps a progress log and checks that rewards and progression work. Tested on all 102 levels of Pixel Swarm.',
        'text-review': 'Proofreads the text players see: typos, grammar, punctuation, consistent terms, placeholders, plurals and leftover developer text. Each finding points to the file and line, with a screenshot when the game can run.',
        'test-ui': 'Maps every screen and checks it opens and closes, navigation, button states, pop-ups and the layout on phone, tablet, desktop and ultrawide sizes. Every issue has a screenshot at the exact size.',
        'test-settings': 'Checks every toggle, slider and dropdown: it works, has the right default, is kept after a restart and resets correctly. Covers audio, language, graphics, controls and accessibility options.',
        'test-puzzles': 'Checks that every level can be solved, the win and lose rules, edge cases, special pieces, undo, hints and boosters, scoring and stars, and that the level data has no errors.',
        'test-store': 'Tests the shop and the game economy: prices, currency taken and given, not enough funds, double purchases, restore purchases, bundles, offers and rewarded ads. It never spends real money.',
        'test-progression': 'Tests saving and progress: reloads, new and broken save files, unlocks, XP, daily rewards, quests, achievements and timed events, including clock changes and the switch to a new day.',
        'test-performance': 'Measures loading times, frame rate, stutters, memory growth over long sessions and crashes in the logs, against budgets agreed beforehand. Reports the numbers, the method and charts.',
      },
    },
    demo: {
      eyebrow: 'Automation demo',
      heading: 'Watch my Playwright test play a game by itself.',
      text: 'One end-to-end test in Playwright and TypeScript, built with Claude. It opens my game Pixel Swarm as a returning player, starts a Medium level and plays it to the end through real clicks, then checks the result: the "Level Complete" pop-up, the coin reward and the saved progress (stars and the next level unlocked). The test report shows every step, the test code, the video and a screenshot.',
      tags: ['Playwright · TypeScript', 'Page object', 'Test data', 'Video evidence'],
      report: 'Open the test report',
      code: 'Test code',
      play: 'Play the game',
      videoLabel: 'Video of the Playwright test playing a Medium level of Pixel Swarm, from the start of the level to the Level Complete pop-up.',
    },
    explain: { open: 'Explain it', close: 'Close', mode: 'View', simple: 'Simple', technical: 'Technical', back: 'Back', next: 'Next', steps: 'Steps', tabs: 'Sections', walkthrough: 'Walkthrough', tools: 'Tools', github: 'View on GitHub', how: 'How it works', watch: 'Watch video', result: 'Real result', why: 'Why it mattered:' },
    team: { eyebrow: 'Team workflow automations', heading: 'Automations I built for a game QA team', text: 'Slack, ClickUp, Zapier and Claude working together, so bugs reached the right people at the right time and nobody had to copy them by hand.', note: 'These examples are recreated with made-up data: the originals were internal to the team.' },
    news: { heading: 'Latest updates', eyebrow: "What's new in my projects", more: 'See it' },
    contact: {
      heading: "Let's talk about quality.",
      text: 'The best way to reach me is LinkedIn. My public work is on GitHub.',
    },
    footer: 'Static site, no tracking.',
    notFound: { title: 'Page not found', text: "This page doesn't exist. The portfolio is one page away.", back: 'Go to the portfolio' },
  },

  'pt-BR': {
    lang: 'pt-BR',
    label: 'Português (BR)',
    title: 'Heloisa Oller Torres · QA Test Lead / Senior QA',
    description:
      'Portfólio de Heloisa Oller Torres, QA Test Lead e Senior QA com mais de 6 anos em QA de jogos: experiência, jogos em que trabalhou e projetos públicos de QA.',
    skip: 'Pular para o conteúdo',
    nav: { label: 'Seções', about: 'Sobre', experience: 'Experiência', how: 'Como trabalho', projects: 'Projetos', news: 'Novidades', contact: 'Contato' },
    langSwitch: 'Idioma',
    hero: {
      eyebrow: 'QA Test Lead / Senior QA',
      headline: 'Ajudo equipes a entregar experiências de qualidade.',
      intro:
        'Sou Heloisa, QA Test Lead e Senior QA com mais de 6 anos em QA de jogos, aplicando liderança, testes práticos e automação em jogos e software.',
      explore: 'Conheça meu trabalho',
      resume: 'Baixar currículo',
      resumeFile: 'resume/curriculo-heloisa-oller-torres-pt-BR.pdf',
      resumeHint: 'PDF, português',
      demo: 'Ver demo de automação',
      portraitAlt: 'Heloisa Oller Torres',
      expertiseLabel: 'Especialidades',
      expertise: ['Liderança de QA', 'Testes exploratórios', 'Automação', 'Performance', 'ISTQB CTFL'],
    },
    experience: {
      heading: 'Experiência',
      jobs: [
        { company: 'Fortis Games', role: 'Test Lead', dates: 'mar. 2022 – nov. 2026', start: '2022-03', end: '2026-11', summary: 'Liderei equipes internas e externas de QA, defini estratégias de teste e apoiei entregas com evidências claras.', highlights: [
          'Liderei times de QA internos e externos (6+ testers) e fornecedores, gerenciando dois projetos de jogos ao mesmo tempo.',
          'Trabalhei em jogos singleplayer e multiplayer para mobile e PC, do desenvolvimento ao soft launch.',
          'Defini estratégias e planos de teste: testes funcionais, de regressão, smoke, exploratórios, de performance e de telemetria em jogos Unity, Godot e web (PC e mobile).',
          'Criei um smoke test em CI e automações com Playwright, Unity e Godot, além de fluxos com GitHub Actions e Zapier para planos de teste no TestRail, reportes de bugs do Slack para o ClickUp e alertas de QA.',
          'Entreguei relatórios semanais e de entrega, e fiz mentoria de testers no crescimento de carreira.',
        ] },
        { company: 'Oktagon Games', role: 'Assistant QA (Lead)', dates: 'jan. 2020 – mar. 2022', start: '2020-01', end: '2022-03', summary: 'Testei jogos do desenvolvimento ao lançamento, contribuindo com casos de teste, testes exploratórios e reportes de bugs claros.', highlights: [
          'Apoiei o QA no título live Magic: Puzzle Quest e em Rapala Fishing, PIGGY: Hunt e Mini Golf: Battle Royale, do desenvolvimento ao lançamento.',
          'Trabalhei em jogos singleplayer e multiplayer para mobile e PC, incluindo jogos live ops.',
          'Atuei como líder de QA em alguns jogos, do desenvolvimento ao lançamento.',
          'Executei testes exploratórios, de regressão e smoke em PC (Windows, macOS) e mobile, contribuindo com casos de teste e reportes de bugs em times ágeis.',
        ] },
        { company: 'Veltec Soluções Tecnológicas', role: 'Estagiária de TI', dates: 'dez. 2018 – dez. 2019', start: '2018-12', end: '2019-12' },
      ],
      education: 'Análise e Desenvolvimento de Sistemas, Instituto Federal do Paraná (2017–2019) · ISTQB Certified Tester Foundation Level',
      languages: 'Português (nativo) · Inglês (fluente)',
    },
    recommendations: {
      eyebrow: 'Recomendações',
      heading: 'O que dizem sobre mim',
      more: 'Leia as recomendações completas no LinkedIn',
      translationLabel: 'Tradução livre:',
      roles: {
        kenneth: 'Gerente de QA, Fortis Games',
        rodrigo: 'Produtor, Fortis Games',
        guilherme: 'Gerente de QA, Oktagon Games e Fortis Games',
        camila: 'Senior QA Lead, Fortis Games',
      },
      orgs: {
        kenneth: 'Antes na EA',
        rodrigo: 'Antes na PUGA Studios e na Gazeus Games',
        guilherme: 'Hoje na Epic Games',
        camila: 'Hoje na Netflix Games',
      },
      translations: {
        kenneth: 'A Heloisa foi uma das profissionais de QA mais confiáveis com quem trabalhei na Fortis. Eu sempre podia contar com ela para assumir a responsabilidade e entregar um trabalho de alta qualidade, mesmo quando ela apoiava dois projetos de forma independente. … Ela foi uma das primeiras a adotar IA e automação de testes, experimentando novas abordagens em jogos Unity e jogos web.',
        rodrigo: 'Tive o prazer de trabalhar de perto com ela na Fortis Games, onde colaborávamos com frequência no planejamento de releases e coordenávamos playtests internos, especialmente para funcionalidades multiplayer. Ela sempre demonstrou grande senioridade, equilibrando flexibilidade com avaliação cuidadosa de riscos, boas decisões e um cuidado genuíno com o seu time de QA. … Como produtor, sempre valorizei o quanto ela facilitava a nossa vida com comunicação clara, testes bem coordenados e documentação completa.',
        guilherme: 'Ela sempre demonstrou dedicação, muita atenção aos detalhes e um sólido entendimento de processos. … A Heloisa é um ativo valioso para qualquer time, trazendo não só conhecimento técnico e uma abordagem estruturada ao trabalho, mas também uma mentalidade colaborativa e um compromisso genuíno em ajudar o time a ter sucesso.',
        camila: 'A Heloisa é exatamente o que vejo quando penso em alguém que está prosperando, querendo crescer a cada passo e conseguindo. Ela é humilde e uma das pessoas mais gentis que já conheci. … Todo time teria sorte de tê-la, e as pessoas vão aprender muito com a Helo.',
      },
    },
    games: {
      heading: 'Jogos em que trabalhei',
      caption: 'Contribuições em QA na Oktagon Games. Edições curtas de gameplay publicado no YouTube; cada vídeo credita o canal.',
      watch: 'Ver gameplay',
      full: 'Vídeo completo no YouTube',
      footage: 'Imagens',
      pause: 'Pausar prévias',
      play: 'Reproduzir prévias',
      close: 'Fechar',
      unreleased: {
        heading: 'Jogos não lançados em que trabalhei',
        caption: 'Gameplay do soft launch (EUA e Filipinas), gravado e publicado no YouTube por jogadores.',
        video: 'Vídeo',
        titles: { puzzle: 'Jogo de puzzle', merge: 'Jogo de merge', cozy: 'Jogo cozy multiplayer' },
      },
    },
    skills: {
      heading: 'Competências e ferramentas',
      groups: [
        ['QA e liderança', ['Estratégia e planejamento de testes', 'Desenho de casos de teste', 'Reporte de bugs', 'Análise de causa raiz', 'Gestão de riscos', 'Acompanhamento de releases', 'Gestão de fornecedores', 'Mentoria', 'Ágil (Scrum, Kanban)']],
        ['Testes', ['Funcionais', 'Regressão', 'Smoke', 'Exploratórios', 'End-to-end', 'Performance', 'Telemetria', 'API', 'Acessibilidade', 'Cross-browser', 'BDD (Gherkin)']],
        ['Automação e IA', ['Playwright', 'TypeScript', 'Postman', 'Newman', 'Allure', 'axe', 'Unity', 'Godot', 'CI/CD', 'GitHub Actions', 'Git', 'Zapier', 'Testes com apoio de IA', 'Claude Code', 'MCP']],
        ['Gestão de testes', ['Jira', 'TestRail', 'QASE', 'Testmo', 'ClickUp', 'Slack', 'GitHub']],
        ['Plataformas', ['Windows', 'macOS', 'iOS', 'Android', 'Web']],
      ],
    },
    personal: {
      eyebrow: 'Além do QA',
      heading: 'Jogadora desde criança. Curiosa por natureza.',
      text: [
        'Sou apaixonada por jogos e tecnologia desde criança. Aprendi sozinha a usar o computador e a jogar, e essa curiosidade continua presente na forma como exploro, aprendo e testo.',
        'Longe da tela, adoro criar coisas com as mãos: chaveiros com papel shrink e Hama beads, além de fazer as minhas unhas, inclusive postiças. Gosto ainda de maquiagem e de assistir a vídeos sobre o assunto.',
        'Amo pilates e natação. Aprendi a nadar já adulta, e foi uma das melhores coisas que fiz.',
      ],
      lunaAlt: 'Luna, a cachorra marrom da Heloisa, olhando para a câmera',
    },
    how: {
      eyebrow: 'Como eu trabalho',
      heading: 'A IA acelera meu trabalho. A qualidade continua sendo minha responsabilidade.',
      intro: 'A IA já faz parte do dia a dia da maioria das empresas, e eu também a adotei, mas de forma consciente. Ela é uma ferramenta poderosa quando bem usada, e nunca confio nela 100%.',
      steps: [
        ['Analiso e planejo', 'Leio as especificações e os documentos e, com o Claude, analiso o código. Depois monto um plano de testes baseado em risco: caminhos felizes, caminhos negativos e casos de borda, com técnicas como valores-limite, partição de equivalência e transição de estados.'],
        ['Reviso tudo', 'Confiro tudo o que a IA produz antes de usar. Quando ela aponta um bug, peço evidências (passos, capturas, logs) e reproduzo eu mesma.'],
        ['Automatizo e comprovo', 'Com o plano revisado, construo a automação e ferramentas de QA com o Claude. Um teste só vale quando passa de forma estável e falha quando o bug existe, e ele roda automaticamente no CI.'],
        ['Reporto com evidências', 'Cada reporte de bug tem passos claros, resultado esperado e obtido, e evidências. Cada release recebe uma recomendação clara, baseada no que foi testado e nos riscos que restam.'],
      ],
      curious: 'Sou curiosa por natureza: adoro explorar novas ferramentas e novas formas de usar IA. Foi essa curiosidade que me levou a criar os projetos abaixo.',
      closing: 'A IA não substitui o trabalho de QA. Ela acelera o processo e me dá ferramentas melhores para elevar a qualidade.',
    },
    projects: {
      heading: 'Projetos para explorar',
      note: 'Projetos pessoais, desenvolvidos com apoio de IA sob minha direção de QA. Não são produtos de nenhum ex-empregador nem endossados por eles. Os projetos e seus repositórios estão em inglês.',
      source: 'Código-fonte',
      opensNew: '(abre em nova aba)',
      thumbAlt: (name) => `Captura de tela de ${name}`,
      items: {
        'cosplay-runway': { blurb: 'Um jogo de moda no Roblox: cada rodada sorteia um tema, os jogadores escolhem um personagem, montam um cosplay com o catálogo do Roblox, desfilam na passarela e votam com estrelas. Em inglês e português, com 146 testes automatizados. Design e testes meus, desenvolvido com o Claude.', label: 'Jogo', tags: ['Roblox', 'Multiplayer', 'Game design'], primary: 'Jogar no Roblox' },
        'midnight-clinic': { blurb: 'Um jogo aconchegante em Unity para celular e navegador: cuide de 30 visitantes mágicos arrastando a ferramenta certa da prateleira. Design e testes meus, desenvolvido com o Claude.', label: 'Jogo', tags: ['Unity', 'Mobile', 'Game design'], primary: 'Jogar no itch.io' },
        'pixel-swarm': { blurb: 'Um puzzle jogável com QA desde o início, do design e da estratégia de testes às evidências para reproduzir bugs.', label: 'Jogo + QA', tags: ['Game design', 'Estratégia de testes'], primary: 'Jogar demo' },
        'qa-workspace': { blurb: 'Um workspace de QA para reportes, execuções de testes e recomendações de release baseadas em evidências.', label: 'Integrações simuladas', tags: ['Design de fluxos', 'Decisões de release'], primary: 'Ver demo' },
        'performance-lab': { blurb: 'Explore sessões de performance, telemetria e capturas sincronizadas, comparações e relatórios.', label: 'Telemetria simulada', tags: ['Análise de performance', 'Relatórios'], primary: 'Ver demo' },
        'qa-skills': { blurb: 'Fluxos de QA para web e jogos: desenho de casos de teste com planos de automação e CI/CD, análise de causa raiz com correções comprovadas, e testes de jogos com reportes reproduzíveis, capturas, vídeos e relatórios de exemplo.', label: 'Fluxos de QA com apoio de IA', tags: ['Desenho de testes', 'Evidências de bugs', 'Relatórios de teste'], primary: 'Ver relatórios' },
      },
    },
    featured: {
      status: 'Publicado · executado toda noite',
      headline: 'Da estratégia de testes à validação reproduzível na web.',
      text: 'Um projeto de testes web e de API em quatro sistemas públicos: plano de testes, testes exploratórios e casos rastreáveis; automação com Playwright em quatro navegadores; testes de API no Postman e no Playwright, validados contra o contrato Swagger; cenários em Gherkin; e um pipeline de CI que publica o relatório.',
      facts: [
        ['379', 'verificações automáticas por execução'],
        ['11', 'defeitos documentados com evidências'],
        ['4', 'sistemas testados'],
      ],
      tags: ['Playwright · TypeScript', 'Postman · API', 'BDD · CI'],
      primary: 'Página do projeto',
      report: 'Relatório de testes',
      thumbAlt: 'Reportes de bugs do Web Testing Lab, cada um com uma captura de tela do defeito',
    },
    skillList: {
      eyebrow: 'QA Skills',
      heading: 'O que cada skill faz',
      text: 'Doze skills que criei para o Claude Code, construídas e testadas com o Claude. Três funcionam em qualquer software; as outras nove testam jogos em qualquer engine. Todo resultado vem com prova: capturas de tela, vídeo, logs ou a linha exata do código.',
      groups: { any: 'Qualquer software', games: 'Jogos' },
      link: 'Ver skill',
      items: {
        'test-design': 'Lê um site, app, API, código ou especificação e sugere casos de teste (caminho feliz, negativos e casos de borda) com técnicas nomeadas, ordenados por risco. Também sugere o que automatizar, um plano de CI/CD e as ferramentas. Nada é construído até eu aprovar os casos e as ferramentas.',
        'root-cause-analysis': 'Recebe um bug e encontra o arquivo e a linha exatos que o causam. Prova a causa desligando-a, lista o que mais a mesma causa quebra e adiciona um teste de regressão que falha antes da correção e passa depois. Cada conclusão tem um nível de confiança.',
        'qa-evidence': 'O padrão comum que todas as skills seguem: como acessar o software, como capturar provas (capturas de tela, vídeo, logs, arquivos de save), os status de resultado, o formato do reporte de bug e o relatório final em HTML ou Markdown.',
        'test-game-full': 'Um passe completo de QA em um jogo. Detecta quais recursos o jogo tem, planeja os testes, roda um smoke test rápido, depois roda as skills de jogo correspondentes e junta tudo em um relatório com um veredito de lançamento.',
        'full-playthrough': 'Joga o jogo inteiro como um jogador faria: cada fase, mundo, modo e desbloqueio. Mantém um registro do progresso e confere se recompensas e progressão funcionam. Testada nas 102 fases do Pixel Swarm.',
        'text-review': 'Revisa o texto que os jogadores veem: erros de digitação, gramática, pontuação, termos consistentes, placeholders, plurais e textos esquecidos pelos desenvolvedores. Cada achado aponta o arquivo e a linha, com captura de tela quando o jogo pode rodar.',
        'test-ui': 'Mapeia todas as telas e confere se abrem e fecham, a navegação, os estados dos botões, os pop-ups e o layout em celular, tablet, desktop e telas ultrawide. Todo problema tem uma captura de tela no tamanho exato.',
        'test-settings': 'Confere cada botão de ligar/desligar, controle deslizante e menu de opções: se funciona, tem o padrão certo, é mantido depois de reiniciar e volta ao padrão corretamente. Cobre áudio, idioma, gráficos, controles e opções de acessibilidade.',
        'test-puzzles': 'Confere se todas as fases podem ser resolvidas, as regras de vitória e derrota, casos de borda, peças especiais, desfazer, dicas e boosters, pontuação e estrelas, e se os dados das fases não têm erros.',
        'test-store': 'Testa a loja e a economia do jogo: preços, moedas cobradas e recebidas, saldo insuficiente, compras duplicadas, restauração de compras, pacotes, ofertas e anúncios com recompensa. Nunca gasta dinheiro real.',
        'test-progression': 'Testa o save e o progresso: recarregamentos, saves novos e corrompidos, desbloqueios, XP, recompensas diárias, missões, conquistas e eventos com tempo, incluindo mudança de relógio e virada do dia.',
        'test-performance': 'Mede tempos de carregamento, taxa de quadros, travadas, crescimento de memória em sessões longas e erros nos logs, comparando com metas combinadas antes. Mostra os números, o método e gráficos.',
      },
    },
    demo: {
      eyebrow: 'Demo de automação',
      heading: 'Veja meu teste em Playwright jogar um jogo sozinho.',
      text: 'Um teste end-to-end em Playwright e TypeScript, criado com o Claude. Ele abre meu jogo Pixel Swarm como um jogador que já jogou antes, inicia uma fase Média e joga até o fim com cliques reais, depois confere o resultado: o pop-up de "Level Complete", a recompensa em moedas e o progresso salvo (estrelas e a próxima fase liberada). O relatório do teste mostra cada passo, o código do teste, o vídeo e uma captura de tela.',
      tags: ['Playwright · TypeScript', 'Page object', 'Dados de teste', 'Evidência em vídeo'],
      report: 'Abrir o relatório do teste',
      code: 'Código do teste',
      play: 'Jogar o jogo',
      videoLabel: 'Vídeo do teste em Playwright jogando uma fase Média do Pixel Swarm, do início da fase até o pop-up de Level Complete.',
    },
    explain: { open: 'Explicar', close: 'Fechar', mode: 'Visão', simple: 'Simples', technical: 'Técnica', back: 'Voltar', next: 'Próximo', steps: 'Etapas', tabs: 'Seções', walkthrough: 'Passo a passo', tools: 'Ferramentas', github: 'Ver no GitHub', how: 'Como funciona', watch: 'Ver vídeo', result: 'Resultado real', why: 'Por que importava:' },
    team: { eyebrow: 'Automações do time', heading: 'Automações que criei para um time de QA de jogos', text: 'Slack, ClickUp, Zapier e Claude trabalhando juntos, para os bugs chegarem às pessoas certas na hora certa sem ninguém copiar nada à mão.', note: 'Estes exemplos foram recriados com dados fictícios: os originais eram internos do time.' },
    news: { heading: 'Novidades', eyebrow: 'O que há de novo nos meus projetos', more: 'Ver' },
    contact: {
      heading: 'Vamos conversar sobre qualidade.',
      text: 'A melhor forma de falar comigo é pelo LinkedIn. Meus trabalhos públicos estão no GitHub.',
    },
    footer: 'Site estático, sem rastreamento.',
    notFound: { title: 'Página não encontrada', text: 'Esta página não existe. O portfólio está a um clique.', back: 'Ir para o portfólio' },
  },
};

/** Language-independent project data. Order follows the brief. */
export const PROJECTS = [
  { id: 'cosplay-runway', name: 'Cosplay Runway', demo: 'https://www.roblox.com/games/126519439547064', icon: 'star' },
  { id: 'midnight-clinic', name: 'Midnight Clinic', demo: 'https://hiheloisa.itch.io/midnight-clinic', icon: 'star' },
  { id: 'pixel-swarm', name: 'Pixel Swarm', demo: 'https://heloisatorres1.github.io/pixel-swarm/', source: 'https://github.com/heloisatorres1/pixel-swarm', icon: 'star' },
  { id: 'qa-workspace', name: 'QA Workspace', demo: 'https://heloisatorres1.github.io/qa-workspace/', source: 'https://github.com/heloisatorres1/qa-workspace', icon: 'layers' },
  { id: 'performance-lab', name: 'Performance Lab', demo: 'https://heloisatorres1.github.io/performance-lab/', source: 'https://github.com/heloisatorres1/performance-lab', icon: 'chart' },
  { id: 'qa-skills', name: 'QA Skills', demo: 'https://github.com/heloisatorres1/qa-skills/tree/main/examples', source: 'https://github.com/heloisatorres1/qa-skills', icon: 'code' },
];

/** Skills in the QA Skills repo, in display order. Each name is the skill's folder in the repo. */
export const QA_SKILLS = {
  base: 'https://github.com/heloisatorres1/qa-skills/tree/main/skills/',
  any: ['test-design', 'root-cause-analysis', 'qa-evidence'],
  games: ['test-game-full', 'full-playthrough', 'text-review', 'test-ui', 'test-settings', 'test-puzzles', 'test-store', 'test-progression', 'test-performance'],
};

/** Latest updates, newest first (4 shown). Each entry must match something published in that project; an href starting with # points inside this page. */
export const NEWS = [
  {
    date: '2026-12-10',
    project: 'Cosplay Runway',
    href: 'https://www.roblox.com/games/126519439547064',
    en: { title: 'Cosplay Runway is live on Roblox', text: "My first Roblox game: dress up as a character from the round's theme, walk the runway and vote on everyone's cosplay. It has a wins leaderboard and a parkour to play while you wait." },
    'pt-BR': { title: 'Passarela de Cosplay no ar no Roblox', text: 'Meu primeiro jogo no Roblox: vista-se como um personagem do tema da rodada, desfile na passarela e vote no cosplay de todo mundo. Tem ranking de vitórias e um parkour para jogar enquanto espera.' },
  },
  {
    date: '2026-12-08',
    project: 'Midnight Clinic',
    href: 'https://hiheloisa.itch.io/midnight-clinic',
    en: { title: 'Midnight Clinic is out on itch.io', text: 'A cozy Unity game where you help a witch doctor care for 30 magical visitors. Play it in the browser or download it for Android.' },
    'pt-BR': { title: 'Midnight Clinic lançado no itch.io', text: 'Um jogo aconchegante em Unity em que você ajuda um bruxo médico a cuidar de 30 visitantes mágicos. Jogue no navegador ou baixe para Android.' },
  },
  {
    date: '2026-11-25',
    project: 'Pixel Swarm',
    href: '#automation-demo',
    en: { title: 'Playwright end-to-end test', text: 'A TypeScript test, built with Claude, that plays a Medium level of Pixel Swarm through real clicks and checks the win. Watch the video and open the full test report at the top of this page.' },
    'pt-BR': { title: 'Teste end-to-end com Playwright', text: 'Um teste em TypeScript, criado com o Claude, que joga uma fase Média do Pixel Swarm com cliques reais e confere a vitória. Veja o vídeo e abra o relatório completo no topo desta página.' },
  },
  {
    date: '2026-11-24',
    project: 'QA Skills',
    href: 'https://github.com/heloisatorres1/qa-skills/blob/main/examples/root-cause-analysis/results.md',
    en: { title: 'New root cause analysis skill', text: "Share one bug and get the line of code behind it, a fix proven by switching it on and off, and a regression test. Tested on 5 bugs: 60/60 with the skill, 46/60 without. It also found a new bug in Pixel Swarm." },
    'pt-BR': { title: 'Nova skill de análise de causa raiz', text: 'Compartilhe um bug e receba a linha de código que o causa, uma correção comprovada ligando e desligando a mudança, e um teste de regressão. Testada em 5 bugs: 60/60 com a skill, 46/60 sem. Também encontrou um novo bug no Pixel Swarm.' },
  },
  {
    date: '2026-11-23',
    project: 'QA Workspace',
    href: 'https://heloisatorres1.github.io/qa-workspace/',
    en: { title: 'New QA Tasks board', text: "Track the QA team's own work, like automation, test coverage and reviews, on a drag-and-drop board or a list, with owners, due dates and overdue warnings." },
    'pt-BR': { title: 'Novo quadro de tarefas de QA', text: 'Acompanhe o trabalho do próprio time de QA, como automação, cobertura de testes e revisões, em um quadro de arrastar e soltar ou em lista, com responsáveis, prazos e alertas de atraso.' },
  },
  {
    date: '2026-11-19',
    project: 'QA Skills',
    href: 'https://github.com/heloisatorres1/qa-skills#example-test-design-on-saucedemo-and-pixel-swarm',
    en: { title: 'New test-design skill', text: 'Suggests test cases, an automation plan and CI/CD stages, and builds tests only after approval. Example run: 54 cases on SauceDemo, 13 approved tests.' },
    'pt-BR': { title: 'Nova skill de desenho de testes', text: 'Sugere casos de teste, um plano de automação e etapas de CI/CD, e só cria os testes após aprovação. Exemplo: 54 casos no SauceDemo, 13 testes aprovados.' },
  },
];

/** Automation demo: a Playwright run recorded on Pixel Swarm, with its HTML report (served from public/demos). */
export const DEMO = {
  video: 'media/videos/pixel-swarm-playwright-run.webm',
  poster: 'media/pixel-swarm-playwright-poster.webp',
  size: [430, 900],
  report: 'demos/pixel-swarm-playwright/',
  code: 'https://github.com/heloisatorres1/pixel-swarm/tree/main/tests/e2e',
  game: 'https://heloisatorres1.github.io/pixel-swarm/',
};

export const FEATURED = {
  name: 'Web Testing Lab',
  page: 'https://heloisatorres1.github.io/web-testing-lab/',
  report: 'https://heloisatorres1.github.io/web-testing-lab/report/',
  source: 'https://github.com/heloisatorres1/web-testing-lab',
};

/** Games that never launched: public soft-launch videos recorded by players. */
// Recommendations, quoted from LinkedIn exactly as written (cuts are marked with "…").
export const RECOMMENDATIONS = {
  url: 'https://www.linkedin.com/in/heloisa-torres-94250814a/details/recommendations/',
  people: [
    { id: 'kenneth', name: 'Kenneth Kwan', quote: 'Heloisa was one of the most reliable QA professionals I worked with at Fortis. I could always count on her to take ownership and deliver high-quality work, even when she was supporting two projects independently. … She was one of our earliest adopters of AI and test automation, experimenting with new approaches across both Unity and web-based games.' },
    { id: 'rodrigo', name: 'Rodrigo Copello', quote: 'I had the pleasure of working closely with her at Fortis Games, where we regularly collaborated on release planning and coordinated internal playtests, especially for multiplayer features. She consistently demonstrated great seniority, balancing flexibility with thoughtful risk assessment, sound decision-making, and genuine care for her QA team. … As a producer, I always appreciated how much easier she made our lives through clear communication, well-coordinated testing, and thorough documentation.' },
    { id: 'guilherme', name: 'Guilherme Evangelista Silva', quote: 'She has consistently demonstrated dedication, strong attention to detail, and a solid understanding of processes. … Heloisa is a valuable asset to any team, bringing not only technical knowledge and a structured approach to her work, but also a collaborative mindset and a genuine commitment to helping the team succeed.' },
    { id: 'camila', name: 'Camila Debiazzi', quote: "Heloisa is exactly what I see when I think of someone thriving, wanting to grow in every step she takes, and succeeding at it. She's humble, and she's one of the kindest person I've ever met. … Every team would be lucky to have her and people will learn so much from Helo." },
  ],
};

export const UNRELEASED_GAMES = [
  { id: 'puzzle', channel: 'Ms Veronica', videos: ['https://www.youtube.com/watch?v=ZZBXlmXTDW0', 'https://www.youtube.com/watch?v=-BRBnRRSQvc'] },
  { id: 'merge', channel: 'Zy Mobile Gameplay', videos: ['https://www.youtube.com/watch?v=BApe6Zl8mME'] },
  { id: 'cozy', channel: 'Zy Mobile Gameplay, Ryo', videos: ['https://www.youtube.com/watch?v=f2-LVetj1Wk', 'https://www.youtube.com/watch?v=R78yAwdtm6c'] },
];

/** Released games. Clips of every game: public/media/games/<id>-<locale>.mp4, with a still image in .webp. */
export const GAMES = [
  { id: 'magic-puzzle-quest', name: 'Magic: Puzzle Quest', channel: 'Magic: The Gathering - Puzzle Quest', videos: ['https://www.youtube.com/watch?v=z_B99mEf5Zk'] },
  { id: 'rapala-fishing', name: 'Rapala Fishing', channel: 'Kopral Oneng', videos: ['https://www.youtube.com/watch?v=Uuffq-Fij14'] },
  { id: 'piggy-hunt', name: 'PIGGY: Hunt', channel: 'NightWingz246', videos: ['https://www.youtube.com/watch?v=a4qJW4LxRMQ'] },
  { id: 'mini-golf', name: 'Mini Golf: Battle Royale', channel: 'Rob Strand', videos: ['https://www.youtube.com/watch?v=Y_Ur2J1Ey18'] },
];

/**
 * Visual explainers: an on-page window that walks through how an automation or skill works.
 * Each step has a Simple text (for anyone) and a Technical text (for engineers), in both languages.
 * svg: [diagram name, labels per locale] drawn by src/diagrams.mjs; pic: an image in public/media.
 * Facts must match the public repos: nothing invented.
 */
export const EXPLAINERS = {
  'automation-demo': {
    tools: ['Playwright', 'TypeScript', 'Page object', 'Test data', 'Video evidence'],
    code: 'automation-demo.ts.txt',
    report: 'demos/pixel-swarm-playwright/',
    github: 'https://github.com/heloisatorres1/pixel-swarm/tree/main/tests/e2e',
    en: { title: 'How my Playwright test works', code: 'Test code', report: 'Test report' },
    'pt-BR': { title: 'Como funciona meu teste com Playwright', code: 'Código do teste', report: 'Relatório do teste' },
    steps: [
      {
        svg: ['flow', { en: ['Open the game', 'Play a level', 'Check the win'], 'pt-BR': ['Abre o jogo', 'Joga uma fase', 'Confere a vitória'] }],
        en: {
          simple: { title: 'What the test checks', text: 'Instead of a person replaying a level by hand before every release, a program plays it and checks that winning still works.' },
          tech: { title: 'One end-to-end test', text: 'One Playwright test in TypeScript, built with Claude. It is split into 7 named test.step blocks, so the report reads like a written test case.' },
        },
        'pt-BR': {
          simple: { title: 'O que o teste confere', text: 'Em vez de uma pessoa jogar a fase à mão antes de cada versão, um programa joga e confere se a vitória ainda funciona.' },
          tech: { title: 'Um teste end-to-end', text: 'Um teste Playwright em TypeScript, criado com o Claude. Ele é dividido em 7 blocos test.step com nome, então o relatório se lê como um caso de teste escrito.' },
        },
      },
      {
        pic: 'explainers/demo-open',
        en: {
          alt: "The Pixel Swarm loading screen, the first thing the test sees.",
          simple: { title: 'It opens the game as a returning player', text: 'The test loads a saved game where the Easy levels are already done, so it skips the tutorial and goes straight to the levels.' },
          tech: { title: 'Test data and a page object', text: 'A fixture writes a returning-player save into browser storage before the page loads, skipping the age gate, story, tutorial and pop-ups. A page object (GamePage) keeps every selector in one place.' },
        },
        'pt-BR': {
          alt: "A tela de carregamento do Pixel Swarm, a primeira coisa que o teste vê.",
          simple: { title: 'Abre o jogo como um jogador que já jogou', text: 'O teste carrega um jogo salvo com as fases Fáceis já concluídas, então pula o tutorial e vai direto para as fases.' },
          tech: { title: 'Dados de teste e page object', text: 'Uma fixture grava um save de jogador recorrente no armazenamento do navegador antes de a página abrir, pulando a verificação de idade, a história, o tutorial e os pop-ups. Um page object (GamePage) guarda todos os seletores em um só lugar.' },
        },
      },
      {
        pic: 'explainers/demo-play',
        en: {
          alt: "The test in the middle of a Medium level: bees fill the picture as it clicks the blocks.",
          simple: { title: 'It plays a Medium level by itself', text: 'It clicks the blocks the way a player would, at 5x speed, until the picture is complete.' },
          tech: { title: 'Real clicks, checked starting state', text: 'Before playing, it asserts the starting state: Medium level 2 locked and 0/18 Medium stars. Then solveLevel() clicks each block through the real interface.' },
        },
        'pt-BR': {
          alt: "O teste no meio de uma fase Média: as abelhas preenchem a imagem enquanto ele clica nos blocos.",
          simple: { title: 'Joga uma fase Média sozinho', text: 'Clica nos blocos como um jogador faria, em velocidade 5x, até a imagem ficar completa.' },
          tech: { title: 'Cliques reais e estado inicial conferido', text: 'Antes de jogar, confere o estado inicial: a fase Média 2 bloqueada e 0/18 estrelas Médias. Depois, solveLevel() clica em cada bloco pela interface real.' },
        },
      },
      {
        pic: 'explainers/demo-win',
        en: {
          alt: "The \"Level Complete\" pop-up with three stars and +45 coins.",
          simple: { title: 'It checks the win', text: 'It confirms the "Level Complete" pop-up, the 45-coin reward, and that the stars and the next level are saved.' },
          tech: { title: 'Assertions on the result', text: 'expect() checks the pop-up, the theme name, "+45" coins, at least 1 star, the new coin total, and that Medium level 2 is now unlocked on the Levels screen.' },
        },
        'pt-BR': {
          alt: "O pop-up \"Level Complete\" com três estrelas e +45 moedas.",
          simple: { title: 'Confere a vitória', text: 'Confirma o pop-up "Level Complete", a recompensa de 45 moedas e que as estrelas e a próxima fase ficam salvas.' },
          tech: { title: 'Verificações do resultado', text: 'expect() confere o pop-up, o nome do tema, "+45" moedas, pelo menos 1 estrela, o novo total de moedas e que a fase Média 2 agora aparece desbloqueada.' },
        },
      },
      {
        pic: 'explainers/demo-report',
        en: {
          alt: "The Playwright report: the test passed, with each of its steps and how long it took.",
          simple: { title: 'The report shows the proof', text: 'Every step, a video and a screenshot are saved in a report anyone on the team can open.' },
          tech: { title: 'HTML report with evidence', text: "Playwright's HTML report lists each test.step with its duration, plus the recorded video and the final screenshot." },
        },
        'pt-BR': {
          alt: "O relatório do Playwright: o teste passou, com cada etapa e quanto tempo levou.",
          simple: { title: 'O relatório mostra a prova', text: 'Cada etapa, um vídeo e uma captura de tela ficam salvos em um relatório que qualquer pessoa do time pode abrir.' },
          tech: { title: 'Relatório HTML com evidências', text: 'O relatório HTML do Playwright lista cada test.step com sua duração, mais o vídeo gravado e a captura de tela final.' },
        },
      },
    ],
  },
  "test-design": {
    "tools": [
      "Claude Code skill",
      "Test design techniques",
      "Playwright",
      "TypeScript",
      "CSV export",
      "GitHub Actions"
    ],
    "code": "test-design-cases.csv.txt",
    "github": "https://github.com/heloisatorres1/qa-skills/tree/main/examples/saucedemo-test-design",
    "en": {
      "title": "How the test-design skill works",
      "code": "Test cases (CSV)"
    },
    "pt-BR": {
      "title": "Como funciona a skill test-design",
      "code": "Casos de teste (CSV)"
    },
    "steps": [
      {
        "svg": [
          "flow",
          {
            "en": [
              "Product in",
              "Suggest tests",
              "You approve",
              "Build & prove"
            ],
            "pt-BR": [
              "Produto entra",
              "Sugere testes",
              "Você aprova",
              "Cria e comprova"
            ]
          }
        ],
        "en": {
          "simple": {
            "title": "What it does",
            "text": "Give it a website, app or document. It suggests what to test, and builds nothing until a person approves."
          },
          "tech": {
            "title": "Two phases",
            "text": "Phase A suggests test cases, an automation plan and tools, with no approval needed. Phase B writes tests only after the user picks the cases and the tools."
          }
        },
        "pt-BR": {
          "simple": {
            "title": "O que ela faz",
            "text": "Você entrega um site, app ou documento. Ela sugere o que testar e não cria nada até uma pessoa aprovar."
          },
          "tech": {
            "title": "Duas fases",
            "text": "A fase A sugere casos de teste, um plano de automação e ferramentas, sem precisar de aprovação. A fase B só escreve testes depois que a pessoa escolhe os casos e as ferramentas."
          }
        }
      },
      {
        "pic": "explainers/td-product",
        "en": {
          "alt": "The SauceDemo login page that the skill read.",
          "simple": {
            "title": "It reads the product",
            "text": "Example: SauceDemo, a public practice shop. It read the live site only, with no source code: every page, form and field."
          },
          "tech": {
            "title": "Page scans",
            "text": "It records forms, fields, limits, test IDs and console errors with full-page screenshots, and keeps the observed behaviour behind every expected result."
          }
        },
        "pt-BR": {
          "alt": "A página de login do SauceDemo que a skill leu.",
          "simple": {
            "title": "Ela lê o produto",
            "text": "Exemplo: SauceDemo, uma loja pública de treino. Ela leu só o site no ar, sem código-fonte: cada página, formulário e campo."
          },
          "tech": {
            "title": "Varredura das páginas",
            "text": "Registra formulários, campos, limites, test IDs e erros do console com capturas de página inteira, e guarda o comportamento observado por trás de cada resultado esperado."
          }
        }
      },
      {
        "pic": "explainers/td-cases",
        "en": {
          "alt": "The first 7 of the 54 suggested test cases, with type, technique and priority.",
          "simple": {
            "title": "It suggests 54 test cases",
            "text": "Normal use, common mistakes and unusual cases, each ranked by risk. It also raised 12 questions for the team."
          },
          "tech": {
            "title": "Named techniques, ranked by risk",
            "text": "Equivalence partitioning, boundary values, decision tables and state transitions. 20 happy, 13 negative, 21 edge; 11 P1, 25 P2, 18 P3. The CSV imports into TestRail, Xray or Qase."
          }
        },
        "pt-BR": {
          "alt": "Os 7 primeiros dos 54 casos de teste sugeridos, com tipo, técnica e prioridade.",
          "simple": {
            "title": "Sugere 54 casos de teste",
            "text": "Uso normal, erros comuns e casos incomuns, cada um priorizado por risco. Também levantou 12 perguntas para o time."
          },
          "tech": {
            "title": "Técnicas nomeadas, priorizadas por risco",
            "text": "Particionamento de equivalência, valores limite, tabelas de decisão e transição de estados. 20 happy, 13 negativos, 21 edge; 11 P1, 25 P2, 18 P3. O CSV importa no TestRail, Xray ou Qase."
          }
        }
      },
      {
        "svg": [
          "flow",
          {
            "en": [
              "54 suggested",
              "13 approved",
              "Tools chosen"
            ],
            "pt-BR": [
              "54 sugeridos",
              "13 aprovados",
              "Ferramentas escolhidas"
            ]
          }
        ],
        "en": {
          "simple": {
            "title": "A person decides",
            "text": "I approved 13 cases and picked the tools. Nothing was built before that."
          },
          "tech": {
            "title": "Recorded approval",
            "text": "Approved: the 11 P1 cases plus 2 user-type cases. Chosen: Playwright with TypeScript, the HTML report plus JUnit XML, and a GitHub Actions file (written, not enabled). The approval is saved in test-cases.json."
          }
        },
        "pt-BR": {
          "simple": {
            "title": "Uma pessoa decide",
            "text": "Aprovei 13 casos e escolhi as ferramentas. Nada foi criado antes disso."
          },
          "tech": {
            "title": "Aprovação registrada",
            "text": "Aprovados: os 11 casos P1 mais 2 casos de tipos de usuário. Escolhidos: Playwright com TypeScript, o relatório HTML mais JUnit XML e um arquivo do GitHub Actions (escrito, não ativado). A aprovação fica salva no test-cases.json."
          }
        }
      },
      {
        "pic": "explainers/td-failure",
        "en": {
          "alt": "SauceDemo checkout showing \"Error: Last Name is required\" after a last name was typed.",
          "simple": {
            "title": "It builds the tests and proves them",
            "text": "The 11 main tests passed 3 out of 3 times. 2 tests caught the problems the shop plants on purpose, like a last name that never reaches its field."
          },
          "tech": {
            "title": "Proof, not promises",
            "text": "Run 1 exposed 2 test mistakes, fixed with the site test ID. A fail-on-purpose check (expected $43.19, got $43.18) shows the tests can fail. CI tags pick 4 tests on push and 11 on pull requests."
          }
        },
        "pt-BR": {
          "alt": "Checkout do SauceDemo mostrando \"Error: Last Name is required\" depois de digitar um sobrenome.",
          "simple": {
            "title": "Cria os testes e comprova",
            "text": "Os 11 testes principais passaram 3 de 3 vezes. 2 testes pegaram os problemas que a loja coloca de propósito, como um sobrenome que nunca chega ao campo."
          },
          "tech": {
            "title": "Prova, não promessa",
            "text": "A execução 1 revelou 2 erros dos testes, corrigidos com o test ID do site. Uma falha de propósito (esperado $43.19, recebido $43.18) mostra que os testes conseguem falhar. Tags de CI escolhem 4 testes no push e 11 no pull request."
          }
        }
      }
    ]
  },
  "root-cause-analysis": {
    "tools": [
      "Claude Code skill",
      "Reproduction",
      "Fix proven on/off",
      "Regression test",
      "Confidence levels"
    ],
    "code": "root-cause-fix.txt",
    "github": "https://github.com/heloisatorres1/qa-skills/tree/main/examples/root-cause-analysis",
    "en": {
      "title": "How the root-cause-analysis skill works",
      "code": "Fix and test output"
    },
    "pt-BR": {
      "title": "Como funciona a skill root-cause-analysis",
      "code": "Correção e saída do teste"
    },
    "steps": [
      {
        "svg": [
          "flow",
          {
            "en": [
              "One bug report",
              "See the bug",
              "Find the line",
              "Prove it",
              "Regression test"
            ],
            "pt-BR": [
              "Um reporte de bug",
              "Ver o bug",
              "Achar a linha",
              "Comprovar",
              "Teste de regressão"
            ]
          }
        ],
        "en": {
          "simple": {
            "title": "What it does",
            "text": "Give it one bug report. It finds the exact line of code behind it, proves it, and adds a test so the bug cannot quietly come back."
          },
          "tech": {
            "title": "Input and safety",
            "text": "The only input is the bug report, written the way a tester files it. It works on a copy of the project, so the real code is never changed."
          }
        },
        "pt-BR": {
          "simple": {
            "title": "O que ela faz",
            "text": "Você entrega um reporte de bug. Ela acha a linha exata de código que causa o problema, comprova e adiciona um teste para o bug não voltar sem ninguém ver."
          },
          "tech": {
            "title": "Entrada e segurança",
            "text": "A única entrada é o reporte, escrito do jeito que um testador registra. Ela trabalha numa cópia do projeto, então o código real nunca é alterado."
          }
        }
      },
      {
        "pic": "explainers/rca-refresh",
        "en": {
          "alt": "Pixel Swarm achievements: 12 levels won before a refresh, 0 after it.",
          "simple": {
            "title": "It sees the bug first",
            "text": "Example: achievements show 12 levels won, then 0 after a page refresh. It runs the game and watches it happen."
          },
          "tech": {
            "title": "Reproduce before reading code",
            "text": "It confirms the symptom in the running product first. Case 1 of the benchmark, a bug planted in Pixel Swarm."
          }
        },
        "pt-BR": {
          "alt": "Conquistas do Pixel Swarm: 12 fases vencidas antes de recarregar, 0 depois.",
          "simple": {
            "title": "Primeiro ela vê o bug",
            "text": "Exemplo: as conquistas mostram 12 fases vencidas e depois 0 ao recarregar a página. Ela roda o jogo e vê acontecer."
          },
          "tech": {
            "title": "Reproduzir antes de ler o código",
            "text": "Confirma o sintoma no produto rodando antes de tudo. Caso 1 do benchmark, um bug plantado no Pixel Swarm."
          }
        }
      },
      {
        "snippet": [
          "// js/app.js:97, wrong",
          "s.stats = Object.assign({}, s.stats, DEFAULT_STATE.stats);",
          "",
          "// fix",
          "s.stats = Object.assign({}, DEFAULT_STATE.stats, s.stats);"
        ],
        "en": {
          "simple": {
            "title": "It finds the exact line",
            "text": "The cause is one line: when the game loads, the starting zeros are applied after the saved stats, so the zeros win."
          },
          "tech": {
            "title": "Root cause and blast radius",
            "text": "Merge order reversed in Object.assign, js/app.js:97. It also found that the zeros are saved back at start-up, so players lose their stats for good, and boosters lock again."
          }
        },
        "pt-BR": {
          "simple": {
            "title": "Acha a linha exata",
            "text": "A causa é uma linha: quando o jogo carrega, os zeros iniciais são aplicados depois das estatísticas salvas, então os zeros ganham."
          },
          "tech": {
            "title": "Causa raiz e impacto",
            "text": "Ordem invertida no Object.assign, js/app.js:97. Também descobriu que os zeros são salvos de volta ao abrir, então os jogadores perdem as estatísticas de vez, e os boosters voltam a ficar bloqueados."
          }
        }
      },
      {
        "svg": [
          "flow",
          {
            "en": [
              "Fix on: bug gone",
              "Fix off: bug back",
              "Test fails with bug, passes with fix"
            ],
            "pt-BR": [
              "Correção ligada: bug some",
              "Correção desligada: bug volta",
              "Teste falha com o bug, passa com a correção"
            ]
          }
        ],
        "en": {
          "simple": {
            "title": "It proves the cause",
            "text": "It switches the fix on and off. The bug disappears and comes back with it, so the cause is proven, not guessed."
          },
          "tech": {
            "title": "On/off proof and a regression test",
            "text": "The regression test fails with the bug (\"Levels won: 0\", expected 12) and passes with the fix. Each conclusion has a confidence level: Confirmed or Likely."
          }
        },
        "pt-BR": {
          "simple": {
            "title": "Comprova a causa",
            "text": "Ela liga e desliga a correção. O bug some e volta junto com ela, então a causa é comprovada, não um palpite."
          },
          "tech": {
            "title": "Prova liga/desliga e teste de regressão",
            "text": "O teste de regressão falha com o bug (\"Levels won: 0\", esperado 12) e passa com a correção. Cada conclusão tem um nível de confiança: Confirmado ou Provável."
          }
        }
      },
      {
        "bars": {
          "max": 60,
          "rows": [
            {
              "en": "Without the skill",
              "pt-BR": "Sem a skill",
              "value": 46
            },
            {
              "en": "With the skill",
              "pt-BR": "Com a skill",
              "value": 60
            }
          ]
        },
        "en": {
          "simple": {
            "title": "Tested on 5 bugs",
            "text": "Same AI model, same 5 bug reports: 46/60 without the skill, 60/60 with it. It also found a new real bug in Pixel Swarm."
          },
          "tech": {
            "title": "Scored against an answer key",
            "text": "6 criteria, written before the runs. With the skill: proof 5/5 and regression tests 5/5, against 0/5 without. Finding the line was never the hard part; trusting it was."
          }
        },
        "pt-BR": {
          "simple": {
            "title": "Testada em 5 bugs",
            "text": "Mesmo modelo de IA, os mesmos 5 reportes: 46/60 sem a skill, 60/60 com ela. Também encontrou um bug novo e real no Pixel Swarm."
          },
          "tech": {
            "title": "Pontuada com gabarito",
            "text": "6 critérios, escritos antes das execuções. Com a skill: prova 5/5 e testes de regressão 5/5, contra 0/5 sem ela. Achar a linha nunca foi o difícil; confiar nela era."
          }
        }
      }
    ]
  },
  "qa-evidence": {
    "tools": [
      "Claude Code skill",
      "Screenshots and video",
      "Result statuses",
      "Severity",
      "findings.json",
      "HTML report"
    ],
    "code": "qa-evidence-finding.json.txt",
    "report": "demos/qa-skills-report/pixel-swarm-full/report.html",
    "github": "https://github.com/heloisatorres1/qa-skills/tree/main/skills/qa-evidence",
    "en": {
      "title": "How the qa-evidence standard works",
      "code": "One finding (JSON)",
      "report": "Full QA report"
    },
    "pt-BR": {
      "title": "Como funciona o padrão qa-evidence",
      "code": "Um achado (JSON)",
      "report": "Relatório de QA completo"
    },
    "steps": [
      {
        "svg": [
          "flow",
          {
            "en": [
              "Observe",
              "Reproduce",
              "Capture proof",
              "Report"
            ],
            "pt-BR": [
              "Observar",
              "Reproduzir",
              "Capturar a prova",
              "Relatório"
            ]
          },
          {
            "loop": 1,
            "loopLabel": "×2"
          }
        ],
        "en": {
          "simple": {
            "title": "The rule every skill follows",
            "text": "A bug without proof is not a bug. Every skill in the pack follows this same standard."
          },
          "tech": {
            "title": "A shared standard",
            "text": "Loaded by every skill: how to reach the software, how to capture evidence, result statuses, severity, the bug format and the findings.json that becomes the report."
          }
        },
        "pt-BR": {
          "simple": {
            "title": "A regra que toda skill segue",
            "text": "Bug sem prova não é bug. Toda skill do pacote segue este mesmo padrão."
          },
          "tech": {
            "title": "Um padrão compartilhado",
            "text": "Carregado por todas as skills: como acessar o software, como capturar evidências, status de resultado, severidade, o formato do bug e o findings.json que vira o relatório."
          }
        }
      },
      {
        "svg": [
          "flow",
          {
            "en": [
              "Clean start: bug",
              "Clean start: bug again",
              "Confirmed"
            ],
            "pt-BR": [
              "Início limpo: bug",
              "Início limpo: bug de novo",
              "Confirmado"
            ]
          }
        ],
        "en": {
          "simple": {
            "title": "Reproduce before reporting",
            "text": "A bug only counts as confirmed after it happens twice from a clean start. Seen once, it is reported as unconfirmed."
          },
          "tech": {
            "title": "Golden rules",
            "text": "Observe, don't assume. Reproduce 2× from a clean state. Keep fact (\"actual\") apart from guess (\"suspected cause\"). Never fabricate evidence. Review every automated FAIL before filing it."
          }
        },
        "pt-BR": {
          "simple": {
            "title": "Reproduzir antes de reportar",
            "text": "Um bug só conta como confirmado depois de acontecer duas vezes a partir de um início limpo. Visto uma vez, é reportado como não confirmado."
          },
          "tech": {
            "title": "Regras de ouro",
            "text": "Observe, não suponha. Reproduza 2× a partir de um estado limpo. Separe fato (\"actual\") de palpite (\"suspected cause\"). Nunca invente evidência. Revise toda falha automática antes de registrar."
          }
        }
      },
      {
        "pic": "explainers/evidence-gear",
        "en": {
          "alt": "Pixel Swarm top bar: with 100 coins the gear is half cut; with 9,100 coins it is gone.",
          "simple": {
            "title": "Show it",
            "text": "Every bug comes with a picture or a video. Here, on a 360 px phone, the Settings gear is pushed off screen as the coins grow."
          },
          "tech": {
            "title": "Evidence on every runtime bug",
            "text": "BUG-002 (major), reproduced 3/3: before and after screenshots, a video and a state file with the visible pixels of the gear (29 to 0)."
          }
        },
        "pt-BR": {
          "alt": "Barra superior do Pixel Swarm: com 100 moedas a engrenagem está cortada; com 9.100 moedas ela some.",
          "simple": {
            "title": "Mostre",
            "text": "Todo bug vem com imagem ou vídeo. Aqui, num celular de 360 px, a engrenagem de Configurações sai da tela conforme as moedas aumentam."
          },
          "tech": {
            "title": "Evidência em todo bug de execução",
            "text": "BUG-002 (major), reproduzido 3/3: capturas de antes e depois, um vídeo e um arquivo de estado com os pixels visíveis da engrenagem (de 29 para 0)."
          }
        }
      },
      {
        "pic": "explainers/evidence-report",
        "en": {
          "alt": "The Pixel Swarm QA report: counts by severity and the coverage table with PASS, FAIL and PARTIAL.",
          "simple": {
            "title": "One clear report",
            "text": "Everything ends in one report: what passed, what failed, what was not tested, and why."
          },
          "tech": {
            "title": "Statuses with reasons",
            "text": "findings.json becomes an HTML or Markdown report. Every area ends as PASS, FAIL, PARTIAL, BLOCKED or NOT_TESTED, and BLOCKED or NOT_TESTED always carries a reason."
          }
        },
        "pt-BR": {
          "alt": "O relatório de QA do Pixel Swarm: totais por severidade e a tabela de cobertura com PASS, FAIL e PARTIAL.",
          "simple": {
            "title": "Um relatório claro",
            "text": "Tudo termina em um relatório: o que passou, o que falhou, o que não foi testado e por quê."
          },
          "tech": {
            "title": "Status com motivo",
            "text": "O findings.json vira um relatório HTML ou Markdown. Cada área termina como PASS, FAIL, PARTIAL, BLOCKED ou NOT_TESTED, e BLOCKED ou NOT_TESTED sempre tem um motivo."
          }
        }
      }
    ]
  },
  "bug-report-emote": {
    "tools": [
      "Claude",
      "Slack",
      "ClickUp",
      "Bug template"
    ],
    "en": {
      "title": "How the bug report emote works"
    },
    "pt-BR": {
      "title": "Como funciona o reporte de bug por emote"
    },
    "steps": [
      {
        "svg": [
          "flow",
          {
            "en": [
              "Emote on a message",
              "Claude writes the bug",
              "Bug filed in ClickUp"
            ],
            "pt-BR": [
              "Emote numa mensagem",
              "O Claude escreve o bug",
              "Bug registrado no ClickUp"
            ]
          }
        ],
        "en": {
          "simple": {
            "title": "What it does",
            "text": "Anyone on the team reacts to a chat message with the bug emote. The bug lands in the bug tracker, fully written, without anyone copying it by hand."
          },
          "tech": {
            "title": "Trigger and tools",
            "text": "Claude ran on my computer with access to Slack and ClickUp. A reaction with the bug emote on a message was the trigger; a person still decides what counts as a bug."
          }
        },
        "pt-BR": {
          "simple": {
            "title": "O que faz",
            "text": "Qualquer pessoa do time reage a uma mensagem do chat com o emote de bug. O bug vai para o rastreador de bugs, todo escrito, sem ninguém copiar nada à mão."
          },
          "tech": {
            "title": "Gatilho e ferramentas",
            "text": "O Claude rodava no meu computador com acesso ao Slack e ao ClickUp. Uma reação com o emote de bug numa mensagem era o gatilho; quem decide o que é bug continua sendo uma pessoa."
          }
        }
      },
      {
        "pic": "explainers/team-emote-message",
        "en": {
          "alt": "Recreated chat message: QA 1 describes a coin counter bug in Game A, with a video and a bug emote reaction.",
          "simple": {
            "title": "Someone reacts with the bug emote",
            "text": "Here a tester describes a coin bug and attaches a video. One bug reaction is all it takes."
          },
          "tech": {
            "title": "The trigger",
            "text": "The reaction marks the message. Claude reads the text and any video or screenshot attached to it."
          }
        },
        "pt-BR": {
          "alt": "Mensagem de chat recriada: QA 1 descreve um bug no contador de moedas do Game A, com vídeo e uma reação de emote de bug.",
          "simple": {
            "title": "Alguém reage com o emote de bug",
            "text": "Aqui um testador descreve um bug de moedas e anexa um vídeo. Uma reação de bug é o suficiente."
          },
          "tech": {
            "title": "O gatilho",
            "text": "A reação marca a mensagem. O Claude lê o texto e qualquer vídeo ou captura de tela anexado."
          }
        }
      },
      {
        "pic": "explainers/team-bug-task",
        "en": {
          "alt": "Recreated bug ticket: title, status, severity, steps, actual result, expected result, the video and a link to the chat message.",
          "simple": {
            "title": "Claude writes a complete bug",
            "text": "Title, steps, actual result and expected result, with the video attached and a link back to the chat message."
          },
          "tech": {
            "title": "The same template every time",
            "text": "Every bug follows one format, so developers always find the same fields. The attachment comes along, and the chat link keeps the original conversation one click away."
          }
        },
        "pt-BR": {
          "alt": "Bug recriado: título, status, severidade, passos, resultado obtido, resultado esperado, o vídeo e o link da mensagem do chat.",
          "simple": {
            "title": "O Claude escreve um bug completo",
            "text": "Título, passos, resultado obtido e esperado, com o vídeo anexado e um link de volta para a mensagem do chat."
          },
          "tech": {
            "title": "O mesmo modelo sempre",
            "text": "Todo bug segue o mesmo formato, então os desenvolvedores sempre encontram os mesmos campos. O anexo vai junto, e o link do chat mantém a conversa original a um clique."
          }
        }
      },
      {
        "svg": [
          "flow",
          {
            "en": [
              "Bug said in chat",
              "Ticket in seconds",
              "Nothing lost"
            ],
            "pt-BR": [
              "Bug dito no chat",
              "Ticket em segundos",
              "Nada se perde"
            ]
          }
        ],
        "en": {
          "simple": {
            "title": "Why it helped",
            "text": "Bugs mentioned in chat are easy to forget. Here each one became a complete ticket in seconds, written the same way every time."
          },
          "tech": {
            "title": "Design choices",
            "text": "A person decides what is a bug (the emote); the AI only does the writing. Keeping the chat link means nobody loses the context of the report."
          }
        },
        "pt-BR": {
          "simple": {
            "title": "Por que ajudou",
            "text": "Bugs citados no chat são fáceis de esquecer. Aqui cada um virava um ticket completo em segundos, escrito sempre do mesmo jeito."
          },
          "tech": {
            "title": "Escolhas de design",
            "text": "Uma pessoa decide o que é bug (o emote); a IA só escreve. Guardar o link do chat faz ninguém perder o contexto do reporte."
          }
        }
      }
    ]
  },
  "weekly-report": {
    "tools": [
      "Claude",
      "Scheduled task",
      "ClickUp",
      "Slack",
      "Notion"
    ],
    "en": {
      "title": "How the weekly QA report works"
    },
    "pt-BR": {
      "title": "Como funciona o relatório semanal de QA"
    },
    "steps": [
      {
        "svg": [
          "flow",
          {
            "en": [
              "Friday 18:00",
              "Read ClickUp and Slack",
              "Post on Slack",
              "Save in Notion"
            ],
            "pt-BR": [
              "Sexta 18:00",
              "Lê ClickUp e Slack",
              "Publica no Slack",
              "Salva no Notion"
            ]
          }
        ],
        "en": {
          "simple": {
            "title": "What it does",
            "text": "Every Friday evening, a summary of the QA week is written and shared with the team automatically."
          },
          "tech": {
            "title": "Schedule and tools",
            "text": "A scheduled task on my computer started Claude every Friday at 18:00, Brasília time. Claude read ClickUp and the team's Slack channels, then wrote to Slack and Notion."
          }
        },
        "pt-BR": {
          "simple": {
            "title": "O que faz",
            "text": "Toda sexta à noite, um resumo da semana de QA é escrito e compartilhado com o time automaticamente."
          },
          "tech": {
            "title": "Agendamento e ferramentas",
            "text": "Uma tarefa agendada no meu computador iniciava o Claude toda sexta às 18:00, horário de Brasília. O Claude lia o ClickUp e os canais do Slack do time, e depois escrevia no Slack e no Notion."
          }
        }
      },
      {
        "svg": [
          "flow",
          {
            "en": [
              "ClickUp: bugs found per game",
              "Slack: tests performed",
              "One weekly summary"
            ],
            "pt-BR": [
              "ClickUp: bugs por jogo",
              "Slack: testes feitos",
              "Um resumo da semana"
            ]
          }
        ],
        "en": {
          "simple": {
            "title": "It reads the week",
            "text": "Claude counts the bugs found in each game and lists the tests the team performed that week."
          },
          "tech": {
            "title": "What it reads",
            "text": "ClickUp gives the bugs found that week in each game; the Slack channels give the tests that were run. Claude puts both together."
          }
        },
        "pt-BR": {
          "simple": {
            "title": "Lê a semana",
            "text": "O Claude conta os bugs encontrados em cada jogo e lista os testes que o time fez naquela semana."
          },
          "tech": {
            "title": "O que ele lê",
            "text": "O ClickUp dá os bugs encontrados na semana em cada jogo; os canais do Slack dão os testes que foram feitos. O Claude junta os dois."
          }
        }
      },
      {
        "pic": "explainers/team-weekly-message",
        "en": {
          "alt": "Recreated chat post from the QA bot on Friday at 18:00: bugs found this week in Game A and Game B, and the tests performed.",
          "simple": {
            "title": "Posted for the team",
            "text": "A short message on Slack with the bugs found in each game and the tests performed."
          },
          "tech": {
            "title": "The Slack post",
            "text": "The same format every week makes changes easy to spot. The numbers in this picture are samples."
          }
        },
        "pt-BR": {
          "alt": "Mensagem de chat recriada do bot de QA na sexta às 18:00: bugs encontrados na semana no Game A e no Game B, e os testes feitos.",
          "simple": {
            "title": "Publicado para o time",
            "text": "Uma mensagem curta no Slack com os bugs encontrados em cada jogo e os testes feitos."
          },
          "tech": {
            "title": "A mensagem no Slack",
            "text": "O mesmo formato toda semana deixa as mudanças fáceis de ver. Os números desta imagem são exemplos."
          }
        }
      },
      {
        "pic": "explainers/team-weekly-doc",
        "en": {
          "alt": "Recreated page in a notes app: QA weekly report for week 48, with bugs found per game and the tests performed.",
          "simple": {
            "title": "Saved in Notion",
            "text": "The same report becomes a Notion page, so the weeks can be compared later."
          },
          "tech": {
            "title": "History in Notion",
            "text": "One page per week, created by the automation, so the team can look back at any week."
          }
        },
        "pt-BR": {
          "alt": "Página recriada num app de notas: relatório semanal de QA da semana 48, com bugs por jogo e os testes feitos.",
          "simple": {
            "title": "Salvo no Notion",
            "text": "O mesmo relatório vira uma página no Notion, para comparar as semanas depois."
          },
          "tech": {
            "title": "Histórico no Notion",
            "text": "Uma página por semana, criada pela automação, para o time consultar qualquer semana."
          }
        }
      }
    ]
  },
};

/**
 * "How it works" in each skill card: 3 to 5 steps [title, how it is done], taken from the skill's own SKILL.md,
 * and a real result from the example runs in the QA Skills repo. Facts must match those runs.
 * loop: index of a step that is repeated; loopLabel is shown on it.
 */
export const SKILL_FLOWS = {
  'test-design': {
    en: {
      steps: [
        ['Product in', 'Point it at a website, app, API, code or a written spec.'],
        ['Suggest tests', 'Writes test cases for normal use, mistakes and edge cases, with named techniques, ranked by risk.'],
        ['You approve', 'It stops and waits: a person picks which cases to build and which tools to use.'],
        ['Build and prove tests', 'Writes the approved tests, runs them several times and makes one fail on purpose to prove they work.'],
      ],
      result: { where: 'SauceDemo, a public practice shop', text: '54 test cases and 12 questions for the team. 13 tests approved and built; the 11 main tests passed 3 out of 3 runs, and 2 caught the bugs the shop plants on purpose.' },
    },
    'pt-BR': {
      steps: [
        ['Produto entra', 'Você aponta para um site, app, API, código ou uma especificação escrita.'],
        ['Sugere testes', 'Escreve casos de teste para uso normal, erros e casos de borda, com técnicas nomeadas e priorizados por risco.'],
        ['Você aprova', 'Ela para e espera: uma pessoa escolhe quais casos criar e quais ferramentas usar.'],
        ['Cria e comprova os testes', 'Escreve os testes aprovados, roda várias vezes e faz um falhar de propósito para provar que funcionam.'],
      ],
      result: { where: 'SauceDemo, uma loja pública de treino', text: '54 casos de teste e 12 perguntas para o time. 13 testes aprovados e criados; os 11 testes principais passaram 3 de 3 vezes, e 2 pegaram os bugs que a loja coloca de propósito.' },
    },
  },
  'root-cause-analysis': {
    en: {
      steps: [
        ['One bug report', 'Starts from a bug report written the way a tester files it.'],
        ['See the bug', 'Runs the product and makes the bug happen before reading any code.'],
        ['Find the line', 'Traces the problem to the exact file and line, and lists what else the same cause breaks.'],
        ['Prove it on/off', 'Switches the fix on and off: the bug must disappear and come back with it.'],
        ['Regression test', 'Adds a test that fails with the bug and passes with the fix, so it cannot return unnoticed.'],
      ],
      result: { where: '5 bugs in Pixel Swarm and QA Workspace', text: '60/60 with the skill, 46/60 without it (same AI model). A proven fix and a regression test for all 5 bugs, against 0 of 5 without. It also turned a vague player report into a new real bug: Free Coins paid 6 times in a day instead of 5.' },
    },
    'pt-BR': {
      steps: [
        ['Um reporte de bug', 'Começa de um reporte de bug escrito do jeito que um testador registra.'],
        ['Ver o bug', 'Roda o produto e faz o bug acontecer antes de ler qualquer código.'],
        ['Achar a linha', 'Rastreia o problema até o arquivo e a linha exatos, e lista o que mais a mesma causa quebra.'],
        ['Comprovar liga/desliga', 'Liga e desliga a correção: o bug precisa sumir e voltar junto com ela.'],
        ['Teste de regressão', 'Adiciona um teste que falha com o bug e passa com a correção, para ele não voltar sem ninguém ver.'],
      ],
      result: { where: '5 bugs no Pixel Swarm e no QA Workspace', text: '60/60 com a skill, 46/60 sem ela (mesmo modelo de IA). Correção comprovada e teste de regressão para os 5 bugs, contra 0 de 5 sem ela. Também transformou um reporte vago de jogador em um bug novo e real: as Moedas Grátis pagavam 6 vezes por dia em vez de 5.' },
    },
  },
  'qa-evidence': {
    loop: 1,
    loopLabel: '×2',
    en: {
      steps: [
        ['Observe', 'Marks something as passed only after seeing it work: a screenshot, a log or the saved state.'],
        ['Reproduce', 'A bug counts as confirmed only after it happens twice from a clean start.'],
        ['Capture proof', 'Every bug gets a screenshot or video, the steps, expected vs actual, and the file and line when known.'],
        ['Report', 'Builds one HTML report where every area is PASS, FAIL, PARTIAL, BLOCKED or NOT TESTED, with the reason.'],
      ],
      result: { where: 'Pixel Swarm, full QA pass', text: '18 findings, each with proof. For example, BUG-002 was reproduced 3 out of 3 times, with before and after screenshots, a video and pixel measurements.' },
    },
    'pt-BR': {
      steps: [
        ['Observar', 'Só marca algo como aprovado depois de ver funcionando: uma captura de tela, um log ou o estado salvo.'],
        ['Reproduzir', 'Um bug só conta como confirmado depois de acontecer duas vezes a partir de um início limpo.'],
        ['Capturar a prova', 'Todo bug ganha captura de tela ou vídeo, os passos, esperado e obtido, e o arquivo e a linha quando se sabe.'],
        ['Relatório', 'Monta um relatório HTML em que cada área é PASS, FAIL, PARTIAL, BLOCKED ou NOT TESTED, com o motivo.'],
      ],
      result: { where: 'Pixel Swarm, teste de QA completo', text: '18 achados, cada um com prova. Por exemplo, o BUG-002 foi reproduzido 3 de 3 vezes, com capturas de antes e depois, um vídeo e medidas em pixels.' },
    },
  },
  'test-game-full': {
    en: {
      steps: [
        ['Detect the features', 'Looks at the game and its code to find which features exist: store, levels, settings, saves.'],
        ['Quick smoke check', 'Checks that the game starts and the main menu works. If not, it stops there.'],
        ['Run the matching skills', 'Runs only the skills that fit, from quick text checks to long save and performance tests.'],
        ['One report and a verdict', 'Merges repeated findings into one report and says whether the build is ready to release.'],
      ],
      result: { where: 'Pixel Swarm', text: '9 test areas, 18 findings: 0 critical, 3 major. Verdict: "Not ready for a store release. Fine as a public web demo."' },
    },
    'pt-BR': {
      steps: [
        ['Detecta as funções', 'Olha o jogo e o código para descobrir o que existe: loja, fases, configurações, saves.'],
        ['Smoke test rápido', 'Confere se o jogo abre e se o menu principal funciona. Se não, para por aí.'],
        ['Roda as skills certas', 'Roda só as skills que fazem sentido, de checagens rápidas de texto a testes longos de save e performance.'],
        ['Um relatório e um veredito', 'Junta achados repetidos em um relatório e diz se a versão está pronta para lançar.'],
      ],
      result: { where: 'Pixel Swarm', text: '9 áreas de teste, 18 achados: 0 críticos, 3 major. Veredito: "Não está pronto para a loja de apps. Está bom como demo pública na web."' },
    },
  },
  'full-playthrough': {
    en: {
      steps: [
        ['List all content', 'Reads the game data to count every level, world, mode and unlock, including locked ones.'],
        ['Play like a player', 'Plays everything in the order the game unlocks it, using the game\'s own buttons.'],
        ['Log progress', 'Records stars, rewards and time for each level, and checks that progress survives a reload.'],
        ['Report', 'Shows what was completed, what was assisted and any bug found, with proof for every level.'],
      ],
      result: { where: 'Pixel Swarm', text: '102 of 102 levels completed in 1 h 34 min, with 3,875 real clicks. Coins earned matched the game\'s rules exactly, and 17 of 17 reload checks kept the progress. 1 major bug found: player XP never grows.' },
    },
    'pt-BR': {
      steps: [
        ['Lista todo o conteúdo', 'Lê os dados do jogo para contar cada fase, mundo, modo e desbloqueio, inclusive os bloqueados.'],
        ['Joga como um jogador', 'Joga tudo na ordem em que o jogo libera, usando os botões do próprio jogo.'],
        ['Registra o progresso', 'Anota estrelas, recompensas e tempo de cada fase, e confere se o progresso continua depois de recarregar.'],
        ['Relatório', 'Mostra o que foi concluído, o que teve ajuda e qualquer bug encontrado, com prova de cada fase.'],
      ],
      result: { where: 'Pixel Swarm', text: '102 de 102 fases concluídas em 1 h 34 min, com 3.875 cliques reais. As moedas ganhas bateram exatamente com as regras do jogo, e 17 de 17 recarregamentos mantiveram o progresso. 1 bug major encontrado: o XP do jogador nunca aumenta.' },
    },
  },
  'text-review': {
    en: {
      steps: [
        ['Extract every text', 'Pulls every piece of text players can see out of the code and data files.'],
        ['Review', 'Checks typos, grammar, punctuation, consistent terms, placeholders, plurals and leftover developer text.'],
        ['Check it in the game', 'Opens the game to confirm each problem on screen and catch text that overlaps or gets cut.'],
        ['Report with file and line', 'Each finding points to the exact file and line, with a suggested fix and a screenshot.'],
      ],
      result: { where: 'Pixel Swarm', text: '861 texts reviewed: 0 spelling or grammar errors, 6 text issues (for example "bees" and "bugs" used for the same thing) and 3 questions for the team.' },
    },
    'pt-BR': {
      steps: [
        ['Extrai todo texto', 'Tira do código e dos arquivos de dados todo texto que o jogador pode ver.'],
        ['Revisa', 'Confere erros de digitação, gramática, pontuação, termos consistentes, placeholders, plurais e textos esquecidos de desenvolvimento.'],
        ['Confere no jogo', 'Abre o jogo para confirmar cada problema na tela e pegar textos sobrepostos ou cortados.'],
        ['Relatório com arquivo e linha', 'Cada achado aponta o arquivo e a linha exatos, com sugestão de correção e captura de tela.'],
      ],
      result: { where: 'Pixel Swarm', text: '861 textos revisados: 0 erros de ortografia ou gramática, 6 problemas de texto (por exemplo, "bees" e "bugs" usados para a mesma coisa) e 3 perguntas para o time.' },
    },
  },
  'test-ui': {
    en: {
      steps: [
        ['Map every screen', 'Opens every screen and pop-up once and records how to open and close each one.'],
        ['Phone to ultrawide', 'Takes a screenshot of every screen at each size, from small phones to wide monitors.'],
        ['Screenshot each issue', 'Checks navigation, buttons and layout; each problem gets a screenshot at the exact size, next to one that looks right.'],
        ['Report', 'Lists every size and screen as passed or failed, with the evidence.'],
      ],
      result: { where: 'Pixel Swarm', text: '10 screens checked at 6 sizes. Found BUG-002 (major): on 360 px phones, the Settings gear is pushed off the screen once a player has 9,999 coins.' },
    },
    'pt-BR': {
      steps: [
        ['Mapeia cada tela', 'Abre cada tela e pop-up uma vez e anota como abrir e fechar cada um.'],
        ['Do celular ao ultrawide', 'Tira uma captura de cada tela em cada tamanho, de celulares pequenos a monitores largos.'],
        ['Captura de cada problema', 'Confere navegação, botões e layout; cada problema ganha uma captura no tamanho exato, ao lado de uma que está certa.'],
        ['Relatório', 'Lista cada tamanho e tela como aprovado ou reprovado, com a evidência.'],
      ],
      result: { where: 'Pixel Swarm', text: '10 telas conferidas em 6 tamanhos. Achou o BUG-002 (major): em celulares de 360 px, a engrenagem de Configurações sai da tela quando o jogador tem 9.999 moedas.' },
    },
  },
  'test-settings': {
    en: {
      steps: [
        ['List every option', 'Lists each setting with its default value, where it is saved and what it should change.'],
        ['Change it', 'Changes each option and checks the effect through the game\'s own state, not just how the switch looks.'],
        ['Restart and check', 'Reloads the game to confirm the choice was kept, and checks that reset works.'],
        ['Report', 'Says what was proven by values and what still needs a human ear or eye.'],
      ],
      result: { where: 'Pixel Swarm', text: 'Every switch works and is kept after a reload. "Sounds off" was proven silent through the audio engine: 0 sound effects played, against 4 with sound on.' },
    },
    'pt-BR': {
      steps: [
        ['Lista cada opção', 'Lista cada configuração com o valor padrão, onde fica salva e o que deveria mudar.'],
        ['Altera', 'Muda cada opção e confere o efeito pelo estado do próprio jogo, não só pela aparência do botão.'],
        ['Reinicia e confere', 'Recarrega o jogo para confirmar que a escolha ficou salva, e confere se o reset funciona.'],
        ['Relatório', 'Diz o que foi provado por valores e o que ainda precisa de ouvido ou olho humano.'],
      ],
      result: { where: 'Pixel Swarm', text: 'Todos os botões funcionam e ficam salvos depois de recarregar. O "som desligado" foi provado em silêncio pelo motor de áudio: 0 efeitos sonoros tocados, contra 4 com o som ligado.' },
    },
  },
  'test-puzzles': {
    en: {
      steps: [
        ['Model the rules', 'Writes down the win, lose and move rules, each linked to the line of code that applies it.'],
        ['Check all level data', 'A script checks every level: no gaps, no duplicates, every level solvable.'],
        ['Play in the game', 'Plays sample levels (the first, the last, the hardest, one per special piece) and tries undo, hints and boosters.'],
        ['Report', 'Each bug comes with the exact list of moves that reproduces it, plus the state before and after.'],
      ],
      result: { where: 'Pixel Swarm', text: '102 of 102 levels solvable, and all 10 special pieces won in the real game. Found BUG-004: repeated fails grow the board to 10 slots when the limit is 7.' },
    },
    'pt-BR': {
      steps: [
        ['Modela as regras', 'Escreve as regras de vitória, derrota e jogadas, cada uma ligada à linha de código que a aplica.'],
        ['Confere os dados das fases', 'Um script confere cada fase: sem buracos, sem repetidas, todas com solução.'],
        ['Joga no jogo', 'Joga fases de amostra (a primeira, a última, a mais difícil, uma por peça especial) e testa desfazer, dicas e boosters.'],
        ['Relatório', 'Cada bug vem com a lista exata de jogadas que o reproduz, mais o estado antes e depois.'],
      ],
      result: { where: 'Pixel Swarm', text: '102 de 102 fases com solução, e as 10 peças especiais vencidas no jogo real. Achou o BUG-004: falhas repetidas aumentam o tabuleiro para 10 espaços quando o limite é 7.' },
    },
  },
  'test-store': {
    en: {
      steps: [
        ['Map the store', 'Finds everything that sells or gives something, and the true prices in the game data.'],
        ['Buy, refuse, restore', 'Buys each item, tries without enough money, taps twice and restores purchases. It never spends real money.'],
        ['Check every balance', 'Compares every balance before and after a purchase with what the price table says.'],
        ['Report', 'Every purchase has its before and after numbers; a bug shows expected against actual.'],
      ],
      result: { where: 'Pixel Swarm', text: 'Prices and balances were exact in every purchase. Found BUG-003 (major): the $4.99 offer that includes No Ads is still sold to players who already own No Ads.' },
    },
    'pt-BR': {
      steps: [
        ['Mapeia a loja', 'Encontra tudo que vende ou dá algo, e os preços verdadeiros nos dados do jogo.'],
        ['Compra, recusa, restaura', 'Compra cada item, tenta sem dinheiro suficiente, toca duas vezes e restaura compras. Nunca gasta dinheiro real.'],
        ['Confere cada saldo', 'Compara cada saldo antes e depois da compra com o que a tabela de preços diz.'],
        ['Relatório', 'Toda compra tem os números de antes e depois; um bug mostra o esperado contra o obtido.'],
      ],
      result: { where: 'Pixel Swarm', text: 'Preços e saldos exatos em todas as compras. Achou o BUG-003 (major): a oferta de $4,99 que inclui Sem Anúncios continua à venda para quem já tem Sem Anúncios.' },
    },
  },
  'test-progression': {
    en: {
      steps: [
        ['Map the save systems', 'Finds where progress is saved and lists every rule: unlocks, XP, daily rewards, quests and events.'],
        ['Reload, change the clock', 'Reloads, breaks the save on purpose and moves the date to test a new day and missed days.'],
        ['Check progress is kept', 'Compares the save before and after each step, and tests every unlock at its exact limit.'],
        ['Report', 'Restores the original save and reports each system with the save files as proof.'],
      ],
      result: { where: 'Pixel Swarm', text: 'Daily rewards, unlocks and broken-save recovery all correct. Found BUG-001 (major), reproduced 12 out of 12 times: tapping outside "Level Complete" closes it, and the coins are never paid.' },
    },
    'pt-BR': {
      steps: [
        ['Mapeia o que é salvo', 'Encontra onde o progresso é salvo e lista cada regra: desbloqueios, XP, recompensas diárias, missões e eventos.'],
        ['Recarrega, muda o relógio', 'Recarrega, quebra o save de propósito e muda a data para testar um novo dia e dias perdidos.'],
        ['Confere se o progresso fica', 'Compara o save antes e depois de cada passo, e testa cada desbloqueio no limite exato.'],
        ['Relatório', 'Restaura o save original e relata cada sistema com os arquivos de save como prova.'],
      ],
      result: { where: 'Pixel Swarm', text: 'Recompensas diárias, desbloqueios e recuperação de save quebrado, tudo certo. Achou o BUG-001 (major), reproduzido 12 de 12 vezes: tocar fora do "Level Complete" fecha a janela, e as moedas nunca são pagas.' },
    },
  },
  'test-performance': {
    en: {
      steps: [
        ['Agree on budgets', 'Sets the targets first, for example at least 45 fps even for the slowest 1% of frames.'],
        ['Measure', 'Measures load time, frame rate, stutters and memory, 3 runs each, also with the computer slowed down.'],
        ['Compare to budgets', 'Checks each number against its target and keeps the raw data as proof.'],
        ['Report with charts', 'Charts and numbers, with a clear note that they come from a test machine, not real phones.'],
      ],
      result: { where: 'Pixel Swarm', text: 'Loads in 3.1 s. The slowest 1% of frames still ran at 58 fps with the CPU slowed down 4 times. Memory grew 0.95 MB a minute, under the 1 MB budget. All budgets met.' },
    },
    'pt-BR': {
      steps: [
        ['Combina os limites', 'Define as metas antes, por exemplo pelo menos 45 fps mesmo para o 1% de quadros mais lentos.'],
        ['Mede', 'Mede tempo de carregamento, taxa de quadros, travadas e memória, 3 vezes cada, também com o computador desacelerado.'],
        ['Compara com os limites', 'Confere cada número contra a meta e guarda os dados brutos como prova.'],
        ['Relatório com gráficos', 'Gráficos e números, com um aviso claro de que vêm de uma máquina de teste, não de celulares reais.'],
      ],
      result: { where: 'Pixel Swarm', text: 'Carrega em 3,1 s. O 1% de quadros mais lentos ainda rodou a 58 fps com a CPU 4 vezes mais lenta. A memória cresceu 0,95 MB por minuto, abaixo do limite de 1 MB. Todas as metas cumpridas.' },
    },
  },
};

/**
 * Team workflow automations built for a game QA team. The originals were internal, so the site shows
 * them recreated with made-up data. Each flow step is [title, how it works]. explain: an EXPLAINERS id.
 */
export const TEAM_AUTOMATIONS = [
  {
    id: 'ready-for-test',
    tools: ['Zapier', 'ClickUp automations', 'Slack'],
    en: {
      name: 'Ready for test alert',
      flow: [
        ['Bug moved to Ready for test', 'A developer finishes the fix and moves the bug on the ClickUp board.'],
        ['Message on Slack', 'First with Zapier, later with ClickUp\'s own automations, a message goes out with the bug link.'],
        ['Testers start right away', 'QA knows the fix is ready without watching the board.'],
      ],
      why: 'Fixes were tested sooner, because nobody had to keep checking the board to know a bug was ready.',
    },
    'pt-BR': {
      name: 'Aviso de pronto para teste',
      flow: [
        ['Bug movido para Ready for test', 'Um desenvolvedor termina a correção e move o bug no quadro do ClickUp.'],
        ['Mensagem no Slack', 'Primeiro com o Zapier, depois com as automações do próprio ClickUp, sai uma mensagem com o link do bug.'],
        ['Testadores começam na hora', 'O QA sabe que a correção está pronta sem ficar olhando o quadro.'],
      ],
      why: 'As correções eram testadas mais cedo, porque ninguém precisava ficar conferindo o quadro para saber que um bug estava pronto.',
    },
  },
  {
    id: 'bug-report-emote',
    tools: ['Claude', 'Slack', 'ClickUp'],
    explain: 'bug-report-emote',
    en: {
      name: 'Bug report from an emote',
      flow: [
        ['Emote on a Slack message', 'Someone reacts with the bug emote to a message that describes a bug.'],
        ['Claude writes the bug', 'Claude, running on my computer, writes the title, steps, actual result and expected result.'],
        ['Bug filed in ClickUp', 'With the video or screenshot attached, when there is one, and the link to the Slack message.'],
      ],
      why: 'Bugs mentioned in chat became complete, consistent reports in seconds, and none got lost in the conversation.',
    },
    'pt-BR': {
      name: 'Reporte de bug por emote',
      flow: [
        ['Emote numa mensagem do Slack', 'Alguém reage com o emote de bug a uma mensagem que descreve um bug.'],
        ['O Claude escreve o bug', 'O Claude, rodando no meu computador, escreve o título, os passos, o resultado obtido e o esperado.'],
        ['Bug registrado no ClickUp', 'Com o vídeo ou a captura de tela anexados, quando existem, e o link da mensagem do Slack.'],
      ],
      why: 'Bugs citados no chat viravam reportes completos e padronizados em segundos, e nenhum se perdia na conversa.',
    },
  },
  {
    id: 'pending-build-alert',
    tools: ['ClickUp', 'Slack'],
    en: {
      name: 'Pending build alert',
      flow: [
        ['Bug waits in Pending build', 'The fix is done, but the bug is waiting in Pending build for a new build.'],
        ['More than 1 hour?', 'The automation checks how long the bug has been waiting.'],
        ['Alert in the game channel', 'A message with the bug link, its title and the name of the developer who fixed it.'],
      ],
      why: 'Fixes stuck waiting for a build were noticed within an hour, and the right person knew it was their turn.',
    },
    'pt-BR': {
      name: 'Alerta de build pendente',
      flow: [
        ['Bug esperando em Pending build', 'A correção está pronta, mas o bug espera em Pending build por uma nova build.'],
        ['Mais de 1 hora?', 'A automação confere há quanto tempo o bug está esperando.'],
        ['Alerta no canal do jogo', 'Uma mensagem com o link do bug, o título e o nome do desenvolvedor que corrigiu.'],
      ],
      why: 'Correções paradas esperando build eram percebidas em até uma hora, e a pessoa certa sabia que era a vez dela.',
    },
  },
  {
    id: 'weekly-report',
    tools: ['Claude', 'ClickUp', 'Slack', 'Notion'],
    explain: 'weekly-report',
    en: {
      name: 'Weekly QA report',
      flow: [
        ['Every Friday at 18:00 BRT', 'A scheduled run starts Claude on my computer.'],
        ['Claude reads the week', 'It reads ClickUp and the Slack channels: bugs found in each game and the tests performed.'],
        ['Posted on Slack and Notion', 'A summary message for the team, and a Notion page to keep the history.'],
      ],
      why: 'The whole team saw the QA week at a glance, with a history to compare weeks, and nobody had to write it by hand.',
    },
    'pt-BR': {
      name: 'Relatório semanal de QA',
      flow: [
        ['Toda sexta às 18:00 (Brasília)', 'Uma execução agendada inicia o Claude no meu computador.'],
        ['O Claude lê a semana', 'Lê o ClickUp e os canais do Slack: bugs encontrados em cada jogo e os testes feitos.'],
        ['Publicado no Slack e no Notion', 'Uma mensagem de resumo para o time e uma página no Notion para guardar o histórico.'],
      ],
      why: 'O time todo via a semana de QA num relance, com histórico para comparar as semanas, e ninguém precisava escrever à mão.',
    },
  },
  {
    id: 'feedback-emote',
    tools: ['Claude', 'Slack', 'ClickUp'],
    en: {
      name: 'Feedback from an emote',
      flow: [
        ['Feedback emote on a message', 'Someone reacts with the feedback emote to a message with feedback about a game.'],
        ['Claude picks it up', 'Claude reads the message and finds which game it belongs to.'],
        ['Saved in the game\'s list', 'The feedback goes into that game\'s list in ClickUp.'],
      ],
      why: 'Good feedback from the team was kept for each game instead of disappearing in the chat.',
    },
    'pt-BR': {
      name: 'Feedback por emote',
      flow: [
        ['Emote de feedback numa mensagem', 'Alguém reage com o emote de feedback a uma mensagem com feedback sobre um jogo.'],
        ['O Claude pega a mensagem', 'O Claude lê a mensagem e descobre de qual jogo ela é.'],
        ['Salvo na lista do jogo', 'O feedback vai para a lista daquele jogo no ClickUp.'],
      ],
      why: 'Os feedbacks bons do time ficavam guardados por jogo, em vez de sumirem no chat.',
    },
  },
  {
    id: 'critical-bug-alert',
    tools: ['ClickUp', 'Slack'],
    en: {
      name: 'Major and critical bug alert',
      flow: [
        ['Major or critical bug reported', 'A bug is filed with the severity Major or Critical.'],
        ['Team alerted at once', 'Developers and producers get a message straight away.'],
        ['Fixed first', 'Everyone knows it has to be fixed as soon as possible.'],
      ],
      why: 'The most serious bugs were seen right away, which helped keep the games stable.',
    },
    'pt-BR': {
      name: 'Alerta de bugs graves e críticos',
      flow: [
        ['Bug grave ou crítico reportado', 'Um bug é registrado com severidade Major ou Critical.'],
        ['Time avisado na hora', 'Desenvolvedores e produtores recebem uma mensagem na mesma hora.'],
        ['Corrigido primeiro', 'Todo mundo sabe que ele precisa ser corrigido o quanto antes.'],
      ],
      why: 'Os bugs mais graves eram vistos na hora, o que ajudava a manter os jogos estáveis.',
    },
  },
];
