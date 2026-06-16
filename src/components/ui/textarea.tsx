import * as React from "react";

import { cn } from "@/lib/utils";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => (
    <textarea
      className={cn(
        "flex min-h-36 w-full rounded-lg border border-white/10 bg-white/[0.055] px-4 py-3 text-sm text-white shadow-inner-glow transition-colors placeholder:text-white/36 focus:border-neon-cyan focus:outline-none focus:ring-2 focus:ring-neon-cyan/20",
        className,
      )}
      ref={ref}
      {...props}
    />
  ),
);
Textarea.displayName = "Textarea";

export { Textarea };
