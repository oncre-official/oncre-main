import { Check } from "lucide-react";

const BENEFITS = [
  "Never forget a debt - every credit sale is captured.",
  "Save time - reminders send themselves.",
  "Protect relationships - professional reminders, no awkwardness.",
  "Get paid faster - timely reminders mean faster payments.",
  "Make smarter credit decisions over time.",
];

export function TrackingBenefits() {
  return (
    <section className="py-24">
      <div className="container-page grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold text-navy sm:text-4xl">
            What you gain.
          </h2>
        </div>
        <ul className="space-y-4">
          {BENEFITS.map((b) => (
            <li key={b} className="flex items-start gap-3 text-navy">
              <Check className="mt-0.5 size-5 shrink-0 text-brand" />
              <span className="text-base">{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
