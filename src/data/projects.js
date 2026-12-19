export const projectData = [
  {
    name: "MapMyMoney",
    metrics: [
      { value: "2", label: "open-banking OAuth flows" },
      { value: "4", label: "goal-planning modules" },
      { value: "0", label: "bank credentials on the client" },
    ],
    category: "Fintech",
    kind: "client",
    website: "https://mapmymoney.co.nz",
    period: "2025 – 2026",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Supabase / Postgres",
      "Vercel Serverless",
      "Clerk",
      "Akahu Open Banking",
      "TanStack Query",
    ],
    summary:
      "A New Zealand fintech platform that connects to users' bank accounts to track property equity and net wealth, and guides them through goal-based financial planning. It also includes an advisor dashboard for processing applications.",
    // Top three, one line each: shown under the card's "What I built" toggle.
    highlights: [
      "Two Akahu open-banking OAuth flows behind a serverless proxy, so bank credentials never reach the browser.",
      "A real-time equity dashboard with custom LTV/LVR charts and NZ lending-policy calculations.",
      "Goal-planning modules (First Home, Invest, KiwiSaver, Retire) plus an advisor dashboard.",
    ],
  },
  {
    name: "Flair Dialer",
    metrics: [
      { value: "#1", label: "contributor by volume (quarter)" },
      { value: "3", label: "services secured fail-closed" },
      { value: "GPT-4o", label: "call analysis in production" },
    ],
    category: "Leasing SaaS",
    kind: "client",
    website: "https://getflair.io",
    period: "2025 – Present",
    stack: [
      "Node.js",
      "Express",
      "PostgreSQL",
      "React 18",
      "Twilio",
      "OpenAI GPT-4o",
      "Clerk",
      "Google Cloud Run",
    ],
    summary:
      "A multi-tenant SaaS platform for apartment-community leasing teams, unifying outbound dialing campaigns, AI-scored call recordings, and Secret Shopper audit programs within a role-based system spanning companies, communities, and users.",
    // Top three, one line each: shown under the card's "What I built" toggle.
    highlights: [
      "Top individual contributor on the team for the quarter, across scoring, security and infrastructure.",
      "Closed cross-tenant access gaps in three services with one shared guard that denies by default.",
      "Built the manual and VA call-scoring pipeline, alongside GPT-4o call analysis in production.",
    ],
  },
  {
    name: "RevOps · Revenue Operations Platform",
    metrics: [
      { value: "18+", label: "Stripe webhook events synced" },
      { value: "6", label: "AR aging buckets" },
      { value: "1", label: "retry-safe billing intake" },
    ],
    category: "Revenue operations",
    kind: "client",
    website: "https://getflair.io",
    period: "2025 – Present",
    stack: [
      "TypeScript",
      "Node.js",
      "Express 5",
      "Supabase / Postgres",
      "Stripe",
      "React 19",
      "TanStack Query",
      "Google Cloud Run",
    ],
    summary:
      "A full-stack revenue operations platform that layers enterprise accounts-receivable workflows, collections, and revenue analytics on top of Stripe, built for B2B debt recovery at scale.",
    // Top three, one line each: shown under the card's "What I built" toggle.
    highlights: [
      "Retry-safe billing intake that creates the account, Stripe customer and subscription in one operation.",
      "Live Stripe sync across 18+ webhook event types, plus a commission engine for payout reports.",
      "AR aging reports across six buckets, with point-in-time history and Excel export.",
    ],
  },
  {
    name: "PR Reviewer · Self-improving code review agent",
    metrics: [
      { value: "1", label: "isolated worktree per review" },
      { value: "Every", label: "new commit triggers a review" },
      { value: "Claude", label: "review model" },
    ],
    category: "Developer tooling",
    kind: "personal",
    // In progress: the repo is private and opens later, so no preview/source links yet.
    status: "In progress",
    period: "2026 – Present",
    stack: ["Node.js", "TypeScript", "Git worktrees", "Claude API"],
    summary:
      "An AI pull-request reviewer that picks up new commits on a pull request and reviews them automatically, running each review against an isolated git worktree tracked in a ledger. Built first as a working tool for reviewing my own pull requests, now being extended into a system that improves its own review quality from accepted and rejected feedback.",
    // Top three, one line each: shown under the card's "What I built" toggle.
    highlights: [
      "Reviews every new commit on a pull request automatically, using Claude as the review model.",
      "Runs each review in its own isolated git worktree, with every run tracked in a ledger.",
      "Final-year project at The Islamia University of Bahawalpur: proposal approved, SRS submitted, SDD in progress.",
    ],
  },
  {
    name: "SAMS · Smart Appointment Management System",
    metrics: [
      { value: "3", label: "roles, each with its own dashboard" },
      { value: "2", label: "apps: Next.js web + Express API" },
      { value: "OpenAPI", label: "documented end to end" },
    ],
    category: "Healthcare",
    kind: "personal",
    preview: "https://sams-web-azure.vercel.app/",
    github: "https://github.com/imabwahab/sams-web",
    githubApi: "https://github.com/imabwahab/sams-api",
    period: "2026",
    stack: [
      "Next.js 15",
      "TypeScript",
      "Express 5",
      "Prisma",
      "MySQL",
      "TanStack Query",
      "NextAuth",
      "Zod",
      "Tailwind CSS",
    ],
    summary:
      "A full-stack platform that digitizes the doctor-patient appointment workflow for clinics. Patients find doctors and book slots, doctors manage their schedules, and admins run the system, all through one role-based app.",
    // Top three, one line each: shown under the card's "What I built" toggle.
    highlights: [
      "A Next.js 15 frontend and an Express 5 API, built and deployed as two separate apps.",
      "Role-based dashboards for patients, doctors and admins, with scheduling and conflict prevention.",
      "Prisma and MySQL with versioned migrations, JWT and Google sign-in, Zod validation and Swagger docs.",
    ],
  },
  {
    name: "Blog Platform",
    metrics: [
      { value: "MERN", label: "full stack, end to end" },
      { value: "JWT", label: "protected author actions" },
      { value: "CRUD", label: "post management" },
    ],
    category: "Publishing",
    kind: "personal",
    preview: "https://blog-source-pink.vercel.app/",
    github: "https://github.com/imabwahab/blog-source",
    period: "Portfolio project",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT Auth"],
    summary:
      "A full-stack blogging platform where authors sign up, write and manage their posts, and readers browse what's published. Built on the MERN stack from the database to the interface.",
    // Top three, one line each: shown under the card's "What I built" toggle.
    highlights: [
      "A full MERN app: React frontend, Node and Express API, MongoDB storage.",
      "JWT authentication so only signed-in authors can create, edit or delete their posts.",
      "Deployed live on Vercel.",
    ],
  },
];

/** Element id of a project's card, e.g. "project-flair-dialer". */
export const projectAnchor = (project) =>
  `project-${project.name.split(" · ")[0].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;
