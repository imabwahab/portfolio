// Testimonials, blog posts, open-source info and FAQ.

// Real quotes only, from real people, with their permission. The section stays
// hidden until there are at least two. Format:
//   { quote: "…", name: "Full Name", role: "Role, Company" },
export const testimonials = [];
export const hasTestimonials = testimonials.length >= 2;

// Post ideas. A post is shown only once it has a `url` (and a real `date`);
// the Writing section stays hidden until at least one is published.
export const posts = [
  {
    title: "From schema to screen: shipping one feature across the stack",
    excerpt: "How I take a feature from the data model and API through to the UI and production.",
    tag: "Full stack",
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
    title: "Real-time dashboards with React, TanStack Query and Supabase",
    excerpt: "Keeping the UI in sync with the database without polling, flicker or stale data.",
    tag: "Frontend",
    date: "Coming soon",
    readTime: "7 min",
    url: "",
  },
];

export const publishedPosts = posts.filter((post) => post.url);

export const openSource = {
  githubUser: "imabwahab",
  repos: [
    {
      name: "sams-web",
      description: "Role-based clinic appointment platform. Next.js, Express, Prisma, MySQL.",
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
    a: "Yes, I'm open to full-time roles and project work. Send a message with a short description and I'll get back to you as soon as possible.",
  },
  {
    q: "Which time zones can you work with?",
    a: "I'm based in Pakistan (PKT, UTC+5) and work remotely. I regularly overlap with teams in Europe, the Middle East and Asia-Pacific, and can arrange overlap with US hours.",
  },
  {
    q: "What kind of projects are the best fit?",
    a: "Full-stack web apps where one developer can own a feature from the database to the UI: SaaS platforms, dashboards, APIs, and integrations with services like Stripe, Twilio or OpenAI.",
  },
  {
    q: "Can you join an existing codebase?",
    a: "Absolutely. Most of my work is in established, production codebases. I start by reading the code and conventions, then ship small, well-tested changes.",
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
