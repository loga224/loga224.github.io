import { useRef, useState } from "react";
import { additionalProjects, projectCategories, projects, type ProjectCategory } from "../../constants/projects";
import { SectionWrapper } from "../../hoc";
import Icon from "../atoms/Icon";

const screenshotUrl = (name: string, index: number) => `/projects/${name.toLowerCase()}-${index + 1}.webp`;

function ProjectCard({ project }: { project: typeof projects[number] }) {
  const repository = `https://github.com/loga224/${project.name}`;
  const release = `${repository}/releases/tag/${project.version}`;
  const source = `${repository}/blob/${project.version}/`;
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="project-panel" aria-labelledby={`${project.name}-title`}>
      <a href={source + project.screenshots[0].source} className="project-preview">
        <img src={screenshotUrl(project.name, 0)} alt={project.screenshots[0].alt} loading="lazy" decoding="async" />
      </a>
      <div className="project-body">
        <h3 id={`${project.name}-title`}>{project.name}</h3>
        <p className="project-subtitle">{project.cardTitle}</p>
        <p className="project-summary">{project.summary}</p>
        <ul className="project-tags" aria-label="Selected technologies and standards">
          {project.highlights.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <div className="project-actions">
          <button ref={trigger} className="view-details" type="button" aria-haspopup="dialog" onClick={() => {
            setExpanded(true);
            dialog.current?.showModal();
          }}>View Details <span className="sr-only">for {project.name}</span><Icon name="arrow" /></button>
          <a className="icon-link" href={repository} aria-label={`${project.name} on GitHub`} title="GitHub repository"><Icon name="github" /></a>
        </div>
      </div>
      <dialog ref={dialog} className="project-dialog" aria-labelledby={`${project.name}-case-study`} onClose={() => {
        setExpanded(false);
        trigger.current?.focus();
      }}>
        <div className="dialog-header">
          <h3 id={`${project.name}-case-study`}>{project.name}</h3>
          <button className="icon-link" type="button" aria-label="Close details" onClick={() => dialog.current?.close()}><Icon name="close" /></button>
        </div>
        {expanded && <div className="project-evidence">
          <p className="project-subtitle">{project.title}</p>
          <p className="project-release">Completed ? Published {project.version}</p>
          <div className="project-links">
            <a href={repository}>GitHub Repository</a>
            <a href={release}>Release Documentation</a>
          </div>
            <dl>
              <dt>Problem</dt><dd>{project.problem}</dd>
              <dt>Solution</dt><dd>{project.description}</dd>
              <dt>Key capabilities</dt>
              <dd><ul className="project-capabilities">{project.capabilities.map((item) => <li key={item}>{item}</li>)}</ul></dd>
              <dt>Technologies and standards</dt><dd>{project.stack.join(", ")}</dd>
              <dt>Architecture</dt><dd>{project.architecture} <a href={source + project.documentation.architecture}>Repository architecture and diagrams</a></dd>
              <dt>Testing and evaluation</dt><dd>{project.evidence} <a href={source + project.documentation.tests}>Verification evidence</a>{project.documentation.benchmark && <> · <a href={source + project.documentation.benchmark}>Benchmark report</a></>}</dd>
              <dt>Known limitations</dt><dd>{project.limitation} <a href={source + project.documentation.limitations}>Full limitations</a></dd>
            </dl>
            <figure>
              <a href={source + project.documentation.architecture}>
                <img src={`/projects/${project.name.toLowerCase()}-architecture.webp`} alt={`Published ${project.name} architecture diagram`} loading="lazy" decoding="async" />
              </a>
              <figcaption>Architecture diagram from the tagged repository</figcaption>
            </figure>
            <figure>
              <a href={source + project.screenshots[1].source}>
                <img src={screenshotUrl(project.name, 1)} alt={project.screenshots[1].alt} loading="lazy" decoding="async" />
              </a>
              <figcaption>{project.screenshots[1].alt}</figcaption>
            </figure>
        </div>}
      </dialog>
    </article>
  );
}

function Works() {
  const [category, setCategory] = useState<ProjectCategory | null>(null);
  const filtered = category ? projects.filter((project) => project.categories.includes(category)) : projects;

  return (
    <div className="portfolio-surface">
      <h2 className="portfolio-heading">Selected work<span>.</span></h2>
      <div role="group" aria-label="Filter projects" className="project-filters">
        {[null, ...projectCategories].map((filter) => (
          <button key={filter ?? "all"} type="button" aria-pressed={category === filter} onClick={() => setCategory(filter)}>
            {filter ?? "All Projects"}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">{filtered.length} {filtered.length === 1 ? "project" : "projects"} shown</p>
      <div className="project-grid">
        {filtered.map((project) => <ProjectCard key={project.name} project={project} />)}
      </div>
      {category === null && (
        <details className="project-detail additional-projects">
          <summary>Additional software projects</summary>
          <ul className="skills-grid">
            {additionalProjects.map((project) => (
              <li key={project.name} className="ecosystem-panel">
                <h3>{project.name} ? {project.title}</h3>
                <p>{project.description}</p>
                {project.details && <p>{project.details}</p>}
                {project.solution && <p>{project.solution}</p>}
                <div className="project-links mt-3">
                  {project.repository && <a href={project.repository}>GitHub Repository</a>}
                  {project.demo && <a href={project.demo}>Live Demo</a>}
                </div>
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}

export default SectionWrapper(Works, "projects");
