import React, {
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";

import { Link } from "react-router-dom";

import { DarkModeContext } from "../DarkModeContext/DarkModeContext";
import { LanguageContext } from "../LanguageContext/LanguageContext";

import {
  projects,
  skills,
  certificates
} from "../data";

import imgme from "../componants/img/ahmed-3d-cutout.png";
import cvFile from "../componants/CV/AHMED_OSAMA_CV.pdf";

import {
  FaArrowDown,
  FaCode,
  FaDatabase,
  FaNetworkWired,
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload,
  FaExternalLinkAlt,
  FaGraduationCap,
  FaAward,
  FaLaptopCode,
  FaChevronLeft,
  FaChevronRight,
  FaServer,
  FaGlobe,
  FaRocket,
  FaShieldAlt,
  FaTerminal,
  FaWindows,
  FaBrain,
  FaArrowLeft,
  FaCheckCircle
} from "react-icons/fa";

import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiRedux,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiDotnet,
  SiSharp,
  SiPython,
  SiGit,
  SiGithub,
  SiDocker,
  SiPostman,
  SiTensorflow,
  SiOpencv
} from "react-icons/si";

import Nexus from "./Nexus";

import "./body.css";
import "./portfolio-refresh.css";
import "./hero-portrait-3d.css";
import "./service-details.css";

/* =========================================
   NAVIGATION IDS
========================================= */

const navIds = [
  "home",
  "about",
  "skills",
  "projects",
  "experience",
  "certificates",
  "services",
  "contact"
];

/* =========================================
   TRANSLATIONS
========================================= */

const copy = {
  en: {
    nav: [
      "Home",
      "About",
      "Skills",
      "Projects",
      "Experience",
      "Certificates",
      "Services",
      "Contact"
    ],

    welcome: "WELCOME TO MY DIGITAL SPACE",
    role: "Full Stack Web Developer",

    intro:
      "Full Stack Web Developer focused on building complete, responsive web applications — from polished user interfaces to reliable backend services, APIs, and database integration.",

    explore: "Explore My Work",
    download: "Download CV",
    scroll: "SCROLL TO EXPLORE",

    projects: "Selected Projects",
    projectsSub: "A curated collection of software and engineering work.",

    skills: "Technical Expertise",
    about: "About Me",

    aboutText:
      "Full Stack Web Developer with practical training in React and .NET, and a strong foundation in building modern web applications from end to end. I work across frontend development, backend logic, RESTful APIs, and database integration, with a focus on clean code, responsive interfaces, reliable functionality, and maintainable solutions.\n\nMy training includes the Digital Egypt Pioneers Initiative (DEPI) tracks in React Frontend and Full Stack .NET development, supported by hands-on project work. I also have foundational knowledge of computer systems and networking, studied CCNA fundamentals, and completed Cisco Networking Academy's Networking Basics course.",

    education: "Education",
    degree: "B.Sc. in Computer Science",

    college:
      "Obour Higher Institute for Management, Computers and Information Systems · 2026",

    experience: "Training & Professional Development",
    certificates: "Certificates & Training",

    services: "What I Can Do",

    servicesList: [
      "End-to-End Full Stack Web Applications",
      "Responsive Frontend Development",
      "Backend Development & RESTful APIs",
      "Database Design & Integration",
      "Application Integration & Deployment"
    ],

    contact: "Let's Build Something Great",

    contactSub:
      "Have a project or opportunity in mind? Let's connect.",

    email: "Send Me an Email",

    view: "View Details",
    demo: "Live Demo",
    github: "GitHub",
    all: "All",

    tech: "TECHNOLOGY STACK",
    availability: "OPEN TO OPPORTUNITIES"
  },

  ar: {
    nav: [
      "الرئيسية",
      "نبذة عني",
      "المهارات",
      "المشاريع",
      "الخبرات",
      "الشهادات",
      "الخدمات",
      "التواصل"
    ],

    welcome: "مرحباً بك",
    role: "مطور ويب Full Stack",

    intro:
      "مطور ويب Full Stack أركز على بناء تطبيقات ويب متكاملة وسريعة الاستجابة، بدايةً من واجهات المستخدم العصرية وصولًا إلى الخدمات الخلفية وواجهات API وربط قواعد البيانات.",

    explore: "استكشف أعمالي",
    download: "تحميل السيرة الذاتية",
    scroll: "مرر للأسفل للاستكشاف",

    projects: "أبرز المشاريع",
    projectsSub: "مجموعة مختارة من الأعمال والمشاريع التقنية.",

    skills: "المهارات التقنية",
    about: "نبذة عني",

    aboutText:
      "مطور ويب Full Stack لدي تدريب عملي في React و.NET، وأمتلك أساسًا جيدًا في بناء تطبيقات الويب المتكاملة من البداية إلى النهاية. أعمل على تطوير الواجهات الأمامية، وبرمجة الخدمات الخلفية، وإنشاء RESTful APIs، وربط قواعد البيانات، مع الاهتمام بكتابة كود منظم، وتصميم واجهات متجاوبة، وتقديم حلول موثوقة سهلة التطوير والصيانة.\n\nيشمل مساري التدريبي مبادرة رواد مصر الرقمية (DEPI) في مساري React Frontend وFull Stack .NET، إلى جانب تنفيذ مشروعات عملية. كما أمتلك معرفة تأسيسية بأنظمة الحاسب والشبكات، ودرست أساسيات CCNA وأتممت دورة Networking Basics من أكاديمية سيسكو.",

    education: "التعليم",
    degree: "بكالوريوس علوم الحاسب",

    college:
      "معهد العبور العالي للإدارة والحاسبات ونظم المعلومات · 2026",

    experience: "التدريب والتطوير المهني",
    certificates: "الشهادات والتدريب",

    services: "ما يمكنني تقديمه",

    servicesList: [
      "تطوير تطبيقات ويب متكاملة Full Stack",
      "تطوير واجهات أمامية متجاوبة",
      "برمجة Backend وتطوير RESTful APIs",
      "تصميم قواعد البيانات وربطها",
      "تكامل التطبيقات وتجهيزها للنشر"
    ],

    contact: "لنصنع شيئاً مميزاً معاً",

    contactSub:
      "هل لديك مشروع أو فرصة عمل مناسبة؟ يسعدني تواصلك معي.",

    email: "راسلني عبر البريد الإلكتروني",

    view: "عرض التفاصيل",
    demo: "معاينة مباشرة",
    github: "GitHub",
    all: "الكل",

    tech: "المنظومة التقنية",
    availability: "متاح لفرص العمل"
  }
};

/* =========================================
   EXPERIENCE DATA
========================================= */

const timeline = [
  {
    title: "DEPI – Full Stack .NET Web Developer",
    titleAr: "مبادرة DEPI – مطور ويب متكامل (.NET)",
    date: "June 2025 – December 2025",
    dateAr: "يونيو 2025 – ديسمبر 2025",
    org: "Digital Egypt Pioneers Initiative · MCIT",
    orgAr: "مبادرة رواد مصر الرقمية · وزارة الاتصالات وتكنولوجيا المعلومات",
    icon: FaCode
  },
  {
    title: "DEPI – React Frontend Web Developer",
    titleAr: "مبادرة DEPI – مطور واجهات أمامية (React)",
    date: "April 2024 – October 2024",
    dateAr: "أبريل 2024 – أكتوبر 2024",
    org: "Digital Egypt Pioneers Initiative · MCIT",
    orgAr: "مبادرة رواد مصر الرقمية · وزارة الاتصالات وتكنولوجيا المعلومات",
    icon: FaLaptopCode
  },
  {
    title: "Networking Basics",
    titleAr: "أساسيات شبكات الحاسب (Networking Basics)",
    date: "November 2023",
    dateAr: "نوفمبر 2023",
    org: "Cisco Networking Academy",
    orgAr: "أكاديمية سيسكو للشبكات (Cisco Networking Academy)",
    icon: FaNetworkWired
  }
];

/* =========================================
   CATEGORY TRANSLATIONS
========================================= */

const categoryLabelsAr = {
  "Full Stack": "تطوير ويب متكامل",
  "AI & Machine Learning": "الذكاء الاصطناعي وتعلّم الآلة",
  Frontend: "الواجهات الأمامية",
  Backend: "البرمجة الخلفية"
};

/* =========================================
   SKILL ICONS
========================================= */

const skillIcons = [
  FaCode,
  FaServer,
  FaDatabase,
  FaNetworkWired,
  FaTerminal,
  FaShieldAlt
];

/* =========================================
   NATIVE BRAND ICONS FOR LANGUAGES & TOOLS
========================================= */

const techBrandMap = {
  html5: { Icon: SiHtml5, color: "#E34F26" },
  html: { Icon: SiHtml5, color: "#E34F26" },
  css3: { Icon: SiCss, color: "#1572B6" },
  css: { Icon: SiCss, color: "#1572B6" },
  javascript: { Icon: SiJavascript, color: "#F7DF1E" },
  js: { Icon: SiJavascript, color: "#F7DF1E" },
  typescript: { Icon: SiTypescript, color: "#3178C6" },
  "react.js": { Icon: SiReact, color: "#61DAFB" },
  react: { Icon: SiReact, color: "#61DAFB" },
  "react native": { Icon: SiReact, color: "#61DAFB" },
  "next.js": { Icon: SiNextdotjs, color: "currentColor" },
  nextjs: { Icon: SiNextdotjs, color: "currentColor" },
  redux: { Icon: SiRedux, color: "#764ABC" },
  "tailwind css": { Icon: SiTailwindcss, color: "#06B6D4" },
  tailwind: { Icon: SiTailwindcss, color: "#06B6D4" },
  "node.js": { Icon: SiNodedotjs, color: "#5FA04E" },
  node: { Icon: SiNodedotjs, color: "#5FA04E" },
  "express.js": { Icon: SiExpress, color: "currentColor" },
  express: { Icon: SiExpress, color: "currentColor" },
  "c#": { Icon: SiSharp, color: "#239120" },
  "asp.net core": { Icon: SiDotnet, color: "#512BD4" },
  ".net": { Icon: SiDotnet, color: "#512BD4" },
  mongodb: { Icon: SiMongodb, color: "#47A248" },
  mongoose: { Icon: SiMongodb, color: "#47A248" },
  "sql server": { Icon: FaDatabase, color: "#CC2927" },
  sql: { Icon: FaDatabase, color: "#336791" },
  "database design": { Icon: FaDatabase, color: "#38BDF8" },
  python: { Icon: SiPython, color: "#3776AB" },
  tensorflow: { Icon: SiTensorflow, color: "#FF6F00" },
  opencv: { Icon: SiOpencv, color: "#5C3EE8" },
  cnn: { Icon: FaBrain, color: "#EC4899" },
  knn: { Icon: FaBrain, color: "#A855F7" },
  git: { Icon: SiGit, color: "#F05032" },
  github: { Icon: SiGithub, color: "currentColor" },
  docker: { Icon: SiDocker, color: "#2496ED" },
  postman: { Icon: SiPostman, color: "#FF6C37" },
  windows: { Icon: FaWindows, color: "#0078D6" },
  powershell: { Icon: FaTerminal, color: "#5391FE" },
  "rest apis": { Icon: FaServer, color: "#10B981" },
  jwt: { Icon: FaShieldAlt, color: "#F59E0B" },
  rbac: { Icon: FaShieldAlt, color: "#14B8A6" },
  networking: { Icon: FaNetworkWired, color: "#0EA5E9" },
  "networking basics": { Icon: FaNetworkWired, color: "#0EA5E9" },
  "lan/wan": { Icon: FaNetworkWired, color: "#0EA5E9" },
  ethernet: { Icon: FaNetworkWired, color: "#22C55E" },
  "ipv4 / ipv6": { Icon: FaGlobe, color: "#38BDF8" },
  troubleshooting: { Icon: FaTerminal, color: "#F97316" },
  "it support": { Icon: FaServer, color: "#06B6D4" },
  "responsive design": { Icon: FaLaptopCode, color: "#8B5CF6" }
};

function TechBrandIcon({ name, size = 14 }) {
  const key = String(name || "").trim().toLowerCase();
  const entry = techBrandMap[key];

  if (!entry) {
    return (
      <FaCode
        size={size}
        style={{ color: "#A7C957", flexShrink: 0 }}
      />
    );
  }

  const { Icon, color } = entry;

  return (
    <Icon
      size={size}
      style={{ color, flexShrink: 0 }}
    />
  );
}

/* =========================================
   SERVICE DETAIL CONTENT
========================================= */

const serviceDetails = [
  {
    id: "full-stack",
    icon: FaCode,
    title: {
      en: "End-to-End Full Stack Web Applications",
      ar: "تطوير تطبيقات ويب متكاملة Full Stack"
    },
    subtitle: {
      en: "A complete web solution, from the first screen to the database.",
      ar: "حل ويب متكامل يبدأ من واجهة المستخدم وينتهي بقاعدة بيانات منظمة."
    },
    overview: {
      en: "I build complete web applications by connecting a responsive frontend with a reliable backend and a structured database. The goal is to deliver one coherent product in which the interface, business logic, APIs, authentication, and data work together smoothly.",
      ar: "أعمل على بناء تطبيقات ويب متكاملة تربط بين واجهة أمامية سهلة الاستخدام، وخدمات خلفية موثوقة، وقاعدة بيانات منظمة. الهدف هو تقديم منتج متكامل تعمل فيه الواجهة ومنطق التطبيق وواجهات API وتسجيل الدخول والبيانات معًا بصورة مترابطة وسلسة."
    },
    capabilities: {
      en: [
        "Planning the application structure and organizing its main modules.",
        "Building responsive user interfaces and reusable components.",
        "Developing backend logic, business rules, and RESTful APIs.",
        "Connecting the application to SQL or NoSQL databases.",
        "Implementing authentication, authorization, and input validation.",
        "Testing the main user flows and preparing the application for deployment."
      ],
      ar: [
        "تخطيط هيكل التطبيق وتقسيمه إلى أجزاء ووحدات واضحة.",
        "إنشاء واجهات متجاوبة ومكونات قابلة لإعادة الاستخدام.",
        "برمجة الخدمات الخلفية وقواعد العمل وواجهات RESTful API.",
        "ربط التطبيق بقواعد بيانات SQL أو NoSQL.",
        "تنفيذ تسجيل الدخول والصلاحيات والتحقق من صحة البيانات.",
        "اختبار مسارات الاستخدام الأساسية وتجهيز التطبيق للنشر."
      ]
    },
    deliverables: {
      en: [
        "A connected frontend and backend application.",
        "Organized source code with a clear project structure.",
        "Database integration and documented API endpoints where applicable.",
        "A responsive experience across desktop, tablet, and mobile."
      ],
      ar: [
        "تطبيق متكامل يربط الواجهة الأمامية بالخدمات الخلفية.",
        "كود منظم وهيكل مشروع واضح يسهل تطويره.",
        "ربط قاعدة البيانات وتوضيح نقاط API عند الحاجة.",
        "تجربة استخدام متجاوبة على الكمبيوتر والتابلت والموبايل."
      ]
    },
    process: {
      en: ["Understand the requirements", "Plan the architecture", "Build frontend and backend", "Integrate, test, and prepare for launch"],
      ar: ["فهم المتطلبات", "تخطيط هيكل التطبيق", "تطوير الواجهة والخدمات الخلفية", "الربط والاختبار والتجهيز للنشر"]
    },
    stack: ["React", "JavaScript", "Node.js", "Express", ".NET Core", "REST APIs", "MongoDB", "SQL Server"]
  },
  {
    id: "frontend",
    icon: FaLaptopCode,
    title: {
      en: "Responsive Frontend Development",
      ar: "تطوير واجهات أمامية متجاوبة"
    },
    subtitle: {
      en: "Clear, accessible interfaces that work beautifully on every screen.",
      ar: "واجهات واضحة وسهلة الاستخدام تعمل بكفاءة على مختلف أحجام الشاشات."
    },
    overview: {
      en: "I turn designs and product requirements into responsive, interactive web interfaces. I focus on visual consistency, intuitive navigation, reusable components, accessibility fundamentals, and maintainable frontend code.",
      ar: "أحوّل التصميمات ومتطلبات المشروع إلى واجهات ويب تفاعلية ومتجاوبة. أركز على تناسق الشكل، وسهولة التنقل، وإعادة استخدام المكونات، ومراعاة أساسيات سهولة الوصول، وكتابة كود Frontend منظم يسهل صيانته وتطويره."
    },
    capabilities: {
      en: [
        "Developing pages and layouts from supplied designs or a project brief.",
        "Creating reusable React components and structured page sections.",
        "Implementing responsive layouts for mobile, tablet, and desktop.",
        "Adding interactions, forms, menus, filters, and interface states.",
        "Connecting the interface to APIs and handling loading and error states.",
        "Improving usability, consistency, and frontend performance."
      ],
      ar: [
        "تحويل التصميمات أو وصف المشروع إلى صفحات وواجهات فعلية.",
        "إنشاء مكونات React قابلة لإعادة الاستخدام وتنظيم أقسام الصفحات.",
        "ضبط التصميم ليتناسب مع الموبايل والتابلت والكمبيوتر.",
        "إضافة التفاعلات والنماذج والقوائم والفلاتر وحالات الواجهة المختلفة.",
        "ربط الواجهة بواجهات API والتعامل مع حالات التحميل والأخطاء.",
        "تحسين سهولة الاستخدام والتناسق وأداء الواجهة."
      ]
    },
    deliverables: {
      en: [
        "Responsive pages and reusable UI components.",
        "Consistent styling and clear navigation.",
        "API-connected interface when backend endpoints are available.",
        "Frontend source code organized for future updates."
      ],
      ar: [
        "صفحات متجاوبة ومكونات واجهة قابلة لإعادة الاستخدام.",
        "تنسيق بصري متناسق ونظام تنقل واضح.",
        "واجهة مرتبطة بـ API عند توفر الخدمات الخلفية.",
        "كود Frontend منظم وقابل للتحديث مستقبلًا."
      ]
    },
    process: {
      en: ["Review the design and requirements", "Structure the pages and components", "Implement responsive behavior", "Connect data and refine the experience"],
      ar: ["مراجعة التصميم والمتطلبات", "تخطيط الصفحات والمكونات", "تنفيذ الاستجابة لمختلف الشاشات", "ربط البيانات وتحسين تجربة الاستخدام"]
    },
    stack: ["React", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Redux"]
  },
  {
    id: "backend-api",
    icon: FaServer,
    title: {
      en: "Backend Development & RESTful APIs",
      ar: "برمجة Backend وتطوير RESTful APIs"
    },
    subtitle: {
      en: "Reliable server-side logic and APIs that power your application.",
      ar: "خدمات خلفية وواجهات API موثوقة لتشغيل التطبيق وإدارة بياناته."
    },
    overview: {
      en: "I develop the server-side part of web applications, including business logic, API endpoints, request validation, authentication, and communication with databases. APIs are structured to make frontend integration clear and predictable.",
      ar: "أطوّر الجزء المسؤول عن تشغيل التطبيق من جهة الخادم، بما يشمل منطق العمل، ومسارات API، والتحقق من الطلبات، وتسجيل الدخول، والتعامل مع قواعد البيانات. يتم تنظيم الواجهات البرمجية بحيث يكون ربطها بالـ Frontend واضحًا ويمكن الاعتماد عليه."
    },
    capabilities: {
      en: [
        "Building RESTful API endpoints for application features.",
        "Implementing server-side business logic and validation.",
        "Handling authentication and role-based access where required.",
        "Connecting APIs to databases and managing application data.",
        "Returning consistent responses and handling common errors.",
        "Testing endpoints and documenting usage for integration."
      ],
      ar: [
        "إنشاء RESTful API لتنفيذ وظائف التطبيق المختلفة.",
        "برمجة منطق العمل والتحقق من البيانات على الخادم.",
        "تنفيذ المصادقة وتحديد صلاحيات المستخدمين عند الحاجة.",
        "ربط واجهات API بقواعد البيانات وإدارة بيانات التطبيق.",
        "تنظيم الاستجابات والتعامل مع الأخطاء الشائعة.",
        "اختبار نقاط API وتوضيح طريقة استخدامها لربطها بالواجهة."
      ]
    },
    deliverables: {
      en: [
        "Backend project with organized routes, controllers, and services.",
        "Working API endpoints for the agreed requirements.",
        "Database connectivity and validation logic.",
        "API testing collection or endpoint notes when applicable."
      ],
      ar: [
        "مشروع Backend منظم يضم المسارات وControllers وServices.",
        "واجهات API تعمل وفق المتطلبات المتفق عليها.",
        "اتصال بقاعدة البيانات ومنطق التحقق من البيانات.",
        "مجموعة اختبارات API أو توضيحات لنقاط الاتصال عند الحاجة."
      ]
    },
    process: {
      en: ["Define API requirements", "Design routes and data flow", "Implement server-side logic", "Test endpoints and integrate with the frontend"],
      ar: ["تحديد متطلبات API", "تصميم المسارات وتدفق البيانات", "تنفيذ منطق الخادم", "اختبار الواجهات وربطها بالـ Frontend"]
    },
    stack: ["Node.js", "Express.js", "C#", "ASP.NET Core", "REST APIs", "JWT", "Postman"]
  },
  {
    id: "database",
    icon: FaDatabase,
    title: {
      en: "Database Design & Integration",
      ar: "تصميم قواعد البيانات وربطها"
    },
    subtitle: {
      en: "Well-structured data models and dependable application connectivity.",
      ar: "تصميم منظم للبيانات وربط موثوق بينها وبين وظائف التطبيق."
    },
    overview: {
      en: "I organize application data into suitable structures based on the project requirements. This includes defining entities and relationships, selecting an appropriate database approach, connecting the backend, and implementing the operations needed to create, read, update, and delete data.",
      ar: "أعمل على تنظيم بيانات التطبيق في هياكل مناسبة لطبيعة المشروع ومتطلباته. يشمل ذلك تحديد الكيانات والعلاقات بينها، واختيار أسلوب قاعدة البيانات المناسب، وربطها بالـ Backend، وتنفيذ العمليات اللازمة لإضافة البيانات وقراءتها وتحديثها وحذفها."
    },
    capabilities: {
      en: [
        "Analyzing the data required by the application.",
        "Designing collections, tables, fields, and relationships.",
        "Choosing a suitable SQL or NoSQL data model.",
        "Connecting the database to backend services.",
        "Implementing CRUD operations and basic data validation.",
        "Reviewing data consistency and common query patterns."
      ],
      ar: [
        "تحليل البيانات التي يحتاج التطبيق إلى تخزينها وإدارتها.",
        "تصميم الجداول أو Collections والحقول والعلاقات.",
        "اختيار نموذج SQL أو NoSQL المناسب لطبيعة البيانات.",
        "ربط قاعدة البيانات بخدمات الـ Backend.",
        "تنفيذ عمليات CRUD والتحقق الأساسي من البيانات.",
        "مراجعة اتساق البيانات وطريقة تنفيذ الاستعلامات الشائعة."
      ]
    },
    deliverables: {
      en: [
        "A database structure aligned with the application requirements.",
        "Configured database connection within the backend.",
        "Data models and CRUD operations for agreed features.",
        "Basic notes describing the main entities and relationships."
      ],
      ar: [
        "هيكل قاعدة بيانات متوافق مع متطلبات التطبيق.",
        "إعداد الاتصال بقاعدة البيانات داخل الـ Backend.",
        "نماذج البيانات وعمليات CRUD للوظائف المتفق عليها.",
        "توضيح أساسي للكيانات الرئيسية والعلاقات بينها."
      ]
    },
    process: {
      en: ["Identify data requirements", "Model entities and relationships", "Configure database connectivity", "Implement and verify data operations"],
      ar: ["تحديد متطلبات البيانات", "تصميم الكيانات والعلاقات", "إعداد الاتصال بقاعدة البيانات", "تنفيذ عمليات البيانات ومراجعتها"]
    },
    stack: ["SQL Server", "MongoDB", "Mongoose", "Database Design", "Entity Relationships", "CRUD"]
  },
  {
    id: "integration-deployment",
    icon: FaNetworkWired,
    title: {
      en: "Application Integration & Deployment",
      ar: "تكامل التطبيقات وتجهيزها للنشر"
    },
    subtitle: {
      en: "Bringing application parts together and preparing a stable release.",
      ar: "ربط أجزاء التطبيق وتجهيزه للعمل والنشر بصورة منظمة."
    },
    overview: {
      en: "I help connect the different parts of a web application and prepare the project for a deployment workflow. This can include frontend/backend integration, environment configuration, build preparation, troubleshooting integration issues, and checking the application before release.",
      ar: "أساعد في ربط الأجزاء المختلفة لتطبيق الويب وتجهيز المشروع لخطوات النشر. قد يشمل ذلك ربط الـ Frontend بالـ Backend، وإعداد متغيرات البيئة، وتجهيز نسخة البناء، ومعالجة مشكلات التكامل، ومراجعة عمل التطبيق قبل إطلاقه."
    },
    capabilities: {
      en: [
        "Connecting frontend pages to backend API endpoints.",
        "Configuring environment variables and application settings.",
        "Preparing production builds and deployment requirements.",
        "Checking API communication, routing, and common integration issues.",
        "Using Git and GitHub to organize source-code changes.",
        "Performing a final functional review before release."
      ],
      ar: [
        "ربط صفحات الـ Frontend بنقاط الاتصال الخاصة بالـ Backend.",
        "إعداد متغيرات البيئة وإعدادات تشغيل التطبيق.",
        "تجهيز Production Build ومتطلبات النشر.",
        "مراجعة الاتصال بواجهات API والمسارات ومعالجة مشكلات التكامل الشائعة.",
        "استخدام Git وGitHub لتنظيم تغييرات الكود وإدارة الإصدارات.",
        "إجراء مراجعة تشغيلية نهائية قبل النشر."
      ]
    },
    deliverables: {
      en: [
        "Integrated application components.",
        "Configured build and environment settings.",
        "A deployment-ready project according to the selected hosting setup.",
        "A short handover covering run and deployment steps."
      ],
      ar: [
        "أجزاء التطبيق مترابطة وتعمل معًا.",
        "إعدادات البناء ومتغيرات البيئة المطلوبة.",
        "مشروع مجهز للنشر وفق منصة الاستضافة المختارة.",
        "توضيح مختصر لخطوات التشغيل والنشر."
      ]
    },
    process: {
      en: ["Review the project structure", "Connect application components", "Configure and build", "Verify the release and hand over"],
      ar: ["مراجعة هيكل المشروع", "ربط مكونات التطبيق", "ضبط الإعدادات وتجهيز البناء", "مراجعة النسخة وتسليمها"]
    },
    stack: ["Git", "GitHub", "Docker", "Postman", "Environment Configuration", "Deployment"]
  }
];

/* =========================================
   MAIN COMPONENT
========================================= */

export default function Body() {
  const { darkMode } = useContext(DarkModeContext);
  const { language } = useContext(LanguageContext);

  const ar = language === "ar";
  const t = copy[ar ? "ar" : "en"];

  const [active, setActive] = useState("home");
  const [filter, setFilter] = useState("All");
  const [selectedService, setSelectedService] = useState(null);
  const [pendingSectionScroll, setPendingSectionScroll] = useState(null);
  const [showTop, setShowTop] = useState(false);
  const [portraitRotation, setPortraitRotation] = useState(0);
  const [isDraggingPortrait, setIsDraggingPortrait] = useState(false);
  const portraitDrag = useRef(null);

  const handlePortraitPointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    portraitDrag.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startRotation: portraitRotation
    };
    setIsDraggingPortrait(true);
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const handlePortraitPointerMove = (event) => {
    if (!portraitDrag.current || portraitDrag.current.pointerId !== event.pointerId) return;
    const delta = event.clientX - portraitDrag.current.startX;
    setPortraitRotation(portraitDrag.current.startRotation + delta * 0.8);
  };

  const handlePortraitPointerUp = (event) => {
    if (portraitDrag.current?.pointerId === event.pointerId) {
      portraitDrag.current = null;
      setIsDraggingPortrait(false);
    }
  };

  const totalPortraitRotation = portraitRotation + (ar ? 180 : 0);

  const sectionRefs = useRef({});
  const trackRefs = useRef({});

  /* =========================================
     PAGE LANGUAGE
  ========================================= */

  useEffect(() => {
    const previousLang = document.documentElement.lang;
    const previousDir = document.documentElement.dir;

    document.documentElement.lang = ar ? "ar" : "en";
    document.documentElement.dir = ar ? "rtl" : "ltr";

    return () => {
      document.documentElement.lang = previousLang;
      document.documentElement.dir = previousDir;
    };
  }, [ar]);

  /* =========================================
     ACTIVE SECTION OBSERVER
  ========================================= */

  useEffect(() => {
    if (selectedService !== null) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio
          );

        if (visibleEntries.length > 0) {
          setActive(visibleEntries[0].target.id);
        }
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: [0, 0.1, 0.25, 0.5]
      }
    );

    navIds.forEach((id) => {
      const element = sectionRefs.current[id];

      if (element) {
        observer.observe(element);
      }
    });

    const handleScroll = () => {
      setShowTop(window.scrollY > 500);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true
    });

    handleScroll();

    return () => {
      observer.disconnect();

      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, [selectedService]);

  /* =========================================
     REVEAL ANIMATIONS
  ========================================= */

  useEffect(() => {
    if (selectedService !== null) return;

    const elements = Array.from(
      document.querySelectorAll(".portfolio-new .reveal")
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -20px 0px"
      }
    );

    elements.forEach((element) => {
      const rect = element.getBoundingClientRect();
      const inViewport =
        rect.top < window.innerHeight && rect.bottom > 0;

      if (inViewport) {
        element.classList.add("visible");
      } else {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [ar, filter, selectedService]);

  /* =========================================
     PENDING SECTION SCROLL AFTER RETURN
  ========================================= */

  useEffect(() => {
    if (selectedService !== null || !pendingSectionScroll) return;

    let rafId1 = 0;
    let rafId2 = 0;

    rafId1 = window.requestAnimationFrame(() => {
      rafId2 = window.requestAnimationFrame(() => {
        const target = sectionRefs.current[pendingSectionScroll];
        if (target) {
          target.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }
        setPendingSectionScroll(null);
      });
    });

    return () => {
      window.cancelAnimationFrame(rafId1);
      window.cancelAnimationFrame(rafId2);
    };
  }, [selectedService, pendingSectionScroll]);

  /* =========================================
     EXTERNAL HEADER NAVIGATION LISTENER
  ========================================= */

  useEffect(() => {
    const handleExternalNavigate = (event) => {
      const targetId = event.detail?.id;
      if (!targetId) return;

      if (selectedService !== null) {
        setSelectedService(null);
        setPendingSectionScroll(targetId);
        return;
      }

      const target = sectionRefs.current[targetId];
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    };

    window.addEventListener("portfolio:navigate", handleExternalNavigate);
    return () => {
      window.removeEventListener("portfolio:navigate", handleExternalNavigate);
    };
  }, [selectedService]);

  /* =========================================
     PROJECT FILTER
  ========================================= */

  const shown = useMemo(() => {
    if (filter === "All") {
      return projects;
    }

    return projects.filter(
      (project) => project.category === filter
    );
  }, [filter]);

  /* =========================================
     NAVIGATION
  ========================================= */

  const scroll = (id) => {
    if (selectedService !== null) {
      setSelectedService(null);
      setPendingSectionScroll(id);
      return;
    }

    const target = sectionRefs.current[id];
    if (!target) return;

    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  /* =========================================
     HORIZONTAL SLIDERS
  ========================================= */

  const move = (id, direction) => {
    const track = trackRefs.current[id];

    if (!track) return;

    const distance = Math.min(
      track.clientWidth * 0.8,
      340
    );

    const rtlDirection = ar
      ? -direction
      : direction;

    track.scrollBy({
      left: rtlDirection * distance,
      behavior: "smooth"
    });
  };

  /* =========================================
     SERVICE DETAILS NAVIGATION
  ========================================= */

  const openServiceDetails = (index) => {
    setSelectedService(index);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeServiceDetails = () => {
    setSelectedService(null);
    setPendingSectionScroll("services");
  };

  /* =========================================
     EMAIL LINK
  ========================================= */

  const emailSubject = encodeURIComponent(
    ar
      ? "رسالة من معرض الأعمال"
      : "Portfolio Contact"
  );

  const emailLink =
    `mailto:ao358943@gmail.com?subject=${emailSubject}`;

  /* =========================================
     RENDER SERVICE DETAILS
  ========================================= */

  if (selectedService !== null) {
    const service = serviceDetails[selectedService];
    const ServiceIcon = service.icon;
    const content = (field) => service[field][ar ? "ar" : "en"];

    return (
      <main
        className={`portfolio-new ${darkMode ? "dark" : "light"}`}
        dir={ar ? "rtl" : "ltr"}
      >
        <div className="service-detail-page">
          <div className="service-detail-topbar">
            <button
              type="button"
              className="service-back-button"
              onClick={closeServiceDetails}
              aria-label={ar ? "العودة إلى قسم الخدمات" : "Return to services section"}
            >
              <FaArrowLeft />
              <span>{ar ? "العودة إلى الخدمات" : "Back to Services"}</span>
            </button>
            <span className="service-detail-counter">
              {String(selectedService + 1).padStart(2, "0")} / 05
            </span>
          </div>

          <header className="service-detail-hero">
            <div className="service-detail-icon">
              <ServiceIcon />
            </div>
            <span className="service-detail-eyebrow">
              {ar ? "تفاصيل الخدمة" : "SERVICE OVERVIEW"}
            </span>
            <h1>{service.title[ar ? "ar" : "en"]}</h1>
            <p className="service-detail-subtitle">
              {service.subtitle[ar ? "ar" : "en"]}
            </p>
            <p className="service-detail-overview">
              {service.overview[ar ? "ar" : "en"]}
            </p>
          </header>

          <div className="service-detail-grid">
            <section className="service-detail-panel service-capabilities">
              <span className="service-panel-kicker">
                {ar ? "01 / نطاق العمل" : "01 / WHAT I DO"}
              </span>
              <h2>{ar ? "ماذا تتضمن الخدمة؟" : "What This Service Includes"}</h2>
              <ul>
                {content("capabilities").map((item, index) => (
                  <li key={index}>
                    <FaCheckCircle />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="service-detail-panel service-deliverables">
              <span className="service-panel-kicker">
                {ar ? "02 / المخرجات" : "02 / DELIVERABLES"}
              </span>
              <h2>{ar ? "ما الذي ستحصل عليه؟" : "What You Will Receive"}</h2>
              <ul>
                {content("deliverables").map((item, index) => (
                  <li key={index}>
                    <FaCheckCircle />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="service-detail-panel service-process-panel">
            <span className="service-panel-kicker">
              {ar ? "03 / آلية التنفيذ" : "03 / WORKFLOW"}
            </span>
            <h2>{ar ? "كيف سيتم تنفيذ الخدمة؟" : "How the Work Gets Done"}</h2>
            <div className="service-process-steps">
              {content("process").map((step, index) => (
                <div className="service-process-step" key={index}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{step}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="service-detail-panel service-stack-panel">
            <span className="service-panel-kicker">
              {ar ? "04 / الأدوات والتقنيات" : "04 / TECHNOLOGY"}
            </span>
            <h2>{ar ? "التقنيات المستخدمة" : "Tools & Technologies"}</h2>
            <div className="service-detail-stack">
              {service.stack.map((technology) => (
                <span className="service-detail-tech" key={technology}>
                  <TechBrandIcon name={technology} size={15} />
                  {technology}
                </span>
              ))}
            </div>
          </section>

          <footer className="service-detail-cta">
            <div>
              <h2>
                {ar ? "هل لديك مشروع يحتاج إلى هذه الخدمة؟" : "Have a Project in Mind?"}
              </h2>
              <p>
                {ar
                  ? "تواصل معي لمناقشة فكرتك وتحديد المتطلبات والخطوات المناسبة."
                  : "Let's discuss your idea, define the requirements, and plan the next steps."}
              </p>
            </div>
            <a href={emailLink} className="btn-primary service-detail-contact">
              <FaEnvelope />
              {ar ? "تواصل معي" : "Contact Me"}
            </a>
          </footer>
        </div>
      </main>
    );
  }

  /* =========================================
     RENDER MAIN PORTFOLIO
  ========================================= */

  return (
    <main
      className={`portfolio-new ${darkMode ? "dark" : "light"}`}
      dir={ar ? "rtl" : "ltr"}
    >
      <style>{`
        .portfolio-new .dot-nav-new button {
          position: relative;
        }

        .portfolio-new .dot-nav-new button .dot-nav-label {
          position: absolute;
          top: 50%;
          inset-inline-end: calc(100% + 12px);
          transform: translateY(-50%) translateX(6px);
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          white-space: nowrap;
          z-index: 20;
          transition:
            opacity 180ms ease,
            transform 180ms ease,
            visibility 180ms ease;
        }

        .portfolio-new .dot-nav-new button:hover .dot-nav-label,
        .portfolio-new .dot-nav-new button:active .dot-nav-label,
        .portfolio-new .dot-nav-new button:focus-visible .dot-nav-label {
          opacity: 1;
          visibility: visible;
          transform: translateY(-50%) translateX(0);
        }

        @media (prefers-reduced-motion: reduce) {
          .portfolio-new .dot-nav-new button .dot-nav-label {
            transition: none;
          }
        }
      `}</style>

      {/* BACKGROUND EFFECTS */}

      <div className="ambient-background">
        <div className="ambient-glow glow-one" />
        <div className="ambient-glow glow-two" />
        <div className="ambient-glow glow-three" />
        <div className="ambient-grid" />
      </div>

      {/* NEXUS ROBOT COMPANION */}

      <Nexus activeSection={active} />

      {/* FLOATING NAVIGATION */}

      <nav
        className="dot-nav-new"
        aria-label={ar ? "التنقل بين الأقسام" : "Section navigation"}
      >
        {navIds.map((id, index) => (
          <button
            key={id}
            type="button"
            className={active === id ? "active" : ""}
            onClick={() => scroll(id)}
            aria-label={t.nav[index]}
            title={t.nav[index]}
          >
            <span className="dot-nav-label">{t.nav[index]}</span>
          </button>
        ))}
      </nav>

      {/* =====================================
          HERO
      ===================================== */}

      <section
        id="home"
        ref={(element) => {
          sectionRefs.current.home = element;
        }}
        className="hero-new section-anchor"
        data-nexus-section="home"
      >
        <div className="hero-container">
          <div
            className="hero-content reveal"
            data-nexus-platform="hero"
          >
            <span className="hero-eyebrow">
              {t.welcome}
            </span>

            <h1>
              {ar ? (
                <>
                  أحمد أسامة <span>سمير</span>
                </>
              ) : (
                <>
                  Ahmed Osama &nbsp;
                  <span>Samir</span>
                </>
              )}
            </h1>

            <h2>{t.role}</h2>

            <p className="hero-description">
              {t.intro}
            </p>

            <div className="hero-buttons">
              <button
                type="button"
                className="btn-primary"
                onClick={() => scroll("projects")}
              >
                {t.explore}
                <FaArrowDown />
              </button>

              <a
                className="btn-secondary"
                href={cvFile}
                download="Ahmed_Osama_CV.pdf"
              >
                <FaDownload />
                {t.download}
              </a>
            </div>

            <div className="hero-social-new">
              <a
                href="https://github.com/ahmedosamasamir"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/ahmed-osama-alhayg/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:ao358943@gmail.com"
                aria-label={ar ? "البريد الإلكتروني" : "Email"}
              >
                <FaEnvelope />
              </a>
            </div>
          </div>

          {/* HERO 3D OBJECT */}

          <div
            className="hero-scene"
            data-nexus-platform="hero-scene"
          >
            <div className="scene-glow" />

            <div className="scene-orbit orbit-a">
              <span />
            </div>

            <div className="scene-orbit orbit-b">
              <span />
            </div>

            <div className="scene-orbit orbit-c">
              <span />
            </div>

            <div className="portrait-360-stage">
              <div className="portrait-360-halo" />
              <div className="portrait-360-ground" />
              <img
                className="portrait-360-image"
                src={imgme}
                alt={ar ? "مجسم ثلاثي الأبعاد لأحمد أسامة سمير، بكامل الجسم" : "Full-body 3D-styled portrait of Ahmed Osama Samir"}
                draggable="false"
                style={{
                  transform: `rotateY(${totalPortraitRotation}deg)`,
                  transition: isDraggingPortrait ? "none" : "transform 0.45s ease"
                }}
                onPointerDown={handlePortraitPointerDown}
                onPointerMove={handlePortraitPointerMove}
                onPointerUp={handlePortraitPointerUp}
                onPointerCancel={handlePortraitPointerUp}
                onLostPointerCapture={handlePortraitPointerUp}
              />
            </div>

            {/* FLOATING TECHNOLOGY OBJECTS */}

            <div className="floating-object object-react">
              <SiReact style={{ color: "#61DAFB" }} />
              <span>React.js</span>
            </div>

            <div className="floating-object object-database">
              <SiMongodb style={{ color: "#47A248" }} />
              <span>MongoDB</span>
            </div>

            <div className="floating-object object-network">
              <FaNetworkWired style={{ color: "#0EA5E9" }} />
              <span>{ar ? "الشبكات" : "Networking"}</span>
            </div>

            <div className="floating-object object-server">
              <SiDotnet style={{ color: "#512BD4" }} />
              <span>.NET Core</span>
            </div>

            <div className="hero-code-card">
              <div className="code-card-header">
                <span />
                <span />
                <span />
                <small>developer.js</small>
              </div>

              <code>
                <i>const</i> developer = {"{"}
                <br />
                &nbsp; name: <b>'Ahmed'</b>,
                <br />
                &nbsp; role: <b>'Full Stack Web'</b>,
                <br />
                &nbsp; passion: <b>'Building'</b>
                <br />
                {"}"};
              </code>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="hero-scroll-new"
          onClick={() => scroll("about")}
        >
          <span>{t.scroll}</span>
          <FaArrowDown />
        </button>
      </section>

      {/* =====================================
          STATS
      ===================================== */}

      <section className="stats-section reveal">
        <div className="stats-container">
          {[
            {
              icon: <FaGraduationCap />,
              title: ar
                ? "علوم الحاسب"
                : "Computer Science",
              subtitle: ar ? "بكالوريوس · 2026" : "B.Sc. · 2026"
            },
            {
              icon: <FaCode />,
              title: `${projects.length} ${
                ar ? "مشاريع" : "Projects"
              }`,
              subtitle: ar
                ? "مشاريع برمجية وتقنية"
                : "Technical Projects"
            },
            {
              icon: <FaAward />,
              title: `${certificates.length} ${
                ar ? "شهادات" : "Credentials"
              }`,
              subtitle: ar ? "DEPI · سيسكو" : "DEPI · Cisco"
            },
            {
              icon: <FaRocket />,
              title: "Full Stack",
              subtitle: ar
                ? "تطوير تطبيقات الويب"
                : "Web Application Development"
            }
          ].map((item, index) => (
            <article
              className="stat-card"
              key={index}
              data-nexus-platform="stat"
            >
              <div className="stat-card-icon">
                {item.icon}
              </div>

              <div>
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =====================================
          ABOUT
      ===================================== */}

      <section
        id="about"
        ref={(element) => {
          sectionRefs.current.about = element;
        }}
        className="content-section-new section-anchor"
        data-nexus-section="about"
      >
        <div className="section-heading-new reveal">
          <span className="section-index">
            01 / {t.nav[1]}
          </span>

          <h2>{t.about}</h2>
          <div className="heading-line" />
        </div>

        <div className="about-layout">
          <div
            className="about-3d-card reveal"
            data-nexus-platform="about-visual"
          >
            <div className="about-visual-orbit">
              <div className="about-cube">
                <div className="cube-face face-front">
                  <FaLaptopCode />
                </div>

                <div className="cube-face face-back">
                  <FaCode />
                </div>

                <div className="cube-face face-right">
                  <FaDatabase />
                </div>

                <div className="cube-face face-left">
                  <FaServer />
                </div>

                <div className="cube-face face-top">
                  <FaNetworkWired />
                </div>

                <div className="cube-face face-bottom">
                  <FaShieldAlt />
                </div>
              </div>
            </div>
          </div>

          <div className="about-content reveal">
            <p>{t.aboutText}</p>

            <div
              className="education-card-new"
              data-nexus-platform="education"
            >
              <div className="education-icon">
                <FaGraduationCap />
              </div>

              <div>
                <span>{t.education}</span>
                <h3>{t.degree}</h3>
                <p>{t.college}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================
          SKILLS
      ===================================== */}

      <section
        id="skills"
        ref={(element) => {
          sectionRefs.current.skills = element;
        }}
        className="content-section-new alt-section-new section-anchor"
        data-nexus-section="skills"
      >
        <div className="section-heading-new reveal">
          <span className="section-index">
            02 / {t.nav[2]}
          </span>

          <h2>{t.skills}</h2>
          <div className="heading-line" />
        </div>

        <div className="horizontal-slider-wrapper">
          <button
            type="button"
            className="slider-arrow-new previous"
            onClick={() => move("skills", -1)}
            aria-label={ar ? "المهارات السابقة" : "Previous skills"}
          >
            <FaChevronLeft />
          </button>

          <div
            className="horizontal-cards-track skills-track-new"
            ref={(element) => {
              trackRefs.current.skills = element;
            }}
          >
            {skills.map((group, index) => {
              const Icon =
                skillIcons[index % skillIcons.length];

              const groupNames = {
                Frontend: "الواجهات الأمامية",
                Backend: "البرمجة الخلفية",
                Database: "قواعد البيانات",
                "IT & Networking":
                  "الدعم الفني والشبكات",
                "Programming & Tools":
                  "البرمجة والأدوات"
              };

              return (
                <article
                  className="skill-card-new reveal horizontal-card"
                  key={group.group}
                  style={{
                    "--card-index": index
                  }}
                  data-nexus-platform="skill"
                >
                  <div className="skill-card-top">
                    <div className="skill-card-icon">
                      <Icon />
                    </div>

                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3>
                    {ar
                      ? groupNames[group.group] ||
                        group.group
                      : group.group}
                  </h3>

                  <div className="skill-items-new">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="tech-chip-colored"
                      >
                        <TechBrandIcon name={item} size={14} />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>

                  <div className="skill-card-decoration" />
                </article>
              );
            })}
          </div>

          <button
            type="button"
            className="slider-arrow-new next"
            onClick={() => move("skills", 1)}
            aria-label={ar ? "المهارات التالية" : "Next skills"}
          >
            <FaChevronRight />
          </button>
        </div>
      </section>

      {/* =====================================
          PROJECTS
      ===================================== */}

      <section
        id="projects"
        ref={(element) => {
          sectionRefs.current.projects = element;
        }}
        className="content-section-new section-anchor"
        data-nexus-section="projects"
      >
        <div className="section-heading-new reveal">
          <span className="section-index">
            03 / {t.nav[3]}
          </span>

          <h2>{t.projects}</h2>
          <p>{t.projectsSub}</p>
          <div className="heading-line" />
        </div>

        <div className="filter-row-new">
          {[
            "All",
            "Full Stack",
            "AI & Machine Learning"
          ].map((category) => (
            <button
              key={category}
              type="button"
              className={
                filter === category ? "selected" : ""
              }
              onClick={() => {
                setFilter(category);

                trackRefs.current.projects?.scrollTo({
                  left: 0,
                  behavior: "smooth"
                });
              }}
            >
              {category === "All"
                ? t.all
                : ar
                  ? categoryLabelsAr[category] || category
                  : category}
            </button>
          ))}
        </div>

        <div className="project-slider-new">
          <button
            type="button"
            className="slider-arrow-new previous"
            onClick={() => move("projects", -1)}
            aria-label={ar ? "المشاريع السابقة" : "Previous projects"}
          >
            <FaChevronLeft />
          </button>

          <div
            className="project-track-new"
            ref={(element) => {
              trackRefs.current.projects = element;
            }}
          >
            {shown.map((project, index) => (
              <article
                className="project-card-new reveal"
                key={project.id}
                data-nexus-platform="project"
              >
                <div className="project-image-new">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={
                        ar
                          ? project.titleAr || project.title
                          : project.title
                      }
                      loading="lazy"
                    />
                  ) : (
                    <div className="project-placeholder-new">
                      <FaCode />
                      <span>
                        {project.title.split(" ")[0]}
                      </span>
                    </div>
                  )}

                  <span className="project-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="project-category-new">
                    {ar
                      ? project.categoryAr ||
                        categoryLabelsAr[project.category] ||
                        project.category
                      : project.category}
                  </span>
                </div>

                <div className="project-details-new">
                  <h3>
                    {ar
                      ? project.titleAr ||
                        project.title
                      : project.title}
                  </h3>

                  <p>
                    {ar
                      ? project.summaryAr ||
                        project.summary
                      : project.summary}
                  </p>

                  <div className="project-stack-new">
                    {project.stack.map(
                      (technology) => (
                        <span
                          key={technology}
                          className="tech-chip-colored"
                        >
                          <TechBrandIcon
                            name={technology}
                            size={12}
                          />
                          <span>{technology}</span>
                        </span>
                      )
                    )}
                  </div>

                  <div className="project-links-new">
                    <Link to={`/projects/${project.id}`}>
                      {t.view}
                      <FaExternalLinkAlt />
                    </Link>

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t.demo}
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <FaGithub />
                        {t.github}
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}

            {shown.length === 0 && (
              <p className="empty-projects">
                {ar
                  ? "لا توجد مشاريع في هذا التصنيف حالياً."
                  : "No projects found in this category."}
              </p>
            )}
          </div>

          <button
            type="button"
            className="slider-arrow-new next"
            onClick={() => move("projects", 1)}
            aria-label={ar ? "المشاريع التالية" : "Next projects"}
          >
            <FaChevronRight />
          </button>
        </div>
      </section>

      {/* =====================================
          EXPERIENCE
      ===================================== */}

      <section
        id="experience"
        ref={(element) => {
          sectionRefs.current.experience = element;
        }}
        className="content-section-new alt-section-new section-anchor"
        data-nexus-section="experience"
      >
        <div className="section-heading-new reveal">
          <span className="section-index">
            04 / {t.nav[4]}
          </span>

          <h2>{t.experience}</h2>
          <div className="heading-line" />
        </div>

        <div className="timeline-new">
          <div className="timeline-line-new" />

          {timeline.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className="timeline-item-new reveal"
                key={item.title}
                data-nexus-platform="experience"
              >
                <div className="timeline-marker-new">
                  <Icon />
                </div>

                <div className="timeline-content-new">
                  <span className="timeline-date-new">
                    {ar ? item.dateAr || item.date : item.date}
                  </span>

                  <h3>
                    {ar ? item.titleAr || item.title : item.title}
                  </h3>
                  <p>{ar ? item.orgAr || item.org : item.org}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* =====================================
          CERTIFICATES
      ===================================== */}

      <section
        id="certificates"
        ref={(element) => {
          sectionRefs.current.certificates = element;
        }}
        className="content-section-new section-anchor"
        data-nexus-section="certificates"
      >
        <div className="section-heading-new reveal">
          <span className="section-index">
            05 / {t.nav[5]}
          </span>

          <h2>{t.certificates}</h2>
          <div className="heading-line" />
        </div>

        <div className="horizontal-slider-wrapper">
          <button
            type="button"
            className="slider-arrow-new previous"
            onClick={() =>
              move("certificates", -1)
            }
            aria-label={ar ? "الشهادات السابقة" : "Previous certificates"}
          >
            <FaChevronLeft />
          </button>

          <div
            className="horizontal-cards-track certificates-track-new"
            ref={(element) => {
              trackRefs.current.certificates = element;
            }}
          >
            {certificates.map(
              (certificate, index) => (
                <article
                  className="certificate-card-new reveal horizontal-card"
                  key={certificate.id}
                  data-nexus-platform="certificate"
                >
                  <div className="certificate-top-new">
                    <div className="certificate-icon-new">
                      <FaAward />
                    </div>

                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <span className="certificate-issuer-new">
                    {ar
                      ? certificate.issuerAr ||
                        certificate.issuer
                      : certificate.issuer}
                  </span>

                  <h3>
                    {ar
                      ? certificate.titleAr ||
                        certificate.title
                      : certificate.title}
                  </h3>

                  <p>
                    {ar
                      ? certificate.dateAr ||
                        certificate.date
                      : certificate.date}
                  </p>

                  <Link
                    to={`/certificates/${certificate.id}`}
                  >
                    {t.view}
                    <FaExternalLinkAlt />
                  </Link>
                </article>
              )
            )}
          </div>

          <button
            type="button"
            className="slider-arrow-new next"
            onClick={() =>
              move("certificates", 1)
            }
            aria-label={ar ? "الشهادات التالية" : "Next certificates"}
          >
            <FaChevronRight />
          </button>
        </div>
      </section>

      {/* =====================================
          SERVICES
      ===================================== */}

      <section
        id="services"
        ref={(element) => {
          sectionRefs.current.services = element;
        }}
        className="content-section-new alt-section-new section-anchor"
        data-nexus-section="services"
      >
        <div className="section-heading-new reveal">
          <span className="section-index">
            06 / {t.nav[6]}
          </span>

          <h2>{t.services}</h2>
          <div className="heading-line" />
        </div>

        <div className="horizontal-slider-wrapper">
          <button
            type="button"
            className="slider-arrow-new previous"
            onClick={() => move("services", -1)}
            aria-label={ar ? "الخدمات السابقة" : "Previous services"}
          >
            <FaChevronLeft />
          </button>

          <div
            className="horizontal-cards-track services-track-new"
            ref={(element) => {
              trackRefs.current.services = element;
            }}
          >
            {serviceDetails.map((service, index) => {
              const Icon = service.icon;

              return (
                <article
                  className="service-card-new reveal horizontal-card"
                  key={service.id}
                  data-nexus-platform="service"
                >
                  <span className="service-index-new">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="service-icon-new">
                    <Icon />
                  </div>

                  <h3>{service.title[ar ? "ar" : "en"]}</h3>
                  <p className="service-card-summary">
                    {service.subtitle[ar ? "ar" : "en"]}
                  </p>

                  <button
                    type="button"
                    className="service-details-link"
                    onClick={() => openServiceDetails(index)}
                    aria-label={`${ar ? "عرض تفاصيل" : "View details"}: ${service.title[ar ? "ar" : "en"]}`}
                  >
                    {ar ? "اكتشف تفاصيل الخدمة" : "Explore Service"}
                    <FaArrowLeft />
                  </button>

                  <div className="service-decoration" />
                </article>
              );
            })}
          </div>

          <button
            type="button"
            className="slider-arrow-new next"
            onClick={() => move("services", 1)}
            aria-label={ar ? "الخدمات التالية" : "Next services"}
          >
            <FaChevronRight />
          </button>
        </div>
      </section>

      {/* =====================================
          CONTACT
      ===================================== */}

      <section
        id="contact"
        ref={(element) => {
          sectionRefs.current.contact = element;
        }}
        className="contact-section-new section-anchor"
        data-nexus-section="contact"
      >
        <div className="contact-decoration">
          <div className="contact-orbit" />
          <div className="contact-orbit second" />
          <FaGlobe />
        </div>

        <div
          className="contact-content-new reveal"
          data-nexus-platform="contact"
        >
          <span className="section-index">
            07 / {t.nav[7]}
          </span>

          <h2>{t.contact}</h2>
          <p>{t.contactSub}</p>

          <a
            className="btn-primary contact-submit"
            href={emailLink}
          >
            <FaEnvelope />
            {t.email}
            <FaExternalLinkAlt />
          </a>

          <div className="contact-social-new">
            <a
              href="https://github.com/ahmedosamasamir"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/ahmed-osama-alhayg/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
              LinkedIn
            </a>

            <a
              href="https://wa.me/201000223587"
              target="_blank"
              rel="noreferrer"
            >
              <FaEnvelope />
              {ar ? "واتساب" : "WhatsApp"}
            </a>
          </div>
        </div>
      </section>

      {/* =====================================
          BACK TO TOP
      ===================================== */}

      <button
        type="button"
        className={`back-to-top ${
          showTop ? "visible" : ""
        }`}
        onClick={() => scroll("home")}
        aria-label={ar ? "العودة إلى الأعلى" : "Back to top"}
        tabIndex={showTop ? 0 : -1}
      >
        <FaArrowDown />
      </button>
    </main>
  );
}