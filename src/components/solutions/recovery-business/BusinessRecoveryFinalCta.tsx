import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function BusinessRecoveryFinalCta() {
  return (
    <section className="bg-brand py-20 text-brand-foreground">
      <div className="container-page flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl font-bold sm:text-4xl">
            Let us get your money back.
          </h2>
          <p className="mt-2 text-brand-foreground/85">
            No recovery, no commission.
          </p>
        </div>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3 text-sm font-semibold text-navy-foreground hover:bg-navy/90"
        >
          Get Started <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
