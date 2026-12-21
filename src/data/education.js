// Education and certifications. Remove a certification's `url` if there is no credential link.

export const education = [
  {
    degree: "Bachelor of Science in Computer Science",
    school: "The Islamia University of Bahawalpur, Department of Computer Science",
    period: "2023 – 2027 (expected)",
    detail: "CGPA 3.85. Final-year project: an AI pull-request reviewer built around a self-improving agent loop.",
  },
];

export const certifications = [
  {
    name: "McKinsey.org Forward Program",
    issuer: "McKinsey.org",
    year: "December 2026",
    url: "https://www.credly.com/badges/88e8a4ff-9404-4dec-8043-307d09833729",
  },
];

export const hasEducation = education.length > 0 || certifications.length > 0;
