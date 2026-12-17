import "./ProjectsPage.css";

import { webProjects, videoProjects } from "./Projectka";

import { useState } from "react";

const ProjectsPage = () => {
  const [mode, setMode] = useState("web");

  const currentProjects = mode === "web" ? webProjects : videoProjects;

  return (
    <section className={`projects-page ${mode}-mode`}>
      <div className="projects-bg-glow glow-one"></div>
      <div className="projects-bg-glow glow-two"></div>

      {/* HEADER */}

      <div className="projects-page-header">
        <p className="projects-page-tag">OUR WORK</p>

        <h1>
          Work That
          <span>Helps Businesses Stand Out</span>
        </h1>

        <p className="projects-page-subtitle">
          Websites and creative digital experiences built to help businesses
          grow online.
        </p>
      </div>

      {/* MODE SWITCH */}

      <div className="projects-mode">
        <button
          className={mode === "web" ? "active" : ""}
          onClick={() => setMode("web")}
        >
          🌐 Web Development
        </button>

        <button
          className={mode === "video" ? "active" : ""}
          onClick={() => setMode("video")}
        >
          🎬 Video Editing
        </button>
      </div>

      {/* WORK */}

      <div className="projects-work-header">
        <p>FEATURED WORK</p>

        <h2>Selected Projects</h2>
      </div>

      {/* PROJECT GRID */}

      <div className={`projects-page-grid ${mode}-projects`}>
        {currentProjects.map((project) => (
          <div className="projects-page-card" key={`${mode}-${project.id}`}>
            <div className="projects-page-image">
              <img src={project.image} alt={project.title} />
            </div>

            <div className="projects-page-content">
              <p className="project-type">{project.category}</p>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tech">{project.tech}</div>

              <div className="project-actions">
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

export default ProjectsPage;
