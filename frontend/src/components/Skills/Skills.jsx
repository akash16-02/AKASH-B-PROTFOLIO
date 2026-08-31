import "./Skills.css";

function Skills() {
  const skills = [
    {
      name: "Java",
      category: "Programming",
      level: "Advanced",
    },
    {
      name: "Spring Boot",
      category: "Backend",
      level: "Advanced",
    },
    {
      name: "React",
      category: "Frontend",
      level: "Intermediate",
    },
    {
      name: "SQL",
      category: "Database",
      level: "Advanced",
    },
  ];

  return (
    <section id="skills" className="skills-section">

      <div className="skills-container">

        <div className="skills-heading">

          <span>MY SKILLS</span>

          <h2>
            TECHNOLOGIES I WORK WITH
          </h2>

          <p>
            Technologies and tools used to build
            modern digital solutions.
          </p>

        </div>


        <div className="skills-grid">

          {skills.map((skill, index) => (

            <div
              className="skill-card"
              key={skill.name}
            >

              <div className="skill-top">

                <span className="skill-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="skill-category">
                  {skill.category}
                </span>

              </div>


              <h3>
                {skill.name}
              </h3>


              <div className="skill-line">
                <span></span>
              </div>


              <div className="skill-bottom">

                <span>
                  LEVEL
                </span>

                <strong>
                  {skill.level}
                </strong>

              </div>

            </div>

          ))}

        </div>


        <div className="skills-action">

          <a
            href="#roles"
            className="skills-button"
          >
            EXPLORE MY ROLES
            <span>→</span>
          </a>

        </div>

      </div>

    </section>
  );
}

export default Skills;