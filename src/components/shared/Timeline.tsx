import { cn } from "@/lib/utils";
import type { TimelineEvent } from "@/types";

interface TimelineProps {
  events: TimelineEvent[];
  className?: string;
}

export function Timeline({ events, className }: TimelineProps) {
  return (
    <ol className={cn("relative space-y-10 border-l border-border pl-6", className)}>
      {events.map((event) => (
        <li key={`${event.period}-${event.title}`} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[27px] top-1.5 size-1.5 rounded-full border border-primary bg-surface"
          />
          <p className="text-xs font-medium tracking-wide text-accent">
            {event.period}
          </p>
          <h3 className="mt-1 font-sans text-[0.95rem] font-semibold text-foreground">
            {event.title}
          </h3>
          {event.place ? (
            <p className="mt-0.5 text-sm text-muted">{event.place}</p>
          ) : null}
          {event.items?.length ? (
            <ul className="mt-2 space-y-1.5">
              {event.items.map((item) => (
                <li key={item} className="text-sm leading-relaxed text-muted">
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
