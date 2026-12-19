import profile from "../assets/profile-photo.jpeg";

export const profileData = {
  name: "Abdul Wahab",
  title: "Full-Stack Developer",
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
  headline: "Full-stack apps, built *end to end*.",
  bio: "I'm Abdul Wahab, a Full Stack Engineer. I build software end to end, from the data and logic underneath to the interface people actually use. Tools change from one project to the next, but the fundamentals don't, and that's where I've put my time. I own my work from the first idea to production, and I care about clear code and products that feel fast.",
  tagline:
    "React, Next.js, Node and TypeScript, from real-time dashboards and polished interfaces to APIs, databases and deployment.",
  profileImage: profile,
  stats: [
    { value: 3, suffix: "", label: "Production platforms" },
    { value: 5, suffix: "+", label: "Live integrations" },
    { value: 5, suffix: "", label: "Products shipped end to end" },
  ],
};

// Short, quotable working principles (shown as a manifesto).
export const principles = [
  { line: "Start with the data.", note: "Get the model right and the rest of the stack gets simpler." },
  { line: "Keep the API clear.", note: "Clean contracts, validation, and errors the UI can actually use." },
  { line: "Make the UI feel fast.", note: "Loading states, instant feedback, no dead ends." },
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
