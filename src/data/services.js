import { FiCode, FiCreditCard, FiLayers, FiLink, FiServer, FiShield } from "react-icons/fi";

// Services you offer. Edit titles/descriptions to match how you sell your work.
export const services = [
  {
    icon: FiLayers,
    title: "SaaS product development",
    text: "End-to-end builds of multi-tenant web platforms, from data model and auth to dashboards and deployment.",
    deliverables: ["Architecture & data model", "Role-based access", "Production deployment"],
  },
  {
    icon: FiCode,
    title: "Frontend engineering",
    text: "Fast, responsive React and Next.js interfaces with reusable components, data visualisation and real-time UX.",
    deliverables: ["React / Next.js", "Design-system components", "Charts & dashboards"],
  },
  {
    icon: FiServer,
    title: "Backend & APIs",
    text: "Layered Node.js, Express and NestJS services with clean contracts, validation and fail-closed authorization.",
    deliverables: ["REST APIs", "PostgreSQL / Supabase", "Background jobs"],
  },
  {
    icon: FiCreditCard,
    title: "Payments & billing",
    text: "Stripe subscriptions, invoicing and webhook sync built for financial correctness and retry-safety.",
    deliverables: ["Stripe billing", "Webhook pipelines", "Revenue reporting"],
  },
  {
    icon: FiLink,
    title: "Third-party integrations",
    text: "Reliable integrations with telephony, AI, auth and open-banking providers, wrapped behind clean service layers.",
    deliverables: ["Twilio & OpenAI", "Clerk auth", "Open banking (Akahu)"],
  },
  {
    icon: FiShield,
    title: "Hardening & maintenance",
    text: "Security reviews, multi-tenant access fixes, bug hunting with regression tests, and performance tuning.",
    deliverables: ["Security fixes", "Regression tests", "Performance work"],
  },
];

// How you work with clients.
export const processSteps = [
  { title: "Discover", text: "We clarify goals, users and constraints. I ask a lot of questions so we build the right thing.", gets: "A clear brief" },
  { title: "Plan", text: "A lean technical plan: data model, architecture, milestones and what “done” means.", gets: "Milestones and a timeline" },
  { title: "Build", text: "Short iterations with regular demos, clean commits and tests for the parts that matter.", gets: "Regular demos" },
  { title: "Ship", text: "Production deploy with monitoring, documentation and a smooth hand-off.", gets: "A live product with docs" },
  { title: "Support", text: "Fixes, improvements and new features as the product and its users grow.", gets: "Fixes and new features" },
];
