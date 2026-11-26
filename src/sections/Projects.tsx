import { projects, smurlPreview } from "../data/portfolio";
import { Reveal } from "../components/Reveal";
import { ImagePreview } from "../components/ImagePreview";
import { AuthCorePreview } from "../components/AuthCorePreview";
export function Projects() {
  return (
    <section
      id="projects"
      className="section page-shell"
      aria-labelledby="projects-title"
    >
      <Reveal className="section-intro">
        <h2 id="projects-title">What I’ve built</h2>
      </Reveal>
      <div className="project-list">
        {projects.map((project) => (
          <article key={project.id} className={"project " + project.id}>
            <header className="project-heading">
              <p className="project-kind">{project.category}</p>
              <h3>{project.name}</h3>
              <p className="project-subtitle">{project.subtitle}</p>
            </header>
            <div className="project-preview">
              {project.id === "smurl" ? (
                <div className="smurl-stage">
                  <ImagePreview image={smurlPreview} name="Smurl" />
                </div>
              ) : (
                <AuthCorePreview />
              )}
            </div>
            <div className="project-copy">
              <p>{project.description}</p>
              <p className="project-contribution">
                {project.decision}
              </p>
              <ul
                className="project-stack"
                aria-label={project.name + " technologies"}
              >
                {project.stack.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
              <div className="project-links">
                <a
                  className="text-link"
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={"View " + project.name + " source on GitHub"}
                >
                  Source code
                </a>
                {project.demoUrl && (
                  <a
                    className="text-link"
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={"Open " + project.name + " live demo"}
                  >
                    Live demo
                  </a>
                )}
              </div>
              <details className="project-details">
                <summary>Design decisions and trade-offs</summary>
                <p>{project.rationale}</p>
                <p>
                  <strong>Trade-off: </strong>
                  {project.tradeoff}
                </p>
              </details>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
