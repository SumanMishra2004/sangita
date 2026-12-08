import type { ResearchProject } from "@/types";

export const researchProjects: ResearchProject[] = [
  {
    name: "AlzDetect",
    slug: "alzdetect",
    href: "/projects/alzdetect",
    description:
      "Real-Time EEG-Based Alzheimer's Disease Detection and Monitoring System.",
    category: "Healthcare AI · Signal Processing",
  },
  {
    name: "Next-Gen Anomaly Detection System",
    slug: "next-gen-anomaly-detection",
    href: "/projects/next-gen-anomaly-detection",
    description:
      "Revolutionizing Predictive Maintenance and Operational Efficiency.",
    category: "Machine Learning · Predictive Maintenance",
  },
  {
    name: "EDGE-GUARD",
    slug: "edge-guard",
    href: "/projects/edge-guard",
    description: "Real-Time Deepfake Detection using Edge Computing.",
    category: "Deep Learning · Edge Computing",
  },
  {
    name: "FameBot",
    slug: "famebot",
    href: "/projects/famebot",
    description: "AI-Powered Conversations with Legendary Figures.",
    category: "Conversational AI · Large Language Models",
  },
  {
    name: "PhishShield",
    slug: "phishshield",
    href: "/projects/phishshield",
    description:
      "Real-Time Email Phishing Detection Using NLP and Metadata Analysis.",
    category: "Natural Language Processing · Cybersecurity",
  },
  {
    name: "Wiscan",
    slug: "wiscan",
    href: "/projects/wiscan",
    description: "Analyze and Mitigate WiFi Vulnerabilities.",
    category: "Network Security · Wireless Systems",
  },
];

export function getProject(slug: string): ResearchProject | undefined {
  return researchProjects.find((p) => p.slug === slug);
}
