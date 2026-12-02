export interface StatCounterItem {
  value: string;
  numericTarget?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  detail: string;
  accent: "gold" | "blue";
}

export interface CareerArcStep {
  label: string;
  period: string;
  stageId: string;
}

export interface SocialLink {
  name: string;
  href: string;
  handle: string;
}

export const profile = {
  name: "Ermias Tsegu",
  fullName: "Ermias Tsegu Gizaw",
  monogram: "ET",
  role: "Principal Data Analytics & AI Officer",
  organization: "Bunna Bank S.C.",
  location: "Addis Ababa, Ethiopia",
  yearsOfExperience: "11+",
  tagline:
    "Principal Data Analytics & AI Officer · Enterprise Architect · Security & Software Engineer",
  heroHeadline:
    "Building intelligent data platforms, resilient enterprise architectures, and applied AI systems.",
  heroSubheadline:
    "With 11 years across system programming, full-stack engineering, security auditing, enterprise architecture, and data & AI leadership, I turn complex organizational data and infrastructure into reliable, decision-ready systems.",
  siteUrl: "https://ermiastsegu.netlify.app",
  emails: ["ermiastsegu@yahoo.com", "yetabalij@gmail.com"],
  primaryEmail: "ermiastsegu@yahoo.com",
  phone: "+251 910 640 691",
  phoneHref: "tel:+251910640691",
  profileImage: "/images/ermias-profile-v3.jpg",
  cvDownloadUrl: "/Ermias-Tsegu-CV.pdf",
  languages: ["English", "Amharic"],
  careerArc: [
    { label: "System Developer", period: "2015–2018", stageId: "system-developer" },
    { label: "Application Developer", period: "2018–2021", stageId: "application-developer" },
    { label: "Security Auditor", period: "2021–2023", stageId: "security-auditor" },
    { label: "Enterprise Architect & QA", period: "2023–2026", stageId: "enterprise-architect" },
    { label: "API / Integration", period: "2026", stageId: "api-integration" },
    { label: "Data Analytics & AI", period: "Current", stageId: "data-ai" },
  ] satisfies CareerArcStep[],
  statCounters: [
    {
      value: "~6 yrs",
      numericTarget: 6,
      prefix: "~",
      suffix: " yrs",
      label: "Software Development",
      detail: "C/C++ GIS platform engineering & full-stack web systems",
      accent: "blue",
    },
    {
      value: "~1.5 yrs",
      numericTarget: 1.5,
      prefix: "~",
      suffix: " yrs",
      label: "Security Audit",
      detail: "Network evaluation, policy standards & SWIFT compliance",
      accent: "gold",
    },
    {
      value: "3 yrs",
      numericTarget: 3,
      suffix: " yrs",
      label: "Enterprise Architecture",
      detail: "TOGAF governance, ESB, API management & QA strategy",
      accent: "blue",
    },
    {
      value: "Current",
      label: "Data & AI",
      detail: "Power BI, Metabase, lakehouse design, RAG & credit AI",
      accent: "gold",
    },
  ] satisfies StatCounterItem[],
  about: {
    shortBio:
      "I am a Principal Data Analytics & AI Officer at Bunna Bank S.C. with around 11 years of progressive experience spanning low-level C/C++ platform engineering, full-stack application development, cybersecurity auditing, enterprise architecture, and applied AI.",
    extendedBio: [
      "My career began in systems engineering at the Information Network Security Administrator (INSA), building core GIS platform libraries and SDKs in C and C++, before moving into full-stack application development across modern JavaScript and enterprise .NET/SQL stacks.",
      "Transitioning into Network & System Security Evaluation and Auditing sharpened my focus on risk, governance, and compliance—including authoring a book on security policies and conducting SWIFT Customer Security Controls Framework assessments for Ethiopian banks.",
      "At Bunna Bank S.C., I spent three years establishing enterprise architecture and QA practices—leading ESB, API management, and API gateway initiatives—before stepping into Principal API/Integration and now Principal Data Analytics & AI leadership, driving financial data lakehouse architecture, BI dashboards in Power BI and Metabase, and Retrieval-Augmented Generation (RAG) systems.",
    ],
    howIWork: [
      {
        title: "Architecture-First Delivery",
        description:
          "Every analytics pipeline, API, or AI assistant starts with clear domain boundaries, data governance, and measurable business outcomes.",
      },
      {
        title: "Security & Quality Built In",
        description:
          "Years of security auditing and QA governance mean compliance, access control, and failure modes are addressed at design time—not patched after release.",
      },
      {
        title: "Research Meets Production",
        description:
          "Combining MSc-level machine learning research and published Generative AI scholarship with pragmatic engineering in regulated financial environments.",
      },
      {
        title: "Cross-Functional Clarity",
        description:
          "Translating executive strategy, banking operations, and engineering constraints into concrete roadmaps, dashboards, and maintainable systems.",
      },
    ],
    coreStrengths: [
      "Financial Data Lakehouse Architecture & SQL Analytics",
      "Business Intelligence & Executive Reporting (Power BI, Metabase)",
      "Applied Generative AI, RAG Assistants & Agentic Workflows",
      "Enterprise Architecture (TOGAF 9), ESB & API Gateway Design",
      "Cybersecurity Auditing, Policy Standards & SWIFT Compliance",
      "Full-Stack Engineering (Next.js, React, Node.js, Python, C/C++)",
    ],
  },
  socials: [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/ermias-tsegu-gizaw",
      handle: "in/ermias-tsegu-gizaw",
    },
    {
      name: "GitHub",
      href: "https://github.com/yetabalij",
      handle: "@yetabalij",
    },
    {
      name: "X",
      href: "https://x.com/ermiastsegu",
      handle: "@ermiastsegu",
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/@insightful-words",
      handle: "@insightful-words",
    },
  ] satisfies SocialLink[],
};
