import type { Metadata } from "next";

import { AboutStory } from "@/components/sections/AboutStory";
import { ContactSection } from "@/components/sections/ContactSection";
import { PageIntro } from "@/components/sections/PageIntro";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { StatsSection } from "@/components/sections/StatsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet NovaForge, a senior digital creative agency for premium brand, product, motion, and immersive web launches.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About"
        title="A compact senior team built for ambitious digital launches."
        description="We combine strategic clarity, futuristic visual craft, motion design, and production engineering to create web experiences with real gravity."
      />
      <AboutStory />
      <StatsSection />
      <ProcessTimeline />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}
