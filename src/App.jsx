import { memo, useEffect, useState } from "react";
import { motion, useScroll } from "motion/react";
import "./App.css";
import { navLinks, sections } from "./data/navigation.js";
import { useActiveSection } from "./lib/hooks.js";
import CommandPalette from "./components/CommandPalette.jsx";
import Footer from "./components/Footer.jsx";
import Nav from "./components/Nav.jsx";
import CursorTrail from "./components/fx/CursorTrail.jsx";
import { SHOW_CURSOR_TRAIL } from "./data/effects.js";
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

const sectionIds = sections.map((s) => s.to);

/**
 * The page content. Memoized so that state changes in App (active section while
 * scrolling, command palette open/close) don't re-render every section.
 */
const Page = memo(function Page() {
  return (
    <>
      <main id="main" className="relative z-10 mx-auto max-w-[1200px] px-4 md:px-8">
        <Hero />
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
    </>
  );
});

function App() {
  const active = useActiveSection(sectionIds);
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Tied straight to scroll position (no spring), so it runs without per-frame JS.
  const { scrollYProgress } = useScroll();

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

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="stripe" aria-hidden="true" />
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[65] h-1 origin-left bg-accent"
        style={{ scaleX: scrollYProgress }}
      />
      <Nav links={navLinks} allLinks={sections} active={active} onOpenPalette={() => setPaletteOpen(true)} />
      <SectionRail sections={sections} active={active} />

      <Page />

      {SHOW_CURSOR_TRAIL ? <CursorTrail /> : null}
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </>
  );
}

export default App;
