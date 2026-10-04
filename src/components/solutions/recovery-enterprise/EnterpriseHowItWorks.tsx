export function EnterpriseHowItWorks() {
  const steps = [
    {
      title: "Onboard",
      body: "We agree scope, volume, pricing, and reporting cadence upfront.",
    },
    {
      title: "Submit in Bulk",
      body: "Upload your delinquent accounts - no case-by-case submission.",
    },
    {
      title: "Dedicated Recovery Desk",
      body: "A dedicated team works your cases through the full five-stage process.",
    },
    {
      title: "Live Reporting",
      body: "Track recovery rates and outstanding balances in real time.",
    },
    {
      title: "Closure & Reconciliation",
      body: "Every case closes with documentation and full reconciliation.",
    },
  ];

  return (
    <section className="bg-navy py-24 text-navy-foreground">
      <div className="container-page">
        <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">
          How enterprise recovery works.
        </h2>
        <p className="mt-4 max-w-2xl text-navy-foreground/70">
          A fully managed recovery operation built for lenders, cooperatives,
          and organisations with large delinquent portfolios.
        </p>
        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="rounded-2xl border border-navy-foreground/10 bg-navy-foreground/5 p-5"
            >
              <div className="text-2xl font-bold text-brand-soft/70">
                0{i + 1}
              </div>
              <p className="mt-2 text-sm font-semibold">{step.title}</p>
              <p className="mt-1 text-xs text-navy-foreground/60">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
