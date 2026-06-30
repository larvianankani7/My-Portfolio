import "./Skills.css";

import reactLogo from "../../assets/images/react.svg";
import htmlLogo from "../../assets/images/html.svg";
import cssLogo from "../../assets/images/css.svg";
import jsLogo from "../../assets/images/javascript.svg";

import javaLogo from "../../assets/images/java.svg";
import springLogo from "../../assets/images/spring.svg";
import nodeLogo from "../../assets/images/node.svg";
import expressLogo from "../../assets/images/express.svg";

import mysqlLogo from "../../assets/images/mysql.svg";
import mongoLogo from "../../assets/images/mongodb.svg";

import gitLogo from "../../assets/images/git.svg";
import githubLogo from "../../assets/images/github.svg";
import vscodeLogo from "../../assets/images/vscode.svg";
import postmanLogo from "../../assets/images/postman.svg";
import viteLogo from "../../assets/images/vite.svg";
import aiLogo from "../../assets/images/ai.svg";

import pythonLogo from "../../assets/images/python.svg";
import cLogo from "../../assets/images/c.svg";
import cppLogo from "../../assets/images/cpp.svg";

const skillData = {

    Frontend: [
        { name: "React", logo: reactLogo },
        { name: "HTML", logo: htmlLogo },
        { name: "CSS", logo: cssLogo },
        { name: "JavaScript", logo: jsLogo },
        { name: "Vite", logo: viteLogo }
    ],

    Backend: [
        { name: "Java", logo: javaLogo },
        { name: "Spring Boot", logo: springLogo },
        { name: "Node.js", logo: nodeLogo },
        { name: "Express", logo: expressLogo }
    ],

    Database: [
        { name: "MySQL", logo: mysqlLogo },
        { name: "MongoDB", logo: mongoLogo }
    ],

    Languages: [
        { name: "Python", logo: pythonLogo },
        { name: "C", logo: cLogo },
        { name: "C++", logo: cppLogo },
        { name: "SQL", logo: mysqlLogo }
    ],

    Tools: [
        { name: "Git", logo: gitLogo },
        { name: "GitHub", logo: githubLogo },
        { name: "VS Code", logo: vscodeLogo },
        { name: "Postman", logo: postmanLogo },
        { name: "AI / LLM", logo: aiLogo }
    ]

};

function Skills() {

    return (

        <section className="skills" id="skills">

            <h2 className="section-title">
                Skills
            </h2>

            {

                Object.entries(skillData).map(([category, skills]) => (

                    <div
                        className="skill-section"
                        key={category}
                    >

                        <h3>{category}</h3>

                        <div className="skills-grid">

                            {

                                skills.map((skill) => (

                                    <div
                                        className="skill-card"
                                        key={skill.name}
                                    >

                                        <img
                                            src={skill.logo}
                                            alt={skill.name}
                                        />

                                        <span>{skill.name}</span>

                                    </div>

                                ))

                            }

                        </div>

                    </div>

                ))

            }

        </section>

    );

}

export { Skills };