// @ts-expect-error CSS is loaded as a side effect by the bundler.
import './Greeting.css'

type GreetingProps = {
  onExplore: () => void
}

function Greeting({ onExplore }: GreetingProps) {
  return (
    <section className="greeting-section">
      <div className="greeting-glow greeting-glow-one" />
      <div className="greeting-glow greeting-glow-two" />

      <div className="greeting-container">
        <div className="greeting-content">

          <div className="greeting-badge">
            <span>✦</span>
            GOOD TO SEE YOU
          </div>

          <div className="greeting-main">

            <div className="greeting-left">
              <p className="greeting-small">HELLO, I'M</p>

              <h1>
                AKASH <span>B</span>
              </h1>

              <h2>JAVA FULL STACK DEVELOPER</h2>

              <p className="greeting-description">
                I design and develop scalable, high-performance digital
                solutions using modern technologies and clean architecture.
              </p>

              <div className="greeting-availability">
                <span className="availability-dot" />
                AVAILABLE FOR OPPORTUNITIES &amp; COLLABORATION
              </div>

              <div className="greeting-tech">
                <span>Java</span>
                <span>Spring Boot</span>
                <span>React</span>
                <span>SQL</span>
                <span>REST APIs</span>
              </div>

              <div className="greeting-actions">
                <button className="greeting-primary" onClick={onExplore}>
                  EXPLORE PORTFOLIO
                  <span>→</span>
                </button>
                 <button
                 type="button"
                 className="greeting-secondary"
                 onClick={() => {
                  const link = document.createElement("a");
                   link.href = "./public/AKASH-B-Resume.pdf";
                   link.download = "AKASH-B-Resume.pdf";
                   document.body.appendChild(link);
                   link.click();
                   document.body.removeChild(link);
                   }}
                   >
                   DOWNLOAD RESUME   
                  <span>↓</span>
                   </button>
                

                <button className="greeting-contact">
                  CONTACT
                </button>
              </div>
            </div>

            <div className="greeting-right">
              <div className="profile-frame">
                <div className="profile-ring" />

                <div className="profile-placeholder">
                   <img
                    src="/images/profile/akash.jpg"
                      alt="Akash B"
                      />
                </div>
              </div>
            </div>

          </div>

          <div className="greeting-socials">
            <a href="https://github.com/akash16-02" target="_blank" rel="noreferrer">
              GitHub
            </a>

            <span>•</span>

            <a href="https://www.linkedin.com/in/akash162" target="_blank" rel="noreferrer">
              LinkedIn
            </a>

            <span>•</span>

            <a href="mailto:akash1602@gmail.com">
              Email
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Greeting