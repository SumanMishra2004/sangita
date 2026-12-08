"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileDown } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { MobileNavigation } from "./MobileNavigation";

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white">
      <div className="container-page flex h-[60px] items-center justify-between lg:h-[76px]">
        <Link
          href="/"
          className="group flex flex-col leading-tight"
          aria-label="Dr. Sangita Dutta — home"
        >
          <span className="font-serif text-[1.05rem] font-bold text-primary-dark lg:text-lg">
            {siteConfig.name}
          </span>
          <span className="hidden text-[0.7rem] tracking-wide text-muted sm:block">
            {siteConfig.roleLine}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative py-1 text-sm transition-colors",
                      active
                        ? "font-semibold text-primary"
                        : "text-foreground hover:text-primary",
                    )}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-0 -bottom-[3px] h-px bg-primary transition-opacity",
                        active ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
          <a
            href={siteConfig.cvPath}
            download
            className="inline-flex h-9 items-center gap-2 border border-primary px-3.5 text-sm font-medium text-primary transition-colors hover:bg-secondary"
          >
            <FileDown className="size-4" />
            CV
          </a>
        </nav>

        <MobileNavigation />
      </div>
    </header>
  );
}
