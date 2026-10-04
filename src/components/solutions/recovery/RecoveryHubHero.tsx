import visualPattern from "@/assets/visual-pattern.svg";

export function RecoveryHubHero() {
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
          Debt Recovery
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          Get your money back - professionally.
        </h1>
        <p className="mt-6 text-lg text-navy-foreground/75">
          Whether you&rsquo;re a business owner with a handful of unpaid
          debts or a lender managing a full delinquent portfolio, our
          recovery team is built for how credit actually behaves in Nigeria.
        </p>
      </div>
    </section>
  );
}
