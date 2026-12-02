import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container, Section } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { services } from "@/data/services";

/** Photo-card grid of services — each card links to its service page. */
export function ServiceExplorer() {
  return (
    <Section id="services" ariaLabelledBy="services-title" className="bg-lime-50">
      <Container>
        <SectionHeader
          id="services-title"
          eyebrow="Our Services"
          title="Everything your wardrobe"
          accent="needs"
          description="Specialist care under one roof — pick a service to see what's included and typical turnaround times."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service, i) => (
            <Reveal key={service.slug} delay={i * 50} className="h-full">
              <Link
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-warm-200 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:border-lime-300 hover:shadow-card"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-lime-100">
                  <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 300px"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-tang-800">
                    {service.category}
                  </span>
                  <h3 className="mt-1.5 font-heading text-lg font-extrabold tracking-tight text-ink">
                    {service.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-lime-700">
                    View details
                    <ArrowUpRight
                      className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-11 flex justify-center">
          <Link
            href="/services"
            className="spring inline-flex min-h-[52px] items-center gap-2 rounded-full bg-tang-400 px-8 text-sm font-bold text-ink shadow-glow transition hover:bg-tang-300"
          >
            View all services
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </Section>
  );
}
