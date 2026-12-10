import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/shared/Container";

const FOOTER_LINKS = [
  { label: "About the Sangha", href: "/about" },
  { label: "Traditional Medicines", href: "/medicines" },
  { label: "Courses & Training", href: "/courses" },
  { label: "Siddha Alchemy", href: "/siddha-alchemy" },
  { label: "Yoga & Spiritual Heritage", href: "/yoga-spirituality" },
  { label: "Academy of Alchemists", href: "/academy" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-gold/35 bg-ivory text-charcoal">
      {/* Subtle Top Gold Hairline */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-gold/60 to-transparent"
        aria-hidden="true"
      />

      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Identity */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="relative h-14 w-14 shrink-0 rounded-full border border-gold/30 bg-ivory p-1 shadow-sm">
                <Image
                  src="/images/brand/logo.png"
                  alt={`${siteConfig.name} emblem`}
                  fill
                  className="object-contain p-1"
                  sizes="56px"
                />
              </div>
              <div>
                <p className="font-serif text-xl font-bold tracking-[0.08em] text-forest sm:text-2xl">
                  {siteConfig.name}
                </p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                  {siteConfig.descriptor}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-charcoal/80">
              {siteConfig.positioning}
            </p>

            <p className="mt-5 border-l-2 border-gold/70 pl-3.5 text-xs italic text-forest/80">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-bold text-forest">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-charcoal/80 transition-colors hover:text-forest"
                  >
                    <span className="h-1 w-1 rounded-full bg-gold/60 transition-colors group-hover:bg-forest" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information Card */}
          <div className="lg:col-span-4">
            <div className="rounded-xl border border-forest/15 bg-white/90 p-6 shadow-sm">
              <h3 className="font-serif text-lg font-bold text-forest">
                Contact & Location
              </h3>
              <div className="mt-4 space-y-3.5 text-sm text-charcoal/85">
                <div className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-gold-dark"
                    aria-hidden="true"
                  />
                  <address className="not-italic leading-relaxed">
                    {siteConfig.address.line1}
                    <br />
                    {siteConfig.address.line2}
                    <br />
                    {siteConfig.address.line3}
                  </address>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-gold-dark"
                    aria-hidden="true"
                  />
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                    className="font-semibold text-forest transition-colors hover:text-gold-dark"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="group/btn inline-flex items-center gap-2 rounded-md border border-forest bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition-colors hover:bg-forest-light"
                  >
                    <span>Send an Enquiry</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-gold transition-transform duration-200 group-hover/btn:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-forest/10 pt-8 text-xs text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>Govindapuram, Muthalamada, Palakkad, Kerala, India.</p>
        </div>
      </Container>
    </footer>
  );
}
