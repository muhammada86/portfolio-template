export type ProjectCategory =
  | "SaaS & POS"
  | "Web & Cloud"
  | "Mobile & AI"
  | "Desktop Apps";

export interface ProjectItem {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  category: ProjectCategory;
  featured?: boolean;
  role: string;
  year: string;
  accent: string;
  image?: string;
  description: string;
  highlights: string[];
  tools: string[];
  demo?: string;
  code?: string;
}

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "SaaS & POS",
  "Desktop Apps",
  "Web & Cloud",
  "Mobile & AI",
];

export const projectsData: ProjectItem[] = [
  {
    id: 1,
    slug: "kadenio-pos",
    name: "Kadenio POS",
    tagline: "Specialized POS, Workshop Management & CRM Platform",
    category: "SaaS & POS",
    featured: true,
    role: "Founder & Lead Architect — Encipherer Technologies",
    year: "2025",
    accent: "#6366F1",
    description:
      "Built under Encipherer Technologies, Kadenio POS is a purpose-built Point-of-Sale, workshop job management, and CRM platform engineered for modern retail and service shops. It unifies inventory tracking, workshop repair tickets, customer histories, invoicing, and real-time analytics in one high-speed workspace.",
    highlights: [
      "End-to-end POS checkout, thermal receipt printing & real-time stock sync",
      "Workshop service ticket lifecycle tracking & customer CRM profiles",
      "Role-based access control and multi-branch financial reporting",
    ],
    tools: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Tailwind CSS",
      "VPS",
      "Nginx",
      "PM2",
    ],
    demo: "https://kadenio.pos.encipherer.com",
  },
  {
    id: 2,
    slug: "printledger",
    name: "PrintLedger",
    tagline: "Print Job Costing, Material Inventory & Profit Ledger Platform",
    category: "SaaS & POS",
    featured: true,
    role: "Founder & Principal Engineer — Encipherer Technologies",
    year: "2025",
    accent: "#22D3EE",
    description:
      "PrintLedger (printledger.pk) is a dedicated business operations and financial ledger platform built for printing businesses and print farms. It tracks print jobs, material/filament consumption, machinery depreciation, client billing, and real-time profit margins with crystal-clear reporting.",
    highlights: [
      "Automated job costing with material, power, and machinery overhead calculation",
      "Client ledger management, invoicing, and payment status tracking",
      "High-availability cloud + VPS deployment with instant analytics dashboards",
    ],
    tools: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Tailwind CSS",
      "AWS",
      "VPS",
      "Nginx",
    ],
    demo: "https://printledger.pk",
  },
  {
    id: 3,
    slug: "cadensiq",
    name: "CadensIQ",
    tagline: "Intelligent Workflow, Analytics & Operations Suite",
    category: "Web & Cloud",
    featured: true,
    role: "Founder & Lead Architect — Encipherer Technologies",
    year: "2025",
    accent: "#A855F7",
    description:
      "CadensIQ is an Encipherer Technologies web platform engineered to streamline team cadence, smart automation, and operational visibility. Combining responsive cloud architecture with AI-assisted insights, it helps teams plan, execute, and measure recurring workflows effortlessly.",
    highlights: [
      "Modular multi-tenant cloud architecture with real-time state updates",
      "AI-assisted workflow summaries and structured prompt pipelines",
      "Deployed on hardened cloud/VPS infrastructure with automated SSL & CI/CD",
    ],
    tools: [
      "React.js",
      "TypeScript",
      "Node.js",
      "AI Prompt Engineering",
      "OpenAI API",
      "Tailwind CSS",
      "VPS",
      "Docker",
    ],
    demo: "https://cadensiq.encipherer.com",
  },
  {
    id: 4,
    slug: "wearbill-pos",
    name: "WearBill POS",
    tagline: "Apparel & Footwear Retail POS, Barcode & Inventory Suite",
    category: "SaaS & POS",
    featured: true,
    role: "Founder & Full Stack Architect — Encipherer Technologies",
    year: "2025",
    accent: "#10B981",
    description:
      "WearBill POS is a fast, retail-focused Point-of-Sale and billing platform tailored for clothing, footwear, and fashion boutiques. It handles size/color matrix variants, rapid barcode scanning, exchanges/returns, discount campaigns, and daily cash-drawer reconciliation.",
    highlights: [
      "Variant-aware apparel inventory (size, color, season, SKU & barcode labels)",
      "Lightning-fast keyboard & barcode scanner billing with thermal receipt output",
      "Daily profit/loss summaries, cashier shifts, and low-stock alerts",
    ],
    tools: [
      "React.js",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "Tailwind CSS",
      "Thermal Printing",
      "VPS",
    ],
  },
  {
    id: 5,
    slug: "leadscout-desktop",
    name: "LeadScout Desktop Application",
    tagline: "Cross-Platform Desktop Lead Discovery & Enrichment Engine",
    category: "Desktop Apps",
    featured: true,
    role: "Lead Desktop & Automation Engineer — Encipherer Technologies",
    year: "2025",
    accent: "#F59E0B",
    description:
      "LeadScout is a high-performance desktop application engineered for B2B sales teams and agencies to discover, filter, enrich, and export qualified business leads. Built with a responsive desktop shell and intelligent extraction pipelines, it turns hours of manual prospecting into minutes.",
    highlights: [
      "Multi-threaded local extraction engine with smart rate limiting & resume support",
      "AI-assisted lead qualification, deduplication, and structured CSV/Excel export",
      "Native desktop packaging with offline local database storage and license controls",
    ],
    tools: [
      "Electron",
      "TypeScript",
      "React.js",
      "Node.js",
      "SQLite",
      "AI Prompt Engineering",
      "Tailwind CSS",
    ],
  },
  {
    id: 6,
    slug: "encipherer-invoicing-desktop",
    name: "Encipherer Invoicing Desktop App",
    tagline: "Offline-First Desktop Billing, Ledger & Receipt Software",
    category: "Desktop Apps",
    role: "Founder & Desktop Architect — Encipherer Technologies",
    year: "2025",
    accent: "#38BDF8",
    description:
      "Encipherer Invoicing is a reliable offline-first desktop application designed for wholesalers, traders, and service businesses needing instant invoice generation, customer/supplier khata ledgers, PDF exports, and thermal/A4 printing without depending on constant internet connectivity.",
    highlights: [
      "100% offline-first SQLite architecture with optional encrypted cloud backup",
      "Customizable A4 & 80mm thermal invoice templates with instant PDF export",
      "Automated customer balance ledgers, partial payments, and tax/discount rules",
    ],
    tools: [
      "Electron",
      "React.js",
      "TypeScript",
      "SQLite",
      "Node.js",
      "PDF Generation",
      "Tailwind CSS",
    ],
  },
  {
    id: 7,
    slug: "scaneet",
    name: "Scaneet",
    tagline: "Live Restaurant POS — Order Entry, Kitchen Ticket & Billing",
    category: "SaaS & POS",
    featured: true,
    role: "Creator & Full Stack Architect",
    year: "2025",
    accent: "#B8A9F5",
    description:
      "Scaneet is a production restaurant Point-of-Sale system built to eliminate manual order errors and rush-hour bottlenecks. It connects front-desk order entry directly to kitchen tickets and final customer billing in one fast, dependable workflow running daily in a real restaurant.",
    highlights: [
      "Problem: Slow manual slips and disconnected kitchen handoffs caused order delays and billing mismatches during peak hours",
      "Built: Complete end-to-end POS handling table/counter orders, instant kitchen ticket routing, and receipt billing",
      "Live Today: Actively running daily inside a real restaurant, processing live orders from counter to kitchen to checkout",
    ],
    tools: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Thermal Printing",
      "VPS",
      "Nginx",
    ],
  },
  {
    id: 8,
    slug: "aeropigeons",
    name: "AeroPigeons",
    tagline: "Pigeon Racing, Pedigree & Loft Management Application",
    category: "Mobile & AI",
    role: "Full Stack & Mobile Developer",
    year: "2024",
    accent: "#06B6D4",
    description:
      "AeroPigeons is a specialized loft management and pigeon racing platform built for breeders and clubs. It tracks bird pedigrees, flight timings, race velocity calculations, health/vaccination logs, and loft analytics in a clean mobile and web experience.",
    highlights: [
      "Complete bird registry with lineage/pedigree trees and band-ID lookup",
      "Race clock tracking, distance/velocity calculation, and seasonal leaderboards",
      "Cloud media storage for bird profiles and real-time club notifications",
    ],
    tools: [
      "React Native",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase",
      "AWS S3",
      "TypeScript",
    ],
  },
  {
    id: 9,
    slug: "online-sahulat",
    name: "Online Sahulat",
    tagline: "SaaS Grocery POS + Hyperlocal E-Commerce Ecosystem",
    category: "SaaS & POS",
    role: "Full Stack Developer",
    year: "2024",
    accent: "#3B82F6",
    description:
      "Online Sahulat is a SaaS web and mobile ecosystem built for grocery stores and mini-marts. It bridges in-store POS operations with an online hyperlocal storefront—enabling store owners to manage inventory, CSV bulk uploads, sales reports, receipt printing, and nearby customer orders from a single panel.",
    highlights: [
      "Unified POS & e-commerce admin with CSV bulk product onboarding",
      "Nearby customer mobile ordering with Google Maps location integration",
      "Firebase Push Notifications for live order alerts and Firebase Storage for media",
    ],
    tools: [
      "React.js",
      "TypeScript",
      "Material-UI",
      "Tailwind CSS",
      "Express.js",
      "MongoDB",
      "Firebase Storage",
      "Firebase Push Notifications",
      "Google Maps API",
      "PM2",
      "JWT",
    ],
    demo: "https://onlinesahulat.pk",
  },
  {
    id: 10,
    slug: "q-up-health",
    name: "Q Up Health",
    tagline: "Frictionless Patient Check-In Integrated with 80+ EMRs",
    category: "Web & Cloud",
    role: "Full Stack Developer (Solo Full-Stack Ownership)",
    year: "2023",
    accent: "#14B8A6",
    description:
      "Managed both frontend and backend architecture single-handedly for Q Up Health—a healthcare check-in platform that lets patients check in from their mobile devices before or upon arrival. Seamlessly integrates with 80+ EMR systems including Epic and Cerner to cut wait times and administrative overhead.",
    highlights: [
      "Seamless interoperability with 80+ EMRs including Epic and Cerner",
      "High-availability Microsoft Azure deployment with Load Balancers & Azure Networking",
      "Reduced clinic administrative workload and patient lobby wait times",
    ],
    tools: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Express.js",
      "MongoDB",
      "Azure App Service",
      "Azure Blob",
      "Azure Networking",
      "Load Balancer",
      "Nginx",
      "Google Maps API",
    ],
    demo: "https://quphealth.com",
  },
  {
    id: 11,
    slug: "diet-analyzer",
    name: "Diet Analyzer",
    tagline: "AI-Powered Ingredient Scanner & Personalized Dietary Advisor",
    category: "Mobile & AI",
    role: "Full Stack Developer",
    year: "2024",
    accent: "#8B5CF6",
    description:
      "Diet Analyzer empowers shoppers to scan grocery products and instantly verify whether ingredients align with their dietary preferences and restrictions. Powered by React Native, Express.js, MongoDB, and the OpenAI API for personalized dietary recommendations.",
    highlights: [
      "Real-time product scanning with instant incompatible-ingredient alerts",
      "OpenAI API integration for tailored nutrition and dietary recommendations",
      "Hybrid AWS S3 & Azure cloud storage with Firebase Push Notifications",
    ],
    tools: [
      "React Native",
      "React",
      "TypeScript",
      "OpenAI API",
      "Express.js",
      "MongoDB",
      "AWS S3",
      "Azure App Service",
      "Azure Blob",
      "Firebase",
    ],
  },
  {
    id: 12,
    slug: "brands-vault",
    name: "Brands Vault",
    tagline: "Fashion Brand Discovery Mobile App (250+ Curated Brands)",
    category: "Mobile & AI",
    role: "Full Stack Developer",
    year: "2023",
    accent: "#F43F5E",
    description:
      "Brands Vault is a React Native mobile application aggregating 150+ clothing brands, 50+ shoe brands, 25+ watch brands, and 25+ eyewear brands in one sleek discovery experience. Includes Firebase Push Notifications for sales/promotions and automated media delivery.",
    highlights: [
      "Curated directory of 250+ fashion, footwear, watch, and eyewear brands",
      "Published on Google Play Store with automated Cronjob sync & Nginx/PM2 backend",
      "Firebase Push Notifications and Firebase Storage media pipeline",
    ],
    tools: [
      "React Native",
      "Express.js",
      "MongoDB",
      "Firebase",
      "Joi",
      "PM2",
      "Nginx",
      "Cronjob",
      "JWT",
    ],
    demo: "https://play.google.com/store/apps/details?id=com.brandsvault&hl=en",
  },
  {
    id: 13,
    slug: "keak-nft-mint-alert",
    name: "KEAK (NFT Mint Alert)",
    tagline: "Real-Time Ethereum Wallet & NFT Mint Tracking Interface",
    category: "Web & Cloud",
    role: "Frontend Developer",
    year: "2022",
    accent: "#6366F1",
    description:
      "Engineered the pixel-accurate frontend implementation from Figma for KEAK—a real-time Web3 monitoring platform allowing collectors to follow Ethereum wallets of interest and receive instant alerts when new NFTs are minted.",
    highlights: [
      "High-precision Figma-to-React implementation with TypeScript & Tailwind CSS",
      "Real-time Ethereum wallet tracking feed and alert configuration UI",
    ],
    tools: ["React", "TypeScript", "Tailwind CSS", "Material UI"],
  },
];
