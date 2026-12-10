import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { MedicineProduct } from "@/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface ProductCardProps {
  product: MedicineProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const whatsappMessage = `Namaskaram. I would like to enquire about the traditional preparation: ${product.name} (${product.category}).`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-forest/25 bg-white shadow-[0_6px_22px_rgba(5,45,27,0.06)] ring-1 ring-inset ring-forest/5 transition-all duration-300 hover:-translate-y-1 hover:border-forest/65 hover:shadow-[0_16px_36px_rgba(5,45,27,0.12)]">
      <Link
        href={`/medicines/${product.slug}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-sand"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-forest-dark/45 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-50"
          aria-hidden="true"
        />
      </Link>

      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <p className="line-clamp-1 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-gold-dark sm:text-[10px]">
          {product.category}
        </p>
        <h3 className="mt-1 font-serif text-base font-bold leading-snug text-forest sm:text-[17px]">
          <Link
            href={`/medicines/${product.slug}`}
            className="line-clamp-1 transition-colors hover:text-gold-dark"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-[11px] leading-relaxed text-charcoal/75 sm:text-xs">
          {product.description}
        </p>

        {/* Bottom-pinned metadata & actions for uniform alignment */}
        <div className="mt-auto pt-3">
          <div className="border-t border-sand pt-2 text-[11px] text-charcoal/70">
            <span className="font-semibold text-forest">Pack:</span>{" "}
            {product.packInformation}
          </div>

          <div className="mt-2.5 flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
            <Link
              href={`/medicines/${product.slug}`}
              className="group/btn inline-flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-md border border-forest bg-forest px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.09em] text-ivory transition-colors hover:border-gold hover:bg-gold hover:text-forest-dark"
            >
              <span>View Details</span>
              <ArrowRight
                className="h-3 w-3 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            {product.enquiryAllowed && (
              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="group/enq inline-flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-md border border-forest/30 bg-ivory/40 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.09em] text-forest transition-colors hover:border-forest hover:bg-forest hover:text-ivory"
              >
                <MessageCircle
                  className="h-3 w-3 text-gold-dark transition-colors group-hover/enq:text-gold"
                  aria-hidden="true"
                />
                <span>Enquire</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
