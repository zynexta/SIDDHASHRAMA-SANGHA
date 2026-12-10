"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "./Container";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface CTASectionProps {
  heading?: string;
  description?: string;
  whatsappMessage?: string;
}

export function CTASection({
  heading = "Connect with Siddhashrama Sangha",
  description = "For traditional medicine enquiries, specialised course admissions, educational programmes and institutional communication, reach out to us directly.",
  whatsappMessage,
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden bg-forest-dark py-24 text-ivory sm:py-28">
      {/* Full-Bleed Heritage Courtyard Background */}
      <Image
        src="/images/heritage/enquiries-courtyard.jpg"
        alt="Traditional Kerala heritage courtyard at Siddhashrama Sangha"
        fill
        className="object-cover object-center opacity-60"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-forest-dark/80 via-forest/70 to-forest-dark/90"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* Eyebrow flanked by gold lines */}
          <div className="flex items-center justify-center gap-3.5">
            <span className="h-px w-10 bg-gold/60" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
              Enquiries & Admissions
            </p>
            <span className="h-px w-10 bg-gold/60" aria-hidden="true" />
          </div>

          {/* Delicate Botanical Sprig */}
          <svg
            viewBox="0 0 80 20"
            className="mx-auto mt-2.5 h-4 w-16 text-gold/75"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M8 12 C26 10, 54 10, 72 8 M24 11 C22 6, 26 4, 30 7 M38 10 C36 5, 40 3, 44 6 M52 9 C50 4, 54 2, 58 5 M30 11 C32 16, 36 16, 38 12 M46 10 C48 15, 52 15, 54 11"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>

          <h2 className="mt-4 font-serif text-[clamp(2.1rem,4vw,3.35rem)] font-bold leading-[1.12] text-ivory">
            {heading}
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-ivory/85 sm:text-base">
            {description}
          </p>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <Link
              href="/contact?type=medicine"
              className="group/b1 inline-flex items-center gap-2 rounded-md border border-white bg-white px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest-dark shadow-lg transition-all hover:border-gold hover:bg-gold"
            >
              <span>Product Enquiries</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/b1:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/contact?type=course"
              className="group/b2 inline-flex items-center gap-2 rounded-md border border-white/25 bg-forest-dark/80 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory backdrop-blur-sm transition-all hover:border-gold hover:text-gold"
            >
              <span>Course Admissions</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/b2:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="group/b3 inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/10 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory backdrop-blur-md transition-all hover:border-gold hover:bg-white/15 hover:text-gold"
            >
              <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>WhatsApp Chat</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/b3:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Verified Contact Info Strip */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-ivory/80">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>{siteConfig.address.short}</span>
            </span>
            <span className="hidden text-gold/50 sm:inline">•</span>
            <a
              href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-gold"
            >
              <Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>{siteConfig.phone}</span>
            </a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
