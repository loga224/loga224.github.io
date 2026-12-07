import { motion } from "framer-motion";
import { SectionWrapper } from "../../hoc";
import { fadeIn } from "../../utils/motion";
import backend from "../../assets/backend.png";
import mobile from "../../assets/mobile.png";
import web from "../../assets/web.png";
import creator from "../../assets/creator.png";

const services = [
  { title: "HL7 & FHIR Integration", icon: backend },
  { title: "DICOM & PACS Integration", icon: mobile },
  { title: "Healthcare API Development", icon: web },
  { title: "Health Information Exchange", icon: creator },
];

function About() {
  return (
    <div className="portfolio-surface">
      <h2 className="portfolio-heading">Overview<span>.</span></h2>
      <p className="profile-copy">I am a healthcare IT professional with hands-on hospital experience, building solutions for HL7, FHIR, DICOM/PACS, healthcare data exchange and secure API integration.</p>
      <ul className="service-grid">
        {services.map(({ title, icon }, index) => (
          <motion.li key={title} variants={fadeIn("", "tween", index * 0.08, 0.45)} className="service-card">
            <img src={icon} alt="" loading="lazy" width="72" height="72" />
            <h3>{title}</h3>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

export default SectionWrapper(About, "about");
