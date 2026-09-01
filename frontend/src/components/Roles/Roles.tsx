import "./Roles.css";

function Roles() {
  return (
    <section id="roles" className="roles-section">
      <div className="roles-container">

        <div className="roles-header">
          <span>WHAT I DO</span>

          <h2>MY ROLES</h2>

          <p>
            Explore my professional roles and areas of expertise.
          </p>
        </div>

        <div className="roles-grid">

          <div className="role-card">
            <h3>Java Full Stack Developer</h3>
            <p>
              Full stack application development using Java,
              backend technologies and modern frontend tools.
            </p>
          </div>

          <div className="role-card">
            <h3>Backend Developer</h3>
            <p>
              Backend application development, APIs,
              business logic and database integration.
            </p>
          </div>

          <div className="role-card">
            <h3>Frontend Developer</h3>
            <p>
              Building responsive and meaningful user
              interfaces with modern frontend technologies.
            </p>
          </div>

          <div className="role-card">
            <h3>Software Developer</h3>
            <p>
              Designing and developing software solutions
              with clean and maintainable code.
            </p>
          </div>

          <div className="role-card">
            <h3>AI Developer</h3>
            <p>
              Exploring artificial intelligence and
              intelligent software solutions.
            </p>
          </div>

          <div className="role-card">
            <h3>Data Analytics Developer</h3>
            <p>
              Working with data, analytics and
              visualization-driven applications.
            </p>
          </div>

        </div>

        <div className="roles-action">
          <button>
            EXPLORE MY ROLES
            <span>→</span>
          </button>
        </div>

      </div>
    </section>
  );
}

export default Roles;