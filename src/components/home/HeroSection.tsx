"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { homeContent } from "@/data/site-content";
import { Container } from "@/components/shared/Container";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function HeroSection() {
  return (
    <section className="relative flex min-h-[540px] items-center overflow-hidden bg-forest-dark py-16 sm:py-20 lg:h-[calc(100vh-5rem)] lg:min-h-[560px] lg:max-h-[760px] lg:py-0">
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

      <Container className="relative z-10">
        <div className="max-w-2xl">
          <motion.p
            {...fadeUp(0.05)}
            className="mb-3.5 text-xs font-semibold uppercase tracking-[0.26em] text-gold"
          >
            {homeContent.hero.eyebrow}
          </motion.p>

          <motion.h1
            {...fadeUp(0.15)}
            className="font-serif text-[clamp(2rem,3.6vw,3.35rem)] font-bold italic leading-[1.08] tracking-[-0.02em] text-ivory"
          >
            <span className="block">{homeContent.hero.headingLine1}</span>
            <span className="mt-1.5 block text-gold-warm/95">
              {homeContent.hero.headingLine2}
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.28)}
            className="mt-5 max-w-lg text-sm leading-relaxed text-ivory/85 sm:text-base"
          >
            {homeContent.hero.description}
          </motion.p>

          <motion.div
            {...fadeUp(0.4)}
            className="mt-8 flex flex-wrap items-center gap-4"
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
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 text-ivory/75 transition-colors hover:text-gold sm:block"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.a>
    </section>
  );
}

