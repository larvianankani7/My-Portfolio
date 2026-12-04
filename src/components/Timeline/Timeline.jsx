import { useEffect, useRef, useState } from "react";
import "./Timeline.css";
import {
  FaArrowUpRightFromSquare,
  FaAward,
  FaBookOpen,
  FaBrain,
  FaBriefcase,
  FaCertificate,
  FaEye,
  FaGraduationCap,
  FaMagnifyingGlass,
  FaTrophy,
} from "react-icons/fa6";
import { TIMELINE_CARD_VIDEO, timelineData } from "./timelineData";

const TIMELINE_ICON_MAP = {
  education: FaGraduationCap,
  internship: FaBriefcase,
  achievement: FaAward,
  publication: FaBookOpen,
  winner: FaTrophy,
  vision: FaEye,
  memory: FaBrain,
  search: FaMagnifyingGlass,
  certification: FaCertificate,
};

function TimelineCard({
  item,
  index,
  isVisible,
  isActive,
  prefersReducedMotion,
  registerItemRef,
}) {
  const videoRef = useRef(null);
  const cardRef = useRef(null);
  const Icon = TIMELINE_ICON_MAP[item.iconKey] || FaAward;

  useEffect(() => {
    const video = videoRef.current;
    const card = cardRef.current;
    if (!video || !card) return;

    video.muted = true;
    video.defaultMuted = true;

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
      { rootMargin: "200px 0px" }
    );

    observer.observe(card);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  const itemClasses = [
    "timeline-item",
    index % 2 === 0 ? "left" : "right",
    isVisible ? "timeline-item--visible" : "",
    isActive ? "timeline-item--active" : "",
    item.winner ? "timeline-item--winner" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={(el) => {
        cardRef.current = el;
        registerItemRef(index, el);
      }}
      data-index={index}
      className={itemClasses}
    >
      <div className="timeline-dot" aria-hidden="true">
        <span className="timeline-dot-core" />
      </div>

      <article
        className={`timeline-content${item.winner ? " timeline-content--winner" : ""}`}
      >
        <video
          ref={videoRef}
          className="timeline-card-video"
          src={TIMELINE_CARD_VIDEO}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        <div className="timeline-card-overlay" aria-hidden="true" />

        <div className="timeline-card-inner">
          <div className="timeline-card-top">
            <span className="timeline-year">{item.year}</span>

            <div className="timeline-meta-badges">
              {item.winner ? (
                <span className="timeline-badge timeline-badge--winner">
                  <FaTrophy aria-hidden="true" />
                  <span>Winner</span>
                </span>
              ) : (
                <span className="timeline-badge">
                  <Icon aria-hidden="true" />
                  <span>{item.category}</span>
                </span>
              )}
            </div>
          </div>

          <div className="timeline-heading-row">
            <span className="timeline-icon-pill" aria-hidden="true">
              <Icon />
            </span>
            <h3 className="timeline-heading">{item.title}</h3>
          </div>

          <h4 className="timeline-subtitle">{item.subtitle}</h4>

          <p className="timeline-desc">
            {item.descParts.map((part, partIdx) =>
              part.highlight ? (
                <strong className="timeline-highlight" key={partIdx}>
                  {part.text}
                </strong>
              ) : (
                <span key={partIdx}>{part.text}</span>
              )
            )}
          </p>

          {item.links && item.links.length > 0 && (
            <div className="timeline-links">
              {item.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="timeline-link"
                >
                  <span>{link.label}</span>
                  <FaArrowUpRightFromSquare aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>
      </article>
    </div>
  );
}

function Timeline() {
  const containerRef = useRef(null);
  const itemRefs = useRef([]);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [visibleIndices, setVisibleIndices] = useState(() => {
    if (typeof IntersectionObserver === "undefined") {
      return new Set(timelineData.map((_, i) => i));
    }
    return new Set([0, 1]);
  });
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event) => setPrefersReducedMotion(event.matches);

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setVisibleIndices((prev) => {
          const next = new Set(prev);
          let changed = false;
          for (const entry of entries) {
            if (entry.isIntersecting) {
              const idx = Number(entry.target.getAttribute("data-index"));
              if (!Number.isNaN(idx) && !next.has(idx)) {
                next.add(idx);
                changed = true;
              }
            }
          }
          return changed ? next : prev;
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -60px 0px" }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  useEffect(() => {
    let rafId = null;

    const updateTimelineScroll = () => {
      rafId = null;
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 800;
      const anchorY = viewportHeight * 0.45;
      const rawProgress = (anchorY - rect.top) / Math.max(rect.height, 1);
      const clampedProgress = Math.min(1, Math.max(0.05, rawProgress));
      setProgress(clampedProgress);

      let closestIdx = 0;
      let closestDist = Infinity;

      itemRefs.current.forEach((el, idx) => {
        if (!el) return;
        const itemRect = el.getBoundingClientRect();
        const itemCenter = itemRect.top + itemRect.height * 0.35;
        const dist = Math.abs(itemCenter - anchorY);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateTimelineScroll);
    };

    updateTimelineScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const registerItemRef = (index, el) => {
    itemRefs.current[index] = el;
  };

  return (
    <section className="timeline" id="timeline">
      <h2 className="section-title">Professional Timeline</h2>

      <div className="timeline-container" ref={containerRef}>
        <div
          className="timeline-progress-line"
          style={{ transform: `translateX(-50%) scaleY(${progress})` }}
          aria-hidden="true"
        />

        {timelineData.map((item, index) => (
          <TimelineCard
            key={item.id}
            item={item}
            index={index}
            isVisible={prefersReducedMotion || visibleIndices.has(index)}
            isActive={activeIndex === index}
            prefersReducedMotion={prefersReducedMotion}
            registerItemRef={registerItemRef}
          />
        ))}
      </div>
    </section>
  );
}

export { Timeline };
