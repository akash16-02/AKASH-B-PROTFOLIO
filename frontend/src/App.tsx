import Home from "./components/Home/Home";
import Skills from "./components/Skills/Skills";
import Roles from "./components/Roles/Roles";
import Projects from "./components/Projects/Projects";
import Experience from "./components/Experience/Experience";
import Reviews from "./components/Reviews/Reviews";
import Contact from "./components/Contact/Contact";
import About from "./components/About/About";

function App() {
  return (
    <div className="app">

      {/* ================= NAVBAR ================= */}

      <header className="navbar">
        <div className="navbar-container">

          <a href="#home" className="navbar-logo">
            AB
          </a>

          <nav className="desktop-nav">
            <a href="#home">HOME</a>
            <a href="#skills">SKILLS</a>
            <a href="#roles">ROLES</a>
            <a href="#projects">PROJECTS</a>
            <a href="#experience">EXPERIENCE</a>
            <a href="#reviews">REVIEWS</a>
            <a href="#contact">CONTACT</a>
            <a href="#about">ABOUT</a>
          </nav>

        </div>
      </header>


      {/* ================= PORTFOLIO ================= */}

      <main>

        <Home />

        <Skills />

        <Roles />

        <Projects />

        <Experience />

        <Reviews />

        <Contact />

        <About />

      </main>

    </div>
  );
}

export default App;