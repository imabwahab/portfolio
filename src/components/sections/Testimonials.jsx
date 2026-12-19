import { hasTestimonials, testimonials } from "../../data/social-proof.js";
import { accentFor, inkFor } from "../../lib/accents.js";
import { FadeIn, Section } from "./Section.jsx";

const initials = (name) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

function Quote({ item, index }) {
  return (
    <figure className="card flex w-[min(400px,85vw)] shrink-0 flex-col !bg-surface-solid p-6 md:p-7">
      <blockquote className="flex-1 text-[1.02rem] leading-relaxed">“{item.quote}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold" style={{ background: accentFor(index), color: inkFor(index) }}>
          {initials(item.name)}
        </span>
        <span>
          <span className="block font-semibold">{item.name}</span>
          <span className="block text-sm text-muted">{item.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

function Row({ items, reverse }) {
  return (
    <div className="group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      {[0, 1].map((copy) => (
        <div
          key={copy}
          className={`flex shrink-0 gap-4 pr-4 group-hover:[animation-play-state:paused] ${
            reverse ? "animate-[marquee_70s_linear_infinite_reverse]" : "animate-[marquee_60s_linear_infinite]"
          }`}
        >
          {items.map((t, i) => (
            <Quote key={`${copy}-${i}`} item={t} index={i + (reverse ? 2 : 0)} />
          ))}
        </div>
      ))}
    </div>
  );
}

/** Two rows of quotes drifting in opposite directions; pauses on hover. */
function Testimonials() {
  if (!hasTestimonials) return null;
  const second = [...testimonials.slice(2), ...testimonials.slice(0, 2)];

  return (
    <Section id="testimonials" label="Testimonials" title="Kind words from people I've worked with." center>
      <ul className="sr-only">
        {testimonials.map((t, i) => (
          <li key={i}>
            “{t.quote}” {t.name}, {t.role}
          </li>
        ))}
      </ul>
      <FadeIn aria-hidden="true" className="flex flex-col gap-4">
        <Row items={testimonials} />
        <Row items={second} reverse />
      </FadeIn>
    </Section>
  );
}

export default Testimonials;
