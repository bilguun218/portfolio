"use client";

import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <motion.div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
      initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
    >
      <p className="text-xs font-bold uppercase tracking-[0.32em] text-neon-cyan/80">
        {eyebrow}
      </p>
      <h2 className="mt-5 font-display text-4xl font-black leading-[1.04] text-balance text-white md:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="mt-6 text-base leading-7 text-white/58 md:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}
