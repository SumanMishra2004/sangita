import Link from "next/link";
import { Mail } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/constants";
import { LinkedInIcon } from "@/components/shared/LinkedInIcon";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border bg-surface">
      <div className="page-shell py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <p
              style={{ fontFamily: "var(--font-baskerville)", letterSpacing: "-0.02em" }}
              className="text-[1.1rem] font-bold text-deep-navy"
            >
              {siteConfig.name}
            </p>
            <p className="mt-1 text-[0.82rem] text-muted">
              Associate Professor, {siteConfig.institution.short}
            </p>
            <p className="mt-1 text-[0.82rem] text-muted">
              {siteConfig.institution.department}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <p className="eyebrow mb-4">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.88rem] text-steel transition-colors hover:text-navy"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow mb-4">Contact</p>
            <ul className="space-y-2.5 text-[0.88rem]">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 text-steel transition-colors hover:text-navy"
                >
                  <Mail className="size-3.5 shrink-0" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-steel transition-colors hover:text-navy"
                >
                  <LinkedInIcon className="size-3.5 shrink-0" />
                  {siteConfig.linkedin.label}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.cvPath}
                  download
                  className="text-steel transition-colors hover:text-navy"
                >
                  Download CV ↓
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-grid pt-6 text-[0.78rem] text-muted md:flex-row">
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          <p>{siteConfig.institution.name}</p>
        </div>
      </div>
    </footer>
  );
}
