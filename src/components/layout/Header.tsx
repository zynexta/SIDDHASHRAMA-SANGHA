"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, MapPin, Phone } from "lucide-react";
import { mainNav, siteConfig } from "@/config/site";
import { Container } from "@/components/shared/Container";
import { MobileNavigation } from "./MobileNavigation";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activePopover, setActivePopover] = useState<"location" | "phone" | null>(
    null
  );
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHeritageActive =
    pathname.startsWith("/siddha-alchemy") ||
    pathname.startsWith("/yoga-spirituality") ||
    pathname.startsWith("/academy");

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 w-full"
    >
      <div
        className={`relative border-b transition-all duration-300 ${
          scrolled
            ? "border-gold/30 bg-ivory/95 shadow-[0_8px_30px_rgba(5,45,27,0.08)] backdrop-blur-md"
            : "border-gold/15 bg-ivory/98"
        }`}
      >
        <Container
          className={`flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled ? "h-16" : "h-20"
          }`}
        >
          {/* Brand Logo + Wordmark */}
          <Link
            href="/"
            className="group flex min-w-0 shrink items-center gap-2 leading-none focus:outline-none sm:gap-2.5 lg:shrink-0"
          >
            <div className="relative h-8 w-8 shrink-0 sm:h-10 sm:w-10 lg:h-11 lg:w-11">
              <Image
                src="/images/brand/logo.png"
                alt={`${siteConfig.name} emblem`}
                fill
                priority
                className="object-contain transition-transform duration-300 group-hover:scale-105"
                sizes="44px"
              />
            </div>
            <div className="flex min-w-0 flex-col">
              <span className="truncate whitespace-nowrap font-serif text-[13px] font-bold tracking-[0.04em] text-forest transition-colors duration-200 group-hover:text-forest-light sm:text-base sm:tracking-[0.06em] xl:text-lg">
                {siteConfig.name}
              </span>
              <span className="mt-1 hidden items-center gap-1.5 whitespace-nowrap text-[8.5px] font-medium uppercase tracking-[0.16em] text-gold-dark xl:flex">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold transition-transform duration-300 group-hover:scale-125" />
                <span>Siddha Medicine • Alchemy • Yogic Wisdom</span>
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
          >
            {mainNav.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : item.children
                  ? isHeritageActive
                  : pathname.startsWith(item.href);

              if (item.children) {
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setDropdownOpen((p) => !p)}
                      aria-expanded={dropdownOpen}
                      className={`relative inline-flex items-center gap-1 whitespace-nowrap py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors xl:text-xs xl:tracking-[0.14em] ${
                        isActive
                          ? "text-forest"
                          : "text-charcoal/85 hover:text-forest"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                          dropdownOpen ? "rotate-180 text-gold-dark" : ""
                        }`}
                        aria-hidden="true"
                      />
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-underline"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold"
                        />
                      )}
                    </button>

                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-0 top-full w-72 rounded-lg border border-gold/30 bg-ivory/98 p-2 shadow-xl backdrop-blur-md"
                        >
                          {item.children.map((child) => {
                            const childActive = pathname.startsWith(child.href);
                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={() => setDropdownOpen(false)}
                                className={`group/item block rounded-md px-4 py-3 transition-colors ${
                                  childActive
                                    ? "bg-sand/80"
                                    : "hover:bg-sand/60"
                                }`}
                              >
                                <span className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-forest">
                                  <span>{child.label}</span>
                                  <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 text-gold-dark opacity-0 transition-all duration-200 group-hover/item:translate-x-0 group-hover/item:opacity-100" />
                                </span>
                                {child.description && (
                                  <span className="mt-0.5 block text-xs text-charcoal/70">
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
                  className={`group/link relative whitespace-nowrap py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors xl:text-xs xl:tracking-[0.14em] ${
                    isActive
                      ? "text-forest"
                      : "text-charcoal/85 hover:text-forest"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold"
                    />
                  ) : (
                    <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gold/70 transition-all duration-300 group-hover/link:w-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Icon Actions, CTA & Mobile Menu */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <span
              className="mr-1 hidden h-5 w-px bg-forest/15 lg:block"
              aria-hidden="true"
            />
            {/* Location Icon (visible on mobile & desktop; popover on desktop) */}
            <div
              className="relative"
              onMouseEnter={() => setActivePopover("location")}
              onMouseLeave={() => setActivePopover(null)}
              onFocus={() => setActivePopover("location")}
              onBlur={() => setActivePopover(null)}
            >
              <motion.a
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.95 }}
                href={siteConfig.address.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Location: ${siteConfig.address.short}`}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-forest/20 bg-white/80 text-forest transition-colors duration-200 hover:border-forest hover:bg-forest hover:text-gold sm:h-9 sm:w-9"
              >
                <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              </motion.a>
              <AnimatePresence>
                {activePopover === "location" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.96 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="pointer-events-none absolute right-0 top-full z-50 mt-2.5 hidden w-64 border border-gold/35 bg-forest-dark px-4 py-3 text-xs text-ivory shadow-xl lg:block"
                  >
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
                      Location
                    </span>
                    <span className="mt-1 block leading-snug text-ivory/95">
                      {siteConfig.address.short}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Phone Icon (visible on mobile & desktop; popover on desktop) */}
            <div
              className="relative"
              onMouseEnter={() => setActivePopover("phone")}
              onMouseLeave={() => setActivePopover(null)}
              onFocus={() => setActivePopover("phone")}
              onBlur={() => setActivePopover(null)}
            >
              <motion.a
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.95 }}
                href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                aria-label={`Phone / WhatsApp: ${siteConfig.phone}`}
                className="relative flex h-8 w-8 items-center justify-center rounded-full border border-forest/20 bg-white/80 text-forest transition-colors duration-200 hover:border-forest hover:bg-forest hover:text-gold sm:h-9 sm:w-9"
              >
                <span className="absolute inset-0 animate-ping rounded-full border border-gold/40 opacity-20" />
                <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              </motion.a>
              <AnimatePresence>
                {activePopover === "phone" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.96 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className="pointer-events-none absolute right-0 top-full z-50 mt-2.5 hidden w-52 border border-gold/35 bg-forest-dark px-4 py-3 text-xs text-ivory shadow-xl lg:block"
                  >
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-gold">
                      Phone / WhatsApp
                    </span>
                    <span className="mt-1 block font-medium text-ivory/95">
                      {siteConfig.phone}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <motion.div
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="hidden lg:block"
            >
              <Link
                href="/contact"
                className="group/cta relative inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-forest bg-forest px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-ivory shadow-sm transition-colors hover:border-gold hover:bg-gold hover:text-forest-dark xl:px-5 xl:text-xs xl:tracking-[0.16em]"
              >
                <span>Enquire Now</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-gold transition-all duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5 group-hover/cta:text-forest-dark"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>

            <MobileNavigation />
          </div>
        </Container>
      </div>
    </motion.header>
  );
}
