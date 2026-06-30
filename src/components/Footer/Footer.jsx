import "./Footer.css";
import { Link } from "react-router-dom";
function Footer() {

    return (

        <footer className="footer">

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