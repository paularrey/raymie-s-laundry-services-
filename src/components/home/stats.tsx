import { Clock, Truck, Timer, MapPin } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/site";

const facts: { icon: LucideIcon; title: string; detail: string }[] = [
  { icon: Clock, title: "Open 24/7", detail: "Book any hour, any day" },
  { icon: Truck, title: "Free pickup & delivery", detail: "Within Makurdi" },
  { icon: Timer, title: "24–48h turnaround", detail: "Same-day on request" },
  { icon: MapPin, title: "Drop off at the shop", detail: site.shortAddress },
];

export function FactsBand() {
  return (
    <div className="relative bg-white py-12 md:py-14">
      <Container>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map(({ icon: Icon, title, detail }) => (
            <li
              key={title}
              className="flex items-start gap-4 rounded-2xl border border-lime-200 bg-lime-50 px-5 py-5"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-lime-700 shadow-soft">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-heading text-sm font-extrabold uppercase tracking-wide text-ink">
                  {title}
                </span>
                <span className="mt-1 block text-sm text-muted">{detail}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
