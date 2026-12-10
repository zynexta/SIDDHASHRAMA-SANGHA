import { Suspense } from "react";
import type { Metadata } from "next";
import { MapPin, Phone, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/shared/Container";
import { InnerPageHero } from "@/components/shared/InnerPageHero";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact & Enquiries",
  description:
    "Connect with Siddhashrama Sangha for traditional medicine enquiries, course admissions, practical training, and institutional communication.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <InnerPageHero
        eyebrow="Connect with Siddhashrama Sangha"
        title="Contact & Enquiries"
        description="For traditional medicine enquiries, specialised course admissions, educational programmes and institutional communication, contact us."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        image="/images/heritage/enquiries-courtyard.jpg"
        imageAlt="Traditional Kerala heritage courtyard at Siddhashrama Sangha"
      />

      <section className="bg-ivory py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Contact Details */}
            <div className="lg:col-span-4 space-y-8">
              <div className="border border-gold/25 bg-white p-7">
                <h2 className="font-serif text-2xl font-medium text-forest">
                  {siteConfig.name}
                </h2>
                <div className="mt-5 space-y-4 text-sm text-charcoal/85">
                  <div className="flex items-start gap-3">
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
                  <div className="flex items-center gap-3">
                    <Phone
                      className="h-4 w-4 shrink-0 text-gold-dark"
                      aria-hidden="true"
                    />
                    <a
                      href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                      className="font-medium text-forest hover:text-gold-dark"
                    >
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-sand">
                  <a
                    href={siteConfig.address.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-forest hover:text-gold-dark"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="border border-gold/25 bg-sand/50 p-7">
                <p className="font-serif text-lg italic text-forest">
                  &ldquo;Ancient knowledge survives through sincere study,
                  disciplined practice and responsible transmission.&rdquo;
                </p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark">
                  {siteConfig.tagline}
                </p>
              </div>
            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="border border-gold/25 bg-white p-10 text-sm text-charcoal/70">
                    Loading enquiry form...
                  </div>
                }
              >
                <EnquiryForm />
              </Suspense>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

