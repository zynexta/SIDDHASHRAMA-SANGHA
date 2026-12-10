"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Building2, Landmark, MapPin } from "lucide-react";
import { homeContent } from "@/data/site-content";
import { Container } from "@/components/shared/Container";

export function AcademySection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sand/65 via-sand/45 to-ivory py-20 sm:py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-2xl border border-forest/20 bg-white p-8 shadow-[0_18px_50px_rgba(5,45,27,0.08)] ring-1 ring-inset ring-forest/5 sm:p-12 lg:p-14"
        >
          {/* Subtle Top Gold Accent Bar */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-gold/70 to-transparent"
            aria-hidden="true"
          />

          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Column: Institutional Introduction */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="h-[1px] w-7 bg-gold" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  {homeContent.academyPreview.eyebrow}
                </p>
                <span className="inline-flex items-center gap-1 rounded-full border border-forest/15 bg-ivory px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-forest">
                  <MapPin
                    className="h-3 w-3 text-gold-dark"
                    aria-hidden="true"
                  />
                  Thrissur, Kerala
                </span>
              </div>

              <h2 className="mt-3 font-serif text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-[1.12] text-forest">
                {homeContent.academyPreview.heading}
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-charcoal/80 sm:text-base">
                {homeContent.academyPreview.description}
              </p>

              <div className="mt-8">
                <Link
                  href={homeContent.academyPreview.cta.href}
                  className="group/btn inline-flex items-center gap-2.5 rounded-md border border-forest bg-forest px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory shadow-sm transition-colors hover:border-gold hover:bg-gold hover:text-forest-dark"
                >
                  <span>{homeContent.academyPreview.cta.label}</span>
                  <ArrowRight
                    className="h-4 w-4 text-gold transition-all duration-200 group-hover/btn:translate-x-1 group-hover/btn:text-forest-dark"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* Right Column: Clean Complementary Institutions Visual Bridge */}
            <div className="relative lg:col-span-5">
              {/* Subtle Animated Emblem Crest */}
              <div className="mb-6 flex items-center justify-center lg:justify-start">
                <div className="relative flex h-16 w-16 items-center justify-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 60,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-0 rounded-full border border-dashed border-gold/50"
                    aria-hidden="true"
                  />
                  <div className="relative h-12 w-12 overflow-hidden rounded-full bg-ivory p-1 shadow-sm">
                    <Image
                      src="/images/brand/logo.png"
                      alt="Siddhashrama Sangha & Academy emblem"
                      fill
                      className="object-contain p-1"
                      sizes="48px"
                    />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                    Two Complementary Institutions
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-charcoal/75">
                    Lineage Preservation & Institutional Research
                  </p>
                </div>
              </div>

              <div className="relative space-y-3.5">
                {/* Connecting Vertical Gold Line */}
                <div
                  className="pointer-events-none absolute bottom-8 left-6 top-8 w-px bg-gradient-to-b from-gold/60 via-forest/25 to-gold/60"
                  aria-hidden="true"
                />

                <motion.div
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: 0.12 }}
                  whileHover={{ x: 3 }}
                  className="relative flex items-start gap-4 rounded-xl border border-forest/20 bg-ivory/75 p-4 transition-colors duration-300 hover:border-forest/50 hover:bg-ivory"
                >
                  <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-forest text-gold">
                    <Landmark className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-serif text-base font-bold text-forest">
                      Siddhashrama Sangha
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-charcoal/75">
                      Traditional Siddha knowledge, rare medicine preparation,
                      alchemical heritage, and yogic disciplines.
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: 0.24 }}
                  whileHover={{ x: 3 }}
                  className="relative flex items-start gap-4 rounded-xl border border-forest/20 bg-ivory/75 p-4 transition-colors duration-300 hover:border-forest/50 hover:bg-ivory"
                >
                  <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-white text-forest">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-serif text-base font-bold text-forest">
                      Academy of Alchemists Foundation
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-charcoal/75">
                      Siddha studies & research, professional education & CME,
                      knowledge exchange, and community initiatives.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

