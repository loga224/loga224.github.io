import { skills } from "../../constants";
import { SectionWrapper } from "../../hoc";

function Tech() {
  return (
    <div className="portfolio-surface">
      <h2 className="portfolio-heading">Technical skills</h2>
      <dl className="skills-grid">
        {skills.map(([category, items]) => (
          <div key={category}>
            <dt>{category}</dt>
            <dd>{items}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default SectionWrapper(Tech, "tech");
