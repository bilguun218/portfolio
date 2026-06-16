"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";

import { GlassCard } from "@/components/ui";
import { stats } from "@/lib/data";

function NumberTicker({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.65 });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;

    const controls = animate(0, value, {
      duration: 1.7,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplay(Number.isInteger(value) ? `${Math.round(latest)}` : latest.toFixed(1));
      },
    });

    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  return (
    <section className="relative py-16 md:py-24">
      <div className="container-custom">
        <div className="grid gap-4 md:grid-cols-4">
          {stats.map((stat) => (
            <GlassCard key={stat.label} className="p-6" hover={false}>
              <div className="relative z-10">
                <p className="font-display text-4xl font-black text-white md:text-5xl">
                  <NumberTicker value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-4 text-sm leading-6 text-white/52">
                  {stat.label}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
