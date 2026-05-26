import './index.css';

function App() {
  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <h2>Chaitra</h2>

        <div>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <h1>Hi, I'm Chaitra</h1>

        <p>Aspiring Full Stack Developer</p>

        <a href="/resume.pdf" download>
          <button>Download Resume</button>
        </a>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <h2>About Me</h2>

        <p>
          I am a Computer Science student passionate about web development and
          software engineering.
        </p>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <h2>Skills</h2>

        <ul>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React.js</li>
          <li>Python</li>
          <li>Java</li>
          <li>SQL</li>
        </ul>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <h2>Projects</h2>

        <a
          href="https://github.com/Chaitra2102/LogisticsShippingRates"
          target="_blank"
          rel="noreferrer"
          className="project-link"
        >
          <div className="card">
            <h3>Logistics Shipping Rates</h3>

            <p>Shipping rate calculation system project.</p>
          </div>
        </a>

        <a
          href="https://github.com/Chaitra2102/CN-Project"
          target="_blank"
          rel="noreferrer"
          className="project-link"
        >
          <div className="card">
            <h3>CN Project</h3>

            <p>Computer Networks based academic project.</p>
          </div>
        </a>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <h2>Contact</h2>

        <p>Email: 2420030533@klh.edu.in</p>

<p>
  GitHub:
  <a
    href="https://github.com/Chaitra2102"
    target="_blank"
    rel="noreferrer"
  >
    Chaitra2102
  </a>
</p>

<p>
  LinkedIn:
  <a
    href="https://www.linkedin.com"
    target="_blank"
    rel="noreferrer"
  >
    LinkedIn Profile
  </a>
</p>
      </section>
    </div>
  );
}

export default App;