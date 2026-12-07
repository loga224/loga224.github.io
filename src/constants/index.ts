export const navLinks = [
  { id: "about", title: "About" },
  { id: "projects", title: "Projects" },
  { id: "tech", title: "Technologies" },
  { id: "work", title: "Experience" },
  { id: "certifications", title: "Certifications" },
  { id: "contact", title: "Contact" },
];

export const experiences = [
  {
    title: "IT Executive",
    companyName: "Sri Narayani Hospital & Research Centre",
    date: "Jan 2026 – Present",
    icon: "IT",
    points: [
      "Support Practo Insta HMS, including user access, permissions and application configuration.",
      "Troubleshoot and escalate application issues with hospital teams and vendors.",
      "Support registration, inpatient and outpatient care, billing, laboratory and radiology workflows.",
    ],
  },
  {
    title: "Junior Conversion Associate",
    companyName: "Amnet ContentSource",
    date: "Aug 2025 – Jan 2026",
    icon: "XML",
    points: [
      "Converted source documents into structured EPUB files using HTML/XML tagging and digital typesetting.",
      "Proofread content and corrected markup and formatting errors.",
    ],
  },
];

export const education = {
  degree: "B.Sc. Computer Science",
  institution: "Vellore Institute of Technology (VIT)",
  date: "Sep 2021 – Jul 2025",
};

type Certification = {
  title: string;
  issuer: string;
  date: string;
  verification?: string;
};

export const certifications: Certification[] = [
  { title: "FHIR Fundamentals", issuer: "Medblocks", date: "Dec 1, 2026" },
  { title: "Overview of OpenHIE Architecture Components", issuer: "OpenHIE Academy", date: "Dec 1, 2026" },
  { title: "Introduction to HIE (v2)", issuer: "OpenHIE Academy", date: "Nov 30, 2026" },
  { title: "Introduction to Health Data Standards", issuer: "OpenHIE Academy", date: "Nov 30, 2026" },
  { title: "Interoperability", issuer: "OpenHIE Academy", date: "Nov 30, 2026" },
  { title: "Web and Mobile Testing with Selenium", issuer: "University of Minnesota via Coursera", date: "Mar 2023", verification: "https://www.coursera.org/verify/6ZFU7UHGK9A3" },
];
