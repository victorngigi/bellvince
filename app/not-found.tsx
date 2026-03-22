import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";

export default function NotFound(): React.JSX.Element {
  return (
    <div className="page-shell flex min-h-[60vh] items-center py-16">
      <div className="panel w-full max-w-3xl p-8 sm:p-10">
        <p className="eyebrow">Page Not Found</p>
        <h1 className="mt-4 text-4xl font-semibold text-white">This page does not exist.</h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-stone-300">
          The page you requested could not be found. You can return to the homepage or go straight
          to the RFQ form.
        </p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link href="/" className={buttonStyles({ size: "lg" })}>
            Back to Home
          </Link>
          <Link href="/quote" className={buttonStyles({ variant: "secondary", size: "lg" })}>
            Request a Quote
          </Link>
        </div>
      </div>
    </div>
  );
}

