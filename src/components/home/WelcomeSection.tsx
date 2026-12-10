"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { homeContent } from "@/data/site-content";
import { Container } from "@/components/shared/Container";

const reveal = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function WelcomeSection() {
  const [p1, p2, p3, p4, p5] = homeContent.welcome.paragraphs;

  return (
    <section
      id="welcome"
      className="relative flex scroll-mt-16 items-center overflow-hidden bg-ivory py-14 sm:py-16 lg:min-h-[calc(100vh-4rem)] lg:py-12"
    >
      <Container>
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Modern Rounded Heritage Frame + Ornamental Divider + Closing Note & CTA */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div className="relative">
              {/* Offset Gold Frame Accent */}
              <div
                className="pointer-events-none absolute -bottom-3 -right-3 top-3 left-3 hidden rounded-2xl border border-gold/45 sm:block"
                aria-hidden="true"
              />

              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-white bg-sand shadow-[0_18px_44px_rgba(5,45,27,0.12)] ring-1 ring-forest/15 lg:aspect-auto lg:h-[330px]">
                <Image
                  src="/images/heritage/heritage-welcome.jpg"
                  alt="Traditional Kerala heritage courtyard with brass oil lamp and medicinal plants"
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-forest-dark/80 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-ivory">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
                    Govindapuram • Palakkad
                  </p>
                  <p className="mt-1 text-sm font-medium text-ivory/95">
                    Rooted in Traditional Siddha & Yogic Lineage
                  </p>
                </div>
              </div>
            </div>

            {/* Traditional Ornamental Henna / Lotus Motifs + Balanced Closing Text & CTA */}
            <div className="mt-7 flex flex-col">
              {/* Delicate Traditional Ornamental Divider */}
              <div className="mb-3 flex items-center gap-3">
                <svg
                  viewBox="0 0 120 24"
                  className="h-5 w-24 text-gold-dark/70"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 12 H38 M82 12 H116"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                  />
                  <path
                    d="M60 3 C64 7, 64 17, 60 21 C56 17, 56 7, 60 3 Z M48 12 C52 8, 56 8, 60 12 C56 16, 52 16, 48 12 Z M72 12 C68 8, 64 8, 60 12 C64 16, 68 16, 72 12 Z"
                    stroke="currentColor"
                    strokeWidth="1.15"
                    strokeLinejoin="round"
                  />
                  <circle cx="42" cy="12" r="1.5" fill="currentColor" />
                  <circle cx="78" cy="12" r="1.5" fill="currentColor" />
                </svg>
                <span className="h-px flex-1 bg-gold/25" aria-hidden="true" />
              </div>

              <p className="text-[13px] leading-relaxed text-charcoal/85 sm:text-sm">
                {p5}
              </p>

              <motion.div {...reveal(0.25)} className="mt-5">
                <Link
                  href={homeContent.welcome.cta.href}
                  className="group/btn inline-flex w-full items-center justify-center gap-2.5 rounded-md border border-forest bg-forest px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-ivory shadow-sm transition-colors hover:border-gold hover:bg-gold hover:text-forest-dark sm:w-auto"
                >
                  <span>{homeContent.welcome.cta.label}</span>
                  <ArrowRight
                    className="h-4 w-4 text-gold transition-all duration-200 group-hover/btn:translate-x-1 group-hover/btn:text-forest-dark"
                    aria-hidden="true"
                  />
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Narrative */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <motion.div {...reveal(0.05)} className="flex items-center gap-3">
              <span className="h-[1px] w-7 bg-gold" aria-hidden="true" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                {homeContent.welcome.eyebrow}
              </p>
            </motion.div>

            <motion.h2
              {...reveal(0.1)}
              className="mt-2 font-serif text-[clamp(1.75rem,2.8vw,2.5rem)] font-bold leading-[1.12] text-forest"
            >
              {homeContent.welcome.heading}
            </motion.h2>

            {/* Pull-quote Callout */}
            <motion.blockquote
              {...reveal(0.16)}
              className="mt-4 rounded-r-lg border-l-2 border-gold bg-white/90 px-4 py-3 shadow-sm"
            >
              <p className="text-xs font-semibold italic leading-relaxed text-forest sm:text-sm">
                {homeContent.welcome.subheading}
              </p>
            </motion.blockquote>

            {/* Lead Paragraphs */}
            <motion.div
              {...reveal(0.22)}
              className="mt-4 space-y-3 text-[13.5px] leading-relaxed text-charcoal/85 sm:text-sm"
            >
              <p>{p1}</p>
              <p>{p2}</p>
            </motion.div>

            {/* Two-Column Editorial Highlight Cards with Forest-Green Borders */}
            <motion.div
              {...reveal(0.28)}
              className="mt-5 grid gap-4 sm:grid-cols-2"
            >
              <div className="rounded-xl border border-forest/25 bg-white p-4 shadow-[0_6px_22px_rgba(5,45,27,0.06)] ring-1 ring-inset ring-forest/5 transition-all duration-300 hover:-translate-y-0.5 hover:border-forest/65 hover:shadow-[0_12px_28px_rgba(5,45,27,0.1)]">
                <div className="flex items-center gap-2 text-forest">
                  <BookOpen
                    className="h-4 w-4 text-gold-dark"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em]">
                    Guided Lineage
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-charcoal/80">
                  {p3}
                </p>
              </div>

              <div className="rounded-xl border border-forest/25 bg-white p-4 shadow-[0_6px_22px_rgba(5,45,27,0.06)] ring-1 ring-inset ring-forest/5 transition-all duration-300 hover:-translate-y-0.5 hover:border-forest/65 hover:shadow-[0_12px_28px_rgba(5,45,27,0.1)]">
                <div className="flex items-center gap-2 text-forest">
                  <Sparkles
                    className="h-4 w-4 text-gold-dark"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em]">
                    Rare Preparations
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-charcoal/80">
                  {p4}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}
