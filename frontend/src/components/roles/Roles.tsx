
import { useMemo, useState, type CSSProperties } from "react";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Cloud,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers3,
  Network,
  Palette,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import "./Roles.css";

type RoleCategory = "All" | "Software" | "AI & Data" | "Cloud & IT" | "Design";

type Role = {
  id: number;
  title: string;
  category: Exclude<RoleCategory, "All">;
  description: string;
  skills: string[];
  icon: typeof Code2;
  accent: string;
  level: string;
};

const roles: Role[] = [
  {
    id: 1,
    title: "Java Developer",
    category: "Software",
    description: "Explore Java programming, object-oriented design, application logic and maintainable software development.",
    skills: ["Java", "OOP", "Collections", "Exception Handling"],
    icon: Code2,
    accent: "blue",
    level: "Development",
  },
  {
    id: 2,
    title: "Full Stack Developer",
    category: "Software",
    description: "Explore how frontend interfaces, backend services and databases work together in a complete application.",
    skills: ["Java", "React", "REST APIs", "SQL"],
    icon: Layers3,
    accent: "violet",
    level: "Full Stack",
  },
  {
    id: 3,
    title: "Backend Developer",
    category: "Software",
    description: "Focus on application logic, API design, validation, data access and reliable server-side systems.",
    skills: ["Java", "Spring Boot", "REST APIs", "SQL"],
    icon: Database,
    accent: "cyan",
    level: "Backend",
  },
  {
    id: 4,
    title: "Frontend Developer",
    category: "Software",
    description: "Build accessible, responsive interfaces with reusable components and clear interaction patterns.",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    icon: Palette,
    accent: "pink",
    level: "Frontend",
  },
  {
    id: 5,
    title: "React Developer",
    category: "Software",
    description: "Explore component-driven user interfaces, state management, reusable UI and client-side interactions.",
    skills: ["React", "TypeScript", "Components", "Hooks"],
    icon: Globe,
    accent: "cyan",
    level: "Frontend",
  },
  {
    id: 6,
    title: "API Developer",
    category: "Software",
    description: "Design API contracts, request validation, error responses and communication between applications.",
    skills: ["REST", "HTTP", "JSON", "Backend"],
    icon: Network,
    accent: "green",
    level: "Integration",
  },
  {
    id: 7,
    title: "Software Engineer",
    category: "Software",
    description: "Explore problem solving, software architecture, implementation and maintainable engineering practices.",
    skills: ["Programming", "Algorithms", "Testing", "Design"],
    icon: Cpu,
    accent: "blue",
    level: "Engineering",
  },
  {
    id: 8,
    title: "Web Developer",
    category: "Software",
    description: "Create web experiences that combine structure, styling, interactions and server integration.",
    skills: ["HTML", "CSS", "JavaScript", "Web APIs"],
    icon: Globe,
    accent: "pink",
    level: "Web",
  },
  {
    id: 9,
    title: "Database Developer",
    category: "Software",
    description: "Explore data modelling, relational structures, query writing and database-backed applications.",
    skills: ["SQL", "Schema Design", "Queries", "Data Integrity"],
    icon: Database,
    accent: "cyan",
    level: "Data",
  },
  {
    id: 10,
    title: "AI Application Developer",
    category: "AI & Data",
    description: "Explore AI-enabled applications and the integration of models or AI services into software.",
    skills: ["Python", "APIs", "AI Services", "Integration"],
    icon: BrainCircuit,
    accent: "violet",
    level: "Artificial Intelligence",
  },
  {
    id: 11,
    title: "Machine Learning Engineer",
    category: "AI & Data",
    description: "Explore data preparation, model training, evaluation and machine-learning application workflows.",
    skills: ["Python", "Data Preparation", "Models", "Evaluation"],
    icon: Cpu,
    accent: "pink",
    level: "Machine Learning",
  },
  {
    id: 12,
    title: "Data Analyst",
    category: "AI & Data",
    description: "Explore data cleaning, querying, analysis and communicating patterns through useful visualisations.",
    skills: ["SQL", "Data Cleaning", "Charts", "Analysis"],
    icon: Database,
    accent: "green",
    level: "Analytics",
  },
  {
    id: 13,
    title: "Business Intelligence Developer",
    category: "AI & Data",
    description: "Explore reporting workflows, structured data, dashboard design and analytical insights.",
    skills: ["SQL", "Reports", "Dashboards", "Data Modelling"],
    icon: Layers3,
    accent: "blue",
    level: "Business Intelligence",
  },
  {
    id: 14,
    title: "Data Engineer",
    category: "AI & Data",
    description: "Explore data ingestion, transformation, pipeline design and dependable data movement.",
    skills: ["SQL", "Python", "ETL", "Data Pipelines"],
    icon: Network,
    accent: "cyan",
    level: "Data Engineering",
  },
  {
    id: 15,
    title: "Cloud Engineer",
    category: "Cloud & IT",
    description: "Explore cloud infrastructure, deployment workflows, application hosting and resource management.",
    skills: ["Cloud Concepts", "Deployment", "Networking", "Monitoring"],
    icon: Cloud,
    accent: "cyan",
    level: "Cloud",
  },
  {
    id: 16,
    title: "DevOps Engineer",
    category: "Cloud & IT",
    description: "Explore build automation, delivery pipelines, deployment processes and operational reliability.",
    skills: ["Git", "CI/CD", "Automation", "Monitoring"],
    icon: Zap,
    accent: "orange",
    level: "DevOps",
  },
  {
    id: 17,
    title: "Cybersecurity Analyst",
    category: "Cloud & IT",
    description: "Explore security fundamentals, threat awareness, access control and secure application practices.",
    skills: ["Security Basics", "Networking", "Access Control", "Risk"],
    icon: ShieldCheck,
    accent: "green",
    level: "Security",
  },
  {
    id: 18,
    title: "Systems Engineer",
    category: "Cloud & IT",
    description: "Explore operating systems, troubleshooting, system configuration and infrastructure fundamentals.",
    skills: ["Operating Systems", "Networking", "Troubleshooting", "Scripting"],
    icon: BriefcaseBusiness,
    accent: "blue",
    level: "IT Systems",
  },
  {
    id: 19,
    title: "UI/UX Designer",
    category: "Design",
    description: "Explore user journeys, information hierarchy, interface layouts and usability-focused design.",
    skills: ["Wireframes", "Prototyping", "Accessibility", "Usability"],
    icon: Palette,
    accent: "pink",
    level: "Product Design",
  },
  {
    id: 20,
    title: "Mobile App Developer",
    category: "Software",
    description: "Explore mobile application interfaces, device-friendly experiences and application integration.",
    skills: ["Mobile UI", "App Logic", "APIs", "Testing"],
    icon: Smartphone,
    accent: "violet",
    level: "Mobile",
  },
];

const categories: RoleCategory[] = [
  "All",
  "Software",
  "AI & Data",
  "Cloud & IT",
  "Design",
];

const visibleInitially = 6;

export default function Roles() {
  const [activeCategory, setActiveCategory] =
    useState<RoleCategory>("All");
  const [searchText, setSearchText] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);

  const filteredRoles = useMemo(() => {
    const query = searchText.trim().toLowerCase();

    return roles.filter((role) => {
      const matchesCategory =
        activeCategory === "All" || role.category === activeCategory;

      const searchableText = [
        role.title,
        role.category,
        role.description,
        role.level,
        ...role.skills,
      ]
        .join(" ")
        .toLowerCase();

      return matchesCategory && (!query || searchableText.includes(query));
    });
  }, [activeCategory, searchText]);

  const displayedRoles =
    showAll || searchText.trim() || activeCategory !== "All"
      ? filteredRoles
      : filteredRoles.slice(0, visibleInitially);

  const resetFilters = () => {
    setActiveCategory("All");
    setSearchText("");
    setShowAll(false);
  };

  return (
    <section className="roles-page" id="roles">
      <div className="roles-ambient roles-ambient-one" />
      <div className="roles-ambient roles-ambient-two" />
      <div className="roles-grid-texture" />

      <div className="roles-container">
        <header className="roles-header">
          <div className="roles-eyebrow">
            <span className="roles-eyebrow-dot" />
            <Sparkles size={14} />
            <span>EXPLORE CAREER PATHS</span>
          </div>

          <h2 className="roles-heading">
            Discover Your
            <span className="roles-heading-gradient"> Possibilities.</span>
          </h2>

          <p className="roles-subtitle">
            Explore software, AI, data, cloud and design role categories.
            Select a card to discover its focus areas and related skills.
          </p>

          <div className="roles-heading-line">
            <span />
            <Sparkles size={15} />
            <span />
          </div>
        </header>

        <div className="roles-control-panel">
          <div className="roles-search">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              aria-label="Search roles"
              placeholder="Search roles, categories or skills..."
              value={searchText}
              onChange={(event) => {
                setSearchText(event.target.value);
                setShowAll(true);
              }}
            />
            {searchText && (
              <button
                className="roles-search-clear"
                onClick={() => setSearchText("")}
                aria-label="Clear search"
                type="button"
              >
                <X size={16} />
              </button>
            )}
          </div>

          <div className="roles-category-list" aria-label="Filter by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`roles-category ${
                  activeCategory === category ? "is-active" : ""
                }`}
                onClick={() => {
                  setActiveCategory(category);
                  setShowAll(category !== "All" || Boolean(searchText.trim()));
                }}
                aria-pressed={activeCategory === category}
              >
                {category === "All" && <Layers3 size={14} />}
                {category === "Software" && <Code2 size={14} />}
                {category === "AI & Data" && <BrainCircuit size={14} />}
                {category === "Cloud & IT" && <Cloud size={14} />}
                {category === "Design" && <Palette size={14} />}
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="roles-results-bar">
          <div>
            <span className="roles-results-label">ROLE DIRECTORY</span>
            <span className="roles-results-count">
              {displayedRoles.length.toString().padStart(2, "0")}{" "}
              <span>/ {filteredRoles.length.toString().padStart(2, "0")}</span>
            </span>
          </div>
          <span className="roles-results-note">
            <span className="roles-live-dot" />
            {searchText || activeCategory !== "All"
              ? "FILTERED RESULTS"
              : "EXPLORE BY INTEREST"}
          </span>
        </div>

        {displayedRoles.length > 0 ? (
          <div className="roles-grid">
            {displayedRoles.map((role, index) => {
              const Icon = role.icon;

              return (
                <button
                  type="button"
                  className={`role-card role-accent-${role.accent}`}
                  key={role.id}
                  onClick={() => setSelectedRole(role)}
                  style={
                    { "--role-index": index } as CSSProperties
                  }
                  aria-label={`Explore ${role.title}`}
                >
                  <span className="role-card-top">
                    <span className="role-card-number">
                      {String(role.id).padStart(2, "0")}
                    </span>
                    <span className="role-card-arrow">
                      <ArrowUpRight size={18} />
                    </span>
                  </span>

                  <span className="role-icon-stage">
                    <span className="role-icon-orbit role-icon-orbit-one" />
                    <span className="role-icon-orbit role-icon-orbit-two" />
                    <span className="role-icon-core">
                      <Icon size={31} strokeWidth={1.65} />
                    </span>
                    <span className="role-icon-spark role-icon-spark-one" />
                    <span className="role-icon-spark role-icon-spark-two" />
                  </span>

                  <span className="role-card-category">{role.category}</span>
                  <span className="role-card-title">{role.title}</span>
                  <span className="role-card-description">
                    {role.description}
                  </span>

                  <span className="role-card-bottom">
                    <span className="role-card-explore">
                      EXPLORE ROLE <ArrowRight size={14} />
                    </span>
                    <span className="role-card-mini-icon">
                      <ArrowDownRight size={17} />
                    </span>
                  </span>
                  <span className="role-card-shine" />
                </button>
              );
            })}
          </div>
        ) : (
          <div className="roles-empty">
            <Search size={30} />
            <h3>No matching roles</h3>
            <p>Try a different search term or category.</p>
            <button type="button" onClick={resetFilters}>
              Clear filters <ArrowRight size={15} />
            </button>
          </div>
        )}

        {!searchText.trim() && activeCategory === "All" && (
          <div className="roles-explore-wrap">
            <button
              type="button"
              className="roles-explore-button"
              onClick={() => setShowAll((current) => !current)}
              aria-expanded={showAll}
            >
              <span className="roles-explore-icon">
                {showAll ? <Check size={19} /> : <Sparkles size={19} />}
              </span>
              <span>
                <strong>
                  {showAll ? "SHOW LESS" : "EXPLORE ALL ROLES"}
                </strong>
                <small>
                  {showAll
                    ? "Return to the featured selection"
                    : `Discover all ${roles.length} role categories and paths`}
                </small>
              </span>
              <span className="roles-explore-arrow">
                {showAll ? <ChevronDown className="is-rotated" /> : <ArrowRight />}
              </span>
            </button>
          </div>
        )}

        <div className="roles-bottom-note">
          <span className="roles-bottom-line" />
          <span>
            <ShieldCheck size={14} />
            ROLE EXPLORATION DIRECTORY
          </span>
          <span className="roles-bottom-line" />
        </div>
      </div>

      {selectedRole && (
        <div
          className="role-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedRole(null);
            }
          }}
          role="presentation"
        >
          <section
            className={`role-modal role-accent-${selectedRole.accent}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="role-modal-title"
          >
            <button
              className="role-modal-close"
              type="button"
              onClick={() => setSelectedRole(null)}
              aria-label="Close role details"
            >
              <X size={20} />
            </button>

            <div className="role-modal-overline">
              <span className="roles-live-dot" />
              ROLE DETAILS
              <span className="role-modal-id">
                #{String(selectedRole.id).padStart(2, "0")}
              </span>
            </div>

            <div className="role-modal-icon">
              {(() => {
                const Icon = selectedRole.icon;
                return <Icon size={36} strokeWidth={1.6} />;
              })()}
            </div>

            <span className="role-card-category">
              {selectedRole.category}
            </span>

            <h3 id="role-modal-title">{selectedRole.title}</h3>
            <p className="role-modal-description">
              {selectedRole.description}
            </p>

            <div className="role-modal-focus">
              <span>ROLE FOCUS</span>
              <strong>{selectedRole.level}</strong>
            </div>

            <div className="role-modal-skills-title">
              <Layers3 size={16} />
              RELATED SKILLS
            </div>

            <div className="role-modal-skills">
              {selectedRole.skills.map((skill) => (
                <span key={skill}>
                  <Check size={13} />
                  {skill}
                </span>
              ))}
            </div>

            <button
              type="button"
              className="role-modal-back"
              onClick={() => setSelectedRole(null)}
            >
              <ArrowLeft size={16} /> Back to roles
            </button>
          </section>
        </div>
      )}
    </section>
  );
}
