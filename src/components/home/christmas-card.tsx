"use client";

import Link from "next/link";
import { MessageCircle, CalendarCheck } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { site, whatsappHref, defaultWhatsAppMessage } from "@/lib/site";
import { useIsDecember } from "@/lib/use-is-december";

function GoldStar({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 0c.7 6.2 5.1 10.6 12 12-6.9 1.4-11.3 5.8-12 12-.7-6.2-5.1-10.6-12-12C6.9 10.6 11.3 6.2 12 0Z"
        fill="#E8B923"
      />
    </svg>
  );
}

function Bauble({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 56" className={className} aria-hidden="true">
      <rect x="17" y="1" width="10" height="8" rx="2.5" fill="#D4A017" />
      <circle cx="22" cy="34" r="19" fill="#C81E37" />
      <circle cx="22" cy="34" r="19" fill="none" stroke="#8F1224" strokeOpacity="0.35" strokeWidth="1.5" />
      <path d="M4.5 30h35" stroke="#F0C75E" strokeWidth="2.5" strokeOpacity="0.75" />
      <path d="M4.5 40h35" stroke="#F0C75E" strokeWidth="2.5" strokeOpacity="0.75" />
      <ellipse cx="15" cy="26" rx="5" ry="7" fill="#fff" opacity="0.22" transform="rotate(-25 15 26)" />
    </svg>
  );
}

/** Festive greeting card band — cream + gold + red, styled after a Christmas invite. */
export function ChristmasCard() {
  const isDecember = useIsDecember();
  if (!isDecember) return null;

  const stars = [
    { top: "8%", left: "6%", size: 26, opacity: 0.9 },
    { top: "18%", left: "22%", size: 14, opacity: 0.7 },
    { top: "10%", left: "46%", size: 18, opacity: 0.8 },
    { top: "22%", left: "72%", size: 24, opacity: 0.9 },
    { top: "8%", left: "88%", size: 16, opacity: 0.7 },
    { top: "70%", left: "10%", size: 18, opacity: 0.75 },
    { top: "82%", left: "30%", size: 14, opacity: 0.65 },
    { top: "76%", left: "64%", size: 22, opacity: 0.85 },
    { top: "86%", left: "84%", size: 16, opacity: 0.75 },
  ];

  return (
    <Section className="bg-white py-12 md:py-16" ariaLabelledBy="xmas-title">
      <Container>
        <Reveal>
          <div
            className="relative overflow-hidden rounded-[3rem] px-6 py-16 text-center shadow-card sm:px-14 md:py-20"
            style={{
              background:
                "radial-gradient(120% 90% at 50% 0%, #FFFDF6 0%, #FDF3DF 45%, #F8E6C4 100%)",
            }}
          >
            {/* Gold bokeh */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <span className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#F0C75E]/25 blur-3xl" />
              <span className="absolute -bottom-20 -right-16 h-64 w-64 rounded-full bg-[#E8B923]/20 blur-3xl" />
              {stars.map((s, i) => (
                <span
                  key={i}
                  className="absolute animate-pulse-soft"
                  style={{
                    top: s.top,
                    left: s.left,
                    opacity: s.opacity,
                    animationDelay: `${i * 0.4}s`,
                  }}
                >
                  <GoldStar size={s.size} />
                </span>
              ))}
            </div>

            {/* Bauble clusters */}
            <div aria-hidden="true" className="pointer-events-none absolute -left-4 -top-3 rotate-[-14deg] sm:left-4 sm:top-4">
              <Bauble className="h-20 w-16 sm:h-28 sm:w-22" />
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute -right-5 top-16 rotate-[12deg] sm:right-6 sm:top-20">
              <Bauble className="h-16 w-13 sm:h-24 sm:w-19" />
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-6 left-10 rotate-[18deg] sm:bottom-2 sm:left-20">
              <Bauble className="h-16 w-13 sm:h-20 sm:w-16" />
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-8 right-12 rotate-[-10deg] sm:bottom-1 sm:right-28">
              <Bauble className="h-20 w-16 sm:h-24 sm:w-19" />
            </div>

            <div className="relative mx-auto max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#A5751A]">
                Season&apos;s Greetings
              </p>
              <h2
                id="xmas-title"
                className="mt-4 font-heading text-4xl font-extrabold italic leading-[1.05] tracking-tight text-[#A51C1C] sm:text-5xl md:text-6xl"
                style={{ textShadow: "0 1px 0 rgba(255,255,255,0.8)" }}
              >
                Merry Christmas
              </h2>
              <div className="mx-auto mt-4 flex items-center justify-center gap-3">
                <span className="h-px w-14 bg-gradient-to-r from-transparent to-[#D4A017]" aria-hidden="true" />
                <GoldStar size={16} />
                <span className="h-px w-14 bg-gradient-to-l from-transparent to-[#D4A017]" aria-hidden="true" />
              </div>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#6B4E1E]">
                From all of us at {site.name} — thank you for letting us handle
                your laundry this year. We&apos;re open <strong className="text-[#A51C1C]">24/7</strong> through
                the holidays, with free pickup &amp; delivery across Makurdi.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={whatsappHref(defaultWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[54px] items-center gap-2 rounded-full bg-[#25D366] px-8 text-base font-bold text-ink shadow-[0_12px_34px_-12px_rgba(37,211,102,0.7)] transition hover:-translate-y-0.5 hover:bg-[#1FBE5A]"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Book on WhatsApp
                </a>
                <Link
                  href="/book"
                  className="inline-flex min-h-[54px] items-center gap-2 rounded-full border-2 border-[#D4A017] bg-white/80 px-8 text-base font-bold text-[#A51C1C] transition hover:-translate-y-0.5 hover:bg-white"
                >
                  <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                  Book a Pickup
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
