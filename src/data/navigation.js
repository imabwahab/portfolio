import { hasEducation } from "./education.js";
import { hasTestimonials, publishedPosts } from "./social-proof.js";

// Every section, in page order. `primary` ones also appear in the top bar.
export const sections = [
  { name: "Work", to: "work", primary: true },
  { name: "About", to: "about", primary: true },
  { name: "Experience", to: "experience", primary: true },
  { name: "Services", to: "services" },
  { name: "Process", to: "process" },
  { name: "Skills", to: "skills" },
  ...(hasEducation ? [{ name: "Education", to: "education" }] : []),
  { name: "Open source", to: "open-source" },
  ...(hasTestimonials ? [{ name: "Testimonials", to: "testimonials" }] : []),
  ...(publishedPosts.length ? [{ name: "Writing", to: "blog", primary: true }] : []),
  { name: "FAQ", to: "faq" },
  { name: "Contact", to: "contact" },
];

export const navLinks = sections.filter((s) => s.primary);

/** Two-digit section number by id, e.g. "03". */
export const sectionNumber = (id) => String(sections.findIndex((s) => s.to === id) + 1).padStart(2, "0");
