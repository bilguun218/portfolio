"use client";

import { motion } from "framer-motion";

interface PageIntroProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <section className="relative overflow-hidden pb-16 pt-36 md:pb-20 md:pt-44">
      <div className="absolute inset-0 bg-radial-hero opacity-70" />
      <div className="container-custom relative z-10">
        <motion.p
          className="text-xs font-bold uppercase tracking-[0.34em] text-neon-cyan/80"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          className="mt-6 max-w-5xl font-display text-5xl font-black leading-[0.98] text-balance gradient-text md:text-7xl"
          initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.82, ease: [0.16, 1, 0.3, 1] }}
        >
          {title}
        </motion.h1>
        <motion.p
          className="mt-7 max-w-2xl text-lg leading-8 text-white/62"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.12 }}
        >
          {description}
        </motion.p>
      </div>
    </section>
  );
}
