import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import visualPattern from "@/assets/visual-pattern.svg";

export function BusinessRecoveryHero() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-[#001D57] -mt-20 pt-20 text-navy-foreground">
      <div
        aria-hidden
        className="absolute inset-0 opacity-100 pointer-events-none"
        style={{
          backgroundImage: `url(${visualPattern})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="relative z-10 container-page max-w-3xl py-20 lg:py-28">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand-soft">
          Recovery for Business Owners
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          Get your money back without chasing customers yourself.
        </h1>
        <p className="mt-6 text-lg text-navy-foreground/75">
          When customers stop paying for goods sold on credit, OnCRE helps
          you follow up professionally through a structured recovery process
          designed to recover money while protecting important business
          relationships with your customers.
        </p>

        <ul className="mt-8 space-y-2 text-sm text-navy-foreground/85">
          {[
            "No recovery, no commission",
            "WhatsApp updates throughout the process",
            "Built for Nigerian traders, retailers, and wholesalers",
          ].map((t) => (
            <li key={t} className="flex items-center gap-2">
              <Check className="size-4 text-brand-soft" />
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-brand px-5 py-3 text-sm font-semibold text-brand-foreground hover:bg-brand/90"
          >
            Let Us Get Your Money Back <ArrowRight className="size-4" />
          </Link>
          <Link
            to="/faq"
            className="inline-flex items-center gap-2 rounded-md border border-navy-foreground/25 px-5 py-3 text-sm font-semibold text-navy-foreground hover:bg-navy-foreground/10"
          >
            Read the FAQ
          </Link>
        </div>
      </div>
    </section>
  );
}
