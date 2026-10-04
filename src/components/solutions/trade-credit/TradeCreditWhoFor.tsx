import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import wholesales from "@/assets/wholesales.svg";
import retailer from "@/assets/retailer.svg";

export function TradeCreditWhoFor() {
  return (
    <section className="py-24 bg-white border-b border-border">
      <div className="container-page">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">
            Who It's For
          </p>
          <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
            Whether you're buying or selling, credit should help your business grow.
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Card 1: For Sellers */}
          <div className="flex flex-col rounded-3xl border border-border bg-slate-50/50 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
              <img
                src={wholesales}
                alt="Shopkeeper offering credit"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-8 flex-1 flex flex-col justify-between">
              <div>
                <span className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand">
                  FOR SELLERS
                </span>
                <h3 className="mt-4 text-2xl font-bold text-navy">
                  Sell More. Give Credit with Confidence.
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  Offer goods on credit without losing control of your money.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    "Know your buyers before giving credit.",
                    "Get recommended credit limits.",
                    "Track every credit sale and repayment.",
                    "Get support when customers don't pay.",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm font-medium text-navy">
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-brand">
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <Link
                  to="/signup"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-3.5 text-sm font-semibold text-white transition-all hover:bg-navy shadow-xs"
                >
                  <span>Start Offering Credit</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Card 2: For Buyers */}
          <div className="flex flex-col rounded-3xl border border-border bg-slate-50/50 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="aspect-[16/9] w-full overflow-hidden bg-slate-100">
              <img
                src={retailer}
                alt="Retail buyers inspecting stock"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-8 flex-1 flex flex-col justify-between">
              <div>
                <span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800">
                  FOR BUYERS
                </span>
                <h3 className="mt-4 text-2xl font-bold text-navy">
                  Get the Stock You Need. Pay as Agreed.
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  Access goods on credit from participating suppliers and keep your business moving.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    "Stock up without paying everything upfront.",
                    "Trade without taking an expensive cash loan.",
                    "Know exactly what you owe and when to pay.",
                    "Build a record of your repayment history.",
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm font-medium text-navy">
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <Link
                  to="/signup"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-navy/20 bg-white py-3.5 text-sm font-semibold text-navy transition-all hover:bg-slate-50 shadow-xs"
                >
                  <span>Request Goods on Credit</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
