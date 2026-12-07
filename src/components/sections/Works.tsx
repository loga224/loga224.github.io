import { motion, useReducedMotion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { SectionWrapper } from "../../hoc";
import { fadeIn } from "../../utils/motion";
import Icon from "../atoms/Icon";

const featured = [
  { name: "FHIRForge", alt: "Operations overview", description: "Transforming legacy HL7 into connected clinical data.", tags: ["HL7", "FHIR", "Python"] },
  { name: "FHIRCore", alt: "FHIR console overview", description: "A powerful foundation for FHIR-native healthcare systems.", tags: ["FHIR", "Spring Boot", "PostgreSQL"] },
  { name: "ImageFlow", alt: "OHIF viewer showing a synthetic CT study", description: "Connecting medical images with clinical workflows.", tags: ["DICOM", "Orthanc", "OHIF"] },
  { name: "GulfConnect", alt: "HIE overview", description: "Bridging healthcare systems through seamless data exchange.", tags: ["FHIR", "FastAPI", "SQLite"] },
  { name: "HealthShield", alt: "API gateway overview", description: "Securing healthcare APIs, one request at a time.", tags: ["OAuth 2.0", "SMART on FHIR", "Keycloak"] },
  { name: "PatientResolve", alt: "Patient identity overview", description: "One patient. One trusted identity.", tags: ["FHIR", "PIX/PDQ", "FastAPI"] },
];

function Works() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="portfolio-surface">
      <h2 className="portfolio-heading">Projects<span>.</span></h2>
      <div className="project-grid">
        {featured.map(({ name, alt, description, tags }, index) => (
          <motion.div key={name} variants={fadeIn("", "tween", (index % 3) * 0.08, 0.45)}>
            <Tilt className="h-full" tiltEnable={!reducedMotion} tiltMaxAngleX={4} tiltMaxAngleY={4}>
              <article className="project-panel h-full" aria-labelledby={name + "-title"}>
                <div className="project-preview">
                  <img src={"/projects/" + name.toLowerCase() + "-1.webp"} alt={alt} loading="lazy" decoding="async" />
                  <a className="icon-link project-github" href={"https://github.com/loga224/" + name} aria-label={name + " on GitHub"} title={name + " on GitHub"}><Icon name="github" /></a>
                </div>
                <div className="project-body">
                  <h3 id={name + "-title"}>{name}</h3>
                  <p className="project-summary">{description}</p>
                  <ul className="project-tags" aria-label="Technologies and standards">
                    {tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </div>
              </article>
            </Tilt>
          </motion.div>
        ))}
      </div>
      <a className="button github-all" href="https://github.com/loga224?tab=repositories"><Icon name="github" /> View All Projects on GitHub</a>
    </div>
  );
}

export default SectionWrapper(Works, "projects");
