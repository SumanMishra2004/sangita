import { cn } from "@/lib/utils";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  className,
}: PageHeaderProps) {
  return (
    <header
      className={cn("border-b border-border pb-10 pt-14 md:pt-20", className)}
    >
      <div className="container-page">
        <p className="label-eyebrow mb-3">{eyebrow}</p>
        <h1 className="text-3xl md:text-[2.5rem] md:leading-tight">{title}</h1>
        {description ? (
          <p className="mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-muted">
            {description}
          </p>
        ) : null}
      </div>
    </header>
  );
}
