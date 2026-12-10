"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ScrollText, ShieldCheck, Sparkles } from "lucide-react";
import { homeContent } from "@/data/site-content";
import { Container } from "@/components/shared/Container";

const HIGHLIGHTS = [
  { label: "Rasavata Vidyas", icon: Sparkles },
  { label: "Classical Literature", icon: ScrollText },
  { label: "Supervised Study", icon: ShieldCheck },
];

const ARCHIVE_ITEMS = [
  {
    id: "01",
    label: "SACRED PALM-LEAF TEXTS",
    image: "/images/heritage/alchemy-palm-leaf.jpg",
    alt: "Ancient Siddha palm-leaf manuscripts, brass stylus, and oil lamp",
  },
  {
    id: "02",
    label: "HERBAL ALCHEMY & BOTANICALS",
    image: "/images/heritage/alchemy-botanicals.jpg",
    alt: "Stone mortar and pestle with fresh medicinal herbs and turmeric",
  },
  {
    id: "03",
    label: "HISTORICAL PREPARATIONS",
    image: "/images/heritage/alchemy-preparations.jpg",
    alt: "Traditional brass and earthen vessels with classical preparation",
  },
];

export function AlchemySection() {
  return (
    <section className="relative overflow-hidden bg-forest-dark py-20 text-ivory sm:py-24 lg:py-28">
      {/* Full-Bleed Heritage Background Image + Lighter Readability Overlays */}
      <Image
        src="/images/heritage/alchemy-bg.webp"
        alt="Ancient stone sanctuary surrounded by lush forest and morning light"
        fill
        className="object-cover object-center opacity-85"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-forest-dark/80 via-forest/55 to-forest-dark/45"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-forest-dark/35 via-transparent to-forest-dark/45"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Content */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3"
            >
              <span className="h-[1px] w-8 bg-gold" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
                {homeContent.alchemyPreview.eyebrow}
              </p>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-[1.12] text-ivory"
            >
              {homeContent.alchemyPreview.heading}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-5 max-w-xl text-sm leading-relaxed text-ivory/85 sm:text-base"
            >
              {homeContent.alchemyPreview.description}
            </motion.p>

            {/* Study Highlights (Dark Green Glassmorphism Pills) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: 0.24,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3"
            >
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 rounded-lg border border-white/15 bg-white/[0.05] px-3.5 py-3 backdrop-blur-sm transition-colors duration-300 hover:border-gold/45 hover:bg-white/[0.08]"
                  >
                    <Icon
                      className="h-4 w-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-semibold tracking-wide text-ivory/95">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: 0.32,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-9"
            >
              <Link
                href={homeContent.alchemyPreview.cta.href}
                className="group/btn inline-flex items-center gap-2.5 rounded-md border border-white bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest-dark shadow-lg transition-colors hover:border-gold hover:bg-gold"
              >
                <span>{homeContent.alchemyPreview.cta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Arched Collage */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto h-[440px] max-w-[540px] sm:h-[490px]">
              {/* 1. Center Large Arch Frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 18 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="group absolute left-[18%] top-[6%] z-10 h-[350px] w-[56%] overflow-hidden rounded-t-[170px] rounded-b-[28px] border-2 border-white/50 bg-forest-dark shadow-[0_26px_65px_rgba(0,0,0,0.5)] transition-all duration-300 hover:border-white/85 sm:h-[395px]"
              >
                <Image
                  src={ARCHIVE_ITEMS[0].image}
                  alt={ARCHIVE_ITEMS[0].alt}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 1024px) 60vw, 28vw"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-forest-dark/90 via-forest-dark/15 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-5 left-2 right-2 z-30 flex justify-center sm:left-[24%] sm:right-3">
                  <span className="inline-block whitespace-nowrap rounded-full border border-white/25 bg-forest-dark/45 px-2.5 py-1 text-[7px] font-semibold uppercase tracking-[0.1em] text-ivory shadow-[0_8px_24px_rgba(0,0,0,0.3)] backdrop-blur-md sm:px-3 sm:text-[9px] sm:tracking-[0.12em]">
                    {ARCHIVE_ITEMS[0].label}
                  </span>
                </div>
              </motion.div>

              {/* 2. Top-Right Overlapping Capsule Arch */}
              <motion.div
                initial={{ opacity: 0, x: 20, y: -12 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.65,
                  delay: 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="group absolute right-0 top-0 z-20 h-[250px] w-[36%] overflow-hidden rounded-t-[110px] rounded-b-[22px] border-2 border-white/50 bg-forest-dark shadow-[0_22px_50px_rgba(0,0,0,0.5)] transition-all duration-300 hover:border-white/85 sm:h-[285px]"
              >
                <Image
                  src={ARCHIVE_ITEMS[1].image}
                  alt={ARCHIVE_ITEMS[1].alt}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 1024px) 38vw, 18vw"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-forest-dark/95 via-forest-dark/25 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-6 left-1 right-1 flex justify-center">
                  <span className="inline-block rounded-full border border-white/25 bg-forest-dark/45 px-2 py-1 text-center text-[6.5px] font-semibold uppercase leading-tight tracking-[0.04em] text-ivory shadow-[0_8px_24px_rgba(0,0,0,0.3)] backdrop-blur-md sm:whitespace-nowrap sm:px-2.5 sm:text-[8px] sm:tracking-[0.06em]">
                    {ARCHIVE_ITEMS[1].label}
                  </span>
                </div>
              </motion.div>

              {/* 3. Bottom-Left Overlapping Capsule Arch (Matches 2nd Card Shape) */}
              <motion.div
                initial={{ opacity: 0, x: -20, y: 16 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.65,
                  delay: 0.24,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -4 }}
                className="group absolute bottom-0 left-0 z-20 h-[250px] w-[36%] overflow-hidden rounded-full border-2 border-white/50 bg-forest-dark shadow-[0_22px_50px_rgba(0,0,0,0.55)] transition-all duration-300 hover:border-white/85 sm:h-[285px]"
              >
                <Image
                  src={ARCHIVE_ITEMS[2].image}
                  alt={ARCHIVE_ITEMS[2].alt}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 1024px) 38vw, 18vw"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-forest-dark/95 via-forest-dark/25 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-6 left-1 right-1 flex justify-center">
                  <span className="inline-block rounded-full border border-white/25 bg-forest-dark/45 px-2 py-1 text-center text-[6.5px] font-semibold uppercase leading-tight tracking-[0.05em] text-ivory shadow-[0_8px_24px_rgba(0,0,0,0.3)] backdrop-blur-md sm:whitespace-nowrap sm:px-2.5 sm:text-[8px] sm:tracking-[0.08em]">
                    {ARCHIVE_ITEMS[2].label}
                  </span>
                </div>
              </motion.div>

              {/* Floating Glassmorphism Badge: Top-Left */}
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.32 }}
                className="absolute left-[2%] top-[20%] z-30 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory shadow-[0_8px_32px_rgba(0,0,0,0.28)] backdrop-blur-md"
              >
                The Heritage Archive
              </motion.div>

              {/* Floating Glassmorphism Badge: Bottom-Right */}
              <motion.div
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.38 }}
                className="absolute bottom-[1%] right-[1%] z-30 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory shadow-[0_8px_32px_rgba(0,0,0,0.28)] backdrop-blur-md"
              >
                Authentic Practices
              </motion.div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
