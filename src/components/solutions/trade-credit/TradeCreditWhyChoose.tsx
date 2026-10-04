import { TrendingUp, Wallet, Handshake } from "lucide-react";

export function TradeCreditWhyChoose() {
  return (
    <section className="py-24 bg-brand-tint border-b border-border">
      <div className="container-page">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">
            Why Businesses Choose OnCRE
          </p>
          <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
            More Sales. Better Cash Flow. Less Worry.
          </h2>
          <p className="mt-3 text-muted-foreground">
            Translating powerful credit features into the outcomes that matter most to your business.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-border bg-white p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-brand mb-6">
              <TrendingUp className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-navy">Grow Your Business Through Credit</h3>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Sellers can serve more buyers, while buyers can access the goods they need to keep trading without capital constraints.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-white p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 mb-6">
              <Wallet className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-navy">Keep Your Money Moving</h3>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Clear repayment terms, automated payment tracking, and scheduled reminders help reduce the disruption caused by unpaid credit.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-white p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 mb-6">
              <Handshake className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-bold text-navy">Protect the Relationships That Matter</h3>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Keep credit organized and manage repayments professionally without unnecessary conflict between buyers and sellers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
