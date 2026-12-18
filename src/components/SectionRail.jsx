import ScrollLink from "./fx/ScrollLink.jsx";

/**
 * Fixed rail of ticks on the right edge (large screens). The active section's
 * tick grows and lights up; hovering any tick reveals its label.
 */
function SectionRail({ sections, active }) {
  return (
    <nav aria-label="Page sections" className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 min-[1400px]:block">
      <ul className="flex flex-col items-end gap-2.5">
        {sections.map((s) => {
          const on = active === s.to;
          return (
            <li key={s.to}>
              <ScrollLink to={s.to} aria-current={on ? "true" : undefined} className="group flex items-center gap-3 py-0.5">
                <span
                  className={`mono rounded-full bg-surface/90 px-2 py-1 text-[0.6rem] backdrop-blur transition-all duration-300 ${
                    on ? "text-accent opacity-100" : "pointer-events-none translate-x-1 text-muted opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                  }`}
                >
                  {s.name}
                </span>
                <span
                  className={`block h-px transition-all duration-300 ${on ? "w-7 bg-accent" : "w-3.5 bg-line-strong group-hover:w-5 group-hover:bg-text"}`}
                  aria-hidden="true"
                />
              </ScrollLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default SectionRail;
