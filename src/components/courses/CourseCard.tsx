import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { CourseProgramme } from "@/types";

interface CourseCardProps {
  course: CourseProgramme;
}

function getModeBadgeStyle(mode: CourseProgramme["mode"]) {
  if (mode === "Online") {
    return {
      pill: "border-sky-200 bg-sky-50/90 text-sky-900",
      dot: "bg-sky-600",
    };
  }
  if (mode === "Offline") {
    return {
      pill: "border-amber-200 bg-amber-50/90 text-amber-900",
      dot: "bg-amber-600",
    };
  }
  return {
    pill: "border-emerald-200 bg-emerald-50/90 text-forest",
    dot: "bg-emerald-600",
  };
}

export function CourseCard({ course }: CourseCardProps) {
  const modeStyle = getModeBadgeStyle(course.mode);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-forest/15 bg-white shadow-[0_6px_22px_rgba(5,45,27,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-forest/40 hover:shadow-[0_16px_36px_rgba(5,45,27,0.12)]">
      <Link
        href={`/courses/${course.slug}`}
        className="relative aspect-[16/9] w-full overflow-hidden bg-sand"
      >
        <Image
          src={course.image}
          alt={course.title}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </Link>

      <div className="flex flex-1 flex-col p-3 sm:p-4">
        {/* Compact Mode & Duration Pill Badges */}
        <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
          <span
            className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-1.5 py-0.5 text-[7.5px] font-semibold uppercase tracking-[0.06em] sm:px-2 sm:text-[8.5px] sm:tracking-[0.08em] ${modeStyle.pill}`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${modeStyle.dot}`}
              aria-hidden="true"
            />
            {course.mode}
          </span>

          <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-gold/30 bg-ivory px-1.5 py-0.5 text-[7.5px] font-semibold uppercase tracking-[0.05em] text-charcoal/80 sm:px-2 sm:text-[8.5px] sm:tracking-[0.06em]">
            <Clock className="h-2.5 w-2.5 text-gold-dark" aria-hidden="true" />
            <span className="max-w-[90px] truncate sm:max-w-none">{course.duration}</span>
          </span>
        </div>

        <h3 className="mt-2 font-serif text-sm font-bold leading-snug text-forest sm:mt-2.5 sm:text-[17px]">
          <Link
            href={`/courses/${course.slug}`}
            className="line-clamp-2 transition-colors hover:text-gold-dark"
          >
            {course.title}
          </Link>
        </h3>

        <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-relaxed text-charcoal/75">
          {course.shortDescription}
        </p>

        {/* Bottom-pinned Eligibility Callout + Full-Width CTA */}
        <div className="mt-auto pt-3">
          <div className="rounded-lg border border-gold/25 bg-ivory/85 px-3 py-2 text-[11px] leading-snug text-charcoal/80">
            <p className="line-clamp-2">
              <span className="font-bold text-forest">Eligibility:</span>{" "}
              {course.eligibility}
            </p>
          </div>

          <div className="mt-3">
            <Link
              href={`/courses/${course.slug}`}
              className="group/btn flex w-full items-center justify-center gap-1.5 rounded-md border border-forest bg-forest px-3 py-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-forest-dark"
            >
              <span>View Course</span>
              <ArrowRight
                className="h-3.5 w-3.5 text-gold transition-all duration-200 group-hover/btn:translate-x-1 group-hover/btn:text-forest-dark"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
