"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MouseEvent, ReactNode, useRef, useState } from "react";

import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "secondary" | "outline";
  href?: string;
  ariaLabel?: string;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  onClick,
  className = "",
  variant = "primary",
  href,
  ariaLabel,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const baseClasses =
    "relative inline-flex min-h-14 items-center justify-center overflow-hidden rounded-lg px-7 py-4 text-base font-semibold transition-all duration-300";

  const variantClasses = {
    primary:
      "bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan text-white shadow-glow hover:shadow-glow-lg",
    secondary:
      "border border-white/12 bg-white/[0.07] text-white backdrop-blur-xl hover:border-neon-cyan/60 hover:bg-white/[0.1] hover:shadow-glow",
    outline:
      "border border-neon-purple/70 text-white hover:bg-neon-purple/10 hover:shadow-glow",
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return;

    ref.current?.style.setProperty("--x", `${event.clientX - bounds.left}px`);
    ref.current?.style.setProperty("--y", `${event.clientY - bounds.top}px`);

    setPosition({
      x: (event.clientX - bounds.left - bounds.width / 2) * 0.22,
      y: (event.clientY - bounds.top - bounds.height / 2) * 0.22,
    });
  };

  const content = (
    <>
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
      <span className="absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_var(--x,50%)_var(--y,50%),rgba(255,255,255,.35),transparent_28%)]" />
      <span className="absolute inset-px rounded-[7px] border border-white/10" />
    </>
  );

  return (
    <motion.div
      ref={ref}
      className="inline-flex"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPosition({ x: 0, y: 0 })}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 190, damping: 16, mass: 0.45 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {href ? (
        <Link
          href={href}
          aria-label={ariaLabel}
          className={cn(baseClasses, variantClasses[variant], "group", className)}
        >
          {content}
        </Link>
      ) : (
        <button
          aria-label={ariaLabel}
          className={cn(baseClasses, variantClasses[variant], "group", className)}
          onClick={onClick}
          type="button"
        >
          {content}
        </button>
      )}
    </motion.div>
  );
};
