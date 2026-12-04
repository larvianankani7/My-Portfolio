import { useEffect, useRef } from "react";
import "./Hero.css";
import { Link } from "react-router-dom";
import reactLogo from "../../assets/images/react.svg";
import nodeLogo from "../../assets/images/node.svg";
import mysqlLogo from "../../assets/images/mysql.svg";
import mongoLogo from "../../assets/images/mongodb.svg";
import springLogo from "../../assets/images/spring.svg";

const RESUME_URL = "/LarviaNankani_Full_Stack_Developer_Resume.pdf";
const SHOWCASE_VIDEO_SRC = "/skill-card-bg.mp4";

function ViteIcon() {
    return (
        <svg
            viewBox="0 0 256 257"
            className="tech-showcase-svg"
            aria-hidden="true"
        >
            <defs>
                <linearGradient id="hero-vite-a" x1="-.828%" x2="57.636%" y1="7.652%" y2="78.411%">
                    <stop offset="0%" stopColor="#41D1FF" />
                    <stop offset="100%" stopColor="#BD34FE" />
                </linearGradient>
                <linearGradient id="hero-vite-b" x1="43.376%" x2="50.316%" y1="2.242%" y2="89.03%">
                    <stop offset="0%" stopColor="#FFEA83" />
                    <stop offset="8.333%" stopColor="#FFDD35" />
                    <stop offset="100%" stopColor="#FFA800" />
                </linearGradient>
            </defs>
            <path
                fill="url(#hero-vite-a)"
                d="M255.153 37.938L134.897 252.976c-2.483 4.44-8.862 4.466-11.382.048L.875 37.958c-2.746-4.814 1.371-10.646 6.827-9.67l120.385 21.517a6.537 6.537 0 0 0 2.322-.004l117.867-21.483c5.438-.991 9.574 4.796 6.877 9.62Z"
            />
            <path
                fill="url(#hero-vite-b)"
                d="M185.432.063L96.44 17.501a3.268 3.268 0 0 0-2.634 3.014l-5.474 92.456a3.268 3.268 0 0 0 3.997 3.378l24.777-5.718c2.318-.535 4.413 1.507 3.936 3.838l-7.361 36.047c-.495 2.426 1.782 4.5 4.151 3.78l15.304-4.649c2.372-.72 4.652 1.36 4.15 3.788l-11.698 56.621c-.732 3.542 3.979 5.473 5.943 2.437l1.313-2.028l72.516-144.72c1.215-2.423-.88-5.186-3.54-4.672l-25.505 4.922c-2.396.462-4.435-1.77-3.759-4.114l16.646-57.705c.677-2.35-1.37-4.583-3.769-4.113Z"
            />
        </svg>
    );
}

const showcaseTechs = [
    { name: "React", logo: reactLogo, accent: "rgba(97, 218, 251, 0.22)" },
    { name: "Vite", customIcon: <ViteIcon />, accent: "rgba(189, 52, 254, 0.24)" },
    { name: "Node.js", logo: nodeLogo, accent: "rgba(106, 191, 75, 0.22)" },
    { name: "MySQL", logo: mysqlLogo, accent: "rgba(56, 189, 248, 0.22)", brighten: true },
    { name: "MongoDB", logo: mongoLogo, accent: "rgba(87, 174, 71, 0.22)" },
    { name: "Spring Boot", logo: springLogo, accent: "rgba(119, 188, 31, 0.22)" },
];

function Hero() {
    const showcaseVideoRef = useRef(null);

    useEffect(() => {
        const video = showcaseVideoRef.current;
        if (!video) return;

        video.muted = true;
        video.defaultMuted = true;

        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(() => {});
        }
    }, []);

    return (
        <section className="hero">

            <div className="hero-glow"></div>

            <div className="hero-left">

                <p className="hero-intro">
                    Hello, I'm
                </p>

                <h1 className="hero-name">
                    Larvia Nankani
                </h1>

                <h2 className="hero-designation">
                    <span>Java Spring Boot</span>
                    <span className="designation-sep" aria-hidden="true">|</span>
                    <span>MERN Stack Developer</span>
                </h2>

                <p className="hero-description">
                    Passionate Full Stack Developer focused on building scalable, responsive,
                    and modern web applications using Java, Spring Boot, React, Node.js,
                    Express.js, MySQL, and MongoDB. I enjoy transforming ideas into
                    real-world products that solve practical problems.
                </p>

                <div className="hero-buttons">

                    <Link to="/projects">
                        <button className="primary-btn">
                            View Projects
                        </button>
                    </Link>

                    <a
                        href={RESUME_URL}
                        download="LarviaNankani_Full_Stack_Developer_Resume.pdf"
                    >
                        <button className="secondary-btn">
                            Download Resume
                        </button>
                    </a>

                </div>

                <div className="social-links">

                    <a href="https://github.com/larvianankani7"
                        target="_blank">
                        <i className="fa-brands fa-github"></i>
                    </a>

                    <a href="https://www.linkedin.com/in/larvia05"
                            target="_blank">
                        <i className="fa-brands fa-linkedin"></i>
                    </a>

                    <a href="#">
                        <i className="fa-solid fa-envelope"></i>
                    </a>

                </div>

            </div>

            <div className="hero-right">

                <div className="tech-showcase" aria-label="Core Technology Stack">
                    <div className="tech-showcase-glow" aria-hidden="true"></div>
                    <div className="tech-showcase-video-layer" aria-hidden="true">
                        <video
                            ref={showcaseVideoRef}
                            className="tech-showcase-video"
                            src={SHOWCASE_VIDEO_SRC}
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="auto"
                        />
                        <div className="tech-showcase-video-overlay"></div>
                    </div>
                    <div className="tech-showcase-grid">
                        {showcaseTechs.map((tech) => (
                            <div
                                className="tech-showcase-card"
                                key={tech.name}
                                style={{ "--tech-accent": tech.accent }}
                            >
                                <div className="tech-showcase-icon-wrap">
                                    {tech.customIcon ? (
                                        tech.customIcon
                                    ) : (
                                        <img
                                            src={tech.logo}
                                            alt={tech.name}
                                            className={tech.brighten ? "tech-showcase-img tech-brighten" : "tech-showcase-img"}
                                        />
                                    )}
                                </div>
                                <span className="tech-showcase-label">{tech.name}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

        </section>
    );
}

export { Hero };
