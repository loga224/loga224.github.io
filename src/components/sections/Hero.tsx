import { profile } from "../../constants/config";
import { projects } from "../../constants/projects";

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="recruiter-hero">
      <div>
        <p className="hero-name">{profile.name}</p>
        <h1 id="hero-title">{profile.headline}</h1>
        <p className="hero-focus">{profile.focus}</p>
        <p>{profile.availability}</p>
        <div className="hero-actions">
          <a className="primary-action" href="#projects">Explore My Projects</a>
          <a href={profile.resume} download>Download Resume</a>
          <a href="#contact">Contact Me</a>
        </div>
        <div className="hero-social">
          <a href={profile.github}>View GitHub</a>
          <a href={profile.linkedin}>Connect on LinkedIn</a>
        </div>
      </div>
      <aside className="hero-evidence" aria-label="Portfolio at a glance">
        <dl>
          <div><dt>Completed healthcare IT projects</dt><dd>{projects.length}</dd></div>
          <div><dt>Published project repositories</dt><dd>{projects.length}</dd></div>
        </dl>
        <p>Hospital IT support experience with Practo Insta HMS and clinical application workflows.</p>
        <a href="#work">View hospital IT experience →</a>
      </aside>
    </section>
  );
}
