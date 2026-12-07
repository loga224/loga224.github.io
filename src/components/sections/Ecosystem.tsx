import { SectionWrapper } from "../../hoc";

const verified = [
  ["FHIRForge", "FHIRCore", "FHIR export persisted and replayed over HTTP"],
  ["FHIRForge", "GulfConnect", "ADT, ORM and ORU collection Bundle intake"],
  ["FHIRForge", "PatientResolve", "Released synthetic Patient imported and queried"],
  ["HealthShield", "FHIRCore", "Authenticated read-only FHIR requests"],
  ["FHIRForge · FHIRCore · HealthShield", "ClinicalPulse", "Transformation activity, authenticated capability discovery and gateway readiness, respectively"],
  ["GulfConnect · ClaimBridge · PatientResolve", "ClinicalPulse", "Documented HTTP connectivity checks across isolated synthetic instances"],
];

const conceptual = [
  ["ImageFlow", "FHIRCore", "Imaging exports and a FHIR repository are complementary"],
  ["PatientResolve", "GulfConnect", "Enterprise identifiers could inform cross-facility identity linking"],
  ["ClaimBridge", "GulfConnect", "Payer workflows and clinical exchange address separate domains"],
];

function Ecosystem() {
  return (
    <div className="portfolio-surface">
      <h2 className="portfolio-heading">Interoperability ecosystem</h2>
      <p className="portfolio-intro">Portfolio applications cover message transformation, clinical storage, imaging, exchange, claims, patient identity, API security and operational monitoring.</p>
      <div className="ecosystem-grid">
        {([[true, "Verified in project documentation", verified], [false, "Conceptual relationships", conceptual]] as const).map(([confirmed, title, paths]) => (
          <div key={String(title)} className={`ecosystem-panel ${confirmed ? "verified" : "conceptual"}`}>
            <h3>{title}</h3>
            <ul>
              {paths.map(([from, to, note]) => (
                <li key={from + to}>
                  <div className="ecosystem-route"><strong>{from}</strong><span aria-label="to">→</span><strong>{to}</strong></div>
                  <p>{note}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="portfolio-intro">ClinicalPulse’s ImageFlow probe recorded a rejected DICOM association. The C-ECHO success used a separate authorized Orthanc fixture. <a className="underline" href="https://github.com/loga224/ClinicalPulse/blob/v1.1.1/docs/CONNECTOR_GUIDE.md">Connector verification matrix</a></p>
    </div>
  );
}

export default SectionWrapper(Ecosystem, "ecosystem");
