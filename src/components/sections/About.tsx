import { SectionWrapper } from "../../hoc";

function About() {
  return (
    <div className="portfolio-surface">
      <h2 className="portfolio-heading">About me<span>.</span></h2>
      <p className="profile-copy">I am a healthcare IT professional with hands-on hospital application support experience and a passion for healthcare interoperability. My portfolio focuses on HL7, FHIR, DICOM/PACS, healthcare data exchange and API integration.</p>
    </div>
  );
}

export default SectionWrapper(About, "about");
