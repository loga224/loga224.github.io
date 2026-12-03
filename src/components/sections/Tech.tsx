import { lazy } from "react";
import { skills, technologies } from "../../constants";
import { SectionWrapper } from "../../hoc";
import { Header } from "../atoms/Header";
import Scene from "../canvas/Scene";

const BallCanvas = lazy(() => import("../canvas/Ball"));

function Tech() {
  return (
    <>
      <Header useMotion p="Technical toolkit" h2="Skills." />
      <ul className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-4">
        {technologies.map(({ name, icon }) => (
          <li key={name} className="w-24 text-center">
            <div className="relative h-24">
              <Scene decorative fallback={<img className="mx-auto mt-4 h-14 w-14 object-contain" src={icon} alt="" />}>
                <BallCanvas icon={icon} />
              </Scene>
            </div>
            <span className="text-sm font-medium text-secondary">{name}</span>
          </li>
        ))}
      </ul>
      <dl className="mt-9 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {skills.map(([category, items]) => (
          <div key={category} className="glass-card rounded-xl p-4">
            <dt className="font-semibold">{category}</dt>
            <dd className="mt-1 text-secondary">{items}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

export default SectionWrapper(Tech, "tech");
