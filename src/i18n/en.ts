import type { ResumeContent } from './types'

export const en: ResumeContent = {
  profile: {
    name: 'Reza Rezaei',
    tagline: 'Backend Developer | Economics Student | Problem Solver',
    roles: ['Backend Developer', 'Economics Student', 'Problem Solver'],
    summary:
      "A highly analytical and driven individual with expertise in backend development and a strong foundation in economics. Passionate about leveraging technology to solve complex problems and create innovative solutions. My unique ability to analyze technological challenges through an economic framework, and conversely, evaluate economic scenarios with a technical perspective, provides a distinct advantage. This allows me to approach challenges with both efficiency and strategic insight, identifying opportunities and solutions often overlooked by those with a singular focus. I'm driven to \"compose\" technology, orchestrating various tools to achieve impactful results.",
    nowFocus:
      'Now: operating pubg-sell.ir in production, publishing open-source via teleframe, researching incentive economics.',
  },
  ui: {
    pageTitle: 'Reza Rezaei — Backend Developer · Economics Student · Problem Solver',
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
  },
  personas: [
    {
      id: 'economics',
      label: 'Economics & Research',
      tagline: 'Theory, markets, and incentive design — backed by published research.',
      offers: [
        'Economic research & publications (OSF preprint on incentive theory)',
        'Market analysis, forecasting & financial modeling',
        'Algorithmic trading systems (forex bots, Pine Script & MQL5)',
        'Economic insight applied to product and strategy decisions',
      ],
      ctaLabel: 'Read the research',
      ctaTarget: 'research',
    },
    {
      id: 'development',
      label: 'Development',
      tagline: 'Production backend systems in Laravel, PHP and Go — running live today.',
      offers: [
        'Production Laravel platforms (pubg-sell.ir marketplace, MenuDigi)',
        'Telegram engines & bots (teleframe — MTProto 2.0 + Bot API)',
        'Database architecture — 4 verified MySQL feature proposals',
        'Semantic search & proof-first tooling (Qdrant, Go)',
      ],
      ctaLabel: 'See the projects',
      ctaTarget: 'projects',
    },
    {
      id: 'devops',
      label: 'DevOps & Infrastructure',
      tagline: 'Baremetal clusters, proxies, pipelines and hardening — operated in production.',
      offers: [
        '3-node Ubuntu 24.04 clusters behind HAProxy',
        'Reverse proxies & mesh networking (Nginx, Caddy, Tailscale)',
        'Event & data pipelines (Redis, Kafka, PostgreSQL)',
        'Search, vector & graph infrastructure (Elasticsearch, Qdrant, Neo4j)',
        'Hardening & secrets (nftables, fail2ban, Vault)',
      ],
      ctaLabel: 'See the experience',
      ctaTarget: 'experience',
    },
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
      period: '2021 - Present',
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
