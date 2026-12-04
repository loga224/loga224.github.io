import { lazy } from "react";
import { profile } from "../../constants/config";
import { SectionWrapper } from "../../hoc";
import Scene from "../canvas/Scene";
import { Header } from "../atoms/Header";

const EarthCanvas = lazy(() => import("../canvas/Earth"));
const StarsCanvas = lazy(() => import("../canvas/Stars"));

function Contact() {
  return (
    <div className="relative grid items-center gap-6 lg:grid-cols-2">
      <Scene decorative fallback={null}><StarsCanvas /></Scene>
      <div className="glass-card relative z-10 min-w-0 rounded-2xl p-5 sm:p-9">
        <Header useMotion p="Get in touch" h2="Contact." />
        <p className="mt-4 text-secondary">Based in {profile.currentLocation}. Open to relocation for healthcare integration, interoperability and healthcare software development roles.</p>
        <dl className="mt-5 grid gap-3 text-sm text-secondary">
          <div><dt className="font-semibold text-white">India</dt><dd>{profile.indiaLocations}</dd></div>
          <div><dt className="font-semibold text-white">United Arab Emirates</dt><dd>{profile.uaeLocations}</dd></div>
        </dl>
        <div className="mt-6 flex flex-wrap gap-3">
          <a className="rounded-full bg-[#7042d1] px-5 py-3 font-semibold" href={`mailto:${profile.email}`}>Send email</a>
          <a className="rounded-full border border-accent px-5 py-3 font-semibold" href={profile.linkedin}>LinkedIn</a>
          <a className="rounded-full border border-accent px-5 py-3 font-semibold" href={profile.github}>GitHub</a>
        </div>
        <p className="mt-4 break-all text-sm text-secondary">{profile.email}</p>
      </div>
      <div className="relative h-[260px] min-w-0 sm:h-[360px]">
        <Scene fallback={<div className="earth-fallback" />}><EarthCanvas /></Scene>
      </div>
    </div>
  );
}

export default SectionWrapper(Contact, "contact");
