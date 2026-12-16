export const SITE_URL = "https://www.tarekragab.com";

export interface ExperienceItem {
  role: string;
  company: string;
  /** Hired roles vs scoped freelance contracts; the site lists them as two groups */
  engagement: "employment" | "freelance";
  /** Shown as quiet meta, e.g. "Full-time · Remote", "Upwork contract" */
  type: string;
  period: string;
  link?: string;
  highlights: string[];
  stack?: string[];
}

export type ProjectLinkKind = "live" | "code" | "article" | "upwork";

export interface ProjectLink {
  kind: ProjectLinkKind;
  href: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  /** Who it was built for. "Own product" for personal work. */
  company: string;
  kind: "product" | "client";
  tagline: string;
  summary: string;
  stack: string[];
  links: ProjectLink[];
  highlights: string[];
  /** Phone screens of the app, 390 wide. The first one sits in front. */
  screens?: { src: string; alt: string }[];
  /** Short note shown over the screens, e.g. when they are a design not yet live */
  screensNote?: string;
}

export interface SkillGroup {
  name: string;
  skills: string[];
}

export interface Review {
  author: string;
  role?: string;
  content: string;
  rating: number;
  company?: string;
  companyUrl?: string;
  /** Reviewer's public LinkedIn profile, only when confirmed by Tarek */
  linkedin?: string;
  project?: string;
  /** Where the review was left, e.g. "Upwork" */
  source?: string;
  image?: string;
}

export interface CareerNode {
  year: string;
  title: string;
  stack: string;
  /** Shown when the stage is selected on the career trace */
  period: string;
  summary: string;
  roles: string[];
}

export const personalInfo = {
  name: "Tarek Ragab",
  title: "Senior Full-Stack Software Engineer",
  headline:
    "Full-stack engineer building multi-tenant SaaS platforms, data pipelines and AI agents",
  location: "Cairo, Egypt",
  availability: "Open to remote work",
  email: "tarek.madany113@gmail.com",
  phone: "+201090477381",
  summary:
    "Four years and 40+ shipped applications and pipelines. I currently work on a multi-tenant fraud detection platform at Limaz and on AI automation at White Space Solutions.",
  links: {
    github: "https://github.com/Tarek-Ragab-Abdelal",
    linkedin: "https://www.linkedin.com/in/tarek-ragab/",
    upwork: "https://www.upwork.com/freelancers/~01f068ac7a77a08223"
  }
} as const;

export const careerTrace: CareerNode[] = [
  {
    year: "2021",
    title: "Robotics",
    stack: "C++ · Arduino",
    period: "2021",
    summary:
      "3D printing, CNC machining and an autonomous maze-solving robot that won first place in the programme competition.",
    roles: ["Digital Fabrication Trainee · Sector B5"]
  },
  {
    year: "2022",
    title: "IoT firmware",
    stack: "ESP32 · STM32 · MQTT",
    period: "2022 – 2023",
    summary:
      "ESP32 firmware for a cellular gateway and industrial gas sensors, device provisioning on Azure IoT Hub, and a hands-on IoT curriculum taught to students.",
    roles: [
      "IoT Firmware Engineer · SudoTechs",
      "IoT Instructor · CIC Cairo",
      "Embedded IoT Engineer · Signal Dynamic, Boreal Laser"
    ]
  },
  {
    year: "2024",
    title: "Data & cloud",
    stack: ".NET · Azure · SQL",
    period: "2024 – 2025",
    summary:
      "React, .NET and SQL Server tools for KPI tracking, CRM and dialer data collection on Azure Functions and Service Bus, and a Flutter desktop licensing app.",
    roles: ["Full-Stack Software Engineer · RES-VA", "Desktop App Developer · Boreal Laser"]
  },
  {
    year: "2025",
    title: "Automation",
    stack: "n8n · REST APIs · Podio",
    period: "2025",
    summary:
      "n8n workflows and custom nodes replacing Zapier and Make.com, and a SQL Server reporting project that grew into a PostgreSQL migration.",
    roles: ["AI Automation Engineer · We Buy Any Vegas House", "Database Engineer · Sanad Finance"]
  },
  {
    year: "2026",
    title: "SaaS platforms",
    stack: "NestJS · Next.js · GCP",
    period: "Dec 2025 – now",
    summary:
      "A multi-tenant fraud detection and AML platform on Google Cloud, and the control plane and templates behind production AI agents.",
    roles: ["Senior Software Engineer · Limaz", "Software Engineer · White Space Solutions"]
  }
];

export const navLinks = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/#contact" }
] as const;

export const featuredProjects: FeaturedProject[] = [
  {
    id: "gold-ingots-calc",
    title: "Gold Calculator",
    company: "Own product",
    kind: "product",
    tagline: "What gold is worth today, and whether the shop's price is fair",
    summary:
      "A mobile-first gold calculator in Arabic and English. Egypt runs on live dealer prices; 23 other countries use the world price in their own currency. It installs as an app and needs no account.",
    stack: ["Next.js", "TypeScript", "PWA", "Arabic / RTL"],
    links: [
      { kind: "live", href: "https://gold.tarekragab.com" },
      { kind: "code", href: "https://github.com/Tarek-Ragab-Abdelal/gold_ingots_calc" }
    ],
    screens: [
      { src: "/images/projects/gold-v2-home.webp", alt: "Gold Calculator home: today's 21K price per gram in EGP above the list of tools" },
      { src: "/images/projects/gold-v2-calc.webp", alt: "The calculator in Arabic: buy and sell value of 10 grams of 21K gold with workmanship" },
      { src: "/images/projects/gold-v2-shop.webp", alt: "Shop price check: how much a quoted price is above the gold value" }
    ],
    highlights: [
      "Four tools: value a piece, buy on a budget, check a shop's price, work out zakat.",
      "Live prices with a labelled fallback, rebuilt into the pages every 6 hours.",
      "Arabic and English pages at their own addresses, with full RTL layout."
    ]
  },
  {
    id: "holidaisy",
    title: "Holidaisy",
    company: "Own product",
    kind: "product",
    tagline: "Turns a few leave days into long breaks",
    summary:
      "A leave planner for 211 countries and territories. Enter the days you have left and it places them around weekends and public holidays, then shows each break on a calendar. Free, with no account.",
    stack: ["Next.js", "React 19", "TypeScript", "Arabic / RTL", "GitHub Actions"],
    links: [
      { kind: "live", href: "https://holidaisy.tarekragab.com" },
      { kind: "code", href: "https://github.com/Tarek-Ragab-Abdelal/holidaisy" }
    ],
    screens: [
      { src: "/images/projects/holidaisy-home.webp", alt: "Holidaisy for Egypt: book 19 leave days, get 64 off, with each break drawn as a daisy" },
      { src: "/images/projects/holidaisy-arabic.webp", alt: "The same plan in Arabic, right to left" },
      { src: "/images/projects/holidaisy-plan.webp", alt: "A 10-day Easter break in Germany for 4 leave days, shown on the calendar" }
    ],
    highlights: [
      "Finds the breaks that give the most days off for your leave balance.",
      "Plan with a partner in another country and see the days you share.",
      "Every country has its own pre-rendered page; plans export to a calendar, a link or a picture."
    ]
  },
  {
    id: "floosy-feen",
    title: "Floosy Feen",
    company: "Own product",
    kind: "product",
    tagline: "Personal finance tracker for where the month's money actually went",
    summary:
      "A mobile-first web app for where your money is and what you will have on payday. It plans salaries, bills, installments and transfers across EGP, USD and gold, and keeps each account's data behind row-level security. A native iOS rebuild in Expo is in TestFlight.",
    stack: ["Next.js", "Supabase", "Tailwind CSS", "Vercel", "Expo"],
    links: [
      { kind: "live", href: "https://floosy-feen.tarekragab.com" },
      { kind: "code", href: "https://github.com/Tarek-Ragab-Abdelal/floosy-feen" }
    ],
    screens: [
      { src: "/images/projects/floosy-home.webp", alt: "Home: money available now, after card settlement and net worth, with the next 30 days" },
      { src: "/images/projects/floosy-calendar.webp", alt: "Calendar of planned money in and out for the month" },
      { src: "/images/projects/floosy-add.webp", alt: "Adding a payment with amount, account, date and tag" }
    ],
    screensNote: "v2 design, in progress",
    highlights: [
      "Three totals across EGP, USD and gold, with your own rates.",
      "Repeating items catch up on missed days through a nightly job.",
      "Email-code sign-in and row-level security on every table."
    ]
  },
  {
    id: "arabi-lingo-ai",
    title: "Arabi Lingo",
    company: "Own product",
    kind: "product",
    tagline: "A free English course for Arabic speakers, with pronunciation correction in the browser",
    summary:
      "An Arabic right-to-left course that reads every word aloud and checks your pronunciation word by word, with no account, key or backend.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Web Speech API"],
    links: [
      { kind: "live", href: "https://tarek-ragab-abdelal.github.io/arabi-lingo-ai/" },
      { kind: "code", href: "https://github.com/Tarek-Ragab-Abdelal/arabi-lingo-ai" }
    ],
    screens: [
      { src: "/images/projects/arabi-home.webp", alt: "Home screen in Arabic with the five course levels" },
      { src: "/images/projects/arabi-lesson.webp", alt: "A greetings lesson with English phrases and pronunciation" },
      { src: "/images/projects/arabi-speak.webp", alt: "Pronunciation practice: say the phrase and the app checks it" }
    ],
    highlights: [
      "50 lessons in 5 levels, from the alphabet to job interviews and idioms, each read aloud and ending in a quiz.",
      "Speaking practice that compares what you said word by word and underlines what to repeat.",
      "20 graded reading passages with a hideable translation; progress is saved on the device."
    ]
  },
  {
    id: "apartment-listing",
    title: "Apartment Listings",
    company: "Own product",
    kind: "product",
    tagline: "Full-stack listings app with search, a watchlist and buyer chat",
    summary:
      "A full-stack take-home built end to end: a Fastify and Prisma API on PostgreSQL, a Next.js frontend and a Docker Compose setup.",
    stack: ["Fastify", "Prisma", "PostgreSQL", "Next.js", "Docker"],
    links: [{ kind: "code", href: "https://github.com/Tarek-Ragab-Abdelal/apartment-listing" }],
    highlights: [
      "Search and filters backed by Prisma queries.",
      "Watchlist and chat between buyers and listers.",
      "One-command local setup with Docker Compose."
    ]
  },
  {
    id: "fraud-aml-platform",
    title: "Fraud Detection and AML Platform",
    company: "Limaz",
    kind: "client",
    tagline: "Real-time ALLOW / REVIEW / BLOCK decisions and sanctions screening for many tenants",
    summary:
      "A multi-tenant SaaS that scores authentication and transaction events, screens customers against sanctions lists and gives analysts a case-management dashboard.",
    stack: ["NestJS", "PostgreSQL", "Elasticsearch", "Next.js", "GCP"],
    links: [],
    highlights: [
      "Explainable decision engine that fails closed.",
      "Multi-script name matching for sanctions screening.",
      "Per-tenant shadow mode before enforcement."
    ]
  },
  {
    id: "ai-lead-agents",
    title: "AI Lead Agents",
    company: "White Space Solutions",
    kind: "client",
    tagline: "Per-client AI agents that keep the CRM current and draft replies for approval in Slack",
    summary:
      "A template for AI agents deployed per client on Vercel and Neon, plus a control plane that provisions, evaluates, deploys and meters them.",
    stack: ["Next.js", "AI SDK", "Vercel", "Neon", "Salesforce / Podio"],
    links: [],
    highlights: [
      "Eval-gated deploys from a shared template.",
      "Human approval cards in Slack for every outbound message.",
      "Every agent write logged before it is applied."
    ]
  },
  {
    id: "loan-system-reporting-app",
    title: "Loan Reporting and Migration",
    company: "Sanad Finance",
    kind: "client",
    tagline: "Started as reporting, grew into a SQL Server to PostgreSQL migration",
    summary:
      "Reporting on top of the lending system's SQL Server database that grew into a full migration to PostgreSQL, with Python migration scripts, materialized views and an ELK stack for analytics.",
    stack: ["SQL Server", "PostgreSQL", "Python", "ELK"],
    links: [{ kind: "upwork", href: "https://www.upwork.com/jobs/~021926964337378412890" }],
    highlights: [
      "Mapped and migrated the schema with restructured constraints.",
      "Materialized views and CTEs for reporting dashboards.",
      "Kibana dashboards fed directly from PostgreSQL."
    ]
  },
  {
    id: "n8n-automation",
    title: "n8n Automation Platform",
    company: "We Buy Any Vegas House",
    kind: "client",
    tagline: "Moved a real-estate team's Zapier and Make.com workflows onto n8n",
    summary:
      "Custom n8n nodes and modular workflows connecting WordPress / Gravity Forms, Podio and third-party REST APIs, replacing a mix of Zapier and Make.com scenarios.",
    stack: ["n8n", "Custom nodes", "Podio", "REST APIs"],
    links: [],
    highlights: [
      "Custom n8n nodes for APIs without native integrations.",
      "Rate-limit handling, retries and validation on every external call.",
      "Two consecutive Upwork contracts, both rated 5.0."
    ]
  },
  {
    id: "lead-generation-reporting-app",
    title: "Lead Reporting App",
    company: "RES-VA",
    kind: "client",
    tagline: "Real-time lead and productivity reporting for operations managers",
    summary:
      "A reporting platform in .NET, SQL Server, Redis and React to visualize real-time leads and productivity metrics, cutting report generation time by 3x.",
    stack: [".NET", "SQL Server", "Redis", "React"],
    links: [],
    highlights: [
      "Reduced reporting turnaround by 3x.",
      "Real-time visibility for leads and productivity.",
      "Improved data confidence for management decisions."
    ]
  },
  {
    id: "end-to-end-data-pipeline",
    title: "CRM and Dialer Pipeline",
    company: "RES-VA",
    kind: "client",
    tagline: "Serverless ingestion of CRM and dialer records on Azure",
    summary:
      "A Python pipeline on Azure Function Apps and Service Bus automating ingestion, transformation and export of CRM and dialer records.",
    stack: ["Python", "Azure Functions", "Service Bus"],
    links: [],
    highlights: [
      "Queue-backed stages that retry independently.",
      "Replaced manual exports with scheduled automation.",
      "Improved reliability of downstream analytics."
    ]
  },
  {
    id: "licencer-desktop-app",
    title: "GF3 Licenser",
    company: "Boreal Laser",
    kind: "client",
    tagline: "Cross-platform desktop licensing with hardware-bound validation",
    summary:
      "A Flutter desktop application for issuing and validating licences, reducing manual licence issuance time by 50%.",
    stack: ["Flutter Desktop", "Dart", "Rive"],
    links: [
      { kind: "article", href: "/blog/rebuilding-gf3-licenser-desktop-app-flutter" },
      { kind: "upwork", href: "https://www.upwork.com/jobs/~019b407c3a005474d7" }
    ],
    highlights: [
      "Cut manual licence issuance time by 50%.",
      "API-based validation and hardware-bound encryption.",
      "Local caching for offline operation."
    ]
  },
  {
    id: "iot-dashboard",
    title: "Gas Sensing Web Server",
    company: "Boreal Laser",
    kind: "client",
    tagline: "ESP32 firmware and a live dashboard for industrial gas sensors",
    summary:
      "Firmware for multi-sensor devices plus a dependency-free HTML, CSS and JavaScript dashboard served from the ESP32 itself, reducing diagnostic time by 30%.",
    stack: ["ESP32", "C++", "WebSockets", "JavaScript"],
    links: [
      { kind: "article", href: "/blog/engineering-lessons-from-data-and-iot-projects" },
      { kind: "upwork", href: "https://www.upwork.com/jobs/~01f89be264ec24bfce" }
    ],
    highlights: [
      "Live telemetry with low overhead on the device.",
      "Status-first UI operators read in two seconds.",
      "Reduced diagnostic effort by 30%."
    ]
  },
  {
    id: "human-resources-management",
    title: "HR Management Platform",
    company: "Future of Egypt",
    kind: "client",
    tagline: "Responsive HR workflows with database-side reporting",
    summary:
      "A responsive HR management platform with a Flutter Web frontend and Node.js backend, using SQL views and stored procedures to boost reporting efficiency by 40%.",
    stack: ["Flutter Web", "Node.js", "SQL Server"],
    links: [],
    highlights: [
      "Responsive workflows for HR operations.",
      "Improved reporting efficiency by 40%.",
      "Maintainable backend and query patterns."
    ]
  },
  {
    id: "maze-solver-robot-pi-bot",
    title: "Maze Solver Robot pi-bot",
    company: "Sector B5",
    kind: "client",
    tagline: "Autonomous maze-solving robot, first place in the programme competition",
    summary:
      "Designed and programmed an autonomous robot in C++ during the Sector B5 digital fabrication programme, winning first place in its competition.",
    stack: ["C++", "Arduino", "Robotics"],
    links: [{ kind: "article", href: "/blog/maze-solver-robot-pi-bot" }],
    highlights: [
      "Navigation logic on constrained hardware.",
      "Tuned behaviour for faster maze resolution.",
      "Won first place in the programme competition."
    ]
  }
];

export const experiences: ExperienceItem[] = [
  {
    role: "Software Engineer",
    company: "White Space Solutions",
    engagement: "employment",
    type: "Part-time · Remote",
    link: "https://www.whitespacesolutions.ai/",
    period: "Apr 2026 – Present",
    highlights: [
      "Built the company's control plane for client AI agents: config versioning, one-click provisioning on Vercel and Neon, eval-gated deploys, run traces and per-client spend tracking.",
      "Designed a reusable lead-agent template deployed per client, with client specifics in typed config packs so a core fix reaches every client through one merge.",
      "Run production AI lead agents for real-estate investor clients: CRM upkeep in Salesforce and Podio, speed-to-lead, call and text matching, and outbound messages approved by a human in Slack.",
      "Built an AI call-scoring and underwriting dashboard for a residential brokerage, with a durable pipeline that transcribes, classifies and scores sales calls against a rubric.",
      "Work directly with clients on requirements, system design and CI/CD."
    ],
    stack: ["Next.js", "TypeScript", "Vercel", "Neon Postgres", "AI SDK", "Inngest", "Salesforce"]
  },
  {
    role: "Senior Software Engineer",
    company: "Limaz",
    engagement: "employment",
    type: "Full-time · Remote",
    link: "https://limaz.co/",
    period: "Dec 2025 – Present",
    highlights: [
      "Top contributor to a multi-tenant fraud detection and AML platform across the core API, AML service and analyst dashboard: 600+ merged PRs and about 190 teammate reviews in a year.",
      "Built the decision engine that resolves rules, allow and block lists, manual overrides, risk scores and AML vetoes into one explainable ALLOW / REVIEW / BLOCK verdict that fails closed.",
      "Built sanctions screening: OFAC, UN, EU and OpenSanctions ingestion, Elasticsearch name matching across Arabic, Latin, Cyrillic and CJK scripts, and per-tenant shadow mode before enforcement.",
      "Own GCP delivery with Terraform and GitHub Actions: versioned CI/CD for four services that cut deployment time by 90%, monitoring, and security gates in CI.",
      "Built an in-house AI engineering agent that reviews PRs, turns meeting notes into issues and flags docs drift. Mentor junior engineers and set coding standards."
    ],
    stack: ["NestJS", "Next.js", "PostgreSQL", "Redis / BullMQ", "Elasticsearch", "GCP", "Terraform"]
  },
  {
    role: "AI Automation Engineer",
    company: "We Buy Any Vegas House",
    engagement: "freelance",
    type: "Upwork contract",
    link: "https://webuyanyvegashouse.com/",
    period: "Oct 2025 – May 2026",
    highlights: [
      "Built custom n8n nodes to bridge data gaps between REST APIs and enterprise platforms.",
      "Migrated legacy workflows from Zapier and Make.com to n8n, improving reliability and reducing technical debt.",
      "Integrated WordPress / Gravity Forms and Podio to automate core business processes.",
      "Added error handling, rate-limit management and validation to every API data flow."
    ],
    stack: ["n8n", "Podio", "GlobiFlow", "Make.com", "Zapier"]
  },
  {
    role: "Database Engineer",
    company: "Sanad Finance",
    engagement: "freelance",
    type: "Upwork contract",
    link: "https://sanadfinance.sa/",
    period: "Jun 2025 – Dec 2025",
    highlights: [
      "Built reporting on top of the lending system's SQL Server database, then led its migration to PostgreSQL.",
      "Wrote Python migration scripts with a restructured schema and constraints, and managed the data mapping.",
      "Designed materialized views and complex CTEs for reporting dashboards.",
      "Set up an ELK stack to visualize performance analytics directly from PostgreSQL."
    ],
    stack: ["SQL Server", "PostgreSQL", "Python", "ELK"]
  },
  {
    role: "Full-Stack Software Engineer",
    company: "RES-VA",
    engagement: "employment",
    type: "Full-time",
    link: "https://res-va.com/",
    period: "Jun 2024 – Dec 2025",
    highlights: [
      "Built full-stack solutions with React, C#, .NET and SQL Server for KPI tracking and data management.",
      "Automated data collection with Azure Function Apps and Service Bus, replacing manual exports.",
      "Implemented deployment pipelines that improved maintainability and version traceability.",
      "Collaborated on the ERD design for a multi-tenant file management system."
    ],
    stack: [".NET", "React", "SQL Server", "Azure"]
  },
  {
    role: "Desktop App Developer",
    company: "Boreal Laser",
    engagement: "freelance",
    type: "Upwork contract",
    period: "Feb 2024 – Apr 2024",
    link: "https://www.upwork.com/jobs/~019b407c3a005474d7",
    highlights: [
      "Built a cross-platform Flutter desktop licensing application with API integration and hardware-based encryption.",
      "Reduced manual licence issuance time by 50% through automated validation and local caching."
    ]
  },
  {
    role: "Embedded IoT Engineer",
    company: "Boreal Laser",
    engagement: "freelance",
    type: "Upwork contract",
    period: "Jun 2023 – Dec 2023",
    link: "https://www.upwork.com/jobs/~01f89be264ec24bfce",
    highlights: [
      "Developed firmware for multi-sensor IoT devices with secure communication and stable real-time telemetry.",
      "Built a lightweight dashboard in plain JavaScript, HTML and CSS for live sensor data, reducing diagnostic time by 30%."
    ]
  },
  {
    role: "Embedded IoT Engineer",
    company: "Signal Dynamic",
    engagement: "freelance",
    type: "Upwork contract",
    period: "Apr 2023 – Jun 2023",
    highlights: [
      "Developed firmware for a universal IoT module with secure bidirectional communication through Azure IoT Hub.",
      "Implemented OTA updates and telemetry pipelines supporting predictive maintenance.",
      "Designed device provisioning, certificate management and cloud event routing."
    ]
  },
  {
    role: "IoT Firmware Engineer",
    company: "SudoTechs",
    engagement: "employment",
    type: "Full-time",
    period: "Jun 2022 – Oct 2024",
    link: "https://sudotechs.com/",
    highlights: [
      "Wrote ESP32 firmware for a 2G cellular gateway that relays BLE and ESP-NOW sensor nodes to the cloud over GSM/GPRS, with device login, token storage and channel sync.",
      "Built a library of reusable firmware modules: HTTP config server, SPIFFS settings, GPRS over AT commands, MQTT over TinyGSM, I2C sensors and SD logging.",
      "Designed a multi-packet BLE protocol with error handling for unreliable links, plus firmware for a handheld agri-tech scanner and a TLS-secured MQTT gateway."
    ],
    stack: ["C++", "ESP32", "ESP8266", "BLE", "MQTT", "PlatformIO"]
  },
  {
    role: "IoT Instructor",
    company: "CIC Cairo",
    engagement: "employment",
    type: "Part-time",
    period: "Oct 2022 – Oct 2023",
    link: "https://www.cic-cairo.edu.eg/",
    highlights: [
      "Structured and delivered a hands-on IoT curriculum for 200+ students.",
      "Ran 80+ hours of workshops and labs on microcontrollers and IoT system design."
    ]
  },
  {
    role: "Digital Fabrication Trainee",
    company: "Sector B5",
    engagement: "employment",
    type: "Internship",
    period: "Jun 2021 – Sep 2021",
    link: "https://www.linkedin.com/company/sector-b5/",
    highlights: [
      "Hands-on work with 3D printing (FDM, SLA) and CNC machining.",
      "Built an autonomous maze-solving robot that won first place in the programme competition."
    ]
  }
];

export const reviews: Review[] = [
  {
    author: "Casey Ryan",
    company: "We Buy Any Vegas House",
    companyUrl: "https://webuyanyvegashouse.com/",
    project: "n8n, Podio GlobiFlow and API integrations",
    source: "Upwork",
    content:
      "Hard to find talent as good as Tarek and as competent. HIGHLY recommend. Tarek is good at communication and planning the solution based on the situation and the requirements. Looking forward to continuing the collaboration.",
    rating: 5
  },
  {
    author: "Abdulrahman Alzamil",
    company: "Sanad Finance",
    companyUrl: "https://sanadfinance.sa/",
    project: "Reporting on top of Microsoft SQL Server",
    source: "Upwork",
    content:
      "Tarek is a fantastic developer. He took on a project that grew from simple reporting into a full database migration and executed it perfectly. He managed the data mapping and scripting effortlessly, resulting in a successful launch. A pleasure to work with him.",
    rating: 5
  },
  {
    author: "Edward Don Adrenana",
    role: "Senior Software Engineer",
    company: "Boreal Laser",
    project: "ESP32 Web Server for Industrial Gas Sensing",
    source: "Upwork",
    content:
      "I am thoroughly impressed with the outcome of this project and the role Tarek played in its realization. The success of our collaboration has led us to continue our professional relationship with a new venture—an app version of the web server interface. I look forward to what we will achieve with this continued partnership.",
    rating: 5,
    image: "/images/clients/edward.jpg"
  },
  {
    author: "Chris Byard",
    role: "CTO",
    company: "Signal Dynamic",
    project: "Azure Certificate Management for IoT Devices",
    source: "Upwork",
    content:
      "Tarek was great - very good and thorough communication and successfully completed the work on schedule. Will certainly use again in future.",
    rating: 5,
    image: "/images/clients/chris.jpg"
  },
  {
    author: "Tim Ho",
    role: "Product Owner",
    company: "Boreal Laser",
    project: "Desktop Licensing App",
    source: "Upwork",
    content:
      "Our experience has been immensely positive, a reflection of both the Upwork platform's efficacy and Tarek's exceptional talent and work ethic. This project exemplifies how visionary individuals can transform ideas into exemplary solutions.",
    rating: 5
  },
  {
    author: "Seif Mostafa",
    role: "Senior Software Engineer",
    company: "RES-VA",
    content:
      "Tarek demonstrated exceptional expertise in system design and clean architecture principles. His work ensured scalability, maintainability, and performance, setting a strong foundation for our application. Highly recommend his skills.",
    rating: 5
  },
  {
    author: "Aser Nabil",
    role: "Product Owner",
    company: "SudoTechs",
    content:
      "Tarek's attention to detail and problem-solving skills are remarkable. He transformed our data processing capabilities and delivered a solution that handles 2x more data efficiently. Would definitely work with him again.",
    rating: 5
  }
];

export const skillGroups: SkillGroup[] = [
  {
    name: "Languages",
    skills: ["TypeScript", "JavaScript", "Python", "SQL", "C#", "C++", "Dart"]
  },
  {
    name: "Backend & web",
    skills: ["Node.js", "NestJS", "Next.js", "React", "Prisma", "Fastify", ".NET", "REST APIs", "WebSockets"]
  },
  {
    name: "Cloud & delivery",
    skills: ["Google Cloud", "Terraform", "Docker", "GitHub Actions", "Vercel", "Azure Functions", "Azure Service Bus", "Azure IoT Hub"]
  },
  {
    name: "Data",
    skills: ["PostgreSQL", "Elasticsearch", "Redis / BullMQ", "SQL Server", "Neon", "Data migration", "ETL pipelines"]
  },
  {
    name: "Automation & AI",
    skills: ["AI agents", "LLM evals", "Vercel AI SDK", "LiteLLM", "Inngest", "n8n custom nodes", "Make.com", "Zapier", "Salesforce", "Podio"]
  },
  {
    name: "Embedded & IoT",
    skills: ["ESP32", "ESP8266", "STM32", "BLE", "ESP-NOW", "MQTT", "GSM / GPRS", "OTA updates"]
  }
];
