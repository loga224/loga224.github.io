export const projectCategories = [
  "HL7 & FHIR", "DICOM & PACS", "Healthcare Information Exchange", "Healthcare Security",
  "Patient Identity", "Claims & Insurance", "Monitoring & Analytics",
] as const;

export type ProjectCategory = typeof projectCategories[number];

type Project = {
  name: string;
  title: string;
  cardTitle: string;
  summary: string;
  highlights: string[];
  version: string;
  categories: ProjectCategory[];
  description: string;
  problem: string;
  architecture: string;
  capabilities: string[];
  stack: string[];
  evidence: string;
  limitation: string;
  documentation: { architecture: string; tests: string; limitations: string; benchmark?: string };
  screenshots: { source: string; alt: string }[];
};

export const projects: Project[] = [
  {
    name: "FHIRForge",
    title: "HL7 v2 to FHIR Integration Engine",
    cardTitle: "HL7 v2 to FHIR Integration Engine",
    summary: "Validate HL7 v2 messages and route transformed FHIR R4 Bundles.",
    highlights: ["HL7 v2", "FHIR R4", "MLLP", "FastAPI", "React"],
    version: "v1.0.0",
    categories: [projectCategories[0]],
    description: "Receives HL7 v2 through HTTP, file upload and MLLP, validates supported messages and delivers mapped FHIR R4 Bundles.",
    problem: "Legacy interfaces send messages that FHIR applications cannot consume directly.",
    architecture: "HL7 intake → profile validation → FHIR mapping → SQLite audit and delivery queue.",
    capabilities: ["ADT, ORM and ORU","MLLP and ACKs","Patient identifier scoping","FHIR validation","Routing and retries","Transaction monitoring"],
    stack: ["Python","FastAPI","React","TypeScript","SQLite","HL7 v2","FHIR R4","MLLP"],
    evidence: "106 automated tests passed. Six representative Bundles passed base R4 validation with 27 warnings.",
    limitation: "Supported HL7 profiles and FHIR mappings are bounded.",
    documentation: {"architecture":"README.md#architecture","tests":"TEST_REPORT.md","limitations":"docs/LIMITATIONS.md"},
    screenshots: [{"source":"docs/screenshots/01-overview.png","alt":"Operations overview"},{"source":"docs/screenshots/05-fhir-transformation-workbench.png","alt":"FHIR transformation workbench"}],
  },
  {
    name: "FHIRCore",
    title: "Enterprise FHIR R4 Server",
    cardTitle: "Enterprise FHIR Server",
    summary: "Manage, search and validate clinical resources with a HAPI FHIR server.",
    highlights: ["FHIR R4", "HAPI FHIR", "Java 21", "Spring Boot", "PostgreSQL"],
    version: "v1.0.0",
    categories: [projectCategories[0]],
    description: "HAPI FHIR server for clinical resource management, REST search, Bundles, validation, version history and role-based access.",
    problem: "Clinical apps need a consistent repository for structured records.",
    architecture: "React console → Spring Boot and HAPI FHIR → PostgreSQL resource storage.",
    capabilities: ["FHIR CRUD and search","Transaction and batch Bundles","Version history","Local terminology","Patient timelines","FHIRForge replay"],
    stack: ["Java 21","Spring Boot","HAPI FHIR","PostgreSQL","React","TypeScript","FHIR R4"],
    evidence: "4 JUnit tests, 11 live REST scenarios and 4 Chromium scenarios passed. Four FHIRForge workflows persisted and replayed over HTTP.",
    limitation: "Local terminology coverage is limited to the documented subset.",
    documentation: {"architecture":"docs/ARCHITECTURE.md","tests":"README.md","limitations":"docs/LIMITATIONS.md"},
    screenshots: [{"source":"docs/screenshots/console-overview.png","alt":"FHIR console overview"},{"source":"docs/screenshots/patient-registry-mobile.png","alt":"Mobile patient registry"}],
  },
  {
    name: "ImageFlow",
    title: "DICOM & PACS Integration Platform",
    cardTitle: "DICOM & PACS Integration",
    summary: "Ingest synthetic imaging studies, reconcile orders and view images in OHIF.",
    highlights: ["DICOM", "Orthanc", "OHIF", "FHIR R4", "Spring Boot"],
    version: "v1.0.0",
    categories: [projectCategories[1], projectCategories[0]],
    description: "Demonstrates DICOM ingestion, PACS communication, secure OHIF viewing and FHIR exchange for synthetic imaging studies.",
    problem: "Imaging teams need to match studies to orders and check that expected images arrived.",
    architecture: "Python modality simulator → Orthanc → Spring Boot and PostgreSQL → authorized OHIF viewing and FHIR export.",
    capabilities: ["Synthetic CT, MR and radiography","DICOM C-ECHO and C-STORE","Study reconciliation","Authorized viewing","Role-based access","FHIR imaging exports"],
    stack: ["Java 21","Spring Boot","PostgreSQL","Python","React","TypeScript","Orthanc","OHIF","DICOM","DICOMweb","FHIR R4"],
    evidence: "188 automated tests passed, including six simulator tests against Orthanc.",
    limitation: "Synthetic studies support a non-clinical imaging demonstration.",
    documentation: {"architecture":"README.md#architecture","tests":"README.md","limitations":"README.md#known-limitations"},
    screenshots: [{"source":"docs/screenshots/06-viewer-ct.png","alt":"OHIF viewer showing a synthetic CT study"},{"source":"docs/screenshots/09-reconciliation.png","alt":"Imaging reconciliation queue"}],
  },
  {
    name: "GulfConnect",
    title: "Healthcare Information Exchange Gateway",
    cardTitle: "Healthcare Information Exchange Gateway",
    summary: "Exchange FHIR records across fictional facilities with consent and identity checks.",
    highlights: ["FHIR R4", "FastAPI", "React", "TypeScript", "SQLite"],
    version: "v1.0.0",
    categories: [projectCategories[2], projectCategories[0], projectCategories[4]],
    description: "UAE-focused demonstration of cross-facility FHIR exchange, patient identity linking, consent and authenticated delivery.",
    problem: "Fictional facilities need to exchange records while honoring consent and reconciling identifiers.",
    architecture: "Facility client → FastAPI authentication and consent → FHIR validation and SQLite exchange store → delivery receipt.",
    capabilities: ["FHIR Bundle exchange","Cross-facility identity","Consent revocation","Facility authentication","Delivery receipts","Regional simulators"],
    stack: ["Python","FastAPI","React","TypeScript","SQLite","FHIR R4","REST APIs"],
    evidence: "26 pytest cases and two Playwright scenarios. Verified intake of ADT, ORM and ORU collection Bundles from FHIRForge.",
    limitation: "NABIDH-, Malaffi- and Riayati-inspired simulators are unofficial demonstrations. Live UAE network connectivity and certification are outside scope.",
    documentation: {"architecture":"docs/ARCHITECTURE.md","tests":"README.md#verified-results","limitations":"docs/LIMITATIONS.md"},
    screenshots: [{"source":"docs/screenshots/01-overview.png","alt":"HIE overview"},{"source":"docs/screenshots/09-regional-simulators.png","alt":"Regional HIE simulator controls"}],
  },
  {
    name: "ClaimBridge",
    title: "Healthcare Claims Integration Engine",
    cardTitle: "Healthcare Claims Integration Engine",
    summary: "Simulate eligibility, claims adjudication, denial correction and settlement.",
    highlights: ["FHIR R4", "FastAPI", "React", "JSON", "XML"],
    version: "v1.0.0",
    categories: [projectCategories[5], projectCategories[0]],
    description: "Demonstrates eligibility, prior authorization, claims adjudication, denial correction, remittance and simulated settlement.",
    problem: "Providers and payers need traceable submissions, decisions and payment reconciliation.",
    architecture: "React console → FastAPI workflows → deterministic adjudication and SQLite ledger → simulated exchange and FHIR export.",
    capabilities: ["Eligibility","Prior authorization","Electronic claims","Adjudication","Denial correction","Remittance and settlement","Exact AED calculations","FHIR exports"],
    stack: ["Python","FastAPI","React","TypeScript","SQLite","FHIR R4","JSON","XML"],
    evidence: "41 backend and seven Chromium tests passed. A 1,000-claim synthetic workload reconciled the ledger exactly at 5.49 claims/sec.",
    limitation: "Payer exchanges and settlement are simulated. Official regional schemas and live connectivity are outside scope.",
    documentation: {"architecture":"README.md","tests":"TEST_REPORT.md","limitations":"docs/LIMITATIONS.md","benchmark":"PERFORMANCE_REPORT.md"},
    screenshots: [{"source":"docs/screenshots/desktop.png","alt":"Claims dashboard"},{"source":"docs/screenshots/adjudication.png","alt":"Claim adjudication workflow"}],
  },
  {
    name: "PatientResolve",
    title: "Enterprise Master Patient Index",
    cardTitle: "Enterprise Master Patient Index",
    summary: "Match patient records, explain duplicates and review enterprise identity merges.",
    highlights: ["FHIR R4", "IHE", "RapidFuzz", "FastAPI", "SQLite"],
    version: "v1.1.0",
    categories: [projectCategories[4], projectCategories[0]],
    description: "Matches synthetic demographic records, reviews duplicates, reconciles facility identifiers and manages guarded merges.",
    problem: "Separate identifiers and inconsistent demographics can lead to duplicate patient records.",
    architecture: "Facility records → deterministic and fuzzy matching → review queue → enterprise record with merge history.",
    capabilities: ["Explainable scoring","Duplicate reconciliation","Enterprise identity","Golden records","Guarded merge and unmerge","FHIR Patient matching","PIXm and PDQm subsets"],
    stack: ["Python","FastAPI","React","TypeScript","SQLite","RapidFuzz","FHIR R4","HL7 v2","IHE"],
    evidence: "99.51% candidate precision and 92.11% F1 in the reported 5,000-record synthetic evaluation. Clinical validation is outside the evaluation scope.",
    limitation: "IHE transactions are documented subsets. Matching thresholds were evaluated on synthetic demographics.",
    documentation: {"architecture":"ARCHITECTURE.md","tests":"MATCHING_EVALUATION_REPORT.md","limitations":"docs/LIMITATIONS.md"},
    screenshots: [{"source":"docs/screenshots/overview.png","alt":"Patient identity overview"},{"source":"docs/screenshots/reconciliation.png","alt":"Duplicate reconciliation workspace"}],
  },
  {
    name: "HealthShield",
    title: "Secure Healthcare API Gateway",
    cardTitle: "Secure Healthcare API Gateway",
    summary: "Control read-only FHIR access with role and scope checks.",
    highlights: ["OAuth 2.0", "OIDC", "Keycloak", "SMART on FHIR", "FastAPI"],
    version: "v1.0.0",
    categories: [projectCategories[3], projectCategories[0]],
    description: "Authorizes read-only FHIR access using OAuth 2.0, OpenID Connect, JWT validation, roles and a documented SMART scope subset.",
    problem: "FHIR endpoints need consistent access policies, request quotas and audit records.",
    architecture: "Keycloak sign-in → FastAPI token, role and scope checks → read-only forwarding to a fixture or FHIRCore.",
    capabilities: ["Authorization Code with PKCE","Keycloak and JWT validation","SMART scope checks","Rate limiting","Audit logging","FHIRCore connectivity"],
    stack: ["Python","FastAPI","React","TypeScript","Keycloak","OAuth 2.0","OIDC","JWT","SMART on FHIR"],
    evidence: "The repository documents authorization and quota checks and authenticated requests to a running FHIRCore instance.",
    limitation: "Single-worker local gateway with read-only forwarding and bounded SMART scope support.",
    documentation: {"architecture":"docs/ARCHITECTURE.md","tests":"docs/SECURITY_TESTING.md","limitations":"docs/LIMITATIONS.md"},
    screenshots: [{"source":"docs/screenshots/overview.png","alt":"API gateway overview"},{"source":"docs/screenshots/patient-request.png","alt":"Patient-scoped FHIR request"}],
  },
  {
    name: "ClinicalPulse",
    title: "Real-Time Healthcare Integration Analytics & Monitoring",
    cardTitle: "Healthcare Integration Monitoring",
    summary: "Track interface health, investigate incidents and monitor live transaction activity.",
    highlights: ["HL7 v2", "FHIR R4", "DICOM", "FastAPI", "SSE"],
    version: "v1.1.1",
    categories: [projectCategories[6], projectCategories[0], projectCategories[1]],
    description: "Tracks interface health, transactions, incidents and performance with live updates and review-gated synthetic retries.",
    problem: "Interface teams need a shared view of outages, transaction timing and correlation across protocols.",
    architecture: "Health probes and scoped intake → FastAPI and SQLite → alert evaluation → SSE dashboard.",
    capabilities: ["Interface availability","Transaction dashboard","HL7, FHIR and DICOM monitoring","Correlation tracing","Alerts and incidents","Performance analytics","Review-gated synthetic retries"],
    stack: ["Python","FastAPI","React","TypeScript","SQLite","SSE","Prometheus-compatible metrics","HL7 v2","FHIR R4","DICOM"],
    evidence: "24 automated backend and browser tests passed. The sequential 10,000-event synthetic benchmark measured 213.28 events/sec and 7.03 ms p95 ingestion latency.",
    limitation: "Connector coverage varies. ImageFlow denied the calling AE. A separate authorized Orthanc fixture passed C-ECHO.",
    documentation: {"architecture":"ARCHITECTURE.md","tests":"TEST_REPORT.md","limitations":"docs/LIMITATIONS.md","benchmark":"PERFORMANCE_REPORT.md"},
    screenshots: [{"source":"docs/screenshots/overview.png","alt":"Integration monitoring overview"},{"source":"docs/screenshots/incident.png","alt":"Incident investigation workspace"}],
  },
];

export const additionalProjects = [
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
