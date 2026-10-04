import step1 from "@/assets/step1.svg";
import step2 from "@/assets/step2.svg";
import step3 from "@/assets/step3.svg";
import step4 from "@/assets/step4.svg";

const STEPS = [
  {
    icon: step1,
    title: "Record",
    body: "Add a customer's name, number, and amount owed in under two minutes - or send it to our WhatsApp bot.",
  },
  {
    icon: step2,
    title: "Remind",
    body: "OnCRE automatically sends a professional reminder when payment is due. No input from you.",
  },
  {
    icon: step3,
    title: "Monitor",
    body: "See who has paid, who is overdue, and your full outstanding balance, anytime.",
  },
  {
    icon: step4,
    title: "Decide",
    body: "Use payment history to decide who gets credit and who pays upfront next time.",
  },
];

export function TrackingProcess() {
  return (
    <section className="bg-navy py-24 text-navy-foreground">
      <div className="container-page">
        <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">
          Here&rsquo;s how OnCRE works.
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-navy-foreground/10 bg-navy-foreground/5 p-6"
            >
              <img src={s.icon} alt={s.title} className="size-11" />
              <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-navy-foreground/70">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
