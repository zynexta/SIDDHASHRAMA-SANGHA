import Link from "next/link";
import { Container } from "@/components/shared/Container";

export default function NotFound() {
  return (
    <section className="bg-ivory py-28 sm:py-36">
      <Container>
        <div className="mx-auto max-w-xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
            404 — Page Not Found
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium text-forest sm:text-5xl">
            The requested page could not be found
          </h1>
          <p className="mt-4 text-base leading-relaxed text-charcoal/80">
            The page you are looking for may have been moved or does not exist.
            Return to the Siddhashrama Sangha homepage to continue exploring.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="border border-forest bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-forest-light"
            >
              Return Home
            </Link>
            <Link
              href="/contact"
              className="border border-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-sand/60"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

