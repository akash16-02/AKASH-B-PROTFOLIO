import { useState } from "react";
import "./Roles.css";

const roles = [
  {
    id: 1,
    title: "Java Full Stack Developer",
    category: "SOFTWARE",
    description:
      "A full-stack development role covering application development across frontend and backend technologies.",
    technologies: ["Java", "Spring Boot", "React", "SQL"],
  },
  {
    id: 2,
    title: "Java Developer",
    category: "BACKEND",
    description:
      "A software development role focused on building application logic and backend solutions with Java.",
    technologies: ["Java", "OOP", "Maven"],
  },
  {
    id: 3,
    title: "Backend Developer",
    category: "BACKEND",
    description:
      "A backend-focused role involving server-side application development and API integration.",
    technologies: ["Java", "Spring Boot", "REST API"],
  },
  {
    id: 4,
    title: "Frontend Developer",
    category: "FRONTEND",
    description:
      "A frontend role focused on building responsive and interactive user interfaces.",
    technologies: ["React", "JavaScript", "CSS"],
  },
  {
    id: 5,
    title: "React Developer",
    category: "FRONTEND",
    description:
      "A frontend development role focused on component-based applications using React.",
    technologies: ["React", "JavaScript", "Vite"],
  },
  {
    id: 6,
    title: "Software Developer",
    category: "SOFTWARE",
    description:
      "A software development role focused on creating practical and maintainable digital solutions.",
    technologies: ["Java", "React", "SQL"],
  },
  {
    id: 7,
    title: "Full Stack Engineer",
    category: "SOFTWARE",
    description:
      "A role covering both client-side and server-side application development.",
    technologies: ["Java", "React", "SQL"],
  },
  {
    id: 8,
    title: "API Developer",
    category: "BACKEND",
    description:
      "A role focused on designing and implementing APIs for application communication.",
    technologies: ["REST API", "Java", "Spring Boot"],
  },
  {
    id: 9,
    title: "REST API Developer",
    category: "BACKEND",
    description:
      "A role focused on developing REST-based services and application integrations.",
    technologies: ["REST", "Spring Boot", "Java"],
  },
  {
    id: 10,
    title: "Web Developer",
    category: "WEB",
    description:
      "A web development role focused on creating modern browser-based experiences.",
    technologies: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 11,
    title: "Web Application Developer",
    category: "WEB",
    description:
      "A role focused on developing complete web applications.",
    technologies: ["React", "Java", "SQL"],
  },
  {
    id: 12,
    title: "Application Developer",
    category: "SOFTWARE",
    description:
      "A role focused on application development and implementation.",
    technologies: ["Java", "Spring Boot", "SQL"],
  },
  {
    id: 13,
    title: "Software Engineer",
    category: "SOFTWARE",
    description:
      "A software engineering role focused on designing and developing software solutions.",
    technologies: ["Java", "React", "SQL"],
  },
  {
    id: 14,
    title: "Java Backend Engineer",
    category: "BACKEND",
    description:
      "A backend engineering role centered around Java application development.",
    technologies: ["Java", "Spring Boot", "REST API"],
  },
  {
    id: 15,
    title: "Database Developer",
    category: "DATABASE",
    description:
      "A role focused on application database development and data operations.",
    technologies: ["SQL", "MySQL"],
  },
  {
    id: 16,
    title: "SQL Developer",
    category: "DATABASE",
    description:
      "A database-focused role involving SQL development and database queries.",
    technologies: ["SQL", "MySQL"],
  },
  {
    id: 17,
    title: "UI Developer",
    category: "FRONTEND",
    description:
      "A user-interface development role focused on creating web interfaces.",
    technologies: ["React", "CSS", "JavaScript"],
  },
  {
    id: 18,
    title: "Frontend Engineer",
    category: "FRONTEND",
    description:
      "A frontend engineering role focused on responsive application interfaces.",
    technologies: ["React", "JavaScript", "CSS"],
  },
  {
    id: 19,
    title: "Web Application Engineer",
    category: "WEB",
    description:
      "An engineering role focused on browser-based application development.",
    technologies: ["React", "Java", "REST API"],
  },
  {
    id: 20,
    title: "Application Engineer",
    category: "SOFTWARE",
    description:
      "An application engineering role focused on technical implementation.",
    technologies: ["Java", "React", "SQL"],
  },
  {
    id: 21,
    title: "Technology Developer",
    category: "IT",
    description:
      "A technology-oriented development role focused on software solutions.",
    technologies: ["Java", "React", "SQL"],
  },
  {
    id: 22,
    title: "IT Software Developer",
    category: "IT",
    description:
      "A software development role within an information technology environment.",
    technologies: ["Java", "React", "SQL"],
  },
];

function Roles() {
  const [showAll, setShowAll] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);

  const visibleRoles = showAll ? roles : roles.slice(0, 6);

  return (
    <section id="roles" className="roles-section">
      <div className="roles-container">

        {/* Heading */}
        <div className="roles-heading">
          <span>MY ROLES</span>

          <h2>EXPLORE MY ROLES</h2>

          <p>
            Explore different software and technology
            roles through interactive role cards.
          </p>
        </div>


        {/* Count */}
        <div className="roles-count">
          <strong>{roles.length}+</strong>
          <span>ROLE POSSIBILITIES</span>
        </div>


        {/* Cards */}
        <div className="roles-grid">

          {visibleRoles.map((role, index) => (
            <button
              type="button"
              className="role-card"
              key={role.id}
              onClick={() => setSelectedRole(role)}
            >

              <div className="role-card-top">
                <span className="role-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="role-category">
                  {role.category}
                </span>
              </div>


              <div className="role-card-main">
                <h3>{role.title}</h3>

                <span className="role-arrow">
                  ↗
                </span>
              </div>


              <div className="role-card-bottom">
                <span>VIEW ROLE DETAILS</span>

                <span>→</span>
              </div>

            </button>
          ))}

        </div>


        {/* Explore / Show Less */}
        <div className="roles-action">

          <button
            type="button"
            className="explore-roles-button"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? "SHOW LESS" : "EXPLORE MY ROLES"}

            <span>
              {showAll ? "↑" : "→"}
            </span>
          </button>

        </div>

      </div>


      {/* Role Details Modal */}
      {selectedRole && (
        <div
          className="role-modal"
          onClick={() => setSelectedRole(null)}
        >

          <div
            className="role-modal-content"
            onClick={(event) => event.stopPropagation()}
          >

            <button
              type="button"
              className="role-close"
              onClick={() => setSelectedRole(null)}
              aria-label="Close role details"
            >
              ×
            </button>


            <span className="modal-category">
              {selectedRole.category}
            </span>


            <div className="modal-number">
              ROLE {String(selectedRole.id).padStart(2, "0")}
            </div>


            <h2>
              {selectedRole.title}
            </h2>


            <p>
              {selectedRole.description}
            </p>


            <div className="modal-tech-title">
              RELATED TECHNOLOGIES
            </div>


            <div className="modal-tech-list">

              {selectedRole.technologies.map((technology) => (
                <span key={technology}>
                  {technology}
                </span>
              ))}

            </div>

          </div>

        </div>
      )}

    </section>
  );
}

export default Roles;