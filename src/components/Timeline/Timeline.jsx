import "./Timeline.css";
const timelineData = [
    {
        year:"2024 - 2028",
        title:"B.Tech Computer Science Engineering",
        subtitle:"Oriental University",
        desc:"Currently pursuing Bachelor's degree in Computer Science Engineering."
    },
    {
        year:"2026",
        title:"Web Developer Intern",
        subtitle:"Amdox Technologies",
        desc:"Built Certification System and Job Listing Portal using Java Spring Boot, MySQL and REST APIs."
    },
    {
        year:"2026",
        title:"Web Developer Intern",
        subtitle:"Cloudcredits Technologies Pvt. Ltd.",
        desc:"Developed Expense Tracker and Landing Page using React with backend integration."
    },
    {
        year:"2026",
        title:"Achievements",
        subtitle:"Hackathons & AICTE",
        desc:"🥇 1st Place - University Hackathon | AICTE Published Proposal | AICTE Idea Lab Selection | HCP Programming Lab."
    },
    {
        year:"2026",
        title:"Web Developer Intern",
        subtitle:"HCLTech • Indore",
        desc:"Built AI English Writing Coach using MERN + AI. Developed frontend, backend and REST APIs."
    },
    {
        year:"2026",
        title:"Publication",
        subtitle:"AICTE",
        desc:"AICTE Idea Lab Proposal accepted by AICTE, Ministry of Education, Government of India."
    },
    {
        year:"2024 - 2026",
        title:"Certifications",
        subtitle:"Programming • Full Stack • AI",
        desc:"Java, Spring Boot, MySQL, MongoDB, Node.js, MERN Stack, Git & GitHub, Microsoft AI Fundamentals."
    }
];
function Timeline(){

    return(

        <section className="timeline" id="timeline">

            <h2 className="section-title">
                Professional Timeline
            </h2>

            <div className="timeline-container">

                {

                    timelineData.map((item,index)=>(

                        <div
                            className={`timeline-item ${
                                index%2===0
                                ? "left"
                                : "right"
                            }`}
                            key={index}
                        >

                            <div className="timeline-dot"></div>

                            <div className="timeline-content">

                                <span className="timeline-year">
                                    {item.year}
                                </span>

                                <h3>{item.title}</h3>

                                <h4>{item.subtitle}</h4>

                                <p>{item.desc}</p>

                            </div>

                        </div>

                    ))

                }

            </div>

        </section>

    )

}

export {Timeline};