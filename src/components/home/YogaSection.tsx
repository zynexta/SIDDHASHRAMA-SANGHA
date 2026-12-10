"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { homeContent } from "@/data/site-content";
import { Container } from "@/components/shared/Container";

const PILLARS = [
  "Silence & Contemplation",
  "Systematic Practice",
  "Traditional Orientation",
];

export function YogaSection() {
  return (
    <section className="relative overflow-hidden bg-ivory py-16 sm:py-24">
      {/* Subtle Top-Right Palm Shadow Silhouette */}
      <svg
        viewBox="0 0 400 300"
        className="pointer-events-none absolute -right-10 -top-6 h-72 w-96 text-forest/[0.045]"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M390 10 C320 30, 260 75, 210 140 C250 105, 310 70, 385 50 Z" />
        <path d="M395 45 C315 70, 245 118, 185 185 C235 145, 305 108, 390 88 Z" />
        <path d="M398 90 C310 118, 235 168, 175 235 C232 195, 305 155, 395 135 Z" />
        <path d="M395 145 C318 168, 250 212, 195 270 C250 235, 315 202, 395 188 Z" />
      </svg>

      {/* Outer Editorial Hairline Frame */}
      <div
        className="pointer-events-none absolute inset-4 hidden border border-gold/25 sm:inset-6 lg:block"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Arched Terrace Image + Overlapping Inset Card */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-[490px] pb-10 pr-4 sm:pr-8">
              {/* Delicate Bottom-Left Gold Leaf Flourish */}
              <svg
                viewBox="0 0 140 140"
                className="pointer-events-none -bottom-2 -left-6 absolute z-20 h-28 w-28 text-gold-dark/55"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M25 115 C45 85, 70 65, 110 55 M48 88 C38 68, 36 52, 42 36 M72 72 C62 54, 62 38, 68 24 M60 82 C78 86, 92 92, 106 102"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                />
              </svg>

              {/* Main Arched Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 18 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="group relative aspect-[4/4.2] w-full overflow-hidden rounded-t-[240px] rounded-b-2xl border border-gold/50 bg-sand shadow-[0_20px_50px_rgba(5,45,27,0.1)]"
              >
                <Image
                  src="/images/yoga/yoga-heritage.jpg"
                  alt="Peaceful meditation space overlooking misty Kerala hills"
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
              </motion.div>

              {/* Floating Frosted Label Pill (Top-Right of Arch) */}
              <motion.div
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: 0.18 }}
                className="absolute right-0 top-[20%] z-30 flex items-center gap-3 rounded-xl border border-gold/25 bg-white/90 px-4 py-2.5 shadow-[0_12px_32px_rgba(5,45,27,0.12)] backdrop-blur-md"
              >
                <span className="font-serif text-lg font-medium italic text-gold-dark">
                  01
                </span>
                <span className="h-6 w-px bg-gold/30" aria-hidden="true" />
                <div className="leading-tight">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-forest">
                    Meditation Terrace
                  </span>
                  <span className="mt-0.5 block text-[9px] font-medium uppercase tracking-[0.12em] text-muted">
                    Western Ghats, India
                  </span>
                </div>
              </motion.div>

              {/* Overlapping Bottom-Right Inset Meditation Card */}
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65, delay: 0.25 }}
                whileHover={{ y: -4 }}
                className="group absolute bottom-0 right-0 z-20 aspect-[4/4.6] w-[38%] overflow-hidden rounded-2xl border-4 border-ivory bg-sand shadow-[0_20px_45px_rgba(5,45,27,0.2)] ring-1 ring-gold/35"
              >
                <Image
                  src="/images/yoga/yoga-meditation-inset.jpg"
                  alt="Traditional meditation practice with brass lamp and singing bowl"
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 1024px) 40vw, 18vw"
                />
              </motion.div>
            </div>
          </div>

          {/* Right Column: Editorial Content */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55 }}
              className="flex items-center gap-3"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
                {homeContent.yogaPreview.eyebrow}
              </p>
              <span className="h-[1px] w-14 bg-gold/60" aria-hidden="true" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.12] text-forest"
            >
              {homeContent.yogaPreview.heading}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-5 max-w-xl text-sm leading-relaxed text-charcoal/85 sm:text-base"
            >
              {homeContent.yogaPreview.description}
            </motion.p>

            {/* Three Pillar Pills */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-6 flex flex-wrap gap-2.5"
            >
              {PILLARS.map((label) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gold/30 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-forest shadow-sm"
                >
                  <Sparkles
                    className="h-3 w-3 text-gold-dark"
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </span>
              ))}
            </motion.div>

            {/* Pill CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-8"
            >
              <Link
                href={homeContent.yogaPreview.cta.href}
                className="group/btn inline-flex items-center gap-2.5 rounded-md border border-forest bg-forest px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory shadow-sm transition-colors hover:border-gold hover:bg-gold hover:text-forest-dark"
              >
                <span>{homeContent.yogaPreview.cta.label}</span>
                <ArrowRight
                  className="h-4 w-4 text-gold transition-all duration-200 group-hover/btn:translate-x-1 group-hover/btn:text-forest-dark"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}

