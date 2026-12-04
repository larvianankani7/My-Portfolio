import { useEffect, useRef } from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";

const RESUME_URL = "/LarviaNankani_Full_Stack_Developer_Resume.pdf";
const SAKURA_VIDEO_SRC = "/contact-card-bg.mp4";

export function Navbar() {
    const videoRef = useRef(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        video.muted = true;
        video.defaultMuted = true;

        const playPromise = video.play();
        if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(() => {});
        }
    }, []);

    return (
        <nav className="navbar">
            <div className="navbar-bg-layer" aria-hidden="true">
                <video
                    ref={videoRef}
                    className="navbar-bg-video"
                    src={SAKURA_VIDEO_SRC}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                />
                <div className="navbar-bg-overlay" />
            </div>

            <div className="logo">
                Portfolio
            </div>

            <ul className="nav-links">

                <li><Link to="/">Home</Link></li>

                <li><Link to="/about">About</Link></li>

                <li><Link to="/skills">Skills</Link></li>

                <li><Link to="/projects">Projects</Link></li>

                <li><Link to="/timeline">Timeline</Link></li>

                <li><Link to="/contact">Contact</Link></li>

            </ul>

            <button
                className="resume-btn"
                onClick={() => window.open(RESUME_URL, "_blank", "noopener,noreferrer")}
            >
                Resume
            </button>

        </nav>
    );
}