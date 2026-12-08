import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/constants";
import { FadeIn } from "@/components/shared/FadeIn";

export function ContactCTA() {
  return (
    <section className="bg-secondary">
      <div className="container-page py-14 md:py-20">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <p className="label-eyebrow">Get in touch</p>
            <h2 className="mt-3 text-2xl md:text-3xl">
              For academic collaborations, research discussions, and student
              guidance
            </h2>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-muted">
              Reach out by email at{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="link-academic"
              >
                {siteConfig.email}
              </a>{" "}
              or through the contact page.
            </p>
            <Link
              href="/contact"
              className="mt-7 inline-flex h-10 items-center gap-2 bg-primary px-6 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
            >
              Let’s Connect
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
