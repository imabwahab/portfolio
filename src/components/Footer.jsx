import { FiArrowUp, FiArrowUpRight, FiDownload } from "react-icons/fi";
import { sections } from "../data/navigation.js";
import { contactData } from "../data/contact.js";
import { profileData } from "../data/profile.js";
import { aboutData } from "../data/about.js";
import { useLocalTime } from "../lib/hooks.js";
import ScrollLink from "./fx/ScrollLink.jsx";

function Footer() {
  const time = useLocalTime(profileData.timeZone);
  const half = Math.ceil(sections.length / 2);

  return (
    <footer className="relative z-10 mx-auto max-w-[1200px] px-4 pb-8 md:px-8">
      <div className="card grid gap-10 p-7 md:p-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="display text-4xl">
            {profileData.name}
            <span className="text-accent">.</span>
          </p>
          <p className="mt-3 max-w-sm leading-relaxed text-muted">{profileData.tagline}</p>
          <p className="mono mt-6 flex items-center gap-2 text-muted">
            <span className="status-dot" aria-hidden="true" /> {profileData.status} · {time} {profileData.timeZoneLabel}
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:col-span-7">
          <div>
            <p className="mono text-muted">Sections</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {sections.slice(0, half).map((s) => (
                <li key={s.to}>
                  <ScrollLink to={s.to} className="text-text/85 transition-colors hover:text-accent">
                    {s.name}
                  </ScrollLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mono text-muted">&nbsp;</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {sections.slice(half).map((s) => (
                <li key={s.to}>
                  <ScrollLink to={s.to} className="text-text/85 transition-colors hover:text-accent">
                    {s.name}
                  </ScrollLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mono text-muted">Elsewhere</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {contactData.socials.map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-text/85 transition-colors hover:text-accent">
                    {s.name} <FiArrowUpRight aria-hidden="true" />
                  </a>
                </li>
              ))}
              {aboutData.resumeFile ? (
                <li>
                  <a
                    href={`${import.meta.env.BASE_URL}${aboutData.resumeFile}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-text/85 transition-colors hover:text-accent"
                  >
                    Résumé <FiDownload aria-hidden="true" />
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </nav>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 px-2 text-sm text-muted">
        <p>
          © {new Date().getFullYear()} {profileData.name}. Designed &amp; built with React.
        </p>
        <ScrollLink to="top" className="inline-flex items-center gap-1.5 transition-colors hover:text-accent">
          Back to top <FiArrowUp aria-hidden="true" />
        </ScrollLink>
      </div>

      <p
        className="display wordmark mt-10 select-none whitespace-nowrap text-center text-[clamp(3rem,12.5vw,11rem)] leading-[1]"
        aria-hidden="true"
      >
        Abdul Wahab
      </p>
    </footer>
  );
}

export default Footer;
