import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  as?: "h1" | "h2" | "h3";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  as: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow ? <p className="label-eyebrow mb-3">{eyebrow}</p> : null}
      <Tag
        className={cn(
          "text-2xl md:text-3xl",
          Tag === "h1" && "text-3xl md:text-4xl",
        )}
      >
        {title}
      </Tag>
      {description ? (
        <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}
