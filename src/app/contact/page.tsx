import type { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { LinkedInIcon } from "@/components/shared/LinkedInIcon";
import { siteConfig } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Dr. Sangita Dutta for academic collaborations, research discussions, student guidance, and professional enquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Contact"
        description="For academic collaborations, research discussions, student guidance, and professional enquiries, feel free to get in touch."
      />

      <div className="w-full border-b border-border">
        <div className="page-shell py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[45fr_55fr]">
            {/* Contact details */}
            <div>
              <h2 className="font-serif text-[1.3rem] font-bold text-deep-navy mb-8">
                Contact details
              </h2>
              <ul className="space-y-7">
                {[
                  {
                    icon: <Mail className="size-5 shrink-0 text-navy" />,
                    label: "Email",
                    content: (
                      <a href={`mailto:${siteConfig.email}`} className="link-inline">
                        {siteConfig.email}
                      </a>
                    ),
                  },
                  {
                    icon: <Phone className="size-5 shrink-0 text-navy" />,
                    label: "Phone",
                    content: (
                      <a href={`tel:${siteConfig.phone}`} className="link-inline">
                        {siteConfig.phoneDisplay}
                      </a>
                    ),
                  },
                  {
                    icon: <MapPin className="size-5 shrink-0 text-navy" />,
                    label: "Institution",
                    content: (
                      <address className="not-italic text-foreground/80">
                        {siteConfig.institution.name}
                        <br />
                        Kolkata, West Bengal, India
                      </address>
                    ),
                  },
                  {
                    icon: <LinkedInIcon className="size-5 shrink-0 text-navy" />,
                    label: "LinkedIn",
                    content: (
                      <a
                        href={siteConfig.linkedin.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-inline"
                      >
                        {siteConfig.linkedin.label}
                      </a>
                    ),
                  },
                ].map(({ icon, label, content }) => (
                  <li key={label} className="flex items-start gap-4">
                    <span className="mt-0.5">{icon}</span>
                    <div>
                      <p
                        style={{ fontFamily: "var(--font-plex-mono)" }}
                        className="text-[0.62rem] uppercase tracking-[0.14em] text-muted mb-1"
                      >
                        {label}
                      </p>
                      <div className="text-[0.95rem]">{content}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact form */}
            <div className="border-t border-grid pt-10 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
              <h2 className="font-serif text-[1.3rem] font-bold text-deep-navy mb-3">
                Send a message
              </h2>
              <p className="mb-7 text-[0.88rem] leading-relaxed text-muted">
                Submitting prepares your message for delivery through your email
                client. No data is stored on this website.
              </p>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
