"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { navLinks, siteConfig } from "@/lib/constants";
import { MobileNav } from "./MobileNav";

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white/95 backdrop-blur-sm">
      <div className="page-shell flex h-[74px] items-center justify-between gap-8">
        {/* Identity */}
        <Link
          href="/"
          className="flex shrink-0 flex-col leading-none"
          aria-label="Dr. Sangita Dutta — home"
        >
          <span
            style={{ fontFamily: "var(--font-baskerville)", letterSpacing: "-0.02em" }}
            className="text-[0.95rem] font-bold text-deep-navy leading-tight whitespace-nowrap sm:text-[1.1rem]"
          >
            Dr. Sangita Dutta
          </span>
          <span className="eyebrow mt-0.5 text-[0.62rem]">
            Associate Professor | UEM Kolkata
          </span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative py-1 text-[0.875rem] font-medium transition-colors duration-150",
                      active ? "text-navy" : "text-foreground/70 hover:text-navy",
                    )}
                  >
                    {link.label}
                    {active && (
                      <span
                        aria-hidden
                        className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-bronze"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <a
            href={siteConfig.cvPath}
            download
            className="flex items-center gap-1.5 text-[0.875rem] font-medium text-navy transition-opacity hover:opacity-70"
            aria-label="Download Curriculum Vitae"
          >
            Download CV
            <ArrowUpRight className="size-3.5" />
          </a>
        </nav>

        <MobileNav />
      </div>
    </header>
  );
}
