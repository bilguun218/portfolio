"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

interface PageTransitionProps {
  children: React.ReactNode;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 1150);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-background"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="absolute inset-0 bg-radial-hero opacity-80" />
            <motion.div
              className="absolute h-64 w-64 rounded-full bg-neon-purple/20 blur-3xl"
              animate={{ scale: [1, 1.35, 1], opacity: [0.35, 0.7, 0.35] }}
              transition={{ duration: 1.4, repeat: Infinity }}
            />
            <div className="relative flex flex-col items-center gap-6">
              <motion.div
                className="grid h-20 w-20 place-items-center rounded-lg border border-white/15 bg-white/[0.06] text-2xl font-black text-white shadow-glow backdrop-blur-xl"
                animate={{ rotate: [0, 8, -8, 0], y: [0, -8, 0] }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                NF
              </motion.div>
              <div className="h-px w-48 overflow-hidden bg-white/10">
                <motion.div
                  className="h-full w-1/2 bg-gradient-to-r from-transparent via-neon-cyan to-transparent"
                  animate={{ x: ["-100%", "250%"] }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {children}
      </motion.div>
    </>
  );
};
