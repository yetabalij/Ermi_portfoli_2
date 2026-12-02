export interface SkillGroupData {
  id: string;
  title: string;
  mapLabel: string;
  mapPosition: [number, number, number];
  subtitle: string;
  accent: "gold" | "blue";
  items: string[];
  evidence: {
    type: "Experience" | "Project" | "Publication";
    title: string;
    summary: string;
    href: string;
  }[];
  tools?: { name: string; category?: string }[];
}

export const skillGroups: SkillGroupData[] = [
  {
    id: "data-ai",
    title: "Data & AI",
    mapLabel: "Data & AI",
    mapPosition: [0, 1.85, 0],
    subtitle:
      "Business intelligence, lakehouse architecture, applied machine learning, and production Generative AI.",
    accent: "gold",
    evidence: [
      {
        type: "Experience",
        title: "Principal Data Analytics and AI Officer",
        summary: "Leads analytics, BI, lakehouse planning, and applied AI initiatives.",
        href: "/experience",
      },
      {
        type: "Project",
        title: "Analytics Agent",
        summary: "Semantic schema retrieval for natural-language data analytics.",
        href: "/projects/analytics-agent",
      },
      {
        type: "Publication",
        title: "Ensemble-Based Machine Learning Academic Book Chapter",
        summary: "Lead-authored academic work published by Springer Nature.",
        href: "/publications",
      },
    ],
    items: [
      "Power BI & Metabase Dashboards",
      "SQL-Based Banking & Operational Analytics",
      "Financial Data Lakehouse Architecture",
      "Data Integration & Semantic Enrichment",
      "Generative AI & Prompt Engineering",
      "Retrieval-Augmented Generation (RAG)",
      "Agentic AI Workflows (LangGraph / LangChain)",
      "AI-Based Credit Scoring & Risk Modeling",
      "Supervised & Unsupervised Learning",
      "Feature Engineering & Model Evaluation",
      "Ensemble Learning (DDoS Flow Detection)",
      "AI Governance, Ethics & Bias Mitigation",
    ],
  },
  {
    id: "architecture",
    title: "Architecture & Quality Assurance",
    mapLabel: "Architecture",
    mapPosition: [1.76, 0.57, 0.12],
    subtitle:
      "Enterprise-wide capability modeling, integration platforms, and design-level quality gates.",
    accent: "blue",
    evidence: [
      {
        type: "Experience",
        title: "Senior Enterprise Architect and Quality Assurance",
        summary: "Established architecture governance, ESB/API platforms, and QA practices.",
        href: "/experience",
      },
      {
        type: "Project",
        title: "Analytics Agent",
        summary: "Combines schema enrichment, relationship graphs, and retrieval services.",
        href: "/projects/analytics-agent",
      },
    ],
    items: [
      "TOGAF 9 (ADM) & Architecture Governance",
      "ArchiMate & UML Modeling",
      "Baseline & Target Enterprise Architecture",
      "Business Capability & Application Portfolio Mapping",
      "Enterprise Service Bus (ESB) Implementation",
      "API Management & API Gateway Solutions",
      "Solution & Reference Architecture Design",
      "Architecture Decision Records (ADR)",
      "Requirements Engineering & Validation",
      "Design-Level QA & SDLC Quality Gates",
      "Web & Mobile Test Strategy, Planning & Execution",
      "Release Readiness & Root Cause Analysis",
    ],
  },
  {
    id: "security",
    title: "Security & Compliance",
    mapLabel: "Security",
    mapPosition: [1.09, -1.5, -0.12],
    subtitle:
      "Network and system auditing, financial compliance frameworks, and security policy engineering.",
    accent: "gold",
    evidence: [
      {
        type: "Experience",
        title: "Network and System Evaluator and Auditor",
        summary: "Performed security audits and SWIFT compliance assessments.",
        href: "/experience",
      },
      {
        type: "Publication",
        title: "Information Security Policies, Procedures & Standards",
        summary: "A practical guide to security governance and controls.",
        href: "/publications",
      },
      {
        type: "Publication",
        title: "MSc Thesis: SDN DDoS Detection",
        summary: "Machine-learning research on network flow-based attack detection.",
        href: "/publications",
      },
    ],
    items: [
      "Network & System Security Auditing",
      "SWIFT Customer Security Controls Framework (CSCF)",
      "Security Policies, Procedures & Standards",
      "SDN Security & DDoS Anomaly Detection",
      "System Vulnerability Assessment & Evaluation",
      "Application Security & Secure Coding",
      "Compliance Attestation & Risk Reporting",
      "Defense-in-Depth Infrastructure Review",
    ],
  },
  {
    id: "engineering",
    title: "Software Engineering",
    mapLabel: "Engineering",
    mapPosition: [-1.09, -1.5, 0.12],
    subtitle:
      "11 years across low-level C/C++ platform engineering, enterprise .NET, and modern full-stack web & Python systems.",
    accent: "blue",
    evidence: [
      {
        type: "Experience",
        title: "System Software Developer",
        summary: "Built core C/C++ APIs, SDKs, and libraries for a GIS platform.",
        href: "/experience",
      },
      {
        type: "Project",
        title: "Travel Addis",
        summary: "Full-stack travel discovery platform for Addis Ababa.",
        href: "/projects/travel-addis",
      },
      {
        type: "Project",
        title: "RealTimeBook",
        summary: "Booking application with server-side availability checks.",
        href: "/projects/realtimebook",
      },
    ],
    items: [
      "React.js & Next.js (App Router)",
      "TypeScript & Modern JavaScript",
      "Node.js & Express.js REST APIs",
      "Python & FastAPI Services",
      "ASP.NET, C#, N-Tier Architecture & LINQ to SQL",
      "PHP, HTML5 & CSS3",
      "C & C++ (Core APIs, SDKs, Static & Dynamic Libraries)",
      "Cross-Language Bindings & GIS Platform Modules",
      "SQL Server, MySQL & Stored Procedures",
      "MongoDB & ChromaDB Vector Stores",
    ],
  },
  {
    id: "tools",
    title: "Tools, Platforms & Practices",
    mapLabel: "Tools",
    mapPosition: [-1.76, 0.57, -0.12],
    subtitle:
      "Hands-on platforms across BI, security testing, architecture modeling, and software delivery.",
    accent: "gold",
    evidence: [
      {
        type: "Experience",
        title: "Enterprise Architecture & QA",
        summary: "Used architecture modeling, API management, and test practices in banking.",
        href: "/experience",
      },
      {
        type: "Project",
        title: "Analytics Agent",
        summary: "Built with Python, FastAPI, LangGraph, ChromaDB, and MySQL.",
        href: "/projects/analytics-agent",
      },
      {
        type: "Experience",
        title: "Security Auditing",
        summary: "Applied network assessment and monitoring tools in audit work.",
        href: "/experience",
      },
    ],
    items: [
      "Power BI",
      "Metabase",
      "Sparx Enterprise Architect",
      "Git & GitHub",
      "Linux & Windows Environments",
      "Nmap",
      "Nessus",
      "Wireshark",
      "Burp Suite",
      "Metasploit",
      "Nikto",
      "Netcat",
      "Google C++ Test Framework",
      "Doxygen",
      "Agile & Cross-Functional Delivery",
      "Technical & Academic Research Writing",
    ],
  },
];
