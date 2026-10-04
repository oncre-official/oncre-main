import retailer from "@/assets/retailer.svg";
import market from "@/assets/market.svg";
import wholesales from "@/assets/wholesales.svg";

const AUDIENCES = [
  {
    title: "Shops & Retailers",
    body: "Track what your regulars owe and get automatic reminders sent when payment is due. No awkward asking required.",
    img: retailer,
  },
  {
    title: "Market Traders",
    body: "Replace the notebook. OnCRE works on WhatsApp - the same app your customers already use every day.",
    img: market,
  },
  {
    title: "Wholesalers & Distributors",
    body: "Monitor large outstanding balances across multiple buyers. Follow up professionally at scale, without damaging supply relationships.",
    img: wholesales,
  },
];

export function TrackingAudience() {
  return (
    <section className="py-24">
      <div className="container-page">
        <h2 className="max-w-2xl text-3xl font-bold text-navy sm:text-4xl">
          Built for every business that sells on credit.
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {AUDIENCES.map((c) => (
            <div
              key={c.title}
              className="group flex flex-col rounded-2xl border border-border bg-navy-foreground/5 p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
            >
              <h3 className="text-lg font-bold text-navy">{c.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground flex-grow">{c.body}</p>
              {c.img && (
                <div className="mt-6 flex justify-center overflow-hidden rounded-[20px]">
                  <img
                    src={c.img}
                    alt={c.title}
                    className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
