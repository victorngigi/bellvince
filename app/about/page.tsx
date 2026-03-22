import type { Metadata } from "next";
import { CheckCircle2, Flag, Target } from "lucide-react";

import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { values } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About"
};

export default function AboutPage(): React.JSX.Element {
  return (
    <div className="page-shell space-y-16 pb-8 pt-8 sm:space-y-20 sm:pt-12">
      <section className="grid gap-8 xl:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.85fr)] xl:items-start">
        <Card className="space-y-6 lg:p-8 xl:space-y-8 xl:p-10">
          <SectionHeading
            eyebrow="About Us"
            title="A reliable Kenyan supply partner for the private and public sector."
            description="Bellvince Supplies Limited is structured around quality-led sourcing, dependable service, and procurement relationships that are built to last."
          />
          <CardDescription className="text-base leading-8 text-stone-200 sm:text-lg">
            Bellvince Supplies Limited is a registered Kenyan company. Since inception we have
            secured ourselves as one of the reliable general suppliers of goods and services.
            Founded by Ms Irene Wanjiru, who has passion for quality noted that she could extend
            her services to companies seeking affordability and at the same time seeking quality
            and reliability. We are dedicated to serve corporate companies in both the private and
            government sector having applied, qualified and registered in the AGPO&apos;s WOMEN
            CATEGORY. At Bellvince Supplies Limited, Our clients needs are put to the utmost
            precedence always.
          </CardDescription>
        </Card>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-1">
          <Card className="h-full lg:p-8">
            <div className="mb-5 inline-flex rounded-2xl border border-amber-400/20 bg-amber-400/10 p-3 text-amber-300">
              <Target className="h-5 w-5" />
            </div>
            <CardTitle>Mission</CardTitle>
            <CardDescription className="mt-4 text-base leading-8 text-stone-200">
              To offer our customers competitive prices with utmost availability and convenience.
            </CardDescription>
          </Card>

          <Card className="h-full lg:p-8">
            <div className="mb-5 inline-flex rounded-2xl border border-amber-400/20 bg-amber-400/10 p-3 text-amber-300">
              <Flag className="h-5 w-5" />
            </div>
            <CardTitle>Vision</CardTitle>
            <CardDescription className="mt-4 text-base leading-8 text-stone-200">
              To be the most customer-centric organization, where customers find quality and
              affordable goods and services.
            </CardDescription>
          </Card>
        </div>
      </section>

      <section className="space-y-10">
        <div className="max-w-4xl">
          <SectionHeading
            eyebrow="Our Values"
            title="Principles that shape how Bellvince serves every client."
            description="These values anchor our procurement approach, customer relationships, and long-term growth."
          />
        </div>
        <Card className="overflow-hidden lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <div className="space-y-4">
              <div className="inline-flex rounded-2xl border border-amber-400/20 bg-amber-400/10 p-3 text-amber-300">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <CardTitle className="text-2xl sm:text-3xl">Our Values</CardTitle>
              <CardDescription className="text-base leading-8 text-stone-200">
                Bellvince Supplies Limited is guided by practical principles that support
                long-term customer relationships, ethical business conduct, and reliable delivery.
              </CardDescription>
            </div>

            <div className="panel-muted p-5 sm:p-6">
              <ul className="space-y-4" aria-label="Company values">
                {values.map((value) => (
                  <li
                    key={value}
                    className="flex items-start gap-3 border-b border-white/10 pb-4 last:border-b-0 last:pb-0"
                  >
                    <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-amber-400/25 bg-amber-400/10 text-amber-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-base leading-8 text-stone-200">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
}
