import { skills } from "../../constants";
import { SectionWrapper } from "../../hoc";
import Icon from "../atoms/Icon";

function Tech() {
  return (
    <div className="portfolio-surface">
      <h2 className="portfolio-heading">Skills<span>.</span></h2>
      <dl className="skills-grid">
        {skills.map(({ label, icon, items }) => (
          <div key={label}>
            <dt><span className="skill-icon"><Icon name={icon} /></span>{label}</dt>
            <dd>{items}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default SectionWrapper(Tech, "tech");
