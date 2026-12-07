import { lazy } from "react";
import Scene from "../canvas/Scene";
import { profile } from "../../constants/config";
import Icon from "../atoms/Icon";

const Computers = lazy(() => import("../canvas/Computers"));

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="recruiter-hero">
      <div className="hero-waves" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-marker" aria-hidden="true" />
        <div className="hero-copy">
          <h1 id="hero-title">Hi, I&apos;m <span>{profile.name}</span></h1>
          <p className="hero-role">{profile.headline}</p>
          <p className="hero-focus">Building connected healthcare systems.</p>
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

        </div>
      </div>
      <div className="computer-stage"><Scene fallback={<img className="model-fallback workstation-poster" src="/scenes/workstation.webp" alt="" width="610" height="291" />}><Computers /></Scene></div>
    </section>
  );
}
