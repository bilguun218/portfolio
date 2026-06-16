"use client";

import { motion } from "framer-motion";

interface FloatingShapeProps {
  delay?: number;
  duration?: number;
  size?: "sm" | "md" | "lg";
  color?: string;
  className?: string;
}

export const FloatingShape: React.FC<FloatingShapeProps> = ({
  delay = 0,
  duration = 4,
  size = "md",
  color = "from-neon-purple to-neon-blue",
  className = "",
}) => {
  const sizes = {
    sm: "w-32 h-32",
    md: "w-48 h-48",
    lg: "w-64 h-64",
  };

  return (
    <motion.div
      className={`absolute rounded-full blur-3xl opacity-20 pointer-events-none ${sizes[size]} bg-gradient-to-r ${color} ${className}`}
      animate={{
        y: [-20, 20, -20],
        x: [-10, 10, -10],
      }}
      transition={{
        duration: duration,
        repeat: Infinity,
        delay: delay,
        ease: "easeInOut",
      }}
    />
  );
};
