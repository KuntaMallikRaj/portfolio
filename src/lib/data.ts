// =============================================================================
// PORTFOLIO CONTENT — edit everything here. Components read from this file.
// =============================================================================

export const profile = {
  name: "Kunta Mallik Raj",
  title: "Backend Software Engineer",
  tagline:
    "I design and ship scalable, event-driven systems — and the products built on top of them.",
  bio: "I'm a backend software engineer at eSentire, owning the real-time CDC and WebSocket infrastructure behind a multi-tenant SOC platform used by 2,000+ tenants. Outside work I've founded two live products: eMpTy campus, a school-management SaaS used by 5 schools, and HeyDSA, an interview-prep platform with 1K+ users. I care about systems that hold up under load and code that's clean enough to defend in a code review.",
  location: "Hyderabad, India",
  openToWork: true,
  email: "kuntamallikraj@gmail.com",
  resumeUrl: "/Kunta-Mallik-Raj-Resume.pdf",
  avatar: "/avatar.webp", // small round photo in the hero badge
  photo: "/me.webp", // cut-out photo on the About page
  socials: {
    github: "https://github.com/KuntaMallikRaj",
    linkedin: "https://www.linkedin.com/in/kuntamallikraj/",
    leetcode: "https://leetcode.com/u/mallik_1503/",
    gfg: "https://www.geeksforgeeks.org/profile/kuntamallikraj",
  },
};

export const experience = {
  role: "Software Engineer I",
  company: "eSentire",
  type: "Remote",
  period: "May 2025 – Present",
  summary:
    "Backend engineer on a distributed, multi-tenant SOC platform: I own the real-time CDC and WebSocket infrastructure, the alerting that routes critical findings, and production reliability across core microservices.",
  highlights: [
    {
      text: "Architected a real-time alerting system across 3 microservices that routes Critical/High findings to the right SOC analyst the moment they need action, making critical-finding response 3× faster (15 → 5 min) and raising SOC productivity by ~50%.",
      metric: "15 → 5 min",
    },
    {
      text: "Designed and shipped a CDC pipeline (Postgres triggers + Snowflake → SNS → WebSocket) streaming 4.5M+ change events/month, with read-after-write race fixes so customers and SOC analysts see each other's edits in ~200ms without refreshing.",
      metric: "4.5M / mo",
    },
    {
      text: "Own and harden a multi-tenant WebSocket service for 2,000+ tenants (3M+ events/month), with zero conflicting writes over 6,000+ monthly edit sessions, using Redis distributed locks, real-time presence, rate limiting, and tenant-isolated sessions.",
      metric: "2,000+ tenants",
    },
    {
      text: "Reduced finding create/update API latency by 78% (45s → 10s) through async notification fan-out and feature-flagged removal of redundant ServiceNow calls; also cut DarkWeb asset updates from 18s+ to under 1s by fixing a production database bottleneck.",
      metric: "45s → 10s",
    },
    {
      text: "Launched the team's first Grafana → Slack alerting, so issues are caught before customers notice, cutting detection from customer reports to ~1 minute across 150+ P0/P1 incidents and 30+ triage tickets in 6+ services.",
      metric: "~1 min",
    },
  ],
};

// FOUNDED PRODUCTS -----------------------------------------------------------
export type Product = {
  name: string;
  tagline: string;
  role: string;
  description: string;
  metrics?: { value: string; label: string }[];
  stack: string[];
  links: { label: string; href: string }[];
  status?: "live" | "wip";
  image?: string; // screenshot in /public/shots
};

export const products: Product[] = [
  {
    name: "eMpTy campus",
    image: "/shots/emptycampus.jpg",
    tagline: "B2B school-management SaaS, live in 5 schools.",
    role: "Founder",
    description:
      "A multi-tenant school-management platform I built and launched end to end. Role-based dashboards for admins, teachers, accountants, and parents cover attendance, marks, fees, and payroll, and generate report cards and receipts. An analytics engine computes a weighted student health score from marks, attendance, and fees to flag students who look fine on any single metric, plus performance trends and fee-collection analytics.",
    metrics: [
      { value: "5", label: "schools" },
      { value: "3,000+", label: "parents" },
      { value: "350+", label: "faculty" },
    ],
    stack: ["React", "FastAPI", "PostgreSQL", "Oracle Cloud"],
    links: [{ label: "emptycampus.com", href: "https://emptycampus.com" }],
    status: "live",
  },
  {
    name: "HeyDSA",
    image: "/shots/heydsa.jpg",
    tagline: "Freemium interview-prep platform, built and run solo.",
    role: "Founder",
    description:
      "569+ DSA problems, roadmaps for 50+ companies, 11 learning tracks, and 3,400+ practice questions, with paid subscriptions, mock-interview bookings, and a campus ambassador program. A real-time competitive arena runs on a separate Socket.IO service with a Redis backplane: Elo-ranked 1v1 coding duels with hidden-test judging, a 50-player Battle Royale, and a placement-drive simulator that recreates real interview rounds for 49 companies with server-authoritative timers.",
    metrics: [
      { value: "1K+", label: "users" },
      { value: "15K+", label: "page views" },
      { value: "569+", label: "DSA problems" },
    ],
    stack: ["React", "TypeScript", "FastAPI", "Socket.IO", "Redis", "Nginx", "Oracle Cloud"],
    links: [{ label: "heydsa.com", href: "https://heydsa.com" }],
    status: "live",
  },
  {
    name: "CreatorHQ",
    image: "/shots/creatorhq.jpg",
    tagline: "The all-in-one operating system for Instagram creators.",
    role: "Founder",
    description:
      "Everything a creator needs to run their business in one place — track brand deals, see analytics, generate professional rate cards, and share a polished media kit with brands. Replaces the messy spreadsheet-and-DMs workflow creators juggle today with a single, organized home base.",
    stack: ["Next.js 14", "FastAPI", "Supabase", "Instagram API", "Netlify", "Render"],
    links: [{ label: "createhq.netlify.app", href: "https://createhq.netlify.app/" }],
    status: "live",
  },
];

// DEVELOPER TOOLS (PyPI) -----------------------------------------------------
export type Tool = {
  name: string;
  install: string;
  description: string;
  links: { label: string; href: string }[];
  status: "live" | "soon";
};

export const tools: Tool[] = [
  {
    name: "kasper-cache",
    install: "pip install kasper-cache",
    description:
      "Pluggable cache adapter — swap Redis, in-memory, or Memcached behind one clean interface.",
    links: [{ label: "PyPI", href: "https://pypi.org/project/kasper-cache/" }],
    status: "live",
  },
  {
    name: "kasper-socket",
    install: "pip install kasper-socket",
    description:
      "Lightweight WebSocket service helper — manage connections and rooms, broadcast to subscribers, and track presence behind a clean async API.",
    links: [{ label: "PyPI", href: "https://pypi.org/project/kasper-socket/" }],
    status: "live",
  },
  {
    name: "kasper-idempotent",
    install: "pip install kasper-idempotent",
    description:
      "Idempotency-key decorator with a Redis backend for exactly-once event handlers.",
    links: [{ label: "PyPI", href: "https://pypi.org/project/kasper-idempotent/" }],
    status: "live",
  },
];

// VS CODE EXTENSION ----------------------------------------------------------
export const vscodeExtension = {
  name: "DevDeck",
  fullName: "DevDeck: Project Start Page & Progress",
  tagline: "A VS Code extension, published on the Visual Studio Marketplace.",
  description:
    "Replaces VS Code's blank window with a start page of your project categories (Learning, Personal, Work, Startup) and keeps a private record of your progress: time, files changed, streaks, and an activity heatmap. No account, no cloud, no git needed; nothing leaves your computer.",
  highlights: [
    "Projects ranked by frecency (how often and how recently you open them), with old use decaying on a configurable half-life.",
    "Local activity tracking with a 16-week heatmap, per-category streaks, and roadmap progress parsed from Markdown checklists.",
    "Keyboard-first webview UI, multi-root workspaces in one click, and import/export of categories as JSON.",
  ],
  stack: ["JavaScript", "VS Code Extension API", "Webviews", "Node.js"],
  install: "ext install kuntamallikraj.devdeck-start-page",
  video: "/shots/devdeck-demo.mp4",
  poster: "/shots/devdeck-poster.jpg",
  icon: "/shots/devdeck-icon.png",
  links: [
    { label: "VS Code Marketplace", href: "https://marketplace.visualstudio.com/items?itemName=kuntamallikraj.devdeck-start-page" },
    { label: "GitHub", href: "https://github.com/KuntaMallikRaj/devdeck" },
  ],
};

// PROJECTS -------------------------------------------------------------------
export type Project = {
  name: string;
  description: string;
  highlights: string[];
  stack: string[];
  links: { label: string; href: string }[];
  status: "live" | "wip";
};

export const projects: Project[] = [
  {
    name: "Real-Time Meeting Intelligence Pipeline",
    description:
      "An LLM-powered pipeline that turns live meeting transcripts into structured summaries and action items, pushed to attendees in real time.",
    highlights: [
      "LangChain consumer processes queued transcript events and streams summaries over Socket.IO.",
      "CDC-driven event pipeline on Amazon SQS decouples ingestion from processing.",
      "Dead-letter queues, exponential-backoff retry, and idempotency keys for exactly-once, zero-loss processing.",
    ],
    stack: ["Python", "Flask", "Socket.IO", "SQS", "LangChain", "Redis"],
    links: [
      { label: "Live demo", href: "https://ai-meeting-minutes-2xc4.onrender.com" },
      { label: "GitHub", href: "https://github.com/KuntaMallikRaj/ai-meeting-minutes" },
    ],
    status: "live",
  },
  {
    name: "SplitWise — Expense Sharing with Debt Simplification",
    description:
      "A group expense-sharing platform with real-time balance computation and a graph-based debt-simplification engine.",
    highlights: [
      "Supports equal, exact, and percentage-based splits across group members.",
      "Models member balances as a graph and applies a greedy heap-based algorithm to minimize settlement transactions.",
    ],
    stack: ["FastAPI", "PostgreSQL", "Redis"],
    links: [
      { label: "Live demo", href: "https://split-wise-c77s.onrender.com" },
      { label: "GitHub", href: "https://github.com/KuntaMallikRaj/split-wise" },
    ],
    status: "live",
  },
  {
    name: "Algoviz — Algorithm Visualizer",
    description:
      "An interactive web app that teaches algorithms through animated, step-by-step visual demonstrations.",
    highlights: [
      "Visualizes sorting algorithms — bubble, selection, and merge sort.",
      "Visualizes search algorithms — linear and binary search.",
      "Built for learners, with guided animations for each algorithm.",
    ],
        stack: ["JavaScript", "HTML", "CSS"],
    links: [{ label: "Live demo", href: "https://algovizualization.netlify.app/" }],
    status: "live",
  },
  {
    name: "URL Shortener",
    description:
      "A web service that turns long links into short, shareable codes and redirects visitors to the original URL.",
    highlights: [
      "Generates compact short codes and maps them back to the original URL.",
      "Handles redirects and basic link management through a simple web UI.",
    ],
    stack: ["Python", "Flask", "HTML"],
    links: [
      { label: "Live demo", href: "https://url-shortener-bck7.onrender.com" },
      { label: "GitHub", href: "https://github.com/KuntaMallikRaj/URLShortener" },
    ],
    status: "live",
  },
  {
    name: "fan-out-notifier — Event Fan-Out System",
    description:
      "Pub/sub fan-out delivering one event to many subscribers over WebSocket, email, and webhooks, with retries and a DLQ.",
    highlights: [
      "One event → many subscribers across multiple channels.",
      "Retry + dead-letter handling for reliable delivery.",
    ],
    stack: ["FastAPI", "SQS/SNS", "WebSockets", "Redis"],
    links: [],
    status: "wip",
  },
];

// PRODUCTION STORIES — published engineering case studies --------------------
export const storiesBlogUrl = "https://productionstoriesbymallik.hashnode.dev";

export type Story = {
  title: string;
  context: string;
  summary: string;
  metric?: string;
  tags: string[];
  href: string;
};

export const stories: Story[] = [
  {
    title: "Reducing domain ingestion latency from 30s to 3s via data-model redesign",
    context: "Domain management platform · thousands of domains per org",
    summary:
      "A simple update was taking 30+ seconds — not from database capacity, but from how we talked to the database. Per-domain processing across thousands of domains was the bottleneck. A data-model redesign cut it to 3 seconds.",
    metric: "30s → 3s",
    tags: ["PostgreSQL", "Data Modeling", "Batch Processing", "Latency"],
    href: "https://productionstoriesbymallik.hashnode.dev/reducing-domain-ingestion-latency-from-30-seconds-to-3-seconds-through-data-model-redesign",
  },
  {
    title: "Eliminating full-page refreshes with CDC, SQS & WebSockets",
    context: "Operational dashboard · growing datasets",
    summary:
      "A single field update was refetching thousands of records — fetched, serialized, transmitted, and re-rendered. We replaced full-page refreshes with a CDC → SQS → WebSocket pipeline that pushes only the changes that matter.",
    tags: ["CDC", "SQS", "WebSockets", "Event-Driven"],
    href: "https://productionstoriesbymallik.hashnode.dev/from-full-page-refreshes-to-real-time-updates-how-cdc-sqs-and-websockets-eliminated-our-biggest-performance-bottleneck",
  },
  {
    title: "Building a distributed real-time collaboration platform",
    context: "Multi-tenant collaboration layer · WebSockets + Redis",
    summary:
      "Users expect to see updates instantly — who's online, who's editing, what changed. We moved from API polling and periodic refreshes to true real-time collaboration with live presence and conflict-free concurrent editing.",
    tags: ["WebSockets", "Redis", "Presence", "Concurrency Control"],
    href: "https://productionstoriesbymallik.hashnode.dev/building-a-distributed-real-time-collaboration-platform-with-websockets-and-redis",
  },
  {
    title: "From reactive troubleshooting to proactive incident detection",
    context: "Hundreds of users across multiple services",
    summary:
      "In distributed systems, failure is inevitable — the real challenge is detecting it before customers feel it. We closed a critical operational gap with Grafana + Slack alerting that surfaces issues before they escalate.",
    tags: ["Grafana", "Observability", "Alerting", "Slack"],
    href: "https://productionstoriesbymallik.hashnode.dev/from-reactive-troubleshooting-to-proactive-incident-detection-implementing-grafana-slack-alerts-at-scale",
  },
];

// PUBLICATIONS ---------------------------------------------------------------
export type Publication = {
  title: string;
  venue: string;
  date?: string;
  status: "Published" | "Accepted" | "In progress";
  abstract: string;
  href?: string;
};

export const publications: Publication[] = [
  {
    title: "IPL Score Prediction Using Random Forest",
    venue: "Atlantis Press",
    date: "Nov 4, 2025",
    status: "Published",
    abstract:
      "An automated system for predicting Indian Premier League (IPL) match scores using machine learning — specifically the Random Forest algorithm. It leverages statistical and historical data analysis to deliver precise, reliable score predictions without complex computation or intricate model training, using ensemble learning for accuracy.",
    href: "https://www.atlantis-press.com/proceedings/iccsce-25/126017490",
  },
  {
    title: "House Price Prediction Using Multiple Machine Learning Algorithms",
    venue: "IEEE",
    date: "2026",
    status: "Published",
    abstract:
      "A comparative study of multiple machine-learning algorithms for house-price prediction, evaluating model performance across approaches.",
    href: "https://github.com/KuntaMallikRaj/house_price_prediction/blob/main/docs/paper.pdf",
  },
  {
    title: "Targeted UI Updates over Change Data Capture: Refreshing Only What Changed to Reduce Latency",
    venue: "In progress",
    date: "2026",
    status: "In progress",
    abstract:
      "Instead of reloading an entire page on every change, this work propagates only the changed data through Change Data Capture to refresh a single UI section — eliminating redundant fetching, serialization, and re-rendering, and cutting perceived latency in real-time dashboards.",
  },
];

// SKILLS ---------------------------------------------------------------------
export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "SQL", "C++", "Java", "TypeScript"] },
  {
    group: "Backend",
    items: ["FastAPI", "Flask", "REST APIs", "WebSockets", "Socket.IO", "Redis", "PostgreSQL", "MySQL", "React", "Nginx", "LangChain"],
  },
  {
    group: "Cloud & Tools",
    items: ["AWS (SNS, SQS, IAM, API Gateway)", "Oracle Cloud", "Snowflake", "Terraform", "Helm", "Docker", "Grafana"],
  },
  {
    group: "Concepts",
    items: [
      "Distributed Systems",
      "CDC",
      "Event-Driven Architecture",
      "Concurrency Control",
      "Multi-Tenancy",
      "Rate Limiting",
    ],
  },
];

// WRITING (distributed-systems articles) -------------------------------------
export const articlesBlogUrl = "https://distributedsystemsbymallik.hashnode.dev";

export type Article = {
  title: string;
  context: string;
  summary: string;
  tags: string[];
  href: string;
};

export const articles: Article[] = [
  {
    title: "Distributed Transactions in Distributed Systems",
    context: "Consistency · no single database to roll back",
    summary:
      "Monoliths get ACID for free — distributed systems don't. Why cross-service transactions are hard, and the patterns (2PC, Saga) that keep money moving correctly when there's no single database to roll back.",
    tags: ["2PC", "Saga", "ACID", "Consistency"],
    href: "https://distributedsystemsbymallik.hashnode.dev/distributed-transactions-in-distributed-systems",
  },
  {
    title: "Autocomplete in Distributed Systems",
    context: "Millions of concurrent users · billions of queries",
    summary:
      "Generating suggestions for a few users is easy; serving millions of concurrent users at single-digit-millisecond latency over billions of queries — with rankings updating in real time — is the real problem.",
    tags: ["Trie", "Caching", "Low Latency", "Ranking"],
    href: "https://distributedsystemsbymallik.hashnode.dev/autocomplete-in-distributed-systems",
  },
  {
    title: "Top 15 Strategies to Reduce Latency in Distributed Systems",
    context: "A correct system is still unusable if it's slow",
    summary:
      "The real sources of latency — network calls, disk I/O, serialization, lock contention, cache misses, queue backlogs — and 15 concrete strategies to cut each one.",
    tags: ["Latency", "Caching", "Batching", "Performance"],
    href: "https://distributedsystemsbymallik.hashnode.dev/top-15-strategies-to-reduce-latency-in-distributed-systems",
  },
  {
    title: "Handling High Reads in Distributed Systems",
    context: "Feeds · catalogs · search · millions of reads/sec",
    summary:
      "Read-heavy systems face millions of reads/sec on the same hot data. Without the right layers the database becomes the bottleneck and failures cascade. How to absorb read load with caching and replicas.",
    tags: ["Read Replicas", "Caching", "Fan-out", "Scaling"],
    href: "https://distributedsystemsbymallik.hashnode.dev/handling-high-reads-in-distributed-systems",
  },
  {
    title: "Synchronous vs Asynchronous Communication in Microservices",
    context: "Scalability · latency · reliability trade-offs",
    summary:
      "Synchronous calls block on a response; async hands off and moves on. The choice directly shapes scalability, latency, and reliability — here's when to pick each in a microservices architecture.",
    tags: ["Microservices", "Messaging", "Queues", "Reliability"],
    href: "https://distributedsystemsbymallik.hashnode.dev/synchronous-vs-asynchronous-communication-in-microservices",
  },
];

export const achievements: string[] = [
  "Secured the highest placement package in my college batch.",
  "Became the #2 contributor in one team repository and #3 in another — within my first year on the team.",
  "LeetCode Knight (rating 1864), 1000+ problems solved across platforms.",
  "Rank 1102 / 27,473 in LeetCode Biweekly Contest 143.",
  "GeeksforGeeks Institute Rank #1.",
  "Published 2 research papers, in IEEE and Atlantis Press.",
  "Invited as an alumni guest lecturer at Vignan Institute of Technology and Science on bridging academia and industry.",
  "B.Tech in IT, Vignan Institute of Technology and Science (JNTUH), 2021–2025. CGPA 8.32, Department Topper for 2 years.",
];

// TALKS ----------------------------------------------------------------------
export type Talk = {
  title: string;
  venue: string;
  date: string;
  summary: string;
  href?: string;
  images?: { src: string; alt: string }[];
};

export const talks: Talk[] = [
  {
    title: "Bridging the Gap Between Academia and Industry: Skills, Practices & Expectations",
    venue: "Vignan Institute of Technology and Science",
    date: "2026",
    summary:
      "Alumni guest lecture organized by the Department of Information Technology. Invited back to share real-world engineering experience and what industry expects from graduates, from code that works once to code that holds up in production.",
    images: [
      { src: "/shots/guest-lecture-1.jpg", alt: "Delivering the guest lecture to students in a classroom" },
      { src: "/shots/guest-lecture-poster.jpg", alt: "Event poster for the alumni guest lecture at Vignan Institute of Technology and Science" },
    ],
  },
];

// OPEN SOURCE contributions --------------------------------------------------
export type Contribution = {
  repo: string;
  repoNote: string;
  title: string;
  summary: string;
  href: string;
  status: "merged" | "open" | "published";
};

export const openSource: Contribution[] = [
  {
    repo: "grimmory-tools/grimmory",
    repoNote: "community fork of Booklore, 3.5k stars",
    title: "fix(author-browser): convert AuthorMatchComponent state to signals",
    summary:
      "Fixed author search not auto-loading results by migrating the component's state to reactive signals — a cleaner, conflict-free update path.",
    href: "https://github.com/grimmory-tools/grimmory/pull/1581",
    status: "merged",
  },
  {
    repo: "mxm-mrz/backend_failure_lab",
    repoNote: "real-world backend failure case studies",
    title: "Add Mermaid diagrams for the BFL-0002 N+1 queries case",
    summary:
      "Documented the N+1 query failure case with clear Mermaid diagrams explaining how the problem arises and how it's resolved.",
    href: "https://github.com/mxm-mrz/backend_failure_lab/pull/3",
    status: "merged",
  },
  {
    repo: "carlos-emr/carlos",
    repoNote: "open-source Canadian EMR",
    title: "fix: enable RateLimitFilter by default when WAF_RATE_LIMIT_ENABLED is absent",
    summary:
      "Made rate limiting secure-by-default — the WAF filter now engages when the config flag is absent, closing a gap where traffic could go unthrottled.",
    href: "https://github.com/carlos-emr/carlos/pull/2414",
    status: "open",
  },
  {
    repo: "ReginaldErzoah/Aniwa",
    repoNote: "open-source dataset profiling tool",
    title: "Add docstring to read_dataset() in io/readers.py",
    summary: "Documented the dataset reader's public API to improve contributor experience.",
    href: "https://github.com/ReginaldErzoah/Aniwa/pull/59",
    status: "merged",
  },
  {
    repo: "GeeksforGeeks",
    repoNote: "published technical article",
    title: "JavaScript Program to Check if an Array Contains Only Unique Values",
    summary:
      "Authored a published tutorial walking through multiple approaches to detect duplicate values in an array, with complexity trade-offs.",
    href: "https://www.geeksforgeeks.org/javascript/javascript-program-to-check-if-an-array-contains-only-unique-values/",
    status: "published",
  },
];

export const nav = [
  { label: "Experience", href: "/experience/" },
  { label: "Products", href: "/products/" },
  { label: "Projects", href: "/projects/" },
  { label: "Tools", href: "/tools/" },
  { label: "Writing", href: "/writing/" },
  { label: "About", href: "/about/" },
];
