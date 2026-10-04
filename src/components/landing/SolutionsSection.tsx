import React from "react";
import { Link } from "@tanstack/react-router";
import {
  Store,
  ShoppingBag,
  BellRing,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import visualPattern from "@/assets/visual-pattern.svg";

export function SolutionsSection() {
  return (
    <section className="relative overflow-hidden py-24">
      <div
        aria-hidden
        className="absolute inset-0 opacity-100 pointer-events-none"
        style={{
          backgroundImage: `url(${visualPattern})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="container-page relative">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand">
              OUR SOLUTIONS
            </p>
            <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
              Everything You Need to Manage Credit with Confidence.
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground md:mt-7 text-base">
            From buying and selling on credit to tracking payments and recovering unpaid money, OnCRE helps you stay in control.
          </p>
          {/* Old copy:
          <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">Built for how you operate.</h2>
          */}
        </div>

        <div className="mt-12 space-y-8">
          {/* Featured Product — Trade Credit (image3.png) */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
              Featured product — Trade Credit
            </p>
            <div className="rounded-3xl bg-[#0A2563] text-white p-6 sm:p-10 shadow-lg relative overflow-hidden">
              <div className="relative z-10">
                <span className="inline-flex rounded-full bg-blue-500/25 border border-blue-400/30 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-200">
                  OUR FLAGSHIP PRODUCT
                </span>
                <h3 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight">
                  Trade Credit
                </h3>
                <p className="mt-2 text-lg font-semibold text-blue-200">
                  More Sales for Sellers. More Stock for Buyers.
                </p>
                <p className="mt-2 max-w-2xl text-sm sm:text-base text-blue-100/80 leading-relaxed">
                  A simpler way for businesses to buy and sell goods on credit, with clear payment terms, credit tracking, reminders, and recovery support when needed.
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white/10 border border-white/15 p-5 backdrop-blur-xs">
                    <div className="flex items-center gap-2.5 text-blue-200 font-bold text-base mb-2">
                      <Store className="h-5 w-5" />
                      <span>For Sellers</span>
                    </div>
                    <p className="text-xs sm:text-sm text-blue-100/70 leading-relaxed">
                      Offer goods on credit with greater confidence and keep track of every payment.
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/10 border border-white/15 p-5 backdrop-blur-xs">
                    <div className="flex items-center gap-2.5 text-blue-200 font-bold text-base mb-2">
                      <ShoppingBag className="h-5 w-5" />
                      <span>For Buyers</span>
                    </div>
                    <p className="text-xs sm:text-sm text-blue-100/70 leading-relaxed">
                      Get the goods you need to keep your business moving and pay on agreed terms.
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <Link
                    to="/solutions/trade-credit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors shadow-sm"
                  >
                    <span>Explore Trade Credit</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Standalone services (image4.png) */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
              Standalone services
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              {/* Tracking & Reminders */}
              <div className="flex flex-col justify-between rounded-2xl border border-border bg-white p-7 shadow-xs hover:border-brand/40 transition-colors">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-brand mb-5">
                    <BellRing className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    FOR BUSINESS OWNERS
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-navy">
                    Tracking &amp; Reminders
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    Already giving credit? Keep track of who owes you and remind customers when payment is due.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-border/60">
                  <Link
                    to="/solutions/tracking"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                  >
                    <span>Explore Tracking</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Recovery */}
              <div className="flex flex-col justify-between rounded-2xl border border-border bg-white p-7 shadow-xs hover:border-brand/40 transition-colors">
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-700 mb-5">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                    FOR BUSINESSES &amp; LENDERS
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-navy">
                    Recovery
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    Already owed money? Let our team handle the follow-up and help you recover unpaid debts.
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-border/60">
                  <Link
                    to="/solutions/recovery-business"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
                  >
                    <span>Explore Recovery</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Financial Institutions Banner Card */}
            <div className="mt-6 rounded-2xl border border-border bg-slate-900 text-white p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-sm">
              <div>
                <span className="inline-flex rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                  FOR FINANCIAL INSTITUTIONS
                </span>
                <h3 className="mt-2 text-lg font-bold text-white">
                  Managing overdue loans or member repayments?
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                  Our dedicated recovery team helps lenders, cooperatives, and financial institutions manage overdue accounts.
                </p>
              </div>
              <Link
                to="/solutions/recovery-enterprise"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-white px-5 py-2.5 text-xs font-semibold text-navy hover:bg-slate-100 transition-colors whitespace-nowrap self-start sm:self-auto shrink-0"
              >
                <span>Explore Enterprise Recovery</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SolutionCard({
  icon,
  tag,
  title,
  body,
  to,
  cta,
  emphasized = false,
}: {
  icon: React.ReactNode;
  tag: string;
  title: string;
  body: string;
  to: string;
  cta: string;
  emphasized?: boolean;
}) {
  return (
    <Link
      to={to}
      className={
        "group flex flex-col rounded-2xl border p-8 transition-all hover:-translate-y-1 hover:shadow-xl " +
        (emphasized
          ? "border-navy bg-navy text-navy-foreground"
          : "border-border bg-background text-navy hover:border-navy/30")
      }
      aria-label={`Learn more about ${title}`}
    >
      <div
        className={
          "inline-flex size-11 items-center justify-center rounded-lg " +
          (emphasized ? "bg-brand text-brand-foreground" : "bg-brand-tint text-brand")
        }
      >
        {icon}
      </div>
      <p
        className={
          "mt-6 text-xs font-semibold uppercase tracking-widest " +
          (emphasized ? "text-brand-soft" : "text-brand")
        }
      >
        {tag}
      </p>
      <h3 className="mt-2 text-xl font-bold">{title}</h3>
      <p
        className={
          "mt-3 flex-1 text-sm leading-relaxed " +
          (emphasized ? "text-navy-foreground/75" : "text-muted-foreground")
        }
      >
        {body}
      </p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
        {cta}
        <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}
