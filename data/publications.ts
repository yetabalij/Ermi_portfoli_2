export interface PublicationItem {
  id: string;
  type: "Book" | "Academic Chapter" | "MSc Thesis";
  title: string;
  subtitle?: string;
  publisher: string;
  year: string;
  role: string;
  identifier?: string;
  description: string;
  highlights: string[];
  link?: string;
  linkLabel?: string;
}

export const publications: PublicationItem[] = [
  {
    id: "generative-ai-essentials",
    type: "Book",
    title: "Generative AI Essentials",
    subtitle: "Understanding Concepts, Applications, Tools, and Development",
    publisher: "Amazon Kindle Direct Publishing",
    year: "2025",
    role: "Author",
    identifier: "ISBN 9798312948813",
    description:
      "A comprehensive guide bridging the mathematical foundations, architectures, evaluation metrics, and hands-on PyTorch implementations of modern Generative AI systems.",
    highlights: [
      "Covers VAEs, GANs, Diffusion Models, Normalizing Flows, Transformers, LLMs, and Hybrid Models.",
      "Includes model evaluation frameworks across text, image, code, audio, 3D, and tabular generation.",
      "Features step-by-step PyTorch implementations for CycleGAN, VAE, DDPM Diffusion, and Transformer text generation.",
    ],
    link: "https://www.amazon.com/dp/B0DZBYDWW3",
    linkLabel: "View on Amazon",
  },
  {
    id: "security-policies-book",
    type: "Book",
    title: "Information Security Policies, Procedures & Standards",
    subtitle: "Practical Governance for Building, Maintaining, and Enforcing Controls",
    publisher: "Amazon",
    year: "2020",
    role: "Author",
    identifier: "ASIN B08LMPHPDQ",
    description:
      "A practitioner-focused reference drawn from hands-on security auditing experience, detailing how organizations build, maintain, and enforce effective security policies, procedures, and technical standards.",
    highlights: [
      "Translates governance frameworks into actionable organizational policies and operational procedures.",
      "Informed by network and system security auditing across enterprise and financial environments.",
    ],
    link: "https://www.amazon.com/dp/B08LMPHPDQ",
    linkLabel: "View on Amazon",
  },
  {
    id: "springer-chapter",
    type: "Academic Chapter",
    title: "Generative AI Academic Book Chapter",
    publisher: "Springer Nature",
    year: "2025",
    role: "Contributing Author",
    identifier: "DOI 10.1007/978-3-032-04056-5_10",
    description:
      "Peer-reviewed academic chapter contribution published by Springer Nature, examining applied Generative AI concepts, system perspectives, and emerging industry applications.",
    highlights: [
      "Peer-reviewed academic publication indexed with Springer Nature.",
      "Bridges theoretical AI models with practical real-world system adoption.",
    ],
    link: "https://link.springer.com/chapter/10.1007/978-3-032-04056-5_10",
    linkLabel: "View on Springer",
  },
  {
    id: "msc-thesis",
    type: "MSc Thesis",
    title:
      "Ensemble-Based DDoS Attack Detection Model for Software-Defined Networks by Utilizing Flow Based Features",
    publisher: "Addis Ababa University · Department of Computer Science",
    year: "July 2024",
    role: "MSc Researcher (Grade: Very Good)",
    description:
      "Master of Science thesis investigating machine learning ensemble methods over flow-based network telemetry to detect Distributed Denial-of-Service (DDoS) attacks in Software-Defined Networking (SDN) control and data planes.",
    highlights: [
      "Awarded MSc in Computer Science (Networking and Security) on July 4, 2024.",
      "Combined flow-level feature engineering with ensemble classification to improve detection resilience in SDN environments.",
    ],
  },
];
