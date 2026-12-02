export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  summary: string;
  role: string;
  period: string;
  status: "Live" | "Open Source" | "In Active Development";
  featured: boolean;
  technologies: string[];
  liveUrl?: string;
  repoUrl?: string;
  problem: string;
  solution: string;
  architecture: string[];
  highlights: string[];
}

export const projects: ProjectItem[] = [
  {
    slug: "analytics-agent",
    title: "analytics-agent",
    category: "Agentic AI & Semantic Analytics",
    tagline:
      "Semantic schema discovery and vector-indexed retrieval engine for natural-language SQL analytics.",
    summary:
      "An AI analytics backend that merges live relational database schemas with parsed PDF data dictionaries, builds a relationship graph, and indexes table/column semantics in ChromaDB for accurate natural-language querying.",
    role: "AI & Data Systems Architect",
    period: "2026",
    status: "Open Source",
    featured: true,
    technologies: [
      "Python",
      "FastAPI",
      "LangGraph",
      "LangChain",
      "ChromaDB",
      "Sentence-Transformers",
      "MySQL",
    ],
    repoUrl: "https://github.com/yetabalij/analytics-agent",
    problem:
      "LLMs generating SQL against production databases frequently hallucinate table names, misunderstand cryptic column codes, or miss foreign-key join paths when given raw DDL alone.",
    solution:
      "Built a multi-stage semantic enrichment and retrieval pipeline that extracts live MySQL schemas, parses business data dictionaries from PDFs, merges both sources into an enriched domain catalog, and indexes tables, columns, and relationships in dedicated ChromaDB collections.",
    architecture: [
      "MySQL Schema Extractor + PDF Data Dictionary Parser merged via SemanticSchemaEnricher with inferred business domains and tags.",
      "SchemaGraphBuilder modeling table relationships and join paths across the catalog.",
      "Multi-collection ChromaDB VectorStore (tables, columns, relationships) embedded with Sentence-Transformers.",
      "FastAPI service layer orchestrated with LangGraph & LangChain for grounded analytics retrieval.",
    ],
    highlights: [
      "Separates retrieval into dedicated table, column, and relationship vector collections for higher precision.",
      "Enriches technical column names with human-readable business descriptions and synonyms from PDF data dictionaries.",
      "Includes modular test suites covering DB connectivity, metadata catalog merging, and semantic search scoring.",
    ],
  },
  {
    slug: "travel-addis",
    title: "Travel Addis",
    category: "Full-Stack Web Application",
    tagline:
      "Location-aware travel discovery and city guide web platform for Addis Ababa.",
    summary:
      "A full-stack MERN web application designed to help visitors and residents discover places, routes, and location-based travel information across Addis Ababa.",
    role: "Full-Stack Developer",
    period: "2022",
    status: "Live",
    featured: true,
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    liveUrl: "https://travel-addis.netlify.app/",
    problem:
      "Travelers exploring Addis Ababa often lack a centralized, structured interface combining curated location metadata with fast filtering by place and interest.",
    solution:
      "Engineered a responsive React single-page frontend backed by a Node.js/Express REST API and MongoDB document store for location records and discovery workflows.",
    architecture: [
      "Component-driven React.js UI deployed on Netlify for fast static edge delivery.",
      "Express.js REST API layer handling location queries, filtering, and CRUD endpoints.",
      "MongoDB data layer structured for flexible place metadata and regional categorization.",
    ],
    highlights: [
      "Clean, responsive discovery experience across mobile and desktop viewports.",
      "End-to-end full-stack ownership from database schema to Netlify deployment.",
    ],
  },
  {
    slug: "realtimebook",
    title: "RealTimeBook",
    category: "Real-Time Booking System",
    tagline:
      "Live availability management and booking application with synchronized reservation state.",
    summary:
      "A web application engineered to coordinate real-time booking slots, availability checks, and reservation confirmations without double-booking conflicts.",
    role: "Application Developer",
    period: "2022",
    status: "Live",
    featured: true,
    technologies: ["JavaScript", "Node.js", "Backend APIs", "Database Integration"],
    liveUrl: "https://realtimebook.onrender.com/",
    problem:
      "Manual or polling-based scheduling interfaces create stale availability views and conflicting reservations during concurrent booking requests.",
    solution:
      "Implemented a real-time booking flow backed by server-side availability validation and persistent database state to keep slot status consistent across clients.",
    architecture: [
      "Interactive JavaScript frontend presenting live slot availability and reservation forms.",
      "Backend API endpoints enforcing booking state transitions and conflict checks.",
      "Persistent database storage tracking schedules, bookings, and user requests.",
    ],
    highlights: [
      "Prevents overlapping slot reservations through backend validation.",
      "Streamlined user flow from availability lookup to confirmed booking.",
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}
