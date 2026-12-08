import type { Publication } from "@/types";

/**
 * Complete publication record transcribed from Dr. Dutta's résumé.
 * Statuses preserve the distinction between published, accepted,
 * conditionally accepted, revision-submitted, and communicated works.
 */
export const publications: Publication[] = [
  // ── Journal Articles (9) ─────────────────────────────────────────────
  {
    id: "j1",
    href: "/publications/j1",
    title:
      "Traffic congestion management using attention based federated hybrid deep learning model in vehicle-to-everything (V2X) systems",
    authors: "A. Nandi, S. Banerjee, A. K. Das, et al.",
    type: "journal",
    venue: "Neural Computing and Applications",
    year: 2026,
    status: "published",
    volume: "vol. 38, p. 634",
    doi: "10.1007/s00521-026-12338-y",
    publisher: "Springer",
  },
  {
    id: "j2",
    href: "/publications/j2",
    title: "Opinion dynamics based on cognitive biases in social networks",
    authors: "S. Dutta, S. Das, and S. Chakraborty",
    type: "journal",
    venue: "Multimedia Tools and Applications",
    year: 2025,
    status: "revision-submitted",
  },
  {
    id: "j3",
    href: "/publications/j3",
    title:
      "UniCon-LSGDM: A uniform consensus framework with community detection and weighted similarity for large-scale group decision-making",
    authors: "S. Dutta, P. Ghosh, M. Kule, and S. Chakraborty",
    type: "journal",
    venue: "Sadhana Journal",
    year: 2025,
    status: "accepted",
  },
  {
    id: "j4",
    href: "/publications/j4",
    title:
      "Extraction and analysis of women-centric social network measures in multilingual novels",
    authors: "S. Dutta, M. Kule, and S. Chakraborty",
    type: "journal",
    venue: "Procedia",
    year: 2025,
    status: "accepted",
  },
  {
    id: "j5",
    href: "/publications/j5",
    title: "Finding COVID-19 hotspots in India using complex networks",
    authors: "S. K. Mitra, S. Dutta, M. Kule, and S. Chakraborty",
    type: "journal",
    venue: "Procedia",
    year: 2025,
    status: "accepted",
  },
  {
    id: "j6",
    href: "/publications/j6",
    title:
      "Explainable hybrid recurrent models for stock price prediction: Integrating attention for transparency",
    authors: "A. Nandi, A. Ghosh, A. K. Das, and S. Dutta",
    type: "journal",
    venue: "Computational Economics",
    year: 2025,
    status: "accepted",
  },
  {
    id: "j7",
    href: "/publications/j7",
    title:
      "Large-scale group decision making using social network analysis: A systematic review and a critical analysis",
    authors: "S. Dutta, M. Kule, and S. Chakraborty",
    type: "journal",
    venue: "SN Computer Science",
    year: 2024,
    status: "communicated",
  },
  {
    id: "j8",
    href: "/publications/j8",
    title:
      "A new approach of influential node detection in social networks for real-world applications",
    authors: "S. Dutta, S. Chakraborty",
    type: "journal",
    venue: "Social Network Analysis and Mining",
    year: 2024,
    status: "published",
  },
  {
    id: "j9",
    href: "/publications/j9",
    title:
      "A comprehensive study on the recognition and analysis of handwritten documents",
    authors: "P. K. Samanta, S. Dutta, and S. Biswas",
    type: "journal",
    venue: "Multimedia Tools and Applications",
    year: 2024,
    status: "communicated",
  },

  // ── Conference Proceedings (23) ───────────────────────────────────────
  {
    id: "c1",
    href: "/publications/c1",
    title:
      "Zero-lag invisibility: A deep learning framework for instantaneous human removal in live video",
    authors: "T. Bagchi, A. Nandi, S. Dutta, A. K. Das, U. Ghosh, and A. Ghosh",
    type: "conference",
    venue:
      "2026 International Conference on Emerging Systems and Intelligent Computing (ESIC 2026)",
    year: 2026,
    status: "published",
  },
  {
    id: "c2",
    href: "/publications/c2",
    title:
      "Integrating spatial diffusion and influence maximization for marine biodiversity monitoring",
    authors:
      "S. Dutta, D. Nandi, Abeer Lal Acharya, H. Kumar, A. K. Das, and U. Ghosh",
    type: "conference",
    venue:
      "2026 International Conference on Emerging Systems and Intelligent Computing (ESIC 2026)",
    year: 2026,
    status: "published",
  },
  {
    id: "c3",
    href: "/publications/c3",
    title:
      "An efficient deep learning approach for real-time weapon detection in static images based on YOLOv8",
    authors: "U. Ghosh, S. Dutta, A. K. Das, and S. Mandal",
    type: "conference",
    venue:
      "Proceedings of the 2026 IEEE Madhya Pradesh Section Conference (MPCON)",
    year: 2026,
    status: "published",
    publisher: "IEEE",
    paperId: "1571233182",
  },
  {
    id: "c4",
    href: "/publications/c4",
    title:
      "Capsule-driven spatial reasoning and trigonometric feature encoding for interpretable mammographic cancer diagnosis",
    authors:
      "A. Nandi, B. R. Chaudhuri, P. Ghosh, M. Chowdhury, D. Poddar, and S. Dutta",
    type: "conference",
    venue:
      "8th International Conference on Emerging Smart Computing Informatics 2026 (ESCI 2026)",
    year: 2026,
    status: "published",
  },
  {
    id: "c5",
    href: "/publications/c5",
    title:
      "Design and analysis of an ESP8266-based Wi-Fi deauthentication attack platform",
    authors: "R. Samanta, S. Sengupta, S. Dutta, and S. Roy",
    type: "conference",
    venue:
      "Intelligent Systems and Emerging Technologies: Interdisciplinary Advances in AI, Engineering, and Computational Modeling",
    year: 2026,
    status: "conditionally-accepted",
    publisher: "Nova Science Publishers",
  },
  {
    id: "c6",
    href: "/publications/c6",
    title:
      "Enhancing e-commerce sales prediction: Overcoming data and complexity challenges with LSTM models",
    authors: "R. Samanta, S. Sengupta, S. Dutta, and S. Roy",
    type: "conference",
    venue: "Intelligent Systems",
    year: 2026,
    status: "published",
    publisher: "CRC Press",
    pages: "pp. 1–13",
    doi: "10.1201/9781003540298",
    isbn: "978-1032776500",
  },
  {
    id: "c7",
    href: "/publications/c7",
    title:
      "Optimizing healthcare solutions: Exploratory data analysis and feature engineering for early detection of Alzheimer's disease using machine learning",
    authors: "F. Abrar, A. Nandi, and S. Dutta",
    type: "conference",
    venue: "Intelligent Electrical Systems & Industrial Automation (IESIA)",
    year: 2025,
    status: "published",
  },
  {
    id: "c8",
    href: "/publications/c8",
    title:
      "Multimodal deepfake detection: A scalable AI pipeline combining audio-visual analysis",
    authors:
      "D. Bhattacharya, I. Dutta Sangita Mondal, D. Ghosh, A. K. Das, and S. Bhattacharyya",
    type: "conference",
    venue:
      "IEEE INDICON 2025 — Regenerative Artificial Intelligence: Advancing AI for Industrial, Societal, and Environmental Impact",
    year: 2025,
    status: "published",
  },
  {
    id: "c9",
    href: "/publications/c9",
    title:
      "TeaCureNet: A lightweight deep learning framework for automated tea leaf disease detection and treatment recommendation",
    authors: "T. Bose, D. Srivastava, A. Nandi, A. Ghosh, A. K. Das, and D. Sangita",
    type: "conference",
    venue:
      "IEEE International Conference on Artificial Intelligence for Computing, Astronomy, and Renewable Energy, 2025 (AICARE 2025), IEEE Kolkata Section",
    year: 2025,
    status: "published",
  },
  {
    id: "c10",
    href: "/publications/c10",
    title:
      "Decoding digital war discourse: Sentiment, propaganda, and opinion in India-Pakistan YouTube comments",
    authors:
      "S. Dutta, S. Pan, A. Nandi, A. K. Das, A. L. Nandi, and A. Ghosh",
    type: "conference",
    venue:
      "6th International Conference on Frontiers in Computing and Systems, 2025 (COMSYS 2025)",
    year: 2025,
    status: "published",
  },
  {
    id: "c11",
    href: "/publications/c11",
    title:
      "Tracking the tides of toxicity: Temporal shifts in public emotion and discourse during the COVID-19 crisis",
    authors: "U. Ghosh, D. Sangita, M. Indrajit, A. Nandi, and A. K. Das",
    type: "conference",
    venue:
      "IEEE International Conference on Advances in Computing Research on Science Engineering and Technology (ACROSET 2025), IEEE MP Section, IEEE Gwalior",
    year: 2025,
    status: "published",
  },
  {
    id: "c12",
    href: "/publications/c12",
    title:
      "Combating cognitive decline in type 2 diabetes: A predictive framework using SAMME-based ensembles and explainable AI",
    authors: "A. Nandi, I. Agarwal, K. Bhardwaj, D. Sangita, N. Kundu, and D. Basu",
    type: "conference",
    venue:
      "6th International Conference on Frontiers in Computing and Systems, 2025 (COMSYS 2025)",
    year: 2025,
    status: "published",
  },
  {
    id: "c13",
    href: "/publications/c13",
    title:
      "From FastText to GPT-4o and DeepSeek: Architecture-aware benchmarking for multimodal and scientific reasoning",
    authors: "A. Nandi, S. Banerjee, P. Ghosh, S. Dutta, and S. Mandal",
    type: "conference",
    venue:
      "Proceedings of the International Conference on Smart Computing, Communication and Applications (ICSCCA 2025)",
    year: 2025,
    status: "accepted",
    publisher: "Taylor & Francis",
  },
  {
    id: "c14",
    href: "/publications/c14",
    title:
      "Knowledge-guided nested deep learning framework for explainable embryo viability assessment in assisted reproductive technologies",
    authors: "A. Nandi, S. Banerjee, A. Giri, Y. K. Giri, S. Dutta, and A. Ghosh",
    type: "conference",
    venue: "Proceedings of the IEEE SILCON 2025 Conference",
    year: 2025,
    status: "published",
    publisher: "IEEE",
    doi: "10.1109/SILCON.2025.11327048",
  },
  {
    id: "c15",
    href: "/publications/c15",
    title:
      "Revolutionizing e-commerce using MiST and AI-driven cloud networking frameworks",
    authors: "A. Nandi, U. Ghosh, S. Mandal, S. Dutta, A. K. Das, and A. Ghosh",
    type: "conference",
    venue:
      "Micro Intelligent System Technology for Adaptive Firewall Defense Using Reinforcement Learning",
    year: 2025,
    status: "published",
  },
  {
    id: "c16",
    href: "/publications/c16",
    title:
      "Siamese-based deep architecture for face verification and gender detection in adverse weather condition",
    authors: "A. Nandi, T. Mukherjee, P. Dey, Y. Sharma, S. Dutta, and A. K. Das",
    type: "conference",
    venue:
      "IEEE INDICON 2025 — Regenerative Artificial Intelligence: Advancing AI for Industrial, Societal, and Environmental Impact",
    year: 2025,
    status: "published",
  },
  {
    id: "c17",
    href: "/publications/c17",
    title:
      "Social media, polarization, and the erosion of informed voting: The impact of echo chambers on democracy",
    authors: "S. Pan, S. Dutta, S. Samanta, S. Paul, and S. Ghosh",
    type: "conference",
    venue:
      "2025 International Conference on Intelligent and Cloud Computing (ICoICC)",
    year: 2025,
    status: "published",
    pages: "pp. 1–6",
    doi: "10.1109/ICoICC64033.2025.11051364",
  },
  {
    id: "c18",
    href: "/publications/c18",
    title:
      "A novel two-phase social network-based consensus mechanism: Opinion dynamics for large-scale group decision-making",
    authors: "S. Dutta, S. Chakraborty, and M. Kule",
    type: "conference",
    venue: "TENCON 2024 — IEEE Region 10 Conference (TENCON)",
    year: 2024,
    status: "published",
    pages: "pp. 1256–1259",
    doi: "10.1109/TENCON61640.2024.10902812",
  },
  {
    id: "c19",
    href: "/publications/c19",
    title:
      "DForged-Net: Discrimination among original, forged, and AI-generated handwritings",
    authors: "P. K. Samanta, S. Biswas, S. Dutta, and A. Garai",
    type: "conference",
    venue: "TENCON 2024 — IEEE Region 10 Conference (TENCON)",
    year: 2024,
    status: "published",
    pages: "pp. 1825–1828",
    doi: "10.1109/TENCON61640.2024.10902900",
  },
  {
    id: "c20",
    href: "/publications/c20",
    title: "Influence of opinion formation on polarization in social networks",
    authors: "S. Das, S. Dutta, S. Chakraborty, and S. Biswas",
    type: "conference",
    venue:
      "2023 14th International Conference on Computing Communication and Networking Technologies (ICCCNT)",
    year: 2023,
    status: "published",
    pages: "pp. 1–7",
    doi: "10.1109/ICCCNT56998.2023.10307862",
  },
  {
    id: "c21",
    href: "/publications/c21",
    title:
      "A heuristic approach to identify influential node in complex social networks",
    authors: "S. Dutta and S. Chakraborty",
    type: "conference",
    venue:
      "2023 14th International Conference on Computing Communication and Networking Technologies (ICCCNT)",
    year: 2023,
    status: "published",
    pages: "pp. 1–6",
    doi: "10.1109/ICCCNT56998.2023.10308157",
  },
  {
    id: "c22",
    href: "/publications/c22",
    title: "Stance classification on FIFA World Cup using Twitter data",
    authors: "A. Asrar, S. Das, and S. Dutta",
    type: "conference",
    venue:
      "International Conference on Computational Intelligence in Pattern Recognition",
    year: 2022,
    status: "published",
    publisher: "Springer",
    pages: "pp. 209–219",
  },
  {
    id: "c23",
    href: "/publications/c23",
    title:
      "A supervised learning algorithm for disease prediction using complex network and machine learning",
    authors: "S. Dutta, N. Singh, S. Das, and S. Chakraborty",
    type: "conference",
    venue:
      "International Conference on Computational Intelligence in Pattern Recognition",
    year: 2022,
    status: "published",
    publisher: "Springer",
    pages: "pp. 453–464",
  },

  // ── Books and Chapters (2) ────────────────────────────────────────────
  {
    id: "b1",
    href: "/publications/b1",
    title:
      "Micro intelligent system technology for adaptive firewall defense using reinforcement learning",
    authors: "A. Nandi, U. Ghosh, S. Mandal, S. Dutta, A. K. Das, and A. Ghosh",
    type: "chapter",
    venue: "Revolutionizing E-Commerce",
    year: 2025,
    status: "accepted",
    publisher: "Bentham Science Publishers",
  },
  {
    id: "b2",
    href: "/publications/b2",
    title:
      "From black-box to glass-box: Explainable semantic segmentation of coronary arteries in low-contrast angiograms using hybrid-loss U-Net++ and Grad-CAM attribution",
    authors: "A. Nandi, A. Singh, A. Shrestha, A. Ghosh, S. Dutta, and S. Mandal",
    type: "chapter",
    venue: "Intelligent Systems and Technologies",
    year: 2025,
    status: "accepted",
    publisher: "Nova Science Publishers",
  },
];

// ── Helpers ───────────────────────────────────────────────────────────────

export const publicationsByType = {
  journal:    publications.filter((p) => p.type === "journal"),
  conference: publications.filter((p) => p.type === "conference"),
  chapter:    publications.filter((p) => p.type === "chapter"),
};

export const publicationYears = Array.from(
  new Set(publications.map((p) => p.year)),
).sort((a, b) => b - a);

export function getPublication(id: string): Publication | undefined {
  return publications.find((p) => p.id === id);
}

export function doiUrl(doi: string): string {
  return `https://doi.org/${doi}`;
}
