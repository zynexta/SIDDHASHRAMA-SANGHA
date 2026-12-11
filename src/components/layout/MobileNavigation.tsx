"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { mainNav, siteConfig } from "@/config/site";

export function MobileNavigation({ onDark = false }: { onDark?: boolean }) {
  const [open, setOpen] = useState(false);
  const [heritageOpen, setHeritageOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className={`inline-flex h-9 w-9 items-center justify-center rounded-md border transition-colors sm:h-10 sm:w-10 ${
          onDark
            ? "border-white/30 bg-white/10 text-ivory backdrop-blur-sm hover:border-gold hover:bg-white/20"
            : "border-forest/25 bg-white/80 text-forest hover:border-forest hover:bg-sand"
        }`}
      >
        {open ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 right-0 top-full z-50 border-b border-gold/35 bg-ivory/98 px-5 pb-6 pt-4 shadow-[0_20px_50px_rgba(5,45,27,0.16)] backdrop-blur-md"
          >
            <nav
              aria-label="Mobile Navigation"
              className="flex flex-col space-y-1.5"
            >
              {mainNav.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : item.children
                    ? pathname.startsWith("/siddha-alchemy") ||
                      pathname.startsWith("/yoga-spirituality") ||
                      pathname.startsWith("/academy")
                    : pathname.startsWith(item.href);

                if (item.children) {
                  return (
                    <div
                      key={item.label}
                      className="rounded-lg border border-forest/10 bg-white/60 px-3.5 py-2"
                    >
                      <button
                        type="button"
                        onClick={() => setHeritageOpen((prev) => !prev)}
                        aria-expanded={heritageOpen}
                        className="flex w-full items-center justify-between py-1.5 text-left text-xs font-semibold uppercase tracking-[0.14em] text-forest"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-gold-dark transition-transform duration-200 ${
                            heritageOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {heritageOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22 }}
                            className="mt-1.5 flex flex-col space-y-1.5 overflow-hidden border-t border-sand pt-2"
                          >
                            {item.children.map((child) => {
                              const childActive = pathname.startsWith(
                                child.href
                              );
                              return (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  onClick={() => setOpen(false)}
                                  className={`rounded-md px-3 py-2 transition-colors ${
                                    childActive
                                      ? "bg-forest text-ivory"
                                      : "bg-ivory/70 text-charcoal/85 hover:bg-sand/70 hover:text-forest"
                                  }`}
                                >
                                  <span className="block text-xs font-semibold uppercase tracking-[0.12em]">
                                    {child.label}
                                  </span>
                                  {child.description && (
                                    <span
                                      className={`mt-0.5 block text-[11px] ${
                                        childActive
                                          ? "text-ivory/80"
                                          : "text-charcoal/65"
                                      }`}
                                    >
                                      {child.description}
                                    </span>
                                  )}
                                </Link>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                      isActive
                        ? "border-l-2 border-gold bg-white text-forest shadow-sm"
                        : "text-charcoal/85 hover:bg-white/70 hover:text-forest"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Quick Contact Strip */}
            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-gold/25 pt-4">
              <a
                href={siteConfig.address.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-forest/15 bg-white/80 px-3 py-2 text-[11px] font-medium text-forest"
              >
                <MapPin
                  className="h-3.5 w-3.5 shrink-0 text-gold-dark"
                  aria-hidden="true"
                />
                <span className="truncate">Palakkad, Kerala</span>
              </a>
              <a
                href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 rounded-lg border border-forest/15 bg-white/80 px-3 py-2 text-[11px] font-medium text-forest"
              >
                <Phone
                  className="h-3.5 w-3.5 shrink-0 text-gold-dark"
                  aria-hidden="true"
                />
                <span className="truncate">{siteConfig.phone}</span>
              </a>
            </div>

            <div className="mt-3.5">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory shadow-sm transition-colors hover:bg-forest-light"
              >
                <span>Enquire Now</span>
                <ArrowRight className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
