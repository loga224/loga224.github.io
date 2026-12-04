import { lazy } from "react";
import { profile } from "../../constants/config";
import { styles } from "../../constants/styles";
import Scene from "../canvas/Scene";

const ComputersCanvas = lazy(() => import("../canvas/Computers"));

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative mx-auto flex min-h-[min(900px,100svh)] w-full flex-col">
      <div className={`relative z-10 mx-auto flex w-full max-w-7xl items-start gap-3 pt-28 sm:gap-5 sm:pt-32 ${styles.paddingX}`}>
        <div className="mt-4 flex shrink-0 flex-col items-center" aria-hidden="true">
          <div className="h-4 w-4 rounded-full bg-accent sm:h-5 sm:w-5" />
          <div className="violet-gradient h-32 w-1 sm:h-64" />
        </div>
        <div className="min-w-0">
          <h1 id="hero-title" className={styles.heroHeadText}>Hi, I’m <span className="text-[#ac88ff]">{profile.name}</span></h1>
          <p className={`mt-2 ${styles.heroSubText}`}>{profile.headline}<span className="mt-1 block text-base sm:text-xl">{profile.focus}</span></p>
          <p className="mt-3 max-w-2xl text-sm text-[#d7c8ff] sm:text-base">{profile.availability}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#contact" className="hero-cta-btn rounded-full bg-[#7042d1] px-5 py-3 font-bold hover:bg-[#6036bd]">Contact me</a>
            <a href={profile.resume} download className="rounded-full border-2 border-accent px-5 py-3 font-bold hover:bg-accent/20">Download resume</a>
            <a href="#projects" className="rounded-full border-2 border-white/30 px-5 py-3 font-bold hover:bg-white/10">View projects</a>
          </div>
          <div className="mt-4 flex gap-5 text-sm text-secondary">
            <a href={profile.github} className="footer-link">GitHub</a>
            <a href={profile.linkedin} className="footer-link">LinkedIn</a>
          </div>
        </div>
      </div>
      <div className="relative mx-auto mt-2 min-h-[220px] w-full max-w-7xl flex-1 sm:min-h-[340px]">
        <Scene fallback={<div className="computer-fallback" />}><ComputersCanvas /></Scene>
      </div>
      <a href="#about" aria-label="Scroll to overview" className="mx-auto mb-4 grid h-11 w-11 place-items-center rounded-full border border-secondary text-xl hover:bg-accent/20">↓</a>
    </section>
  );
}
