"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { homeContent } from "@/data/site-content";
import { Container } from "@/components/shared/Container";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const HIGHLIGHTS = [
  "Traditional Lineage",
  "Authentic Formulations",
  "Sacred Yogic Wisdom",
];

export function HeroSection() {
  return (
    <section className="relative flex min-h-[600px] items-center overflow-hidden bg-forest-dark pb-10 pt-[88px] sm:pb-14 sm:pt-28 lg:h-screen lg:min-h-[660px] lg:max-h-[820px] lg:pb-6 lg:pt-[74px]">
      {/* Deep Forest-Green Temple & Mortar Background Image */}
      <Image
        src="/images/hero/hero-forest-bg.jpg"
        alt=""
        fill
        priority
        aria-hidden="true"
        className="pointer-events-none select-none object-cover object-[78%_center] lg:object-center"
        sizes="100vw"
      />

      {/* Subtle Readability Veil (keeps sun rays, temple & mortar vivid) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(3,36,23,0.68) 0%, rgba(3,36,23,0.5) 48%, rgba(3,36,23,0.34) 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(3,36,23,0.48) 0%, rgba(3,36,23,0.18) 44%, rgba(3,36,23,0.06) 76%, rgba(3,36,23,0.16) 100%)",
        }}
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Serif Heading, Copy, CTAs & Highlights */}
          <div className="lg:col-span-6">
            <motion.div {...fadeUp(0.05)}>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-forest-dark/45 px-3.5 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-ivory shadow-[0_4px_16px_rgba(0,0,0,0.2)] backdrop-blur-sm sm:px-4 sm:text-[10px] sm:tracking-[0.2em]">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                <span>Traditional Siddha Knowledge</span>
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.14)}
              className="mt-4 font-editorial text-[clamp(2.3rem,9.2vw,4.15rem)] font-bold leading-[1.03] tracking-[-0.015em] text-ivory drop-shadow-[0_2px_16px_rgba(0,0,0,0.28)] sm:mt-5"
            >
              <span className="block">
                Preserving{" "}
                <em className="font-semibold italic text-gold">Ancient</em>
              </span>
              <span className="block">
                <em className="font-semibold italic text-gold">Wisdom.</em>
              </span>
              <span className="mt-0.5 block sm:mt-1">
                Transmitting{" "}
                <em className="font-semibold italic text-gold">Rare</em>
              </span>
              <span className="block">
                <em className="font-semibold italic text-gold">
                  Knowledge.
                </em>
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.22)}
              className="mt-4 max-w-[440px] text-[13.5px] leading-[1.6] text-ivory/85 sm:mt-5 sm:text-base sm:leading-[1.65]"
            >
              {homeContent.hero.description}
            </motion.p>

            <motion.div
              {...fadeUp(0.3)}
              className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5"
            >
              <Link
                href={homeContent.hero.primaryCta.href}
                className="group/p inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-white bg-white px-3 py-3 text-[10px] font-semibold uppercase tracking-[0.1em] text-forest shadow-[0_10px_28px_rgba(0,0,0,0.22)] transition-colors duration-200 hover:border-gold hover:bg-gold hover:text-forest-dark sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.16em]"
              >
                <span>Explore Medicines</span>
                <ArrowRight
                  className="h-3.5 w-3.5 shrink-0 text-forest transition-all duration-200 group-hover/p:translate-x-1 group-hover/p:text-forest-dark sm:h-4 sm:w-4"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href={homeContent.hero.secondaryCta.href}
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md border border-gold/55 bg-forest-dark/40 px-3 py-3 text-[10px] font-semibold uppercase tracking-[0.1em] text-ivory backdrop-blur-sm transition-colors duration-200 hover:border-ivory hover:bg-ivory hover:text-forest sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.16em]"
              >
                View Courses
              </Link>
            </motion.div>

            {/* Compact Highlights */}
            <motion.div
              {...fadeUp(0.38)}
              className="mt-5 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-[10px] font-medium text-ivory/80 sm:mt-6 sm:gap-x-5 sm:gap-y-2 sm:text-[11.5px]"
            >
              {HIGHLIGHTS.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <span className="h-1 w-1 rounded-full bg-gold sm:h-1.5 sm:w-1.5" />
                  <span>{item}</span>
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Perfectly Aligned 3-Card Composition */}
          <div className="relative lg:col-span-6">
            <div className="mx-auto w-full max-w-[540px]">
              {/* Top Row: Landscape Card + Portrait Arch Card */}
              <div className="grid grid-cols-12 items-end gap-3 sm:gap-5">
                {/* Card 1: Traditional Medicines (Landscape) */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.18,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="col-span-6"
                >
                  <Link
                    href="/medicines"
                    className="group relative block aspect-[4/3.1] w-full overflow-hidden rounded-2xl border border-gold/60 bg-forest-dark shadow-[0_16px_38px_rgba(5,45,27,0.16)] transition-all duration-300 hover:border-gold hover:shadow-[0_20px_44px_rgba(5,45,27,0.22)]"
                  >
                    <Image
                      src="/images/hero/hero-medicines-card.jpg"
                      alt="Traditional Siddha Medicines"
                      fill
                      priority
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      sizes="(max-width: 1024px) 46vw, 22vw"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-forest-dark/90 via-forest-dark/25 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-x-2.5 bottom-2.5 z-10 flex items-end justify-between gap-1.5 sm:inset-x-3.5 sm:bottom-3 sm:gap-2">
                      <div className="min-w-0">
                        <p className="font-sans text-[11px] font-bold leading-tight text-ivory sm:text-[13.5px]">
                          Traditional Medicines
                        </p>
                        <p className="mt-0.5 text-[9px] text-ivory/80 sm:text-[10.5px]">
                          46 Formulations
                        </p>
                      </div>
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-warm text-forest-dark shadow-sm transition-transform duration-200 group-hover:scale-110 sm:h-7 sm:w-7">
                        <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </motion.div>

                {/* Card 2: Siddha Alchemy (Portrait Arch) */}
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.24,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="col-span-6"
                >
                  <Link
                    href="/siddha-alchemy"
                    className="group relative block aspect-[4/4.65] w-full overflow-hidden rounded-t-[140px] rounded-b-2xl border border-gold/65 bg-forest-dark shadow-[0_18px_42px_rgba(5,45,27,0.18)] transition-all duration-300 hover:border-gold hover:shadow-[0_22px_48px_rgba(5,45,27,0.24)]"
                  >
                    <Image
                      src="/images/hero/hero-alchemy-card.jpg"
                      alt="Siddha Alchemy & Rare Knowledge"
                      fill
                      priority
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      sizes="(max-width: 1024px) 46vw, 22vw"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-forest-dark/90 via-forest-dark/20 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="absolute inset-x-2.5 bottom-2.5 z-10 flex items-end justify-between gap-1.5 sm:inset-x-3.5 sm:bottom-3 sm:gap-2">
                      <div className="min-w-0">
                        <p className="font-sans text-[11px] font-bold leading-tight text-ivory sm:text-[13.5px]">
                          Siddha Alchemy
                        </p>
                        <p className="mt-0.5 text-[9px] text-ivory/80 sm:text-[10.5px]">
                          Rasavata &amp; Texts
                        </p>
                      </div>
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold-warm text-forest-dark shadow-sm transition-transform duration-200 group-hover:scale-110 sm:h-7 sm:w-7">
                        <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              </div>

              {/* Bottom Row: Wide Landscape Card Spanning Full Width of Top Row */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-3 sm:mt-5"
              >
                <Link
                  href="/courses"
                  className="group relative block aspect-[16/7] w-full overflow-hidden rounded-2xl border border-gold/60 bg-forest-dark shadow-[0_16px_38px_rgba(5,45,27,0.16)] transition-all duration-300 hover:border-gold hover:shadow-[0_20px_44px_rgba(5,45,27,0.22)] sm:aspect-[16/5.2]"
                >
                  <Image
                    src="/images/hero/hero-courses-card.jpg"
                    alt="Courses & Specialised Training"
                    fill
                    priority
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 1024px) 92vw, 45vw"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-forest-dark/90 via-forest-dark/30 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-4 bottom-3 z-10 flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-sans text-[13px] font-bold leading-tight text-ivory sm:text-[15px]">
                        Courses &amp; Specialised Training
                      </p>
                      <p className="mt-0.5 text-[9.5px] text-ivory/85 sm:text-[11px]">
                        12 Programmes • Online &amp; Offline Batches
                      </p>
                    </div>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-warm text-forest-dark shadow-sm transition-transform duration-200 group-hover:scale-110">
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom Center Scroll Cue */}
      <a
        href="#welcome"
        aria-label="Scroll to discover"
        className="absolute bottom-3.5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 text-[9.5px] font-semibold uppercase tracking-[0.22em] text-gold transition-colors hover:text-ivory lg:flex"
      >
        <span>Scroll to discover</span>
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </a>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
