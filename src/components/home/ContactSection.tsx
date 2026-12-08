"use client";

import Link from "next/link";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { siteConfig } from "@/lib/constants";
import { NetworkGraph } from "@/components/scientific/NetworkGraph";
import { LinkedInIcon } from "@/components/shared/LinkedInIcon";

export function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="w-full dark-section">
      <div className="relative overflow-hidden">
        {/* Background network */}
        <div className="pointer-events-none absolute inset-0 opacity-30">
          <NetworkGraph animated={false} opacity={0.35} />
        </div>

        <div className="page-shell relative z-10 py-24 lg:py-32">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[55fr_45fr]">
            {/* Left */}
            <div>
              <motion.p
                className="mb-5 text-[0.68rem] uppercase tracking-[0.2em]"
                style={{ fontFamily: "var(--font-plex-mono)", color: "#a77b43", opacity: 0.9 }}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 0.9 } : {}}
                transition={{ duration: 0.5 }}
              >
                Let&apos;s Connect
              </motion.p>
              <motion.h2
                className="section-heading text-[#f0f4f8]"
                initial={{ opacity: 0, y: 16 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                Let&apos;s connect through research,
                <br />
                collaboration, and ideas.
              </motion.h2>
              <motion.p
                className="mt-7 max-w-[52ch] text-[1rem] leading-relaxed"
                style={{ color: "#9bb0c2" }}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.22 }}
              >
                For academic collaborations, research discussions, student
                mentorship, and professional enquiries, I welcome opportunities
                to connect with fellow researchers, educators, and institutions.
              </motion.p>
              <motion.div
                className="mt-8"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.32 }}
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-bronze px-6 py-3 text-[0.9rem] font-medium text-white transition-opacity hover:opacity-85"
                >
                  Get in Touch
                  <ArrowRight className="size-4" />
                </Link>
              </motion.div>
            </div>

            {/* Right — contact details */}
            <motion.div
              className="flex flex-col justify-center space-y-6"
              initial={{ opacity: 0, x: 12 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.25 }}
            >
              {[
                {
                  icon: <Mail className="size-4 shrink-0" style={{ color: "#a77b43" }} />,
                  href: `mailto:${siteConfig.email}`,
                  label: siteConfig.email,
                },
                {
                  icon: <Phone className="size-4 shrink-0" style={{ color: "#a77b43" }} />,
                  href: `tel:${siteConfig.phone}`,
                  label: siteConfig.phoneDisplay,
                },
                {
                  icon: <MapPin className="size-4 shrink-0" style={{ color: "#a77b43" }} />,
                  href: undefined,
                  label: siteConfig.institution.name,
                },
                {
                  icon: <LinkedInIcon className="size-4 shrink-0" style={{ color: "#a77b43" } as React.CSSProperties} />,
                  href: siteConfig.linkedin.url,
                  label: `LinkedIn — ${siteConfig.linkedin.label}`,
                  external: true,
                },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-4 border-b border-white/10 pb-5">
                  {item.icon}
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="text-[0.95rem] transition-opacity hover:opacity-70"
                      style={{ color: "#dce8f0" }}
                    >
                      {item.label}
                    </a>
                  ) : (
                    <p className="text-[0.95rem]" style={{ color: "#dce8f0" }}>
                      {item.label}
                    </p>
                  )}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
