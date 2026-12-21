import { useState } from "react";
import { FiCheck } from "react-icons/fi";
import { services } from "../../data/services.js";
import { accentFor, inkFor } from "../../lib/accents.js";
import { FadeIn, Section } from "./Section.jsx";

/**
 * Desktop: a row of panels where the hovered/focused one expands to reveal
 * its details. Mobile: a simple stack of full cards.
 */
function Services() {
  const [active, setActive] = useState(0);

  return (
    <Section id="services" label="Services" title="How I can help." aside="From a first version of your product to hardening one already in production.">
      <FadeIn as="ul" className="expand-row grid gap-3 sm:grid-cols-2 lg:flex lg:h-[430px]">
        {services.map((service, i) => {
          const Icon = service.icon;
          const color = accentFor(i);
          const isActive = active === i;
          return (
            <li
              key={service.title}
              className={isActive ? "is-active" : ""}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <article
                tabIndex={0}
                className="card flex h-full flex-col p-6 outline-none md:p-7"
                style={isActive ? { boxShadow: "var(--shadow)" } : undefined}
              >
                <div
                  className="pointer-events-none absolute -right-16 -top-16 -z-10 h-48 w-48 rounded-full blur-3xl transition-opacity duration-500"
                  style={{ background: color, opacity: isActive ? 0.25 : 0.08 }}
                  aria-hidden="true"
                />
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-xl" style={{ background: color, color: inkFor(i) }}>
                    <Icon aria-hidden="true" />
                  </span>
                  <span className="mono text-muted">{String(i + 1).padStart(2, "0")}</span>
                </div>

                {/* Collapsed (desktop): vertical title */}
                <p className="expand-title-vertical display mt-auto hidden whitespace-nowrap text-xl lg:block" aria-hidden="true">
                  {service.title}
                </p>

                <div className="expand-body mt-auto pt-8">
                  <h3 className="display text-2xl md:text-3xl">{service.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-muted">{service.text}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {service.deliverables.map((d) => (
                      <li key={d} className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-3 py-1.5 text-sm">
                        <FiCheck aria-hidden="true" style={{ color }} />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </li>
          );
        })}
      </FadeIn>
    </Section>
  );
}

export default Services;
