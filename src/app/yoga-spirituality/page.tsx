import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { yogaContent } from "@/data/site-content";
import { Container } from "@/components/shared/Container";
import { InnerPageHero } from "@/components/shared/InnerPageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CTASection } from "@/components/shared/CTASection";
import { FadeIn } from "@/components/shared/MotionPrimitives";

export const metadata: Metadata = {
  title: "Yoga, Meditation & Spiritual Heritage",
  description:
    "Traditional Yoga, meditation, Vasi Yogam, Sara Yogam, Pancha Pakshi Shastra, and disciplined living at Siddhashrama Sangha.",
  alternates: { canonical: "/yoga-spirituality" },
};

export default function YogaSpiritualityPage() {
  const [p1, p2, p3] = yogaContent.intro;

  return (
    <>
      <InnerPageHero
        eyebrow={yogaContent.eyebrow}
        title={yogaContent.heading}
        description="Silence, contemplation, meditation, and the systematic development of personal practice."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Yoga & Spiritual Heritage" },
        ]}
        image="/images/yoga/yoga-heritage.jpg"
        imageAlt="Serene traditional meditation space in Kerala"
      />

      {/* Section 1 — Contemplative Introduction with Arched Visual */}
      <section className="relative overflow-hidden bg-ivory py-16 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <FadeIn className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-7 bg-gold" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  Silence, Contemplation & Discipline
                </p>
              </div>

              <h2 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] text-forest">
                A Living Tradition of Inner Practice
              </h2>

              <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-charcoal/85 sm:text-base">
                <p>{p1}</p>
                <p>{p2}</p>
              </div>

              <blockquote className="mt-5 rounded-r-lg border-l-2 border-gold bg-white/90 px-5 py-3.5 shadow-sm">
                <p className="text-xs font-semibold italic leading-relaxed text-forest sm:text-sm">
                  {p3}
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

            {/* Right Column: Arched Terrace Frame + Inset Meditation Card */}
            <FadeIn delay={0.12} className="relative lg:col-span-6">
              <div className="relative mx-auto max-w-[480px] pb-8 pr-4 sm:pr-6">
                <div className="group relative aspect-[4/4] w-full overflow-hidden rounded-t-[240px] rounded-b-2xl border-2 border-white bg-sand shadow-[0_20px_50px_rgba(5,45,27,0.12)] ring-1 ring-forest/15">
                  <Image
                    src="/images/yoga/yoga-heritage.jpg"
                    alt="Meditation mat overlooking misty Kerala hills"
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                  />
                </div>

                {/* Overlapping Bottom-Right Meditation Inset */}
                <div className="group absolute bottom-0 right-0 z-20 aspect-[4/4.6] w-[36%] overflow-hidden rounded-2xl border-4 border-ivory bg-sand shadow-[0_20px_45px_rgba(5,45,27,0.2)] ring-1 ring-gold/40">
                  <Image
                    src="/images/yoga/yoga-meditation-inset.jpg"
                    alt="Traditional meditation practice with brass lamp and singing bowl"
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 1024px) 38vw, 18vw"
                  />
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* Section 2 — Our Areas of Interest (Deep Forest Green + White Cards) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-forest-dark via-forest to-editorial-forest py-16 text-ivory sm:py-24">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-olive/20 blur-3xl"
          aria-hidden="true"
        />
        <Container className="relative z-10">
          <SectionHeading
            eyebrow="Contemplative Traditions"
            title="Our Areas of Interest"
            description="Selected traditional disciplines preserved through personal practice, suitability, and traditional guidance."
            theme="dark"
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {yogaContent.areasOfInterest.map((area, idx) => (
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

          {/* Closing Note Card */}
          <FadeIn delay={0.2}>
            <div className="mt-10 flex items-center gap-3.5 rounded-xl border border-white/20 bg-white/[0.06] px-6 py-5 backdrop-blur-md">
              <Sparkles
                className="h-5 w-5 shrink-0 text-gold"
                aria-hidden="true"
              />
              <p className="font-serif text-base italic text-ivory/95 sm:text-lg">
                {yogaContent.closingNote}
              </p>
            </div>
          </FadeIn>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
