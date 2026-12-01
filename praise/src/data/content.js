// All site wording comes from resume-v2.md. Edit text here, not in the components.

export const profile = {
  name: "Praise Ayoola",
  email: "alfredpraise9@gmail.com",
  linkedin: "https://www.linkedin.com/in/praiseayoola",
  github: "https://github.com/Unseen-chimney",
  resume: "/resume.pdf",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "software engineering · ai/ml",
  headline:
    "Software Engineering Technology (AI) student at Centennial College, seeking a summer 2027 work term in software engineering and AI/ML.",
  sub: "Brings two work terms at Pearson Canada and practical projects in machine learning, retrieval augmented generation, and full stack web development.",
};

export const about = {
  summary:
    "Software Engineering Technology (AI) student at Centennial College seeking a summer 2027 work term in software engineering, AI/ML, or data science. Brings two work terms at Pearson Canada and practical projects in machine learning, retrieval augmented generation, and full stack web development.",
  education: {
    credential: "Advanced Diploma, Software Engineering Technology (Artificial Intelligence)",
    school: "Centennial College",
    location: "Toronto, ON",
    dates: "Sept 2024 to Dec 2027 (expected)",
    gpa: "GPA 4.3/4.5",
    courses: [
      "Supervised Learning",
      "AI Systems Design",
      "Data Structures and Algorithms",
      "Database Concepts",
      "Web Application Development",
      "Software Requirements Engineering",
    ],
  },
};

export const experience = {
  company: "Pearson Canada",
  location: "Toronto, ON",
  roles: [
    {
      title: "Associate, Software Engineer",
      dates: "September 2026 to December 2026",
      bullets: [
        "Built a search feature for a K12 teacher resource website using JavaScript, HTML and CSS, with results that update as you type, highlighted matches, direct navigation to the right unit, lesson and day, and sessionStorage to keep a teacher's last search",
        "Wrote a Node.js script that indexes every HTML page (Cheerio) and PDF (pdfjs-dist) on the site into a JSON file for browser search with MiniSearch, and added an npm build command so the team can rebuild the index when content changes",
        "Jointly developed a translation agent with Microsoft Copilot Studio and the DeepL API that translates French Word and PDF files into English for Pearson's product team",
        "Tested features against WCAG 2.2 AA using axe-core, manual colour contrast checks and the NVDA screen reader, and fixed issues such as highlighted text that was unreadable on a yellow background",
        "Wrote developer documentation covering how the search feature works, its keyboard shortcuts and files, and how to rebuild the index, so other teams can maintain it after handoff",
      ],
    },
    {
      title: "Software Engineer Intern",
      dates: "January 2026 to May 2026",
      bullets: [
        "Monitored error logs and tracked user behavior and page performance on a large scale digital education platform built with Vue.js and JavaScript",
        "Analyzed pages for accessibility compliance in an Agile team",
      ],
    },
  ],
};

export const projects = [
  {
    title: "Toronto Collision Fatality Prediction",
    badge: "Team project",
    description:
      "Tuned five classifiers on about 18,900 Toronto Police KSI collision records, with the best model, a neural network, reaching F1 0.340 and ROC AUC 0.736.",
    tags: ["Python", "scikit-learn", "pandas", "Matplotlib"],
    image: {
      src: "/projects/ksi-collision.webp",
      width: 1200,
      height: 1048,
      fit: "contain",
      alt: "ROC curves for the five tuned models. The neural network has the highest AUC at 0.736.",
    },
    links: [
      { label: "GitHub", href: "https://github.com/Sanyabansal115/public-safety-model-training" },
    ],
  },
  {
    title: "MathWiz: Multi Agent AI Math Tutor",
    description:
      "Multi agent math tutor that routes questions to four specialist agents, with a RAG pipeline over three math textbooks.",
    tags: ["Python", "FastAPI", "ChromaDB", "SQLAlchemy", "Streamlit"],
    image: {
      src: "/projects/mathwiz.webp",
      width: 1440,
      height: 900,
      fit: "cover",
      alt: "MathWiz Streamlit interface with an example calculus question and the four available agents listed in the sidebar.",
    },
    links: [{ label: "GitHub", href: "https://github.com/Unseen-chimney/MathWiz" }],
  },
  {
    title: "Rezolved: Help Desk Ticketing System",
    badge: "Team of 6",
    description:
      "Role based help desk app where I developed the initial ticket and event REST API modules and built the React ticket management interface.",
    tags: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    image: {
      src: "/projects/rezolved.webp",
      width: 1200,
      height: 580,
      fit: "cover",
      alt: "Rezolved IT support portal home screen with My Tickets and New Ticket buttons.",
    },
    links: [
      { label: "GitHub", href: "https://github.com/Zuck7/Rezolved" },
      { label: "Live demo", href: "https://rezolved.onrender.com" },
    ],
  },
  {
    title: "Personal Portfolio and REST API",
    description:
      "This responsive React and Tailwind CSS site, plus a separate Express and MongoDB REST API with JWT authentication, owner based authorization, and admin roles.",
    tags: ["React", "Vite", "Tailwind CSS", "Express", "MongoDB", "JWT", "Render"],
    placeholder: {
      label: "Code style illustration of four Portfolio Backend API endpoints.",
      lines: [
        { method: "GET", path: "/api/projects", note: "public" },
        { method: "POST", path: "/api/auth/signin", note: "returns JWT" },
        { method: "PUT", path: "/api/projects/:id", note: "owner only" },
        { method: "PUT", path: "/api/users/setadmin/:userID", note: "admin only" },
      ],
    },
    links: [
      { label: "GitHub", href: "https://github.com/Unseen-chimney/Personal-Portfolio" },
      { label: "API", href: "https://github.com/Unseen-chimney/Portfolio-Backend" },
      { label: "Live demo", href: "https://personal-portfolio-rn82.onrender.com" },
    ],
  },
];

export const skills = [
  { group: "Languages", items: ["Python", "JavaScript", "Java", "C#", "SQL", "HTML/CSS"] },
  {
    group: "ML and Data",
    items: ["scikit-learn", "pandas", "NumPy", "Matplotlib", "seaborn", "SMOTE", "model tuning and evaluation"],
  },
  { group: "AI", items: ["RAG", "ChromaDB", "embeddings", "multi agent orchestration"] },
  {
    group: "Web",
    items: ["React", "Vue.js", "Node.js", "Express", "FastAPI", "MongoDB", "REST APIs", "JWT", "Tailwind CSS", "Bootstrap", "Streamlit"],
  },
  { group: "Tools", items: ["Git", "GitHub", "VS Code", "Firebase", "Render", "Jest", "Cypress", "Linux"] },
];

export const contact = {
  heading: "Get in touch",
  text: "Seeking a summer 2027 work term in software engineering, AI/ML, or data science.",
};
