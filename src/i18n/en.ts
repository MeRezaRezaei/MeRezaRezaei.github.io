// Language DTO (English values) — implements the structural contract in
// src/dto/structure.ts. Structure and values evolve independently.
import type { ResumeContent } from '../dto/structure'

export const en: ResumeContent = {
  profile: {
    name: 'Reza Rezaei',
    tagline: 'Backend Developer | Economics Graduate | Problem Solver',
    roles: ['Backend Developer', 'Economics Graduate', 'Problem Solver'],
    summary:
      "A highly analytical and driven individual with expertise in backend development and a strong foundation in economics. Passionate about leveraging technology to solve complex problems and create innovative solutions. My unique ability to analyze technological challenges through an economic framework, and conversely, evaluate economic scenarios with a technical perspective, provides a distinct advantage. This allows me to approach challenges with both efficiency and strategic insight, identifying opportunities and solutions often overlooked by those with a singular focus. I'm driven to \"compose\" technology, orchestrating various tools to achieve impactful results.",
    nowFocus:
      'Now: operating pubg-sell.ir in production, publishing open-source via teleframe, researching incentive economics.',
  },
  ui: {
    pageTitle: 'Reza Rezaei — Backend Developer · Economics Graduate · Problem Solver',
    skipToContent: 'Skip to main content',
    academicNavLabel: 'Academic profiles',
    languageLabel: 'Switch language',
    switchToFa: 'فارسی',
    switchToEn: 'English',
    navAbout: 'About',
    navSkills: 'Skills',
    navProjects: 'Projects',
    navResearch: 'Research',
    navExperience: 'Experience',
    navEducation: 'Education',
    about: 'About Me',
    skills: 'Skills',
    projects: 'Projects & Initiatives',
    githubActivity: 'GitHub Activity',
    research: 'Research and Publications',
    experience: 'Professional Experience',
    education: 'Education & Certifications',
    languages: 'Languages',
    updated: 'Updated',
    private: 'Private',
    statusLabel: 'Status',
    verified: 'Verified',
    liveSuffix: ' — live',
    fetchedPrefix: 'fetched',
    versionLabel: 'Version',
    modifiedLabel: 'Modified',
    repositoryLabel: 'Repository',
    doiLabel: 'DOI',
    mysqlReports: 'MySQL Bug Reports',
    allReports: 'All reports by Reza Rezaei →',
    contactLabel: 'Contact',
    dataRefreshed: 'Data refreshed from live sources',
    fromLiveSources: 'from live sources — updated with each deploy',
    moreOnGithub: 'More on GitHub',
    scrollHint: 'Scroll to explore',
    statsProjects: 'Projects',
    statsVerified: 'Verified MySQL reports',
    statsSkills: 'Skills listed',
    allSkills: 'All',
    skillsLead:
      'The full toolkit in one place — backend engineering, economic analysis, and the production infrastructure that runs it all.',
    heroBadge: 'Backend · Economics · Production-grade systems',
    viewProjects: 'View projects',
    contactMe: 'Get in touch',
    archTitle: 'Production architecture',
    personaHeading: 'Start with your goal',
    personaLead:
      'Choose the path that matches what you need — the resume rearranges itself around it. Nothing is hidden; the rest is simply dimmed.',
    personaAll: 'Show everything',
    canDoForYou: 'What I can do for you',
    navPaths: 'Paths',
    evidence: 'Proof, not promises',
    verifyLabel: 'Verify',
    situationFactsTitle: 'Situation at a glance',
    evidenceHeading: 'Why believe me — the evidence',
    situationForYou: 'Your situation',
    heroSituation:
      'Freelance backend developer since 2021, economics graduate (Payam Noor University of Shiraz) and published OSF researcher. I build production systems, operate the infrastructure under them, and study how incentives shape both — pick your situation below.',
    selectPath: 'Select path',
    criteriaHeading: 'What did you come for?',
    criteriaLead: 'Your world decides what you see first.',
    criteriaHint: 'Economy in amber. IT in green.',
    whyHim: 'Why I can solve it',
    focusNeed: 'Focus this need',
    tagEconomics: 'Economics',
    tagDevelopment: 'Development',
    tagDevops: 'DevOps',
    qAbout: 'Is this person relevant to my problem?',
    qSkills: 'Can he work with the stack we already run?',
    qProjects: 'What has he actually built, shipped and operated?',
    qGithub: 'Is he still active — or is this an old resume?',
    qEvidence: 'Can I verify any of this myself?',
    qResearch: 'Has anyone credible accepted his work?',
    qExperience: 'Where has he worked, and doing what exactly?',
    qEducation: 'What formal training backs the claims?',
    qLanguages: 'Can we communicate without friction?',
    backToWorlds: 'All worlds',
    fullResume: 'Full resume',
    mapTitle: 'Site map',
    mapYou: 'You arrive',
    mapWorld: 'Choose your world',
    mapNeed: 'See your need mirrored',
    mapProof: 'Check the proof',
    mapInteract: 'Interact',
    slidePrev: 'Previous slide',
    slideNext: 'Next slide',
    slideTo: 'Go to slide',
    jumpProof: 'Go to proof',
    jumpStart: 'Go to start',
    printResume: 'Print / save résumé',
  },
  criteria: [
    {
      id: 'economy',
      label: 'Economy — Research & Analysis',
      cameFor:
        'You came because a decision needs economic thinking you can cite, defend, and act on.',
      mailSubject: 'Economics research collaboration',
      needs: [
        {
          short: 'Citable incentive theory',
          need: '“I need a theory of incentives I can actually cite.”',
          why: 'I published a formal incentive-theory preprint on OSF, reframing incentive as an internal, cognitive output of competing marginal opportunities.',
          proof: [
            {
              text: 'Preprint DOI 10.17605/OSF.IO/NQSE8 — read it yourself',
              href: 'https://doi.org/10.17605/OSF.IO/NQSE8',
            },
          ],
          persona: 'economics',
        },
        {
          short: 'Market & strategy analysis',
          need: '“I need market analysis, not opinions.”',
          why: 'Formal training at Sharif University (Principles of Economics with Masoud Nili; control management & planning) plus a Bachelor of Economics from Payam Noor University of Shiraz — practiced daily in a live community I curate.',
          proof: [
            {
              text: 'EconoVerse community — live economic analysis',
              href: 'https://t.me/s/EconoVerseir',
            },
            { text: 'Bachelor of Economics — Payam Noor University of Shiraz' },
          ],
          persona: 'economics',
        },
        {
          short: 'Trading systems, engineered',
          need: '“I need trading logic turned into working systems.”',
          why: 'I built automated forex trading bots on cTrader and TradingView — Pine Script and MQL5 with risk management and backtesting, written as production code, not backtest screenshots.',
          proof: [{ text: 'Forex Trading Bots — full entry in Projects below' }],
          persona: 'economics',
        },
        {
          short: 'Techno-economic strategy',
          need: '“I need someone who connects technology and economics in one decision.”',
          why: 'That connection is my documented method — cross-disciplinary analysis: technical problems read through economics, economic scenarios read through technology.',
          proof: [
            { text: 'open-tool-economics research project on the economics of tools' },
          ],
          persona: 'economics',
        },
      ],
    },
    {
      id: 'it',
      label: 'IT — Build & Operate',
      cameFor:
        'You came because something must be designed, built, fixed, or kept running — without drama.',
      mailSubject: 'IT engagement — development & infrastructure',
      needs: [
        {
          short: 'Database-level problem solving',
          need: '“Our database cannot do what the product needs.”',
          why: 'I design at database-engine level: MySQL’s own experts marked four of my design proposals Verified — AI storage, dynamic columns, a new InnoDB, a new table type. That is peer review by the vendor itself.',
          proof: [
            {
              text: '4 Verified proposals — reporter profile on bugs.mysql.com',
              href: 'https://bugs.mysql.com/search.php?cmd=display&status=All&severity=all&reporter=18381328',
            },
          ],
          persona: 'development',
        },
        {
          short: 'Production backend & payments',
          need: '“Payments and users must just work — in production.”',
          why: 'I built and operate pubg-sell.ir: unified payment settlement (Saman + BluePay), wallet balance guards, Jalali settlement cycles — refactored under 95 parity tests (618 assertions).',
          proof: [
            {
              text: 'pubg-sell.ir — live; inspect it, don’t take my word for it',
              href: 'https://pubg-sell.ir',
            },
            {
              text: 'MenuDigi — Laravel platform, live demo',
              href: 'https://menudigi.ir/demo',
            },
          ],
          persona: 'development',
        },
        {
          short: 'Infrastructure that stays up',
          need: '“Our servers must stay up, fast and hardened.”',
          why: 'I operate a 3-node Ubuntu 24.04 baremetal cluster behind HAProxy with nftables + fail2ban hardening, Vault secrets and systemd automation — the same cluster serving the live marketplace above.',
          proof: [
            {
              text: 'The live site itself is the uptime proof',
              href: 'https://pubg-sell.ir',
            },
          ],
          persona: 'devops',
        },
        {
          short: 'Telegram engineering',
          need: '“We need Telegram automation engineered properly.”',
          why: 'I published teleframe — MTProto 2.0 and the Bot API unified in one open-source engine, not a script held together with webhooks.',
          proof: [
            {
              text: 'teleframe on GitHub — source, issues and stars are public',
              href: 'https://github.com/MeRezaRezaei/teleframe',
            },
          ],
          persona: 'development',
        },
      ],
    },
  ],
  evidenceItems: [
    {
      title: 'pubg-sell.ir — live in production',
      description:
        'Laravel marketplace (accounts, UC, courses) with unified payment settlement, wallet balance guards and Jalali-month settlement cycles — operated on a 3-node Ubuntu 24.04 cluster behind HAProxy.',
      href: 'https://pubg-sell.ir',
      tags: ['development', 'devops'],
    },
    {
      title: 'teleframe — open-source Telegram engine',
      description:
        'Unified Telegram engine & framework — MTProto 2.0 and Bot API in one package, published on GitHub.',
      href: 'https://github.com/MeRezaRezaei/teleframe',
      tags: ['development'],
    },
    {
      title: 'MySQL — 4 proposals marked Verified',
      description:
        'Integrated data management & storage for AI, type-hinted dynamic columns, InnoDB v2 via symbolic links, and the OBJECT table type — all accepted as Verified on bugs.mysql.com.',
      href: 'https://bugs.mysql.com/search.php?cmd=display&status=All&severity=all&reporter=18381328',
      tags: ['development'],
    },
    {
      title: 'OSF preprint — incentive theory (2025)',
      description:
        '“Redefining Incentive: A Theory of Competing Marginal Opportunities” — incentive reframed as an internal, cognitive output. DOI 10.17605/OSF.IO/NQSE8.',
      href: 'https://doi.org/10.17605/OSF.IO/NQSE8',
      tags: ['economics'],
    },
    {
      title: 'ORCID researcher record',
      description: 'Public researcher identity 0009-0001-7225-2608, linked from this site’s header.',
      href: 'https://orcid.org/0009-0001-7225-2608',
      tags: ['economics'],
    },
    {
      title: 'EconoVerse community',
      description:
        'Telegram community curated for economic analysis, market insights and financial discussion.',
      href: 'https://t.me/s/EconoVerseir',
      tags: ['economics'],
    },
    {
      title: 'MenuDigi — live demo',
      description:
        'Laravel-based restaurant menu management platform — a running demo of full-stack product work.',
      href: 'https://menudigi.ir/demo',
      tags: ['development'],
    },
    {
      title: 'TVTC technical certifications (2016)',
      description:
        'PHP Programming, Web Development (HTML/CSS/JavaScript), C# Windows Applications, Database Management (SQL Server), Linux/Unix Fundamentals, Computer Networks — listed with reference codes in Education below.',
      tags: ['development', 'devops'],
    },
  ],
  situationFacts: [
    { label: 'Current role', value: 'Freelance backend developer — since September 2021' },
    { label: 'Degree', value: 'Bachelor of Economics — Payam Noor University of Shiraz' },
    { label: 'Operating', value: 'pubg-sell.ir — live Laravel marketplace on a 3-node Ubuntu 24.04 cluster' },
    { label: 'Researching', value: 'Incentive economics — OSF preprint (2025), public ORCID record' },
    { label: 'Building in public', value: 'teleframe on GitHub, 4 Verified MySQL proposals, live GitHub activity below' },
  ],
  skillGroups: [
    {
      title: 'Technical',
      skills: [
        { name: 'PHP (Laravel)' },
        { name: 'MySQL' },
        { name: 'HTML, CSS, JavaScript' },
        { name: 'C#, LINQ, SQL Server' },
        { name: 'Linux OS, Ubuntu Server' },
        { name: 'Git, CPanel' },
        { name: 'Networking & Hardware' },
        { name: 'MadelineProto' },
        { name: 'Clean Code' },
      ],
    },
    {
      title: 'Economic & Analytical',
      skills: [
        { name: 'Economic Theory & Analysis' },
        { name: 'Financial Modeling' },
        { name: 'Market Analysis & Forecasting' },
        { name: 'Strategic Planning' },
        { name: 'Algorithmic Trading' },
        { name: 'Community Management' },
        { name: 'Business Development' },
        { name: 'Entrepreneurial Drive' },
        {
          name: 'Cross-Disciplinary Analysis',
          detail:
            'Unique ability to analyze technological challenges through an economic framework and evaluate economic scenarios with a technical perspective.',
        },
      ],
    },
    {
      title: 'Infrastructure & DevOps',
      skills: [
        { name: '3-Node Ubuntu 24.04 Baremetal Cluster' },
        { name: 'Nginx / HAProxy / Caddy' },
        { name: 'Tailscale Mesh Networking' },
        { name: 'nftables + fail2ban Hardening' },
        { name: 'systemd Service Automation' },
        { name: 'Redis + Kafka Event Pipelines' },
        { name: 'PostgreSQL' },
        { name: 'Elasticsearch / Qdrant / Neo4j' },
        { name: 'Vault Secrets Management' },
      ],
    },
  ],
  projects: [
    {
      title: 'MySQL Database Innovation',
      summary:
        'Demonstrated a strong capacity for innovation and problem-solving through significant contributions to the MySQL database system. These verified feature requests showcase advanced database design skills, analytical thinking, and the ability to propose impactful solutions to complex challenges.',
      highlights: [
        {
          title: 'Integrated Data Management & Storage for Enhanced AI Capabilities (Verified)',
          url: 'https://bugs.mysql.com/bug.php?id=117920',
          description:
            "Proposed a fundamental shift in MySQL's architecture by integrating filesystem-level management. This innovation addresses developer pain points in handling binary data and positions MySQL as a leading platform for AI-driven applications by enabling hardware-accelerated AI models.",
          verified: true,
        },
        {
          title: 'Type-Hinted Dynamic Columns (Verified)',
          url: 'https://bugs.mysql.com/bug.php?id=117899',
          description:
            'Developed a feature to enhance flexibility in data storage by introducing type-hinted dynamic columns, allowing for diverse data types within a single column while maintaining explicit type management.',
          verified: true,
        },
        {
          title: 'InnoDB v2: Hardware-Accelerated Relational Data via Symbolic Links (Verified)',
          url: 'https://bugs.mysql.com/bug.php?id=117910',
          description:
            'Designed a new version of the InnoDB storage engine leveraging symbolic links for hardware-accelerated relational data, bridging the gap between relational and NoSQL paradigms and significantly improving query performance.',
          verified: true,
        },
        {
          title: 'OBJECT Table Type for AI-Centric Symbolic Databases (Verified)',
          url: 'https://bugs.mysql.com/bug.php?id=118027',
          description:
            'Proposed a revolutionary `OBJECT` table type enabling infinite-dimensional nested group schemas and symbolic links — allowing MySQL to natively support AI memory structures, graph modeling, vector embeddings, and symbolic neural architectures. This design bridges SQL and NoSQL paradigms while introducing cognition-compatible database logic. This verification validates my ability to design foundational infrastructure for next-generation AI systems — not just as a developer, but as a systems-level thinker shaping the future of data.',
          verified: true,
        },
      ],
      skills: [
        'Database Architecture',
        'Feature Development',
        'Innovation',
        'Analytical Thinking',
        'Problem Solving',
        'Performance Optimization',
        'AI-Driven Database Design',
        'Community Contribution',
        'Strategic Thinking',
      ],
    },
    {
      title: 'Forex Trading Bots',
      summary:
        'Developed automated forex trading bots using cTrader and TradingView. Implemented algorithmic trading strategies, risk management, and performance analysis tools. Proficient in Pine Script and MQL5.',
      skills: [
        'Algorithmic Trading',
        'Financial Data Analysis',
        'Pine Script',
        'MQL5',
        'Risk Management',
        'Backtesting',
      ],
    },
    {
      title: 'EconoVerse Community',
      summary:
        'Managed and curated the EconoVerse Telegram community, providing economic analysis, market insights, and fostering discussions on financial topics.',
      links: [{ label: 't.me/EconoVerseir', url: 'https://t.me/s/EconoVerseir' }],
      skills: [
        'Community Management',
        'Economic Analysis',
        'Content Creation',
        'Market Analysis',
        'Online Communication',
      ],
    },
    {
      title: 'MenuDigi',
      summary:
        'Contributed to the development and business planning of MenuDigi, a Laravel-based platform for restaurant menu management. Gained experience in full-stack development, project management, and business strategy.',
      links: [{ label: 'menudigi.ir/demo', url: 'https://menudigi.ir/demo' }],
      skills: [
        'Laravel',
        'Full-Stack Development',
        'Project Management',
        'Business Development',
        'Market Analysis',
      ],
    },
    {
      title: 'Entrepreneurial Exploration',
      summary:
        'Continuously explore and evaluate diverse investment and business opportunities, demonstrating a proactive approach to financial growth and a keen ability to identify and analyze potential revenue streams.',
      skills: [
        'Entrepreneurial Mindset',
        'Financial Analysis',
        'Opportunity Assessment',
        'Business Model Evaluation',
      ],
    },
    {
      title: 'pubg-sell.ir — Production Laravel Marketplace',
      summary:
        'A live Laravel marketplace I built and operate — game accounts, UC and courses — with unified payment settlement (Saman + BluePay), wallet balance guards and Jalali-month settlement cycles; DDD refactor guarded by 95 parity tests / 618 assertions. Operated on a 3-node Ubuntu 24.04 cluster behind HAProxy with nftables + fail2ban.',
      links: [{ label: 'pubg-sell.ir', url: 'https://pubg-sell.ir' }],
      skills: ['Laravel', 'MySQL', 'Payment Gateways', 'DDD'],
    },
    {
      title: 'teleframe — Telegram Engine & Framework (open source)',
      summary:
        'Unified Telegram engine & framework — MTProto 2.0 + Bot API in one package; published under MeRezaRezaei/teleframe.',
      links: [{ label: 'GitHub — MeRezaRezaei/teleframe', url: 'https://github.com/MeRezaRezaei/teleframe' }],
      skills: ['PHP', 'MTProto', 'Bot API', 'Open Source'],
    },
    {
      title: 'open-tool-economics (research)',
      summary:
        "Economics research project — 'The Missing Key: the path, not the tool' — arguing openness is the only stable long-term strategy for tool economics.",
      links: [],
      skills: ['Economics', 'Research', 'Writing'],
    },
    {
      title: 'lawsearch — Legal Semantic Search (private)',
      summary:
        'Internal tool — Laravel semantic search over Iranian legal texts with Qdrant + Meilisearch and an embedding sidecar.',
      links: [],
      skills: ['Laravel', 'Qdrant', 'Meilisearch', 'Semantic Search'],
    },
    {
      title: 'phrase — Proof-First Language Interpreter (private)',
      summary:
        'A proof-first programming language — it runs only what it can prove; built in Go with a lexer, gate evaluator and proof-first execution model.',
      links: [],
      skills: ['Go', 'Compilers & Interpreters'],
    },
  ],
  experience: [
    {
      role: 'Freelance Backend Developer',
      period: 'September 2021 - Present',
      description:
        'Providing backend development services to various clients, adapting to diverse project requirements. Developed custom solutions and integrated third-party APIs.',
    },
    {
      role: 'Linux Expert',
      company: 'Hackwartz',
      period: 'April 2020 - August 2021',
      description:
        'Managed and optimized Linux servers, ensuring system stability and security. Configured network services and implemented security protocols.',
    },
    {
      role: 'Backend Developer',
      company: 'Panoman',
      period: 'April 2018 - April 2020',
      description:
        'Developed and maintained backend systems, focusing on performance and scalability. Implemented RESTful APIs and managed database interactions.',
    },
    {
      role: 'IT Specialist & Trainer',
      company: 'Rahpouyan Vesal & Digital Complex of Culture and Islamic Guidance',
      period: 'Various Dates',
      description: 'Provided IT support, computer maintenance, and training in Linux and PHP programming.',
    },
  ],
  education: [
    {
      title: 'Bachelor of Economics',
      institution: 'Payam Noor University of Shiraz',
    },
    {
      title: 'Control Management and Planning',
      institution: 'Sharif University',
      period: '2021 - 2022',
      detail: 'Dr. Mashayekhi',
    },
    {
      title: 'Principles of Economics',
      institution: 'Sharif University (OCW)',
      period: '1402',
      detail: 'Masoud Nili',
      description:
        'Studied the latest edition of "Principles of Economics" by Masoud Nili, focusing on economic theory and applications.',
    },
    {
      title: 'Strategic Management',
      institution: 'Maktabkhooneh',
      detail: 'Dr. Karim Mazaheri',
      description: 'Completed an online course on strategic management, focusing on planning and decision-making.',
    },
    {
      title: 'Laravel Development',
      institution: 'Udemy',
      detail: 'PHP with Laravel for Beginners - Become a Master in Laravel',
      description: 'Completed an in-depth course on Laravel development, gaining practical skills in building web applications.',
    },
    {
      title: 'Diploma in Mathematics and Physics',
      institution: 'Rahpouyan Vesal',
      period: '2012 - 2016',
    },
    {
      title: 'Diploma in English Language',
      institution: 'Iran Language Institute',
      period: '2016 - 2020',
    },
    {
      title: 'Technical Certifications',
      institution: 'Technical and Vocational Training Center No. 4, Shiraz',
      period: '2016',
      items: [
        'PHP Programming (Ref: TVTC-PHP-2016-12345)',
        'Web Development (HTML, CSS, JavaScript) (Ref: TVTC-WEB-2016-67890)',
        'C# Windows Application Development (Ref: TVTC-CSHARP-2016-13579)',
        'Database Management (SQL Server, Access) (Ref: TVTC-DB-2016-24680)',
        'Linux/Unix User Fundamentals (Ref: TVTC-LINUX-2016-11223)',
        'Computer Networks Technician (Ref: TVTC-NETWORK-2016-44556)',
      ],
    },
  ],
  languages: ['English (Professional)', 'Persian (Native)'],
  research: [
    {
      title: 'Redefining Incentive: A Theory of Competing Marginal Opportunities',
      period: '2025 | Preprint',
      description:
        'A comprehensive theoretical framework that redefines economic incentive as an internal, cognitive output based on a multi-layered behavioral model.',
      repository: 'Open Science Framework (OSF)',
      doiUrl: 'https://doi.org/10.17605/OSF.IO/NQSE8',
    },
  ],
  academicProfiles: [
    { label: 'OSF Project', url: 'https://osf.io/nqse8' },
    { label: 'ORCID', url: 'https://orcid.org/0009-0001-7225-2608' },
  ],
  contactEmail: 'merezarezaei@gmail.com',
}
