import "./Navbar.css";
import { Link } from "react-router-dom";
import resume from "../../assets/resume/resume.pdf";
export function Navbar() {
    return (
        <nav className="navbar">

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

            <button className="resume-btn" onClick={() => window.open(resume, "_blank")}>
                Resume
            </button>

        </nav>
    );
}