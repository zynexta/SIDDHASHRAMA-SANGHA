"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { homeContent } from "@/data/site-content";
import { Container } from "@/components/shared/Container";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const HERO_ARCH_CARDS = [
  {
    title: "Traditional Medicines",
    subtitle: "46 Formulations",
    href: "/medicines",
    image: "/images/medicines/thailam.jpg",
    offsetClass: "sm:mt-10",
    heightClass: "h-[240px] sm:h-[310px]",
    delay: 0.28,
  },
  {
    title: "Courses & Training",
    subtitle: "12 Programmes",
    href: "/courses",
    image: "/images/courses/naadi-pariksha.jpg",
    offsetClass: "sm:mt-0",
    heightClass: "h-[260px] sm:h-[345px]",
    delay: 0.18,
  },
  {
    title: "Siddha Alchemy",
    subtitle: "Rasavata & Texts",
    href: "/siddha-alchemy",
    image: "/images/heritage/alchemy-palm-leaf.jpg",
    offsetClass: "sm:mt-10",
    heightClass: "h-[240px] sm:h-[310px]",
    delay: 0.36,
  },
];

export function HeroSection() {
  return (
    <section className="relative flex min-h-[580px] items-center overflow-hidden bg-forest-dark py-14 sm:py-18 lg:h-[calc(100vh-5rem)] lg:min-h-[580px] lg:max-h-[760px] lg:py-0">
      <Image
        src="/images/hero/hero-siddha.jpg"
        alt="Traditional Siddha manuscripts, brass vessels, and medicinal herbs"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div
        className="hero-seamless-gradient absolute inset-0"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-forest-dark/65 via-transparent to-forest-dark/35 lg:hidden"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Main Hero Typography & CTAs */}
          <div className="lg:col-span-6">
            <motion.p
              {...fadeUp(0.05)}
              className="mb-3 text-xs font-semibold uppercase tracking-[0.26em] text-gold"
            >
              {homeContent.hero.eyebrow}
            </motion.p>

            <motion.h1
              {...fadeUp(0.15)}
              className="font-serif text-[clamp(2rem,3.5vw,3.3rem)] font-bold italic leading-[1.08] tracking-[-0.02em] text-ivory"
            >
              <span className="block">{homeContent.hero.headingLine1}</span>
              <span className="mt-1.5 block text-gold-warm/95">
                {homeContent.hero.headingLine2}
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.28)}
              className="mt-4 max-w-lg text-sm leading-relaxed text-ivory/90 sm:text-base"
            >
              {homeContent.hero.description}
            </motion.p>

            <motion.div
              {...fadeUp(0.38)}
              className="mt-7 flex flex-wrap items-center gap-4"
            >
              <Link
                href={homeContent.hero.primaryCta.href}
                className="rounded-md border border-white bg-white px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest-dark shadow-sm transition-colors hover:border-gold hover:bg-gold"
              >
                {homeContent.hero.primaryCta.label}
              </Link>
              <Link
                href={homeContent.hero.secondaryCta.href}
                className="rounded-md border border-white/35 bg-white/10 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory backdrop-blur-sm transition-colors hover:border-gold hover:text-gold"
              >
                {homeContent.hero.secondaryCta.label}
              </Link>
            </motion.div>
          </div>

          {/* Right Column: Stepped Tri-Arch Quick-Access Showcase */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-3 items-start gap-2.5 sm:gap-4">
              {HERO_ARCH_CARDS.map((card) => (
                <motion.div
                  key={card.href}
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: card.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -6 }}
                  className={card.offsetClass}
                >
                  <Link
                    href={card.href}
                    className={`group relative block ${card.heightClass} w-full overflow-hidden rounded-t-[100px] rounded-b-2xl border-2 border-white/50 bg-forest-dark shadow-[0_22px_50px_rgba(0,0,0,0.45)] transition-all duration-300 hover:border-gold`}
                  >
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      priority
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      sizes="(max-width: 640px) 32vw, (max-width: 1024px) 28vw, 16vw"
                    />

                    {/* Dark-Green Readability Gradient */}
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-forest-dark/95 via-forest-dark/35 to-forest-dark/15 transition-opacity duration-300"
                      aria-hidden="true"
                    />

                    {/* Top Center/Right Frosted Arrow */}
                    <span className="absolute right-2.5 top-5 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-white/30 bg-forest-dark/55 text-ivory backdrop-blur-md transition-all duration-200 group-hover:border-gold group-hover:bg-gold group-hover:text-forest-dark sm:right-3.5 sm:top-6 sm:h-7 sm:w-7">
                      <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    </span>

                    {/* Bottom Frosted Glassmorphism Label */}
                    <div className="absolute inset-x-1.5 bottom-2.5 z-10 rounded-xl border border-white/20 bg-forest-dark/60 px-2 py-2 text-center backdrop-blur-md transition-colors duration-300 group-hover:border-gold/55 sm:inset-x-2.5 sm:bottom-3 sm:px-3 sm:py-2.5">
                      <p className="font-serif text-[11px] font-bold leading-tight text-ivory transition-colors group-hover:text-gold-warm sm:text-sm">
                        {card.title}
                      </p>
                      <p className="mt-0.5 hidden text-[9.5px] font-medium uppercase tracking-[0.12em] text-gold/90 sm:block">
                        {card.subtitle}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>

      <motion.a
        href="#welcome"
        aria-label="Scroll to introduction"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 5, 0] }}
        transition={{
          opacity: { delay: 0.7, duration: 0.5 },
          y: { delay: 1.0, duration: 2.2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 text-ivory/75 transition-colors hover:text-gold lg:block"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.a>
    </section>
  );
}
