import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  GitBranch,
  Play,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
// CSS is handled by the bundler and does not have a TypeScript module declaration.
// @ts-ignore
import "./Projects.css";

type ProjectMedia = {
  id: number | string;
  type: "image" | "video";
  url: string;
  title?: string;
};

type Project = {
  id: number | string;
  title: string;
  description: string;
  technologies: string[];
  media: ProjectMedia[];
  githubUrl?: string;
  liveUrl?: string;
  published?: boolean;
};

const API_URL = "/api/projects";

function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mediaIndex, setMediaIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const pointerStartX = useRef<number | null>(null);
  const isDragging = useRef(false);

  useEffect(() => {
    let mounted = true;

    const loadProjects = async () => {
      try {
        setLoading(true);

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to load projects");
        }

        const data = await response.json();

        if (!mounted) return;

        const normalized: Project[] = Array.isArray(data)
          ? data
              .filter((project) => project?.published !== false)
              .map((project) => ({
                id: project.id,
                title: project.title ?? "",
                description: project.description ?? "",
                technologies: Array.isArray(project.technologies)
                  ? project.technologies
                  : [],
                media: Array.isArray(project.media)
                  ? project.media.filter(
                      (item: ProjectMedia) =>
                        item &&
                        (item.type === "image" || item.type === "video") &&
                        item.url
                    )
                  : [],
                githubUrl: project.githubUrl,
                liveUrl: project.liveUrl,
                published: project.published,
              }))
          : [];

        setProjects(normalized);
      } catch (error) {
        console.error("Projects loading error:", error);

        if (mounted) {
          setProjects([]);
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    loadProjects();

    return () => {
      mounted = false;
    };
  }, []);

  const projectCount = projects.length;

  const activeProject = projects[activeIndex];

  const previousIndex =
    projectCount > 0
      ? (activeIndex - 1 + projectCount) % projectCount
      : 0;

  const nextIndex =
    projectCount > 0 ? (activeIndex + 1) % projectCount : 0;

  const previousProject =
    projectCount > 0 ? projects[previousIndex] : undefined;

  const nextProject =
    projectCount > 0 ? projects[nextIndex] : undefined;

  const activeMedia = activeProject?.media ?? [];

  const currentMedia =
    activeMedia.length > 0 ? activeMedia[mediaIndex] : undefined;

  const featuredProject = useMemo(() => {
    return projects[0];
  }, [projects]);

  useEffect(() => {
    setMediaIndex(0);
  }, [activeIndex]);

  useEffect(() => {
    if (mediaIndex >= activeMedia.length) {
      setMediaIndex(0);
    }
  }, [activeMedia.length, mediaIndex]);

  const goToProject = (index: number) => {
    if (projectCount === 0) return;

    const normalizedIndex =
      (index + projectCount) % projectCount;

    setActiveIndex(normalizedIndex);
    setMediaIndex(0);
  };

  const goPreviousProject = () => {
    goToProject(activeIndex - 1);
  };

  const goNextProject = () => {
    goToProject(activeIndex + 1);
  };

  const goPreviousMedia = () => {
    if (activeMedia.length === 0) return;

    setMediaIndex(
      (current) =>
        (current - 1 + activeMedia.length) %
        activeMedia.length
    );
  };

  const goNextMedia = () => {
    if (activeMedia.length === 0) return;

    setMediaIndex(
      (current) =>
        (current + 1) % activeMedia.length
    );
  };

  const selectMedia = (index: number) => {
    setMediaIndex(index);
  };

  const handleTouchStart = (
    event: React.TouchEvent<HTMLDivElement>
  ) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
    touchEndX.current = null;
  };

  const handleTouchMove = (
    event: React.TouchEvent<HTMLDivElement>
  ) => {
    touchEndX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = () => {
    if (
      touchStartX.current === null ||
      touchEndX.current === null
    ) {
      return;
    }

    const distance =
      touchStartX.current - touchEndX.current;

    if (Math.abs(distance) < 45) return;

    if (distance > 0) {
      goNextProject();
    } else {
      goPreviousProject();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  const handlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    pointerStartX.current = event.clientX;
    isDragging.current = true;
  };

  const handlePointerUp = (
    event: React.PointerEvent<HTMLDivElement>
  ) => {
    if (
      !isDragging.current ||
      pointerStartX.current === null
    ) {
      return;
    }

    const distance =
      pointerStartX.current - event.clientX;

    if (Math.abs(distance) >= 50) {
      if (distance > 0) {
        goNextProject();
      } else {
        goPreviousProject();
      }
    }

    pointerStartX.current = null;
    isDragging.current = false;
  };

  const handlePointerCancel = () => {
    pointerStartX.current = null;
    isDragging.current = false;
  };

  const getCollectionStyle = (index: number) => {
    if (projectCount === 0) {
      return {};
    }

    let difference = index - activeIndex;

    if (difference > projectCount / 2) {
      difference -= projectCount;
    }

    if (difference < -projectCount / 2) {
      difference += projectCount;
    }

    const absDifference = Math.abs(difference);

    if (absDifference > 2) {
      return {
        opacity: 0,
        pointerEvents: "none" as const,
        transform: `translateX(${difference > 0 ? 180 : -180}px)
                    translateZ(-500px)
                    scale(0.55)
                    rotateY(${difference > 0 ? -35 : 35}deg)`,
      };
    }

    if (difference === 0) {
      return {
        opacity: 1,
        zIndex: 5,
        transform:
          "translateX(0px) translateZ(0px) scale(1) rotateY(0deg)",
      };
    }

    const side = difference > 0 ? 1 : -1;

    return {
      opacity: absDifference === 1 ? 0.65 : 0.3,
      zIndex: 5 - absDifference,
      transform: `
        translateX(${side * 250}px)
        translateZ(-${absDifference * 130}px)
        scale(${absDifference === 1 ? 0.78 : 0.62})
        rotateY(${side * -22}deg)
      `,
    };
  };

  const renderMedia = (
    media: ProjectMedia,
    className: string
  ) => {
    if (media.type === "video") {
      return (
        <div className={`${className} project-video-wrap`}>
          <video
            src={media.url}
            className="project-media-video"
            controls
            playsInline
            preload="metadata"
          />

          <div className="project-video-label">
            <Play size={13} />
            VIDEO
          </div>
        </div>
      );
    }

    return (
      <img
        src={media.url}
        alt={media.title || activeProject?.title || "Project media"}
        className={className}
        draggable={false}
      />
    );
  };

  if (loading) {
    return (
      <section
        id="projects"
        className="projects-section projects-loading-section"
      >
        <div className="projects-background">
          <div className="projects-grid" />
          <div className="projects-glow projects-glow-one" />
          <div className="projects-glow projects-glow-two" />
        </div>

        <div className="projects-container">
          <div className="projects-loading">
            <span className="projects-loading-dot" />
            LOADING PROJECTS
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="projects-section">
      <div className="projects-background">
        <div className="projects-grid" />
        <div className="projects-noise" />

        <div className="projects-glow projects-glow-one" />
        <div className="projects-glow projects-glow-two" />
        <div className="projects-glow projects-glow-three" />

        <span className="projects-bg-label projects-bg-label-one">
          SOFTWARE
        </span>

        <span className="projects-bg-label projects-bg-label-two">
          ENGINEERING
        </span>

        <span className="projects-bg-label projects-bg-label-three">
          100+
        </span>
      </div>

      <div className="projects-container">

        {/* =====================================================
            HEADER
        ====================================================== */}

        <header className="projects-header">
          <div className="projects-header-top">
            <span className="projects-kicker">
              <span className="projects-kicker-line" />
              PROJECTS
            </span>

            <span className="projects-count">
              {projectCount > 0
                ? `${projectCount} PROJECT${
                    projectCount === 1 ? "" : "S"
                  }`
                : "0 PROJECTS"}
            </span>
          </div>

          <h2 className="projects-title">
            <span>SELECTED</span>
            <strong>WORK</strong>
          </h2>

          <div className="projects-headline">
            <span>REAL APPLICATIONS.</span>
            <span>REAL IMPLEMENTATION.</span>
          </div>

          <p className="projects-intro">
            A collection of practical software projects and
            meaningful digital solutions built through modern
            technologies.
          </p>
        </header>

        {projectCount === 0 ? (
          <div className="projects-empty">
            <div className="projects-empty-number">00</div>

            <div>
              <span>PROJECT COLLECTION</span>
              <h3>PROJECTS WILL APPEAR HERE</h3>
              <p>
                Published projects added through the Admin
                system will automatically appear in this
                collection.
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* =================================================
                FEATURED PROJECT
            ================================================== */}

            <section className="featured-project-section">
              <div className="section-heading">
                <span className="section-heading-number">
                  01
                </span>

                <div>
                  <span className="section-heading-kicker">
                    FEATURED PROJECT
                  </span>
                  <h3>ACTIVE WORK</h3>
                </div>
              </div>

              <div className="featured-project">
                <div className="featured-media-panel">
                  <div className="featured-media-frame">
                    {featuredProject?.media?.[0] ? (
                      renderMedia(
                        featuredProject.media[0],
                        "featured-media"
                      )
                    ) : (
                      <div className="media-placeholder">
                        <span>PROJECT MEDIA</span>
                        <small>
                          IMAGE / VIDEO
                        </small>
                      </div>
                    )}

                    <div className="media-corner media-corner-one" />
                    <div className="media-corner media-corner-two" />
                    <div className="media-corner media-corner-three" />
                    <div className="media-corner media-corner-four" />

                    <div className="featured-media-status">
                      <span />
                      FEATURED
                    </div>
                  </div>

                  <div className="featured-media-footer">
                    <span>
                      {featuredProject?.media?.length || 0} MEDIA
                    </span>

                    <span>
                      {featuredProject?.media?.some(
                        (media) => media.type === "video"
                      )
                        ? "IMAGE / VIDEO"
                        : "IMAGE"}
                    </span>
                  </div>
                </div>

                <div className="featured-info-panel">
                  <div className="project-index">
                    PROJECT 01
                  </div>

                  <h3>
                    {featuredProject?.title ||
                      "PROJECT NAME"}
                  </h3>

                  <p>
                    {featuredProject?.description ||
                      "Project description and implementation."}
                  </p>

                  <div className="featured-tech">
                    <span>TECHNOLOGIES</span>

                    <div className="technology-list">
                      {(
                        featuredProject?.technologies || []
                      ).map((technology) => (
                        <span key={technology}>
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="featured-actions">
                    {featuredProject?.liveUrl && (
                      <a
                        href={featuredProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-primary-action"
                      >
                        VIEW PROJECT
                        <ExternalLink size={15} />
                      </a>
                    )}

                    {featuredProject?.githubUrl && (
                      <a
                        href={featuredProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-secondary-action"
                      >
                        <GitBranch size={15} />
                        GITHUB
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* =================================================
                PROJECT COLLECTION
            ================================================== */}

            <section className="collection-section">
              <div className="section-heading">
                <span className="section-heading-number">
                  02
                </span>

                <div>
                  <span className="section-heading-kicker">
                    PROJECT COLLECTION
                  </span>
                  <h3>EXPLORE THE WORK</h3>
                </div>
              </div>

              <div
                className="project-collection"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerCancel}
              >
                <div className="collection-stage">
                  {projects.map((project, index) => {
                    const style =
                      getCollectionStyle(index);

                    return (
                      <article
                        key={project.id}
                        className={`collection-card ${
                          index === activeIndex
                            ? "collection-card-active"
                            : ""
                        }`}
                        style={style}
                        onClick={() =>
                          goToProject(index)
                        }
                      >
                        <div className="collection-card-inner">
                          <div className="collection-card-top">
                            <span>
                              PROJECT{" "}
                              {String(index + 1).padStart(
                                2,
                                "0"
                              )}
                            </span>

                            {index === activeIndex && (
                              <span className="active-label">
                                ACTIVE
                              </span>
                            )}
                          </div>

                          <div className="collection-card-media">
                            {project.media?.[0] ? (
                              project.media[0].type ===
                              "video" ? (
                                <div className="collection-video-preview">
                                  <video
                                    src={
                                      project.media[0].url
                                    }
                                    muted
                                    playsInline
                                    preload="metadata"
                                  />
                                  <Play
                                    size={20}
                                    className="collection-play"
                                  />
                                </div>
                              ) : (
                                <img
                                  src={
                                    project.media[0].url
                                  }
                                  alt={project.title}
                                  draggable={false}
                                />
                              )
                            ) : (
                              <div className="collection-no-media">
                                PREVIEW
                              </div>
                            )}
                          </div>

                          <div className="collection-card-content">
                            <h4>{project.title}</h4>

                            <p>
                              {project.description}
                            </p>

                            <div className="collection-card-tech">
                              {project.technologies
                                .slice(0, 3)
                                .map((technology) => (
                                  <span key={technology}>
                                    {technology}
                                  </span>
                                ))}
                            </div>

                            <span className="collection-explore">
                              EXPLORE
                              <ArrowRight size={14} />
                            </span>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>

                <div className="collection-instruction">
                  <span className="instruction-arrow">
                    ←
                  </span>

                  <span>DRAG / SWIPE</span>

                  <span className="instruction-arrow">
                    →
                  </span>
                </div>

                <div className="collection-pagination">
                  <span>
                    {String(activeIndex + 1).padStart(
                      2,
                      "0"
                    )}
                  </span>

                  <div className="pagination-line">
                    <div
                      className="pagination-progress"
                      style={{
                        width: `${
                          ((activeIndex + 1) /
                            projectCount) *
                          100
                        }%`,
                      }}
                    />
                  </div>

                  <span>
                    {String(projectCount).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </section>

            {/* =================================================
                ACTIVE PROJECT MEDIA
            ================================================== */}

            <section className="active-media-section">
              <div className="section-heading">
                <span className="section-heading-number">
                  03
                </span>

                <div>
                  <span className="section-heading-kicker">
                    ACTIVE PROJECT MEDIA
                  </span>
                  <h3>ALL ADMIN ADDED MEDIA</h3>
                </div>
              </div>

              <div className="active-media-layout">
                <div className="active-media-main">
                  <div className="active-media-frame">
                    {currentMedia ? (
                      renderMedia(
                        currentMedia,
                        "active-project-media"
                      )
                    ) : (
                      <div className="media-placeholder">
                        <span>IMAGE / VIDEO</span>
                      </div>
                    )}

                    <button
                      type="button"
                      className="media-nav media-nav-left"
                      onClick={goPreviousMedia}
                      aria-label="Previous media"
                    >
                      <ArrowLeft size={18} />
                    </button>

                    <button
                      type="button"
                      className="media-nav media-nav-right"
                      onClick={goNextMedia}
                      aria-label="Next media"
                    >
                      <ArrowRight size={18} />
                    </button>

                    <div className="active-media-project-label">
                      PROJECT{" "}
                      {String(activeIndex + 1).padStart(
                        2,
                        "0"
                      )}
                    </div>
                  </div>

                  <div className="active-media-controls">
                    <button
                      type="button"
                      onClick={goPreviousMedia}
                      aria-label="Previous media"
                    >
                      <ArrowLeft size={16} />
                    </button>

                    <div className="media-dots">
                      {activeMedia.map((media, index) => (
                        <button
                          key={media.id}
                          type="button"
                          className={
                            index === mediaIndex
                              ? "media-dot active"
                              : "media-dot"
                          }
                          onClick={() =>
                            selectMedia(index)
                          }
                          aria-label={`View media ${
                            index + 1
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={goNextMedia}
                      aria-label="Next media"
                    >
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>

                <aside className="media-side-info">
                  <span>ACTIVE PROJECT</span>

                  <strong>
                    {activeProject.title}
                  </strong>

                  <p>
                    {activeMedia.length} media item
                    {activeMedia.length === 1 ? "" : "s"}{" "}
                    added by Admin.
                  </p>

                  <div className="media-type-summary">
                    <div>
                      <span>IMAGES</span>
                      <strong>
                        {
                          activeMedia.filter(
                            (item) =>
                              item.type === "image"
                          ).length
                        }
                      </strong>
                    </div>

                    <div>
                      <span>VIDEOS</span>
                      <strong>
                        {
                          activeMedia.filter(
                            (item) =>
                              item.type === "video"
                          ).length
                        }
                      </strong>
                    </div>
                  </div>
                </aside>
              </div>
            </section>

            {/* =================================================
                PROJECT DETAILS
            ================================================== */}

            <section className="details-section">
              <div className="section-heading">
                <span className="section-heading-number">
                  04
                </span>

                <div>
                  <span className="section-heading-kicker">
                    PROJECT DETAILS
                  </span>
                  <h3>THE IMPLEMENTATION</h3>
                </div>
              </div>

              <div className="details-layout">
                <div className="details-active-card">
                  <span className="details-label">
                    ACTIVE PROJECT
                  </span>

                  <div className="details-project-number">
                    PROJECT{" "}
                    {String(activeIndex + 1).padStart(
                      2,
                      "0"
                    )}
                  </div>

                  <div className="details-current">
                    <span />
                    CURRENT
                  </div>

                  <div className="details-card-line" />
                </div>

                <div className="details-content">
                  <div className="details-project-header">
                    <span>
                      PROJECT{" "}
                      {String(activeIndex + 1).padStart(
                        2,
                        "0"
                      )}
                    </span>

                    <span>
                      {activeProject.title}
                    </span>
                  </div>

                  <h3>{activeProject.title}</h3>

                  <p>
                    {activeProject.description}
                  </p>

                  <div className="details-technologies">
                    <span>TECHNOLOGIES</span>

                    <div>
                      {activeProject.technologies.map(
                        (technology) => (
                          <span key={technology}>
                            {technology}
                          </span>
                        )
                      )}
                    </div>
                  </div>

                  <div className="details-links">
                    {activeProject.githubUrl && (
                      <a
                        href={
                          activeProject.githubUrl
                        }
                        target="_blank"
                        rel="noreferrer"
                      >
                        <GitBranch size={16} />
                        GITHUB
                        <ExternalLink
                          size={13}
                        />
                      </a>
                    )}

                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <ExternalLink size={16} />
                        LIVE PROJECT
                        <ExternalLink
                          size={13}
                        />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* =================================================
                PROJECT NAVIGATION
            ================================================== */}

            <section className="project-navigation">
              <button
                type="button"
                onClick={goPreviousProject}
                className="project-navigation-button"
              >
                <ArrowLeft size={18} />

                <div>
                  <span>PREVIOUS PROJECT</span>
                  <strong>
                    {previousProject?.title}
                  </strong>
                </div>
              </button>

              <div className="navigation-center">
                <span>
                  {String(activeIndex + 1).padStart(
                    2,
                    "0"
                  )}
                </span>

                <div />

                <span>
                  {String(projectCount).padStart(
                    2,
                    "0"
                  )}
                </span>
              </div>

              <button
                type="button"
                onClick={goNextProject}
                className="project-navigation-button project-navigation-next"
              >
                <div>
                  <span>NEXT PROJECT</span>
                  <strong>
                    {nextProject?.title}
                  </strong>
                </div>

                <ArrowRight size={18} />
              </button>
            </section>
          </>
        )}
      </div>
    </section>
  );
}

export default Projects;