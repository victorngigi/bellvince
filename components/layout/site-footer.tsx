import Link from "next/link";

import { footerText, navLinks } from "@/lib/site-data";

export function SiteFooter(): React.JSX.Element {
  return (
    <footer className="border-t border-white/10 bg-slate-950/80">
      <div className="page-shell py-10">
        <div className="panel-muted flex flex-col gap-6 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="max-w-3xl space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-300/80">
              Bellvince Supplies Limited
            </p>
            <p className="text-sm leading-7 text-stone-300">{footerText}</p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-3 text-sm text-stone-300">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-white/10 px-4 py-2 transition hover:border-amber-400/40 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

