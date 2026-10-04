import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import visualPattern from "@/assets/visual-pattern.svg";
import fram1 from "@/assets/fram1.svg";
import fram2 from "@/assets/fram2.svg";
import fram3 from "@/assets/fram3.svg";
import fram4 from "@/assets/fram4.svg";

export function TradeCreditHero() {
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

      <div className="relative z-10 container-page grid gap-12 py-20 lg:grid-cols-[1.1fr_1fr] items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase tracking-widest text-brand">
            ONCRE TRADE CREDIT
          </span>
          <h1 className="mt-4 text-4xl font-bold leading-tight text-navy sm:text-5xl lg:text-6xl">
            Buy More. Sell More.{" "}
            <span className="text-brand">Grow Through Credit.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
            A better way for businesses to buy and sell goods on credit. OnCRE helps sellers offer credit with confidence and buyers access the stock they need, with clear repayment terms and a structured system behind every transaction.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/signup"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-brand px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-navy shadow-sm"
            >
              Join OnCRE <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-navy/20 px-6 py-3.5 text-sm font-semibold text-navy hover:bg-background transition-colors"
            >
              Talk to Sales
            </Link>
          </div>
        </div>

        {/* 4-Image Grid */}
        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-brand/20 blur-2xl pointer-events-none" aria-hidden />
          <div className="relative grid grid-cols-2 gap-3.5">
            <div className="aspect-[4/3] overflow-hidden rounded-2xl shadow-sm">
              <img src={fram1} alt="Nigerian wholesale merchant" className="h-full w-full object-cover" />
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-full shadow-sm">
              <img src={fram2} alt="Retail store owner" className="h-full w-full object-cover" />
            </div>
            <div className="aspect-[4/3] overflow-hidden shadow-sm" style={{ borderRadius: "3rem 1rem 2rem 1rem" }}>
              <img src={fram3} alt="Trader managing orders" className="h-full w-full object-cover" />
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl shadow-sm">
              <img src={fram4} alt="Commerce market stock" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
