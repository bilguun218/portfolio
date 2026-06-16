"use client";

import { motion } from "framer-motion";
import type { ElementType } from "react";

interface RevealTextProps {
  text: string;
  delay?: number;
  className?: string;
  as?: ElementType;
}

export const RevealText: React.FC<RevealTextProps> = ({
  text,
  delay = 0,
  className = "",
  as: Tag = "div",
}) => {
  const words = text.split(" ");

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.02, delayChildren: delay }}
    >
      <Tag className={className}>
        {words.map((word, wordIndex) => (
          <span
            key={`${word}-${wordIndex}`}
            className="inline-block whitespace-nowrap"
          >
            {word.split("").map((char, charIndex) => (
              <motion.span
                key={`${char}-${wordIndex}-${charIndex}`}
                className="inline-block"
                variants={{
                  hidden: { opacity: 0, y: 24, filter: "blur(10px)" },
                  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
                }}
                transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
              >
                {char}
              </motion.span>
            ))}
            {wordIndex < words.length - 1 && (
              <span className="inline-block">&nbsp;</span>
            )}
          </span>
        ))}
      </Tag>
    </motion.div>
  );
};
