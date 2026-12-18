import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  MessageCircle,
  Monitor,
  ShieldAlert,
} from "lucide-react";
import { courses } from "@/data/courses";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/shared/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { CourseCard } from "@/components/courses/CourseCard";
import { FadeIn } from "@/components/shared/MotionPrimitives";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);
  if (!course) return { title: "Programme Not Found" };

  return {
    title: course.title,
    description: course.shortDescription,
    alternates: { canonical: `/courses/${course.slug}` },
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = courses.find((c) => c.slug === slug);

  if (!course) {
    notFound();
  }

  const related = courses
    .filter((c) => c.slug !== course.slug)
    .slice(0, 4);

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.overview,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      sameAs: siteConfig.domain,
    },
  };

  const whatsappMessage = `Namaskaram. I would like to enquire about admission, eligibility, and schedule for: ${course.title} (${course.mode} | ${course.duration}).`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />

      {/* Course Hero Banner */}
      <section className="relative overflow-hidden bg-forest-dark py-14 text-ivory sm:py-20">
        <Image
          src={course.image}
          alt={course.title}
          fill
          priority
          className="object-cover object-center opacity-75"
          sizes="100vw"
        />
        <div
          className="hero-seamless-gradient absolute inset-0"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-forest-dark/45 via-transparent to-forest-dark/55"
          aria-hidden="true"
        />

        <Container className="relative z-10">
          <Breadcrumbs
            theme="dark"
            items={[
              { label: "Home", href: "/" },
              { label: "Courses", href: "/courses" },
              { label: course.title },
            ]}
          />

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/45 bg-forest-dark/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-gold backdrop-blur-sm">
              <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
              {course.mode}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ivory backdrop-blur-sm">
              <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {course.duration}
            </span>
          </div>

          <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2rem,4vw,3.35rem)] font-bold leading-[1.12] text-ivory">
            {course.title}
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ivory/90 sm:text-base">
            {course.overview}
          </p>
        </Container>
      </section>

      {/* Course Content & Admissions Sidebar */}
      <section className="bg-ivory py-14 sm:py-20">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Curriculum & Safety */}
            <FadeIn className="space-y-8 lg:col-span-8">
              <div className="rounded-2xl border border-forest/20 bg-white p-6 shadow-[0_14px_40px_rgba(5,45,27,0.06)] sm:p-9">
                <div className="flex items-center gap-3">
                  <span className="h-px w-7 bg-gold" aria-hidden="true" />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                    Programme Structure
                  </p>
                </div>
                <h2 className="mt-2 font-serif text-2xl font-bold text-forest sm:text-3xl">
                  Curriculum Topics
                </h2>

                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {course.topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-3 rounded-xl border border-forest/15 bg-ivory/70 p-4 text-sm leading-relaxed text-charcoal/85"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                        aria-hidden="true"
                      />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {course.safetyNote && (
                <div className="rounded-2xl border border-gold/40 bg-sand/60 p-6 sm:p-7">
                  <div className="flex items-center gap-2.5 text-gold-dark">
                    <ShieldAlert className="h-5 w-5" aria-hidden="true" />
                    <span className="text-xs font-semibold uppercase tracking-[0.16em]">
                      Important Qualification & Safety Note
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal/85">
                    {course.safetyNote}
                  </p>
                </div>
              )}

              {/* Course Admissions Guidance (from Source Document Page 13) */}
              <div className="rounded-2xl border border-forest/15 bg-white p-6 shadow-[0_10px_30px_rgba(5,45,27,0.05)] sm:p-7">
                <div className="flex items-center gap-3">
                  <span className="h-px w-6 bg-gold" aria-hidden="true" />
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                    Course Admissions
                  </p>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-charcoal/80 sm:text-sm">
                  Every programme may have specific eligibility requirements,
                  schedules and learning arrangements. Prospective learners can
                  contact Siddhashrama Sangha for:
                </p>
                <div className="mt-4 grid gap-2 text-xs text-charcoal/85 sm:grid-cols-2">
                  {[
                    "Course calendar",
                    "Admission eligibility",
                    "Programme fees",
                    "Online and offline arrangements",
                    "Practical training schedules",
                    "Learning materials",
                    "Certification details, where applicable",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark transition-colors hover:text-forest"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to All Courses</span>
                </Link>
              </div>
            </FadeIn>

            {/* Right Sidebar: Image Frame + Admissions Card */}
            <FadeIn delay={0.1} className="space-y-6 lg:col-span-4">
              <div className="relative">
                <div
                  className="pointer-events-none absolute -bottom-2.5 -right-2.5 top-2.5 left-2.5 hidden rounded-2xl border border-gold/45 sm:block"
                  aria-hidden="true"
                />
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border-2 border-white bg-sand shadow-[0_18px_44px_rgba(5,45,27,0.12)] ring-1 ring-forest/15">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                </div>
              </div>

              <div className="space-y-4 rounded-2xl border border-forest/20 bg-white p-6 shadow-[0_14px_40px_rgba(5,45,27,0.06)]">
                <div className="rounded-xl border border-forest/15 bg-ivory/75 p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-dark">
                    Eligibility
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal/85">
                    {course.eligibility}
                  </p>
                </div>

                <div className="rounded-xl border border-forest/15 bg-ivory/75 p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-dark">
                    Practical Learning Information
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal/85">
                    {course.practicalInfo}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <Link
                    href={`/contact?type=course&item=${encodeURIComponent(
                      course.title
                    )}`}
                    className="block w-full rounded-md border border-forest bg-forest px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.16em] text-ivory shadow-sm transition-colors hover:bg-forest-light"
                  >
                    Admission Enquiry Form
                  </Link>
                  <a
                    href={buildWhatsAppUrl(whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-md border border-forest/30 bg-ivory/50 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:border-forest hover:bg-sand/60"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-gold-dark"
                      aria-hidden="true"
                    />
                    <span>Enquire via WhatsApp</span>
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* Related Programmes — Deep Forest Green Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-forest-dark via-forest to-editorial-forest py-16 text-ivory sm:py-20">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-olive/20 blur-3xl"
          aria-hidden="true"
        />
        <Container className="relative z-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                Continue Exploring
              </p>
              <h2 className="mt-2 font-serif text-2xl font-bold text-ivory sm:text-3xl">
                Related Programmes
              </h2>
            </div>
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold transition-colors hover:text-ivory"
            >
              <span>View All {courses.length} Programmes</span>
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {related.map((item) => (
              <CourseCard key={item.id} course={item} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
