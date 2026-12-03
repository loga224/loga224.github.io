import { profile } from "../../constants/config";

export default function Footer() {
  return (
    <footer className="border-t border-accent/20 bg-primary">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-16">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <div><p className="text-xl font-bold">{profile.name}</p><p className="text-secondary">{profile.headline}</p></div>
          <div className="flex flex-wrap gap-5">
            <a className="footer-link" href="#projects">Projects</a>
            <a className="footer-link" href={profile.github}>GitHub</a>
            <a className="footer-link" href={profile.linkedin}>LinkedIn</a>
            <a className="footer-link" href={`mailto:${profile.email}`}>Email</a>
            <a className="footer-link" href="/credits.html">Credits</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
