import type { Metadata } from "next";

import { ContactSection } from "@/components/sections/ContactSection";
import { PageIntro } from "@/components/sections/PageIntro";
import { PortfolioShowcase } from "@/components/sections/PortfolioShowcase";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected NovaForge digital product, fintech, AI, SaaS, and immersive web case studies.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageIntro
        eyebrow="Portfolio"
        title="Digital launches with cinematic presence and product-grade depth."
        description="A curated view of high-end digital systems built for companies that needed to look sharper, move faster, and feel more alive."
      />
      <PortfolioShowcase />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
