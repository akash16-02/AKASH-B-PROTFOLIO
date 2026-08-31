const Home = () => {
  return (
    <section id="home" className="home-section">

      <div className="home-glow glow-one" />
      <div className="home-glow glow-two" />

      <div className="home-content">

        {/* LEFT CONTENT */}
        <div className="home-text">

          <div className="oval-heading">
            <span>GOOD TO SEE YOU</span>
          </div>

          <p className="hello-text">
            HELLO, I'M
          </p>

          <h1>
            AKASH <span>B</span>
          </h1>

          <h2>
            JAVA FULL STACK DEVELOPER
          </h2>

          <p className="home-description">
            I build reliable, scalable and meaningful digital
            solutions through clean code and modern technology.
          </p>

          <div className="availability">
            <span className="status-dot" />
            AVAILABLE FOR OPPORTUNITIES &amp; COLLABORATION
          </div>

          <div className="home-buttons">

            <a
              href="#projects"
              className="gradient-button"
            >
              VIEW PROJECTS
              <span>→</span>
            </a>

            <a
              href="#contact"
              className="outline-button"
            >
              CONTACT ME
            </a>

          </div>

        </div>

        {/* RIGHT PHOTO */}
        <div className="home-photo-area">

          <div className="photo-ring ring-one" />
          <div className="photo-ring ring-two" />

          <div className="photo-card">
            <img
              src="/images/profile/akash.jpg"
              alt="Akash B"
            />
          </div>

        </div>

      </div>

      {/* TECHNOLOGY HIGHLIGHTS */}
      <div className="home-bottom">

        <div className="info-card">
          <span className="info-number">
            JAVA
          </span>
          <span className="info-label">
            BACKEND
          </span>
        </div>

        <div className="info-card">
          <span className="info-number">
            REACT
          </span>
          <span className="info-label">
            FRONTEND
          </span>
        </div>

        <div className="info-card">
          <span className="info-number">
            SQL
          </span>
          <span className="info-label">
            DATABASE
          </span>
        </div>

        <div className="info-card">
          <span className="info-number">
            REST
          </span>
          <span className="info-label">
            API
          </span>
        </div>

      </div>

    </section>
  );
};

export default Home;

