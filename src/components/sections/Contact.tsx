import { lazy, type FormEvent } from "react";
import { profile } from "../../constants/config";
import { SectionWrapper } from "../../hoc";
import Icon from "../atoms/Icon";
import Scene from "../canvas/Scene";

const Earth = lazy(() => import("../canvas/Earth"));

function openEmail(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const fields = new FormData(event.currentTarget);
  const subject = encodeURIComponent("Portfolio inquiry from " + fields.get("name"));
  const body = encodeURIComponent(fields.get("message") + "\n\n" + fields.get("name") + "\n" + fields.get("email"));
  window.location.href = "mailto:" + profile.email + "?subject=" + subject + "&body=" + body;
}

function Contact() {
  return (
    <div className="contact-layout">
      <div className="contact-stars" aria-hidden="true" />
      <div className="portfolio-surface contact-panel">
        <h2 className="portfolio-heading">Contact<span>.</span></h2>
        <form onSubmit={openEmail}>
          <label>Name<input name="name" type="text" autoComplete="name" required maxLength={120} /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
          <label>Message<textarea name="message" rows={4} required maxLength={1500} /></label>
          <button className="button primary-action" type="submit" aria-describedby="email-help">Send via email <Icon name="arrow" /></button>
          <p id="email-help">Opens a draft in your email app.</p>
        </form>
        <div className="hero-social">
          <a href={profile.github} aria-label="GitHub" title="GitHub"><Icon name="github" /></a>
          <a href={profile.linkedin} aria-label="LinkedIn" title="LinkedIn"><Icon name="linkedin" /></a>
          <a href={"mailto:" + profile.email} aria-label="Email" title={profile.email}><Icon name="mail" /></a>
        </div>
      </div>
      <div className="earth-stage">
        <Scene fallback={<img className="model-fallback earth-poster" src="/scenes/earth.webp" alt="" loading="lazy" width="354" height="350" />}><Earth /></Scene>
      </div>
    </div>
  );
}

export default SectionWrapper(Contact, "contact");
