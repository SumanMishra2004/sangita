import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { publications, doiUrl } from "@/data/publications";

/** A small, honest selection of published works with DOIs on record. */
const featuredIds = ["j1", "j8", "c18", "c21"];

export function FeaturedPublications() {
  const featured = featuredIds
    .map((id) => publications.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="border-b border-border">
      <div className="container-page py-14 md:py-20">
        <SectionHeading
          eyebrow="Selected Publications"
          title="Featured research outputs"
          description="A selection of published journal articles and conference papers. The complete record — including accepted, revised, and communicated works — is available on the publications page."
        />

        <ol className="mt-10 divide-y divide-border border-t border-border">
          {featured.map((p, i) => (
            <li key={p.id} className="py-6 first:pt-8">
              <div className="flex gap-5">
                <span className="font-serif text-lg font-bold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-sans text-[0.95rem] font-semibold leading-snug text-primary-dark">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{p.authors}</p>
                  <p className="mt-1 text-sm text-muted">
                    <span className="italic">{p.venue}</span>, {p.year}.
                    {p.volume ? ` ${p.volume}.` : ""}
                  </p>
                  {p.doi ? (
                    <a
                      href={doiUrl(p.doi)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-primary underline-offset-4 hover:underline"
                    >
                      DOI: {p.doi}
                      <ExternalLink className="size-3.5" />
                    </a>
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <Link
          href="/publications"
          className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          Browse all publications
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
