import { useEffect, useState } from "react";
import { navLinks } from "../../constants";
import { profile } from "../../constants/config";
import { styles } from "../../constants/styles";
import menu from "../../assets/menu.svg";
import close from "../../assets/close.svg";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(() => {
    const preference = localStorage.getItem("portfolio-theme");
    return preference ? preference === "light" : window.matchMedia("(prefers-color-scheme: light)").matches;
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
      className={`${styles.paddingX} fixed inset-x-0 top-0 z-30 py-4`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5">
        <a href="#top" className="flex items-center gap-2 font-bold text-white" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-xl border border-accent bg-tertiary text-lg text-[#c5afff]" aria-hidden="true">L</span>
          {profile.name}
        </a>
        <div className="nav-controls">
          <button type="button" className="theme-control" aria-pressed={light} onClick={() => {
            localStorage.setItem("portfolio-theme", light ? "dark" : "light");
            setLight(!light);
          }}>Light theme</button>
          <button id="menu-toggle" type="button" className="grid h-11 w-11 place-items-center xl:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="portfolio-menu" onClick={() => setOpen(!open)}>
            <img src={open ? close : menu} className="h-7 w-7" alt="" />
          </button>
        </div>
        <ul id="portfolio-menu" className={`${open ? "flex" : "hidden"} absolute inset-x-4 top-full max-h-[75vh] flex-col gap-3 overflow-y-auto rounded-xl border border-white/10 bg-tertiary p-5 xl:static xl:flex xl:max-h-none xl:flex-row xl:items-center xl:gap-5 xl:overflow-visible xl:border-0 xl:bg-transparent xl:p-0`}>
          {navLinks.map(({ id, title }) => (
            <li key={id}><a className="block py-1 text-secondary hover:text-white" href={`#${id}`} onClick={() => setOpen(false)}>{title}</a></li>
          ))}
          <li><a className="inline-block rounded-full border border-accent px-4 py-2 font-semibold hover:bg-accent/20" href={profile.resume} download onClick={() => setOpen(false)}>Resume</a></li>
          <li><a className="inline-block rounded-full bg-[#7042d1] px-4 py-2 font-semibold hover:bg-[#6036bd]" href={profile.github}>GitHub</a></li>
        </ul>
      </div>
    </nav>
  );
}
