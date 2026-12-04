import {
  FaJava,
  FaDatabase,
  FaCode,
  FaServer,
  FaTrophy,
  FaAward,
  FaShieldHalved,
  FaLandmark,
  FaBolt,
  FaLaptopCode,
  FaScrewdriverWrench,
  FaBrain,
} from "react-icons/fa6";
import { FaCss3Alt } from "react-icons/fa";
import {
  SiSpringboot,
  SiSpring,
  SiReact,
  SiMysql,
  SiMongodb,
  SiExpress,
  SiNodedotjs,
  SiJavascript,
  SiPython,
  SiCplusplus,
  SiHtml5,
  SiTailwindcss,
  SiBootstrap,
  SiGit,
  SiGithub,
  SiPostman,
  SiEclipseide,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { TbApi } from "react-icons/tb";
import codingSetupSvg from "../../assets/images/coding-setup.svg";

/**
 * Uniform icon registry mapping keys in aboutData.js to crisp vector icons and brand colors.
 */
const ICON_MAP = {
  java: { Icon: FaJava, color: "#f89820" },
  springBoot: { Icon: SiSpringboot, color: "#6db33f" },
  springDataJpa: { Icon: SiSpring, color: "#77bc1f" },
  react: { Icon: SiReact, color: "#61dafb" },
  mysql: { Icon: SiMysql, color: "#38bdf8" },
  mongodb: { Icon: SiMongodb, color: "#47a248" },
  express: { Icon: SiExpress, color: "#e5e7eb" },
  node: { Icon: SiNodedotjs, color: "#68a063" },
  javascript: { Icon: SiJavascript, color: "#f7df1e" },
  python: { Icon: SiPython, color: "#3776ab" },
  sql: { Icon: FaDatabase, color: "#38bdf8" },
  cpp: { Icon: SiCplusplus, color: "#659ad2" },
  html: { Icon: SiHtml5, color: "#e34f26" },
  css: { Icon: FaCss3Alt, color: "#2965f1" },
  tailwind: { Icon: SiTailwindcss, color: "#38bdf8" },
  bootstrap: { Icon: SiBootstrap, color: "#8c54fb" },
  restApi: { Icon: TbApi, color: "#a98bff" },
  git: { Icon: SiGit, color: "#f05032" },
  github: { Icon: SiGithub, color: "#f3f4f6" },
  postman: { Icon: SiPostman, color: "#ff6c37" },
  vscode: { Icon: VscVscode, color: "#22a7f2" },
  eclipse: { Icon: SiEclipseide, color: "#a78bfa" },
  ai: { Icon: FaBrain, color: "#c084fc" },
  database: { Icon: FaDatabase, color: "#a98bff" },
  code: { Icon: FaCode, color: "#a98bff" },
  frontend: { Icon: FaLaptopCode, color: "#a98bff" },
  backend: { Icon: FaServer, color: "#a98bff" },
  tools: { Icon: FaScrewdriverWrench, color: "#a98bff" },
  trophy: { Icon: FaTrophy, color: "#fbbf24" },
  award: { Icon: FaAward, color: "#c084fc" },
  shield: { Icon: FaShieldHalved, color: "#38bdf8" },
  gov: { Icon: FaLandmark, color: "#a98bff" },
  fire: { Icon: FaBolt, color: "#f59e0b" },
};

/**
 * Renders a recognizable icon from the shared registry with optional sizing.
 */
export function TechIcon({ iconKey, className = "about-tech-icon", size }) {
  const entry = ICON_MAP[iconKey] || ICON_MAP.code;
  const { Icon, color } = entry;
  return (
    <Icon
      className={className}
      style={{ color }}
      size={size}
      aria-hidden="true"
    />
  );
}

/**
 * Developer-themed visual composition for the About Hero section.
 * Pairs the unDraw coding setup SVG with floating stack indicators and subtle code framing.
 */
export function HeroDeveloperVisual() {
  return (
    <div className="about-hero-visual" aria-hidden="true">
      <div className="about-hero-visual-glow" />

      <div className="about-visual-frame">
        <div className="about-visual-topbar">
          <div className="about-window-dots">
            <span />
            <span />
            <span />
          </div>
          <span className="about-window-title">full-stack-architecture.dev</span>
        </div>

        <div className="about-visual-stage">
          <img
            src={codingSetupSvg}
            alt="Developer workstation illustration"
            className="about-hero-svg"
          />

          <div className="floating-stack-badge badge-spring">
            <TechIcon iconKey="springBoot" size={18} />
            <span>Spring Boot</span>
          </div>

          <div className="floating-stack-badge badge-react">
            <TechIcon iconKey="react" size={18} />
            <span>React</span>
          </div>

          <div className="floating-stack-badge badge-node">
            <TechIcon iconKey="node" size={18} />
            <span>Node.js</span>
          </div>

          <div className="floating-stack-badge badge-db">
            <TechIcon iconKey="mysql" size={17} />
            <span>MySQL / MongoDB</span>
          </div>
        </div>

        <div className="about-visual-footer">
          <span className="about-code-line">
            <span className="code-keyword">stack</span>
            <span className="code-op"> = </span>
            <span className="code-str">[&quot;Java Spring Boot&quot;, &quot;MERN&quot;]</span>
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Renders a crisp vector schematic illustration tailored to each project's domain
 * without duplicating screenshots from the Projects page or inventing unverified UIs.
 */
export function ProjectVisual({ type }) {
  switch (type) {
    case "spring-crud":
      return (
        <svg viewBox="0 0 260 110" className="project-vector-svg" aria-hidden="true">
          <rect x="14" y="28" width="56" height="54" rx="10" className="pv-box" />
          <line x1="24" y1="42" x2="60" y2="42" className="pv-accent" />
          <line x1="24" y1="54" x2="54" y2="54" className="pv-muted" />
          <line x1="24" y1="66" x2="48" y2="66" className="pv-muted" />
          <path d="M72 55 H98" className="pv-flow" />
          <rect x="100" y="22" width="60" height="66" rx="12" className="pv-box-highlight" />
          <circle cx="130" cy="46" r="10" className="pv-node" />
          <line x1="114" y1="68" x2="146" y2="68" className="pv-muted" />
          <path d="M162 55 H188" className="pv-flow" />
          <ellipse cx="218" cy="36" rx="26" ry="9" className="pv-box" />
          <path d="M192 36 V74 C192 79 244 79 244 74 V36" className="pv-box" />
          <path d="M192 55 C192 60 244 60 244 55" className="pv-muted" />
        </svg>
      );

    case "job-portal":
      return (
        <svg viewBox="0 0 260 110" className="project-vector-svg" aria-hidden="true">
          <rect x="24" y="16" width="212" height="24" rx="12" className="pv-box-highlight" />
          <circle cx="42" cy="28" r="6" className="pv-accent-stroke" />
          <line x1="56" y1="28" x2="144" y2="28" className="pv-muted" />
          <rect x="24" y="48" width="98" height="46" rx="10" className="pv-box" />
          <rect x="34" y="58" width="42" height="7" rx="3.5" className="pv-fill-accent" />
          <line x1="34" y1="75" x2="108" y2="75" className="pv-muted" />
          <line x1="34" y1="84" x2="88" y2="84" className="pv-muted" />
          <rect x="138" y="48" width="98" height="46" rx="10" className="pv-box" />
          <rect x="148" y="58" width="50" height="7" rx="3.5" className="pv-fill-accent" />
          <line x1="148" y1="75" x2="222" y2="75" className="pv-muted" />
          <line x1="148" y1="84" x2="196" y2="84" className="pv-muted" />
        </svg>
      );

    case "certificate":
      return (
        <svg viewBox="0 0 260 110" className="project-vector-svg" aria-hidden="true">
          <rect x="46" y="16" width="168" height="78" rx="12" className="pv-box" />
          <rect x="56" y="25" width="148" height="60" rx="8" className="pv-dashed" />
          <line x1="74" y1="42" x2="148" y2="42" className="pv-accent" />
          <line x1="74" y1="55" x2="136" y2="55" className="pv-muted" />
          <line x1="74" y1="67" x2="120" y2="67" className="pv-muted" />
          <circle cx="176" cy="54" r="14" className="pv-box-highlight" />
          <path d="M170 54 L174 58 L183 49" className="pv-accent-stroke" />
        </svg>
      );

    case "analytics":
      return (
        <svg viewBox="0 0 260 110" className="project-vector-svg" aria-hidden="true">
          <rect x="26" y="16" width="208" height="78" rx="12" className="pv-box" />
          <line x1="46" y1="80" x2="214" y2="80" className="pv-muted" />
          <rect x="54" y="54" width="18" height="26" rx="4" className="pv-bar-dim" />
          <rect x="82" y="42" width="18" height="38" rx="4" className="pv-bar-mid" />
          <rect x="110" y="32" width="18" height="48" rx="4" className="pv-fill-accent" />
          <rect x="138" y="48" width="18" height="32" rx="4" className="pv-bar-dim" />
          <rect x="166" y="28" width="18" height="52" rx="4" className="pv-fill-accent" />
          <path d="M56 50 L90 38 L119 28 L147 44 L175 24 L206 32" className="pv-flow" />
        </svg>
      );

    case "whiteboard":
      return (
        <svg viewBox="0 0 260 110" className="project-vector-svg" aria-hidden="true">
          <rect x="20" y="14" width="220" height="82" rx="12" className="pv-dashed" />
          <rect x="38" y="41" width="48" height="28" rx="8" className="pv-box-highlight" />
          <path d="M86 55 C106 55, 102 32, 122 32" className="pv-flow" />
          <path d="M86 55 C106 55, 102 78, 122 78" className="pv-flow" />
          <rect x="122" y="20" width="52" height="24" rx="7" className="pv-box" />
          <rect x="122" y="66" width="52" height="24" rx="7" className="pv-box" />
          <path d="M174 32 C192 32, 186 55, 200 55" className="pv-flow" />
          <path d="M174 78 C192 78, 186 55, 200 55" className="pv-flow" />
          <circle cx="212" cy="55" r="12" className="pv-box-highlight" />
        </svg>
      );

    case "contexta":
    default:
      return (
        <svg viewBox="0 0 260 110" className="project-vector-svg" aria-hidden="true">
          <rect x="16" y="34" width="46" height="42" rx="9" className="pv-box" />
          <path d="M62 55 H76" className="pv-flow" />
          <rect x="76" y="34" width="46" height="42" rx="9" className="pv-box-highlight" />
          <path d="M122 55 H136" className="pv-flow" />
          <rect x="136" y="34" width="46" height="42" rx="9" className="pv-box-highlight" />
          <path d="M182 55 H196" className="pv-flow" />
          <rect x="196" y="34" width="48" height="42" rx="9" className="pv-box" />
          <text x="39" y="59" textAnchor="middle" className="pv-svg-text">RET</text>
          <text x="99" y="59" textAnchor="middle" className="pv-svg-text">RSN</text>
          <text x="159" y="59" textAnchor="middle" className="pv-svg-text">VRF</text>
          <text x="220" y="59" textAnchor="middle" className="pv-svg-text">RCV</text>
          <path
            d="M220 34 C220 16, 39 16, 39 34"
            className="pv-dashed-flow"
          />
        </svg>
      );
  }
}
