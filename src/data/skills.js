import { FaAws, FaCss3Alt, FaGitAlt, FaGithub, FaHtml5, FaNode, FaReact } from "react-icons/fa6";
import { BiLogoMongodb, BiLogoNetlify } from "react-icons/bi";
import { BsFiletypeSql } from "react-icons/bs";
import { IoLogoJavascript, IoLogoVercel } from "react-icons/io5";
import { RiTailwindCssFill } from "react-icons/ri";
import {
  SiClerk,
  SiDocker,
  SiExpress,
  SiGooglecloud,
  SiNestjs,
  SiNextdotjs,
  SiOpenai,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiReactquery,
  SiStripe,
  SiSupabase,
  SiTwilio,
  SiTypescript,
} from "react-icons/si";
import { projectData } from "./projects.js";

/*
 * The layers of a real app, top to bottom: what I do at each one, and the tools.
 * `aliases` are extra names a tool goes by in a project's stack list.
 * `everywhere` marks tools that sit under every project.
 */
export const stackLayers = [
  {
    title: "Interface",
    tag: "Browser",
    headline: "Interfaces people enjoy using",
    text: "Clear, fast screens that work on any device, down to the loading and empty states most people skip.",
    skills: [
      { icon: FaHtml5, name: "HTML", everywhere: true },
      { icon: FaCss3Alt, name: "CSS", everywhere: true },
      { icon: IoLogoJavascript, name: "JavaScript", everywhere: true },
      { icon: SiTypescript, name: "TypeScript" },
      { icon: FaReact, name: "React" },
      { icon: SiNextdotjs, name: "Next.js" },
      { icon: SiReact, name: "React Native" },
      { icon: SiReactquery, name: "TanStack Query" },
      { icon: RiTailwindCssFill, name: "Tailwind CSS" },
    ],
  },
  {
    title: "API & logic",
    tag: "Server",
    headline: "APIs and business logic",
    text: "Clear APIs with the rules kept in one place, access checked on every request, and outside services wired in safely.",
    skills: [
      { icon: FaNode, name: "Node.js" },
      { icon: SiExpress, name: "Express.js" },
      { icon: SiNestjs, name: "NestJS" },
      { icon: SiClerk, name: "Clerk" },
      { icon: SiStripe, name: "Stripe" },
      { icon: SiTwilio, name: "Twilio" },
      { icon: SiOpenai, name: "OpenAI", aliases: ["OpenAI GPT-4o"] },
    ],
  },
  {
    title: "Data",
    tag: "Database",
    headline: "Data you can trust",
    text: "Schemas shaped around how the product is used, so queries stay simple and the data stays correct as it grows.",
    skills: [
      { icon: SiPostgresql, name: "PostgreSQL", aliases: ["Postgres"] },
      { icon: BsFiletypeSql, name: "MySQL" },
      { icon: BiLogoMongodb, name: "MongoDB" },
      { icon: SiSupabase, name: "Supabase" },
      { icon: SiPrisma, name: "Prisma" },
    ],
  },
  {
    title: "Cloud & delivery",
    tag: "Cloud",
    headline: "Shipping and running it",
    text: "Repeatable deploys, settings kept out of the code, and enough monitoring to know when something breaks.",
    skills: [
      { icon: FaAws, name: "AWS" },
      { icon: SiDocker, name: "Docker" },
      { icon: SiGooglecloud, name: "Google Cloud", aliases: ["Google Cloud Run"] },
      { icon: IoLogoVercel, name: "Vercel", aliases: ["Vercel Serverless"] },
      { icon: BiLogoNetlify, name: "Netlify" },
      { icon: FaGitAlt, name: "Git", everywhere: true },
      { icon: FaGithub, name: "GitHub", everywhere: true },
    ],
  },
];

// "React 19" -> "react", "Express.js" -> "express", "Supabase / Postgres" -> ["supabase", "postgres"]
const normalize = (name) =>
  name
    .toLowerCase()
    .replace(/\s+\d+(\.\d+)*$/, "")
    .replace(/\.js$/, "")
    .trim();

/** Short names of the projects on this page whose stack includes the tool. */
export function usedIn(skill) {
  const names = new Set([skill.name, ...(skill.aliases ?? [])].map(normalize));
  return projectData
    .filter((project) => project.stack.some((item) => item.split(" / ").some((part) => names.has(normalize(part)))))
    .map((project) => project.name.split(" · ")[0]);
}
