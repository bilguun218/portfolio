import { AboutStory } from "./AboutStory";
import { ContactSection } from "./ContactSection";
import { Hero } from "./Hero";
import { PortfolioShowcase } from "./PortfolioShowcase";
import { ProcessTimeline } from "./ProcessTimeline";
import { ServicesSection } from "./ServicesSection";
import { StatsSection } from "./StatsSection";
import { TestimonialsSection } from "./TestimonialsSection";

export function HomePage() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <PortfolioShowcase />
      <AboutStory />
      <StatsSection />
      <ProcessTimeline />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
