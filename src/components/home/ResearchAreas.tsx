import Link from "next/link";
import {
  Network,
  Share2,
  MessageSquare,
  Scale,
  Cpu,
  Layers,
  Eye,
  ScanEye,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { researchAreas } from "@/data/research";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  network: Network,
  users: Network,
  brain: Cpu,
  scale: Scale,
  cpu: Cpu,
  layers: Layers,
  "message-square": MessageSquare,
  eye: Eye,
  "scan-eye": ScanEye,
  "share-2": Share2,
};

export function ResearchAreas({ compact = false }: { compact?: boolean }) {
  return (
    <section className="border-b border-border">
      <div className="container-page py-14 md:py-20">
        <SectionHeading
          eyebrow="Research Interests"
          title="Research areas"
          description="Ten interconnected areas spanning network science, decision theory, and applied machine learning."
        />

        <ul className="mt-10 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {researchAreas.map((area, i) => {
            const Icon = iconMap[area.icon] ?? Network;
            return (
              <li key={area.slug} className="bg-surface">
                <Link
                  href={`/research/${area.slug}`}
                  className="group flex h-full flex-col gap-3 px-6 py-7 transition-colors hover:bg-muted-background focus-visible:bg-muted-background"
                >
                  <span className="text-xs font-medium tracking-wider text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <Icon
                    aria-hidden="true"
                    className="size-6 text-primary"
                    strokeWidth={1.5}
                  />
                  <h3 className="font-sans text-[0.95rem] font-semibold text-primary-dark group-hover:text-primary">
                    {area.title}
                  </h3>
                  <p
                    className={cn(
                      "text-sm leading-relaxed text-muted",
                      compact && "line-clamp-2",
                    )}
                  >
                    {area.summary}
                  </p>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
