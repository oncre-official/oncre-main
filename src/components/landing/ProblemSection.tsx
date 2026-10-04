import problem1 from "@/assets/problem.svg";
import problem2 from "@/assets/problem2.svg";
import problem3 from "@/assets/problem3.svg";
import problem4 from "@/assets/problem4.svg";

const PROBLEMS = [
  {
    num: "01",
    title: "Giving Credit Is a Risk",
    desc: "Sellers want to grow sales but aren't always sure which customers will pay back.",
    img: problem1,
  },
  {
    num: "02",
    title: "Getting Stock Can Be Difficult",
    desc: "Buyers need goods to keep trading but may not have enough money to pay everything upfront.",
    img: problem2,
  },
  {
    num: "03",
    title: "Payments Are Hard to Track",
    desc: "Scattered records and missed payment dates make it difficult to know who owes what.",
    img: problem3,
  },
  {
    num: "04",
    title: "Unpaid Debts Hold Businesses Back",
    desc: "Late payments leave money tied up, while chasing customers takes time away from running the business.",
    img: problem4,
  },
];

export function ProblemSection() {
  return (
    <section className="border-b border-border bg-brand-tint py-20">
      <div className="container-page">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">
            THE PROBLEM
          </p>
          <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
            Credit Helps Businesses Grow. But It Comes With Risks.
          </h2>
          <p className="mt-3 text-base text-muted-foreground leading-relaxed">
            Buying and selling on credit keeps businesses moving. But without the right support, it can leave both sellers and buyers struggling.
          </p>
          {/* Old copy:
          <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
            Unpaid credit is costing you.
          </h2>
          */}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROBLEMS.map((p) => (
            <div
              key={p.num}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-background transition-shadow hover:shadow-lg"
            >
              <div className="p-6 pb-6 flex-1 flex flex-col">
                <div className="text-xs font-bold text-brand">
                  {p.num}
                </div>
                <h3 className="mt-2 text-base font-bold text-navy">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground flex-1">
                  {p.desc}
                </p>
              </div>
              <div className="mt-auto aspect-video w-full overflow-hidden border-t border-border/50 bg-muted">
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
