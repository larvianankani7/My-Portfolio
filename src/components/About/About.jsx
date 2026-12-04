import "./About.css";
import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaBriefcase,
  FaCalendarDays,
  FaCertificate,
  FaGithub,
  FaGraduationCap,
  FaLanguage,
  FaLocationDot,
} from "react-icons/fa6";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  FEATURED_PROJECTS,
  HERO_PROFILE,
  INTERNSHIPS,
  LANGUAGES,
  SKILL_GROUPS,
  TECH_STACKS,
} from "./aboutData";
import {
  HeroDeveloperVisual,
  ProjectVisual,
  TechIcon,
} from "./AboutIllustrations";

/**
 * Consistent section heading block used across all About page sections.
 */
function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <header className="about-section-header">
      {eyebrow && <span className="about-section-eyebrow">{eyebrow}</span>}
      <h2 className="about-section-title">{title}</h2>
      {subtitle && <p className="about-section-subtitle">{subtitle}</p>}
    </header>
  );
}

function About() {
  return (
    <main className="about-page" id="about">
      {/* 1. ABOUT HERO SECTION */}
      <section className="about-hero" aria-labelledby="about-hero-heading">
        <div className="about-hero-content">
          <span className="about-eyebrow">{HERO_PROFILE.eyebrow}</span>

          <h1 className="about-hero-name" id="about-hero-heading">
            {HERO_PROFILE.name}
          </h1>

          <h2 className="about-hero-designation">
            <span>{HERO_PROFILE.designationLeft}</span>
            <span className="about-designation-sep" aria-hidden="true">
              |
            </span>
            <span>{HERO_PROFILE.designationRight}</span>
          </h2>

          <p className="about-hero-intro">{HERO_PROFILE.intro}</p>

          <div className="about-hero-highlights">
            {HERO_PROFILE.highlights.map((item) => (
              <div className="about-highlight-chip" key={item.label}>
                <span className="highlight-label">{item.label}</span>
                <strong className="highlight-value">{item.value}</strong>
              </div>
            ))}
          </div>
        </div>

        <HeroDeveloperVisual />
      </section>

      {/* 2. MY TECHNICAL IDENTITY — TWO DEVELOPMENT STACKS */}
      <section className="about-section" aria-labelledby="stacks-heading">
        <SectionHeader
          eyebrow="Technical Identity"
          title="Two Core Development Stacks"
          subtitle="Architectural patterns I use across backend engineering, API design, and full-stack web applications."
        />

        <div className="stacks-grid" id="stacks-heading">
          {TECH_STACKS.map((stack) => (
            <article
              className={`stack-card stack-card--${stack.accent}`}
              key={stack.id}
            >
              <div className="stack-card-top">
                <span className="stack-badge">{stack.badge}</span>
                <h3 className="stack-title">{stack.title}</h3>
                <p className="stack-summary">{stack.summary}</p>
              </div>

              <div className="stack-tech-strip" aria-label={`${stack.title} technologies`}>
                {stack.technologies.map((tech) => (
                  <div className="stack-tech-pill" key={tech.name}>
                    <TechIcon iconKey={tech.iconKey} size={18} />
                    <span>{tech.name}</span>
                  </div>
                ))}
              </div>

              <div className="stack-flow-box">
                <span className="stack-flow-caption">General Architecture Flow</span>
                <div
                  className="stack-flow-diagram"
                  role="list"
                  aria-label={`${stack.title} architecture flow`}
                >
                  {stack.flow.map((node, index) => (
                    <div className="stack-flow-step" key={node.label} role="listitem">
                      <div className="flow-node">
                        <div className="flow-node-icon">
                          <TechIcon iconKey={node.iconKey} size={20} />
                        </div>
                        <span className="flow-node-title">{node.label}</span>
                        <span className="flow-node-sub">{node.sub}</span>
                      </div>

                      {index < stack.flow.length - 1 && (
                        <div className="flow-connector" aria-hidden="true">
                          <span className="flow-line" />
                          <FaArrowRight className="flow-arrow" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="stacks-footnote">
          These diagrams illustrate the general structure of each stack; individual
          projects use the specific technologies suited to their requirements.
        </p>
      </section>

      {/* 3. MY TECHNICAL SKILLS */}
      <section className="about-section" aria-labelledby="skills-heading">
        <SectionHeader
          eyebrow="Capabilities"
          title="My Technical Skills"
          subtitle="Languages, frameworks, databases, and developer tools from my engineering workflow."
        />

        <div className="about-skills-grid" id="skills-heading">
          {SKILL_GROUPS.map((group) => (
            <article className="skill-group-panel" key={group.category}>
              <div className="skill-group-header">
                <div className="skill-group-icon">
                  <TechIcon iconKey={group.iconKey} size={18} />
                </div>
                <h3>{group.category}</h3>
              </div>

              <div className="skill-items-wrap">
                {group.items.map((skill) => (
                  <div className="skill-item-chip" key={skill.name}>
                    <TechIcon iconKey={skill.iconKey} size={18} />
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. PROFESSIONAL EXPERIENCE — INTERNSHIP JOURNEY */}
      <section className="about-section" aria-labelledby="experience-heading">
        <SectionHeader
          eyebrow="Experience"
          title="Internship Journey"
          subtitle="Hands-on industry experience building production-ready web applications, APIs, and AI-powered tools."
        />

        <div className="exp-timeline" id="experience-heading">
          {INTERNSHIPS.map((item) => (
            <article className="exp-timeline-item" key={`${item.company}-${item.period}`}>
              <div className="exp-timeline-marker" aria-hidden="true">
                <span className="exp-dot" />
              </div>

              <div className="exp-card">
                <div className="exp-card-header">
                  <div>
                    <h3 className="exp-company">{item.company}</h3>
                    <p className="exp-role">
                      <FaBriefcase aria-hidden="true" />
                      <span>{item.role}</span>
                    </p>
                  </div>

                  <div className="exp-meta">
                    <span className="exp-meta-pill">
                      <FaCalendarDays aria-hidden="true" />
                      <span>{item.period}</span>
                    </span>
                    <span className="exp-meta-pill exp-meta-pill--muted">
                      <FaLocationDot aria-hidden="true" />
                      <span>{item.location}</span>
                    </span>
                  </div>
                </div>

                <ul className="exp-points">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="exp-tech-row">
                  {item.tech.map((t) => (
                    <span className="exp-tech-badge" key={t.name}>
                      <TechIcon iconKey={t.iconKey} size={14} />
                      <span>{t.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. FEATURED PROJECTS — DEVELOPMENT EXPERIENCE */}
      <section className="about-section" aria-labelledby="projects-heading">
        <SectionHeader
          eyebrow="Selected Work"
          title="Featured Projects"
          subtitle="A snapshot of full-stack platforms, developer tools, and AI systems built across internships and independent work."
        />

        <div className="about-projects-grid" id="projects-heading">
          {FEATURED_PROJECTS.map((project) => (
            <article className="about-project-card" key={project.id}>
              <div className="about-project-visual">
                <ProjectVisual type={project.visualType} />
                <div className="project-visual-icons">
                  {project.techIcons.map((iconKey) => (
                    <span className="project-mini-icon" key={iconKey}>
                      <TechIcon iconKey={iconKey} size={15} />
                    </span>
                  ))}
                </div>
              </div>

              <div className="about-project-body">
                <h3 className="about-project-title">{project.title}</h3>
                <p className="about-project-desc">{project.description}</p>

                <div className="about-project-tags">
                  {project.tags.map((tag) => (
                    <span className="about-project-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="about-project-links">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="about-link-btn"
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
                      className="about-link-btn about-link-btn--accent"
                    >
                      <span>Live Demo</span>
                      <FaArrowUpRightFromSquare aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="about-projects-cta">
          <Link to="/projects" className="about-outline-cta">
            <span>Explore Full Projects Showcase</span>
            <FaArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 6. HACKATHONS & ACHIEVEMENTS */}
      <section className="about-section" aria-labelledby="achievements-heading">
        <SectionHeader
          eyebrow="Recognition & Competitions"
          title="Hackathons & Achievements"
          subtitle="Competitive builds, hackathon victories, national selections, and government-recognized innovation."
        />

        <div className="achievements-grid" id="achievements-heading">
          {ACHIEVEMENTS.map((item) => (
            <article className="achievement-card" key={item.title}>
              <div className="achievement-top">
                <div className="achievement-icon-wrap">
                  <TechIcon iconKey={item.iconType} size={20} />
                </div>
                <span className="achievement-badge">{item.badge}</span>
              </div>

              <span className="achievement-category">{item.category}</span>
              <h3 className="achievement-title">{item.title}</h3>
              <p className="achievement-desc">{item.description}</p>

              {item.linkUrl && (
                <a
                  href={item.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="achievement-link"
                >
                  <span>{item.linkLabel}</span>
                  <FaArrowUpRightFromSquare aria-hidden="true" />
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* 7. EDUCATION & LANGUAGES */}
      <section className="about-section" aria-labelledby="education-heading">
        <SectionHeader
          eyebrow="Academic Background"
          title="Education & Languages"
        />

        <div className="edu-lang-grid" id="education-heading">
          <article className="education-card">
            <div className="education-visual" aria-hidden="true">
              <div className="education-icon-orb">
                <FaGraduationCap size={30} />
              </div>
              <div className="education-track-line" />
              <span className="education-year-pill">2024 – June 2028</span>
            </div>

            <div className="education-details">
              <span className="education-label">Undergraduate Degree</span>
              <h3>{EDUCATION.degree}</h3>
              <p className="education-institution">
                <FaLocationDot aria-hidden="true" />
                <span>{EDUCATION.institution}</span>
              </p>

              <div className="education-meta-grid">
                <div className="education-meta-box">
                  <span>Duration</span>
                  <strong>{EDUCATION.duration}</strong>
                </div>
                <div className="education-meta-box">
                  <span>Expected Completion</span>
                  <strong>{EDUCATION.expectedCompletion}</strong>
                </div>
              </div>
            </div>
          </article>

          <article className="languages-card" aria-label="Languages">
            <div className="languages-header">
              <div className="languages-icon-wrap">
                <FaLanguage size={22} aria-hidden="true" />
              </div>
              <div>
                <span className="education-label">Communication</span>
                <h3>Languages</h3>
              </div>
            </div>

            <div className="languages-list">
              {LANGUAGES.map((lang) => (
                <div className="language-pill" key={lang.name}>
                  <span className="language-script" aria-hidden="true">
                    {lang.script}
                  </span>
                  <span className="language-name">{lang.name}</span>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* 8. CERTIFICATIONS & CONTINUOUS LEARNING */}
      <section
        className="about-section about-section--last"
        aria-labelledby="certifications-heading"
      >
        <SectionHeader
          eyebrow="Continuous Learning"
          title="Certifications & Bootcamps"
          subtitle="Structured coursework, technical bootcamps, and verified hackathon/internship credentials."
        />

        <div className="certs-grid" id="certifications-heading">
          {CERTIFICATIONS.map((group) => (
            <article className="cert-group-card" key={group.category}>
              <div className="cert-group-header">
                <div className="cert-group-icon">
                  <TechIcon iconKey={group.iconKey} size={18} />
                </div>
                <h3>{group.category}</h3>
              </div>

              <ul className="cert-list">
                {group.items.map((cert) => (
                  <li key={cert}>
                    <FaCertificate className="cert-bullet-icon" aria-hidden="true" />
                    <span>{cert}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export { About };
