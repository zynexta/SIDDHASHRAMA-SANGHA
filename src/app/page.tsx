import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeContent } from "@/data/site-content";
import { approvedMedicines } from "@/data/medicines";
import { courses } from "@/data/courses";
import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CTASection } from "@/components/shared/CTASection";
import { HeroSection } from "@/components/home/HeroSection";
import { WelcomeSection } from "@/components/home/WelcomeSection";
import { ThreePillarsSection } from "@/components/home/ThreePillarsSection";
import { AlchemySection } from "@/components/home/AlchemySection";
import { YogaSection } from "@/components/home/YogaSection";
import { AcademySection } from "@/components/home/AcademySection";
import { ProductCard } from "@/components/medicines/ProductCard";
import { CourseCard } from "@/components/courses/CourseCard";

export default function HomePage() {
  const featuredMedicines = approvedMedicines.slice(0, 6);
  const featuredCourses = courses.slice(0, 3);

  return (
    <>
      {/* Section 1 — Hero */}
      <HeroSection />

      {/* Section 2 — Welcome to Siddhashrama Sangha */}
      <WelcomeSection />

      {/* Section 3 — Our Three Areas of Work */}
      <ThreePillarsSection />

      {/* Section 4 — Traditional Medicines */}
      <section className="relative overflow-hidden bg-forest-dark py-20 text-ivory sm:py-28">
        <Image
          src="/images/hero/hero-siddha.jpg"
          alt="Traditional Siddha herbal formulations and brass vessels"
          fill
          className="object-cover object-center opacity-20"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-forest-dark/95 via-forest/90 to-editorial-forest/95"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 top-16 h-96 w-96 rounded-full bg-olive/20 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-24 bottom-16 h-96 w-96 rounded-full bg-gold/10 blur-3xl"
          aria-hidden="true"
        />
        <Container className="relative z-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Classical Formulations"
              title="Traditional Siddha Medicines"
              description="Approved traditional herbal preparations from our classical pharmaceutical lineage, subject to applicable manufacturing and marketing permissions."
              theme="dark"
            />
            <Link
              href="/medicines"
              className="inline-flex shrink-0 items-center gap-2 rounded-md border border-white bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-forest-dark shadow-lg transition-colors hover:border-gold hover:bg-gold"
            >
              <span>View All Medicines</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-3.5 sm:gap-6 lg:grid-cols-3 lg:gap-7">
            {featuredMedicines.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </Container>
      </section>

      {/* Section 5 — Advanced Learning & Courses */}
      <section className="relative overflow-hidden bg-sand/65 py-20 sm:py-28">
        <svg
          viewBox="0 0 400 300"
          className="pointer-events-none absolute -right-10 -top-4 h-72 w-96 text-forest/[0.04]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M390 10 C320 30, 260 75, 210 140 C250 105, 310 70, 385 50 Z" />
          <path d="M395 45 C315 70, 245 118, 185 185 C235 145, 305 108, 390 88 Z" />
          <path d="M398 90 C310 118, 235 168, 175 235 C232 195, 305 155, 395 135 Z" />
          <path d="M395 145 C318 168, 250 212, 195 270 C250 235, 315 202, 395 188 Z" />
        </svg>
        <Container className="relative z-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Specialised Training"
              title="Advanced Learning & Courses"
              description="Structured programmes for qualified doctors, traditional practitioners, and sincere learners."
            />
            <Link
              href="/courses"
              className="inline-flex shrink-0 items-center gap-2 rounded-md border border-forest bg-white/80 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-forest shadow-sm transition-colors hover:bg-forest hover:text-ivory"
            >
              <span>View All Courses</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </Container>
      </section>

      {/* Section 6 — Siddha Alchemy & Rare Knowledge */}
      <AlchemySection />

      {/* Section 7 — Yoga & Spiritual Heritage */}
      <YogaSection />

      {/* Section 8 — Academy of Alchemists Foundation */}
      <AcademySection />

      {/* Section 9 — Contact CTA */}
      <CTASection
        heading={homeContent.contactCta.heading}
        description={homeContent.contactCta.description}
      />
    </>
  );
}
