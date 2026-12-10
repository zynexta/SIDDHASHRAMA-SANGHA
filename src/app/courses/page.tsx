import type { Metadata } from "next";
import { courses } from "@/data/courses";
import { Container } from "@/components/shared/Container";
import { InnerPageHero } from "@/components/shared/InnerPageHero";
import { CourseGrid } from "@/components/courses/CourseGrid";
import { CTASection } from "@/components/shared/CTASection";

export const metadata: Metadata = {
  title: "Courses & Specialised Training",
  description:
    "Specialised learning programmes in Siddha pulse diagnosis, traditional alchemy, Varma Kalai, Thokkanam, Mudra Therapy, Sara Yogam, and Yoga.",
  alternates: { canonical: "/courses" },
};

export default function CoursesPage() {
  return (
    <>
      <InnerPageHero
        eyebrow="Learn the Traditional Siddha Sciences"
        title="Courses & Specialised Training"
        description="Siddhashrama Sangha provides specialised learning opportunities for qualified doctors, traditional physicians, Yoga practitioners and serious students interested in ancient Siddha knowledge."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Courses" }]}
        image="/images/courses/courses-hero.webp"
        imageAlt="Traditional Siddha teacher instructing students in a Kerala courtyard"
      />

      <section className="bg-ivory py-16 sm:py-24">
        <Container>
          <CourseGrid courses={courses} />
        </Container>
      </section>

      <CTASection
        heading="Course Admissions & Schedules"
        description="Contact Siddhashrama Sangha for course calendar, admission eligibility, programme fees, online and offline arrangements, and practical training schedules."
      />
    </>
  );
}

