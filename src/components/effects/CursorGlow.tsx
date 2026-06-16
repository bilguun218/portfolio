"use client";

import { useEffect, useRef } from "react";

export const CursorGlow: React.FC = () => {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (glowRef.current) {
        glowRef.current.animate(
          {
            transform: `translate3d(${e.clientX - 96}px, ${e.clientY - 96}px, 0)`,
          },
          { duration: 550, fill: "forwards", easing: "cubic-bezier(.16,1,.3,1)" },
        );
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={glowRef}
      className="fixed left-0 top-0 z-30 hidden h-48 w-48 pointer-events-none rounded-full lg:block"
      style={{
        background:
          "radial-gradient(circle, rgba(180, 72, 255, 0.22) 0%, rgba(58, 169, 255, 0.13) 42%, transparent 72%)",
        filter: "blur(40px)",
      }}
    />
  );
};
