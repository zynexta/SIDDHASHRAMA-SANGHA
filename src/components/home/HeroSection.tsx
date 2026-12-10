"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  ChevronDown,
  GraduationCap,
  Landmark,
  MessageCircle,
  ScrollText,
  Sparkles,
  Wind,
} from "lucide-react";
import { homeContent } from "@/data/site-content";
import { Container } from "@/components/shared/Container";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
});

const QUICK_ACCESS_PAGES = [
  {
    title: "Traditional Medicines",
    subtitle: "46 Classical Formulations",
    href: "/medicines",
    image: "/images/medicines/thailam.jpg",
    icon: Sparkles,
  },
  {
    title: "Courses & Training",
    subtitle: "12 Specialised Programmes",
    href: "/courses",
    image: "/images/courses/naadi-pariksha.jpg",
    icon: GraduationCap,
  },
  {
    title: "Siddha Alchemy",
    subtitle: "Rasavata & Texts",
    href: "/siddha-alchemy",
    image: "/images/heritage/alchemy-palm-leaf.jpg",
    icon: ScrollText,
  },
  {
    title: "Yoga & Spirituality",
    subtitle: "Inner Discipline",
    href: "/yoga-spirituality",
    image: "/images/yoga/yoga-heritage.jpg",
    icon: Wind,
  },
  {
    title: "About the Sangha",
    subtitle: "Philosophy & Lineage",
    href: "/about",
    image: "/images/heritage/heritage-welcome.jpg",
    icon: Landmark,
  },
  {
    title: "Contact & Enquiries",
    subtitle: "Admissions & WhatsApp",
    href: "/contact",
    image: "/images/heritage/enquiries-courtyard.jpg",
    icon: MessageCircle,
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
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Main Hero Typography & CTAs */}
          <div className="lg:col-span-7">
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

          {/* Right Column: Glassmorphism Image-Backed Quick-Access Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-white/20 bg-forest-dark/55 p-4 shadow-[0_24px_64px_rgba(0,0,0,0.45)] backdrop-blur-lg sm:p-5">
              <div className="mb-3 flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
                    Quick Access
                  </span>
                </div>
                <span className="text-[10px] font-medium text-ivory/75">
                  Explore Key Sections
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {QUICK_ACCESS_PAGES.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, y: 12, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.3 + idx * 0.055,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={{ y: -3, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Link
                        href={item.href}
                        className="group relative flex h-full min-h-[104px] flex-col justify-between overflow-hidden rounded-xl border border-white/20 bg-forest-dark/60 p-3.5 shadow-md transition-colors duration-300 hover:border-gold/75"
                      >
                        {/* Content-Related Background Image */}
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover opacity-50 transition-all duration-500 ease-out group-hover:scale-110 group-hover:opacity-75"
                          sizes="(max-width: 1024px) 45vw, 18vw"
                        />

                        {/* Frosted Dark-Green Glassmorphism Overlay */}
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-forest-dark/95 via-forest-dark/65 to-forest-dark/35 transition-opacity duration-300 group-hover:via-forest-dark/55"
                          aria-hidden="true"
                        />

                        {/* Subtle Top Gold Sheen */}
                        <span
                          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100"
                          aria-hidden="true"
                        />

                        <div className="relative z-10 flex items-center justify-between">
                          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/25 bg-white/10 text-gold backdrop-blur-md transition-colors duration-200 group-hover:border-gold group-hover:bg-gold group-hover:text-forest-dark">
                            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 text-ivory/70 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold"
                            aria-hidden="true"
                          />
                        </div>

                        <div className="relative z-10 mt-3">
                          <p className="font-serif text-sm font-bold leading-tight text-ivory transition-colors group-hover:text-gold-warm">
                            {item.title}
                          </p>
                          <p className="mt-0.5 line-clamp-1 text-[10px] text-ivory/80">
                            {item.subtitle}
                          </p>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>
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
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 text-ivory/75 transition-colors hover:text-gold lg:block"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.a>
    </section>
  );
}
