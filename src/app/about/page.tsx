import type { Metadata } from "next";
import Image from "next/image";
import {
  BookOpen,
  Compass,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Wind,
} from "lucide-react";
import { aboutContent } from "@/data/site-content";
import { Container } from "@/components/shared/Container";
import { InnerPageHero } from "@/components/shared/InnerPageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CTASection } from "@/components/shared/CTASection";
import { FadeIn } from "@/components/shared/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Siddhashrama Sangha",
  description:
    "A living tradition of Siddha knowledge, philosophy, and specialised disciplines preserved through traditional guidance.",
  alternates: { canonical: "/about" },
};

const SPECIALISATION_ITEMS = [
  {
    icon: ScrollText,
    image: "/images/heritage/alchemy-palm-leaf.jpg",
    span: "md:col-span-3",
  },
  {
    icon: Sparkles,
    image: "/images/heritage/alchemy-hero.jpg",
    span: "md:col-span-3",
  },
  {
    icon: ShieldCheck,
    image: "/images/medicines/specialised.jpg",
    span: "md:col-span-2",
  },
  {
    icon: Wind,
    image: "/images/yoga/yoga-meditation-inset.jpg",
    span: "md:col-span-2",
  },
  {
    icon: Compass,
    image: "/images/courses/naadi-pariksha.jpg",
    span: "md:col-span-2",
  },
];

export default function AboutPage() {
  const [p1, p2, p3, p4] = aboutContent.introParagraphs;

  return (
    <>
      <InnerPageHero
        eyebrow={aboutContent.eyebrow}
        title={aboutContent.heading}
        description="Preserving Ancient Wisdom. Preparing Traditional Medicines. Transmitting Rare Knowledge."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        image="/images/heritage/heritage-welcome.jpg"
        imageAlt="Traditional Kerala heritage courtyard"
      />

      {/* Introduction */}
      <section className="relative overflow-hidden bg-ivory py-16 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <FadeIn className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-[1px] w-7 bg-gold" aria-hidden="true" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  Traditional Knowledge Community
                </p>
              </div>

              <h2 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.15] text-forest">
                Knowledge as a Living Discipline
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-charcoal/85 sm:text-base">
                {p1}
              </p>

              <blockquote className="mt-5 rounded-r-lg border-l-2 border-gold bg-white/90 px-5 py-3.5 shadow-sm">
                <p className="text-xs font-semibold italic leading-relaxed text-forest sm:text-sm">
                  {p2}
                </p>
              </blockquote>

              <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-charcoal/85 sm:text-base">
                <p>{p3}</p>
                <p>{p4}</p>
              </div>
            </FadeIn>

            <FadeIn delay={0.12} className="relative lg:col-span-5">
              <div
                className="pointer-events-none absolute -bottom-3 -right-3 top-3 left-3 hidden rounded-2xl border border-gold/45 sm:block"
                aria-hidden="true"
              />
              <div className="group relative aspect-[4/3.6] w-full overflow-hidden rounded-2xl border-2 border-white bg-sand shadow-[0_20px_50px_rgba(5,45,27,0.12)] ring-1 ring-forest/15">
                <Image
                  src="/images/heritage/heritage-welcome.jpg"
                  alt="Siddhashrama Sangha heritage courtyard"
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
                    Govindapuram • Palakkad
                  </p>
                  <p className="mt-1 text-sm font-medium text-ivory/95">
                    Disciplined Study, Contemplation & Practice
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* Model 1: Our Philosophy — Dark Forest Split with Glassmorphism Cards */}
      <section className="relative overflow-hidden bg-gradient-to-br from-forest-dark via-forest to-editorial-forest py-16 text-ivory sm:py-24">
        <div
          className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-gold/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent"
          aria-hidden="true"
        />

        <Container className="relative z-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <FadeIn className="lg:col-span-4">
              <SectionHeading
                eyebrow="Guiding Principles"
                title={aboutContent.philosophy.heading}
                description={aboutContent.philosophy.lead}
                theme="dark"
              />
              <div className="group relative mt-7 hidden overflow-hidden rounded-t-[130px] rounded-b-2xl border-2 border-white/55 bg-forest-dark shadow-[0_24px_60px_rgba(0,0,0,0.45)] lg:block">
                <div className="relative aspect-[4/4.2] w-full">
                  <Image
                    src="/images/heritage/alchemy-palm-leaf.jpg"
                    alt="Ancient Siddha palm-leaf manuscripts and brass oil lamp"
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="30vw"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-forest-dark/85 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-4 left-4 right-4 text-center">
                    <span className="inline-block rounded-full border border-white/25 bg-forest-dark/55 px-3.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-ivory backdrop-blur-md">
                      Traditional Knowledge Lineage
                    </span>
                  </div>
                </div>
              </div>
            </FadeIn>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {aboutContent.philosophy.principles.map((principle, idx) => (
                <FadeIn key={idx} delay={idx * 0.05}>
                  <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/80 bg-white p-6 text-forest shadow-[0_14px_34px_rgba(0,0,0,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_20px_44px_rgba(0,0,0,0.3)]">
                    <span
                      className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100"
                      aria-hidden="true"
                    />
                    <span className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-forest font-serif text-xs font-bold text-gold transition-transform duration-300 group-hover:scale-105">
                      0{idx + 1}
                    </span>
                    <p className="text-sm font-medium leading-relaxed text-forest sm:text-base">
                      {principle}
                    </p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Model 2: Areas of Specialisation — Bento Grid with Content-Related Background Images */}
      <section className="bg-ivory py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Disciplines"
            title="Our Areas of Specialisation"
            description="Five core dimensions of Siddha medicine, alchemical literature, and contemplative discipline preserved within the Sangha."
          />

          <div className="mt-10 grid gap-5 md:grid-cols-6">
            {aboutContent.specialisations.map((item, idx) => {
              const config =
                SPECIALISATION_ITEMS[idx % SPECIALISATION_ITEMS.length];
              const Icon = config.icon;
              return (
                <FadeIn
                  key={item.title}
                  delay={idx * 0.06}
                  className={config.span}
                >
                  <article className="group relative flex h-[280px] flex-col justify-end overflow-hidden rounded-2xl border border-forest/20 bg-forest-dark shadow-[0_14px_36px_rgba(5,45,27,0.12)] transition-all duration-500 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_22px_48px_rgba(5,45,27,0.2)] sm:h-[300px]">
                    <Image
                      src={config.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-forest-dark/95 via-forest-dark/70 to-forest-dark/25 transition-opacity duration-300"
                      aria-hidden="true"
                    />

                    <div className="relative z-10 p-6 text-ivory">
                      <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/45 bg-forest-dark/75 text-gold backdrop-blur-sm">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <h3 className="font-serif text-xl font-bold text-ivory sm:text-2xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-ivory/85 sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </Container>
      </section>

      {/* A Note on Knowledge Transmission */}
      <section className="bg-sand/55 py-16 sm:py-20">
        <Container>
          <FadeIn>
            <div className="relative mx-auto max-w-4xl overflow-hidden rounded-2xl border border-forest/15 bg-white p-8 shadow-[0_14px_40px_rgba(5,45,27,0.07)] sm:p-12">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-gold/70 to-transparent"
                aria-hidden="true"
              />
              <div className="flex items-center gap-2.5 text-gold-dark">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
                  Responsible Lineage
                </span>
              </div>
              <h2 className="mt-3 font-serif text-2xl font-bold text-forest sm:text-3xl">
                {aboutContent.knowledgeTransmission.heading}
              </h2>
              <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-charcoal/85 sm:text-base">
                {aboutContent.knowledgeTransmission.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>
          </FadeIn>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
