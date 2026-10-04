import { ArrowDown } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Get Verified",
    desc: "The buyer provides their business details and identity verification.",
    badge: "Identity Setup",
  },
  {
    step: "02",
    title: "Credit Approved",
    desc: "The seller reviews OnCRE's recommended limit and approves the credit request.",
    badge: "Limit Assessed",
  },
  {
    step: "03",
    title: "Goods Supplied",
    desc: "The buyer receives goods and inventory under clear, agreed payment terms.",
    badge: "Inventory Released",
  },
  {
    step: "04",
    title: "Repayment Managed",
    desc: "OnCRE tracks payments and automatically dispatches WhatsApp and SMS reminders.",
    badge: "Automated Ledgers",
  },
  {
    step: "05",
    title: "Recovery Support",
    desc: "If payment is missed or delayed, OnCRE helps manage structured recovery.",
    badge: "Protected Settlement",
  },
];

export function TradeCreditHowItWorks() {
  return (
    <section className="relative overflow-hidden bg-[#0A193B] py-24 text-white">
      <div className="container-page relative max-w-4xl">
        <div className="text-center mb-16">
          <span className="text-xs uppercase tracking-widest text-blue-300 font-bold">
            PROCESS OVERVIEW
          </span>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            From the First Credit Request to the Final Payment.
          </h2>
          <p className="mt-3 text-sm text-blue-100/70 max-w-lg mx-auto">
            A simplified, transparent visual journey behind every Trade Credit transaction.
          </p>
        </div>

        {/* 5-Step Process Sequence */}
        <div className="space-y-4 relative">
          {STEPS.map((s, idx) => (
            <div key={s.step} className="flex flex-col items-center">
              <div className="w-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-blue-400/40 transition-colors">
                <div className="flex items-start sm:items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/20 text-blue-300 font-bold text-sm border border-blue-400/20">
                    {s.step}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-white">{s.title}</h3>
                    <p className="text-sm text-blue-100/70 mt-0.5">{s.desc}</p>
                  </div>
                </div>
                <span className="self-start sm:self-auto rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-blue-200 shrink-0">
                  {s.badge}
                </span>
              </div>
              {idx < 4 && (
                <div className="py-2 text-blue-400/60">
                  <ArrowDown className="h-4 w-4" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm font-medium text-blue-200/90 bg-white/5 py-3 px-6 rounded-full inline-block border border-white/10">
            ✨ Every completed transaction builds a clearer credit history.
          </p>
        </div>
      </div>
    </section>
  );
}
