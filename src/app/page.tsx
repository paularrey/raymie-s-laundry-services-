import { Hero } from "@/components/home/hero";
import { ServiceExplorer } from "@/components/home/service-explorer";
import { FactsBand } from "@/components/home/stats";
import { HowItWorks } from "@/components/home/how-it-works";
import { QuoteBuilder } from "@/components/home/quote-builder";
import { VisitUs } from "@/components/home/visit-us";
import { Testimonials } from "@/components/home/testimonials";
import { FaqSection } from "@/components/home/faq";
import { ChristmasCard } from "@/components/home/christmas-card";
import { FinalCta } from "@/components/home/final-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServiceExplorer />
      <FactsBand />
      <HowItWorks />
      <QuoteBuilder />
      <VisitUs />
      <Testimonials />
      <FaqSection />
      <ChristmasCard />
      <FinalCta />
    </>
  );
}
