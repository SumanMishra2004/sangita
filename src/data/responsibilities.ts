import type { Responsibility, TimelineEvent } from "@/types";

export const responsibilities: Responsibility[] = [
  {
    role: "Publicity Chair, Organizing Committee",
    event: "Innovate 2025: World AI, Automation, and Technology Forum",
    place: "Davos, Switzerland",
    date: "April 16–18, 2025",
  },
  {
    role: "Member, Organizing Committee",
    event:
      "2nd International Conference on Recent Advances in Artificial Intelligence & Smart Applications (RAAISA) 2024",
    detail:
      "Organized by the Department of CSE, CSE (AI & ML), CSE (IoT, CS, BT).",
    date: "December 14–15, 2024",
  },
  {
    role: "Faculty Coordinator",
    event: "Study Abroad Programme",
    place: "Asian Institute of Technology, Thailand",
    date: "June 15–30, 2025",
  },
];

export const supervision: TimelineEvent[] = [
  {
    period: "July 2024 – Present",
    title: "Project Supervisor, IEDC Lab",
    place: "Dept. of CSE (IoT, CS & BT), UEM Kolkata",
    items: [
      "Supervising innovation and research projects in Artificial Intelligence, Natural Language Processing, Large Language Models, and Computer Vision.",
    ],
  },
];

export const institutionalContributions = [
  {
    title: "SATYAMEBA High-Performance Supercomputer",
    place: "UEM Kolkata",
    detail:
      "Contributed to the development of the first private university supercomputer in East India, including GPU cluster configuration and HPC optimization for AI and deep learning research.",
  },
  {
    title: "Student Mentorship — India AI Impact Summit 2026",
    place: "UEM Kolkata",
    detail:
      "Mentor of 1st and 2nd prize-winning teams at the India AI Impact Summit 2026. The student solutions included AGNISENA (early forest fire detection) and explainable AI-based dysarthria prediction.",
  },
];
