import { useId, useState } from "react";
import { FiArrowUpRight, FiChevronDown, FiGithub } from "react-icons/fi";
import { projectData, projectAnchor } from "../../data/projects.js";
import { accentFor, inkFor, tintFor } from "../../lib/accents.js";
import ProjectArt from "../art/ProjectArt.jsx";
import { FadeIn, Section } from "./Section.jsx";

/** Proof metrics row: big value + small label, the way top portfolios show impact. */
function Metrics({ items }) {
  if (!items?.length) return null;
  return (
    <dl className="mt-6 grid grid-cols-3 gap-3 border-y border-line py-4">
      {items.map((m) => (
        <div key={m.label}>
          <dt className="sr-only">{m.label}</dt>
          <dd className="display text-2xl">{m.value}</dd>
          <dd className="mt-0.5 text-xs leading-snug text-muted" aria-hidden="true">
            {m.label}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** "What I built": closed by default, opens in place to show the top bullets. */
function Highlights({ items, accent }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  if (!items?.length) return null;

  return (
    <div className={`mt-5 ${open ? "is-open" : ""}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={id}
        className="mono inline-flex items-center gap-1.5 text-text transition-colors hover:text-accent"
      >
        What I built
        <FiChevronDown aria-hidden="true" className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <div id={id} className="acc" inert={!open}>
        <div>
          <ol className="mt-3 space-y-2.5">
            {items.map((item, i) => (
              <li key={item} className="flex gap-3 leading-relaxed text-muted">
                <span className="mono pt-0.5" style={{ color: accent }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

/** Project card: story + proof on one side, animated product illustration on the other. */
function FeaturedProject({ project, index, flip }) {
  const accent = accentFor(index);
  const [title, subtitle] = project.name.split(" · ");
  const personal = project.kind !== "client";

  return (
    <article id={projectAnchor(project)} className="card card-lift scroll-mt-28">
      <div className="ticket-head" style={{ background: accent, color: inkFor(index) }}>
        <span>
          No. {String(index + 1).padStart(2, "0")} · {project.category}
        </span>
        <span>{project.period}</span>
      </div>
      <div className="grid lg:grid-cols-2">
      <div className={`flex flex-col p-7 md:p-10 ${flip ? "lg:order-2" : ""}`}>
        <h3 className="display text-4xl md:text-5xl">{title}</h3>
        {subtitle ? <p className="mt-1 text-muted">{subtitle}</p> : null}
        <p className="mt-4 leading-relaxed text-muted">{project.summary}</p>

        <Metrics items={project.metrics} />

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.stack.slice(0, 6).map((item) => (
            <li key={item} className="chip chip-muted">
              {item}
            </li>
          ))}
        </ul>

        <Highlights items={project.highlights} accent={accent} />

        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-8">
          {project.status ? (
            <span className="chip">
              <span className="status-dot" aria-hidden="true" /> {project.status}
            </span>
          ) : null}
          {personal ? (
            <>
              {project.preview ? (
                <a href={project.preview} target="_blank" rel="noreferrer" className="btn btn-accent">
                  Live preview <FiArrowUpRight aria-hidden="true" />
                </a>
              ) : null}
              {project.github ? (
                <a href={project.github} target="_blank" rel="noreferrer" aria-label={`${title} source code on GitHub`} className="icon-btn">
                  <FiGithub aria-hidden="true" />
                </a>
              ) : null}
              {project.githubApi ? (
                <a
                  href={project.githubApi}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${title} API source code on GitHub`}
                  className="btn btn-ghost !px-4 !py-2.5 text-sm"
                >
                  <FiGithub aria-hidden="true" /> API
                </a>
              ) : null}
            </>
          ) : (
            <a href={project.website} target="_blank" rel="noreferrer" className="btn btn-accent">
              Visit product <FiArrowUpRight aria-hidden="true" />
            </a>
          )}
        </div>
      </div>

      <div
        className={`relative flex min-h-[320px] items-center justify-center border-line-strong p-6 sm:p-10 lg:border-l-2 ${flip ? "lg:border-l-0 lg:border-r-2" : ""}`}
        style={{ background: `repeating-linear-gradient(135deg, ${tintFor(index, 9)} 0 14px, transparent 14px 28px), var(--surface-2)` }}
      >
        <div className="h-[340px] w-full max-w-[460px] sm:aspect-[16/11] sm:h-auto">
          <ProjectArt project={project} accent={accent} />
        </div>
      </div>
      </div>
    </article>
  );
}

function Work() {
  const client = projectData.filter((p) => p.kind === "client");
  const personal = projectData.filter((p) => p.kind !== "client");

  return (
    <Section
      id="work"
      label="Selected work"
      title="Products I've helped build and ship."
      aside="Client platforms built with the team at Algotix AI, then personal projects."
    >
      <ul className="flex flex-col gap-5">
        {client.map((project, i) => (
          <FadeIn as="li" key={project.name}>
            <FeaturedProject project={project} index={projectData.indexOf(project)} flip={i % 2 === 1} />
          </FadeIn>
        ))}
      </ul>

      {personal.length > 0 ? (
        <>
          <h3 className="display mb-6 mt-16 text-3xl">Personal projects</h3>
          <ul className="flex flex-col gap-5">
            {personal.map((project, i) => (
              <FadeIn as="li" key={project.name}>
                <FeaturedProject project={project} index={projectData.indexOf(project)} flip={(client.length + i) % 2 === 1} />
              </FadeIn>
            ))}
          </ul>
        </>
      ) : null}
    </Section>
  );
}

export default Work;
