import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { alchemyContent } from "@/data/site-content";
import { Container } from "@/components/shared/Container";
import { InnerPageHero } from "@/components/shared/InnerPageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CTASection } from "@/components/shared/CTASection";
import { FadeIn } from "@/components/shared/MotionPrimitives";

export const metadata: Metadata = {
  title: "Siddha Alchemy & Rare Knowledge",
  description:
    "Historical and educational overview of Siddha alchemy, Rasavata Vidyas, and responsible knowledge transmission.",
  alternates: { canonical: "/siddha-alchemy" },
};

export default function SiddhaAlchemyPage() {
  const [intro1, intro2] = alchemyContent.intro;

  return (
    <>
      <InnerPageHero
        eyebrow={alchemyContent.eyebrow}
        title={alchemyContent.heading}
        description="Study of classical texts, traditional materials, pharmaceutical processes, and historical preparation methods."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Siddha Alchemy" },
        ]}
        image="/images/heritage/alchemy-hero.jpg"
        imageAlt="Traditional Siddha pharmaceutical preparation room with brass vessels and herbs"
      />

      {/* Section 1 — Historical & Educational Overview */}
      <section className="relative overflow-hidden bg-ivory py-16 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <FadeIn className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-7 bg-gold" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  Historical & Educational Overview
                </p>
              </div>

              <h2 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] text-forest">
                Classical Texts & Pharmaceutical Heritage
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-charcoal/85 sm:text-base">
                {intro1}
              </p>

              <blockquote className="mt-5 rounded-r-lg border-l-2 border-gold bg-white/90 px-5 py-3.5 shadow-sm">
                <p className="text-xs font-semibold italic leading-relaxed text-forest sm:text-sm">
                  {intro2}
                </p>
              </blockquote>

              <div className="mt-7">
                <Link
                  href="/courses"
                  className="group/btn inline-flex items-center gap-2.5 rounded-md border border-forest bg-forest px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory shadow-sm transition-colors hover:border-gold hover:bg-gold hover:text-forest-dark"
                >
                  <span>Explore Educational Programmes</span>
                  <ArrowRight
                    className="h-4 w-4 text-gold transition-all duration-200 group-hover/btn:translate-x-1 group-hover/btn:text-forest-dark"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={0.12} className="relative lg:col-span-6">
              <div
                className="pointer-events-none absolute -bottom-3 -right-3 top-3 left-3 hidden rounded-2xl border border-gold/45 sm:block"
                aria-hidden="true"
              />
              <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border-2 border-white bg-sand shadow-[0_20px_50px_rgba(5,45,27,0.12)] ring-1 ring-forest/15">
                <Image
                  src="/images/heritage/alchemy-manuscripts.jpg"
                  alt="Siddha palm-leaf manuscripts"
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-forest-dark/75 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-ivory">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
                    Palm-Leaf Archives
                  </p>
                  <p className="mt-1 text-sm font-medium text-ivory/95">
                    Preserved Through Study & Supervised Documentation
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* Section 2 — Areas of Study (Deep Forest Green + Crisp White Cards) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-forest-dark via-forest to-editorial-forest py-16 text-ivory sm:py-24">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-olive/20 blur-3xl"
          aria-hidden="true"
        />
        <Container className="relative z-10">
          <SectionHeading
            eyebrow="Classical Curriculum"
            title="Areas of Study"
            description="Key traditional subjects preserved through documented study and qualified educational guidance."
            theme="dark"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {alchemyContent.areasOfStudy.map((area, idx) => (
              <FadeIn key={area} delay={idx * 0.04}>
                <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/80 bg-white p-6 text-forest shadow-[0_14px_34px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_20px_44px_rgba(0,0,0,0.3)]">
                  <span
                    className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <span className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-forest font-serif text-xs font-bold text-gold transition-transform duration-300 group-hover:scale-105">
                    0{idx + 1}
                  </span>
                  <p className="font-serif text-lg font-bold leading-snug text-forest sm:text-xl">
                    {area}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* Section 3 — Practical Knowledge Transmission (Modern Two-Column Card) */}
      <section className="bg-ivory py-16 sm:py-24">
        <Container>
          <FadeIn>
            <div className="overflow-hidden rounded-2xl border border-forest/20 bg-white shadow-[0_16px_44px_rgba(5,45,27,0.08)]">
              <div className="grid lg:grid-cols-12">
                {/* Left Dark Panel */}
                <div className="flex flex-col justify-between bg-gradient-to-br from-forest-dark via-forest to-editorial-forest p-8 text-ivory sm:p-10 lg:col-span-5">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-forest-dark/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                      <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Safety & Legal Requirements</span>
                    </div>
                    <h2 className="mt-4 font-serif text-2xl font-bold leading-snug text-ivory sm:text-3xl">
                      {alchemyContent.transmission.heading}
                    </h2>
                  </div>

                  <div className="mt-8">
                    <Link
                      href="/contact?type=practical"
                      className="group/btn inline-flex items-center gap-2 rounded-md border border-white bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-forest-dark transition-colors hover:border-gold hover:bg-gold"
                    >
                      <span>Practical Training Enquiry</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>

                {/* Right Content Panel */}
                <div className="flex flex-col justify-center space-y-4 bg-white p-8 sm:p-10 lg:col-span-7">
                  {alchemyContent.transmission.paragraphs.map((p, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 rounded-xl border border-forest/10 bg-ivory/65 p-4"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                        aria-hidden="true"
                      />
                      <p className="text-sm leading-relaxed text-charcoal/85 sm:text-base">
                        {p}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
