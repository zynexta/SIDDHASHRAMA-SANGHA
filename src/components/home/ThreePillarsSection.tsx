"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { homeContent } from "@/data/site-content";
import { Container } from "@/components/shared/Container";

export function ThreePillarsSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sand/70 via-ivory to-sand/60 py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Aligned Editorial Heading */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3"
          >
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-7 bg-gold" aria-hidden="true" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                Our Mission & Work
              </p>
            </div>

            <h2 className="mt-3 font-serif text-[clamp(1.85rem,3vw,2.65rem)] font-bold leading-[1.12] text-forest">
              Three Pillars of Traditional Knowledge
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-charcoal/80">
              Through classical pharmaceutical preparation, structured education,
              and contemplative discipline, Siddhashrama Sangha preserves living
              Siddha traditions.
            </p>

            <div className="mt-6 hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-dark lg:flex">
              <span>01</span>
              <span className="h-[1px] w-6 bg-gold/60" aria-hidden="true" />
              <span>02</span>
              <span className="h-[1px] w-6 bg-gold/60" aria-hidden="true" />
              <span>03</span>
            </div>
          </motion.div>

          {/* Right Column: 3 Wider Full-Bleed Image Cards with Hover Reveal */}
          <div className="grid gap-5 sm:grid-cols-3 lg:col-span-9 lg:gap-6">
            {homeContent.threeAreas.map((area, idx) => (
              <motion.article
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className="group relative h-[360px] overflow-hidden rounded-xl border-2 border-white bg-forest-dark shadow-[0_14px_36px_rgba(5,45,27,0.16)] ring-1 ring-forest/15 transition-all duration-500 hover:border-white hover:ring-gold/60 hover:shadow-[0_22px_48px_rgba(5,45,27,0.26)] sm:h-[390px] lg:h-[420px]"
              >
                {/* Background Image */}
                <Image
                  src={area.image}
                  alt={area.alt}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 24vw"
                />

                {/* Base & Hover Gradient Overlay */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-forest-dark/95 via-forest-dark/45 to-forest-dark/15 transition-opacity duration-500 group-hover:opacity-0"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest-dark/90 to-forest-dark/65 opacity-0 backdrop-blur-[2px] transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100"
                  aria-hidden="true"
                />

                {/* Top Bar: Index Pill & Corner Arrow */}
                <div className="absolute left-4 right-4 top-4 z-10 flex items-center justify-between">
                  <span className="rounded-full border border-gold/40 bg-forest-dark/80 px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.18em] text-gold backdrop-blur-sm">
                    0{idx + 1}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/25 bg-forest-dark/50 text-ivory/85 backdrop-blur-sm transition-all duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-forest-dark">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                {/* Bottom Content: Title always visible; details + Explore reveal on hover (desktop) */}
                <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end p-5">
                  <span
                    className="mb-2.5 h-[2px] w-8 bg-gold transition-all duration-500 group-hover:w-14"
                    aria-hidden="true"
                  />

                  <h3 className="font-serif text-xl font-bold leading-snug text-ivory transition-transform duration-500">
                    {area.title}
                  </h3>

                  {/* Smooth CSS Grid-Row Reveal on Desktop Hover/Focus, always visible on Mobile */}
                  <div className="grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:grid-rows-[0fr] lg:opacity-0 lg:group-hover:grid-rows-[1fr] lg:group-hover:opacity-100 lg:group-focus-within:grid-rows-[1fr] lg:group-focus-within:opacity-100">
                    <div className="overflow-hidden">
                      <p className="mt-2.5 text-xs leading-relaxed text-ivory/85">
                        {area.description}
                      </p>
                      <div className="mt-4 pt-1">
                        <Link
                          href={area.href}
                          className="inline-flex items-center gap-2 rounded-md border border-white bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-forest-dark transition-colors hover:border-gold hover:bg-gold"
                        >
                          <span>Explore</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
