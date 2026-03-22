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
    <div className="page-shell space-y-12 pb-8 pt-8 sm:space-y-16 sm:pt-12">
      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="space-y-6">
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

        <div className="space-y-6">
          <Card className="h-full">
            <div className="mb-5 inline-flex rounded-2xl border border-amber-400/20 bg-amber-400/10 p-3 text-amber-300">
              <Target className="h-5 w-5" />
            </div>
            <CardTitle>Mission</CardTitle>
            <CardDescription className="mt-4 text-base leading-8 text-stone-200">
              To offer our customers competitive prices with utmost availability and convenience.
            </CardDescription>
          </Card>

          <Card className="h-full">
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

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Our Values"
          title="Principles that shape how Bellvince serves every client."
          description="These values anchor our procurement approach, customer relationships, and long-term growth."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {values.map((value) => (
            <Card key={value} className="h-full">
              <div className="mb-5 inline-flex rounded-2xl border border-amber-400/20 bg-amber-400/10 p-3 text-amber-300">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <CardDescription className="text-base leading-8 text-stone-200">
                {value}
              </CardDescription>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}

