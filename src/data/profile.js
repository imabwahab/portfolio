import profile from "../assets/profile-photo.jpeg";

export const profileData = {
  name: "Abdul Wahab",
  title: "Full-Stack Engineer",
  currently: "Algotix AI",
  since: "Sep 2025",
  location: "Pakistan",
  timeZone: "Asia/Karachi",
  timeZoneLabel: "PKT · UTC+5",
  status: "Available for work",
  // Public contact email for the click-to-copy button. PLACEHOLDER: set it to
  // the address you want visitors to use; the button stays hidden while empty.
  email: "",
  // One-line positioning statement. Words wrapped in *asterisks* are highlighted.
  headline: "Software that *can't break*, made with care.",
  bio: "I'm Abdul, a full-stack engineer at Algotix AI. I build the payments, permissions and data behind SaaS & fintech products — in React, Node and TypeScript.",
  tagline:
    "React, Next.js, Node and TypeScript — from real-time dashboards and payment flows to secure, multi-tenant backends.",
  profileImage: profile,
  stats: [
    { value: 3, suffix: "", label: "Production platforms" },
    { value: 5, suffix: "+", label: "Live integrations" },
    { value: 3, suffix: "", label: "Industries: fintech, proptech, revops" },
  ],
};

// Short, quotable working principles (shown as a manifesto).
export const principles = [
  { line: "Make it correct.", note: "Money and permissions don't get a second try." },
  { line: "Make it fail closed.", note: "When in doubt, deny — then explain why." },
  { line: "Make it retry-safe.", note: "Networks fail. Double-clicks happen. Charge once." },
  { line: "Make it obvious.", note: "Code the next person can read without me." },
  { line: "Then make it fast.", note: "And measure it, rather than guessing." },
];

export const strengths = [
  {
    title: "Frontend",
    text: "Responsive React and Next.js interfaces in TypeScript, with reusable component libraries, data visualizations, and real-time UX driven by TanStack Query and Supabase Realtime.",
  },
  {
    title: "Backend & APIs",
    text: "Node.js, Express, and NestJS services with layered architecture, secure multi-tenant access control, and reliable API and business-logic design.",
  },
  {
    title: "Integrations",
    text: "Production integrations across Stripe billing, Twilio telephony, OpenAI analysis, Clerk authentication, and open-banking aggregation.",
  },
  {
    title: "Data & Deploy",
    text: "PostgreSQL, Supabase, MongoDB, and MySQL data modeling, deployed via Docker and Google Cloud Run / Vercel with Git-based CI/CD.",
  },
];
