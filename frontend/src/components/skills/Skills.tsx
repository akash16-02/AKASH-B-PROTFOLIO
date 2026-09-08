
import type { ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  Braces,
  Check,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe2,
  Layers3,
  Network,
  Package,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  TestTube2,
  Workflow,
  Wrench,
  Zap,
} from "lucide-react";
// @ts-expect-error CSS is handled by the bundler and has no TypeScript declarations.
import "./Skills.css";

type Technology = {
  name: string;
  short: string;
  description: string;
  icon: ReactNode;
  category: string;
  accent: "cyan" | "blue" | "violet";
};

type Architecture = {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  icon: ReactNode;
  accent: "cyan" | "blue" | "violet";
  nodes: string[];
  flow: string;
  layer: string;
};

const technologies: Technology[] = [
  {
    name: "JAVA",
    short: "JAVA",
    description:
      "Core programming, object-oriented design and structured application logic.",
    icon: <Braces />,
    category: "BACKEND",
    accent: "cyan",
  },
  {
    name: "SPRING BOOT",
    short: "SPRING",
    description:
      "Layered backend applications, services, APIs and application architecture.",
    icon: <Server />,
    category: "BACKEND",
    accent: "blue",
  },
  {
    name: "REACT",
    short: "REACT",
    description:
      "Component-driven interfaces, state management and interactive experiences.",
    icon: <Boxes />,
    category: "FRONTEND",
    accent: "violet",
  },
  {
    name: "JAVASCRIPT",
    short: "JS",
    description:
      "Interactive browser logic, events, data handling and application behaviour.",
    icon: <Code2 />,
    category: "FRONTEND",
    accent: "cyan",
  },
  {
    name: "REST APIs",
    short: "API",
    description:
      "Structured communication between frontend applications and backend services.",
    icon: <Network />,
    category: "CONNECTIVITY",
    accent: "blue",
  },
  {
    name: "SQL / MYSQL",
    short: "SQL",
    description:
      "Relational data, queries, tables, relationships and persistent storage.",
    icon: <Database />,
    category: "DATA",
    accent: "violet",
  },
  {
    name: "PYTHON",
    short: "PY",
    description:
      "Programming, automation, data-oriented tasks and practical problem solving.",
    icon: <Terminal />,
    category: "PROGRAMMING",
    accent: "cyan",
  },
  {
    name: "HTML / CSS",
    short: "WEB",
    description:
      "Semantic structure, responsive styling and interface foundations.",
    icon: <Globe2 />,
    category: "INTERFACE",
    accent: "blue",
  },
  {
    name: "TAILWIND",
    short: "TW",
    description:
      "Utility-first styling and rapid construction of responsive interfaces.",
    icon: <Layers3 />,
    category: "INTERFACE",
    accent: "violet",
  },
  {
    name: "GIT",
    short: "GIT",
    description:
      "Source control, commits, branches and structured development workflows.",
    icon: <GitBranch />,
    category: "TOOLING",
    accent: "cyan",
  },
  {
    name: "MAVEN",
    short: "MVN",
    description:
      "Java project dependencies, builds and repeatable development workflows.",
    icon: <Package />,
    category: "TOOLING",
    accent: "blue",
  },
  {
    name: "POSTMAN",
    short: "API TEST",
    description:
      "Practical API testing, request validation and backend verification.",
    icon: <TestTube2 />,
    category: "TOOLING",
    accent: "violet",
  },
];

const architectures: Architecture[] = [
  {
    number: "01",
    title: "JAVA",
    subtitle: "CORE PROGRAMMING",
    description:
      "Building structured application logic with object-oriented programming, reusable classes, collections and maintainable code organization.",
    icon: <Braces />,
    accent: "cyan",
    nodes: ["OOP", "CLASSES", "OBJECTS", "COLLECTIONS"],
    flow: "OBJECT → LOGIC → CLASS → APPLICATION",
    layer: "APPLICATION LOGIC",
  },
  {
    number: "02",
    title: "SPRING BOOT",
    subtitle: "BACKEND ENGINEERING",
    description:
      "Creating structured backend applications through controllers, services, repositories, request handling and data access.",
    icon: <Server />,
    accent: "blue",
    nodes: ["CONTROLLER", "SERVICE", "REPOSITORY", "DATA"],
    flow: "REQUEST → SERVICE → DATA → RESPONSE",
    layer: "BACKEND LAYER",
  },
  {
    number: "03",
    title: "REACT",
    subtitle: "FRONTEND EXPERIENCE",
    description:
      "Developing component-driven interfaces where reusable UI elements, state, props and interactions work together.",
    icon: <Boxes />,
    accent: "violet",
    nodes: ["COMPONENT", "PROPS", "STATE", "RENDER"],
    flow: "COMPONENT → STATE → UI → INTERACTION",
    layer: "PRESENTATION LAYER",
  },
  {
    number: "04",
    title: "JAVASCRIPT",
    subtitle: "INTERACTIVE LOGIC",
    description:
      "Building dynamic browser behaviour through events, application logic, data handling and interactive interface patterns.",
    icon: <Code2 />,
    accent: "cyan",
    nodes: ["EVENTS", "LOGIC", "DATA", "DOM"],
    flow: "EVENT → LOGIC → DATA → EXPERIENCE",
    layer: "INTERACTION LAYER",
  },
  {
    number: "05",
    title: "REST APIs",
    subtitle: "APPLICATION CONNECTIVITY",
    description:
      "Connecting frontend applications with backend services through structured HTTP requests, responses and API communication.",
    icon: <Network />,
    accent: "blue",
    nodes: ["REQUEST", "ROUTE", "PROCESS", "RESPONSE"],
    flow: "CLIENT → API → SERVER → RESPONSE",
    layer: "COMMUNICATION LAYER",
  },
  {
    number: "06",
    title: "SQL / MYSQL",
    subtitle: "DATA SYSTEMS",
    description:
      "Working with relational data through tables, queries, relationships and structured database operations.",
    icon: <Database />,
    accent: "violet",
    nodes: ["TABLES", "QUERY", "RELATIONS", "RESULT"],
    flow: "QUERY → TABLE → RELATION → RESULT",
    layer: "DATA LAYER",
  },
  {
    number: "07",
    title: "PYTHON",
    subtitle: "PROGRAMMING & DATA",
    description:
      "Using Python for programming, automation, data-oriented tasks and practical problem-solving workflows.",
    icon: <Terminal />,
    accent: "cyan",
    nodes: ["CODE", "LOGIC", "AUTOMATION", "DATA"],
    flow: "CODE → PROCESS → DATA → SOLUTION",
    layer: "PROGRAMMING LAYER",
  },
  {
    number: "08",
    title: "WEB FOUNDATION",
    subtitle: "INTERFACE ENGINEERING",
    description:
      "Combining HTML, CSS and Tailwind to create structured, responsive and polished web interfaces.",
    icon: <Globe2 />,
    accent: "blue",
    nodes: ["HTML", "CSS", "TAILWIND", "RESPONSIVE"],
    flow: "STRUCTURE → STYLE → UTILITY → UI",
    layer: "UI FOUNDATION",
  },
  {
    number: "09",
    title: "DEVELOPMENT TOOLKIT",
    subtitle: "ENGINEERING WORKFLOW",
    description:
      "Using development tools for dependencies, builds, local development, API testing and project workflows.",
    icon: <Wrench />,
    accent: "violet",
    nodes: ["MAVEN", "VITE", "POSTMAN", "TERMINAL"],
    flow: "CODE → BUILD → TEST → ITERATE",
    layer: "DEVELOPMENT TOOLING",
  },
  {
    number: "10",
    title: "GIT",
    subtitle: "VERSION CONTROL",
    description:
      "Managing source code through repositories, branches, commits and structured version-control workflows.",
    icon: <GitBranch />,
    accent: "cyan",
    nodes: ["REPOSITORY", "BRANCH", "COMMIT", "MERGE"],
    flow: "CHANGE → COMMIT → BRANCH → MERGE",
    layer: "SOURCE CONTROL",
  },
];

const capabilities = [
  "OBJECT-ORIENTED PROGRAMMING",
  "COMPONENT DEVELOPMENT",
  "API INTEGRATION",
  "CRUD OPERATIONS",
  "DATABASE OPERATIONS",
  "RESPONSIVE UI",
  "VERSION CONTROL",
  "APPLICATION LOGIC",
  "BACKEND DEVELOPMENT",
  "FRONTEND DEVELOPMENT",
  "FULL STACK DEVELOPMENT",
  "SOFTWARE ARCHITECTURE",
  "DATA HANDLING",
  "API COMMUNICATION",
  "DEBUGGING",
  "PROBLEM SOLVING",
];

const principles = [
  {
    number: "01",
    title: "STRUCTURE",
    description:
      "Break complex requirements into clear technical layers and manageable components.",
    icon: <Workflow />,
  },
  {
    number: "02",
    title: "LOGIC",
    description:
      "Focus on application behaviour, data flow and meaningful software logic.",
    icon: <Cpu />,
  },
  {
    number: "03",
    title: "RELIABILITY",
    description:
      "Validate functionality and refine implementation through testing and iteration.",
    icon: <ShieldCheck />,
  },
  {
    number: "04",
    title: "SCALABILITY",
    description:
      "Prefer maintainable structures that can evolve as applications and requirements grow.",
    icon: <Layers3 />,
  },
];

function TechnologyCard({
  technology,
  index,
}: {
  technology: Technology;
  index: number;
}) {
  return (
    <article
      className={`technology-card accent-${technology.accent}`}
    >
      <div className="technology-card-number">
        {String(index + 1).padStart(2, "0")}
      </div>

      <div className="technology-card-top">
        <div className="technology-icon">
          {technology.icon}
        </div>

        <span>{technology.category}</span>
      </div>

      <div className="technology-card-body">
        <h4>{technology.name}</h4>

        <p>{technology.description}</p>
      </div>

      <div className="technology-card-bottom">
        <span>{technology.short}</span>
        <ArrowUpRight size={14} />
      </div>

      <div className="technology-card-shine" />
    </article>
  );
}

function ArchitectureCard({
  architecture,
}: {
  architecture: Architecture;
}) {
  return (
    <article
      className={`architecture-card accent-${architecture.accent}`}
    >
      <div className="architecture-card-glow" />

      <div className="architecture-topline">
        <div className="architecture-number">
          {architecture.number}
        </div>

        <div className="architecture-layer">
          {architecture.layer}
        </div>

        <div className="architecture-subtitle">
          {architecture.subtitle}
        </div>
      </div>

      <div className="architecture-heading">
        <div className="architecture-icon">
          {architecture.icon}
        </div>

        <div>
          <h3>{architecture.title}</h3>
          <p>{architecture.description}</p>
        </div>
      </div>

      <div className="architecture-diagram">
        <div className="diagram-header">
          <span>CORE SYSTEM</span>
          <strong>{architecture.title}</strong>
        </div>

        <div className="diagram-line" />

        <div className="diagram-nodes">
          {architecture.nodes.map((node, index) => (
            <div className="diagram-node" key={node}>
              <span>
                {String(index + 1).padStart(2, "0")}
              </span>
              <strong>{node}</strong>
            </div>
          ))}
        </div>

        <div className="diagram-line" />

        <div className="diagram-flow">
          <span>FLOW</span>
          <strong>{architecture.flow}</strong>
        </div>
      </div>
    </article>
  );
}

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-background">
        <div className="skills-noise" />
        <div className="skills-grid" />

        <div className="skills-radial skills-radial-one" />
        <div className="skills-radial skills-radial-two" />
        <div className="skills-radial skills-radial-three" />

        <div className="background-label label-one">
          FULL_STACK_SYSTEM
        </div>

        <div className="background-label label-two">
          JAVA::REACT::API
        </div>

        <div className="background-label label-three">
          DATA::LOGIC::UI
        </div>

        <div className="background-label label-four">
          BUILD::TEST::REFINE
        </div>
      </div>

      <div className="skills-container">

        {/* =====================================================
            HERO
        ===================================================== */}

        <header className="skills-hero">
          <div className="skills-eyebrow">
            <span className="eyebrow-dot" />
            <Sparkles size={13} />
            <span>TECHNOLOGY • ENGINEERING • DEVELOPMENT</span>
          </div>

          <h2>
            SKILLS
            <span>THE TECHNOLOGY BEHIND MY WORK.</span>
          </h2>

          <p>
            A practical technology ecosystem built around backend
            engineering, frontend development, APIs, databases,
            version control and modern application workflows.
          </p>

          <div className="hero-stack-line">
            <span>JAVA</span>
            <i />
            <span>SPRING BOOT</span>
            <i />
            <span>REACT</span>
            <i />
            <span>SQL</span>
            <i />
            <span>REST APIs</span>
          </div>
        </header>


        {/* =====================================================
            TECHNOLOGY CONSTELLATION
        ===================================================== */}

        <section className="constellation-section">
          <div className="section-label">
            <span>00</span>
            <div />
            <strong>TECHNOLOGY CONSTELLATION</strong>
          </div>

          <div className="constellation">
            <div className="constellation-grid" />

            <div className="constellation-orbit orbit-a" />
            <div className="constellation-orbit orbit-b" />
            <div className="constellation-orbit orbit-c" />

            <div className="constellation-core">
              <div className="core-ring">
                <div className="core-content">
                  <Layers3 size={29} />

                  <small>FULL STACK</small>

                  <strong>ENGINEERING</strong>

                  <span>AKASH B</span>

                  <div className="core-status">
                    <i />
                    CONNECTED SYSTEM
                  </div>
                </div>
              </div>
            </div>

            <div className="constellation-node node-java">
              <Braces />
              <span>JAVA</span>
            </div>

            <div className="constellation-node node-spring">
              <Server />
              <span>SPRING BOOT</span>
            </div>

            <div className="constellation-node node-react">
              <Boxes />
              <span>REACT</span>
            </div>

            <div className="constellation-node node-api">
              <Network />
              <span>REST API</span>
            </div>

            <div className="constellation-node node-sql">
              <Database />
              <span>SQL</span>
            </div>

            <div className="constellation-node node-python">
              <Terminal />
              <span>PYTHON</span>
            </div>

            <div className="constellation-particle particle-a" />
            <div className="constellation-particle particle-b" />
            <div className="constellation-particle particle-c" />
            <div className="constellation-particle particle-d" />
          </div>
        </section>


        {/* =====================================================
            TECHNOLOGY MATRIX
        ===================================================== */}

        <section className="technology-section">
          <div className="section-intro">
            <div className="section-index">01</div>

            <div>
              <span>TECHNOLOGY MATRIX</span>

              <h3>
                ONE STACK.
                <strong>MULTIPLE LAYERS.</strong>
              </h3>

              <p>
                Every technology has a purpose. Together they form
                the foundation used to design, build and connect
                practical applications.
              </p>
            </div>
          </div>

          <div className="technology-grid">
            {technologies.map((technology, index) => (
              <TechnologyCard
                key={technology.name}
                technology={technology}
                index={index}
              />
            ))}
          </div>
        </section>


        {/* =====================================================
            ARCHITECTURES
        ===================================================== */}

        <section className="architecture-section">
          <div className="architecture-intro">
            <div className="section-index">02</div>

            <div>
              <span>TECHNOLOGY ARCHITECTURES</span>

              <h3>
                EVERY TECHNOLOGY
                <strong>HAS A ROLE.</strong>
              </h3>

              <p>
                Understanding a technology means understanding where
                it belongs, what it connects to and how it contributes
                to the final application.
              </p>
            </div>
          </div>

          <div className="architecture-grid">
            {architectures.map((architecture) => (
              <ArchitectureCard
                key={architecture.number}
                architecture={architecture}
              />
            ))}
          </div>
        </section>


        {/* =====================================================
            CAPABILITIES
        ===================================================== */}

        <section className="capabilities-section">
          <div className="capabilities-heading">
            <div className="section-index">03</div>

            <div>
              <span>ENGINEERING CAPABILITIES</span>

              <h3>
                MORE THAN
                <strong>JUST TOOLS.</strong>
              </h3>

              <p>
                The technology stack is supported by practical
                development concepts used to turn requirements into
                working software.
              </p>
            </div>
          </div>

          <div className="capability-panel">
            <div className="capability-panel-header">
              <div>
                <span>CAPABILITY MAP</span>
                <strong>WHAT CONNECTS THE STACK.</strong>
              </div>

              <Zap size={18} />
            </div>

            <div className="capability-grid">
              {capabilities.map((capability, index) => (
                <div
                  className="capability-item"
                  key={capability}
                >
                  <span className="capability-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="capability-check">
                    <Check size={10} />
                  </span>

                  <strong>{capability}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* =====================================================
            FULL STACK FLOW
        ===================================================== */}

        <section className="fullstack-section">
          <div className="fullstack-heading">
            <div className="section-index">04</div>

            <div>
              <span>COMPLETE APPLICATION FLOW</span>

              <h3>
                FROM IDEA
                <strong>TO APPLICATION.</strong>
              </h3>

              <p>
                A full-stack application connects user experience,
                frontend logic, APIs, backend processing and
                persistent data into one complete system.
              </p>
            </div>
          </div>

          <div className="application-flow">
            <div className="flow-item">
              <div className="flow-number">01</div>
              <div className="flow-icon">
                <Globe2 />
              </div>
              <strong>USER</strong>
              <span>Experience</span>
            </div>

            <div className="flow-connector">
              <ArrowRight />
              <span>REQUEST</span>
            </div>

            <div className="flow-item">
              <div className="flow-number">02</div>
              <div className="flow-icon">
                <Boxes />
              </div>
              <strong>FRONTEND</strong>
              <span>React • JavaScript</span>
            </div>

            <div className="flow-connector">
              <ArrowRight />
              <span>API CALL</span>
            </div>

            <div className="flow-item">
              <div className="flow-number">03</div>
              <div className="flow-icon">
                <Network />
              </div>
              <strong>REST API</strong>
              <span>Communication</span>
            </div>

            <div className="flow-connector">
              <ArrowRight />
              <span>PROCESS</span>
            </div>

            <div className="flow-item">
              <div className="flow-number">04</div>
              <div className="flow-icon">
                <Server />
              </div>
              <strong>BACKEND</strong>
              <span>Java • Spring Boot</span>
            </div>

            <div className="flow-connector">
              <ArrowRight />
              <span>QUERY</span>
            </div>

            <div className="flow-item">
              <div className="flow-number">05</div>
              <div className="flow-icon">
                <Database />
              </div>
              <strong>DATABASE</strong>
              <span>SQL • MySQL</span>
            </div>
          </div>
        </section>


        {/* =====================================================
            PRINCIPLES
        ===================================================== */}

        <section className="principles-section">
          <div className="principles-heading">
            <span>05 — ENGINEERING PRINCIPLES</span>

            <h3>
              HOW I
              <strong>APPROACH DEVELOPMENT.</strong>
            </h3>
          </div>

          <div className="principles-grid">
            {principles.map((principle) => (
              <article
                className="principle-card"
                key={principle.number}
              >
                <div className="principle-top">
                  <span>{principle.number}</span>

                  <div className="principle-icon">
                    {principle.icon}
                  </div>
                </div>

                <h4>{principle.title}</h4>

                <p>{principle.description}</p>

                <div className="principle-line">
                  <span />
                </div>
              </article>
            ))}
          </div>
        </section>


        {/* =====================================================
            WORKFLOW
        ===================================================== */}

        <section className="workflow-section">
          <div className="workflow-heading">
            <span>06 — DEVELOPMENT MINDSET</span>

            <h3>
              LEARN.
              <strong>BUILD. TEST. IMPROVE.</strong>
            </h3>
          </div>

          <div className="workflow-grid">
            <article className="workflow-card">
              <div className="workflow-card-number">01</div>

              <Terminal />

              <span>UNDERSTAND</span>

              <h4>LEARN</h4>

              <p>
                Understand the problem, requirements and technical
                direction before implementation.
              </p>
            </article>

            <div className="workflow-separator">
              <ArrowRight />
            </div>

            <article className="workflow-card">
              <div className="workflow-card-number">02</div>

              <Package />

              <span>IMPLEMENT</span>

              <h4>BUILD</h4>

              <p>
                Translate the technical direction into practical
                working software.
              </p>
            </article>

            <div className="workflow-separator">
              <ArrowRight />
            </div>

            <article className="workflow-card">
              <div className="workflow-card-number">03</div>

              <TestTube2 />

              <span>VALIDATE</span>

              <h4>TEST</h4>

              <p>
                Validate functionality, behaviour and integration
                across the application.
              </p>
            </article>

            <div className="workflow-separator">
              <ArrowRight />
            </div>

            <article className="workflow-card">
              <div className="workflow-card-number">04</div>

              <GitBranch />

              <span>ITERATE</span>

              <h4>IMPROVE</h4>

              <p>
                Refine implementation through feedback, debugging
                and continuous iteration.
              </p>
            </article>
          </div>
        </section>


        {/* =====================================================
            STACK SIGNATURE
        ===================================================== */}

        <section className="stack-signature">
          <div className="signature-line" />

          <div className="signature-content">
            <span>MY DEVELOPMENT SIGNATURE</span>

            <h3>
              JAVA
              <i>×</i>
              SPRING BOOT
              <i>×</i>
              REACT
            </h3>

            <p>
              Supported by REST APIs, SQL, Git, modern frontend
              technologies and practical engineering workflows.
            </p>

            <div className="signature-stack">
              <span>JAVA</span>
              <span>SPRING BOOT</span>
              <span>REACT</span>
              <span>JAVASCRIPT</span>
              <span>SQL</span>
              <span>REST APIs</span>
              <span>GIT</span>
              <span>PYTHON</span>
            </div>
          </div>

          <div className="signature-line" />
        </section>


        {/* =====================================================
            CLOSING
        ===================================================== */}

        <div className="skills-closing">
          <div className="closing-orbit">
            <div />
          </div>

          <span>
            JAVA • FULL STACK • ENGINEERING
          </span>

          <h3>
            TECHNOLOGY IS
            <strong>THE FOUNDATION.</strong>
          </h3>

          <p>
            The goal is to transform that foundation into reliable,
            maintainable and meaningful software.
          </p>

          <div className="closing-arrow">
            <ArrowDown size={17} />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Skills;

