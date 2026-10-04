import { Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Building2 } from "lucide-react";

interface PathCardProps {
  icon: React.ReactNode;
  tag: string;
  title: string;
  body: string;
  to: string;
  cta: string;
  emphasized?: boolean;
}

function PathCard({
  icon,
  tag,
  title,
  body,
  to,
  cta,
  emphasized = false,
}: PathCardProps) {
  return (
    <Link
      to={to}
      className={
        "group flex flex-col rounded-2xl border p-8 transition-all hover:-translate-y-1 hover:shadow-xl " +
        (emphasized
          ? "border-navy bg-navy text-navy-foreground"
          : "border-border bg-background text-navy hover:border-navy/30")
      }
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
      <h3 className="mt-2 text-2xl font-bold">{title}</h3>
      <p
        className={
          "mt-3 flex-1 text-base leading-relaxed " +
          (emphasized ? "text-navy-foreground/75" : "text-muted-foreground")
        }
      >
        {body}
      </p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
        {cta}
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export function RecoveryPathOptions() {
  return (
    <section className="py-24">
      <div className="container-page grid gap-8 lg:grid-cols-2">
        <PathCard
          icon={<ShieldCheck className="size-6" />}
          tag="For business owners"
          title="Recovery for Business Owners"
          body="When customers stop paying for goods on credit, we chase it - commission-only. No fee unless we recover."
          to="/solutions/recovery-business"
          cta="See business recovery"
        />
        <PathCard
          icon={<Building2 className="size-6" />}
          tag="For financial institutions"
          title="Enterprise Recovery"
          body="Structured, scalable recovery for banks, lenders, cooperatives, and fintechs managing delinquent loan portfolios."
          to="/solutions/recovery-enterprise"
          cta="See enterprise recovery"
          emphasized
        />
      </div>
    </section>
  );
}
