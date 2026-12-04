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

import {
  SiBootstrap,
  SiEclipseide,
  SiSpring,
  SiTailwindcss,
} from "react-icons/si";
import {
  FaLightbulb,
  FaPeopleGroup,
  FaRocket,
  FaServer,
  FaTrophy,
  FaWandMagicSparkles,
} from "react-icons/fa6";

/**
 * Core technical skills aligned with the latest resume while preserving
 * the original Skills page categories and icons.
 */
export const technicalSkillCategories = [
  {
    category: "Frontend",
    skills: [
      { name: "React", logo: reactLogo },
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "JavaScript", logo: jsLogo },
      { name: "Vite", logo: viteLogo },
      { name: "Tailwind CSS", Icon: SiTailwindcss, iconColor: "#38bdf8" },
      { name: "Bootstrap", Icon: SiBootstrap, iconColor: "#8b5cf6" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Java", logo: javaLogo },
      { name: "Spring Boot", logo: springLogo },
      { name: "Node.js", logo: nodeLogo },
      { name: "Express.js", logo: expressLogo, invert: true },
      { name: "Spring Data JPA", Icon: SiSpring, iconColor: "#77bc1f" },
      { name: "REST APIs", Icon: FaServer, iconColor: "#a78bfa" },
    ],
  },
  {
    category: "Database",
    skills: [
      { name: "MySQL", logo: mysqlLogo, brighten: true },
      { name: "MongoDB", logo: mongoLogo },
    ],
  },
  {
    category: "Languages",
    skills: [
      { name: "Python", logo: pythonLogo },
      { name: "C", logo: cLogo, brighten: true },
      { name: "C++", logo: cppLogo },
      { name: "SQL", logo: mysqlLogo, brighten: true },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo, invert: true },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Postman", logo: postmanLogo },
      { name: "AI / LLM", logo: aiLogo, brighten: true },
      { name: "Eclipse", Icon: SiEclipseide, iconColor: "#9f87ff" },
    ],
  },
];

/**
 * Compact professional and extracurricular skills.
 */
export const professionalSkills = [
  { name: "Problem Solving", Icon: FaLightbulb, iconColor: "#facc15" },
  { name: "Team Collaboration", Icon: FaPeopleGroup, iconColor: "#a78bfa" },
  { name: "Hackathon Participation", Icon: FaTrophy, iconColor: "#fbbf24" },
  { name: "Innovation", Icon: FaRocket, iconColor: "#e879f9" },
  { name: "Creative Thinking", Icon: FaWandMagicSparkles, iconColor: "#c084fc" },
];
