const PROBLEMS = [
  "Customers owe you money and you've lost track of who, how much, and when.",
  "You feel uncomfortable asking for payment, so you keep delaying.",
  "Your records are scattered across notebooks, phone notes, and WhatsApp threads.",
  "Unpaid credit is affecting what you can buy and what you can pay.",
];

export function TrackingProblem() {
  return (
    <section className="py-24">
      <div className="container-page">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">
            The Problem
          </p>
          <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
            Sound familiar?
          </h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PROBLEMS.map((p, i) => (
            <div
              key={p}
              className="rounded-2xl border border-border bg-background p-6"
            >
              <div className="text-xs font-semibold text-brand">0{i + 1}</div>
              <p className="mt-3 text-base leading-relaxed text-navy">{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
