import { useState } from "react";
import { additionalProjects, projectCategories, projects, type ProjectCategory } from "../../constants/projects";
import { SectionWrapper } from "../../hoc";

const screenshotUrl = (name: string, index: number) => `/projects/${name.toLowerCase()}-${index + 1}.webp`;

function ProjectCard({ project }: { project: typeof projects[number] }) {
  const repository = `https://github.com/loga224/${project.name}`;
  const release = `${repository}/releases/tag/${project.version}`;
  const source = `${repository}/blob/${project.version}/`;
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="project-panel" aria-labelledby={`${project.name}-title`}>
      <a href={source + project.screenshots[0].source} className="project-preview">
        <img src={screenshotUrl(project.name, 0)} alt={project.screenshots[0].alt} loading="lazy" decoding="async" />
      </a>
      <div className="project-body">
        <div className="project-meta"><span>Completed · Published</span><span>{project.version}</span></div>
        <h3 id={`${project.name}-title`}>{project.name}</h3>
        <p className="project-subtitle">{project.title}</p>
        <p>{project.description}</p>
        <ul className="project-capabilities" aria-label="Key capabilities">
          {project.capabilities.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <ul className="project-tags" aria-label="Technologies and standards">
          {project.stack.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <details className="project-detail" open={expanded} onToggle={(event) => setExpanded(event.currentTarget.open)}>
          <summary>View Project<span className="sr-only"> · {project.name}</span></summary>
          {expanded && <div className="project-evidence">
            <dl>
              <dt>Problem</dt><dd>{project.problem}</dd>
              <dt>Solution</dt><dd>{project.description}</dd>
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
        </details>
        <div className="project-links">
          <a href={repository}>GitHub Repository<span className="sr-only"> · {project.name}</span></a>
          <a href={release}>Release Documentation<span className="sr-only"> · {project.name}</span></a>
        </div>
      </div>
    </article>
  );
}

function Works() {
  const [category, setCategory] = useState<ProjectCategory | null>(null);
  const filtered = category ? projects.filter((project) => project.categories.includes(category)) : projects;

  return (
    <div className="portfolio-surface">
      <h2 className="portfolio-heading">Healthcare integration projects</h2>
      <p className="portfolio-intro">Eight published applications with synthetic workflows, release documentation and verification evidence.</p>
      <div role="group" aria-label="Filter projects" className="project-filters">
        {[null, ...projectCategories].map((filter) => (
          <button key={filter ?? "all"} type="button" aria-pressed={category === filter} onClick={() => setCategory(filter)}>
            {filter ?? "All Projects"}
          </button>
        ))}
      </div>
      <p role="status" className="project-count">{filtered.length} {filtered.length === 1 ? "project" : "projects"} shown</p>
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
