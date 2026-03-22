import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";

import { buttonStyles } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { companyName, serviceCategories, whyChooseUs } from "@/lib/site-data";

export default function HomePage(): React.JSX.Element {
  return (
    <div className="page-shell space-y-16 pb-8 pt-8 sm:space-y-20 sm:pt-12">
      <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div className="space-y-8">
          <div className="space-y-5">
            <p className="eyebrow">Corporate Supply Excellence</p>
            <h1 className="max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              Enterprise-grade supply confidence for corporate and government buyers.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-stone-300 sm:text-lg">
              {companyName} supports institutions that need dependable sourcing, clear
              communication, and delivery discipline across essential procurement categories.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link href="/quote" className={buttonStyles({ size: "lg" })}>
              Request a Quote
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/about"
              className={buttonStyles({ variant: "secondary", size: "lg" })}
            >
              Explore Our Story
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="panel-muted p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-stone-400">Service Model</p>
              <p className="mt-3 text-lg font-semibold text-white">B2B and B2G procurement</p>
            </div>
            <div className="panel-muted p-5">
              <p className="text-xs uppercase tracking-[0.3em] text-stone-400">Operations Base</p>
              <p className="mt-3 flex items-center gap-2 text-lg font-semibold text-white">
                <MapPin className="h-4 w-4 text-amber-300" />
                Nairobi, Kenya
              </p>
            </div>
          </div>
        </div>

        <div className="panel relative overflow-hidden p-6 sm:p-8">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-400/18 via-transparent to-orange-500/12" />
          <div className="absolute -right-20 top-16 h-56 w-56 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="relative space-y-6">
            <div className="flex items-center justify-between rounded-full border border-white/10 bg-white/[0.04] px-4 py-3">
              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-300">
                Procurement Focus
              </span>
              <span className="rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-200">
                AGPO Ready
              </span>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-white sm:text-3xl">
                Supply capability designed for repeatable delivery.
              </h2>
              <p className="text-sm leading-7 text-stone-300 sm:text-base">
                From medical and construction essentials to office support, branded materials,
                hardware, generators, and pumps, Bellvince brings structure and responsiveness to
                high-stakes procurement.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {serviceCategories.map(({ title, icon: Icon }) => (
                <div
                  key={title}
                  className="rounded-3xl border border-white/10 bg-slate-950/70 p-4"
                >
                  <div className="mb-3 inline-flex rounded-2xl border border-amber-400/20 bg-amber-400/10 p-2 text-amber-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="text-sm font-medium leading-6 text-stone-100">{title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Trust banner">
        <div className="panel-muted flex flex-col gap-3 rounded-[28px] border-amber-400/20 bg-amber-400/8 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-amber-200">
            Trust Banner
          </p>
          <p className="text-base font-medium text-white sm:text-lg">
            AGPO Registered (Women Category) - Valid until 10/02/2027
          </p>
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Operational reliability that procurement teams can trust."
          description="Bellvince is built for clients who need clarity, speed, and dependable follow-through across every supply engagement."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {whyChooseUs.map(({ title, icon: Icon }) => (
            <Card key={title} className="h-full">
              <div className="mb-5 inline-flex rounded-2xl border border-amber-400/20 bg-amber-400/10 p-3 text-amber-300">
                <Icon className="h-5 w-5" />
              </div>
              <CardTitle className="text-lg leading-7">{title}</CardTitle>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeading
          eyebrow="Capabilities"
          title="A broad supply portfolio for institutional procurement."
          description="Bellvince supports recurring and project-based purchasing across sectors with a focused set of service lines."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {serviceCategories.map(({ title, icon: Icon }) => (
            <Card key={title} className="relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/40 to-transparent" />
              <div className="mb-5 inline-flex rounded-2xl border border-amber-400/20 bg-amber-400/10 p-3 text-amber-300">
                <Icon className="h-5 w-5" />
              </div>
              <CardTitle className="text-xl leading-8">{title}</CardTitle>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <div className="panel overflow-hidden">
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div className="space-y-4">
              <p className="eyebrow">Our Commitment</p>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                A partnership mindset, built around dependable delivery.
              </h2>
            </div>
            <div className="panel-muted border-amber-400/20 bg-white/[0.03] p-6 sm:p-7">
              <p className="text-base leading-8 text-stone-200 sm:text-lg">
                We are guided by quality, integrity, and reliability, with a strong focus on
                customer satisfaction. Our goal is to build long-term partnerships by delivering
                consistent and dependable supply solutions.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm text-stone-300">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-300" />
                  Consistent delivery discipline
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2">
                  <CheckCircle2 className="h-4 w-4 text-amber-300" />
                  Long-term procurement support
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

