import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FiArrowRight, FiCreditCard, FiPieChart, FiShield } from "react-icons/fi";
import { projectData } from "../../data/projects.js";
import { useCaseStudy } from "../../lib/caseStudy.js";
import IdempotencyDemo from "../demos/IdempotencyDemo.jsx";
import GuardDemo from "../demos/GuardDemo.jsx";
import LvrDemo from "../demos/LvrDemo.jsx";
import { FadeIn, Section } from "./Section.jsx";

const demos = [
  {
    id: "billing",
    icon: FiCreditCard,
    tab: "Retry-safe billing",
    project: "RevOps · Revenue Operations Platform",
    title: "Charge once, even when the network fails.",
    text: "Payments get retried — by flaky networks, impatient double-clicks and background jobs. I built RevOps' billing intake to be idempotent: the same request key always returns the same result, so a customer is never charged twice.",
    Component: IdempotencyDemo,
  },
  {
    id: "guard",
    icon: FiShield,
    tab: "Multi-tenant access",
    project: "Flair Dialer",
    title: "One company must never see another's data.",
    text: "On Flair Dialer I closed cross-tenant access gaps across the Calls, Secret Shopper and Emails services by replacing scattered role checks with one shared guard that fails closed.",
    Component: GuardDemo,
  },
  {
    id: "lvr",
    icon: FiPieChart,
    tab: "Equity maths",
    project: "MapMyMoney",
    title: "Real-time numbers people make decisions with.",
    text: "MapMyMoney shows New Zealanders their property equity live from their bank data. This is a tiny version of the loan-to-value and usable-equity calculation behind its dashboard.",
    Component: LvrDemo,
  },
];

/** Signature section: interactive demos of real problems solved in production. */
function Demos() {
  const [active, setActive] = useState(demos[0].id);
  const { open } = useCaseStudy();
  const demo = demos.find((d) => d.id === active);
  const projectIndex = projectData.findIndex((p) => p.name === demo.project);

  return (
    <Section
      id="demos"
      label="Live demos"
      title="Don't take my word for it — try it."
      aside="Small, working versions of problems I've solved in production. Click around; nothing here is a screenshot."
    >
      <FadeIn>
        <div role="tablist" aria-label="Demos" className="flex flex-wrap gap-2">
          {demos.map((d) => {
            const Icon = d.icon;
            const selected = d.id === active;
            return (
              <button
                key={d.id}
                id={`tab-${d.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`panel-${d.id}`}
                onClick={() => setActive(d.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors ${
                  selected ? "border-text bg-text text-bg" : "border-line-strong bg-surface text-muted hover:text-text"
                }`}
              >
                <Icon aria-hidden="true" />
                {d.tab}
              </button>
            );
          })}
        </div>

        <div className="card mt-4 !bg-surface p-5 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={demo.id}
              id={`panel-${demo.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${demo.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="grid gap-8 lg:grid-cols-12 lg:gap-10"
            >
              <div className="lg:col-span-4">
                <p className="mono text-muted">From {demo.project.split(" · ")[0]}</p>
                <h3 className="display mt-3 text-2xl md:text-3xl">{demo.title}</h3>
                <p className="mt-4 leading-relaxed text-muted">{demo.text}</p>
                {projectIndex >= 0 ? (
                  <button
                    type="button"
                    onClick={() => open(projectIndex)}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold transition-colors hover:text-accent"
                  >
                    Read the case study <FiArrowRight aria-hidden="true" />
                  </button>
                ) : null}
              </div>
              <div className="min-w-0 lg:col-span-8">
                <demo.Component />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </FadeIn>
    </Section>
  );
}

export default Demos;
