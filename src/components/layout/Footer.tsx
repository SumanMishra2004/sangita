import Link from "next/link";
import { Mail, FileDown } from "lucide-react";
import { LinkedInIcon } from "@/components/shared/LinkedInIcon";
import { navLinks, siteConfig } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-muted-background">
      <div className="container-page py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-serif text-lg font-bold text-primary-dark">
              {siteConfig.name}
            </p>
            <p className="mt-1 text-sm text-muted">
              Associate Professor, UEM Kolkata
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="label-eyebrow mb-4">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="label-eyebrow mb-4">Contact</p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 text-muted transition-colors hover:text-primary"
                >
                  <Mail className="size-4" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.linkedin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-muted transition-colors hover:text-primary"
                >
                  <LinkedInIcon />
                  {siteConfig.linkedin.label}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.cvPath}
                  download
                  className="inline-flex items-center gap-2 text-muted transition-colors hover:text-primary"
                >
                  <FileDown className="size-4" />
                  Download CV
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-border pt-6 text-xs text-muted md:flex-row">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>
            {siteConfig.institution.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
