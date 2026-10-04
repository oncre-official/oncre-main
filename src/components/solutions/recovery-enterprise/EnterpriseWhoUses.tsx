export function EnterpriseWhoUses() {
  const useCases = [
    {
      title: "Microfinance Banks & Lenders",
      body: "Delinquent portfolios need consistent, documented follow-up your internal team can't sustain alone. We supplement or replace that function.",
    },
    {
      title: "Cooperative Societies",
      body: "Unpaid member loans affect your ability to lend to others. We handle follow-up so your staff can focus on running the cooperative.",
    },
    {
      title: "Fintech Lenders",
      body: "Automated messages only go so far. We handle the calls, escalations, and human contact your digital systems can't.",
    },
  ];

  return (
    <section className="bg-brand-tint py-24">
      <div className="container-page">
        <h2 className="max-w-2xl text-3xl font-bold text-navy sm:text-4xl">
          Who uses Enterprise Recovery.
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {useCases.map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-border bg-background p-6"
            >
              <h3 className="text-lg font-bold text-navy">{c.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
