import { lazy } from "react";
import { SectionWrapper } from "../../hoc";
import Scene from "../canvas/Scene";
import fhir from "../../assets/tech/fhir.svg";
import javascript from "../../assets/tech/javascript.png";
import react from "../../assets/tech/reactjs.png";
import docker from "../../assets/tech/docker.png";
import git from "../../assets/tech/git.png";

const BallCanvas = lazy(() => import("../canvas/Ball"));
const technologies = [
  { name: "HL7", icon: "/technologies/hl7.svg" },
  { name: "FHIR", icon: fhir },
  { name: "DICOM", icon: "/technologies/dicom.svg" },
  { name: "Python", icon: "/technologies/python.svg" },
  { name: "Java", icon: "/technologies/java.svg" },
  { name: "JavaScript", icon: javascript },
  { name: "TypeScript", icon: "/technologies/typescript.svg" },
  { name: "React", icon: react },
  { name: "FastAPI", icon: "/technologies/fastapi.svg" },
  { name: "Spring Boot", icon: "/technologies/spring.svg" },
  { name: "PostgreSQL", icon: "/technologies/postgresql.svg" },
  { name: "Docker", icon: docker },
  { name: "Git", icon: git },
];

function Tech() {
  return (
    <>
      <h2 className="portfolio-heading">Technologies<span>.</span></h2>
      <div className="tech-stage">
        <ul className="tech-grid">
          {technologies.map(({ name, icon }) => (
            <li key={name}><span className="tech-icon"><img src={icon} alt="" loading="lazy" /></span><span className="tech-label">{name}</span></li>
          ))}
        </ul>
        <Scene fallback={null}><BallCanvas technologies={technologies} /></Scene>
      </div>
    </>
  );
}

export default SectionWrapper(Tech, "tech");
