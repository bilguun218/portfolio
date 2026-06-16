"use client";

import { motion } from "framer-motion";

import { GlassCard } from "@/components/ui";
import { services } from "@/lib/data";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./SectionHeader";

interface ServicesSectionProps {
  full?: boolean;
}

export function ServicesSection({ full = false }: ServicesSectionProps) {
  const visibleServices = full ? services : services.slice(0, 6);

  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute right-[-12rem] top-20 h-96 w-96 rounded-full bg-neon-purple/16 blur-3xl" />
      <div className="container-custom relative z-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow="Services"
            title="Systems with the polish of luxury and the rigor of product."
            description="We build the strategic layer, interface layer, motion layer, and technical layer together so the final experience feels expensive because it is deeply considered."
          />
          <motion.p
            className="max-w-sm text-sm leading-6 text-white/48"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            Strategy, design, motion, and engineering stay in the same room from
            first concept to final deploy.
          </motion.p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {visibleServices.map((service, index) => {
            const Icon = service.icon;

            return (
              <GlassCard
                key={service.title}
                className={cn(
                  "min-h-[21rem] p-6",
                  index === 1 && "xl:translate-y-8",
                  index === 4 && "xl:translate-y-8",
                )}
              >
                <div className="relative z-10 flex h-full flex-col">
                  <div className="flex items-start justify-between">
                    <div className="grid h-14 w-14 place-items-center rounded-lg border border-white/10 bg-white/[0.06] shadow-inner-glow">
                      <Icon className="h-6 w-6 text-neon-cyan" />
                    </div>
                    <span className="font-display text-5xl font-black text-white/[0.06]">
                      {service.eyebrow}
                    </span>
                  </div>
                  <div className="mt-auto pt-14">
                    <h3 className="font-display text-2xl font-black text-white">
                      {service.title}
                    </h3>
                    <p className="mt-4 text-sm leading-6 text-white/56">
                      {service.description}
                    </p>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
