import type { Metadata } from "next";

import { ContactSection } from "@/components/sections/ContactSection";
import { PageIntro } from "@/components/sections/PageIntro";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a premium digital brand, product, immersive website, or AI experience project with NovaForge.",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Tell us what needs to feel alive."
        description="Send the shape of the opportunity, the pressure around the launch, and the kind of digital experience you want people to remember."
      />
      <ContactSection />
    </>
  );
}
