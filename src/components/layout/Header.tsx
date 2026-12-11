"use client";

import { useEffect, useRef, useState } from "react";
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
  const popoverRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const onDarkHero = isHome && !scrolled;

  const openPopover = (name: "location" | "phone") => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setActivePopover(name);
  };

  const scheduleClosePopover = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setActivePopover(null);
    }, 180);
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!activePopover) return;
    const handleOutside = (event: MouseEvent | TouchEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target as Node)
      ) {
        setActivePopover(null);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActivePopover(null);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [activePopover]);

  const isHeritageActive =
    pathname.startsWith("/siddha-alchemy") ||
    pathname.startsWith("/yoga-spirituality") ||
    pathname.startsWith("/academy");

  return (
    <motion.header
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`${
        isHome ? "fixed left-0 right-0 top-0" : "sticky top-0"
      } z-50 w-full`}
    >
      <div
        className={`relative border-b transition-all duration-300 ${
          scrolled
            ? "border-gold/25 bg-white/75 shadow-[0_8px_32px_rgba(5,45,27,0.08)] backdrop-blur-xl supports-[backdrop-filter]:bg-white/65"
            : isHome
            ? "border-transparent bg-transparent"
            : "border-gold/20 bg-ivory"
        }`}
      >
        <Container
          className={`flex items-center justify-between gap-3 transition-all duration-300 lg:gap-4 ${
            scrolled ? "h-16" : "h-[74px]"
          }`}
        >
          {/* Brand Logo + Wordmark */}
          <Link
            href="/"
            className="group flex min-w-0 shrink items-center gap-2 leading-none focus:outline-none sm:gap-2.5 lg:shrink-0"
          >
            <div className="relative h-8 w-8 shrink-0 sm:h-9 sm:w-9 lg:h-10 lg:w-10">
              <Image
                src="/images/brand/logo.png"
                alt={`${siteConfig.name} emblem`}
                fill
                priority
                className="object-contain transition-transform duration-300 group-hover:scale-105"
                sizes="40px"
              />
            </div>
            <div className="flex min-w-0 flex-col">
              <span
                className={`truncate whitespace-nowrap font-sans text-[13px] font-bold tracking-[0.06em] transition-colors duration-200 sm:text-[15px] lg:text-[16px] lg:tracking-[0.08em] ${
                  onDarkHero
                    ? "text-ivory group-hover:text-gold"
                    : "text-forest group-hover:text-forest-light"
                }`}
              >
                {siteConfig.name}
              </span>
              <span
                className={`mt-1 hidden items-center gap-1.5 whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.14em] transition-colors duration-200 lg:flex xl:text-[8.5px] xl:tracking-[0.16em] ${
                  onDarkHero ? "text-gold/90" : "text-gold-dark"
                }`}
              >
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-gold" />
                <span>Siddha Medicine • Alchemy • Yogic Wisdom</span>
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main Navigation"
            className="hidden items-center gap-4 lg:flex xl:gap-6"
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
                        onDarkHero
                          ? isActive
                            ? "text-gold"
                            : "text-ivory/90 hover:text-gold"
                          : isActive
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
                    onDarkHero
                      ? isActive
                        ? "text-gold"
                        : "text-ivory/90 hover:text-gold"
                      : isActive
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
          <div ref={popoverRef} className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <span
              className={`mr-1 hidden h-5 w-px transition-colors duration-200 lg:block ${
                onDarkHero ? "bg-white/25" : "bg-forest/15"
              }`}
              aria-hidden="true"
            />
            {/* Location Icon (click/tap dropdown on mobile & desktop, hover on mouse) */}
            <div
              className="relative"
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") openPopover("location");
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") scheduleClosePopover();
              }}
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.95 }}
                onClick={() =>
                  setActivePopover((prev) =>
                    prev === "location" ? null : "location"
                  )
                }
                aria-expanded={activePopover === "location"}
                aria-label={`Location: ${siteConfig.address.short}`}
                className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors duration-200 sm:h-9 sm:w-9 ${
                  activePopover === "location"
                    ? "border-white bg-forest text-white shadow-md"
                    : onDarkHero
                    ? "border-white/25 bg-white/10 text-ivory backdrop-blur-sm hover:border-white hover:bg-white/20"
                    : "border-forest/15 bg-white/90 text-forest shadow-sm hover:border-forest hover:bg-forest hover:text-white"
                }`}
              >
                <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              </motion.button>
              <AnimatePresence>
                {activePopover === "location" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="fixed right-4 top-[72px] z-50 w-64 sm:absolute sm:right-0 sm:top-full sm:pt-3"
                  >
                    <div className="rounded-xl border border-white/85 bg-forest-dark/95 p-4 text-xs text-ivory shadow-[0_20px_48px_rgba(3,36,23,0.42)] backdrop-blur-md">
                      <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory/80">
                        <MapPin className="h-3 w-3 text-white" aria-hidden="true" />
                        <span>Location</span>
                      </span>
                      <span className="mt-2 block text-[12.5px] leading-relaxed text-ivory">
                        {siteConfig.address.short}
                      </span>
                      <a
                        href={siteConfig.address.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setActivePopover(null)}
                        className="mt-3.5 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-white bg-white px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-forest transition-colors hover:border-gold hover:bg-gold hover:text-forest-dark"
                      >
                        <span>Open in Maps</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Phone Icon (click/tap confirm dropdown on mobile & desktop, hover on mouse) */}
            <div
              className="relative"
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") openPopover("phone");
              }}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") scheduleClosePopover();
              }}
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.95 }}
                onClick={() =>
                  setActivePopover((prev) => (prev === "phone" ? null : "phone"))
                }
                aria-expanded={activePopover === "phone"}
                aria-label={`Phone / WhatsApp: ${siteConfig.phone}`}
                className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors duration-200 sm:h-9 sm:w-9 ${
                  activePopover === "phone"
                    ? "border-white bg-forest text-white shadow-md"
                    : onDarkHero
                    ? "border-white/25 bg-white/10 text-ivory backdrop-blur-sm hover:border-white hover:bg-white/20"
                    : "border-forest/15 bg-white/90 text-forest shadow-sm hover:border-forest hover:bg-forest hover:text-white"
                }`}
              >
                <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              </motion.button>
              <AnimatePresence>
                {activePopover === "phone" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="fixed right-4 top-[72px] z-50 w-60 sm:absolute sm:right-0 sm:top-full sm:pt-3"
                  >
                    <div className="rounded-xl border border-white/85 bg-forest-dark/95 p-4 text-xs text-ivory shadow-[0_20px_48px_rgba(3,36,23,0.42)] backdrop-blur-md">
                      <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory/80">
                        <Phone className="h-3 w-3 text-white" aria-hidden="true" />
                        <span>Phone / WhatsApp</span>
                      </span>
                      <span className="mt-2 block text-[14px] font-semibold tracking-[0.02em] text-ivory">
                        {siteConfig.phone}
                      </span>
                      <a
                        href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                        onClick={() => setActivePopover(null)}
                        className="mt-3.5 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-white bg-white px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-forest transition-colors hover:border-gold hover:bg-gold hover:text-forest-dark"
                      >
                        <span>Call Now</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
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
                className={`group/cta relative inline-flex items-center gap-2 whitespace-nowrap rounded-md border px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] shadow-sm transition-colors xl:px-5 xl:text-xs xl:tracking-[0.16em] ${
                  onDarkHero
                    ? "border-white bg-white text-forest hover:border-gold hover:bg-gold hover:text-forest-dark"
                    : "border-forest bg-forest text-ivory hover:border-gold hover:bg-gold hover:text-forest-dark"
                }`}
              >
                <span>Enquire Now</span>
                <ArrowUpRight
                  className={`h-3.5 w-3.5 transition-all duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5 ${
                    onDarkHero
                      ? "text-forest-dark"
                      : "text-gold group-hover/cta:text-forest-dark"
                  }`}
                  aria-hidden="true"
                />
              </Link>
            </motion.div>

            <MobileNavigation onDark={onDarkHero} />
          </div>
        </Container>
      </div>
    </motion.header>
  );
}
