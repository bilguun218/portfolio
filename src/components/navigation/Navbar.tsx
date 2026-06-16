"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { Button } from "@/components/ui";
import { navItems } from "@/lib/data";
import { cn } from "@/lib/utils";

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-background/58 backdrop-blur-2xl"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="container-custom flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative">
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-neon-purple to-neon-blue opacity-75 blur transition duration-300 group-hover:opacity-100" />
            <div className="relative rounded-lg bg-black px-4 py-2 text-lg font-black gradient-text">
              NF
            </div>
          </div>
          <span className="hidden text-lg font-black gradient-text sm:block">
            NovaForge
          </span>
        </Link>

        <div className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/[0.045] p-1 backdrop-blur-xl md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative rounded-md px-4 py-2 text-sm font-medium text-white/58 transition-colors duration-300 hover:text-white",
                pathname === item.href && "text-white",
              )}
            >
              {pathname === item.href && (
                <motion.span
                  className="absolute inset-0 rounded-md border border-white/10 bg-white/[0.08] shadow-inner-glow"
                  layoutId="nav-pill"
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </Link>
          ))}
        </div>

        <Button asChild variant="glass" className="hidden md:inline-flex">
          <Link href="/contact">
            Let&apos;s Talk
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>

        <button
          className="grid h-11 w-11 place-items-center rounded-lg border border-white/10 bg-white/[0.06] text-white md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
          type="button"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isOpen && (
        <motion.div
          className="border-t border-white/10 bg-background/92 backdrop-blur-2xl md:hidden"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="container-custom grid gap-2 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-4 py-3 text-white/68 transition-colors hover:bg-white/[0.06] hover:text-white",
                  pathname === item.href && "bg-white/[0.08] text-white",
                )}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button asChild variant="neon" className="mt-2">
              <Link href="/contact" onClick={() => setIsOpen(false)}>
                Let&apos;s Talk
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};
