import Home from "./components/Home/Home.tsx";
import { Skills } from "./components/Skills/Skills.tsx";
import Roles from "./components/Roles/Roles.tsx";
import Projects from "./components/Projects/Projects.tsx";
import Experience from "./components/Experience/Experience.tsx";
import Reviews from "./components/Reviews/Reviews.tsx";
import Contact from "./components/Contact/Contact.tsx";
import About from "./components/About/About.tsx";

function App() {
  return (
    <div className="app">

      {/* ================= NAVBAR ================= */}

      <header className="navbar">
        <div className="navbar-container">

          {/* LOGO */}

          <a
            href="#home"
            className="navbar-logo"
          >
            AB
          </a>


          {/* NAVIGATION */}

          <nav className="desktop-nav">

            <a href="#home">
              HOME
            </a>

            <a href="#skills">
              SKILLS
            </a>

            <a href="#roles">
              ROLES
            </a>

            <a href="#projects">
              PROJECTS
            </a>

            <a href="#experience">
              EXPERIENCE
            </a>

            <a href="#reviews">
              REVIEWS
            </a>

            <a href="#contact">
              CONTACT
            </a>

            <a href="#about">
              ABOUT
            </a>

          </nav>

        </div>
      </header>


      {/* ================= MAIN CONTENT ================= */}

      <main>

        {/* HOME */}

        <Home />


        {/* SKILLS */}

        <Skills />


        {/* ROLES */}

        <Roles />


        {/* PROJECTS */}

        <Projects />


        {/* EXPERIENCE */}

        <Experience />


        {/* REVIEWS */}

        <Reviews />


        {/* CONTACT */}

        <Contact />


        {/* ABOUT — LAST */}

        <About />

      </main>

    </div>
  );
}

export default App;
