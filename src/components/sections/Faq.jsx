import { useId, useState } from "react";
import { FiPlus } from "react-icons/fi";
import { faqs } from "../../data/social-proof.js";
import ScrollLink from "../fx/ScrollLink.jsx";
import { FadeIn, Section } from "./Section.jsx";

function FaqItem({ item, open, onToggle }) {
  const id = useId();
  return (
    <li className={`card ${open ? "is-open" : ""}`}>
      <h3>
        <button
          id={`${id}-q`}
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 p-5 text-left font-medium md:px-6"
        >
          {item.q}
          <span
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
              open ? "rotate-45 border-accent bg-accent text-[var(--on-accent)]" : "border-line-strong"
            }`}
            aria-hidden="true"
          >
            <FiPlus />
          </span>
        </button>
      </h3>
      <div id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} className="acc" inert={!open}>
        <div>
          <p className="px-5 pb-5 leading-relaxed text-muted md:px-6">{item.a}</p>
        </div>
      </div>
    </li>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <Section id="faq" label="FAQ" title="Questions, answered.">
      <div className="grid gap-3 lg:grid-cols-12">
        <FadeIn className="card flex flex-col justify-between gap-6 p-6 md:p-7 lg:col-span-4 lg:self-start">
          <p className="leading-relaxed text-muted">Can&apos;t find what you&apos;re looking for? Ask me directly — I&apos;m happy to help.</p>
          <ScrollLink to="contact" className="btn btn-accent mt-6 self-start">
            Ask a question
          </ScrollLink>
        </FadeIn>
        <FadeIn as="ul" delay={0.06} className="flex flex-col gap-2 lg:col-span-8">
          {faqs.map((item, i) => (
            <FaqItem key={item.q} item={item} open={open === i} onToggle={() => setOpen((c) => (c === i ? null : i))} />
          ))}
        </FadeIn>
      </div>
    </Section>
  );
}

export default Faq;
