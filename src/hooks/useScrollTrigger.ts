import { useEffect, useRef } from "react";

export const useScrollTrigger = (callback: () => void, offset = 0) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const handleScroll = () => {
      const rect = element.getBoundingClientRect();
      const triggerPoint = window.innerHeight - offset;

      if (rect.top < triggerPoint) {
        callback();
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [callback, offset]);

  return elementRef;
};
