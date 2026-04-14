import { projects } from "../data/content";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2 className="section-title">Projects</h2>
      <div className="card-grid">
        {projects.map((project) => (
          <article key={project.id} className="card project-card">
            <h3 className="card-title">{project.name}</h3>
            <p className="card-body">{project.description}</p>
            <ul className="tag-list">
              {project.techStack.map((tech) => (
                <li key={tech} className="tag">
                  {tech}
                </li>
              ))}
            </ul>
            <div className="card-links">
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  Live Demo
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                >
                  Source Code
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
