import "./Contact.css";

function Contact() {

    return (

        <section className="contact" id="contact">

            <h2 className="section-title">
                Let's Work Together
            </h2>

            <div className="contact-container">

                <div className="contact-left">

                    <h3>Larvia Nankani</h3>

                    <p className="contact-role">
                        Java Spring Boot | MERN Stack Developer
                    </p>

                    <div className="contact-info">

                        <div>
                            📍 Rajiv Gandhi, Indore, India - 452002
                        </div>

                        <div>
                            📞 +91 7000363129
                        </div>

                        <div>
                            ✉ larvianankani11@gmail.com
                        </div>

                    </div>

                    <div className="social-links">

                        <a
                            href="https://github.com/larvianankani7"
                            target="_blank"
                            rel="noreferrer"
                            className="social-icon"
                            >
                                <i className="fa-brands fa-github"></i>
                        </a>

                        <a
                            href="https://linkedin.com/in/larvia05"
                            target="_blank"
                            rel="noreferrer"
                            className="social-icon"
                            >
                                <i className="fa-brands fa-linkedin"></i>
                        </a>

                    </div>

                </div>

                <div className="contact-right">

                    <form>

                        <input
                            type="text"
                            placeholder="Your Name"
                        />

                        <input
                            type="email"
                            placeholder="Your Email"
                        />

                        <textarea
                            rows="7"
                            placeholder="Message"
                        ></textarea>

                        <button className="primary-btn">
                            Send Message
                        </button>

                    </form>

                </div>

            </div>

        </section>

    )

}

export { Contact };