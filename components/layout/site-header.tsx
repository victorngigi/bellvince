"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

import { companyName, navLinks } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { buttonStyles } from "@/components/ui/button";

export function SiteHeader(): React.JSX.Element {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-2xl">
      <div className="page-shell">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <span className="h-7 w-2 rounded-full bg-amber-300" />
              <span className="h-7 w-2 rounded-full bg-orange-500" />
              <span className="h-7 w-2 rounded-full bg-amber-600" />
            </span>
            <span className="text-sm font-semibold uppercase tracking-[0.28em] text-white sm:text-base">
              {companyName}
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-2 lg:flex">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-medium transition",
                    isActive ? "bg-white/10 text-white" : "text-stone-300 hover:text-white"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <Link href="/quote" className={buttonStyles({ variant: "primary", size: "md" })}>
              Request a Quote
            </Link>
          </div>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-amber-400/40 hover:bg-white/10 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((current) => !current)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <div
          id="mobile-menu"
          className={cn(
            "overflow-hidden transition-all duration-300 lg:hidden",
            open ? "max-h-96 pb-5" : "max-h-0"
          )}
        >
          <div className="panel-muted space-y-3 p-4">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "block rounded-2xl px-4 py-3 text-sm font-medium transition",
                    isActive
                      ? "bg-white/10 text-white"
                      : "bg-transparent text-stone-300 hover:bg-white/5 hover:text-white"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link href="/quote" className={buttonStyles({ variant: "primary", size: "md", className: "w-full" })}>
              Request a Quote
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

