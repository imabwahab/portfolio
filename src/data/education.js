// Education and certifications. ALL entries below are PLACEHOLDERS — replace with your real details.
// Remove an entry's `url` if there is no credential link.

export const education = [
  {
    degree: "Bachelor of Science in Computer Science",
    school: "University Name",
    period: "20XX – 20XX",
    detail: "Sample entry — add your focus area, final-year project, or notable coursework.",
  },
  {
    degree: "Intermediate (Pre-Engineering / ICS)",
    school: "College Name",
    period: "20XX – 20XX",
    detail: "",
  },
];

export const certifications = [
  { name: "Certification Name", issuer: "Issuing Organisation", year: "20XX", url: "" },
  { name: "Certification Name", issuer: "Issuing Organisation", year: "20XX", url: "" },
  { name: "Certification Name", issuer: "Issuing Organisation", year: "20XX", url: "" },
];

export const hasEducation = education.length > 0 || certifications.length > 0;
