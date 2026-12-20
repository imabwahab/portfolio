import { useState } from "react";
import { motion } from "motion/react";
import { FiArrowDown, FiCheck, FiCopy, FiGithub, FiLinkedin } from "react-icons/fi";
import { FaXTwitter } from "react-icons/fa6";
import { profileData } from "../../data/profile.js";
import { contactData } from "../../data/contact.js";
import { useLocalTime } from "../../lib/hooks.js";
import ScrollLink from "../fx/ScrollLink.jsx";
import { Highlighted } from "./Section.jsx";

const ease = [0.2, 0.7, 0.2, 1];
const socialIcons = { GitHub: FiGithub, LinkedIn: FiLinkedin, X: FaXTwitter };
const rise = (delay) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease, delay },
});

/** Click-to-copy email with a short "Copied" confirmation (hidden until an email is set). */
function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false);
  if (!email) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button type="button" onClick={copy} className="btn btn-ghost" aria-live="polite">
      {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
      {copied ? "Copied!" : email}
    </button>
  );
}

// Colour-block stats strip, as in the retro mockup.
const blocks = [
  { bg: "var(--peach)", fg: "var(--on-peach)" },
  { bg: "var(--sky)", fg: "var(--on-sky)" },
  { bg: "var(--accent)", fg: "var(--on-accent)" },
];

function Hero() {
  const time = useLocalTime(profileData.timeZone);
  const socials = contactData.socials.filter((s) => socialIcons[s.name]);
  const stats = [
    { value: `${profileData.stats[0].value}${profileData.stats[0].suffix}`, label: "production platforms" },
    { value: `${profileData.stats[1].value}${profileData.stats[1].suffix}`, label: "live integrations" },
    { value: time, label: `${profileData.location} · ${profileData.timeZoneLabel.split(" · ")[1] ?? ""}` },
  ];

  return (
    <section id="top" aria-labelledby="hero-title" className="pb-8 pt-32 md:pt-36">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.p className="mono inline-flex items-center gap-2.5 rounded-full border-2 border-line-strong px-4 py-2" {...rise(0)}>
            <span className="status-dot" aria-hidden="true" />
            Open to new opportunities
          </motion.p>

          <motion.h1 id="hero-title" className="display mt-7 text-[clamp(3rem,6.6vw,6rem)] leading-[1]" {...rise(0.08)}>
            <Highlighted text={profileData.headline} />
          </motion.h1>

          <motion.p className="mt-7 max-w-xl text-xl leading-relaxed text-muted" {...rise(0.16)}>
            {profileData.bio}
          </motion.p>

          <motion.div className="mt-9 flex flex-wrap items-center gap-3" {...rise(0.24)}>
            <ScrollLink to="work" className="btn btn-accent">
              See the work <FiArrowDown aria-hidden="true" />
            </ScrollLink>
            <ScrollLink to="contact" className="btn btn-ghost">
              Say hello
            </ScrollLink>
            <CopyEmail email={profileData.email} />
            <span className="flex items-center gap-2">
              {socials.map((social) => {
                const Icon = socialIcons[social.name];
                return (
                  <a key={social.name} href={social.href} target="_blank" rel="noreferrer" aria-label={`${social.name} (opens in a new tab)`} className="icon-btn">
                    <Icon aria-hidden="true" />
                  </a>
                );
              })}
            </span>
          </motion.div>
        </div>

        {/* Arch portrait over a slowly turning sunburst */}
        <motion.div className="relative mx-auto w-full max-w-[380px] lg:col-span-5" {...rise(0.15)}>
          <div className="sunburst absolute -inset-10" aria-hidden="true" />
          <img
            src={profileData.profileImage}
            alt={`Portrait of ${profileData.name}`}
            fetchPriority="high"
            className="relative aspect-[3/4] w-full rounded-t-[200px] rounded-b-3xl border-[6px] border-line-strong object-cover object-[50%_20%]"
          />
          <span className="display absolute -bottom-5 -left-4 rotate-[-6deg] rounded-full border-2 border-line-strong bg-peach px-5 py-2 text-xl text-text">
            Hi, I&apos;m Abdul Wahab!
          </span>
        </motion.div>
      </div>

      <motion.dl className="mt-20 grid overflow-hidden rounded-3xl border-2 border-line-strong sm:grid-cols-3" {...rise(0.32)}>
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`px-7 py-6 ${i > 0 ? "border-t-2 border-line-strong sm:border-l-2 sm:border-t-0" : ""}`}
            style={{ background: blocks[i].bg, color: blocks[i].fg }}
          >
            <dt className="sr-only">{stat.label}</dt>
            <dd className="display text-5xl tabular-nums">{stat.value}</dd>
            <dd className="mt-1 font-bold" aria-hidden="true">
              {stat.label}
            </dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}

export default Hero;
