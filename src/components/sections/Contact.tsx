import { profile } from "../../constants/config";
import { SectionWrapper } from "../../hoc";
import Icon from "../atoms/Icon";

function Contact() {
  return (
    <div className="portfolio-surface contact-panel">
      <h2 className="portfolio-heading">Contact<span>.</span></h2>
      <a href={`mailto:${profile.email}`} className="contact-email"><Icon name="mail" />{profile.email}</a>
      <details className="project-detail">
        <summary>Preferred locations</summary>
        <dl className="contact-locations">
          <div><dt>India</dt><dd>{profile.indiaLocations}</dd></div>
          <div><dt>United Arab Emirates</dt><dd>{profile.uaeLocations}</dd></div>
        </dl>
      </details>
    </div>
  );
}

export default SectionWrapper(Contact, "contact");
