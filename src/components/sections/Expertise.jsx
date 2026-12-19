import { useRef, useState } from "react";
import { layers, useRequestCycle } from "../../lib/skillStack.js";
import { accentFor } from "../../lib/accents.js";
import { LayerArt } from "../skills/StackArt.jsx";
import { ToolChip, UsageLine } from "../skills/ToolChips.jsx";
import { FadeIn, Section } from "./Section.jsx";

/*
 * Skills: four cards (one per layer of an app) with live pictures, then one
 * slow-scrolling band of tools per layer, alternating direction. Hovering a
 * band pauses it, and picking a tool says where I used it.
 */

const speeds = ["55s", "45s", "40s", "50s"];

function Band({ layer, index, active, onPick }) {
  const reverse = index % 2 === 1;
  return (
    <div style={{ "--layer": accentFor(index) }} className="flex items-center gap-4">
      <span className="mono hidden w-24 shrink-0 sm:block">{layer.tag}</span>
      <div className="group flex min-w-0 flex-1 overflow-hidden py-1 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 ? true : undefined}
            className="flex shrink-0 gap-2 pr-2 group-hover:[animation-play-state:paused]"
            style={{ animation: `marquee ${speeds[index]} linear infinite${reverse ? " reverse" : ""}` }}
          >
            {/* Repeat the tools so each copy is wider than the band */}
            {[...layer.skills, ...layer.skills].map((skill, i) => (
              <li key={`${skill.name}-${i}`}>
                <ToolChip skill={skill} picked={skill.name === active} onPick={onPick} hidden={copy === 1 || i >= layer.skills.length} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

function Expertise() {
  const ref = useRef(null);
  const cycle = useRequestCycle(ref);
  const [active, setActive] = useState(null);
  const allSkills = layers.flatMap((layer) => layer.skills);

  return (
    <Section
      id="skills"
      label="Skills"
      title="End-to-end, from interface to infrastructure."
      aside="Every layer of a real app, what I care about at each one, and the tools I use there."
    >
      <ul ref={ref} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {layers.map((layer, i) => {
          const lit = cycle.active === i;
          return (
            <FadeIn as="li" key={layer.title} delay={i * 0.06}>
              <article
                style={{ "--layer": accentFor(i) }}
                className={`card flex h-full flex-col p-5 transition-[transform,box-shadow,border-color] duration-300 ${
                  lit ? "-translate-x-[3px] -translate-y-[3px] !border-[var(--layer)] shadow-[4px_4px_0_0_var(--layer)]" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="display text-4xl" style={{ color: "var(--layer)" }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="chip chip-muted !text-[0.65rem] uppercase tracking-wider">{layer.tag}</span>
                </div>
                <h3 className="display mt-4 text-xl">{layer.headline}</h3>
                <p className="mb-5 mt-2 text-[0.92rem] leading-relaxed text-muted">{layer.text}</p>
                <div className="mt-auto">
                  <LayerArt index={i} t={cycle.t} order={cycle.order} />
                </div>
              </article>
            </FadeIn>
          );
        })}
      </ul>

      <FadeIn className="card mt-3 p-5 md:p-7" onPointerLeave={() => setActive(null)}>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
          <p className="mono">The tools</p>
          <p className="text-sm text-muted">Hover to pause. Pick a tool to see where I used it.</p>
        </div>
        <div className="mt-6 space-y-3">
          {layers.map((layer, i) => (
            <Band key={layer.title} layer={layer} index={i} active={active} onPick={setActive} />
          ))}
        </div>
        <UsageLine
          skills={allSkills}
          active={active}
          placeholder="Interface, server, database and cloud, one band each."
          className="mt-6 min-h-[2.5rem] border-t-2 border-dashed border-line pt-4 md:min-h-[1.25rem]"
        />
      </FadeIn>
    </Section>
  );
}

export default Expertise;
