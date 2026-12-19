import { FiDownload } from "react-icons/fi";
import { aboutData, nowData } from "../../data/about.js";
import { principles } from "../../data/profile.js";
import { FadeIn, Highlighted, Section } from "./Section.jsx";

function About() {
  const resumeHref = `${import.meta.env.BASE_URL}${aboutData.resumeFile}`;

  return (
    <Section id="about" label="About" title="A bit about me.">
      <div className="grid gap-12 lg:grid-cols-12">
        {/* Story + facts */}
        <FadeIn className="lg:col-span-7">
          <div className="space-y-5 text-lg leading-relaxed text-muted">
            {aboutData.paragraphs.map((p) => (
              <p key={p}>
                <Highlighted text={p} />
              </p>
            ))}
          </div>

          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-line pt-8 sm:grid-cols-3">
            {aboutData.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-xs text-muted">{fact.label}</dt>
                <dd className="mt-0.5 font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>

          {aboutData.resumeFile ? (
            <a href={resumeHref} target="_blank" rel="noreferrer" className="btn btn-accent mt-10">
              Download résumé <FiDownload aria-hidden="true" />
            </a>
          ) : null}
        </FadeIn>

        {/* Principles + Now */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          <FadeIn delay={0.06} className="card p-6 md:p-8">
            <p className="mono text-muted">How I work</p>
            <ol className="mt-5 space-y-4">
              {principles.map((p) => (
                <li key={p.line}>
                  <p className="display text-2xl">{p.line}</p>
                  <p className="mt-0.5 text-sm text-muted">{p.note}</p>
                </li>
              ))}
            </ol>
          </FadeIn>

          <FadeIn delay={0.12} className="card p-6">
            <div className="flex items-center justify-between">
              <p className="mono flex items-center gap-2 text-text">
                <span className="status-dot" aria-hidden="true" /> Now
              </p>
              <p className="mono text-muted">Updated {nowData.updated}</p>
            </div>
            <ul className="mt-4 space-y-3">
              {nowData.items.map((item) => (
                <li key={item.label} className="flex gap-4 text-sm">
                  <span className="w-20 shrink-0 text-muted">{item.label}</span>
                  <span>{item.value}</span>
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </div>
    </Section>
  );
}

export default About;
