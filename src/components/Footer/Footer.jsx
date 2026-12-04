import { useEffect, useRef } from "react";
import "./Footer.css";
import { Link } from "react-router-dom";

const SAKURA_VIDEO_SRC = "/contact-card-bg.mp4";

function Footer() {
    const footerRef = useRef(null);
    const videoRef = useRef(null);

    useEffect(() => {
        const footer = footerRef.current;
        const video = videoRef.current;
        if (!footer || !video) return;

        video.muted = true;
        video.defaultMuted = true;

        const attemptPlay = () => {
            const playPromise = video.play();
            if (playPromise && typeof playPromise.catch === "function") {
                playPromise.catch(() => {});
            }
        };

        if (typeof IntersectionObserver === "undefined") {
            attemptPlay();
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        attemptPlay();
                    } else {
                        video.pause();
                    }
                }
            },
            { rootMargin: "120px 0px" }
        );

        observer.observe(footer);
        return () => observer.disconnect();
    }, []);

    return (

        <footer className="footer" ref={footerRef}>

            <div className="footer-bg-layer" aria-hidden="true">
                <video
                    ref={videoRef}
                    className="footer-bg-video"
                    src={SAKURA_VIDEO_SRC}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                />
                <div className="footer-bg-overlay" />
            </div>

            <div className="footer-content">

                <h3>Larvia Nankani</h3>

                <p>
                    Java Spring Boot • MERN Stack Developer
                </p>

                <div className="footer-links">

                    <Link to="/">Home</Link>

                    <Link to="/about">About</Link>

                    <Link to="/skills">Skills</Link>

                    <Link to="/projects">Projects</Link>

                    <Link to="/timeline">Timeline</Link>

                    <Link to="/contact">Contact</Link>

                </div>

                <div className="footer-line"></div>

                <p className="copyright">

                    © 2026 Larvia Nankani. All Rights Reserved.

                </p>

            </div>

        </footer>

    );

}

export { Footer };