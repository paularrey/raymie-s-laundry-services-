import type { Metadata } from "next";
import Image from "next/image";
import { BadgeCheck, Users, Leaf, Award, Truck, Timer, Clock, ArrowRight } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeader } from "@/components/ui/section-header";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet Raymie's Laundry Services, Makurdi — founded by Raymond, our story, mission and values, and how we wash, press and deliver for families and businesses across Makurdi, Benue State.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    title: "Care",
    body: "Every item is sorted by colour and fabric and handled according to its care label — because your clothes aren't ours to ruin.",
    Icon: BadgeCheck,
  },
  {
    title: "Honesty",
    body: "Clear quotes confirmed before we start, honest turnaround times and no surprise fees at the door.",
    Icon: Award,
  },
  {
    title: "Respect",
    body: "Your bags are tracked from pickup to return, handled discreetly and never mixed with another customer's load.",
    Icon: Users,
  },
  {
    title: "Responsibility",
    body: "Eco-friendly detergents, efficient machines and careful sorting that keeps water use and waste down.",
    Icon: Leaf,
  },
];

const promises = [
  {
    title: "FREE PICKUP & DELIVERY",
    body: "Collected and returned anywhere in Makurdi at no extra cost — drop-off right at the shop, in front of Gyado White House.",
    Icon: Truck,
  },
  {
    title: "24–48H TURNAROUND",
    body: "Standard service returns fresh clothes within two days; same-day express available on request.",
    Icon: Timer,
  },
  {
    title: "OPEN 24/7",
    body: "Book any hour of any day — messages are answered around the clock, even when the machines are off.",
    Icon: Clock,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="A laundry built on care"
        accent="and consistency"
        description="Founded by Raymond and run by a small team in Makurdi, we believe clean clothes should feel effortless — from the first WhatsApp message to the moment fresh laundry reaches your door."
        crumbs={[{ label: "About" }]}
      />

      {/* Story */}
      <Section className="bg-white" ariaLabelledBy="story-title">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
            <Reveal className="relative">
              <div
                aria-hidden="true"
                className="absolute -left-10 -top-10 h-32 w-32 rounded-full bg-lime-100"
              />
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] bg-warm-100 shadow-card">
                <Image
                  src="/images/IMG-20261127-WA0024.jpg"
                  alt="Inside the Raymie's laundry facility"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-10 right-2 aspect-square w-36 overflow-hidden rounded-[1.5rem] border-4 border-white bg-warm-100 shadow-card sm:w-48">
                <Image
                  src="/images/workers.jpg"
                  alt="The Raymie's laundry team at work"
                  fill
                  sizes="192px"
                  className="object-cover"
                />
              </div>
              <Badge tone="accent" className="absolute -left-3 bottom-14 rotate-[-4deg] shadow-card">
                Since day one
              </Badge>
              <GlassCard className="absolute right-4 top-4 max-w-[11rem]">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                  Turnaround
                </p>
                <p className="mt-1 font-heading text-sm font-extrabold leading-snug text-ink">
                  24–48h for most laundry
                </p>
              </GlassCard>
            </Reveal>

            <Reveal delay={100}>
              <SectionHeader
                align="left"
                id="story-title"
                eyebrow="Our Story"
                title="The young man behind Raymie's"
              />
              <p className="mt-5 text-base leading-relaxed text-muted">
                This laundry was founded by{" "}
                <strong className="text-ink">Raymond</strong> — a young,
                innovative and resourceful man who looked at an everyday
                chore and asked why it still had to be so hard. He had seen
                how many hours families, students and busy workers in Makurdi
                lose every week to washing, and he was convinced there was a
                better way.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                So he built one. Starting from the shop in front of Gyado
                White House, Raymond set up a laundry run on three simple
                rules:{" "}
                <strong className="text-ink">
                  careful handling, honest pricing and genuine care
                </strong>
                . Booking happens on WhatsApp in under two minutes, machines
                run around the clock, and every garment is checked, folded
                and returned like it belongs to family.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                That same resourceful spirit still shapes everything we do —
                new ideas tried first, problems solved the same day, and a
                team that never says “that’s not possible.”
              </p>
              <ButtonLink href="/book" className="mt-8">
                Book a Pickup
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Mission / Vision */}
      <Section className="bg-warm-100" ariaLabelledBy="mv-title">
        <Container>
          <SectionHeader
            id="mv-title"
            eyebrow="Mission & Vision"
            title="What we're here to do"
            accent="do"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Reveal className="h-full">
              <div className="flex h-full flex-col rounded-[2rem] bg-white p-8 shadow-card sm:p-10">
                <Badge tone="primary">Our Mission</Badge>
                <p className="mt-6 text-lg leading-relaxed text-body">
                  To give people back their weekends — delivering reliable,
                  careful laundry with honest quotes, real turnaround
                  times and communication that never leaves you guessing.
                </p>
              </div>
            </Reveal>
            <Reveal delay={90} className="h-full">
              <div className="flex h-full flex-col rounded-[2rem] glass-strong rim-tang p-8 text-ink shadow-card sm:p-10">
                <Badge tone="accent">Our Vision</Badge>
                <p className="mt-6 text-lg leading-relaxed text-body">
                  To be the most trusted laundry brand in the country — where
                  booking a wash takes two minutes, and fresh, folded clothes
                  arrive back on time, every time.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Inside our shop */}
      <Section className="bg-white" ariaLabelledBy="shop-title">
        <Container>
          <SectionHeader
            id="shop-title"
            eyebrow="The shop"
            title="Inside our"
            accent="shop"
            description="Front of Gyado White House, Makurdi — machines running around the clock, with your load tracked from pickup to return."
          />
          <Reveal>
            <div className="relative mt-10 aspect-[16/9] w-full overflow-hidden rounded-[2rem] bg-warm-100 shadow-card sm:aspect-[21/9]">
              <Image
                src="/images/IMG-20261127-WA0019.jpg"
                alt="Inside Raymie's Laundry Services shop in Makurdi"
                fill
                sizes="(max-width: 1024px) 92vw, 1100px"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/55 to-transparent p-5 sm:p-7">
                <p className="font-heading text-sm font-extrabold text-white sm:text-base">
                  Front of Gyado White House, Makurdi — open 24/7
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Values */}
      <Section className="bg-lime-50" ariaLabelledBy="values-title">
        <Container>
          <SectionHeader
            id="values-title"
            eyebrow="Our Values"
            title="Care · Honesty · Respect · Responsibility"
            description="Four principles that decide how we hire, how we wash and how we deliver."
          />
          <div className="mt-12 grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <Reveal>
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-warm-100 shadow-card sm:aspect-[4/3] lg:aspect-[4/5]">
                <Image
                  src="/images/washm.jpg"
                  alt="Washing machine at Raymie's Laundry Services, Makurdi"
                  fill
                  sizes="(min-width: 1024px) 36vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <div>
              <Reveal delay={60}>
                <ul className="flex flex-wrap gap-3">
                  {values.map(({ title, Icon }, i) => (
                    <li key={title}>
                      <span
                        className={cn(
                          "inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold shadow-soft",
                          i % 2 === 0 ? "bg-warm-100" : "bg-white",
                          "text-ink"
                        )}
                      >
                        <Icon className="h-4 w-4 text-lime-700" aria-hidden="true" />
                        {title}
                      </span>
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={120}>
                <dl className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2">
                  {values.map(({ title, body }) => (
                    <div key={title} className="border-t-2 border-lime-700/15 pt-4">
                      <dt className="text-sm font-extrabold text-ink">{title}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-muted">{body}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* Promises */}
      <Section className="bg-warm-100" ariaLabelledBy="promise-title">
        <Container>
          <SectionHeader
            id="promise-title"
            eyebrow="Our Promises"
            title="What we guarantee"
            accent="guarantee"
            description="Three things we hold ourselves to on every single order."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {promises.map(({ title, body, Icon }, i) => (
              <Reveal key={title} delay={i * 70} className="h-full">
                <div className="flex h-full flex-col items-center rounded-2xl border-2 border-lime-200 bg-white p-8 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-lime-100 text-lime-700">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-sm font-extrabold uppercase tracking-wider text-ink">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA strip */}
      <Section className="relative bg-white">
        <Container className="text-center">
          <Reveal>
            <Badge tone="primary" className="mx-auto">
              Book online 24/7
            </Badge>
            <h2 className="mx-auto mt-5 max-w-2xl font-heading text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl md:text-5xl">
              Ready when you are
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-body">
              Schedule a pickup in under two minutes — or send us a message on
              WhatsApp and we&apos;ll take it from there.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href="/book" size="lg">
                Book a Pickup
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/contact" variant="white" size="lg">
                Contact us
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
