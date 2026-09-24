import {
  Award,
  BookOpen,
  Code2,
  GraduationCap,
  ArrowUpRight,
} from "lucide-react";
// @ts-expect-error CSS is handled by the bundler and has no TypeScript declarations.
import "./Academics.css";

const academicCards = [
  {
    number: "01",
    label: "DEGREE",
    title: "B.E. Computer Science & Engineering",
    text: "A strong academic foundation supporting technical learning and software development.",
    icon: GraduationCap,
    theme: "violet",
  },
  {
    number: "02",
    label: "KNOWLEDGE",
    title: "Computer Science Foundation",
    text: "Developing core understanding through continuous technical learning and exploration.",
    icon: BookOpen,
    theme: "orange",
  },
  {
    number: "03",
    label: "TECHNICAL",
    title: "Software Development",
    text: "Building technical understanding across frontend, backend, databases and APIs.",
    icon: Code2,
    theme: "green",
  },
  {
    number: "04",
    label: "GROWTH",
    title: "Continuous Development",
    text: "Improving technical knowledge through practical implementation and development.",
    icon: Award,
    theme: "pink",
  },
];

export default function Academics() {
  return (
    <section className="academics-section" id="academics">
      <div className="academics-background">
        <div className="academics-mesh" />

        <div className="academic-glow glow-violet" />
        <div className="academic-glow glow-orange" />
        <div className="academic-glow glow-green" />
        <div className="academic-glow glow-pink" />

        <div className="academic-watermark">
          ACADEMICS
        </div>
      </div>

      <div className="academics-container">

        {/* HEADER */}
        <header className="academics-header">

          <div className="academics-eyebrow">
            <span />
            ACADEMICS
            <span />
          </div>

          <h2 className="academics-title">
            <span>EDUCATION</span>

            <strong>
              THAT BUILDS.
            </strong>
          </h2>

          <div className="academics-tagline">
            <span>BUILDING THE FOUNDATION.</span>
            <b>GROWING THROUGH KNOWLEDGE.</b>
          </div>

          <p className="academics-description">
            A focused academic journey supporting continuous learning,
            technical development and practical software engineering.
          </p>

        </header>

        {/* FEATURED EDUCATION */}
        <section className="academic-feature">

          <div className="feature-glow" />

          <div className="feature-icon">
            <GraduationCap
              size={38}
              strokeWidth={1.3}
            />
          </div>

          <div className="feature-content">

            <span className="feature-label">
              PRIMARY ACADEMIC FOUNDATION
            </span>

            <h3>
              B.E. Computer Science
              <br />
              &amp; Engineering
            </h3>

            <p>
              A computer science and engineering foundation
              focused on technical understanding, software
              development and continuous learning.
            </p>

            <div className="feature-line">
              <span />
            </div>

          </div>

          <div className="feature-number">
            01
          </div>

          <div className="feature-arrow">
            <ArrowUpRight size={22} />
          </div>

        </section>

        {/* CARD COLLECTION */}
        <section className="academic-collection">

          <div className="collection-heading">
            <span>ACADEMIC JOURNEY</span>

            <div>
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>

          <div className="academic-cards">

            {academicCards.map((card) => {
              const Icon = card.icon;

              return (
                <article
                  className={`academic-card theme-${card.theme}`}
                  key={card.number}
                >

                  <div className="card-border" />

                  <div className="card-top">

                    <span className="card-number">
                      {card.number}
                    </span>

                    <div className="card-icon">
                      <Icon
                        size={21}
                        strokeWidth={1.4}
                      />
                    </div>

                  </div>

                  <div className="card-body">

                    <span className="card-label">
                      {card.label}
                    </span>

                    <h3>
                      {card.title}
                    </h3>

                    <p>
                      {card.text}
                    </p>

                  </div>

                  <div className="card-bottom">
                    <span />
                    <ArrowUpRight size={15} />
                  </div>

                </article>
              );
            })}

          </div>

        </section>

        {/* BOTTOM PHILOSOPHY */}
        <div className="academic-philosophy">

          <div className="philosophy-left">
            <span>
              ACADEMIC APPROACH
            </span>

            <strong>
              LEARN
              <b>→</b>
              BUILD
              <b>→</b>
              IMPROVE
            </strong>
          </div>

          <div className="philosophy-line" />

          <div className="philosophy-index">
            04
          </div>

        </div>

      </div>
    </section>
  );
}