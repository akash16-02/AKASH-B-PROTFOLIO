import "./Projects.css";

type Project = {
  number: string;
  title: string;
  description: string;
  technologies: string[];
};

const projects: Project[] = [
  {
    number: "01",
    title: "STUDENT PERFORMANCE DASHBOARD",
    description:
      "A data-driven dashboard designed to analyze student performance using Python-based data analysis and visualization.",
    technologies: ["Python", "Pandas", "Matplotlib"],
  },
  {
    number: "02",
    title: "PERSONAL PORTFOLIO WEBSITE",
    description:
      "A responsive personal portfolio website created to showcase professional information, skills and projects.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
  },
];

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">

        <div className="projects-heading">
          <span className="projects-label">SELECTED WORK</span>

          <h2>
            MY <span>PROJECTS</span>
          </h2>

          <p>
            A collection of projects built through development,
            creativity and continuous learning.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>

              <div className="project-top">
                <span className="project-number">
                  {project.number}
                </span>

                <span className="project-arrow">↗</span>
              </div>

              <div className="project-content">

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="technology-list">
                  {project.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

              </div>

              <div className="project-line" />

            </article>
          ))}
        </div>

        <div className="projects-footer">
          <span>02 PROJECTS</span>
          <span>BUILD • LEARN • IMPROVE</span>
        </div>

      </div>
    </section>
  );
}

export default Projects;