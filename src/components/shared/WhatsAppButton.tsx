"use client";

import { motion } from "motion/react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function WhatsAppButton() {
  return (
    <motion.a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire with Siddhashrama Sangha on WhatsApp"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.5 }}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.96 }}
      className="group fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center gap-2.5 rounded-full border-2 border-forest/30 bg-white text-xs font-semibold uppercase tracking-[0.14em] text-forest shadow-[0_12px_32px_rgba(5,45,27,0.18)] transition-colors hover:border-forest hover:bg-ivory focus:outline-none focus:ring-2 focus:ring-forest focus:ring-offset-2 sm:h-auto sm:w-auto sm:px-4 sm:py-2.5"
    >
      {/* Subtle Live Pulse Ring */}
      <span
        className="pointer-events-none absolute inset-0 rounded-full border border-forest/25 animate-ping opacity-25"
        aria-hidden="true"
      />

      {/* Green-Bordered WhatsApp Badge with White Inside */}
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#16A34A] bg-white transition-transform duration-200 group-hover:scale-105">
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 fill-[#16A34A]"
          aria-hidden="true"
        >
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1.016-.328-1.734-.641-3.047-1.313-5.031-4.391-5.188-4.594-.156-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375.203 0 .406 0 .578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.156.328-.297.5-.156.172-.313.391-.453.516-.156.156-.313.313-.141.609.172.297.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.422 1.5.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.719.813 2.016.953.297.156.484.219.563.344.078.125.078.734-.172 1.438z" />
        </svg>
      </span>

      <span className="hidden sm:inline">WhatsApp</span>
    </motion.a>
  );
}
