"use client";

import { motion } from "framer-motion";

import { GlassCard } from "@/components/ui";
import { processSteps } from "@/lib/data";
import { SectionHeader } from "./SectionHeader";

export function ProcessTimeline() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-white/12 to-transparent" />
      <div className="container-custom relative z-10">
        <SectionHeader
          eyebrow="Process"
          title="A focused path from signal to shipped experience."
          description="Our process keeps taste, scope, and engineering quality aligned from the first strategy session through launch."
          align="center"
        />

        <div className="relative mt-16 grid gap-4 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-neon-purple/0 via-neon-cyan/50 to-neon-purple/0 md:block" />
          {processSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.08 }}
              >
                <GlassCard className="relative min-h-[18rem] p-6">
                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="grid h-14 w-14 place-items-center rounded-lg border border-white/12 bg-background/70 shadow-glow">
                        <Icon className="h-6 w-6 text-neon-cyan" />
                      </span>
                      <span className="font-display text-3xl font-black text-white/10">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-10 font-display text-xl font-black text-white">
                      {step.title}
                    </h3>
                    <p className="mt-4 text-sm leading-6 text-white/54">
                      {step.description}
                    </p>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
