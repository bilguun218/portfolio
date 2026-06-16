"use client";

import { motion } from "framer-motion";
import { Gem, ShieldCheck, Zap } from "lucide-react";

import { GlassCard } from "@/components/ui";
import { SectionHeader } from "./SectionHeader";

const principles = [
  {
    icon: Gem,
    title: "Taste is infrastructure",
    text: "A premium product needs more than a nice surface. It needs hierarchy, rhythm, motion, language, and engineering to agree.",
  },
  {
    icon: Zap,
    title: "Velocity without blur",
    text: "We move fast through prototypes and production, then slow down where detail becomes trust.",
  },
  {
    icon: ShieldCheck,
    title: "Launches need calm",
    text: "Every handoff, QA pass, performance check, and content detail is built into the path to release.",
  },
];

export function AboutStory() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeader
            eyebrow="About"
            title="A studio for digital work that has to feel inevitable."
            description="NovaForge operates like a compact special projects team: senior strategy, cinematic design, motion craft, and production engineering in one focused loop."
          />

          <div className="grid gap-4">
            {principles.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <motion.div
                  key={principle.title}
                  initial={{ opacity: 0, x: 32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: index * 0.08 }}
                >
                  <GlassCard className="p-6">
                    <div className="relative z-10 flex gap-5">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.06]">
                        <Icon className="h-5 w-5 text-neon-cyan" />
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-black text-white">
                          {principle.title}
                        </h3>
                        <p className="mt-3 text-sm leading-6 text-white/54">
                          {principle.text}
                        </p>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
