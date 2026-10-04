import { Link } from "@tanstack/react-router";
import enterpriseImg from "@/assets/enterprise.jpg";
import visualPattern from "@/assets/visual-pattern.svg";
import { ArrowRight, Check } from "lucide-react";

export function EnterpriseHero() {
  return (
    <section className="relative overflow-hidden border-b border-border -mt-20 pt-20" style={{ backgroundColor: "#E5F1FF" }}>
      <div
        aria-hidden
        className="absolute inset-0 opacity-100 pointer-events-none"
        style={{
          backgroundImage: `url(${visualPattern})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="relative z-10 container-page grid gap-12 py-20 lg:grid-cols-[1.1fr_1fr] lg:py-28">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">
            For Financial Institutions
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-navy sm:text-5xl lg:text-6xl">
            Recovery infrastructure for delinquent loan portfolios.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            OnCRE helps lenders, cooperatives, and financial institutions
            manage overdue accounts through dedicated recovery operations,
            structured workflows, reporting, and portfolio-level recovery
            support.
          </p>

          <ul className="mt-6 grid gap-2 text-sm text-navy sm:grid-cols-2">
            {[
              "Dedicated recovery desk",
              "Bulk portfolio onboarding",
              "Reporting and reconciliation",
              "Built for scale",
            ].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check className="size-4 text-brand" />
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-navy px-5 py-3 text-sm font-semibold text-navy-foreground hover:bg-brand"
            >
              Speak to Sales <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
        <div className="overflow-hidden rounded-2xl border border-border">
          <img
            src={enterpriseImg}
            alt="Enterprise professional on the phone"
            width={1400}
            height={1000}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
