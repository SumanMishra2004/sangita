import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Timeline } from "@/components/shared/Timeline";
import { academicTimeline } from "@/data/education";

export function AcademicJourney() {
  return (
    <section className="border-b border-border">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[0.9fr_1.1fr] md:py-20">
        <div>
          <SectionHeading
            eyebrow="Academic Journey"
            title="Education & milestones"
            description="A decade of academic formation at IIEST Shibpur and West Bengal University of Technology."
          />
          <Link
            href="/about"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            Full academic biography
            <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="md:pt-2">
          <Timeline events={academicTimeline} />
        </div>
      </div>
    </section>
  );
}
