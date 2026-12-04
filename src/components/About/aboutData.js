/**
 * Resume-backed structured content for the About Me page.
 * Source of truth: LarviaNankani_Full Stack Developer_Resume.docx and existing portfolio configuration.
 */

export const HERO_PROFILE = {
  eyebrow: "About Me",
  name: "Larvia Nankani",
  designationLeft: "Java Spring Boot",
  designationRight: "MERN Stack Developer",
  intro:
    "I'm a Full Stack Developer specializing in Java Spring Boot and MERN Stack development. I enjoy building scalable web applications, developing REST APIs, designing responsive interfaces, and transforming ideas into practical software solutions. Through internships, projects, and hackathons, I've gained hands-on experience across frontend development, backend engineering, databases, and AI-integrated applications. I'm continuously exploring new technologies and improving my ability to build meaningful products.",
  highlights: [
    { label: "Location", value: "Indore, India" },
    { label: "Internships", value: "3 Completed" },
    { label: "Hackathons", value: "10+ Participated" },
    { label: "Recognition", value: "AICTE Idea Lab" },
  ],
};

export const TECH_STACKS = [
  {
    id: "spring-boot",
    title: "Java Spring Boot Development",
    badge: "Enterprise Backend & Relational Stack",
    summary:
      "Structured layered backend architecture combining React interfaces with RESTful Spring Boot services, Spring Data JPA persistence, and MySQL.",
    accent: "spring",
    technologies: [
      { name: "Java", iconKey: "java" },
      { name: "Spring Boot", iconKey: "springBoot" },
      { name: "React", iconKey: "react" },
      { name: "MySQL", iconKey: "mysql" },
      { name: "Spring Data JPA", iconKey: "springDataJpa" },
      { name: "REST APIs", iconKey: "restApi" },
    ],
    flow: [
      { label: "React UI", sub: "Client Layer", iconKey: "react" },
      { label: "REST API", sub: "HTTP / JSON", iconKey: "restApi" },
      { label: "Spring Boot", sub: "Service Layer", iconKey: "springBoot" },
      { label: "Spring Data JPA", sub: "ORM / Repository", iconKey: "springDataJpa" },
      { label: "MySQL", sub: "Relational DB", iconKey: "mysql" },
    ],
  },
  {
    id: "mern",
    title: "MERN Stack Development",
    badge: "Full-Stack JavaScript Ecosystem",
    summary:
      "End-to-end JavaScript architecture pairing component-driven React frontends with Node.js and Express.js APIs backed by MongoDB.",
    accent: "mern",
    technologies: [
      { name: "MongoDB", iconKey: "mongodb" },
      { name: "Express.js", iconKey: "express" },
      { name: "React", iconKey: "react" },
      { name: "Node.js", iconKey: "node" },
      { name: "JavaScript", iconKey: "javascript" },
    ],
    flow: [
      { label: "React UI", sub: "SPA Frontend", iconKey: "react" },
      { label: "Express.js / Node.js", sub: "API & Runtime", iconKey: "node" },
      { label: "MongoDB", sub: "Document DB", iconKey: "mongodb" },
    ],
  },
];

export const SKILL_GROUPS = [
  {
    category: "Frontend",
    iconKey: "frontend",
    items: [
      { name: "React", iconKey: "react" },
      { name: "HTML", iconKey: "html" },
      { name: "CSS", iconKey: "css" },
      { name: "JavaScript", iconKey: "javascript" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
      { name: "Bootstrap", iconKey: "bootstrap" },
    ],
  },
  {
    category: "Backend",
    iconKey: "backend",
    items: [
      { name: "Java", iconKey: "java" },
      { name: "Java Spring Boot", iconKey: "springBoot" },
      { name: "Node.js", iconKey: "node" },
      { name: "Express.js", iconKey: "express" },
      { name: "Spring Data JPA", iconKey: "springDataJpa" },
      { name: "REST APIs", iconKey: "restApi" },
      { name: "Python", iconKey: "python" },
      { name: "C/C++", iconKey: "cpp" },
    ],
  },
  {
    category: "Databases",
    iconKey: "database",
    items: [
      { name: "MySQL", iconKey: "mysql" },
      { name: "MongoDB", iconKey: "mongodb" },
      { name: "SQL", iconKey: "sql" },
    ],
  },
  {
    category: "Tools",
    iconKey: "tools",
    items: [
      { name: "Git", iconKey: "git" },
      { name: "GitHub", iconKey: "github" },
      { name: "Postman", iconKey: "postman" },
      { name: "VS Code", iconKey: "vscode" },
      { name: "Eclipse", iconKey: "eclipse" },
    ],
  },
];

export const INTERNSHIPS = [
  {
    company: "HCLTech",
    location: "Indore, India",
    role: "Web Developer Intern",
    period: "May 2026 – June 2026",
    points: [
      "Built an AI English Writing Coach using MERN and AI.",
      "Developed frontend, backend, and REST APIs.",
    ],
    tech: [
      { name: "React", iconKey: "react" },
      { name: "Node.js", iconKey: "node" },
      { name: "Express.js", iconKey: "express" },
      { name: "MongoDB", iconKey: "mongodb" },
      { name: "REST APIs", iconKey: "restApi" },
      { name: "AI", iconKey: "ai" },
    ],
  },
  {
    company: "Cloudcredits Technologies Pvt. Ltd.",
    location: "Bangalore, India",
    role: "Web Developer Intern",
    period: "March 2026 – May 2026",
    points: [
      "Developed an Expense Tracker and Landing Page.",
      "Worked on React frontend development and backend integration.",
    ],
    tech: [
      { name: "React", iconKey: "react" },
      { name: "JavaScript", iconKey: "javascript" },
      { name: "Node.js", iconKey: "node" },
      { name: "MongoDB", iconKey: "mongodb" },
    ],
  },
  {
    company: "Amdox Technologies",
    location: "Kolkata, India",
    role: "Web Developer Intern",
    period: "November 2025 – February 2026",
    points: [
      "Built a Certification System and Job Portal.",
      "Worked with Java Spring Boot, MySQL, and REST APIs.",
    ],
    tech: [
      { name: "Java", iconKey: "java" },
      { name: "Spring Boot", iconKey: "springBoot" },
      { name: "MySQL", iconKey: "mysql" },
      { name: "REST APIs", iconKey: "restApi" },
    ],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: "book-platform",
    title: "Book Management Platform",
    visualType: "spring-crud",
    description:
      "Full-stack application featuring JWT Authentication, REST APIs, CRUD operations, and a responsive UI backed by Java Spring Boot, React, and MySQL.",
    tags: [
      "Java Spring Boot",
      "React",
      "MySQL",
      "JWT Authentication",
      "REST APIs",
      "CRUD Operations",
      "Responsive UI",
    ],
    techIcons: ["java", "springBoot", "react", "mysql"],
    github: "https://github.com/larvianankani7/Book-Platform",
    demo: "https://book-platform-two.vercel.app/",
  },
  {
    id: "job-portal",
    title: "Job Listing Portal",
    visualType: "job-portal",
    description:
      "Full-stack job discovery and application workflow platform with search filters and application tracking.",
    tags: ["React", "Node.js", "MongoDB", "Search Filters", "Application Tracking"],
    techIcons: ["react", "node", "mongodb"],
    github: "https://github.com/larvianankani7/Job-Listing-Portal",
    demo: "https://job-listing-portal-silk.vercel.app/",
  },
  {
    id: "certification-system",
    title: "Certification System",
    visualType: "certificate",
    description:
      "MERN Stack platform supporting dynamic PDF certificate generation and verification.",
    tags: ["MERN Stack", "Dynamic PDF Generation", "Verification"],
    techIcons: ["mongodb", "express", "react", "node"],
    github: "https://github.com/larvianankani7/Certificate-system",
    demo: "https://certificate-system-xi.vercel.app/",
  },
  {
    id: "expense-tracker",
    title: "Expense Tracker",
    visualType: "analytics",
    description:
      "MERN Stack personal finance application built for budget management and data visualization.",
    tags: ["MERN Stack", "Budget Management", "Data Visualization"],
    techIcons: ["mongodb", "express", "react", "node"],
    github: "https://github.com/cloudcreditstechnologies13/Expense-Tracker",
    demo: "https://expense-tracker-sooty-seven-70.vercel.app/",
  },
  {
    id: "whiteboard-ai-agent",
    title: "Whiteboard AI Agent",
    visualType: "whiteboard",
    description:
      "AI-assisted visual workspace that converts natural-language prompts into editable flowcharts, architecture diagrams, process diagrams, and mind maps.",
    tags: ["AI Workspace", "Flowcharts", "Architecture Diagrams", "Mind Maps"],
    techIcons: ["react", "ai", "node"],
    github: "https://github.com/larvianankani7/whiteboard-ai-agent",
    demo: "https://whiteboard-ai-agent-frontend.vercel.app/",
  },
  {
    id: "contexta",
    title: "Contexta",
    visualType: "contexta",
    description:
      "Model-agnostic memory layer that extracts and stores structured context with provenance, retrieves relevant evidence, and verifies generated claims through a retrieve–reason–verify–recover workflow.",
    tags: [
      "Model-Agnostic Memory",
      "Provenance",
      "Evidence Retrieval",
      "Retrieve–Reason–Verify–Recover",
    ],
    techIcons: ["ai", "python", "database"],
    github: "https://github.com/larvianankani7/Contexta",
  },
];

export const ACHIEVEMENTS = [
  {
    category: "Hackathon Milestone",
    badge: "10+ Hackathons",
    title: "Participated in 10+ Hackathons",
    description:
      "Consistent builder across competitive engineering sprints, rapid prototyping challenges, and multi-domain hackathons.",
    iconType: "fire",
  },
  {
    category: "Hackathon Win",
    badge: "1st Position",
    title: "University Hackathon Winner",
    description:
      "Secured 1st Position in a University Hackathon for developing an innovative technology solution.",
    iconType: "trophy",
  },
  {
    category: "Hackathon Win",
    badge: "Winner",
    title: "Girls Who Code Hackathon — VEILTRACE",
    description:
      "Winner of the Girls Who Code Hackathon with project VEILTRACE.",
    iconType: "trophy",
    linkLabel: "GitHub",
    linkUrl: "https://github.com/larvianankani7/VeilTrace",
  },
  {
    category: "Hackathon Win",
    badge: "Winner",
    title: "Mathematical Crypto Track Hackathon — Orbital Theory",
    description:
      "Winner in the Mathematical Crypto Track Hackathon with Orbital Theory.",
    iconType: "trophy",
    linkLabel: "View Project",
    linkUrl:
      "https://drive.google.com/file/d/1OBe8CmEu3ySPgEltGLsFHxdg5-gXnbHP/view?usp=drivesdk",
  },
  {
    category: "National Selection",
    badge: "SIH Selection",
    title: "Smart India Hackathon (SIH) — Privacy-Preserving Vision Agent (PPVA)",
    description:
      "Selected for further rounds of Smart India Hackathon (SIH) with Privacy-Preserving Vision Agent (PPVA), focused on on-device visual PII detection and redaction before AI-assisted browser automation.",
    iconType: "shield",
    linkLabel: "GitHub",
    linkUrl: "https://github.com/larvianankani7/PPVA",
  },
  {
    category: "Government Publication",
    badge: "Ministry of Education",
    title: "AICTE Idea Lab Proposal Published & Accepted",
    description:
      "AICTE Idea Lab Proposal published and accepted by AICTE, Ministry of Education, Government of India.",
    iconType: "gov",
    linkLabel: "View Publication",
    linkUrl:
      "https://drive.google.com/file/d/1Nxgwt5TOpZnga5OBJze_83sO5tkZjTM0/view?usp=sharing",
  },
];

export const EDUCATION = {
  degree: "B.Tech — Computer Science Engineering",
  institution: "Oriental University, Indore, India",
  duration: "4 years",
  expectedCompletion: "June 2028",
};

export const CERTIFICATIONS = [
  {
    category: "Core Programming & Backend",
    iconKey: "backend",
    items: [
      "Java Bootcamp & OOPs in Java",
      "MySQL Bootcamp & Advanced SQL",
      "MongoDB Bootcamp",
    ],
  },
  {
    category: "Full-Stack & Web Development",
    iconKey: "frontend",
    items: [
      "Node.js Bootcamp",
      "MERN Stack Project Certifications",
      "Git & GitHub Bootcamp",
    ],
  },
  {
    category: "AI & Software Practices",
    iconKey: "ai",
    items: ["AI Fundamentals — Microsoft Learn"],
  },
  {
    category: "Internships and Hackathons",
    iconKey: "trophy",
    items: [
      "Istudio – ICAT",
      "Web Development",
      "SIH",
      "Founding Dev Hack",
      "GWCC HSS Hack",
      "Math Hack",
    ],
  },
];

export const LANGUAGES = [
  { name: "English", script: "Aa" },
  { name: "Hindi", script: "अ" },
];
