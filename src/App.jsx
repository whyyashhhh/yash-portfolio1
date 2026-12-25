import { useState, useEffect, useRef } from "react";
import "./App.css";

const roles = [
  "Full Stack Developer",
  "Backend Developer",
  "Generative AI Developer",
  "Data Analyst",
];

const skills = [
  "Python", "Java", "JavaScript", "React.js",
  "HTML & CSS", "FastAPI", "REST APIs", "PostgreSQL",
  "SQLite", "Git & GitHub", "Docker", "Generative AI",
  "RAG", "Data Analytics",
];

const projects = [
  {
    name: "Customer Churn & Retention Analytics",
    category: "DATA ANALYTICS",
    number: "01",
    description: "An end-to-end analytics project exploring customer behaviour, churn patterns and retention insights through SQL, Python and dashboard reporting.",
    tech: ["Python", "PostgreSQL", "Excel", "Power BI"],
    github: "https://github.com/whyyashhhh/Customer-Churn-Retention-Analytics",
    demo: "",
  },
  {
    name: "AI Smart Garbage Reporting System",
    category: "FULL STACK",
    number: "02",
    description: "A location-based civic reporting platform where residents report garbage issues with images and coordinates, supported by an admin dashboard.",
    tech: ["FastAPI", "React", "SQLite", "Leaflet"],
    github: "",
    demo: "https://ai-based-smart-garbage-reporting-sy.vercel.app/",
  },
  {
    name: "Mini Google Drive",
    category: "CLOUD & BACKEND",
    number: "03",
    description: "A cloud storage application with file upload, download and delete features, JWT authentication and cloud storage integration.",
    tech: ["FastAPI", "React", "PostgreSQL", "Cloud Storage"],
    github: "https://github.com/whyyashhhh/Cloud-Stoage-project",
    demo: "",
  },
  {
    name: "Resume ATS Analyzer",
    category: "AI APPLICATION",
    number: "04",
    description: "A resume analysis application designed to extract resume content and evaluate it against job requirements.",
    tech: ["FastAPI", "React", "PostgreSQL", "Gemini"],
    github: "https://github.com/whyyashhhh/RESUME-ATS-ANALYZER",
    demo: "",
  },
  {
    name: "Fact Check PDF App",
    category: "PYTHON APPLICATION",
    number: "05",
    description: "A Python-based fact-checking application with a Streamlit interface and PDF-oriented reporting workflow.",
    tech: ["Python", "Streamlit"],
    github: "https://github.com/whyyashhhh/fact-check-app-",
    demo: "https://nxhmmkybzv5btpoodkd6aj.streamlit.app/",
  },
];

const commandHelp = `Available commands:
  help       Show available commands
  about      About me
  skills     View my skills
  projects   View all projects
  project 1  Open project 1
  project 2  Open project 2
  project 3  Open project 3
  project 4  Open project 4
  project 5  Open project 5
  education  Education details
  contact    Contact information
  github     Open GitHub
  linkedin   Open LinkedIn
  resume     Open resume PDF
  date       Show current date
  whoami     Who am I?
  clear      Clear terminal`;

function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 2600);
    return () => clearTimeout(timer);
  }, []);
  const [roleIndex, setRoleIndex] = useState(0);
  const [time, setTime] = useState(new Date());
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState([]);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef(null);
  const terminalRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
      setTime(new Date());
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const openProject = (number) => {
    const project = projects[number - 1];
    if (!project) return `Project ${number} not found.`;
    const url = project.github || project.demo;
    if (url) window.open(url, "_blank", "noopener,noreferrer");
    return `${project.name}\n${project.description}\nTechnologies: ${project.tech.join(", ")}\nOpening project link...`;
  };

  const runCommand = (value) => {
    const cmd = value.trim().toLowerCase();
    if (!cmd) return;

    setCommandHistory((prev) => [...prev, value]);
    setHistoryIndex(-1);

    if (cmd === "clear") {
      setHistory([]);
      setCommand("");
      return;
    }

    let output = "";

    switch (cmd) {
      case "help":
        output = commandHelp;
        break;
      case "about":
        output = "I'm Yash Vardhan Singh, a BCA student interested in Full Stack Development, Backend Engineering, Generative AI and Data Analytics.";
        break;
      case "skills":
        output = skills.join("  |  ");
        break;
      case "projects":
        output = projects.map((p) => `${p.number}. ${p.name} — ${p.category}`).join("\n");
        break;
      case "education":
        output = "Bachelor of Computer Applications (BCA)\nMDU University\nExpected Graduation: 2027";
        break;
      case "contact":
        output = "GitHub: github.com/whyyashhhh\nLinkedIn: linkedin.com/in/yash-vardhan-singh-10a240254/";
        break;
      case "whoami":
        output = "Yash Vardhan Singh — Developer in progress.";
        break;
      case "github":
        window.open("https://github.com/whyyashhhh", "_blank", "noopener,noreferrer");
        output = "Opening GitHub profile...";
        break;
      case "linkedin":
        window.open("https://www.linkedin.com/in/yash-vardhan-singh-10a240254/", "_blank", "noopener,noreferrer");
        output = "Opening LinkedIn profile...";
        break;
      case "resume":
        window.open("/resume.pdf", "_blank", "noopener,noreferrer");
        output = "Opening resume PDF...";
        break;
      case "date":
        output = new Date().toLocaleString();
        break;
      default:
        if (cmd.startsWith("project ")) {
          output = openProject(Number(cmd.split(" ")[1]));
        } else {
          output = `Command not found: ${value}\nType 'help' to see available commands.`;
        }
    }

    setHistory((prev) => [...prev, { command: value, output }]);
    setCommand("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      runCommand(command);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length) {
        const next = historyIndex < 0
          ? commandHistory.length - 1
          : Math.max(0, historyIndex - 1);
        setHistoryIndex(next);
        setCommand(commandHistory[next]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex >= 0) {
        const next = historyIndex + 1;
        if (next >= commandHistory.length) {
          setHistoryIndex(-1);
          setCommand("");
        } else {
          setHistoryIndex(next);
          setCommand(commandHistory[next]);
        }
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const matches = ["help", "about", "skills", "projects", "education", "contact", "github", "linkedin", "resume", "date", "whoami", "clear"]
        .filter((item) => item.startsWith(command.toLowerCase()));
      if (matches.length === 1) setCommand(matches[0]);
    }
  };

  return (
    <div className="page" id="home">
      {showIntro && (
        <div className="intro-screen">
          <div className="intro-content">
            <div className="intro-symbol">Y<span>.</span></div>
            <p className="intro-overline">INDEPENDENT DEVELOPER / INDIA</p>
            <h1>YASH VARDHAN<br /><span>SINGH.</span></h1>
            <div className="intro-loading"><span></span></div>
            <p className="intro-caption">BUILDING DIGITAL EXPERIENCES</p>
          </div>
        </div>
      )}
      <header className="topbar">
        <div className="topbar-spacer" aria-hidden="true"></div>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Stack</a>
          <a href="#projects">Projects</a>
          <a href="#education">Journey</a>
          <a href="#contact">Contact</a>
          <a className="nav-terminal" href="#terminal">Terminal ↗</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">


            <p className="hero-greeting">HELLO, WORLD. I'M</p>

            <h1 className="hero-name">
              YASH
              <span>VARDHAN</span>
              <span className="name-outline">SINGH.</span>
            </h1>

            <div className="role-line">
              <span className="role-prefix">I BUILD AS A</span>
              <span className="role-text">{roles[roleIndex]}</span>
              <span className="role-cursor">_</span>
            </div>

            <p className="subtitle">
              Turning curiosity into code and ideas into digital experiences.
              Exploring backend systems, full stack development, AI and data.
            </p>

            <div className="hero-actions">
              <a className="primary-btn" href="#projects">EXPLORE MY WORK <span>↗</span></a>
              <a className="secondary-btn" href="/resume.pdf" target="_blank" rel="noreferrer">VIEW RESUME ↓</a>
            </div>

            <div className="hero-meta">
              <span>BASED IN INDIA</span>
              <span className="meta-divider"></span>
              <span>BCA · MDU UNIVERSITY</span>
              <span className="meta-divider"></span>
              <span>{time.toLocaleTimeString()}</span>
            </div>
          </div>

          <div className="hero-art" aria-label="Abstract orbital 3D graphic">
            <div className="art-grid"></div>
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="orbit orbit-three"></div>
            <div className="orb-core">
              <div className="orb-inner"></div>
              <span className="orb-symbol">Y<span>.</span></span>
            </div>
            <div className="art-label art-label-top">CREATIVE<br />ENGINEERING</div>
            <div className="art-label art-label-bottom">BUILD / LEARN / REPEAT</div>
            <div className="art-coordinate">28° 36' N<br />77° 12' E</div>
            <div className="art-cross cross-one">+</div>
            <div className="art-cross cross-two">+</div>
            <div className="art-tag">FIG. 001 — THE DEVELOPER</div>
          </div>

          <a href="#about" className="scroll-cue">
            <span className="scroll-line"></span>
            SCROLL TO EXPLORE
          </a>
          <div className="hero-index">PORTFOLIO / 2026</div>
        </section>

        <section className="section" id="about">
          <div className="section-heading">
            <span className="section-number">01 — THE PERSON</span>
            <h2>Curious mind.<br /><span>Builder's mindset.</span></h2>
            <p className="section-description">A little about the person behind the code.</p>
          </div>

          <div className="about-grid">
            <div className="about-main">
              <p className="about-lead">
                I'm a developer in the making, fascinated by how technology can turn
                complex problems into simple experiences.
              </p>
              <p>
                Currently pursuing a Bachelor of Computer Applications at MDU University,
                I'm building my foundation across software development, backend systems,
                Generative AI and data analytics.
              </p>
              <p>
                I believe the best way to learn is to build, break things, understand
                why they broke, and build them better.
              </p>
              <a className="text-link" href="#contact">LET'S CONNECT <span>↗</span></a>
            </div>

            <div className="about-stats">
              <div className="stat-card"><strong>05<span>+</span></strong><small>PROJECTS BUILT</small></div>
              <div className="stat-card"><strong>04</strong><small>AREAS OF INTEREST</small></div>
              <div className="stat-card"><strong>2027</strong><small>GRADUATION TARGET</small></div>
              <div className="stat-card"><strong>∞</strong><small>THINGS TO EXPLORE</small></div>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-heading">
            <span className="section-number">02 — THE TOOLKIT</span>
            <h2>Tools of the <span>trade.</span></h2>
            <p className="section-description">Technologies I work with and continue to explore.</p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card" key={skill}>
                <span className="skill-index">0{index + 1}</span>
                <strong>{skill}</strong>
                <span className="skill-arrow">↗</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading project-heading">
            <div>
              <span className="section-number">03 — SELECTED WORK</span>
              <h2>Ideas made <span>real.</span></h2>
              <p className="section-description">A selection of things I've been building.</p>
            </div>
            <span className="project-count">05 / PROJECTS</span>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <article
  className={`project-card project-card-${index + 1}`}
  key={project.name}
  onMouseMove={(e) => {
    if (window.matchMedia("(hover: hover)").matches) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      e.currentTarget.style.setProperty("--tilt-x", `${(0.5 - y) * 9}deg`);
      e.currentTarget.style.setProperty("--tilt-y", `${(x - 0.5) * 9}deg`);
      e.currentTarget.style.setProperty("--mouse-x", `${x * 100}%`);
      e.currentTarget.style.setProperty("--mouse-y", `${y * 100}%`);
    }
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.setProperty("--tilt-x", "0deg");
    e.currentTarget.style.setProperty("--tilt-y", "0deg");
    e.currentTarget.style.setProperty("--mouse-x", "50%");
    e.currentTarget.style.setProperty("--mouse-y", "50%");
  }}
>
                <div className="project-visual">
                  <span className="visual-index">{project.number}</span>
                  <div className="visual-shape">
                    <div className="visual-ring"></div>
                    <div className="visual-ring visual-ring-two"></div>
                    <div className="visual-core">{["↗", "⌖", "▤", "✳", "⌘"][index]}</div>
                  </div>
                  <span className="visual-caption">YASH.DEV / WORK_{project.number}</span>
                </div>
                <div className="project-info">
                  <div className="project-top">
                    <span className="project-category">{project.category}</span>
                    <span className="project-number">0{index + 1} / 05</span>
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tech-list">
                    {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
                  </div>
                  <div className="project-links">
                    {project.github && <a href={project.github} target="_blank" rel="noreferrer">GITHUB <span>↗</span></a>}
                    {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">LIVE DEMO <span>↗</span></a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="education">
          <div className="section-heading">
            <span className="section-number">04 — THE JOURNEY</span>
            <h2>Always in <span>progress.</span></h2>
            <p className="section-description">Learning is a continuous process.</p>
          </div>

          <div className="education-card">
            <div className="education-marker"><span></span></div>
            <div className="education-content">
              <span className="education-label">UNDERGRADUATE / 2024 — 2027</span>
              <h3>Bachelor of Computer Applications</h3>
              <p>MDU University</p>
              <span className="education-note">Building foundations in computer applications and software development.</span>
            </div>
            <div className="education-year">2027<span>EXPECTED</span></div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-panel">
            <span className="section-number">05 — SAY HELLO</span>
            <h2>Have an idea?<br /><span>Let's build it.</span></h2>
            <p>Open to opportunities, collaborations and conversations about technology.</p>
            <div className="contact-grid">
              <a className="contact-card" href="https://github.com/whyyashhhh" target="_blank" rel="noreferrer">
                <span>01 / GITHUB</span><strong>Explore my code ↗</strong>
              </a>
              <a className="contact-card" href="https://www.linkedin.com/in/yash-vardhan-singh-10a240254/" target="_blank" rel="noreferrer">
                <span>02 / LINKEDIN</span><strong>Connect with me ↗</strong>
              </a>
            </div>
          </div>
        </section>

        <section className="section terminal-section" id="terminal">
          <div className="section-heading">
            <span className="section-number">06 — FOR THE CURIOUS</span>
            <h2>Enter the <span>terminal.</span></h2>
            <p className="section-description">A little command-line way to explore my world.</p>
          </div>

          <div className="terminal" onClick={() => inputRef.current?.focus()}>
            <div className="terminal-header">
              <div className="window-controls"><span className="red"></span><span className="yellow"></span><span className="green"></span></div>
              <span className="terminal-title">yash@portfolio: ~</span>
              <span className="terminal-version">zsh — interactive</span>
            </div>
            <div className="terminal-body" ref={terminalRef}>
              <div className="system-line">YASH.DEV interactive shell [Version 1.0.0]</div>
              <div className="system-line">Welcome. Type <span className="highlight">help</span> to discover available commands.</div>
              {history.map((item, index) => (
                <div className="history" key={index}>
                  <div className="line command"><span className="prompt">yash@portfolio:~$</span>{item.command}</div>
                  <div className="line output">{item.output}</div>
                </div>
              ))}
              <div className="input-line">
                <span className="prompt">yash@portfolio:~$</span>
                <input
                  ref={inputRef}
                  value={command}
                  onChange={(e) => setCommand(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="type a command..."
                  aria-label="Terminal command input"
                  autoComplete="off"
                  spellCheck="false"
                />
                <span className="cursor"></span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <a className="footer-brand" href="#home">YASH.DEV<span>®</span></a>
        <span>DESIGNED & BUILT WITH CURIOSITY.</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;



