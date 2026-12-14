import Image from "next/image";
import { MapPin, Phone, Clock, Navigation, MessageCircle } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { site, whatsappHref, defaultWhatsAppMessage } from "@/lib/site";

/** Shop front, address and directions — the "come visit us" block. */
export function VisitUs() {
  const details: { icon: typeof MapPin; label: string; value: string; href?: string }[] = [
    { icon: MapPin, label: "Location", value: site.address },
    { icon: Clock, label: "Hours", value: "Open 24/7 — every day" },
    { icon: Phone, label: "Call us", value: "", href: `tel:${site.phoneHref}` },
  ];

  return (
    <Section id="visit" ariaLabelledBy="visit-title" className="bg-warm-100">
      <Container>
        <SectionHeader
          id="visit-title"
          eyebrow="Visit us"
          title="Come visit"
          accent="our shop"
          description="Walk in any time of day — or send a message and we'll confirm a pickup at your gate."
        />

        <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-2">
          {/* Info card */}
          <Reveal className="flex">
            <div className="flex w-full flex-col justify-between rounded-[2rem] bg-white p-8 shadow-card sm:p-10">
              <ul className="space-y-6">
                {details.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-lime-100 text-lime-700">
                      {href ? (
                        <a href={href} aria-label={label}>
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </a>
                      ) : (
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      )}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-bold uppercase tracking-[0.16em] text-muted">
                        {label}
                      </span>
                      {value ? (
                        <span className="mt-1 block font-heading text-base font-extrabold leading-snug text-ink">
                          {value}
                        </span>
                      ) : null}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(site.address)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="spring inline-flex min-h-[52px] items-center gap-2 rounded-full bg-tang-400 px-7 text-sm font-bold text-ink shadow-glow hover:bg-tang-300"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  Get directions
                </a>
                <a
                  href={whatsappHref(defaultWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="spring inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#25D366] px-7 text-sm font-bold text-ink shadow-[0_16px_40px_-14px_rgba(37,211,102,0.7)] hover:bg-[#1FBE5A]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp us
                </a>
              </div>
            </div>
          </Reveal>

          {/* Shop photo */}
          <Reveal delay={100} className="relative min-h-[22rem]">
            <div className="relative h-full min-h-[22rem] overflow-hidden rounded-[2rem] bg-lime-100 shadow-card">
              <Image
                src="/images/IMG-20261127-WA0025.jpg"
                alt="Raymie's Laundry Services shop front at night, in front of Gyado White House, Makurdi"
                fill
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-6 pt-16">
                <p className="font-heading text-lg font-extrabold text-white">
                  Front of Gyado White House
                </p>
                <p className="mt-1 text-sm text-white/80">Makurdi, Benue State</p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
