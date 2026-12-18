// Testimonials, blog posts, open-source info and FAQ.
// Testimonials and blog posts below are PLACEHOLDERS — replace them with real ones
// before publishing. A post without a `url` shows as "Coming soon".

export const testimonials = [
  {
    quote:
      "Placeholder testimonial — replace with a real quote from a client, manager or teammate. Mention the result they got and what working with you was like.",
    name: "Client Name",
    role: "Role, Company",
  },
  {
    quote:
      "Placeholder testimonial — a sentence or two about your reliability, communication, or a specific problem you solved for them.",
    name: "Colleague Name",
    role: "Role, Company",
  },
  {
    quote: "Placeholder testimonial — short and specific works best. Ask for permission before publishing.",
    name: "Manager Name",
    role: "Role, Company",
  },
  {
    quote: "Placeholder testimonial — add as many as you like; they scroll automatically.",
    name: "Client Name",
    role: "Role, Company",
  },
];

export const posts = [
  {
    title: "Designing fail-closed authorization for multi-tenant SaaS",
    excerpt: "Lessons from closing cross-tenant access gaps with shared guards that deny by default.",
    tag: "Security",
    date: "Coming soon",
    readTime: "8 min",
    url: "",
  },
  {
    title: "Retry-safe billing intake with Stripe",
    excerpt: "How to provision an account, customer and subscription in one idempotent operation.",
    tag: "Payments",
    date: "Coming soon",
    readTime: "6 min",
    url: "",
  },
  {
    title: "Open-banking OAuth without leaking credentials",
    excerpt: "Keeping bank tokens off the client with a serverless proxy, CSRF protection and token refresh.",
    tag: "Fintech",
    date: "Coming soon",
    readTime: "7 min",
    url: "",
  },
];

export const openSource = {
  githubUser: "imabwahab",
  repos: [
    {
      name: "sams-web",
      description: "Role-based clinic appointment platform — Next.js, Express, Prisma, MySQL.",
      language: "TypeScript",
      url: "https://github.com/imabwahab/sams-web",
    },
    {
      name: "blog-source",
      description: "Full-stack MERN blogging platform with JWT authentication.",
      language: "JavaScript",
      url: "https://github.com/imabwahab/blog-source",
    },
  ],
};

// Edit answers to match your actual availability and terms.
export const faqs = [
  {
    q: "Are you available for new work?",
    a: "Yes — I'm open to freelance projects and full-time roles. Send a message with a short description and I'll reply within a day or two.",
  },
  {
    q: "Which time zones can you work with?",
    a: "I'm based in Pakistan (PKT, UTC+5) and work remotely. I regularly overlap with teams in Europe, the Middle East and Asia-Pacific, and can arrange overlap with US hours.",
  },
  {
    q: "What kind of projects are the best fit?",
    a: "SaaS and fintech products: multi-tenant platforms, dashboards, payments and billing, and integrations with services like Stripe, Twilio, OpenAI or open-banking providers.",
  },
  {
    q: "Can you join an existing codebase?",
    a: "Absolutely. Most of my work is in established, production codebases — I start by reading the code and conventions, then ship small, well-tested changes.",
  },
  {
    q: "How do engagements usually work?",
    a: "We start with a short call to understand the goal, then agree on scope and milestones. I share progress regularly with demos and keep communication async-friendly.",
  },
  {
    q: "What's your main tech stack?",
    a: "TypeScript end to end: React and Next.js on the frontend; Node.js, Express and NestJS on the backend; PostgreSQL/Supabase for data; deployed on Cloud Run or Vercel.",
  },
];
