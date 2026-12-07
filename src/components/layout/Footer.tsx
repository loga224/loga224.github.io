import { profile } from "../../constants/config";

export default function Footer() {
  return (
    <footer className="border-t border-accent/20 bg-primary">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-7 sm:px-16">
        <p className="font-semibold">{profile.name}</p>
        <a className="footer-link" href="/credits.html">Credits</a>
      </div>
    </footer>
  );
}
