import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { OnCreMark } from "@/components/OnCreLogo";
import fram1 from "@/assets/fram1.svg";
import fram2 from "@/assets/fram2.svg";
import fram3 from "@/assets/fram3.svg";
import fram4 from "@/assets/fram4.svg";
import visualPattern from "@/assets/visual-pattern.svg";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#001D4A] text-white -mt-20 pt-20">
      <div
        aria-hidden
        className="absolute inset-0 opacity-100"
        style={{
          backgroundImage: `url(${visualPattern})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="container-page relative grid gap-10 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-28">
        <div className="max-w-2xl">
          {/* New Copy from OnCRE_Website_Copy_v7_Benchmarked-update-website.md (image1) */}
          <span className="inline-flex items-center gap-2 rounded-full border border-navy-foreground/15 bg-navy-foreground/5 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-soft">
            <OnCreMark className="size-3.5 text-brand-soft" />
            CREDIT MANAGEMENT FOR NIGERIAN BUSINESSES
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Buy on Credit. Sell on Credit.
            <br />
            <span className="text-blue-400">Grow Your Business.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80 leading-relaxed">
            OnCRE helps Nigerian businesses buy and sell goods on credit with confidence. Sellers can manage credit and recover unpaid money, while buyers can access the goods they need and repay on agreed terms.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/solutions/trade-credit"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-white/90 shadow-sm"
            >
              Explore Trade Credit
              <ArrowUpRight className="size-4" />
            </Link>
            <Link
              to="/solutions/recovery-business"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              Recover My Money
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          {/* Old Hero Copy Kept for reference:
          <span className="inline-flex items-center gap-2 roundedfull border border-navy-foreground/15 bg-navy-foreground/5 px-3 py-1 text-xs font-medium uppercase tracking-widest text-brand-soft">
            Credit infrastructure for Nigeria
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Track Who Owes You.
            <br />
            <span className="text-blue-400">Get Your Money Back</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">
            OnCRE helps Nigerian businesses track what customers owe on goods sold on credit and recover it when they don't pay. For lenders and financial institutions, we bring structure and scale to delinquent loan portfolios.
          </p>
          */}
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-3xl bg-brand/25 blur-2xl" aria-hidden />
          <div className="relative grid grid-cols-2 gap-3">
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
          </div>
        </div>
      </div>
    </section>
  );
}
