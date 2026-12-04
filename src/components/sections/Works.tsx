import { useState } from "react";
import Tilt from "react-parallax-tilt";
import { motion, useReducedMotion } from "framer-motion";
import { projectCategories, projects } from "../../constants/projects";
import { SectionWrapper } from "../../hoc";
import { fadeIn } from "../../utils/motion";
import { Header } from "../atoms/Header";

function Works() {
  const [category, setCategory] = useState<(typeof projectCategories)[number] | null>(null);
  const filteredProjects = category === null
    ? projects
    : projects.filter((project) => project.categories?.includes(category));
  const reducedMotion = useReducedMotion();
  return (
    <>
      <Header useMotion p="Healthcare and software engineering" h2="Projects." />
      <div role="group" aria-label="Filter projects" className="mt-6 flex flex-wrap gap-2">
        {[null, ...projectCategories].map((filter) => (
          <button key={filter ?? "all"} type="button" aria-pressed={category === filter}
            onClick={() => setCategory(filter)}
            className="min-h-11 rounded-full border border-accent/50 px-4 py-2 text-sm font-medium hover:bg-accent/15 aria-pressed:bg-[#7042d1]">
            {filter ?? "All Projects"}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">{filteredProjects.length} projects shown</p>
      <div className="mt-7 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <Tilt key={project.name} className="min-w-0" tiltEnable={!reducedMotion} tiltMaxAngleX={5} tiltMaxAngleY={5}>
            <motion.article variants={fadeIn("", "tween", 0, 0.45)} className={`glass-card project-card-3d h-full break-words rounded-2xl p-4 sm:p-5 ${project.featured ? "ring-1 ring-accent/65" : ""}`}>
              {project.thumbnail ? (
                <img src={project.thumbnail.src} alt={project.thumbnail.alt} loading="lazy" className="aspect-video w-full rounded-xl object-cover" />
              ) : (
                <figure className="concept-art rounded-xl p-3">
                  <ol className="grid grid-cols-3 gap-1.5" aria-label="Concept workflow">
                    {project.concept.map((step) => <li key={step} className="grid min-h-[56px] place-items-center rounded-lg border border-[#ac88ff]/50 bg-primary/80 px-1 text-center text-xs [overflow-wrap:anywhere] font-semibold">{step}</li>)}
                  </ol>
                  <figcaption className="mt-3 text-xs text-secondary">{project.featured ? "Featured UAE project concept" : "Concept illustration"}</figcaption>
                </figure>
              )}
              <h3 className="mt-4 text-xl font-bold">{project.name}</h3>
              <p className="font-medium text-white-100">{project.title}</p>
              <p className="mt-3 text-secondary">{project.description}</p>
              {project.intendedStack && <p className="mt-3 text-sm text-secondary">Intended stack</p>}
              {project.stack && <ul aria-label={project.intendedStack ? "Intended technologies" : "Technologies"} className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((item) => <li key={item} className="rounded-md bg-primary/70 px-2 py-1 text-sm text-[#c5afff]">{item}</li>)}
              </ul>}
              {(project.problem || project.solution || project.details) && <details className="mt-4 border-t border-white/15 pt-3">
                <summary className="cursor-pointer font-semibold text-[#d7c8ff]">Project details</summary>
                <dl className="mt-3 space-y-2 text-sm text-secondary">
                  {project.problem && <div><dt className="font-semibold text-white">Problem</dt><dd>{project.problem}</dd></div>}
                  {project.solution && <div><dt className="font-semibold text-white">Approach</dt><dd>{project.solution}</dd></div>}
                  {project.details && <div><dt className="font-semibold text-white">Details</dt><dd>{project.details}</dd></div>}
                </dl>
              </details>}
              <div className="flex flex-wrap gap-4 text-sm text-[#d7c8ff]">
                {project.repository && <a className="mt-3 underline" href={project.repository}>Source code</a>}
                {project.demo && <a className="mt-3 underline" href={project.demo}>Live demo</a>}
              </div>
            </motion.article>
          </Tilt>
        ))}
      </div>
    </>
  );
}

export default SectionWrapper(Works, "projects");
