import "./About.css";

function About() {
    return (
        <section className="about" id="about">

            <h2 className="section-title">
                About Me
            </h2>

            <div className="about-container">

                <div className="about-left">

                    <img
                        src="/coding-setup.svg"
                        alt="Coding Setup"
                        className="about-image"
                    />

                </div>

                <div className="about-right">

                    <p className="about-small">
                        WHO AM I?
                    </p>

                    <h3>
                        Passionate Java Full Stack Developer
                    </h3>

                    <p className="about-description">

                        I'm a developer who enjoys creating modern,
                        scalable and responsive web applications.

                        I love transforming ideas into real projects while
                        continuously learning new technologies.

                        Besides development, I also enjoy UI designing,
                        creative editing, Unreal Engine and storytelling.

                    </p>

                    <div className="about-stats">

                        <div className="stat-card">
                            <h2>10+</h2>
                            <p>Technologies</p>
                        </div>

                        <div className="stat-card">
                            <h2>10+</h2>
                            <p>Projects</p>
                        </div>

                        <div className="stat-card">
                            <h2>∞</h2>
                            <p>Learning</p>
                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}

export { About };