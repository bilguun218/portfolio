"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { GlassCard } from "@/components/ui";
import { portfolio } from "@/lib/data";
import { SectionHeader } from "./SectionHeader";

export function PortfolioShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const rail = railRef.current;
    if (!section || !rail) return;

    const ctx = gsap.context(() => {
      const setup = () => {
        const distance = rail.scrollWidth - window.innerWidth + 48;
        if (window.innerWidth < 900 || distance <= 0) return;

        gsap.to(rail, {
          x: -distance,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      };

      setup();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-24 md:min-h-[220vh] md:py-0"
      id="portfolio-showcase"
    >
      <div className="absolute left-[-10rem] top-1/3 h-80 w-80 rounded-full bg-neon-blue/16 blur-3xl" />
      <div className="relative z-10 md:sticky md:top-0 md:flex md:min-h-screen md:flex-col md:justify-center md:overflow-hidden md:py-24">
        <div className="container-custom">
          <SectionHeader
            eyebrow="Portfolio"
            title="Launches that look cinematic and work like real software."
            description="Selected projects across fintech, AI, SaaS, and protocol brands where the brief demanded both presence and performance."
          />
        </div>

        <div className="mt-14 overflow-x-auto scrollbar-hide md:overflow-visible">
          <div
            ref={railRef}
            className="flex w-max gap-4 px-5 pb-4 sm:px-6 lg:px-[calc((100vw-80rem)/2+2rem)]"
          >
            {portfolio.map((item, index) => (
              <GlassCard
                key={item.title}
                className="portfolio-card h-[32rem] w-[min(84vw,35rem)] shrink-0 p-0"
              >
                <div className="relative z-10 flex h-full flex-col overflow-hidden rounded-lg">
                  <div
                    className={`relative h-60 bg-gradient-to-br ${item.tone}`}
                  >
                    <div className="absolute inset-0 bg-black/16" />
                    <div className="absolute left-7 top-7 grid gap-2">
                      <span className="h-2 w-28 rounded-full bg-white/55" />
                      <span className="h-2 w-44 rounded-full bg-white/24" />
                    </div>
                    <div className="absolute bottom-7 left-7 right-7 grid grid-cols-3 gap-3">
                      {[0, 1, 2].map((block) => (
                        <span
                          key={block}
                          className="h-20 rounded-lg border border-white/20 bg-black/18 backdrop-blur-lg"
                        />
                      ))}
                    </div>
                    <div className="absolute right-7 top-7 grid h-16 w-16 place-items-center rounded-lg border border-white/25 bg-white/14 backdrop-blur-xl">
                      <ArrowUpRight className="h-6 w-6 text-white" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-xs font-bold uppercase tracking-[0.28em] text-neon-cyan/80">
                        {item.category}
                      </p>
                      <span className="text-sm text-white/42">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-3xl font-black text-white">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-sm leading-6 text-white/58">
                      {item.description}
                    </p>
                    <div className="mt-auto pt-7">
                      <span className="rounded-lg border border-white/10 bg-white/[0.06] px-4 py-2 text-sm font-semibold text-white">
                        {item.metric}
                      </span>
                    </div>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
