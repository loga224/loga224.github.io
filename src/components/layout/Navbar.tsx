import { useEffect, useState } from "react";
import { navLinks } from "../../constants";
import { profile } from "../../constants/config";
import { styles } from "../../constants/styles";
import menu from "../../assets/menu.svg";
import close from "../../assets/close.svg";
import Icon from "../atoms/Icon";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(() => {
    const preference = localStorage.getItem("portfolio-theme");
    return preference === "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = light ? "light" : "dark";
  }, [light]);

  return (
    <nav
      aria-label="Main"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          document.getElementById("menu-toggle")?.focus();
        }
      }}
      className={`${styles.paddingX} fixed inset-x-0 top-0 z-30 py-2.5`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <a href="#top" className="flex shrink-0 items-center gap-2 font-bold text-white" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-xl nav-brand-mark border border-accent text-lg" aria-hidden="true">L</span>
          <span className="nav-name">{profile.name}</span>
        </a>
        <div className="nav-controls xl:order-last">
          <a className="nav-resume" href={profile.resume} download>Resume</a>
          <a className="icon-link" href={profile.github} aria-label="GitHub" title="GitHub"><Icon name="github" /></a>
          <button type="button" className="theme-control" aria-label={light ? "Switch to dark mode" : "Switch to light mode"} title={light ? "Switch to dark mode" : "Switch to light mode"} onClick={() => {
            localStorage.setItem("portfolio-theme", light ? "dark" : "light");
            setLight(!light);
          }}><Icon name={light ? "moon" : "sun"} /></button>
          <button id="menu-toggle" type="button" className="grid h-11 w-11 place-items-center xl:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="portfolio-menu" onClick={() => setOpen(!open)}>
            <img src={open ? close : menu} className="h-7 w-7" alt="" />
          </button>
        </div>
        <ul id="portfolio-menu" className={`${open ? "flex" : "hidden"} absolute inset-x-4 top-full max-h-[75vh] flex-col gap-3 overflow-y-auto rounded-xl border border-white/10 bg-tertiary p-5 xl:static xl:flex xl:max-h-none xl:flex-row xl:items-center xl:gap-5 xl:overflow-visible xl:border-0 xl:bg-transparent xl:p-0`}>
          {navLinks.map(({ id, title }) => (
            <li key={id}><a className="block py-1 text-secondary hover:text-white" href={`#${id}`} onClick={() => setOpen(false)}>{title}</a></li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
