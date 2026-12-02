export interface ExperienceItem {
  id: string;
  title: string;
  company: string;
  period: string;
  summary: string;
}

export const experiencesData: ExperienceItem[] = [
  {
    id: "encipherer",
    title: "Founder & Principal Systems Architect",
    company: "Encipherer Technologies",
    period: "2024 – Present",
    summary:
      "Architected and shipped Scaneet, Kadenio POS, PrintLedger, CadensIQ, WearBill POS, LeadScout Desktop, and Encipherer Invoicing across AWS, Azure, VPS, and AI workflows.",
  },
  {
    id: "shahtez",
    title: "Senior Full Stack Developer",
    company: "Shahtez Software Solutions",
    period: "2022 – Present",
    summary:
      "Led teams to ship 10+ production systems, improved performance by 40%, maintained 99.9% uptime, and migrated legacy workloads to Microsoft Azure with 40% cost savings.",
  },
  {
    id: "dynamic-tech",
    title: "Full Stack Developer",
    company: "Dynamic Tech Group",
    period: "2020 – 2022",
    summary:
      "Delivered 5+ custom CMS and full-stack platforms, migrated legacy infrastructure to AWS, and cut cloud operating overhead by 30%.",
  },
  {
    id: "didit-dev",
    title: "React Native Developer",
    company: "Didit Dev",
    period: "Jul 2020 – Sep 2020",
    summary:
      "Revamped multilingual React Native mobile applications, lifting user retention by 35%.",
  },
  {
    id: "freelance",
    title: "Independent Full Stack Engineer",
    company: "Freelance & Client Builds",
    period: "2017 – 2020",
    summary:
      "Started commercial software engineering in 2017—delivering custom web apps, APIs, and business tools for clients while completing my Master in Computer Science (2018–2020).",
  },
];
