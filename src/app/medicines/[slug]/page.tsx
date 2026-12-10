import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  Package,
  Phone,
  ShieldAlert,
  Tag,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { approvedMedicines } from "@/data/medicines";
import { Container } from "@/components/shared/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ProductCard } from "@/components/medicines/ProductCard";
import { FadeIn } from "@/components/shared/MotionPrimitives";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function generateStaticParams() {
  return approvedMedicines.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = approvedMedicines.find((m) => m.slug === slug);
  if (!product) return { title: "Preparation Not Found" };

  return {
    title: product.name,
    description: `${product.name} — ${product.category}. ${product.description}`,
    alternates: { canonical: `/medicines/${product.slug}` },
  };
}

export default async function MedicineDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = approvedMedicines.find((m) => m.slug === slug);

  if (!product) {
    notFound();
  }

  const related = approvedMedicines
    .filter((m) => m.slug !== product.slug && m.category === product.category)
    .slice(0, 4);

  const whatsappMessage = `Namaskaram. I would like to enquire about availability and confirmed details for: ${product.name} (${product.category}).`;

  return (
    <>
      <section className="bg-ivory py-12 sm:py-20">
        <Container>
          <Breadcrumbs
            theme="light"
            items={[
              { label: "Home", href: "/" },
              { label: "Medicines", href: "/medicines" },
              { label: product.name },
            ]}
          />

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Image Frame + Enquiry Guidance Card */}
            <FadeIn className="space-y-6 lg:col-span-5">
              <div className="relative">
                <div
                  className="pointer-events-none absolute -bottom-3 -right-3 top-3 left-3 hidden rounded-2xl border border-gold/45 sm:block"
                  aria-hidden="true"
                />
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-white bg-sand shadow-[0_20px_50px_rgba(5,45,27,0.12)] ring-1 ring-forest/15">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                </div>
              </div>

              {/* Balanced Left-Column Traditional Preparation & Enquiry Card */}
              <div className="rounded-2xl border border-forest/15 bg-white p-5 shadow-[0_10px_30px_rgba(5,45,27,0.05)]">
                <div className="flex items-center gap-2.5">
                  <span className="h-px w-6 bg-gold" aria-hidden="true" />
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                    Enquiry & Verification
                  </p>
                </div>
                <ul className="mt-3 space-y-2 text-xs text-charcoal/80">
                  <li className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 text-gold-dark"
                      aria-hidden="true"
                    />
                    <span>Current availability & confirmed pack sizes</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 text-gold-dark"
                      aria-hidden="true"
                    />
                    <span>Product labels & manufacturing details</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 text-gold-dark"
                      aria-hidden="true"
                    />
                    <span>Delivery & authorised practitioner enquiries</span>
                  </li>
                </ul>
                <div className="mt-4 flex items-center justify-between border-t border-sand pt-3 text-xs">
                  <span className="font-medium text-charcoal/70">
                    Direct Desk
                  </span>
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1.5 font-semibold text-forest hover:text-gold-dark"
                  >
                    <Phone
                      className="h-3.5 w-3.5 text-gold-dark"
                      aria-hidden="true"
                    />
                    <span>{siteConfig.phone}</span>
                  </a>
                </div>
              </div>
            </FadeIn>

            {/* Right Product Details Card */}
            <FadeIn delay={0.1} className="rounded-2xl border border-forest/20 bg-white p-6 shadow-[0_14px_40px_rgba(5,45,27,0.07)] sm:p-9 lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                {product.category}
              </p>
              <h1 className="mt-2 font-serif text-[clamp(1.85rem,3.5vw,2.85rem)] font-bold leading-[1.12] text-forest">
                {product.name}
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-charcoal/85 sm:text-base">
                {product.description}
              </p>

              {/* Structured Pack & Pricing Grid */}
              <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                <div className="rounded-xl border border-forest/15 bg-ivory/75 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-forest">
                    <Package
                      className="h-3.5 w-3.5 text-gold-dark"
                      aria-hidden="true"
                    />
                    <span>Pack Information</span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-charcoal/85">
                    {product.packInformation}
                  </p>
                </div>

                <div className="rounded-xl border border-forest/15 bg-ivory/75 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-forest">
                    <Tag
                      className="h-3.5 w-3.5 text-gold-dark"
                      aria-hidden="true"
                    />
                    <span>Availability & Pricing</span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-charcoal/85">
                    {product.indicativePrice}
                  </p>
                </div>
              </div>

              {/* Regulatory Note */}
              <div className="mt-6 rounded-xl border border-gold/30 bg-sand/55 p-4 text-xs leading-relaxed text-charcoal/85">
                <div className="flex items-center gap-2 font-semibold uppercase tracking-wider text-forest">
                  <ShieldAlert
                    className="h-4 w-4 text-gold-dark"
                    aria-hidden="true"
                  />
                  <span>Regulatory & Manufacturing Note</span>
                </div>
                <p className="mt-1.5">{product.regulatoryInformation}</p>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={buildWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-forest bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory shadow-sm transition-colors hover:bg-forest-light"
                >
                  <MessageCircle
                    className="h-4 w-4 text-gold"
                    aria-hidden="true"
                  />
                  <span>Enquire via WhatsApp</span>
                </a>
                <Link
                  href={`/contact?type=medicine&item=${encodeURIComponent(
                    product.name
                  )}`}
                  className="rounded-md border border-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition-colors hover:bg-sand/60"
                >
                  Enquiry Form
                </Link>
              </div>

              <div className="mt-7 border-t border-sand pt-5">
                <Link
                  href="/medicines"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-dark transition-colors hover:text-forest"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to All Medicines</span>
                </Link>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="bg-sand/65 py-16 sm:py-20">
          <Container>
            <h2 className="font-serif text-2xl font-bold text-forest sm:text-3xl">
              Related Preparations
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
