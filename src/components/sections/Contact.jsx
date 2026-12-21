import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FiArrowUpRight, FiSend } from "react-icons/fi";
import { contactData } from "../../data/contact.js";
import { profileData } from "../../data/profile.js";
import { sectionNumber } from "../../data/navigation.js";
import Magnetic from "../fx/Magnetic.jsx";
import { FadeIn } from "./Section.jsx";

const statusText = {
  idle: "I'll get back to you as soon as possible.",
  sending: "Sending your message…",
  success: "Message sent. Thank you! I'll be in touch soon.",
  error: "That didn't go through. Please try again, or reach me on LinkedIn.",
};

/** Big gradient call-to-action band with the contact form inside a white card. */
function Contact() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("sending");
    try {
      await emailjs.sendForm(
        contactData.form.serviceId,
        contactData.form.templateId,
        formRef.current,
        contactData.form.publicKey,
      );
      formRef.current?.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24 py-16 md:py-24">
      <FadeIn className="relative overflow-hidden rounded-[2rem] border-2 border-line-strong bg-accent p-7 text-[var(--on-accent)] md:p-12 lg:p-16">
        <div
          className="pointer-events-none absolute -bottom-40 -right-40 h-[28rem] w-[28rem] rounded-full opacity-30 [background:repeating-conic-gradient(var(--on-accent)_0_10deg,transparent_10deg_20deg)]"
          aria-hidden="true"
        />

        <div className="relative grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col lg:col-span-5">
            <p className="mono inline-flex w-max items-center gap-2 rounded-full border-2 border-[var(--on-accent)] px-3.5 py-1.5">
              No. {sectionNumber("contact")} · Contact
            </p>
            <h2 id="contact-title" className="display mt-6 text-[clamp(2.3rem,4.2vw,3.6rem)]">
              Let&apos;s make something that lasts.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed opacity-90">{contactData.description}</p>

            <p className="mt-8 inline-flex items-center gap-2 font-medium">
              <span className="status-dot !bg-[var(--on-accent)]" aria-hidden="true" />
              {profileData.status}
            </p>

            <ul className="mt-8 flex flex-wrap gap-2">
              {contactData.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--on-accent)] px-4 py-2 text-sm font-bold transition-colors hover:bg-[var(--on-accent)] hover:text-accent"
                  >
                    {social.name} <FiArrowUpRight aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="flex flex-col gap-5 self-start rounded-3xl border-2 border-line-strong bg-surface-solid p-6 text-text shadow-[var(--shadow)] md:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium">Your name</span>
                <input type="text" name="name" required autoComplete="name" placeholder="Jane Smith" className="field" />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium">Email</span>
                {/* "eemail" matches the field name in the EmailJS template */}
                <input type="email" name="eemail" required autoComplete="email" placeholder="jane@company.com" className="field" />
              </label>
            </div>
            <label className="block">
              <span className="mb-2 block text-sm font-medium">Project details</span>
              <textarea
                name="message"
                rows="6"
                required
                placeholder="The product, the role, or the problem you need solved…"
                className="field"
              />
            </label>
            <div className="flex flex-col-reverse gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <p
                role="status"
                aria-live="polite"
                className={`text-sm font-medium ${status === "error" ? "text-accent" : status === "success" ? "text-sky" : "text-muted"}`}
              >
                {statusText[status]}
              </p>
              <Magnetic>
                <button type="submit" disabled={status === "sending"} className="btn btn-accent disabled:cursor-wait disabled:opacity-70">
                  {status === "sending" ? "Sending…" : "Send message"} <FiSend aria-hidden="true" />
                </button>
              </Magnetic>
            </div>
          </form>
        </div>
      </FadeIn>
    </section>
  );
}

export default Contact;
