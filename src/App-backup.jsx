import { useState, useEffect, useRef } from "react";
import "./App.css";

const roles = [
  "Full Stack Developer",
  "Backend Developer",
  "Generative AI Enthusiast",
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
    description: "Customer churn analysis project using data cleaning, SQL queries and an Excel dashboard to understand customer retention.",
    tech: ["Python", "PostgreSQL", "Excel", "Power BI"],
    category: "Data Analytics",
    github: "https://github.com/whyyashhhh/Customer-Churn-Retention-Analytics",
    demo: "",
  },
  {
    name: "AI Smart Garbage Reporting System",
    description: "A platform where residents can report garbage problems with images and location. Includes an admin dashboard.",
    tech: ["FastAPI", "React", "SQLite", "Leaflet"],
    category: "Full Stack",
    github: "",
    demo: "https://ai-based-smart-garbage-reporting-sy.vercel.app/",
  },
  {
    name: "Mini Google Drive",
    description: "Cloud storage application with file upload, download and delete functionality using a REST API.",
    tech: ["FastAPI", "React", "PostgreSQL", "Cloud Storage"],
    category: "Backend",
    github: "https://github.com/whyyashhhh/Cloud-Stoage-project",
    demo: "",
  },
  {
    name: "Resume ATS Analyzer",
    description: "Resume analysis application designed to extract resume content and evaluate it against job requirements.",
    tech: ["FastAPI", "React", "PostgreSQL", "Gemini"],
    category: "AI Application",
    github: "https://github.com/whyyashhhh/RESUME-ATS-ANALYZER",
    demo: "",
  },
  {
    name: "Fact Check PDF App",
    description: "A Python application for checking claims and working with fact-checking reports in PDF format.",
    tech: ["Python", "Streamlit"],
    category: "Python",
    github: "https://github.com/whyyashhhh/fact-check-app-",
    demo: "https://nxhmmkybzv5btpoodkd6aj.streamlit.app/",
  },
];

const commandHelp = `Available commands:
  help       Show available commands
  about      About me
  skills     View my technical skills
  projects   View all projects
  project 1  Open project 1
  project 2  Open project 2
  project 3  Open project 3
  project 4  Open project 4
  project 5  Open project 5
  education  Education details
  contact    Contact information
  github     Open GitHub profile
  linkedin   Open LinkedIn profile
  resume     Open resume PDF
  date       Show current date
  whoami     Who am I?
  clear      Clear terminal`;

function App() {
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
    }, 2500);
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
        output = "I am Yash Vardhan Singh, a BCA student interested in Full Stack Development, Backend Engineering, Generative AI and Data Analytics. I enjoy building practical projects and learning new technologies.";
        break;
      case "skills":
        output = skills.join("  |  ");
        break;
      case "projects":
        output = projects.map((p, i) => `${i + 1}. ${p.name} — ${p.category}`).join("\n");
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
        output = "Attempting to open resume...";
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
      <header className="topbar">
        <a className="brand" href="#home">
          <span className="brand-icon">&gt;_</span>
          <span>YASH.DEV</span>
        </a>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
          <a className="nav-terminal" href="#terminal">Terminal ↗</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <p className="eyebrow">HELLO WORLD — WELCOME TO MY PORTFOLIO</p>
          <p className="hero-greeting">Hi, my name is</p>
          <h1>Yash Vardhan <span>Singh.</span></h1>
          <p className="role-text">I'm a <span>{roles[roleIndex]}</span><span className="role-cursor">_</span></p>
          <p className="subtitle">
            I build things for the web, explore backend technologies and experiment
            with AI. Currently learning, building and growing every day.
          </p>
          <div className="hero-actions">
            <a className="primary-btn" href="#projects">Explore Projects ↗</a>
            <a className="secondary-btn" href="#contact">Get in Touch</a>
          </div>
          <div className="hero-bottom">
            <span><span className="status-dot"></span> OPEN TO OPPORTUNITIES</span>
            <span>BASED IN INDIA</span>
            <span>{time.toLocaleTimeString()}</span>
          </div>
        </section>

        <section className="section" id="about">
          <div className="section-heading">
            <span className="section-number">01 / ABOUT</span>
            <h2>A little about me.</h2>
            <p className="section-description">The person behind the keyboard.</p>
          </div>
          <div className="about-grid">
            <div className="about-main">
              <p className="about-lead">
                I'm a developer who loves turning ideas into useful digital products.
              </p>
              <p>
                I'm currently pursuing a Bachelor of Computer Applications and
                building my skills in software development. My interests include
                backend engineering, full stack development, Generative AI and
                data analytics.
              </p>
              <p>
                I believe in learning by building. Every project helps me understand
                technology a little better and become a better problem solver.
              </p>
            </div>
            <div className="about-stats">
              <div className="stat-card"><strong>2027</strong><span>Graduation Target</span></div>
              <div className="stat-card"><strong>5+</strong><span>Projects Built</span></div>
              <div className="stat-card"><strong>4</strong><span>Areas of Interest</span></div>
              <div className="stat-card"><strong>∞</strong><span>Things to Learn</span></div>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-heading">
            <span className="section-number">02 / SKILLS</span>
            <h2>My tech stack.</h2>
            <p className="section-description">Technologies I use and continue to explore.</p>
          </div>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card" key={skill}>
                <span className="skill-category">TECH {String(index + 1).padStart(2, "0")}</span>
                <strong>{skill}</strong>
                <span className="skill-arrow">↗</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading">
            <span className="section-number">03 / PROJECTS</span>
            <h2>Things I've built.</h2>
            <p className="section-description">A selection of projects I've worked on.</p>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.name}>
                <div className="project-top">
                  <span className="project-number">PROJECT / 0{index + 1}</span>
                  <span className="project-category">{project.category}</span>
                </div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="tech-list">
                  {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
                </div>
                <div className="project-links">
                  {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>}
                  {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live Demo ↗</a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="education">
          <div className="section-heading">
            <span className="section-number">04 / EDUCATION</span>
            <h2>Learning never stops.</h2>
            <p className="section-description">My academic journey so far.</p>
          </div>
          <div className="education-card">
            <div>
              <span className="education-label">UNDERGRADUATE DEGREE</span>
              <h3>Bachelor of Computer Applications</h3>
              <p>MDU University</p>
            </div>
            <div className="education-year">
              <strong>2027</strong>
              <span className="education-status">EXPECTED GRADUATION</span>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-heading">
            <span className="section-number">05 / CONTACT</span>
            <h2>Let's connect.</h2>
            <p className="section-description">Have an opportunity or just want to talk tech? Find me here.</p>
          </div>
          <div className="contact-grid">
            <a className="contact-card" href="https://github.com/whyyashhhh" target="_blank" rel="noreferrer">
              <span>01 / GITHUB</span><strong>GitHub ↗</strong><small>Explore my repositories</small>
            </a>
            <a className="contact-card" href="https://www.linkedin.com/in/yash-vardhan-singh-10a240254/" target="_blank" rel="noreferrer">
              <span>02 / LINKEDIN</span><strong>LinkedIn ↗</strong><small>Connect professionally</small>
            </a>
          </div>
        </section>

        <section className="section terminal-section" id="terminal">
          <div className="section-heading">
            <span className="section-number">06 / INTERACTIVE TERMINAL</span>
            <h2>Prefer the command line?</h2>
            <p className="section-description">Type a command below and explore my portfolio.</p>
          </div>
          <div className="terminal" onClick={() => inputRef.current?.focus()}>
            <div className="terminal-header">
              <div className="window-controls"><span className="red"></span><span className="yellow"></span><span className="green"></span></div>
              <span className="terminal-title">yash@portfolio: ~</span>
              <span className="terminal-version">bash — interactive</span>
            </div>
            <div className="terminal-body" ref={terminalRef}>
              <div className="system-line">Welcome to Yash's interactive portfolio terminal.</div>
              <div className="system-line">Type <span className="highlight">help</span> to see available commands.</div>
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
        <span>© {new Date().getFullYear()} YASH VARDHAN SINGH</span>
        <span>DESIGNED & BUILT WITH CODE</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;
