import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import visualPattern from "@/assets/visual-pattern.svg";
import fram1 from "@/assets/fram1.svg";
import fram2 from "@/assets/fram2.svg";
import fram3 from "@/assets/fram3.svg";
import fram4 from "@/assets/fram4.svg";

export function TrackingHero() {
  return (
    <section className="relative overflow-hidden -mt-20 pt-20" style={{ backgroundColor: "#E5F1FF" }}>
      <div
        aria-hidden
        className="absolute inset-0 opacity-100 pointer-events-none"
        style={{
          backgroundImage: `url(${visualPattern})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="relative z-10 container-page grid gap-12 py-20 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">
            Tracking &amp; Reminders
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-navy sm:text-5xl lg:text-6xl">
            Track who owes you. Get paid without the chase.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            One simple system to record credit, send automatic reminders,
            and always know who still owes you.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-brand px-5 py-3 text-sm font-semibold text-brand-foreground hover:bg-navy"
            >
              Get Started - ₦5,000 <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 rounded-md border border-navy/20 px-5 py-3 text-sm font-semibold text-navy hover:bg-background"
            >
              See how it works
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-brand/25 blur-2xl" aria-hidden />
          <div className="relative grid grid-cols-2 gap-3">
            <div
              className="aspect-[4/3] overflow-hidden"
              style={{ borderRadius: "3rem 1rem 2rem 1rem" }}
            >
              <img
                src={fram3}
                alt="Merchant using phone"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl">
              <img
                src={fram4}
                alt="Retailer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl">
              <img
                src={fram1}
                alt="Nigerian shop owner"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-full">
              <img
                src={fram2}
                alt="Pharmacy owner"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
