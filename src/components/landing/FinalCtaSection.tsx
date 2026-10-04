import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function FinalCtaSection() {
  return (
    <>
      {/* Old copy:
      <section className="relative overflow-hidden bg-brand py-24 text-brand-foreground">
        <div className="container-page relative">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-bold leading-tight sm:text-5xl">
              Ready to stop losing money?
            </h2>
            <p className="mt-4 max-w-xl text-lg text-brand-foreground/85">
              Start today. Your first account takes less than two minutes to set up.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/solutions/tracking" className="...">Start Tracking My Credit</Link>
              <Link to="/solutions/recovery-business" className="...">Recover My Money</Link>
            </div>
          </div>
        </div>
      </section>
      */}
      <section className="relative overflow-hidden bg-brand py-24 text-brand-foreground">
        <div className="container-page relative">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-bold leading-tight sm:text-5xl">
              Ready to Grow Your Business Through Credit?
            </h2>
            <p className="mt-4 max-w-xl text-lg text-brand-foreground/85">
              Whether you&rsquo;re buying, selling, tracking payments, or recovering unpaid money, OnCRE helps you stay in control.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/solutions/trade-credit"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-semibold text-navy-foreground transition-colors hover:bg-navy/90"
              >
                Explore Trade Credit
                <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/solutions/recovery-business"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-brand-foreground/40 px-5 py-3 text-sm font-semibold text-brand-foreground transition-colors hover:bg-brand-foreground/10"
              >
                Recover My Money
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
