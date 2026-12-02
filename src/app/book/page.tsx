import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import { CalendarCheck, MessageCircle, Wallet } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { BookingForm } from "@/components/forms/booking-form";
import { BookingSkeleton } from "./loading";

export const metadata: Metadata = {
  title: "Book a Pickup in Makurdi",
  description:
    "Book a laundry pickup with Raymie's in Makurdi in under two minutes — choose your service, pickup date and address, and confirm instantly on WhatsApp. No payment online.",
  alternates: { canonical: "/book" },
};

type Props = {
  searchParams: Promise<{ service?: string }>;
};

async function BookingPanel({ searchParams }: Props) {
  const params = await searchParams;
  return <BookingForm preselectedService={params.service ?? null} />;
}

export default function BookPage({ searchParams }: Props) {
  return (
    <>
      <PageHeader
        eyebrow="Book a pickup"
        title="Schedule your pickup in under two minutes"
        description="Pick your service, choose a date and address — we'll open WhatsApp with everything pre-filled and confirm your slot in minutes. No payment online."
        crumbs={[{ label: "Book a Pickup" }]}
      />

      <section className="bg-warm-50 py-14 sm:py-16" aria-label="Booking form">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div className="hidden lg:block">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-white shadow-card">
              <Image
                src="/images/washm-door.png"
                alt="Washing machine at the door of Raymie's Laundry Services"
                fill
                sizes="400px"
                className="object-cover"
                priority
              />
            </div>
            <ul className="mt-8 space-y-4">
              <li className="flex items-start gap-3 text-sm text-body">
                <CalendarCheck className="mt-0.5 h-5 w-5 shrink-0 text-lime-700" aria-hidden="true" />
                <span>
                  <strong className="text-ink">Free pickup &amp; delivery</strong> anywhere in
                  Makurdi — we collect straight from your door.
                </span>
              </li>
              <li className="flex items-start gap-3 text-sm text-body">
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#25D366]" aria-hidden="true" />
                <span>
                  <strong className="text-ink">Confirmed on WhatsApp</strong> — we reply with your
                  slot and final quote before we start.
                </span>
              </li>
              <li className="flex items-start gap-3 text-sm text-body">
                <Wallet className="mt-0.5 h-5 w-5 shrink-0 text-tang-600" aria-hidden="true" />
                <span>
                  <strong className="text-ink">No payment online</strong> — pay when your fresh
                  laundry is delivered.
                </span>
              </li>
            </ul>
          </div>

          <div className="mx-auto w-full max-w-2xl lg:max-w-none">
            <Suspense fallback={<BookingSkeleton />}>
              <BookingPanel searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
