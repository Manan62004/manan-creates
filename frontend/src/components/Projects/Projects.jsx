import "./Projects.css";

import { webProjects, videoProjects } from "./Projectka";

const Projects = ({ mode }) => {
  const currentProjects = mode === "web" ? webProjects : videoProjects;

  return (
    <section className="projects">
      <div className="projects-header">
        <p className="projects-tag">FEATURED PROJECTS</p>

        <h2>
          Some of
          <span>MANAN CREATES Best Work</span>
        </h2>
      </div>

      <div className="projects-container">
        {currentProjects.map((project) => (
          <div className="project-card" key={project.id}>
            <div className="project-image">
              <img src={project.image} alt={project.title} />

              <div className="project-overlay btn">View Project →</div>
            </div>

            <div className="project-content">
              <h3>{project.title}</h3>

              <p className="project-category">{project.category}</p>

              <div className="project-tech">{project.tech}</div>

              <div className="project-buttons">
                <div className="project-buttons">
                  {project.Live ? (
                    <button
                      onClick={() =>
                        window.open(
                          project.Live,
                          "_blank",
                          "noopener,noreferrer",
                        )
                      }
                    >
                      Live Demo →
                    </button>
                  ) : (
                    <button disabled>Coming Soon</button>
                  )}

                  {project.github && (
                    <button
                      onClick={() =>
                        window.open(
                          project.github,
                          "_blank",
                          "noopener,noreferrer",
                        )
                      }
                    >
                      GitHub →
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
