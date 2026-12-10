import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  Landmark,
  MapPin,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { academyContent } from "@/data/site-content";
import { Container } from "@/components/shared/Container";
import { InnerPageHero } from "@/components/shared/InnerPageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CTASection } from "@/components/shared/CTASection";
import { FadeIn } from "@/components/shared/MotionPrimitives";

export const metadata: Metadata = {
  title: "Academy of Alchemists Foundation",
  description:
    "The complementary institutional relationship between Siddhashrama Sangha and Academy of Alchemists Foundation at Thrissur, Kerala.",
  alternates: { canonical: "/academy" },
};

export default function AcademyPage() {
  const [intro1, intro2, intro3] = academyContent.intro;

  return (
    <>
      <InnerPageHero
        eyebrow={academyContent.eyebrow}
        title={academyContent.heading}
        description="Two complementary institutions preserving traditional Siddha knowledge and advancing institutional education."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Academy of Alchemists Foundation" },
        ]}
        image="/images/academy/academy-hero.jpg"
        imageAlt="Traditional Kerala campus of Academy of Alchemists Foundation"
      />

      {/* Section 1 — Relationship Introduction */}
      <section className="relative overflow-hidden bg-ivory py-16 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <FadeIn className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="h-[1px] w-7 bg-gold" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  Institutional Origin
                </p>
                <span className="inline-flex items-center gap-1 rounded-full border border-forest/15 bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-forest">
                  <MapPin
                    className="h-3 w-3 text-gold-dark"
                    aria-hidden="true"
                  />
                  Thrissur, Kerala
                </span>
              </div>

              <h2 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] text-forest">
                Shared Purpose, Distinct Identities
              </h2>

              <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-charcoal/85 sm:text-base">
                <p>{intro1}</p>
                <p>{intro2}</p>
              </div>

              <blockquote className="mt-5 rounded-r-lg border-l-2 border-gold bg-white/90 px-5 py-3.5 shadow-sm">
                <p className="text-xs font-semibold italic leading-relaxed text-forest sm:text-sm">
                  {intro3}
                </p>
              </blockquote>

              <div className="mt-7">
                <Link
                  href="/contact?type=institutional"
                  className="group/btn inline-flex items-center gap-2.5 rounded-md border border-forest bg-forest px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory shadow-sm transition-colors hover:border-gold hover:bg-gold hover:text-forest-dark"
                >
                  <span>Institutional Enquiry</span>
                  <ArrowRight
                    className="h-4 w-4 text-gold transition-all duration-200 group-hover/btn:translate-x-1 group-hover/btn:text-forest-dark"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={0.12} className="relative lg:col-span-5">
              <div
                className="pointer-events-none absolute -bottom-3 -right-3 top-3 left-3 hidden rounded-2xl border border-gold/45 sm:block"
                aria-hidden="true"
              />
              <div className="group relative aspect-[4/3.4] w-full overflow-hidden rounded-2xl border-2 border-white bg-sand shadow-[0_20px_50px_rgba(5,45,27,0.12)] ring-1 ring-forest/15">
                <Image
                  src="/images/academy/academy-hero.jpg"
                  alt="Academy of Alchemists Foundation traditional campus"
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-forest-dark/75 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-ivory">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
                    Thrissur, Kerala
                  </p>
                  <p className="mt-1 text-sm font-medium text-ivory/95">
                    Education, Research & Knowledge Exchange
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* Section 2 — Two Complementary Institutions (Deep Forest Green + White Cards) */}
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
            eyebrow="Complementary Roles"
            title="Two Complementary Institutions"
            description="Maintaining the distinctive traditional character of the Sangha alongside the broader institutional platform of the Academy."
            theme="dark"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {/* Siddhashrama Sangha Card */}
            <FadeIn>
              <div className="flex h-full flex-col rounded-2xl border border-white/80 bg-white p-7 text-forest shadow-[0_18px_48px_rgba(0,0,0,0.24)] sm:p-9">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-gold">
                    <Landmark className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                      Traditional & Spiritual Lineage
                    </p>
                    <h3 className="font-serif text-xl font-bold text-forest sm:text-2xl">
                      Siddhashrama Sangha
                    </h3>
                  </div>
                </div>

                <ul className="mt-6 space-y-3 border-t border-sand pt-5 text-sm text-charcoal/85">
                  {academyContent.sanghaRoles.map((role) => (
                    <li key={role} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                        aria-hidden="true"
                      />
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            {/* Academy of Alchemists Foundation Card */}
            <FadeIn delay={0.1}>
              <div className="flex h-full flex-col rounded-2xl border border-white/80 bg-white p-7 text-forest shadow-[0_18px_48px_rgba(0,0,0,0.24)] sm:p-9">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-ivory text-forest">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                      Institutional Platform • Thrissur
                    </p>
                    <h3 className="font-serif text-xl font-bold text-forest sm:text-2xl">
                      Academy of Alchemists Foundation
                    </h3>
                  </div>
                </div>

                <ul className="mt-6 space-y-3 border-t border-sand pt-5 text-sm text-charcoal/85">
                  {academyContent.academyRoles.map((role) => (
                    <li key={role} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                        aria-hidden="true"
                      />
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>

          {/* Closing Collaboration Banner */}
          <FadeIn delay={0.18}>
            <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-xl border border-white/20 bg-white/[0.06] px-6 py-5 backdrop-blur-md sm:flex-row sm:items-center">
              <p className="max-w-2xl text-sm leading-relaxed text-ivory/90 sm:text-base">
                {academyContent.closing}
              </p>
              {siteConfig.academy.verifiedWebsiteUrl && (
                <a
                  href={siteConfig.academy.verifiedWebsiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-md border border-white bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest-dark transition-colors hover:border-gold hover:bg-gold"
                >
                  <span>Visit Academy Website</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </FadeIn>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
