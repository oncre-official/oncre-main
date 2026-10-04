export function BusinessRecoveryHowItWorks() {
  const steps = [
    {
      title: "Activate",
      body: "Pay ₦5,000 to activate your account - you're live immediately.",
    },
    {
      title: "Submit Your Case",
      body: "Tell us the debtor's details and what's owed. It takes 3 minutes.",
    },
    {
      title: "Recovery Desk Takes Over",
      body: "We contact your debtor and keep you updated as it progresses.",
    },
    {
      title: "You Get Paid",
      body: "Money goes to you, minus our fee. No recovery, no fee.",
    },
  ];

  return (
    <section className="py-24">
      <div className="container-page grid gap-10 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
            Submit your case. Our team takes over.
          </h2>
          <p className="mt-5 text-muted-foreground">
            You hear back when money is recovered.
          </p>
        </div>
        <ol className="space-y-4">
          {steps.map((s, i) => (
            <li
              key={s.title}
              className="flex gap-4 rounded-2xl border border-border p-5"
            >
              <div className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-tint text-sm font-bold text-brand">
                {i + 1}
              </div>
              <div>
                <h3 className="text-base font-semibold text-navy">
                  {s.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
