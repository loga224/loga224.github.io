import { SectionWrapper } from "../../hoc";
import { config } from "../../constants/config";

function About() {
  return (
    <div className="portfolio-surface">
      <h2 className="portfolio-heading">Professional profile</h2>
      <div className="profile-copy">
        {config.sections.about.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <h3>Target roles</h3>
        <ul>
          {["Healthcare Integration Engineer", "HL7 Interface Engineer", "FHIR Integration Developer",
            "Healthcare Integration Analyst", "Interoperability Support Specialist", "PACS Integration Engineer",
            "Healthcare API Integration Specialist", "Healthcare Software Developer"].map((role) => <li key={role}>{role}</li>)}
        </ul>
      </div>
    </div>
  );
}

export default SectionWrapper(About, "about");
