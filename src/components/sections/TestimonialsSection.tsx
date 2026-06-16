"use client";

import { Quote } from "lucide-react";
import { motion } from "framer-motion";

import { GlassCard } from "@/components/ui";
import { testimonials } from "@/lib/data";
import { SectionHeader } from "./SectionHeader";

export function TestimonialsSection() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute left-1/2 top-16 h-96 w-96 -translate-x-1/2 rounded-full bg-neon-pink/10 blur-3xl" />
      <div className="container-custom relative z-10">
        <SectionHeader
          eyebrow="Clients"
          title="Built with founders, product teams, and brands that care about the details."
          align="center"
        />

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.08 }}
            >
              <GlassCard className="h-full p-6">
                <div className="relative z-10 flex h-full flex-col">
                  <Quote className="h-8 w-8 text-neon-cyan" />
                  <p className="mt-8 text-lg leading-8 text-white/78">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div className="mt-auto pt-10">
                    <p className="font-semibold text-white">
                      {testimonial.name}
                    </p>
                    <p className="mt-1 text-sm text-white/42">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
