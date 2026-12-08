interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <div className="w-full border-b border-border">
      <div className="page-shell py-16 lg:py-20">
        <p className="eyebrow-bronze mb-4">{eyebrow}</p>
        <h1 className="section-heading max-w-[22ch]">{title}</h1>
        {description && (
          <p className="mt-5 max-w-[58ch] text-[1rem] leading-relaxed text-steel">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
