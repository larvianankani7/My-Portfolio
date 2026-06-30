import "./Hero.css";
import developer from "../../assets/images/developer.svg";
import { Link } from "react-router-dom";
function Hero() {
    return (
        <section className="hero">

            <div className="hero-glow"></div>

            <div className="hero-left">

                <p className="hero-intro">
                    Hello, I'm
                </p>

                <h1>
                    Larvia
                </h1>

                <h2 className="gradient-text">
                    Full Stack Developer
                </h2>

                <p className="hero-description">
                    Passionate Full Stack Developer focused on building scalable,
                    responsive and modern web applications using Java,
                    Spring Boot, React, MySQL and MongoDB.
                    I enjoy transforming ideas into real-world products that
                    solve practical problems.
                </p>

                <div className="hero-buttons">

                    <Link to="/projects">
                        <button className="primary-btn">
                            View Projects
                        </button>
                    </Link>

                    <a href="/resume.pdf" download>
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

                <img
                    src={developer}
                    alt="Developer"
                    className="developer-image"
                />

            </div>

        </section>
    );
}

export { Hero };