import { useEffect, useRef } from "react";
import "./Skills.css";
import {
  professionalSkills,
  technicalSkillCategories,
} from "./skillsData";

const SKILL_CARD_VIDEO_SRC = "/skill-card-bg.mp4";

function SkillCard({ skill, variant = "technical" }) {
  const cardRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    const video = videoRef.current;
    if (!card || !video) return;

    video.muted = true;
    video.defaultMuted = true;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      const p = video.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const playPromise = video.play();
            if (playPromise && typeof playPromise.catch === "function") {
              playPromise.catch(() => {});
            }
          } else {
            video.pause();
          }
        }
      },
      { rootMargin: "160px 0px" }
    );

    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  const IconComponent = skill.Icon;
  const imgClass = skill.invert
    ? "skill-card-img skill-card-img--invert"
    : skill.brighten
      ? "skill-card-img skill-card-img--bright"
      : "skill-card-img";

  return (
    <div
      ref={cardRef}
      className={`skill-card skill-card--${variant}`}
    >
      <video
        ref={videoRef}
        className="skill-card-video"
        src={SKILL_CARD_VIDEO_SRC}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <div className="skill-card-overlay" aria-hidden="true" />

      <div className="skill-card-content">
        <div className="skill-card-icon-wrap">
          {skill.logo ? (
            <img
              src={skill.logo}
              alt={skill.name}
              className={imgClass}
              loading="lazy"
            />
          ) : IconComponent ? (
            <IconComponent
              className="skill-card-vector"
              style={{ color: skill.iconColor || "#c4b5fd" }}
              aria-hidden="true"
            />
          ) : null}
        </div>
        <span className="skill-card-name">{skill.name}</span>
      </div>
    </div>
  );
}

function Skills() {
  return (
    <section className="skills" id="skills">
      <h2 className="section-title">Skills</h2>

      <div className="skills-group" aria-label="Technical Skills">
        {technicalSkillCategories.map(({ category, skills }) => (
          <div className="skill-section" key={category}>
            <h3>{category}</h3>

            <div className="skills-grid">
              {skills.map((skill) => (
                <SkillCard
                  key={skill.name}
                  skill={skill}
                  variant="technical"
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="skills-divider" aria-hidden="true" />

      <div
        className="skills-group skills-group--professional"
        aria-labelledby="professional-skills-heading"
      >
        <div className="skill-section">
          <div className="skills-group-header">
            <span className="skills-group-badge">Beyond Code</span>
            <h3 id="professional-skills-heading">
              Professional &amp; Extracurricular Skills
            </h3>
            <p className="skills-group-subtitle">
              Strengths built through internships, 10+ hackathons, and
              collaborative problem solving.
            </p>
          </div>

          <div className="skills-grid">
            {professionalSkills.map((skill) => (
              <SkillCard
                key={skill.name}
                skill={skill}
                variant="professional"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export { Skills };
