import type { Metadata } from "next";

import "./globals.css";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = {
  title: {
    default: "Bellvince Supplies Limited",
    template: "%s | Bellvince Supplies Limited"
  },
  description:
    "Bellvince Supplies Limited is a B2B and B2G supplies partner serving corporate and public institutions across medical, construction, office, branded, hardware, generator, and pump categories."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>): React.JSX.Element {
  return (
    <html lang="en">
      <body className="text-white antialiased">
        <div className="relative flex min-h-screen flex-col overflow-x-clip">
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute inset-x-0 top-0 h-[28rem] bg-radial-amber opacity-80" />
            <div className="absolute left-[-10rem] top-[24rem] h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />
            <div className="absolute right-[-6rem] top-[8rem] h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />
          </div>
          <SiteHeader />
          <main className="flex-1 pb-16">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}

