import "./Projects.css";

const projects = [
    {
        title: "Book Management Platform",
        featured: true,
        image: "/projects/book-platform.png",
        description:
            "A full-stack Book Management Platform featuring JWT Authentication, personalized dashboards, CRUD operations, search, responsive UI, and secure REST APIs.",
        tech: [
            "Java",
            "Spring Boot",
            "React",
            "JWT",
            "MySQL"
        ],
        github:
            "https://github.com/larvianankani7/Book-Platform",
        demo:
            "https://book-platform-two.vercel.app/"
    },

    {
        title: "AI English Writing Coach",
        image: "/projects/ai-coach.png",
        description:
            "AI-powered writing assistant with grammar correction and writing enhancement using MERN Stack and AI integration.",
        tech: [
            "React",
            "Node",
            "MongoDB",
            "AI"
        ],
        github:
            "https://github.com/larvianankani7/Ai-Eng-Writting-Coach",
        demo:
            "https://ai-eng-writting-coach-h9w9xegx76c5pr6eeudxqs.streamlit.app/"
    },

    {
        title: "Job Listing Portal",
        image: "/projects/job-portal.png",
        description:
            "Job portal with listings, search filters, application tracking and responsive interface.",
        tech: [
            "React",
            "Node",
            "MongoDB"
        ],
        github:
            "https://github.com/larvianankani7/Job-Listing-Portal",
        demo:
            "https://job-listing-portal-silk.vercel.app/"
    },

    {
        title: "Certification System",
        image: "/projects/certificate-system.png",
        description:
            "Certificate generation and verification platform with dynamic PDF generation.",
        tech: [
            "React",
            "Node",
            "MongoDB"
        ],
        github:
            "https://github.com/larvianankani7/Certificate-system",
        demo:
            "https://certificate-system-xi.vercel.app/"
    },

    {
        title: "Expense Tracker",
        image: "/projects/expense-tracker.png",
        description:
            "Expense management system featuring budget tracking and data visualization.",
        tech: [
            "React",
            "Node",
            "MongoDB"
        ],
        github:
            "https://github.com/cloudcreditstechnologies13/Expense-Tracker",
        demo:
            "https://expense-tracker-sooty-seven-70.vercel.app/"
    },

    {
        title: "Bank Simulator",
        image: "/projects/bank-simulator.png",
        description:
            "Interactive banking simulator supporting deposits, withdrawals and transaction history.",
        tech: [
            "HTML",
            "CSS",
            "JavaScript"
        ],
        github:
            "https://github.com/larvianankani7/Pebble-bank-simulator",
        demo:
            "https://pebble-bank-simulator.vercel.app/"
    },

    {
        title: "Netflix Clone",
        image: "/projects/netflix.png",
        description:
            "Responsive Netflix landing page clone built using HTML, CSS and JavaScript.",
        tech: [
            "HTML",
            "CSS",
            "JavaScript"
        ],
        github: "https://codesandbox.io/p/sandbox/netflix-clone-s9867g",
        demo:
            "https://s9867g.csb.app/"
    }
];

function Projects() {

    const featuredProject =
        projects.find(project => project.featured);

    const normalProjects =
        projects.filter(project => !project.featured);

    return (

        <section
            className="projects"
            id="projects"
        >

            <h2 className="section-title">
                Featured Projects
            </h2>

            <div className="featured-project">

                <div className="featured-image">

                    <img
                        src={featuredProject.image}
                        alt={featuredProject.title}
                    />

                </div>

                <div className="featured-content">

                    <h3>
                        {featuredProject.title}
                    </h3>

                    <p>
                        {featuredProject.description}
                    </p>

                    <div className="project-tech">

                        {
                            featuredProject.tech.map((tech) => (

                                <span
                                    key={tech}
                                    className="tech-tag"
                                >
                                    {tech}
                                </span>

                            ))
                        }

                    </div>

                    <div className="project-buttons">

                        <a
                            href={featuredProject.github}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <button className="primary-btn">
                                GitHub
                            </button>
                        </a>

                        <a
                            href={featuredProject.demo}
                            target="_blank"
                            rel="noreferrer"
                        >
                            <button className="secondary-btn">
                                Live Demo
                            </button>
                        </a>

                    </div>

                </div>

            </div>

            <h2
                className="section-title"
                style={{ marginTop: "120px" }}
            >
                More Projects
            </h2>

            <div className="projects-grid">

                {

                    normalProjects.map(project => (

                        <div
                            className="project-card"
                            key={project.title}
                        >

                            <img
                                src={project.image}
                                alt={project.title}
                            />

                            <div className="project-info">

                                <h3>
                                    {project.title}
                                </h3>

                                <p>
                                    {project.description}
                                </p>

                                <div className="project-tech">

                                    {

                                        project.tech.map(tech => (

                                            <span
                                                className="tech-tag"
                                                key={tech}
                                            >
                                                {tech}
                                            </span>

                                        ))

                                    }

                                </div>

                                <div className="project-buttons">

                                    {

                                        project.github && (

                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noreferrer"
                                            >

                                                <button className="primary-btn">

                                                    GitHub

                                                </button>

                                            </a>

                                        )

                                    }

                                    <a
                                        href={project.demo}
                                        target="_blank"
                                        rel="noreferrer"
                                    >

                                        <button className="secondary-btn">

                                            Live Demo

                                        </button>

                                    </a>

                                </div>

                            </div>

                        </div>

                    ))

                }

            </div>

            <p className="more-projects">
                more...
            </p>

        </section>

    );

}

export { Projects };