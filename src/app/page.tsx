import { Hero } from "@/components/hero/Hero";
import { ResearchPhilosophy } from "@/components/home/ResearchPhilosophy";
import { ResearchDomains } from "@/components/home/ResearchDomains";
import { ProjectsShowcase } from "@/components/home/ProjectsShowcase";
import { PublicationsShowcase } from "@/components/home/PublicationsShowcase";
import { AcademicTimeline } from "@/components/home/AcademicTimeline";
import { TeachingSnapshot } from "@/components/home/TeachingSnapshot";
import { Recognition } from "@/components/home/Recognition";
import { ContactSection } from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ResearchPhilosophy />
      <ResearchDomains />
      <ProjectsShowcase />
      <PublicationsShowcase />
      <AcademicTimeline />
      <TeachingSnapshot />
      <Recognition />
      <ContactSection />
    </>
  );
}
