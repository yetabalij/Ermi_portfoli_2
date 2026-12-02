export type CareerStage =
  | "System Developer"
  | "Application Developer"
  | "Security Auditor"
  | "Enterprise Architect & QA"
  | "API & Integration"
  | "Data Analytics & AI";

export interface ExperienceItem {
  id: string;
  stage: CareerStage;
  title: string;
  organization: string;
  period: string;
  location: string;
  current?: boolean;
  summary: string;
  bullets: string[];
  tags: string[];
  confidentialityNote?: string;
}

export const careerStages: CareerStage[] = [
  "Data Analytics & AI",
  "API & Integration",
  "Enterprise Architect & QA",
  "Security Auditor",
  "Application Developer",
  "System Developer",
];

export const experiences: ExperienceItem[] = [
  {
    id: "bunna-data-ai",
    stage: "Data Analytics & AI",
    title: "Principal Data Analytics and AI Officer",
    organization: "Bunna Bank S.C.",
    period: "Jun 2026 – Present",
    location: "Addis Ababa, Ethiopia",
    current: true,
    summary:
      "Leading enterprise data analytics, business intelligence, financial data lakehouse architecture, and applied Generative AI initiatives for banking decision support.",
    bullets: [
      "Leading the development of enterprise data analytics and BI capabilities to support performance monitoring and executive decision-making.",
      "Developing and maintaining analytical reports and dashboards in Power BI and Metabase, translating business requirements into actionable insights.",
      "Performing SQL-based analysis of banking data to support operational reporting and business performance analysis.",
      "Providing technical leadership for the design and planning of the bank's financial data lakehouse initiative, including data architecture and integration.",
      "Designing and developing a Generative AI internal employee assistant chatbot using Retrieval-Augmented Generation (RAG).",
      "Contributing to the design and development of AI-based credit scoring capabilities for data-driven credit risk assessment.",
      "Evaluating machine learning, generative AI, RAG, and agentic AI technologies for practical banking use cases.",
    ],
    tags: [
      "Power BI",
      "Metabase",
      "SQL",
      "Data Lakehouse",
      "RAG",
      "Generative AI",
      "Agentic AI",
      "Credit Scoring",
    ],
    confidentialityNote:
      "Detailed banking implementations, schemas, and internal architectures reside in private enterprise repositories.",
  },
  {
    id: "bunna-api-integration",
    stage: "API & Integration",
    title: "Principal API / Integration Developer",
    organization: "Bunna Bank S.C.",
    period: "May 2026 – Jun 2026",
    location: "Addis Ababa, Ethiopia",
    summary:
      "Directed API integration engineering and service interoperability across digital channels and core banking platforms.",
    bullets: [
      "Led API design and service integration patterns connecting digital banking channels with internal core and partner systems.",
      "Established integration reliability, contract governance, and gateway orchestration practices across enterprise services.",
    ],
    tags: ["API Integration", "ESB", "API Gateway", "System Interoperability"],
    confidentialityNote:
      "Detailed banking implementations and internal architectures reside in private enterprise repositories.",
  },
  {
    id: "bunna-ea-qa",
    stage: "Enterprise Architect & QA",
    title: "Senior Enterprise Architect and Quality Assurance",
    organization: "Bunna Bank S.C.",
    period: "May 2023 – May 2026",
    location: "Addis Ababa, Ethiopia",
    summary:
      "Established enterprise architecture governance, baseline business capability mapping, ESB/API management platforms, and software quality assurance across web and mobile banking systems.",
    bullets: [
      "Implemented an enterprise-wide Enterprise Architecture Management tool and architecture governance workflows.",
      "Performed baseline Enterprise Architecture mapping across selected business units.",
      "Led and implemented Enterprise Service Bus (ESB), API Management, and API Gateway solutions.",
      "Conducted software requirements engineering and solution reviews for multiple enterprise banking systems.",
      "Designed test plans and test cases, and executed and reported QA outcomes for web-based and mobile applications.",
    ],
    tags: [
      "TOGAF",
      "ArchiMate",
      "ESB",
      "API Management",
      "API Gateway",
      "QA Strategy",
      "Requirements Engineering",
    ],
    confidentialityNote:
      "Detailed banking implementations and internal architectures reside in private enterprise repositories.",
  },
  {
    id: "insa-security-auditor",
    stage: "Security Auditor",
    title: "Network and System Evaluator and Auditor",
    organization: "Information Network Security Administrator (INSA)",
    period: "Oct 2021 – May 2023",
    location: "Addis Ababa, Ethiopia",
    summary:
      "Evaluated network and system security postures across organizations, authored security governance standards, and conducted SWIFT compliance assessments for banks.",
    bullets: [
      "Conducted network and system security audits and technical evaluations for multiple public and private institutions.",
      "Built, maintained, and enforced security policies, procedures, and standards—backed by a published Amazon guide.",
      "Conducted SWIFT Customer Security Controls Framework compliance assessments for several banks in Ethiopia.",
    ],
    tags: [
      "Security Auditing",
      "SWIFT CSCF",
      "Security Policies",
      "Nmap",
      "Nessus",
      "Wireshark",
      "Burp Suite",
    ],
  },
  {
    id: "insa-senior-app-dev",
    stage: "Application Developer",
    title: "Senior Application Software Developer",
    organization: "Information Network Security Administrator (INSA)",
    period: "Mar 2021 – Oct 2021",
    location: "Addis Ababa, Ethiopia",
    summary:
      "Led secure full-stack web application design and delivery using modern JavaScript stacks.",
    bullets: [
      "Designed and developed web applications using React.js, Next.js, Node.js, Express.js, and MongoDB.",
      "Guided application architecture, REST API design principles, and secure coding practices across project teams.",
    ],
    tags: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
  },
  {
    id: "insa-app-dev",
    stage: "Application Developer",
    title: "Application Software Developer",
    organization: "Information Network Security Administrator (INSA)",
    period: "Dec 2018 – Mar 2021",
    location: "Addis Ababa, Ethiopia",
    summary:
      "Built production web applications across .NET and PHP enterprise stacks with relational database backends.",
    bullets: [
      "Designed and developed web applications using ASP.NET, C#, SQL Server, N-tier architecture, stored procedures, and LINQ to SQL.",
      "Developed web-based applications using PHP, HTML5, CSS3, and MySQL databases under Agile delivery workflows.",
    ],
    tags: ["ASP.NET", "C#", "SQL Server", "LINQ to SQL", "PHP", "MySQL"],
  },
  {
    id: "insa-system-dev",
    stage: "System Developer",
    title: "System Software Developer",
    organization: "Information Network Security Administrator (INSA)",
    period: "Dec 2015 – Dec 2018",
    location: "Addis Ababa, Ethiopia",
    summary:
      "Engineered core components, APIs, and cross-platform C/C++ libraries for a GIS software platform.",
    bullets: [
      "Participated in the high-level architecture, design, and documentation of a Geographic Information System (GIS) platform.",
      "Developed core platform components in C and C++, including APIs, SDKs, and static and dynamic libraries.",
      "Worked with cross-language bindings, Doxygen documentation, and the Google C++ testing framework on Windows and Linux.",
    ],
    tags: ["C", "C++", "GIS Platform", "SDKs & Libraries", "Google Test", "Linux & Windows"],
  },
];
