import { useEffect, useState } from "react";
import Skills from "../skills/Skills";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronRight,
  Code2,
  Database,
  Layers3,
  Menu,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
// The stylesheet is handled by the bundler and has no TypeScript module declaration.
// @ts-expect-error CSS side-effect imports are not typed by TypeScript.
import "./Home.css";

type NavItem = {
  label: string;
  id: string;
};

const navItems: NavItem[] = [
  { label: "HOME", id: "home" },
  { label: "SKILLS", id: "skills" },
  { label: "PROJECTS", id: "projects" },
  { label: "ACADEMICS", id: "academics" },
  { label: "ROLES", id: "roles" },
  { label: "EXPERIENCE", id: "experience" },
  { label: "CLIENTS", id: "clients" },
  { label: "SERVICES", id: "services" },
  { label: "REVIEWS", id: "reviews" },
  { label: "CONTACT", id: "contact" },
  { label: "ABOUT", id: "about" },
];

const technologies = [
  "JAVA",
  "SPRING BOOT",
  "REACT",
  "JAVASCRIPT",
  "SQL",
  "REST APIs",
  "HTML",
  "CSS",
  "TAILWIND",
  "GIT",
  "VITE",
  "PYTHON",
];

const approach = [
  {
    number: "01",
    title: "THINK",
    description: "Understand the problem before writing the solution.",
  },
  {
    number: "02",
    title: "DESIGN",
    description: "Shape a clear and maintainable technical direction.",
  },
  {
    number: "03",
    title: "BUILD",
    description: "Turn the solution into practical working software.",
  },
  {
    number: "04",
    title: "REFINE",
    description: "Improve the experience through continuous iteration.",
  },
];

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);

  useEffect(() => {
    let scrollTimer: ReturnType<typeof setTimeout>;

    const handleScroll = () => {
      if (window.scrollY <= 20) {
        setShowNavbar(true);
        clearTimeout(scrollTimer);
        return;
      }

      setShowNavbar(false);
      clearTimeout(scrollTimer);

      scrollTimer = setTimeout(() => {
        setShowNavbar(true);
      }, 180);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(scrollTimer);
    };
  }, []);

  const scrollToSection = (id: string) => {
    setMenuOpen(false);

    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <main className="home-page">
      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <nav
        className={`home-navbar ${
          showNavbar ? "navbar-visible" : "navbar-hidden"
        }`}
      >
        <button
          className="home-brand"
          onClick={() => scrollToSection("home")}
          aria-label="Go to home"
        >
          <div className="home-brand">
          <img src="./public/logo.png" alt="AB - Akash B" />
             </div>
          <span className="brand-text">AKASH B</span>
        </button>

        {/* DESKTOP NAVBAR */}
        <div className="desktop-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          className="nav-connect"
          onClick={() => scrollToSection("contact")}
        >
          LET&apos;S TALK
          <ArrowUpRight size={14} />
        </button>

        {/* MOBILE NAVBAR */}
        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {/* =====================================================
          MOBILE MENU
      ===================================================== */}

      {menuOpen && (
        <div className="mobile-menu">
          {navItems.map((item) => (
            <button
              key={item.id}
              className="mobile-nav-item"
              onClick={() => scrollToSection(item.id)}
            >
              {item.label}
            </button>
          ))}

          <button
            className="mobile-talk"
            onClick={() => scrollToSection("contact")}
          >
            LET&apos;S TALK
          </button>
        </div>
      )}

      {/* =====================================================
          HERO
      ===================================================== */}

      <section id="home" className="home-hero">
        <div className="hero-background-grid" />
        <div className="hero-glow" />

        <div className="hero-content">
          <div className="hero-eyebrow">
            JAVA FULL STACK DEVELOPER
          </div>

          <h1>
            BUILDING
            <span className="hero-gradient">
              DIGITAL
            </span>
            <span className="hero-outline">
              EXPERIENCES.
            </span>
          </h1>

          <p className="hero-description">
            Java Full Stack Developer focused on building
            reliable applications, scalable systems and
            purposeful digital products.
          </p>

          <div className="hero-actions">
            <button
              className="primary-button"
              onClick={() => scrollToSection("projects")}
            >
              EXPLORE PROJECTS
              <ArrowUpRight size={16} />
            </button>

            <button
              className="secondary-button"
              onClick={() => scrollToSection("contact")}
            >
              LET&apos;S CONNECT
              <ChevronRight size={16} />
            </button>
          </div>

          <div className="hero-tech-line">
            <span>JAVA</span>
            <span>•</span>
            <span>SPRING BOOT</span>
            <span>•</span>
            <span>REACT</span>
            <span>•</span>
            <span>SQL</span>
            <span>•</span>
            <span>REST APIs</span>
          </div>
        </div>

        {/* =================================================
            3D TECHNOLOGY VISUAL
        ================================================= */}

        <div className="hero-visual">
          <div className="orbit" />
          <div className="orbit" />
          <div className="orbit" />

          <div className="tech-core">
            <span>JAVA</span>
          </div>

          <div className="floating-tech floating-java">
            JAVA
          </div>

          <div className="floating-tech floating-react">
            REACT
          </div>

          <div className="floating-tech floating-api">
            API
          </div>

          <div className="floating-tech floating-sql">
            SQL
          </div>

          <div className="visual-caption">
            FULL STACK ENGINEERING
          </div>
        </div>

        <div className="hero-scroll">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={13} />
        </div>
      </section>

      {/* =====================================================
          CORE EXPERTISE
      ===================================================== */}

      <section id="expertise" className="home-section expertise-section">
        <div className="section-heading">
          <span className="section-kicker">
            CORE EXPERTISE
          </span>

          <h2>
            ENGINEERING WITH
            <br />
            PURPOSE.
          </h2>

          <p>
            Focused on practical software development,
            structured architecture and meaningful digital
            experiences.
          </p>
        </div>

        <div className="expertise-grid">
          <article className="expertise-card expertise-cyan">
            <Code2 size={26} />

            <span>01 / BACKEND</span>

            <h3>BACKEND ENGINEERING</h3>

            <p>
              Building structured backend systems with Java
              and Spring Boot.
            </p>
          </article>

          <article className="expertise-card expertise-violet">
            <Layers3 size={26} />

            <span>02 / FULL STACK</span>

            <h3>FULL STACK DEVELOPMENT</h3>

            <p>
              Connecting thoughtful interfaces with reliable
              application architecture.
            </p>
          </article>

          <article className="expertise-card expertise-amber">
            <Database size={26} />

            <span>03 / DATA</span>

            <h3>API &amp; DATA SYSTEMS</h3>

            <p>
              Designing practical data flows through REST
              APIs and SQL.
            </p>
          </article>
        </div>
      </section>

      {/* =====================================================
          TECHNOLOGY STACK
      ===================================================== */}

      <section
        id="technology"
        className="home-section technology-section"
      >
        <div className="technology-layout">
          <div className="technology-intro">
            <span className="section-kicker">
              TECHNOLOGY STACK
            </span>

            <h3>
              THE STACK
              <br />
              BEHIND THE WORK.
            </h3>

            <p>
              A practical technology foundation covering
              application development, frontend interfaces,
              backend systems, APIs, databases and development
              tooling.
            </p>
          </div>

          <div className="technology-cloud">
            {technologies.map((technology) => (
              <div
                className="technology-pill"
                key={technology}
              >
                {technology}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          ENGINEERING APPROACH
      ===================================================== */}

      <section
        id="approach"
        className="home-section approach-section"
      >
        <div className="section-heading">
          <span className="section-kicker">
            ENGINEERING APPROACH
          </span>

          <h2>
            THINK. DESIGN.
            <br />
            BUILD. REFINE.
          </h2>

          <p>
            Every solution starts with understanding the
            problem, shaping the architecture and refining
            the implementation.
          </p>
        </div>

        <div className="approach-track">
          {approach.map((item) => (
            <article
              className="approach-item"
              key={item.number}
            >
              <span className="approach-number">
                {item.number}
              </span>

              <div className="approach-line" />

              <div className="approach-content">
                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </div>

              <ChevronRight
                className="approach-chevron"
                size={18}
              />
            </article>
          ))}
        </div>
      </section>

      {/* =====================================================
          SELECTED PROJECTS
      ===================================================== */}

      <section
        id="projects"
        className="home-section projects-section"
      >
        <div className="section-heading">
          <span className="section-kicker">
            SELECTED PROJECTS
          </span>

          <h2>
            REAL APPLICATIONS.
            <br />
            REAL IMPLEMENTATION.
          </h2>

          <p>
            Projects will be presented here using actual
            project data, media and verified implementation
            details.
          </p>
        </div>

        <div className="projects-frame">
          <div className="project-placeholder">
            <div className="project-placeholder-glow" />

            <div className="project-placeholder-content">
              <Sparkles size={22} />

              <h3>
                PROJECTS
                <br />
                COMING TO LIFE.
              </h3>

              <p>
                Explore the complete project collection,
                technical implementations, media and
                verified project details.
              </p>

              <button
                className="project-button"
                onClick={() =>
                  scrollToSection("projects")
                }
              >
                VIEW PROJECTS
                <ArrowUpRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section
        id="home-cta"
        className="home-section final-cta-section"
      >
        <div className="cta-glow" />

        <div className="cta-content">
          <span className="section-kicker">
            NEXT STEP
          </span>

          <h2>
            LET&apos;S BUILD
            <br />
            WHAT&apos;S NEXT.
          </h2>

          <p>
            Have an idea, product or opportunity? Let&apos;s
            create something meaningful.
          </p>

          <button
            className="cta-button"
            onClick={() => scrollToSection("contact")}
          >
            START A CONVERSATION
            <ArrowUpRight size={16} />
          </button>

          <div className="cta-bottom">
            JAVA • FULL STACK • ENGINEERING
          </div>
        </div>
      </section>
      <Skills />
    </main>
  );
}

export default Home;