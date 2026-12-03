type Project = {
  name: string;
  title: string;
  status: string;
  description: string;
  problem: string;
  solution: string;
  details?: string;
  stack?: string[];
  concept: [string, string, string];
  thumbnail?: { src: string; alt: string };
  repository?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    name: "ImageFlow", title: "DICOM & PACS Integration", status: "Design documented",
    description: "Architecture for managing, retrieving and viewing medical images.",
    problem: "Clinical imaging teams need to locate the right study and retrieve its images within a PACS workflow.",
    solution: "Design a responsive DICOM viewer with navigation across patients, studies, series and images, using role-based access and audit logging.",
    details: "Defined requirements, use cases and acceptance criteria. FHIR integration was planned.",
    stack: ["DICOM", "PACS", "REST APIs", "FHIR R4"],
    concept: ["DICOM study", "PACS", "Viewer"],
  },
  {
    name: "FHIRCore", title: "Enterprise FHIR Server", status: "Scope documented",
    description: "A FHIR R4 server design for exchanging structured clinical data.",
    problem: "Healthcare systems need consistent formats and interfaces for exchanging clinical records.",
    solution: "Expose FHIR resources over REST with validation, referential integrity, search and version history.",
    details: "The documented scope covers Patient, Practitioner, Encounter, Observation and DiagnosticReport, with API authentication and containerized deployment.",
    stack: ["FHIR R4", "Python", "FastAPI", "PostgreSQL", "Docker"],
    concept: ["Clinical app", "FHIR API", "Resources"],
  },
  {
    name: "FHIRForge", title: "HL7 v2 to FHIR Integration Engine", status: "Planned",
    description: "A proposed bridge between HL7 v2 interfaces and FHIR applications.",
    problem: "Systems that exchange HL7 v2 messages cannot directly supply FHIR consumers with the resources they expect.",
    solution: "Parse and validate incoming HL7 v2 messages, then map supported messages to FHIR resources.",
    stack: ["HL7 v2", "FHIR"],
    concept: ["HL7 v2", "Transform", "FHIR"],
  },
  {
    name: "HealthShield", title: "Secure Healthcare API Gateway", status: "Scope documented",
    description: "A gateway design focused on protecting access to healthcare APIs.",
    problem: "Healthcare services need consistent controls for access, request validation and auditing.",
    solution: "Centralize OAuth 2.0 and JWT access control, rate limiting, request validation and audit logging.",
    details: "The scope includes OWASP API Security controls and security monitoring.",
    stack: ["Python", "FastAPI", "Docker", "OAuth 2.0", "JWT"],
    concept: ["Client", "Gateway", "API"],
  },
  {
    name: "PatientResolve", title: "Master Patient Index", status: "Planned",
    description: "A patient identity project for matching records across source systems.",
    problem: "Separate systems can contain duplicate or inconsistent records for the same patient.",
    solution: "Identify potential matches and present duplicates for review and reconciliation.",
    concept: ["Records", "Match", "Review"],
  },
  {
    name: "ClinicalPulse", title: "Clinical Analytics and Monitoring", status: "Planned",
    description: "A proposed clinical data processing and monitoring project.",
    problem: "Clinical teams need a way to track trends across incoming data.",
    solution: "Process clinical data for analytics and monitoring. The dataset and metrics are to be defined.",
    concept: ["Clinical data", "Process", "Trends"],
  },
  {
    name: "Narayani Home Care", title: "Healthcare Service Management", status: "In development",
    description: "A responsive website for home-care services and appointment booking.",
    problem: "Patients need a way to request home-care services, and staff need a schedule for managing requests.",
    solution: "Provide service pages, a patient appointment request flow, staff sign-in and an appointment calendar.",
    details: "The résumé documents development of these workflows and functional testing since October 2026.",
    stack: ["React", "Vite"],
    concept: ["Services", "Booking", "Calendar"],
  },
];
