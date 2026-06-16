import type { Metadata, Viewport } from "next";

import "./globals.css";
import { Footer } from "@/components/navigation/Footer";
import { Navbar } from "@/components/navigation/Navbar";
import { CursorGlow, PageTransition, ParticleBackground } from "@/components/effects";
import { ScrollEffects } from "@/components/effects/ScrollEffects";

export const metadata: Metadata = {
  title: {
    default: "NovaForge | Digital Creative Agency",
    template: "%s | NovaForge",
  },
  description:
    "NovaForge is a premium digital creative agency building cinematic brands, products, immersive websites, and AI-powered experiences.",
  metadataBase: new URL("https://novaforge.studio"),
  openGraph: {
    title: "NovaForge | Digital Experiences That Feel Alive",
    description:
      "Futuristic brand systems, product interfaces, immersive web experiences, and launch platforms.",
    url: "https://novaforge.studio",
    siteName: "NovaForge",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#03030a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>
        <ParticleBackground />
        <CursorGlow />
        <ScrollEffects />
        <Navbar />
        <PageTransition>
          <main className="relative z-10">{children}</main>
          <Footer />
        </PageTransition>
      </body>
    </html>
  );
}
