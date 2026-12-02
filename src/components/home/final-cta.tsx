import { ArrowRight, CalendarCheck, MessageCircle, Phone, Snowflake } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { WaveLine } from "@/components/ui/wave-line";
import { site } from "@/lib/site";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-white pb-16 md:pb-24" aria-labelledby="cta-title">
      <Container className="relative">
        <Reveal>
          <div className="relative overflow-hidden rounded-[3rem] bg-ink px-6 py-16 text-center shadow-card sm:px-12 md:py-20">
            {/* Shop sign backdrop */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute inset-0 bg-[url('/images/brandlogo.jpg')] bg-cover bg-[center_35%] opacity-25" />
              <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/85 to-ink" />
            </div>

            <WaveLine
              className="pointer-events-none absolute inset-x-0 top-6 h-14 opacity-40"
              color="#FFD24D"
            />

            <span className="absolute left-6 top-8 inline-flex -rotate-3 items-center gap-1.5 rounded-full bg-white/15 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-white ring-1 ring-white/30 sm:left-12">
              <Snowflake className="h-3.5 w-3.5 text-tang-400" aria-hidden="true" />
              Holiday bookings open
            </span>

            <span className="absolute right-6 top-10 hidden -rotate-6 rounded-full bg-tang-400 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-ink shadow-soft sm:inline-flex sm:right-12">
              No payment online
            </span>

            <div className="relative mx-auto max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-tang-400">
                Ready when you are
              </p>
              <h2
                id="cta-title"
                className="mt-5 font-heading text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl"
              >
                Your laundry,{" "}
                <span className="accent-word">sorted</span>.
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-lime-100">
                Schedule a pickup in two minutes — free collection, 24–48 hour
                turnaround, fresh clothes delivered back to your door.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`https://wa.me/${site.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[56px] items-center gap-2 rounded-full bg-[#25D366] px-9 text-base font-bold text-ink shadow-[0_10px_30px_-10px_rgba(37,211,102,0.6)] transition hover:-translate-y-0.5 hover:bg-[#1FBE5A]"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  WhatsApp us now
                </a>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="inline-flex min-h-[56px] items-center gap-2 rounded-full border-2 border-white/40 bg-white/10 px-9 text-base font-bold text-white transition hover:border-tang-400 hover:-translate-y-0.5"
                >
                  <Phone className="h-5 w-5 text-tang-400" aria-hidden="true" />
                  Call {site.phone}
                </a>
                <Link
                  href="/book"
                  className="group inline-flex min-h-[56px] items-center gap-2 px-2 text-base font-bold text-tang-400 transition hover:text-tang-300"
                >
                  Book a pickup online
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
