import { profile } from "../../constants/config";
import Icon from "../atoms/Icon";

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="recruiter-hero">
      <div className="hero-waves" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-marker" aria-hidden="true" />
        <div className="hero-copy">
          <h1 id="hero-title">Hi, I&apos;m <span>{profile.name}</span></h1>
          <p className="hero-role">{profile.headline}</p>
          <p className="hero-focus">Building connected healthcare systems through HL7, FHIR, DICOM and secure APIs.</p>
          <div className="hero-actions">
            <a className="primary-action" href="#contact">Hire Me</a>
            <a href={profile.resume} download>Resume</a>
            <a href="#projects">View Work <Icon name="arrow" /></a>
          </div>
          <div className="hero-social" aria-label="Social and email links">
            <a href={profile.github} aria-label="GitHub" title="GitHub"><Icon name="github" /></a>
            <a href={profile.linkedin} aria-label="LinkedIn" title="LinkedIn"><Icon name="linkedin" /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email" title="Email"><Icon name="mail" /></a>
          </div>
          <p className="hero-availability">{profile.availability}</p>
        </div>
      </div>
    </section>
  );
}
