"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, CalendarCheck, Phone, TreePine, Star } from "lucide-react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useIsDecember } from "@/lib/use-is-december";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isDecember = useIsDecember();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-lime-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
      >
        Skip to main content
      </a>

      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-3 sm:pt-4">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div
          className={cn(
            "pointer-events-auto flex w-full items-center justify-between gap-3 rounded-full px-4 transition-all duration-300 sm:px-5",
            scrolled
              ? "h-14 bg-white/85 shadow-card backdrop-blur-xl ring-1 ring-lime-100/60"
              : "h-16 bg-white/75 shadow-soft backdrop-blur-md ring-1 ring-lime-100/60 sm:h-[4.25rem]"
          )}
        >
          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5"
            aria-label={`${site.name} home`}
          >
            <Image
              src="/logo-badge.svg"
              alt=""
              width={scrolled ? 34 : 40}
              height={scrolled ? 34 : 40}
              className="transition-all duration-300"
              priority
            />
            {isDecember && (
              <span
                className="relative -ml-1 hidden shrink-0 sm:block"
                aria-hidden="true"
                title="Merry Christmas"
              >
                <TreePine
                  className={cn(
                    "text-[#16a34a] transition-all duration-300",
                    scrolled ? "h-6 w-6" : "h-7 w-7"
                  )}
                  fill="#16a34a"
                  stroke="#0f7a35"
                />
                <Star
                  className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 fill-tang-400 text-tang-500 drop-shadow-[0_0_4px_rgba(255,210,77,0.9)]"
                  fill="#ffd24d"
                  strokeWidth={1.5}
                />
                {/* Ornaments */}
                <span className="absolute left-[5px] top-[11px] h-[5px] w-[5px] rounded-full bg-[#C81E37] shadow-[0_0_3px_rgba(200,30,55,0.6)]" />
                <span className="absolute right-[4px] top-[15px] h-[5px] w-[5px] rounded-full bg-[#ffd24d]" />
                <span className="absolute left-[9px] top-[19px] h-[4px] w-[4px] rounded-full bg-[#C81E37]" />
              </span>
            )}
            <span className="leading-none">
              <span className="block font-heading text-[1.05rem] font-extrabold tracking-tight text-ink">
                {site.name}
              </span>
              <span className="mt-0.5 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[0.22em] text-lime-700">
                <span className="h-1.5 w-1.5 rounded-full bg-[#25D366]" aria-hidden="true" />
                {site.hoursLabel}
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Primary" className="hidden items-center gap-0.5 xl:flex">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors",
                  isActive(item.href)
                    ? "bg-lime-100 text-ink"
                    : "text-body hover:bg-warm-100 hover:text-ink"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <a
              href={`tel:${site.phoneHref}`}
              aria-label={`Call ${site.name}`}
              className="hidden h-10 w-10 items-center justify-center rounded-full text-body transition hover:bg-warm-100 hover:text-lime-700 sm:inline-flex"
            >
              <Phone className="h-4.5 w-4.5" aria-hidden="true" />
            </a>

            <Link
              href="/book"
              className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-tang-400 to-lemon-300 px-5 py-2.5 text-[13px] font-bold text-ink shadow-glow-accent transition hover:-translate-y-0.5 hover:shadow-glow-accent sm:inline-flex"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Book a Pickup
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink transition hover:bg-warm-100 xl:hidden"
            >
              {open ? (
                <X className="h-5.5 w-5.5" aria-hidden="true" />
              ) : (
                <Menu className="h-5.5 w-5.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
        </div>
      </header>

      {/* Full-screen animated mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col bg-white/95 backdrop-blur-xl xl:hidden"
          >
            <div className="flex-1 overflow-y-auto px-6 pb-10 pt-28">
              <nav aria-label="Mobile" className="mx-auto max-w-md">
                <ul className="space-y-1">
                  {site.nav.map((item, i) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, x: -18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 * i, duration: 0.35 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={cn(
                          "block rounded-2xl px-5 py-4 font-heading text-2xl font-bold transition",
                          isActive(item.href)
                            ? "bg-lime-100 text-ink"
                            : "text-body hover:bg-warm-100 hover:text-ink"
                        )}
                      >
                        <span className="mr-3 font-sans text-xs font-bold text-lime-700">
                          0{i + 1}
                        </span>
                        {item.label}
                      </Link>
                    </motion.li>
                  ))}
                </ul>

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.42 }}
                  className="mt-8 space-y-3"
                >
                  <Link
                    href="/book"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-tang-400 to-lemon-300 px-6 py-4 text-sm font-bold text-ink shadow-glow-accent"
                  >
                    <CalendarCheck className="h-4.5 w-4.5" aria-hidden="true" />
                    Book a Pickup
                  </Link>
                  <a
                    href={`https://wa.me/${site.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 text-sm font-bold text-ink"
                  >
                    WhatsApp {site.phone}
                  </a>
                  <a
                    href={`tel:${site.phoneHref}`}
                    className="flex items-center justify-center gap-2 rounded-full border-2 border-lime-200 bg-white px-6 py-4 text-sm font-bold text-ink hover:border-lime-500"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Call {site.phone}
                  </a>
                </motion.div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
