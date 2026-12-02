"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Clock, MessageCircle, Snowflake } from "lucide-react";
import { site, whatsappHref, defaultWhatsAppMessage } from "@/lib/site";
import { CurrentYear } from "@/components/ui/current-year";
import { Container } from "@/components/ui/container";
import { WaveLine } from "@/components/ui/wave-line";
import { useIsDecember } from "@/lib/use-is-december";

const supportLinks = [
  { label: "Contact Us", href: "/contact" },
  { label: "FAQs", href: "/faqs" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];

/* Festive string-of-lights colours */
const lightColors = ["#e11d48", "#22c55e", "#ffd24d", "#4E9AD1"];

export function Footer() {
  const christmas = useIsDecember();

  return (
    <footer className="relative bg-ink text-lime-100">
      {/* Wave running across the top edge */}
      <div className="absolute inset-x-0 top-0 opacity-70">
        <WaveLine variant="divider" className="h-12" color="#FFD24D" animate={false} />
      </div>

      {/* Fairy lights (December only) */}
      {christmas && (
        <div aria-hidden="true" className="absolute inset-x-0 top-14 overflow-hidden">
          <div className="mx-auto h-px w-full max-w-4xl bg-white/25" />
          <div className="mx-auto -mt-[5px] flex max-w-4xl justify-between px-6">
            {Array.from({ length: 16 }).map((_, i) => (
              <span
                key={i}
                className="h-2.5 w-2.5 rounded-full"
                style={{
                  backgroundColor: lightColors[i % lightColors.length],
                  boxShadow: `0 0 10px ${lightColors[i % lightColors.length]}`,
                }}
              />
            ))}
          </div>
        </div>
      )}

      <Container className="relative pb-10 pt-28 md:pt-32">
        {/* Large wordmark */}
        <div className="mb-12 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white p-1.5 shadow-card">
              <Image
                src="/logo.jpeg"
                alt={`${site.name} logo`}
                width={48}
                height={48}
                className="h-full w-full rounded-xl object-cover"
              />
            </span>
            <div>
              <p className="font-heading text-4xl font-extrabold leading-none tracking-tight text-white md:text-5xl">
                {site.name}
              </p>
              <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.3em] text-tang-400">
                Wash · Fold · Deliver
              </p>
            </div>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-lime-200">
            {site.description} Open 24/7 — book any time, day or night.
          </p>
        </div>

        {/* Columns */}
        <div className="grid gap-10 border-t border-white/15 pt-10 md:grid-cols-2 lg:grid-cols-3">
          {/* Reach us */}
          <div>
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-tang-400">
              Reach Us
            </h2>
            <ul className="space-y-3.5 text-sm text-lime-200">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-tang-400" aria-hidden="true" />
                <span>{site.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-tang-400" aria-hidden="true" />
                <span className="flex flex-col">
                  <a href={`tel:${site.phoneHref}`} className="transition hover:text-white">
                    {site.phone}
                  </a>
                  <a href={`tel:${site.altPhoneHref}`} className="transition hover:text-white">
                    {site.altPhone}
                  </a>
                </span>
              </li>
              <li className="flex gap-3">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
                <a
                  href={whatsappHref(defaultWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  Chat on WhatsApp
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-tang-400" aria-hidden="true" />
                <span>
                  <span className="font-bold text-white">Open 24/7</span>
                  <br />
                  Every day, all day — book any time
                </span>
              </li>
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-tang-400">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-sm">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-lime-200 transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-tang-400">
              Support
            </h2>
            <ul className="space-y-2.5 text-sm">
              {supportLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-lime-200 transition hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow */}
          <div>
            <div className="mt-6 rounded-2xl bg-white/10 p-4 ring-1 ring-white/20 backdrop-blur">
              <p className="text-xs font-bold uppercase tracking-wider text-tang-400">
                Book in 2 minutes
              </p>
              <Link
                href="/book"
                className="mt-2 inline-flex text-sm font-bold text-white underline decoration-tang-400 decoration-2 underline-offset-4 transition hover:text-tang-300"
              >
                Schedule your pickup →
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-lime-300 md:flex-row">
          <p>
            © <CurrentYear /> {site.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-4">
            <Link href="/privacy" className="transition hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="transition hover:text-white">Terms &amp; Conditions</Link>
            <Link href="/faqs" className="transition hover:text-white">FAQs</Link>
          </p>
        </div>

        {/* Season's greeting (December only) */}
        {christmas && (
          <p className="mt-5 flex items-center justify-center gap-2 text-xs font-semibold text-tang-400">
            <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
            Season&apos;s Greetings from the Raymie&apos;s team — see you in the new year with fresh
            clothes.
            <Snowflake className="h-3.5 w-3.5" aria-hidden="true" />
          </p>
        )}

        {/* Footer credit */}
        <p className="mt-4 text-center text-[11px] text-lime-300/80">
          {site.credit.split("ECHELON TECHNOLOGIES")[0]}
          <span className="font-bold text-white">ECHELON TECHNOLOGIES</span>
          {site.credit.split("ECHELON TECHNOLOGIES")[1] ?? ""}
        </p>
      </Container>
    </footer>
  );
}
