export interface SkillGroupData {
  id: string;
  title: string;
  subtitle: string;
  accent: "gold" | "blue";
  items: string[];
  tools?: { name: string; category?: string }[];
}

export const skillGroups: SkillGroupData[] = [
  {
    id: "data-ai",
    title: "Data & AI",
    subtitle:
      "Business intelligence, lakehouse architecture, applied machine learning, and production Generative AI.",
    accent: "gold",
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
    subtitle:
      "Enterprise-wide capability modeling, integration platforms, and design-level quality gates.",
    accent: "blue",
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
    subtitle:
      "Network and system auditing, financial compliance frameworks, and security policy engineering.",
    accent: "gold",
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
    subtitle:
      "11 years across low-level C/C++ platform engineering, enterprise .NET, and modern full-stack web & Python systems.",
    accent: "blue",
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
    subtitle:
      "Hands-on platforms across BI, security testing, architecture modeling, and software delivery.",
    accent: "gold",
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
