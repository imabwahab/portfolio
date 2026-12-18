import { useState } from "react";
import { strengths } from "../../data/profile.js";
import { skillGroups } from "../../data/skills.js";
import { accentFor } from "../../lib/accents.js";
import { FadeIn, Section } from "./Section.jsx";

/** Strength cards + a filterable grid of technology tiles. */
function Expertise() {
  const [group, setGroup] = useState("All");
  const tiles =
    group === "All"
      ? skillGroups.flatMap((g) => g.skills.map((s) => ({ ...s, group: g.title })))
      : skillGroups.find((g) => g.title === group).skills.map((s) => ({ ...s, group }));

  return (
    <Section id="skills" label="Skills" title="End-to-end, from interface to infrastructure." aside="My strongest work sits where frontend quality, backend reliability and delivery discipline meet.">
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {strengths.map((item, i) => (
          <FadeIn as="li" key={item.title} delay={i * 0.06}>
            <article className="card h-full p-6">
              <span className="display text-5xl" style={{ color: accentFor(i) }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="display mt-6 text-xl">{item.title}</h3>
              <p className="mt-2 text-[0.94rem] leading-relaxed text-muted">{item.text}</p>
            </article>
          </FadeIn>
        ))}
      </ul>

      <FadeIn className="card mt-3 p-5 md:p-7">
        <div role="group" aria-label="Filter technologies" className="flex flex-wrap gap-2">
          {["All", ...skillGroups.map((g) => g.title)].map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={group === name}
              onClick={() => setGroup(name)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                group === name ? "bg-text text-bg" : "bg-surface-2 text-muted hover:text-text"
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        <ul className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
          {tiles.map((skill) => {
            const Icon = skill.icon;
            return (
              <li
                key={`${skill.group}-${skill.name}`}
                className="group flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-line bg-surface-solid p-2 text-center transition-all duration-300 hover:-translate-y-1 hover:border-accent"
              >
                <Icon aria-hidden="true" className="text-3xl text-muted transition-colors duration-300 group-hover:text-accent" />
                <span className="text-xs font-medium leading-tight">{skill.name}</span>
              </li>
            );
          })}
        </ul>
      </FadeIn>
    </Section>
  );
}

export default Expertise;
