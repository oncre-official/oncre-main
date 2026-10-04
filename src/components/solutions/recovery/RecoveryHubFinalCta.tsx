import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function RecoveryHubFinalCta() {
  return (
    <section className="bg-brand py-20 text-brand-foreground">
      <div className="container-page flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <h2 className="text-3xl font-bold sm:text-4xl">
          Not sure which fits? Let&rsquo;s talk.
        </h2>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-md bg-navy px-6 py-3 text-sm font-semibold text-navy-foreground hover:bg-navy/90"
        >
          Contact Us <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
