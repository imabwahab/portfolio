import { FiArrowUpRight, FiAward, FiBookOpen } from "react-icons/fi";
import { certifications, education, hasEducation } from "../../data/education.js";
import { FadeIn, Section } from "./Section.jsx";

/** Education & certifications. Hidden when data/education.js is empty. */
function Education() {
  if (!hasEducation) return null;

  return (
    <Section id="education" label="Education" title="Education & certifications.">
      <div className="grid gap-3 lg:grid-cols-12">
        <ol className="grid gap-3 lg:col-span-7">
          {education.map((item) => (
            <FadeIn as="li" key={`${item.degree}-${item.school}`}>
              <article className="card flex h-full gap-5 p-6 md:p-7">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-xl text-accent">
                  <FiBookOpen aria-hidden="true" />
                </span>
                <div>
                  <p className="mono text-muted">{item.period}</p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug">{item.degree}</h3>
                  <p className="text-muted">{item.school}</p>
                  {item.detail ? <p className="mt-3 text-sm leading-relaxed text-muted">{item.detail}</p> : null}
                </div>
              </article>
            </FadeIn>
          ))}
        </ol>

        <FadeIn delay={0.08} className="card p-6 md:p-7 lg:col-span-5">
          <p className="mono flex items-center gap-2 text-muted">
            <FiAward aria-hidden="true" className="text-accent" /> Certifications
          </p>
          <ul className="mt-4 divide-y divide-line">
            {certifications.map((cert, i) => {
              const content = (
                <>
                  <div className="min-w-0">
                    <p className="font-medium">{cert.name}</p>
                    <p className="text-sm text-muted">
                      {cert.issuer} · {cert.year}
                    </p>
                  </div>
                  {cert.url ? <FiArrowUpRight aria-hidden="true" className="shrink-0 text-muted" /> : null}
                </>
              );
              return (
                <li key={`${cert.name}-${i}`}>
                  {cert.url ? (
                    <a href={cert.url} target="_blank" rel="noreferrer" className="flex items-center justify-between gap-4 py-4 hover:text-accent">
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-center justify-between gap-4 py-4">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </FadeIn>
      </div>
    </Section>
  );
}

export default Education;
