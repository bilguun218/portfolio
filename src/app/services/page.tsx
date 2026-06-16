import type { Metadata } from "next";

import { ContactSection } from "@/components/sections/ContactSection";
import { PageIntro } from "@/components/sections/PageIntro";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { ServicesSection } from "@/components/sections/ServicesSection";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Premium brand systems, digital products, immersive websites, AI experiences, and launch platforms by NovaForge.",
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Services"
        title="Strategy, design, motion, and engineering forged as one."
        description="NovaForge builds the full digital surface area for ambitious brands: identity, product interfaces, immersive websites, AI layers, and launch systems."
      />
      <ServicesSection full />
      <ProcessTimeline />
      <ContactSection />
    </>
  );
}
