import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import visualPattern from "@/assets/visual-pattern.svg";

export function AboutInvestors() {
  return (
    <section className="relative overflow-hidden border-t border-border bg-brand-tint py-20">
      <div
        aria-hidden
        className="absolute inset-0 opacity-100 pointer-events-none"
        style={{
          backgroundImage: `url(${visualPattern})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="relative z-10 container-page grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">
            For Investors
          </p>
          <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
            Backing the infrastructure of Nigerian credit.
          </h2>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">
            We&rsquo;re building the credit control layer for a market that
            moves trillions of naira every year almost entirely without the
            tools to manage it properly. If you see the opportunity,
            we&rsquo;d love to talk.
          </p>
        </div>
        <div className="lg:justify-self-end">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3 text-sm font-semibold text-navy-foreground hover:bg-brand"
          >
            Get in Touch <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
