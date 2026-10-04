import { TrendingUp, Handshake, Clock } from "lucide-react";

const REASONS = [
  {
    icon: <TrendingUp className="h-6 w-6 text-brand" />,
    title: "More Sales. More Room for Growth.",
    body: "Give credit with confidence, get the stock you need, and keep more money moving through your business.",
  },
  {
    icon: <Handshake className="h-6 w-6 text-brand" />,
    title: "Protect Trust While You Trade.",
    body: "Clear payment terms and professional follow-ups help sellers and buyers maintain good business relationships.",
  },
  {
    icon: <Clock className="h-6 w-6 text-brand" />,
    title: "Focus on Your Business, Not Follow-Up.",
    body: "Spend less time chasing payments and keeping records, and more time selling, serving customers, and growing your business.",
  },
];

export function WhyOncreSection() {
  return (
    <section className="border-t border-border bg-brand-tint py-24">
      <div className="container-page">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">
            WHY ONCRE
          </p>
          <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
            Built for Businesses That Run on Trust.
          </h2>
          {/* Old copy:
          <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
            Better recovery means a better business.
          </h2>
          */}
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {REASONS.map((b, i) => (
            <div
              key={i}
              className="rounded-2xl border border-border bg-background p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 mb-5">
                {b.icon}
              </div>
              <h3 className="text-xl font-bold text-navy leading-snug">{b.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed text-sm">
                {b.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
