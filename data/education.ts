export interface DegreeItem {
  degree: string;
  specialization?: string;
  institution: string;
  awarded: string;
  thesis?: {
    title: string;
    grade: string;
  };
}

export interface CertificationItem {
  name: string;
  issuer: string;
  date: string;
}

export interface RecognitionQuote {
  id: string;
  title: string;
  organization: string;
  attribution: string;
  date: string;
  quote: string;
  context: string;
}

export const degrees: DegreeItem[] = [
  {
    degree: "MSc in Computer Science",
    specialization: "Networking and Security",
    institution: "Addis Ababa University",
    awarded: "July 4, 2024",
    thesis: {
      title:
        "Ensemble-Based DDoS Attack Detection Model for Software-Defined Networks by Utilizing Flow Based Features",
      grade: "Very Good",
    },
  },
  {
    degree: "BSc in Electrical & Computer Engineering",
    specialization: "Computer Engineering",
    institution: "Hawassa University",
    awarded: "July 2, 2015",
  },
];

export const certifications: CertificationItem[] = [
  {
    name: "TOGAF® 9 Foundation",
    issuer: "The Open Group",
    date: "May 1, 2024",
  },
  {
    name: "Certified Network Security Specialist (CNSS)",
    issuer: "ICSI",
    date: "June 10, 2020",
  },
  {
    name: "Network Security Expert (NSE 1)",
    issuer: "NSE Institute",
    date: "May 18, 2020",
  },
];

export const recognitions: RecognitionQuote[] = [
  {
    id: "bunna-digital-banking",
    title: "Digital Banking Application — Certificate of Appreciation",
    organization: "Bunna Bank S.C.",
    attribution: "Mulugeta Alemayehu, CEO",
    date: "Bunna Bank S.C.",
    quote:
      "Your pivotal contribution to the successful development of the Bank's new Digital banking application. Your relentless effort and expertise have had a significant impact on the overall success of the project. We extend our heartfelt gratitude for your unwavering commitment and exceptional dedication.",
    context: "Executive appreciation for digital banking delivery and architecture.",
  },
  {
    id: "dashen-swift-recommendation",
    title: "SWIFT Security Compliance Assessment — Recommendation",
    organization: "Dashen Bank S.C.",
    attribution: "Tagel Mekonnen Degefu, Director, System Security Department",
    date: "December 27, 2021",
    quote:
      "This letter is issued in recognition of Mr. Ermias Tsegu Gizaw (Member of Information Network Security Agency (INSA)) for conducting SWIFT Customer Security Control Framework v2021 compliance assessment and attestation at Dashen Bank S.C. During the audit engagement, Mr. Ermias displayed high professionalism and ethical standards. I recommend him to conduct similar or related assignments.",
    context: "SWIFT CSCF v2021 independent security compliance assessment.",
  },
];
