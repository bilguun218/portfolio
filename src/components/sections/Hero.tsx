"use client";

import { ArrowRight, Play, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

import { MagneticButton, RevealText } from "@/components/ui";
import { ThreeHeroScene } from "@/components/three/ThreeHeroScene";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-24">
      <div className="absolute inset-0 bg-radial-hero" />
      <div
        className="absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-aurora opacity-35 blur-3xl animate-aurora"
        data-parallax="0.12"
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
      <ThreeHeroScene />

      <div className="container-custom relative z-10 grid min-h-[calc(100vh-6rem)] items-center gap-12 pb-20 pt-10 md:grid-cols-[1fr_.8fr]">
        <div className="max-w-4xl">
          <motion.div
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.06] px-3 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-white/70 backdrop-blur-xl"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72 }}
          >
            <Sparkles className="h-4 w-4 text-neon-cyan" />
            Digital Creative Agency
          </motion.div>

          <RevealText
            text="We Build Digital Experiences That Feel Alive"
            className="mt-8 font-display text-5xl font-black leading-[0.96] text-balance gradient-text sm:text-6xl lg:text-8xl"
          />

          <motion.p
            className="mt-8 max-w-2xl text-lg leading-8 text-white/62 md:text-xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.52 }}
          >
            NovaForge blends high-end strategy, product engineering, cinematic
            motion, and immersive 3D to build digital worlds people remember.
          </motion.p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <MagneticButton href="/contact">
              Start a Project
              <ArrowRight className="h-5 w-5" />
            </MagneticButton>
            <MagneticButton href="/portfolio" variant="secondary">
              Watch the Work
              <Play className="h-5 w-5" />
            </MagneticButton>
          </div>
        </div>

        <motion.div
          className="relative hidden h-[34rem] md:block"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="absolute right-0 top-12 h-72 w-72 rounded-full orbital-ring" />
          <div className="absolute bottom-10 left-8 h-44 w-44 rounded-full orbital-ring" />
          <div className="absolute right-24 top-44 h-28 w-28 rounded-lg border border-white/10 bg-white/[0.06] shadow-glow backdrop-blur-xl animate-float" />
        </motion.div>
      </div>
    </section>
  );
}
