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
          </div>
        </div>
        <p className="mt-6 border-t border-accent/20 pt-5 text-sm text-secondary">
          Adapted from <a className="underline" href="https://github.com/AmnaKhan1323/Portfolio">Amna Khan’s portfolio</a>.
          3D models by <a className="underline" href="/desktop_pc/license.txt">Yolala1232</a> and <a className="underline" href="/planet/license.txt">cmzw</a> under <a className="underline" href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.
        </p>
      </div>
    </footer>
  );
}
