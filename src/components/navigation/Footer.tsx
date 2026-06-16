import Link from "next/link";

import { footerLinks, navItems } from "@/lib/data";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-background/70 backdrop-blur-2xl">
      <div className="container-custom py-12">
        <div className="grid gap-10 md:grid-cols-[1.2fr_.8fr_.8fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-lg border border-white/12 bg-white/[0.06] font-black text-white shadow-glow">
                NF
              </span>
              <span className="font-display text-xl font-black gradient-text">
                NovaForge
              </span>
            </Link>
            <p className="mt-5 max-w-md text-sm leading-6 text-white/58">
              A digital creative agency for brands that need product-grade
              engineering, cinematic motion, and unmistakable presence.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase text-white/42">
              Navigate
            </p>
            <div className="mt-5 grid gap-3">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-white/62 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase text-white/42">
              Launch
            </p>
            <div className="mt-5 grid gap-3">
              {footerLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/72 transition-colors hover:text-white"
                  >
                    {item.label}
                    <Icon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/36 sm:flex-row sm:items-center sm:justify-between">
          <p>NovaForge Studio. Crafted for ambitious digital launches.</p>
          <p>Los Angeles / London / Remote</p>
        </div>
      </div>
    </footer>
  );
}
