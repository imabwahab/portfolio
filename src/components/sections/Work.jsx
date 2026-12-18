import { FiArrowRight, FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projectData } from "../../data/projects.js";
import { accentFor, inkFor, tintFor } from "../../lib/accents.js";
import { useCaseStudy } from "../../lib/caseStudy.js";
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

/** Client project: story + proof on one side, product illustration on the other. */
function FeaturedProject({ project, index, flip, onOpen }) {
  const accent = accentFor(index);
  const [title, subtitle] = project.name.split(" · ");

  return (
    <article className="card card-lift">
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

        <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-8">
          <button type="button" onClick={() => onOpen(index)} className="btn btn-accent">
            Read case study <FiArrowRight aria-hidden="true" />
          </button>
          <a href={project.website} target="_blank" rel="noreferrer" className="btn btn-ghost">
            Visit <FiArrowUpRight aria-hidden="true" />
          </a>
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

/** Personal project row: screenshot, one line, proof, links. */
function SideProject({ project, index, onOpen }) {
  const [title, subtitle] = project.name.split(" · ");

  return (
    <article className="card card-lift flex h-full flex-col">
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={`Open case study: ${project.name}`}
        className="group relative m-3 mb-0 block aspect-[16/9] overflow-hidden rounded-xl border-2 border-line-strong bg-surface-2"
      >
        {project.image ? (
          <img src={project.image} alt="" loading="lazy" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]" />
        ) : null}
      </button>
      <div className="flex flex-1 flex-col p-6">
        <p className="mono text-muted">{project.category} · Personal</p>
        <h3 className="display mt-3 text-2xl">{title}</h3>
        {subtitle ? <p className="text-sm text-muted">{subtitle}</p> : null}
        <p className="mt-3 line-clamp-2 leading-relaxed text-muted">{project.summary}</p>
        <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-5 text-sm font-semibold">
          <a href={project.preview} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-accent">
            Live preview <FiArrowUpRight aria-hidden="true" />
          </a>
          <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-muted hover:text-accent">
            Source <FiGithub aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

function Work() {
  const { open } = useCaseStudy();
  const client = projectData.filter((p) => p.kind === "client");
  const personal = projectData.filter((p) => p.kind !== "client");

  return (
    <Section
      id="work"
      label="Selected work"
      title="Products I've helped build and ship."
      aside="Client platforms built with the team at Algotix AI, then personal projects. Each opens into a full case study."
    >
      <ul className="flex flex-col gap-5">
        {client.map((project, i) => (
          <FadeIn as="li" key={project.name}>
            <FeaturedProject project={project} index={projectData.indexOf(project)} flip={i % 2 === 1} onOpen={open} />
          </FadeIn>
        ))}
      </ul>

      {personal.length > 0 ? (
        <>
          <h3 className="display mb-6 mt-16 text-3xl">Side projects</h3>
          <ul className="grid gap-5 md:grid-cols-2">
            {personal.map((project, i) => (
              <FadeIn as="li" key={project.name} delay={i * 0.06}>
                <SideProject project={project} index={projectData.indexOf(project)} onOpen={open} />
              </FadeIn>
            ))}
          </ul>
        </>
      ) : null}
    </Section>
  );
}

export default Work;
