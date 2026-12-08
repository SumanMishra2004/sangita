"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, FileDown } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex size-10 items-center justify-center text-primary"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      <div
        id="mobile-navigation"
        className={cn(
          "fixed inset-x-0 top-[61px] z-40 border-b border-border bg-white lg:hidden",
          open ? "block" : "hidden",
        )}
      >
        <nav aria-label="Mobile">
          <ul className="container-page flex flex-col divide-y divide-border">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block py-3 text-[0.95rem]",
                      active
                        ? "font-semibold text-primary"
                        : "text-foreground",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <a
                href={siteConfig.cvPath}
                download
                className="mt-3 mb-4 inline-flex h-10 items-center gap-2 border border-primary px-4 text-sm font-medium text-primary"
              >
                <FileDown className="size-4" />
                Download CV
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
}
