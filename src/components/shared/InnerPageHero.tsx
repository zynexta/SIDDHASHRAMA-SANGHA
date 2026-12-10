import Image from "next/image";
import { Container } from "./Container";
import { BreadcrumbItem, Breadcrumbs } from "./Breadcrumbs";

interface InnerPageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
  image?: string;
  imageAlt?: string;
}

export function InnerPageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  image = "/images/heritage/alchemy-manuscripts.jpg",
  imageAlt = "Siddhashrama Sangha traditional heritage",
}: InnerPageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-forest-dark py-16 sm:py-24">
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        className="object-cover object-center opacity-85"
        sizes="100vw"
      />
      {/* Left-to-right readability gradient so the right side of the image stays vivid */}
      <div
        className="hero-seamless-gradient absolute inset-0"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-forest-dark/45 via-transparent to-forest-dark/50"
        aria-hidden="true"
      />
      <Container className="relative z-10">
        <Breadcrumbs items={breadcrumbs} theme="dark" />
        {eyebrow && (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-3xl font-serif text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.12] text-ivory">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory/90 sm:text-lg">
            {description}
          </p>
        )}
      </Container>
    </section>
  );
}
