export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "fullstack-core",
    title: "Full Stack Engineering",
    subtitle: "Production backends, relational & document databases, and modern web frontends",
    items: [
      "NestJS",
      "Express.js",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "SQLite",
      "SQL Server",
      "Strapi",
      "React.js",
      "Next.js",
      "Astro",
      "TypeScript",
      "GraphQL & REST APIs",
      "Firebase",
      "Tailwind CSS & Material UI",
    ],
  },
  {
    id: "cloud-vps",
    title: "Cloud, AWS, Azure & VPS",
    subtitle: "Production infrastructure, zero-downtime deployments & cost optimization",
    items: [
      "AWS (EC2, S3, CloudFront)",
      "Azure App Service & Blob",
      "Azure Networking & Load Balancers",
      "VPS Hardening (Ubuntu / Linux)",
      "Nginx Reverse Proxy & SSL",
      "PM2, Docker & CI/CD",
      "Vercel & Edge Hosting",
    ],
  },
  {
    id: "desktop-mobile",
    title: "Desktop, Mobile & POS Systems",
    subtitle: "Cross-platform native feel, offline sync & hardware-ready billing",
    items: [
      "Desktop Apps (Electron / Native)",
      "React Native (iOS & Android)",
      "POS & Thermal Receipt Printing",
      "Barcode & QR Scanning",
      "Offline-First Sync Architecture",
      "Google Pay & Apple Pay",
      "Firebase Push Notifications",
    ],
  },
  {
    id: "ai-engineering",
    title: "AI & Prompt Engineering",
    subtitle: "LLM orchestration, structured prompting & intelligent automation",
    items: [
      "AI Prompt Engineering",
      "OpenAI API",
      "LLM Workflow Automation",
      "Context & System Prompt Design",
      "AI-Powered Product Features",
      "Intelligent Data Extraction",
    ],
  },
];
