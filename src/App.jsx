import { useEffect, useState } from "react";
import "./style.css";

const projects = [
  {
    title: "Weather App",
    description: "Real time weather dashboard",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShu255V1ZpL4VeMttfGY-5slPLytQmSRJpX-JZRI1wSw&s=10",
  },
  {
    title: "Weather App",
    description: "Real time weather dashboard",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUx5ZKqntp3WRrqM5_bBsV1dr221hZhKHTG9Qt01PKJQ&s=10",
  },
];

function App() {
  const [lightTheme, setLightTheme] = useState(
    () => localStorage.getItem("theme") !== "dark"
  );

  useEffect(() => {
    localStorage.setItem("theme", lightTheme ? "light" : "dark");
  }, [lightTheme]);

  const handleSubmit = (event) => {
    event.preventDefault();
    alert("Thanks for your message!");
    event.currentTarget.reset();
  };

  return (
    <div className={lightTheme ? "app light-theme" : "app"}>
      <header className="site-header">
        <nav className="navbar">
          <div className="logo">MR</div>

          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

          <button
            className="theme-toggle"
            type="button"
            aria-label="Toggle theme"
            onClick={() => setLightTheme((value) => !value)}
          >
            {lightTheme ? "🌞" : "🌛"}
          </button>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="hero">
          <h1 className="hero-title">Hi I'm Meghana Raj</h1>
          <p className="tagline">I build beautiful, fast, accessible websites</p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-secondary">Contact Me</a>
          </div>
        </section>

        <section className="about-section" id="about">
          <h2>About Me</h2>

          <div className="about-content">
            <figure className="profile-figure">
            <img src="./profile.jpeg" alt="Meghana Raj" />
            <figcaption>Meghana Raj-Web Developer</figcaption>
            </figure>

            <div className="about-text">
              <p>I'm passionate web developer</p>
            </div>
          </div>
        </section>

        <section className="skills-section" id="skills">
          <h2>Skills</h2>

          <div className="skills-grid">
            {["HTML", "CSS", "JS", "REACT"].map((skill) => (
              <div className="skill-item" key={skill}>
                {skill}
              </div>
            ))}
          </div>
        </section>

        <section className="project-section" id="projects">
          <h2>My Projects</h2>

          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={index}>
                <img src={project.image} alt={project.title} />
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-tags">
                  <span className="tag">React</span>
                  <span className="tag">API</span>
                </div>

                <a href="#contact" className="button">Live Demo</a>
                <a
                  href="https://github.com/MeghanaRaj507"
                  className="button"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <h2>Get In Touch</h2>

          <form id="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" required />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                name="message"
                id="message"
                required
                rows="5"
              />
            </div>

            <button id="submit" type="submit">Send Message</button>
          </form>
        </section>
      </main>

      <footer>
        <p>
          © {new Date().getFullYear()} Meghana Raj Build with React + Vite
        </p>

        <nav id="footer">
          <a
            href="https://github.com/MeghanaRaj507"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://github.com/MeghanaRaj507"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </nav>
      </footer>
    </div>
  );
}

export default App;
