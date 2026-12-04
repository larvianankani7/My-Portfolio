import { useState } from "react";
import "./Projects.css";
import {
  FaArrowUpRightFromSquare,
  FaBookOpen,
  FaBrain,
  FaBriefcase,
  FaBuildingColumns,
  FaCertificate,
  FaChartColumn,
  FaCode,
  FaDatabase,
  FaEye,
  FaFilm,
  FaGithub,
  FaJava,
  FaLock,
  FaMagnifyingGlass,
  FaMusic,
  FaPenRuler,
  FaServer,
  FaShieldHalved,
  FaTrophy,
  FaUsers,
} from "react-icons/fa6";
import { FaCss3Alt } from "react-icons/fa";
import {
  SiBootstrap,
  SiDocker,
  SiExpress,
  SiFastify,
  SiGoogle,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiOllama,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiSpring,
  SiSpringboot,
  SiSqlite,
  SiStreamlit,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { PROJECT_CARD_VIDEO, PROJECT_CATEGORIES } from "./projectsData";

const PROJECT_ICON_MAP = {
  crypto: FaLock,
  security: FaShieldHalved,
  vision: FaEye,
  memory: FaBrain,
  search: FaMagnifyingGlass,
  briefcase: FaBriefcase,
  certificate: FaCertificate,
  chart: FaChartColumn,
  ai: FaBrain,
  media: FaFilm,
  bank: FaBuildingColumns,
  book: FaBookOpen,
  lock: FaLock,
  whiteboard: FaPenRuler,
  hub: FaUsers,
  audio: FaMusic,
};

const TECH_ICON_MAP = {
  Python: { Icon: SiPython, color: "#3776ab" },
  "SHA-256": { Icon: FaLock, color: "#c4b2ff" },
  HMAC: { Icon: FaShieldHalved, color: "#a98bff" },
  React: { Icon: SiReact, color: "#61dafb" },
  "React Router": { Icon: SiReact, color: "#61dafb" },
  TypeScript: { Icon: SiTypescript, color: "#3178c6" },
  JavaScript: { Icon: SiJavascript, color: "#f7df1e" },
  "Three.js": { Icon: SiThreedotjs, color: "#ffffff" },
  "React Three Fiber": { Icon: SiThreedotjs, color: "#c4b2ff" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#38bdf8" },
  Vite: { Icon: SiVite, color: "#bd34fe" },
  Fastify: { Icon: SiFastify, color: "#ffffff" },
  "Node.js": { Icon: SiNodedotjs, color: "#68a063" },
  "Express.js": { Icon: SiExpress, color: "#e5e7eb" },
  "Gemini VLM": { Icon: SiGoogle, color: "#a98bff" },
  "Gemini AI": { Icon: SiGoogle, color: "#a98bff" },
  FastAPI: { Icon: FaServer, color: "#10b981" },
  SQLite: { Icon: SiSqlite, color: "#38bdf8" },
  Ollama: { Icon: SiOllama, color: "#f3f4f6" },
  Java: { Icon: FaJava, color: "#f89820" },
  "Spring Boot": { Icon: SiSpringboot, color: "#6db33f" },
  "Spring Security": { Icon: SiSpring, color: "#6db33f" },
  "Spring Data JPA": { Icon: SiSpring, color: "#77bc1f" },
  MySQL: { Icon: SiMysql, color: "#38bdf8" },
  MongoDB: { Icon: SiMongodb, color: "#47a248" },
  Mongoose: { Icon: SiMongodb, color: "#47a248" },
  PostgreSQL: { Icon: SiPostgresql, color: "#38bdf8" },
  "H2 Database": { Icon: FaDatabase, color: "#a98bff" },
  Redis: { Icon: SiRedis, color: "#ef4444" },
  Bootstrap: { Icon: SiBootstrap, color: "#8c54fb" },
  Streamlit: { Icon: SiStreamlit, color: "#ff4b4b" },
  OpenAI: { Icon: FaBrain, color: "#e5e7eb" },
  HTML: { Icon: SiHtml5, color: "#e34f26" },
  CSS: { Icon: FaCss3Alt, color: "#2965f1" },
  Docker: { Icon: SiDocker, color: "#2496ed" },
};

function TechTag({ name }) {
  const entry = TECH_ICON_MAP[name];
  const Icon = entry?.Icon || FaCode;
  const color = entry?.color || "#a98bff";

  return (
    <span className="tech-tag">
      <Icon className="tech-tag-icon" style={{ color }} aria-hidden="true" />
      <span>{name}</span>
    </span>
  );
}

function ProjectCard({ project }) {
  const [imageMissing, setImageMissing] = useState(false);
  const PlaceholderIcon = PROJECT_ICON_MAP[project.iconKey] || FaCode;

  return (
    <article
      className={`project-card${project.winner ? " project-card--winner" : ""}`}
    >
      <video
        className="project-card-video"
        src={PROJECT_CARD_VIDEO}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="project-card-overlay" aria-hidden="true" />

      <div className="project-card-inner">
        <div className="project-media">
          {!imageMissing ? (
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              onError={() => setImageMissing(true)}
            />
          ) : (
            <div className="project-image-placeholder">
              <div className="placeholder-icon-wrap">
                <PlaceholderIcon aria-hidden="true" />
              </div>
              <span className="placeholder-title">{project.title}</span>
              {project.placeholderName && (
                <span className="placeholder-file">
                  {project.placeholderName}
                </span>
              )}
            </div>
          )}

          {project.winner && (
            <span className="project-winner-badge">
              <FaTrophy aria-hidden="true" />
              <span>WINNER</span>
            </span>
          )}
        </div>

        <div className="project-info">
          <div className="project-meta-row">
            <span className="project-context-badge">{project.context}</span>
          </div>

          <h3>{project.title}</h3>

          <p>{project.description}</p>

          <div className="project-tech" aria-label="Technologies used">
            {project.tech.map((tech) => (
              <TechTag key={tech} name={tech} />
            ))}
          </div>

          {(project.github || project.demo) && (
            <div className="project-buttons">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-btn project-btn--github"
                >
                  <FaGithub aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              )}

              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="project-btn project-btn--demo"
                >
                  <span>Live Demo</span>
                  <FaArrowUpRightFromSquare aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function Projects() {
  const totalCount = PROJECT_CATEGORIES.reduce(
    (sum, category) => sum + category.projects.length,
    0
  );

  return (
    <main className="projects-page" id="projects">
      <header className="projects-hero">
        <span className="projects-eyebrow">
          Java Spring Boot | MERN Stack Developer
        </span>
        <h1 className="projects-page-title">My Projects</h1>
        <p className="projects-page-subtitle">
          A complete collection of {totalCount} projects spanning competitive
          Hackathon Projects, hands-on Internship Projects, and self-driven
          Personal Projects across full-stack engineering, security, and AI.
        </p>

        <nav className="projects-category-nav" aria-label="Project categories">
          {PROJECT_CATEGORIES.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="projects-nav-pill"
            >
              <span>{category.title}</span>
              <span className="projects-nav-count">
                {category.projects.length}
              </span>
            </a>
          ))}
        </nav>
      </header>

      {PROJECT_CATEGORIES.map((category) => (
        <section
          className="projects-category-section"
          id={category.id}
          key={category.id}
          aria-labelledby={`${category.id}-heading`}
        >
          <header className="projects-section-header">
            <span className="projects-section-eyebrow">{category.eyebrow}</span>
            <h2 className="projects-section-title" id={`${category.id}-heading`}>
              {category.title}
            </h2>
            <p className="projects-section-subtitle">{category.subtitle}</p>
          </header>

          <div className="projects-grid">
            {category.projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}

export { Projects };
