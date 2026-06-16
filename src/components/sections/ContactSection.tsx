"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2, Send } from "lucide-react";
import { motion } from "framer-motion";

import { Button, GlassCard, Input, Textarea } from "@/components/ui";
import { contactOptions } from "@/lib/data";
import { SectionHeader } from "./SectionHeader";

export function ContactSection() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <section className="section-padding relative overflow-hidden" id="contact">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/40 to-transparent" />
      <div className="absolute right-[-12rem] top-1/4 h-96 w-96 rounded-full bg-neon-blue/16 blur-3xl" />
      <div className="container-custom relative z-10">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <SectionHeader
              eyebrow="Contact"
              title="Bring us a vision. We will give it voltage."
              description="Tell us what you are building, where the stakes are highest, and what has to feel different when people experience it."
            />

            <div className="mt-10 flex flex-wrap gap-3">
              {contactOptions.map((option) => (
                <span
                  key={option}
                  className="rounded-lg border border-white/10 bg-white/[0.055] px-4 py-2 text-sm text-white/62"
                >
                  {option}
                </span>
              ))}
            </div>
          </div>

          <GlassCard className="p-5 sm:p-7" hover={false}>
            <div className="relative z-10">
              {sent ? (
                <motion.div
                  className="grid min-h-[33rem] place-items-center text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div>
                    <CheckCircle2 className="mx-auto h-14 w-14 text-neon-cyan" />
                    <h3 className="mt-6 font-display text-3xl font-black text-white">
                      Signal received.
                    </h3>
                    <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-white/56">
                      We will review the brief and shape a sharp next step.
                    </p>
                    <Button
                      type="button"
                      variant="glass"
                      className="mt-8"
                      onClick={() => setSent(false)}
                    >
                      Send another
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <form className="grid gap-4" onSubmit={handleSubmit}>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="grid gap-2 text-sm font-medium text-white/68">
                      Name
                      <Input name="name" placeholder="Your name" required />
                    </label>
                    <label className="grid gap-2 text-sm font-medium text-white/68">
                      Email
                      <Input
                        type="email"
                        name="email"
                        placeholder="you@company.com"
                        required
                      />
                    </label>
                  </div>
                  <label className="grid gap-2 text-sm font-medium text-white/68">
                    Company
                    <Input name="company" placeholder="Company or studio" />
                  </label>
                  <label className="grid gap-2 text-sm font-medium text-white/68">
                    Budget
                    <select
                      name="budget"
                      className="h-12 rounded-lg border border-white/10 bg-white/[0.055] px-4 text-sm text-white shadow-inner-glow outline-none focus:border-neon-cyan focus:ring-2 focus:ring-neon-cyan/20"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select range
                      </option>
                      <option>$25k - $50k</option>
                      <option>$50k - $100k</option>
                      <option>$100k - $250k</option>
                      <option>$250k+</option>
                    </select>
                  </label>
                  <label className="grid gap-2 text-sm font-medium text-white/68">
                    Project
                    <Textarea
                      name="message"
                      placeholder="What are you launching?"
                      required
                    />
                  </label>
                  <Button type="submit" variant="neon" size="lg" className="mt-2">
                    Send Inquiry
                    <Send className="h-5 w-5" />
                  </Button>
                </form>
              )}
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
