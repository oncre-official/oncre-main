import { Check } from "lucide-react";

export function EnterpriseWhyChoose() {
  const benefits = [
    "Dedicated agents - solely focused on your portfolio.",
    "Consistent process at scale - no case falls through.",
    "Real-time reporting - clear data on a regular cadence.",
    "Compliance-conscious - proportionate, documented, auditable.",
    "NDPR-compliant handling across every touchpoint.",
  ];

  return (
    <section className="py-24">
      <div className="container-page grid gap-10 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">
            Why enterprises choose OnCRE
          </p>
          <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
            Built for how NPL portfolios actually behave.
          </h2>
        </div>
        <ul className="space-y-4">
          {benefits.map((b) => (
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
