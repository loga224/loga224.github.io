import java from "../assets/tech/java.svg";
import fhir from "../assets/tech/fhir.svg";
import backend from "../assets/backend.png";
import creator from "../assets/creator.png";
import mobile from "../assets/mobile.png";
import web from "../assets/web.png";
import python from "../assets/tech/python.svg";
import javascript from "../assets/tech/javascript.png";
import react from "../assets/tech/reactjs.png";
import postgres from "../assets/tech/postgresql.svg";
import docker from "../assets/tech/docker.png";
import git from "../assets/tech/git.png";

export const navLinks = [
  { id: "about", title: "About" },
  { id: "work", title: "Experience" },
  { id: "education", title: "Education" },
  { id: "tech", title: "Skills" },
  { id: "projects", title: "Projects" },
  { id: "certifications", title: "Certifications" },
  { id: "contact", title: "Contact" },
];

export const services = [
  { title: "Hospital IT", icon: mobile },
  { title: "Interoperability", icon: backend },
  { title: "Medical Imaging", icon: web },
  { title: "API Security", icon: creator },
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

export const technologies = [
  { name: "Java", icon: java }, { name: "FHIR", icon: fhir },
  { name: "Python", icon: python }, { name: "JavaScript", icon: javascript },
  { name: "React", icon: react }, { name: "PostgreSQL", icon: postgres },
  { name: "Docker", icon: docker }, { name: "Git", icon: git },
];

export const skills = [
  ["Healthcare interoperability", "HL7 v2, HL7 FHIR R4, clinical data exchange, OpenHIE architecture, HIE and Master Patient Index concepts"],
  ["Medical imaging and clinical workflows", "DICOM, PACS, and hands-on HMS workflows covering registration, billing, laboratory and radiology"],
  ["Development and integration", "Python, Java, JavaScript, SQL, FastAPI, RESTful APIs, JSON, XML, Git, GitHub, Postman and Docker"],
  ["API security", "API authentication, OAuth 2.0, JWT, role-based access control and audit logging"],
  ["Standards and tools of interest", "DICOMweb, RIS, HIS, EMR, EHR and LIS workflows, SNOMED CT, LOINC, ICD-10, Mirth Connect and Orthanc"],
  ["UAE healthcare ecosystem familiarity", "NABIDH (Dubai), Malaffi (Abu Dhabi), Riayati (UAE), healthcare information exchange, eClaimLink, Shafafiya, healthcare claims integration, revenue cycle management (RCM), insurance eligibility, claims validation and healthcare data privacy"],
  ["Indian healthcare ecosystem familiarity", "Ayushman Bharat Digital Mission (ABDM), ABHA, FHIR-based health data exchange, National Health Claims Exchange (NHCX) and digital health interoperability"],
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
