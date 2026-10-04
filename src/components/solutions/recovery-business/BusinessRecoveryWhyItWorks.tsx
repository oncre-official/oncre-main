import { Check, ShieldCheck } from "lucide-react";

export function BusinessRecoveryWhyItWorks() {
  const points = [
    "No technical knowledge needed - submit a form, we do the rest.",
    "Multiple contact channels - your debtor is reached wherever they respond.",
    "Relationship-protective - our agents are firm but professional.",
    "Full documentation - every interaction is recorded.",
    "No risk - commission only on successful recovery.",
  ];

  return (
    <section className="bg-brand-tint py-24">
      <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <ShieldCheck className="size-10 text-brand" />
          <h2 className="mt-4 text-3xl font-bold text-navy sm:text-4xl">
            Why it works for you.
          </h2>
        </div>
        <ul className="space-y-4">
          {points.map((b) => (
            <li key={b} className="flex items-start gap-3 text-navy">
              <Check className="mt-0.5 size-5 shrink-0 text-brand" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
