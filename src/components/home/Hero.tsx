import Image from "next/image";
import Link from "next/link";
import { Mail, FileDown } from "lucide-react";
import { LinkedInIcon } from "@/components/shared/LinkedInIcon";
import { profile } from "@/data/profile";
import { siteConfig } from "@/lib/constants";
import { FadeIn } from "@/components/shared/FadeIn";

export function Hero() {
  return (
    <section className="border-b border-border">
      <div className="container-page grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
        <FadeIn>
          <p className="label-eyebrow">{profile.introLabel}</p>
          <h1 className="mt-4 whitespace-nowrap text-[1.65rem] leading-[1.15] sm:text-3xl md:text-[3.25rem]">
            Dr. Sangita Dutta
          </h1>
          <p className="mt-5 text-[0.82rem] leading-relaxed text-foreground sm:text-[0.95rem]">
            {profile.designation}
            <br />
            {profile.department}
            <br />
            {profile.institution}
          </p>
          <p className="mt-6 max-w-xl text-[0.82rem] leading-relaxed text-muted sm:text-[0.95rem]">
            {profile.intro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/publications"
              className="inline-flex h-10 items-center bg-primary px-5 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
            >
              Explore Research
            </Link>
            <Link
              href="/publications"
              className="inline-flex h-10 items-center border border-primary px-5 text-sm font-medium text-primary transition-colors hover:bg-secondary"
            >
              View Publications
            </Link>
            <a
              href={siteConfig.cvPath}
              download
              className="inline-flex h-10 items-center gap-2 px-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              <FileDown className="size-4" />
              Download CV
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-6 text-sm">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 text-muted transition-colors hover:text-primary"
            >
              <Mail className="size-4" />
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-muted transition-colors hover:text-primary"
            >
              <LinkedInIcon />
              {siteConfig.linkedin.label}
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <figure className="mx-auto w-full max-w-sm">
            <div className="border border-border bg-surface p-2">
              <Image
                src={profile.photo}
                alt={profile.photoAlt}
                width={800}
                height={1000}
                priority
                className="h-auto w-full object-cover"
                sizes="(min-width: 1024px) 20rem, 90vw"
              />
            </div>
            <figcaption className="mt-4 text-center text-sm text-muted">
              {profile.designation}
              <br />
              UEM Kolkata, India
            </figcaption>
          </figure>
        </FadeIn>
      </div>
    </section>
  );
}
