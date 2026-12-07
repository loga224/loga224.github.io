export const navLinks = [
  { id: "about", title: "About" },
  { id: "work", title: "Experience" },
  { id: "education", title: "Education" },
  { id: "tech", title: "Skills" },
  { id: "projects", title: "Projects" },
  { id: "ecosystem", title: "Ecosystem" },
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
      "Support Practo Insta HMS and manage user accounts, permissions and application configurations.",
      "Troubleshoot software issues, track and escalate service requests, and coordinate resolution with vendors and hospital teams.",
      "Support registration, outpatient and inpatient care, billing, laboratory and radiology workflows.",
      "Work with clinical systems and patient confidentiality practices, with exposure to DICOM/PACS, healthcare data exchange and application security.",
      "Identify opportunities for integration, workflow automation and process improvement.",
    ],
  },
  {
    title: "Junior Conversion Associate",
    companyName: "Amnet ContentSource",
    date: "Aug 2025 – Jan 2026",
    icon: "XML",
    points: [
      "Converted source documents into structured EPUB files through HTML/XML tagging, formatting and digital typesetting.",
      "Validated and proofread content, corrected markup and formatting errors, and managed a daily production target of four files.",
    ],
  },
];

export const education = {
  degree: "B.Sc. Computer Science",
  institution: "Vellore Institute of Technology (VIT)",
  date: "Sep 2021 – Jul 2025",
  details: "CGPA 7.1/10. Coursework included object-oriented programming, database management, computer networks, software engineering, and data structures and algorithms.",
};

export const skills = [
  ["Healthcare interoperability", "HL7 v2, FHIR R4, MLLP, DICOM, DICOMweb, PACS, HAPI FHIR, HIE, master patient index, IHE PIXm and PDQm subsets, SMART on FHIR scopes"],
  ["Healthcare domain knowledge", "HIS/HMS workflows, clinical data exchange, registration, laboratory integration concepts, radiology workflows, claims, prior authorization, consent, patient identity and interface troubleshooting"],
  ["Programming and development", "Python, Java, JavaScript, TypeScript, SQL, HTML and CSS"],
  ["Frameworks and databases", "FastAPI, Spring Boot, React, PostgreSQL and SQLite"],
  ["Security and integration", "REST APIs, JSON, XML, OAuth 2.0, OpenID Connect, JWT, Keycloak, role-based access control, API validation and network troubleshooting"],
  ["Tools and testing", "Git, GitHub, Postman, Orthanc, OHIF, Pytest, JUnit, Playwright, OpenAPI and Swagger"],
];

type Certification = {
  title: string;
  issuer: string;
  date: string;
  preview?: string;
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
