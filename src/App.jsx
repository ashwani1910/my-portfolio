
import { useState } from "react";

const skills = [
  "C", "C++", "Java", "Python",
  "JavaScript", "HTML", "CSS",
  "React", "Data Structures & Algorithms",
  "OOP", "DBMS", "Operating Systems"
];
const projects = [
  {
    number: "01",
    name: "KRIVANTA",
    type: "AI & Automation",
    description:
      "A farmer assistance and procurement management platform designed to simplify agricultural operations through multilingual support, digital token management and coordinated workflows.",
    technologies: ["AI", "Automation", "Web Development"],
    status: "Prototype",
    github: "https://github.com/ashwani1910/KRIVANTA"
  },
  {
    number: "02",
    name: "Personalized Recipe Selector",
    type: "Python · Streamlit",
    description:
      "A personalized recipe recommendation application that ranks recipes based on available ingredients, preparation time, calorie limits and dietary preferences.",
    technologies: ["Python", "Streamlit", "Pandas", "JSON"],
    status: "Source Code Available",
    github: "https://github.com/ashwani1910/Personalized-Recipe-Selector"
  }
];


const styles = `
@import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Manrope:wght@400;500;600;700;800&display=swap');

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  scroll-behavior: smooth;
}

body {
  background: #090d15;
  color: #edf2fa;
  font-family: 'Manrope', sans-serif;
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  font-family: inherit;
}

a:focus-visible,
button:focus-visible {
  outline: 2px solid #80b5f5;
  outline-offset: 4px;
}


.portfolio {
  min-height: 100vh;
  background: #090d15;
}

.container {
  width: min(1180px, 90%);
  margin: auto;
}

/* Navigation */

.navbar {
  height: 76px;
  padding: 0 5%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #202a39;
  position: sticky;
  top: 0;
  z-index: 20;
  background: rgba(9, 13, 21, .96);
  backdrop-filter: blur(12px);
}

.logo {
  font-size: 21px;
  font-weight: 800;
  letter-spacing: -1px;
}

.logo span {
  color: #72a9ed;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 30px;
}

.nav-links a {
  color: #aab5c6;
  font-size: 13px;
  transition: color .2s;
}

.nav-links a:hover {
  color: #80b5f5;
}

.nav-links .nav-button {
  border: 1px solid #477fc1;
  border-radius: 6px;
  padding: 11px 17px;
  color: #a9cefa;
}

.menu-button {
  display: none;
  color: white;
  background: none;
  border: none;
  font-size: 25px;
  cursor: pointer;
}

/* Hero */

.hero {
  min-height: 680px;
  display: flex;
  align-items: center;
  padding: 90px 0;
  border-bottom: 1px solid #202a39;
}

.hero-inner {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(280px, .8fr);
  align-items: center;
  gap: 52px;
  width: 100%;
}

.hero-copy {
  max-width: 680px;
}

.eyebrow,
.section-label {
  color: #77aef2;
  font-family: 'DM Mono', monospace;
  font-size: 11px;
  letter-spacing: 2px;
  margin-bottom: 24px;
}

.hero h1 {
  font-size: clamp(40px, 4.8vw, 66px);
  line-height: 1.12;
  letter-spacing: -2.5px;
  font-weight: 800;
}

.hero h1 span {
  color: #79aef0;
  white-space: nowrap;
}

.hero h2 {
  margin-top: 22px;
  font-size: 23px;
  color: #c2ccda;
  font-weight: 500;
}

.hero-description {
  color: #98a5b8;
  font-size: 15px;
  line-height: 1.95;
  margin-top: 24px;
  max-width: 600px;
}

.hero-actions {
  display: flex;
  gap: 13px;
  flex-wrap: wrap;
  margin-top: 30px;
}

.primary-button,
.secondary-button {
  display: inline-block;
  padding: 14px 20px;
  border-radius: 5px;
  font-size: 13px;
  font-weight: 700;
  transition: .25s;
}

.primary-button {
  background: #2868bc;
  color: white;
  border: 1px solid #2868bc;
}

.primary-button:hover {
  background: #367bd1;
  transform: translateY(-2px);
}

.secondary-button {
  border: 1px solid #39475a;
  color: #dce5f1;
}

.secondary-button:hover {
  border-color: #78aef0;
  transform: translateY(-2px);
}

.hero-socials {
  display: flex;
  gap: 24px;
  margin-top: 30px;
}

.hero-socials a {
  font-size: 13px;
  color: #9eacbf;
}

.hero-socials a:hover {
  color: #80b5f5;
}

.hero-photo-wrap {
  width: 100%;
  max-width: 340px;
  justify-self: end;
}

.photo-frame {
  width: 100%;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border: 1px solid #354357;
  border-radius: 4px;
  background: #252936;
}

.photo-frame img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: center 25%;
}

.photo-caption {
  text-align: right;
  margin-top: 13px;
  color: #77869b;
  font-family: 'DM Mono', monospace;
  font-size: 10px;
  letter-spacing: 2px;
}

/* General sections */

.section {
  padding: 95px 0;
  border-bottom: 1px solid #202a39;
}

.section-label {
  margin-bottom: 15px;
}

.section-title {
  font-size: clamp(30px, 4vw, 43px);
  letter-spacing: -1.5px;
  margin-bottom: 25px;
}

.about-text {
  max-width: 800px;
  color: #a6b2c3;
  font-size: 15px;
  line-height: 2;
}

/* Skills */

.skills-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 13px;
  margin-top: 35px;
}

.skill {
  padding: 19px;
  background: #111a28;
  border: 1px solid #29374a;
  border-radius: 5px;
  color: #d5e2f3;
  font-size: 13px;
  transition: .2s;
}

.skill:hover {
  border-color: #649bdc;
  transform: translateY(-3px);
}

/* Projects */

.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 22px;
  margin-top: 35px;
}

.project-card {
  padding: 30px;
  background: #101824;
  border: 1px solid #29374a;
  border-radius: 6px;
  transition: .25s;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.project-card:hover {
  border-color: #649bdc;
  transform: translateY(-4px);
}

.project-number {
  color: #78aef0;
  font-family: 'DM Mono', monospace;
  font-size: 12px;
}

.project-type {
  color: #8192a9;
  font-size: 12px;
  margin-top: 22px;
}

.project-card h3 {
  font-size: 22px;
  margin: 12px 0;
}

.project-card p {
  color: #9eacbf;
  font-size: 13px;
  line-height: 1.9;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px;
}

.tag {
  color: #a7cbf7;
  background: #192c45;
  border-radius: 3px;
  padding: 7px 10px;
  font-size: 10px;
}

.project-status {
  display: block;
  color: #91a0b4;
  font-family: 'DM Mono', monospace;
  font-size: 10px;
  letter-spacing: .6px;
  margin-top: 22px;
  margin-bottom: 12px;
}

.project-link {
  display: inline-block;
  margin-top: 2px;
  color: #83b5f3;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
}

.project-link:hover {
  color: #ffffff;
}

/* Education */

.education-card {
  margin-top: 30px;
  padding: 12px 25px;
  border-left: 2px solid #568ed0;
}

.education-card h3 {
  font-size: 20px;
  margin-bottom: 12px;
}

.education-card p {
  color: #9eacbf;
  font-size: 14px;
  line-height: 1.9;
}

/* Contact */

.contact-card {
  margin-top: 30px;
  padding: 38px;
  border: 1px solid #2d4059;
  background: #111b29;
  border-radius: 6px;
}

.contact-card p {
  color: #a7b4c6;
  line-height: 1.9;
  font-size: 14px;
  max-width: 650px;
  margin-bottom: 24px;
}

.contact-links {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.contact-links a {
  border: 1px solid #3a4b61;
  border-radius: 4px;
  padding: 12px 17px;
  font-size: 12px;
  color: #d6e4f5;
}

.contact-links a:hover {
  border-color: #78aef0;
  color: #8bbcf5;
}

footer {
  padding: 28px 5%;
  text-align: center;
  color: #748298;
  font-size: 12px;
}

/* Responsive layout */

@media (max-width: 750px) {
  .menu-button {
    display: block;
  }

  .nav-links {
    display: none;
    position: absolute;
    top: 75px;
    left: 0;
    width: 100%;
    padding: 25px 5%;
    background: #0d1420;
    border-bottom: 1px solid #29374a;
    flex-direction: column;
    align-items: flex-start;
  }

  .nav-links.open {
    display: flex;
  }

  .hero {
    min-height: auto;
    padding: 75px 0;
  }

  .hero-inner {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .hero-photo-wrap {
    justify-self: start;
    max-width: 290px;
  }

  .hero h1 {
    font-size: clamp(38px, 9vw, 54px);
    letter-spacing: -2px;
  }

  .hero h1 span {
    white-space: normal;
  }

  .skills-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .projects-grid {
    grid-template-columns: 1fr;
  }

  .section {
    padding: 70px 0;
  }

  .contact-card {
    padding: 25px;
  }
}
@media (max-width: 380px) {
  .skills-grid {
    grid-template-columns: 1fr;
  }
}
`;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigation = [
    "About",
    "Skills",
    "Projects",
    "Education"
  ];

  return (
    <div className="portfolio">
      <style>{styles}</style>

      <header className="navbar">
        <a href="#home" className="logo">
          ASHWANI<span>.</span>
        </a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navigation.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}

          <a
            href="#contact"
            className="nav-button"
            onClick={() => setMenuOpen(false)}
          >
            Contact Me
          </a>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="hero container" id="home">
          <div className="hero-inner">
            <div className="hero-copy">
              <div className="eyebrow">
                SOFTWARE DEVELOPMENT · PROBLEM SOLVING
              </div>

              <h1>
                Hi, I'm <span>Ashwani Yadav.</span>
              </h1>

              <h2>Aspiring Software Engineer</h2>

              <p className="hero-description">
                I am a B.Tech student in Computer Science and Information
                Technology at KIET Group of Institutions, passionate about
                software engineering, problem-solving, and building practical
                applications. My technical interests include C, C++, Java,
                Python, Data Structures and Algorithms, and full-stack
                development. I enjoy turning ideas into useful software
                projects while continuously improving my engineering skills.
                </p>

              <div className="hero-actions">
                <a href="#projects" className="primary-button">
                  View My Work →
                </a>

                <a href="#contact" className="secondary-button">
                  Let's Connect
                </a>
              </div>

              <div className="hero-socials">
                <a
                  href="https://github.com/ashwani1910"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>

                <a
                  href="https://www.linkedin.com/in/ashwani-yadav-107509381/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>

            <div className="hero-photo-wrap">
              <div className="photo-frame">
                <img
                  src="/ashwani-profile.webp"
                  alt="Professional portrait of Ashwani Yadav"
                />
              </div>

              <p className="photo-caption">
                ASHWANI YADAV · CSIT
              </p>
            </div>
          </div>
        </section>

        {/* About */}
        <section className="section" id="about">
          <div className="container">
            <div className="section-label">01 / ABOUT ME</div>
            <h2 className="section-title">A little about me.</h2>

            <p className="about-text">
              I am pursuing a B.Tech in Computer Science and
              Information Technology at KIET Group of
              Institutions. My learning journey includes
              programming, data structures and algorithms,
              object-oriented programming, database
              management systems and web development.
              I am interested in developing useful software
              and exploring practical applications of
              artificial intelligence.
            </p>
          </div>
        </section>

        {/* Skills */}
        <section className="section" id="skills">
          <div className="container">
            <div className="section-label">02 / TECHNICAL SKILLS</div>
            <h2 className="section-title">Technologies I work with.</h2>

            <div className="skills-grid">
              {skills.map((skill) => (
                <div className="skill" key={skill}>
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="section" id="projects">
          <div className="container">
            <div className="section-label">03 / SELECTED WORK</div>
            <h2 className="section-title">Projects I've worked on.</h2>

            <div className="projects-grid">
              {projects.map((project) => (
                <article
                  className="project-card"
                  key={project.number}
                >
                  <div className="project-number">
                    / {project.number}
                  </div>

                  <div className="project-type">
                    {project.type}
                  </div>

                  <h3>{project.name}</h3>

                  <p>{project.description}</p>

                  <div className="tags">
                    {project.technologies.map((technology) => (
                      <span className="tag" key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="project-status">
                    {project.status.toUpperCase()}
                  </div>

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="project-link"
                    >
                      View Source Code ↗
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="section" id="education">
          <div className="container">
            <div className="section-label">04 / EDUCATION</div>
            <h2 className="section-title">Academic background.</h2>

            <div className="education-card">
              <h3>Bachelor of Technology — CSIT</h3>
              <p>KIET Group of Institutions</p>
              <p>2025 – 2029</p>
              <p>Computer Science and Information Technology</p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="section" id="contact">
          <div className="container">
            <div className="section-label">05 / CONTACT</div>
            <h2 className="section-title">Let's connect.</h2>

            <div className="contact-card">
              <p>
                I am interested in connecting with developers,
                exploring opportunities, learning from others
                and collaborating on meaningful projects.
              </p>

              <div className="contact-links">
                <a
                  href="https://github.com/ashwani1910"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>

                <a
                  href="https://www.linkedin.com/in/ashwani-yadav-107509381/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn ↗
                </a>

                <a href="mailto:ashwaniyadav1909@gmail.com">
                  Email ↗
                  </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        © {new Date().getFullYear()} Ashwani Yadav.
      </footer>
    </div>
  );
}

export default App;
