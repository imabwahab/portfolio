import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import "./App.css";
import { navLinks, sections } from "./data/navigation.js";
import { CaseStudyContext } from "./lib/caseStudy.js";
import { useActiveSection } from "./lib/hooks.js";
import { startSmoothScroll } from "./lib/smoothScroll.js";
import CaseStudy from "./components/CaseStudy.jsx";
import CommandPalette from "./components/CommandPalette.jsx";
import Footer from "./components/Footer.jsx";
import Nav from "./components/Nav.jsx";
import CursorTrail from "./components/fx/CursorTrail.jsx";
import { SHOW_CURSOR_TRAIL } from "./data/effects.js";
import PaletteSwitcher from "./components/PaletteSwitcher.jsx";
import { SHOW_PALETTE_SWITCHER } from "./data/palettes.js";
import SectionRail from "./components/SectionRail.jsx";
import Hero from "./components/sections/Hero.jsx";
import About from "./components/sections/About.jsx";
import Services from "./components/sections/Services.jsx";
import Work from "./components/sections/Work.jsx";
import Process from "./components/sections/Process.jsx";
import Experience from "./components/sections/Experience.jsx";
import Education from "./components/sections/Education.jsx";
import Expertise from "./components/sections/Expertise.jsx";
import OpenSource from "./components/sections/OpenSource.jsx";
import Testimonials from "./components/sections/Testimonials.jsx";
import Blog from "./components/sections/Blog.jsx";
import Faq from "./components/sections/Faq.jsx";
import Contact from "./components/sections/Contact.jsx";
import Demos from "./components/sections/Demos.jsx";

const sectionIds = sections.map((s) => s.to);

/** Cards get a local spotlight position that follows the pointer. */
function usePointerLight() {
  useEffect(() => {
    const onMove = (event) => {
      const card = event.target.closest?.(".card");
      if (card) {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        card.style.setProperty("--my", `${event.clientY - rect.top}px`);
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
}

function App() {
  const active = useActiveSection(sectionIds);
  const [caseIndex, setCaseIndex] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useEffect(() => startSmoothScroll(), []);
  usePointerLight();

  // Ctrl/⌘ + K toggles the command palette.
  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openCase = useCallback((index) => setCaseIndex(index), []);
  const caseContext = useMemo(() => ({ open: openCase }), [openCase]);

  return (
    <CaseStudyContext.Provider value={caseContext}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="stripe" aria-hidden="true" />
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[65] h-1 origin-left bg-accent"
        style={{ scaleX: progress }}
      />
      <Nav links={navLinks} allLinks={sections} active={active} onOpenPalette={() => setPaletteOpen(true)} />
      <SectionRail sections={sections} active={active} />

      <main id="main" className="relative z-10 mx-auto max-w-[1200px] px-4 md:px-8">
        <Hero />
        <Demos />
        <Work />
        <About />
        <Experience />
        <Services />
        <Process />
        <Expertise />
        <Education />
        <OpenSource />
        <Testimonials />
        <Blog />
        <Faq />
        <Contact />
      </main>

      <Footer />

      {SHOW_PALETTE_SWITCHER ? <PaletteSwitcher /> : null}
      {SHOW_CURSOR_TRAIL ? <CursorTrail /> : null}
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      <AnimatePresence>
        {caseIndex !== null ? (
          <CaseStudy key="case-study" index={caseIndex} onNavigate={setCaseIndex} onClose={() => setCaseIndex(null)} />
        ) : null}
      </AnimatePresence>
    </CaseStudyContext.Provider>
  );
}

export default App;
