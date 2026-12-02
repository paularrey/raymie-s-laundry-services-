"use client";

import Image from "next/image";
import { MessageCircle, Truck, Sparkles, Package, WashingMachine } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { processSteps } from "@/data/process";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  message: MessageCircle,
  truck: Truck,
  machine: WashingMachine,
  sparkles: Sparkles,
  package: Package,
};

export function HowItWorks() {

  return (
    <Section id="how-it-works" ariaLabelledBy="how-title" className="bg-warm-100">
      <Container>
        <SectionHeader
          id="how-title"
          eyebrow="How it works"
          title="Four steps to"
          accent="fresh"
          description="Booking with Raymie's takes about two minutes — no queues, no guesswork, no weekend spent over a wash basin."
        />

        <div className="relative mt-16 grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-lime-100 shadow-card sm:aspect-[4/3] lg:aspect-[4/5]">
              <Image
                src="/images/IMG-20261127-WA0020.jpg"
                alt="Freshly washed laundry being sorted at Raymie's, Makurdi"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-4 rounded-2xl bg-white px-5 py-4 shadow-card ring-1 ring-lime-200 sm:left-8">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                Typical turnaround
              </p>
              <p className="mt-1 font-heading text-lg font-extrabold text-ink">
                24–48 hours
              </p>
            </div>
          </Reveal>

          <ol className="space-y-5">
            {processSteps.map(({ num, title, body, icon }, i) => {
              const Icon = iconMap[icon] ?? Sparkles;
              return (
                <Reveal key={num} delay={i * 90}>
                  <li className="glass flex items-start gap-4 rounded-[1.5rem] p-5 ring-1 ring-white/90">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-tang-400 to-lemon-300 text-ink shadow-glow">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-lime-700">
                        Step {num}
                      </p>
                      <h3 className="mt-0.5 font-heading text-lg font-extrabold text-ink">{title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{body}</p>
                    </div>
                  </li>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
