import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiGithub, FiX } from "react-icons/fi";
import { projectData } from "../data/projects.js";
import { lockScroll } from "../lib/smoothScroll.js";
import { accentFor } from "../lib/accents.js";

const ease = [0.2, 0.7, 0.2, 1];

/** Full-screen case study for one project, with prev/next navigation. */
function CaseStudy({ index, onNavigate, onClose }) {
  const project = projectData[index];
  const accent = accentFor(index);
  const closeRef = useRef(null);
  const scrollerRef = useRef(null);
  const total = projectData.length;
  const prev = (index - 1 + total) % total;
  const next = (index + 1) % total;

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    lockScroll(true);
    closeRef.current?.focus();
    return () => {
      lockScroll(false);
      previouslyFocused?.focus?.();
    };
  }, []);

  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: 0 });
  }, [index]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onNavigate(next);
      if (event.key === "ArrowLeft") onNavigate(prev);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onNavigate, next, prev]);

  const [title, subtitle] = project.name.split(" · ");

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-title"
      className="fixed inset-0 z-[80] bg-bg"
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
      exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
      transition={{ duration: 0.8, ease }}
    >
      <div ref={scrollerRef} className="h-full overflow-y-auto overscroll-contain" data-lenis-prevent>
        <div
          className="glow -right-[10%] -top-[10%] h-[50vw] w-[50vw] opacity-20"
          style={{ background: accent }}
          aria-hidden="true"
        />

        {/* Top bar */}
        <div className="sticky top-0 z-10 border-b border-line bg-bg/80 backdrop-blur-xl">
          <div className="wrap flex h-16 items-center justify-between gap-4">
            <p className="mono text-muted">
              <span style={{ color: accent }}>Case study {String(index + 1).padStart(2, "0")}</span> / {String(total).padStart(2, "0")}
            </p>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => onNavigate(prev)} className="btn btn-ghost !p-3" aria-label={`Previous project: ${projectData[prev].name}`}>
                <FiArrowLeft aria-hidden="true" />
              </button>
              <button type="button" onClick={() => onNavigate(next)} className="btn btn-ghost !p-3" aria-label={`Next project: ${projectData[next].name}`}>
                <FiArrowRight aria-hidden="true" />
              </button>
              <button ref={closeRef} type="button" onClick={onClose} className="btn btn-accent ml-2">
                Close <FiX aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={project.name}
            className="wrap relative pb-20 pt-10 md:pt-14"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease }}
          >
            <p className="mono text-muted">
              {project.category} · {project.source}
            </p>
            <h2 id="case-title" className="display mt-4 text-[clamp(2.5rem,6vw,5rem)]">
              {title}
            </h2>
            {subtitle ? <p className="mt-3 text-xl text-muted">{subtitle}</p> : null}

            <dl className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-3">
              {[
                ["Role", project.role],
                ["Timeline", project.period],
                ["Type", project.kind === "client" ? `Client work · ${project.source}` : "Personal project"],
              ].map(([term, value]) => (
                <div key={term} className="bg-bg p-6">
                  <dt className="mono text-muted">{term}</dt>
                  <dd className="mt-2 text-lg">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-12 grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-display text-xl font-medium leading-snug tracking-[-0.01em] md:text-2xl">
                  {project.summary}
                </p>

                <h3 className="mono mt-10 text-muted">What I built</h3>
                <ol className="mt-6 divide-y divide-line border-y border-line">
                  {project.highlights.map((item, i) => (
                    <li key={item} className="flex gap-5 py-5 leading-relaxed text-text/90">
                      <span className="mono pt-1" style={{ color: accent }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <aside className="flex flex-col gap-10 lg:col-span-5">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`Screenshot of ${project.name}`}
                    className="w-full rounded-3xl border border-line"
                  />
                ) : null}

                <div>
                  <h3 className="mono text-muted">Built with</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <li key={item} className="chip text-text">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-3">
                  {project.kind === "client" ? (
                    <a href={project.website} target="_blank" rel="noreferrer" className="btn btn-accent">
                      Visit product <FiArrowUpRight aria-hidden="true" />
                    </a>
                  ) : (
                    <>
                      <a href={project.preview} target="_blank" rel="noreferrer" className="btn btn-accent">
                        Live preview <FiArrowUpRight aria-hidden="true" />
                      </a>
                      <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
                        Source code <FiGithub aria-hidden="true" />
                      </a>
                    </>
                  )}
                </div>
              </aside>
            </div>

            <button
              type="button"
              onClick={() => onNavigate(next)}
              className="group mt-16 flex w-full flex-col items-start gap-3 border-t border-line pt-10 text-left"
              data-cursor="Next"
            >
              <span className="mono text-muted">Next project</span>
              <span className="display text-[clamp(2rem,4.5vw,3.75rem)] transition-colors duration-300 group-hover:text-accent">
                {projectData[next].name.split(" · ")[0]} →
              </span>
            </button>
          </motion.article>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default CaseStudy;
