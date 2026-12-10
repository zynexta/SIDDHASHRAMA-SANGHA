import type { Metadata } from "next";
import { CheckCircle2, ShieldAlert } from "lucide-react";
import { approvedMedicines } from "@/data/medicines";
import { Container } from "@/components/shared/Container";
import { InnerPageHero } from "@/components/shared/InnerPageHero";
import { ProductGrid } from "@/components/medicines/ProductGrid";
import { CTASection } from "@/components/shared/CTASection";

export const metadata: Metadata = {
  title: "Traditional Siddha Medicines & Preparations",
  description:
    "Explore approved traditional Siddha herbal oils, choornams, and classical preparations from Siddhashrama Sangha.",
  alternates: { canonical: "/medicines" },
};

const ENQUIRY_POINTS = [
  "Current availability.",
  "Verified pack sizes and prices.",
  "Product labels and manufacturing details.",
  "Delivery arrangements.",
  "Institutional and authorised practitioner enquiries.",
];

export default function MedicinesPage() {
  return (
    <>
      <InnerPageHero
        eyebrow="Traditional Formulations • Classical Knowledge"
        title="Traditional Medicines & Preparations"
        description="A curated catalogue of approved traditional Siddha preparations, subject to applicable manufacturing and marketing permissions."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Medicines" }]}
        image="/images/hero/hero-siddha.jpg"
        imageAlt="Traditional Siddha herbal preparations and vessels"
      />

      <section className="bg-ivory py-14 sm:py-20">
        <Container>
          <ProductGrid products={approvedMedicines} />
        </Container>
      </section>

      {/* Modern Two-Column Educational & Enquiry Guidance Section */}
      <section className="bg-gradient-to-b from-sand/65 to-ivory py-16 sm:py-20">
        <Container>
          <div className="overflow-hidden rounded-2xl border border-forest/20 bg-white shadow-[0_16px_44px_rgba(5,45,27,0.08)]">
            <div className="grid lg:grid-cols-12">
              {/* Left Panel: Educational & Regulatory Note */}
              <div className="bg-gradient-to-br from-forest-dark via-forest to-editorial-forest p-8 text-ivory sm:p-10 lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-forest-dark/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                  <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Educational & Regulatory Note</span>
                </div>
                <h2 className="mt-4 font-serif text-2xl font-bold leading-snug text-ivory sm:text-3xl">
                  Traditional Mineral Substances & Qualified Supervision
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ivory/85 sm:text-base">
                  Classical Siddha pharmaceutical literature includes references
                  to purified mineral and metallic materials. These substances
                  are not offered through consumer shopping catalogues and
                  require independent safety, testing, legal status
                  verification, and qualified professional supervision.
                </p>
              </div>

              {/* Right Panel: Product Enquiry and Ordering */}
              <div className="flex flex-col justify-center bg-white p-8 sm:p-10 lg:col-span-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  Enquiry Guidance
                </p>
                <h3 className="mt-2 font-serif text-2xl font-bold text-forest">
                  Product Enquiry and Ordering
                </h3>
                <p className="mt-2 text-xs font-medium text-charcoal/70 sm:text-sm">
                  Customers may enquire about:
                </p>
                <ul className="mt-4 space-y-2.5">
                  {ENQUIRY_POINTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-charcoal/85"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
