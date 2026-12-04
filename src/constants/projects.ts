export const projectCategories = [
  "Healthcare Interoperability", "Healthcare Imaging", "Healthcare Security",
  "UAE Healthcare", "Insurance & Claims", "Healthcare Analytics",
] as const;

type ProjectCategory = typeof projectCategories[number];

type Project = {
  name: string;
  title: string;
  description: string;
  categories?: ProjectCategory[];
  featured?: boolean;
  intendedStack?: boolean;
  problem?: string;
  solution?: string;
  details?: string;
  stack?: string[];
  concept: [string, string, string];
  thumbnail?: { src: string; alt: string };
  repository?: string;
  demo?: string;
};

export const projects: Project[] = [
  {
    name: "GulfConnect", title: "Healthcare Information Exchange Gateway",
    categories: ["Healthcare Interoperability", "UAE Healthcare"],
    featured: true,
    intendedStack: true,
    description: "A gateway concept for exchanging standardized clinical data across healthcare systems, informed by NABIDH, Malaffi and Riayati.",
    problem: "Clinical systems need to exchange, validate and reconcile data from different message formats and patient identifiers.",
    solution: "The design covers HL7 v2 to FHIR transformation, FHIR R4 exchange, patient matching, clinical validation and configurable HIE adapters.",
    details: "The design also covers API authentication, consent management, transaction monitoring, audit logging, error handling and message reprocessing. Intended for UAE and international HIE use cases, with synthetic clinical records and simulated external adapters.",
    stack: ["Python", "FastAPI", "FHIR R4", "HL7 v2", "PostgreSQL", "REST APIs", "Docker", "JSON", "XML", "JWT"],
    concept: ["HL7 message", "HIE gateway", "FHIR resource"],
  },
  {
    name: "ClaimBridge", title: "Healthcare Claims Integration Engine",
    categories: ["Healthcare Interoperability", "UAE Healthcare", "Insurance & Claims"],
    featured: true,
    intendedStack: true,
    description: "A claims integration concept for provider-to-payer exchange, informed by eClaimLink and Shafafiya.",
    problem: "Healthcare providers and payers need to validate claims and track submissions through approval or rejection.",
    solution: "The design covers eligibility, claim creation and validation, configurable XML/JSON transformations and FHIR Claim, ClaimResponse, Coverage and ExplanationOfBenefit resources.",
    details: "Intended for UAE providers, payers, healthcare technology vendors and RCM teams. The design uses synthetic claims and simulated submissions and covers rejection handling, status tracking, audit logs and a monitoring dashboard.",
    stack: ["Python", "FastAPI", "FHIR R4", "PostgreSQL", "XML", "JSON", "REST APIs", "Docker", "JWT"],
    concept: ["Eligibility", "Validate claim", "Payer simulation"],
  },
  {
    name: "ImageFlow", title: "DICOM & PACS Integration",
    categories: ["Healthcare Imaging", "Healthcare Interoperability"],
    description: "Architecture for managing, retrieving and viewing medical images.",
    problem: "Clinical imaging teams need to locate the right study and retrieve its images within a PACS workflow.",
    solution: "Design a responsive DICOM viewer with navigation across patients, studies, series and images, using role-based access and audit logging.",
    details: "Defined requirements, use cases and acceptance criteria. The design also covers FHIR integration.",
    stack: ["DICOM", "PACS", "REST APIs", "FHIR R4"],
    concept: ["DICOM study", "PACS", "Viewer"],
  },
  {
    name: "FHIRCore", title: "Enterprise FHIR Server",
    categories: ["Healthcare Interoperability"],
    description: "A FHIR R4 server for exchanging structured clinical data.",
    problem: "Healthcare systems need consistent formats and interfaces for exchanging clinical records.",
    solution: "Expose FHIR resources over REST with validation, referential integrity, search and version history.",
    details: "The server covers Patient, Practitioner, Encounter, Observation and DiagnosticReport, with API authentication and containerized deployment.",
    stack: ["FHIR R4", "Python", "FastAPI", "PostgreSQL", "Docker"],
    concept: ["Clinical app", "FHIR API", "Resources"],
  },
  {
    name: "FHIRForge", title: "HL7 v2 to FHIR Integration Engine",
    categories: ["Healthcare Interoperability"],
    description: "An integration engine that bridges HL7 v2 interfaces and FHIR applications.",
    problem: "Systems that exchange HL7 v2 messages cannot directly supply FHIR consumers with the resources they expect.",
    solution: "Parse and validate incoming HL7 v2 messages, then map supported messages to FHIR resources.",
    stack: ["HL7 v2", "FHIR"],
    concept: ["HL7 v2", "Transform", "FHIR"],
  },
  {
    name: "HealthShield", title: "Secure Healthcare API Gateway",
    categories: ["Healthcare Security"],
    description: "An API gateway that protects access to healthcare services.",
    problem: "Healthcare services need consistent controls for access, request validation and auditing.",
    solution: "Centralize OAuth 2.0 and JWT access control, rate limiting, request validation and audit logging.",
    details: "The project covers OWASP API Security controls and security monitoring.",
    stack: ["Python", "FastAPI", "Docker", "OAuth 2.0", "JWT"],
    concept: ["Client", "Gateway", "API"],
  },
  {
    name: "PatientResolve", title: "Master Patient Index",
    categories: ["Healthcare Interoperability"],
    description: "A patient identity project for matching records across source systems.",
    problem: "Separate systems can contain duplicate or inconsistent records for the same patient.",
    solution: "Identify potential matches and present duplicates for review and reconciliation.",
    concept: ["Records", "Match", "Review"],
  },
  {
    name: "ClinicalPulse", title: "Real-Time Healthcare Analytics",
    categories: ["Healthcare Analytics"],
    description: "A project for processing clinical data and monitoring trends.",
    problem: "Clinical teams need a way to track trends across incoming data.",
    solution: "Process clinical data for analytics and monitoring.",
    concept: ["Clinical data", "Process", "Trends"],
  },
  {
    name: "Narayani Home Care", title: "Healthcare Service Management",
    description: "A responsive website for home-care services and appointment booking.",
    problem: "Patients need a way to request home-care services, and staff need a schedule for managing requests.",
    solution: "Provide service pages, a patient appointment request flow, staff sign-in and an appointment calendar.",
    details: "The resume documents development of these workflows and functional testing since October 2026.",
    stack: ["React", "Vite"],
    concept: ["Services", "Booking", "Calendar"],
  },
  {
    name: "ZeroHour", title: "Incident Recovery Simulation",
    description: "Compares service recovery strategies on reproducible simulated incidents.",
    problem: "Recovery strategies trade off speed against the risk of restarting services before their dependencies are ready.",
    solution: "Use a Flagsmith A/B experiment and a discrete-event simulator to compare aggressive and conservative recovery strategies.",
    stack: ["TypeScript", "Flagsmith"],
    concept: ["Simulated incident", "Recovery strategy", "Results"],
    repository: "https://github.com/loga224/ZeroHour",
    demo: "https://zerohour-ochre.vercel.app",
  },
  {
    name: "NexusFlow", title: "API Integration Tool",
    description: "A tool for integrating with APIs.",
    concept: ["Source API", "Integration", "Target API"],
    repository: "https://github.com/loga224/nexusflow",
  },
  {
    name: "JSON Dataset API", title: "Dynamic JSON Storage and Querying",
    description: "A REST API for storing and querying dynamic JSON datasets.",
    problem: "Applications need to work with JSON objects whose fields vary between datasets.",
    solution: "Provide a REST interface for storing and querying records across dynamic datasets.",
    stack: ["Java", "REST APIs", "Docker"],
    concept: ["JSON records", "Dataset API", "Query results"],
    repository: "https://github.com/loga224/json-dataset-api",
  },
];
