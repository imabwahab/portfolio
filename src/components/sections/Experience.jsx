import { experienceData } from "../../data/experience.js";
import { FadeIn, Section } from "./Section.jsx";

function Experience() {
  return (
    <Section id="experience" label="Experience" title="Where I've been building.">
      <ol className="relative">
        {/* Timeline spine */}
        <span className="absolute bottom-6 left-[0.6rem] top-6 w-px bg-line-strong md:left-[calc(25%+0.6rem)]" aria-hidden="true" />
        {experienceData.map((item, i) => (
          <FadeIn as="li" key={`${item.company}-${item.period}-${i}`} className="relative grid gap-3 pb-4 pl-9 md:grid-cols-4 md:gap-0 md:pl-0">
            <div className="pt-6 md:pr-10 md:text-right">
              <p className="mono text-muted">{item.period}</p>
              <p className="mt-1 text-sm text-muted">{item.location}</p>
            </div>
            <span
              className={`absolute left-0 top-7 h-5 w-5 rounded-full border-2 border-bg md:left-[25%] ${item.current ? "bg-accent" : "bg-surface-2"}`}
              aria-hidden="true"
            />
            <article className="card p-6 md:col-span-3 md:ml-10 md:p-7">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="display text-2xl">{item.company}</h3>
                {item.current ? <span className="chip">Current</span> : null}
              </div>
              <p className="mt-1 text-muted">{item.role}</p>
              <p className="mt-4 leading-relaxed text-muted">{item.summary}</p>
              {item.tags?.length ? (
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {item.tags.map((t) => (
                    <li key={t} className="chip chip-muted">
                      {t}
                    </li>
                  ))}
                </ul>
              ) : null}
            </article>
          </FadeIn>
        ))}
      </ol>
    </Section>
  );
}

export default Experience;
