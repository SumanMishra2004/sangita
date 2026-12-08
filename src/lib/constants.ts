export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://sangita-dutta.vercel.app";

export const siteConfig = {
  name: "Dr. Sangita Dutta",
  title: "Dr. Sangita Dutta | Associate Professor & Researcher | UEM Kolkata",
  description:
    "Academic portfolio of Dr. Sangita Dutta, Associate Professor at UEM Kolkata — research in social network analysis, artificial intelligence, machine learning, publications, teaching, and academic contributions.",
  url: SITE_URL,
  email: "duttasangita72@gmail.com",
  phone: "+918609564408",
  phoneDisplay: "+91 86095 64408",
  linkedin: {
    label: "Sangita Dutta",
    url: "https://www.linkedin.com/in/sangita-dutta",
  },
  institution: {
    name: "University of Engineering & Management, Kolkata",
    short: "UEM Kolkata",
    department: "Department of Computer Science & Engineering",
  },
  roleLine: "Associate Professor | UEM Kolkata",
  cvPath: "/documents/resume.pdf",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/research", label: "Research" },
  { href: "/publications", label: "Publications" },
  { href: "/teaching", label: "Teaching" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
] as const;
