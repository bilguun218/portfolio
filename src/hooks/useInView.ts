"use client";

import { useEffect, useRef, useState } from "react";

interface IntersectionOptions {
  threshold?: number | number[];
  margin?: string;
}

export const useInView = (options: IntersectionOptions = {}) => {
  const ref = useRef<HTMLElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        observer.unobserve(entry.target);
      }
    }, {
      threshold: options.threshold || 0.1,
      rootMargin: options.margin || "0px",
    });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [options.threshold, options.margin]);

  return [ref, isInView] as const;
};
