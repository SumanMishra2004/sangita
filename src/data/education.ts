import type { EducationEntry, TimelineEvent } from "@/types";

export const education: EducationEntry[] = [
  {
    period: "2019–2026",
    degree: "Ph.D.",
    institution:
      "Indian Institute of Engineering Science and Technology, Shibpur",
    detail:
      "Thesis: Influence Aware Analysis of Dynamic Real-World Social Networks: From Behavioural Modelling to Large Scale Group Decision Making",
  },
  {
    period: "2017–2019",
    degree: "M.Tech. Computer Science",
    institution:
      "Indian Institute of Engineering Science and Technology, Shibpur",
    detail: "Percentage: 73.33",
  },
  {
    period: "2012–2016",
    degree: "B.Tech. Computer Science",
    institution: "Maulana Abul Kalam Azad University of Technology (MAKAUT)",
    detail: "GPA: 8.23",
  },
];

export const academicTimeline: TimelineEvent[] = [
  {
    period: "2019–2026",
    title: "Ph.D., IIEST Shibpur",
    place: "Indian Institute of Engineering Science and Technology, Shibpur",
    items: [
      "Thesis: Influence Aware Analysis of Dynamic Real-World Social Networks: From Behavioural Modelling to Large Scale Group Decision Making",
    ],
  },
  {
    period: "2017–2019",
    title: "M.Tech. Computer Science, IIEST Shibpur",
    place: "Indian Institute of Engineering Science and Technology, Shibpur",
  },
  {
    period: "2012–2016",
    title: "B.Tech. Computer Science",
    place: "Maulana Abul Kalam Azad University of Technology (MAKAUT)",
  },
];

export const academicHighlights = [
  { value: "Ph.D.", label: "IIEST Shibpur" },
  { value: "M.Tech.", label: "IIEST Shibpur" },
  { value: "B.Tech.", label: "MAKAUT" },
  { value: "594", label: "GATE Score (2017)" },
] as const;
