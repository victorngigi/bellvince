import type { Metadata } from "next";
import { FileText, Mail, Phone } from "lucide-react";

import { QuoteForm } from "@/components/quote/quote-form";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { quoteCategories } from "@/lib/site-data";
import { getSingleParam } from "@/lib/utils";

import { submitQuoteRequest } from "./actions";

export const metadata: Metadata = {
  title: "Request a Quote"
};

interface QuotePageProps {
  searchParams?: {
    status?: string | string[];
    category?: string | string[];
  };
}

const statusMessageMap: Record<string, { tone: string; message: string }> = {
  success: {
    tone: "border-emerald-400/30 bg-emerald-400/10 text-emerald-100",
    message:
      "Your request has been received by the demo Server Action. We are ready to review the details and follow up."
  },
  missing: {
    tone: "border-amber-400/30 bg-amber-400/10 text-amber-100",
    message: "Please complete all required fields before submitting your quote request."
  },
  "invalid-email": {
    tone: "border-amber-400/30 bg-amber-400/10 text-amber-100",
    message: "Please provide a valid official email address and submit the form again."
  },
  "invalid-category": {
    tone: "border-amber-400/30 bg-amber-400/10 text-amber-100",
    message: "Please choose a valid supply category from the list provided."
  }
};

export default function QuotePage({
  searchParams
}: QuotePageProps): React.JSX.Element {
  const status = getSingleParam(searchParams?.status);
  const category = getSingleParam(searchParams?.category);
  const alert = status ? statusMessageMap[status] : undefined;

  return (
    <div className="page-shell space-y-10 pb-8 pt-8 sm:space-y-12 sm:pt-12">
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <Card className="space-y-8">
          <SectionHeading
            eyebrow="Client Portal"
            title="Request a quote with a streamlined RFQ flow."
            description="Share your requirements, upload any official LPOs, and send your procurement request through a polished client-facing intake experience."
          />

          {alert ? (
            <div className={`rounded-2xl border px-4 py-4 text-sm leading-7 ${alert.tone}`}>
              <p>{alert.message}</p>
              {status === "success" && category ? (
                <p className="mt-2 font-medium text-white">Selected category: {category}</p>
              ) : null}
            </div>
          ) : null}

          <QuoteForm action={submitQuoteRequest} categories={quoteCategories} />
        </Card>

        <div className="space-y-6">
          <Card>
            <CardTitle className="text-2xl">RFQ Intake Overview</CardTitle>
            <CardDescription className="mt-4 text-base leading-8 text-stone-200">
              Use this quote funnel to submit product requirements, timelines, and supporting
              documents for review. The current submission flow is connected to a dummy Server
              Action only and does not store data in a database.
            </CardDescription>
          </Card>

          <Card className="space-y-5">
            <div className="flex items-start gap-4">
              <div className="rounded-2xl border border-amber-400/20 bg-amber-400/10 p-3 text-amber-300">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <CardTitle className="text-lg">Official Email</CardTitle>
                <CardDescription className="mt-2">
                  Use a monitored business address so any procurement follow-up can be routed
                  cleanly.
                </CardDescription>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="rounded-2xl border border-amber-400/20 bg-amber-400/10 p-3 text-amber-300">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <CardTitle className="text-lg">Phone Contact</CardTitle>
                <CardDescription className="mt-2">
                  Include a reachable number for quick clarification on quantities, timelines, or
                  delivery instructions.
                </CardDescription>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="rounded-2xl border border-amber-400/20 bg-amber-400/10 p-3 text-amber-300">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <CardTitle className="text-lg">LPO Upload</CardTitle>
                <CardDescription className="mt-2">
                  The drop zone is prepared for official LPO attachments so the frontend mirrors a
                  real client submission experience.
                </CardDescription>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}

