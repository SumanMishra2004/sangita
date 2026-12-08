import type { ResearchArea } from "@/types";

export const researchAreas: ResearchArea[] = [
  {
    slug: "social-network-analysis",
    href: "/research/social-network-analysis",
    title: "Social Network Analysis",
    summary:
      "Structural and behavioural analysis of real-world social networks, including influential node detection and community-aware methods.",
    description:
      "This area covers structural and behavioural analysis of dynamic real-world social networks. Dr. Dutta's work includes influential node detection for real-world applications, community detection, and complex-network modelling of social systems. Her doctoral thesis, "Influence Aware Analysis of Dynamic Real-World Social Networks: From Behavioural Modelling to Large Scale Group Decision Making", is grounded in this area.",
    icon: "network",
  },
  {
    slug: "influence-aware-modelling",
    href: "/research/influence-aware-modelling",
    title: "Influence-Aware Modelling",
    summary:
      "Modelling how influence spreads and concentrates in social systems, from behavioural signals to decision processes.",
    description:
      "Influence-aware analysis studies how influence forms, spreads, and can be measured in social systems. Related work includes influence maximization for marine biodiversity monitoring and heuristic identification of influential nodes in complex social networks.",
    icon: "share-2",
  },
  {
    slug: "opinion-dynamics",
    href: "/research/opinion-dynamics",
    title: "Opinion Dynamics and Cognitive Biases",
    summary:
      "How opinions form, evolve, and polarize in social networks under cognitive biases and echo-chamber effects.",
    description:
      "This research direction examines opinion formation and polarization in social networks, including the role of cognitive biases and echo chambers. Representative work includes opinion dynamics based on cognitive biases in social networks and studies of echo chambers' impact on informed voting.",
    icon: "message-square",
  },
  {
    slug: "large-scale-group-decision-making",
    href: "/research/large-scale-group-decision-making",
    title: "Large-Scale Group Decision-Making",
    summary:
      "Consensus mechanisms and decision frameworks for large groups, supported by social network analysis.",
    description:
      "Large-scale group decision-making (LSGDM) extends classical group decision theory to large, structured groups. Dr. Dutta's contributions include the UniCon-LSGDM uniform consensus framework with community detection and weighted similarity, a two-phase social network-based consensus mechanism using opinion dynamics, and a systematic review of LSGDM using social network analysis.",
    icon: "scale",
  },
  {
    slug: "artificial-intelligence-and-machine-learning",
    href: "/research/artificial-intelligence-and-machine-learning",
    title: "Artificial Intelligence and Machine Learning",
    summary:
      "Applied machine learning across healthcare, education, and networked systems, with attention to practical deployment.",
    description:
      "This area spans applied AI and machine learning across domains, including early detection of Alzheimer's disease, disease prediction using complex networks and machine learning, and predictive maintenance. Work also covers e-commerce sales prediction with LSTM models.",
    icon: "cpu",
  },
  {
    slug: "deep-learning",
    href: "/research/deep-learning",
    title: "Deep Learning",
    summary:
      "Deep architectures for computer vision, sequence modelling, and multimodal detection tasks.",
    description:
      "Deep learning research includes hybrid recurrent models for stock price prediction with integrated attention for transparency, YOLOv8-based weapon detection in static images, capsule-driven spatial reasoning for mammographic cancer diagnosis, and Siamese architectures for face verification in adverse conditions.",
    icon: "layers",
  },
  {
    slug: "natural-language-processing",
    href: "/research/natural-language-processing",
    title: "Natural Language Processing",
    summary:
      "Text and discourse analysis: sentiment, stance, propaganda, and toxicity in social media.",
    description:
      "NLP work addresses sentiment, propaganda, and opinion in India-Pakistan YouTube comments, stance classification on FIFA World Cup Twitter data, temporal shifts in public emotion and discourse during the COVID-19 crisis, and real-time email phishing detection using NLP and metadata analysis.",
    icon: "message-square",
  },
  {
    slug: "explainable-ai",
    href: "/research/explainable-ai",
    title: "Explainable AI",
    summary:
      "Transparency and interpretability for machine learning models, from attention-based explanations to glass-box pipelines.",
    description:
      "Explainable AI research focuses on making model decisions interpretable. Representative work includes explainable hybrid recurrent models for stock price prediction, knowledge-guided nested deep learning for explainable embryo viability assessment, explainable semantic segmentation of coronary arteries using Grad-CAM attribution, and explainable AI-based dysarthria prediction.",
    icon: "eye",
  },
  {
    slug: "computer-vision",
    href: "/research/computer-vision",
    title: "Computer Vision",
    summary:
      "Visual understanding for medical imaging, document analysis, and real-time detection systems.",
    description:
      "Computer vision contributions include automated tea leaf disease detection, interpretable mammographic cancer diagnosis, recognition and analysis of handwritten documents, discrimination among original, forged, and AI-generated handwritings, and instantaneous human removal in live video.",
    icon: "scan-eye",
  },
  {
    slug: "complex-networks",
    href: "/research/complex-networks",
    title: "Complex Networks",
    summary:
      "Network science methods applied to epidemiology, infrastructure, and social systems.",
    description:
      "Complex network science underpins much of the research programme, from finding COVID-19 hotspots in India using complex networks to disease prediction using complex network and machine learning and Wi-Fi vulnerability analysis.",
    icon: "network",
  },
];

export function getResearchArea(slug: string): ResearchArea | undefined {
  return researchAreas.find((a) => a.slug === slug);
}
