import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { PlusCircle, MinusCircle } from "lucide-react";

/* Old FAQs:
export const OLD_FAQS = [
  {
    q: "What does OnCRE do for business owners?",
    a: "We help you track what customers owe on goods sold on credit, send automatic reminders when payment is due, and recover overdue debts when reminders aren't enough.",
  },
  {
    q: "How much does it cost?",
    a: "₦5,000 one-time activation fee. This gives you full access to your Merchant Portal including Tracking & Reminders and the ability to submit recovery cases. Recovery fees apply on results only.",
  },
  {
    q: "Do my customers need to download anything?",
    a: "No. Reminders go out via WhatsApp and SMS. Your customers receive the message and reply. Nothing to install.",
  },
  {
    q: "When should I use Recovery?",
    a: "When reminders haven't worked, or when a debt is old enough that a reminder alone won't get a response. You can also start with Recovery directly if you'd rather not handle any follow-up yourself.",
  },
  {
    q: "How is the recovery fee structured?",
    a: "For businesses: a percentage of the recovered amount, confirmed before your case begins. No recovery, no charge. For enterprises: pricing is agreed upfront with our team.",
  },
  {
    q: "Will this damage my relationship with the customer?",
    a: "Our approach is always firm but professional and respectful. Many business owners find a structured third party actually preserves the relationship better than chasing personally.",
  },
  {
    q: "What's different about enterprise recovery?",
    a: "Dedicated recovery desk, bulk CSV case submission, structured reporting, and pricing agreed upfront. Built for portfolios, not individual cases.",
  },
  {
    q: "Is debtor data handled confidentially?",
    a: "Yes. NDPR-compliant and never shared with third parties.",
  },
  {
    q: "Is OnCRE available across Nigeria?",
    a: "Yes. We operate through WhatsApp and SMS, and we can serve businesses and debtors anywhere in Nigeria.",
  },
];
*/

export const FAQS = [
  {
    q: "What is OnCRE Trade Credit?",
    a: "OnCRE Trade Credit helps businesses buy and sell goods on credit. Sellers can manage customer credit, track payments, and get recovery support. Buyers can access goods from participating sellers and repay on agreed terms.",
  },
  {
    q: "How can I get goods on credit through OnCRE?",
    a: "You can request goods on credit from a participating seller. The seller reviews your request and offers credit based on the applicable credit terms and recommended limit. The seller decides whether to approve the transaction.",
  },
  {
    q: "Does OnCRE give buyers cash loans?",
    a: "No. OnCRE Trade Credit supports the purchase of goods on credit between participating businesses. Buyers receive goods from the seller, not a cash loan from OnCRE.",
  },
  {
    q: "How does OnCRE help sellers give credit?",
    a: "OnCRE helps sellers understand customer credit history, offer credit within a recommended limit, record transactions, track payments, and get recovery support when needed.",
  },
  {
    q: "Who decides how much credit a buyer receives?",
    a: "The seller makes the final credit decision, guided by OnCRE's recommended credit limit and the agreed transaction terms.",
  },
  {
    q: "How do buyers repay?",
    a: "Buyers repay according to the payment terms agreed with the seller. OnCRE helps both parties keep track of the amount owed, payment dates, and repayment progress.",
  },
  {
    q: "What happens if a buyer misses a payment?",
    a: "OnCRE can send reminders and help arrange repayment. Where necessary, the transaction may move into recovery, subject to the applicable terms and case review.",
  },
  {
    q: "Can I use OnCRE if customers already owe me money?",
    a: "Yes. You can use Tracking & Reminders to manage existing debts or submit an eligible overdue case directly to our Recovery team.",
  },
  {
    q: "Can loan companies and cooperatives use OnCRE?",
    a: "Yes. We provide dedicated recovery services for lenders, cooperatives, unions, and financial institutions. Speak to our sales team to discuss your recovery needs.",
  },
];

export function FaqSection() {
  return (
    <section id="faqs" className="border-b border-border bg-brand-tint py-24">
      <div className="container-page grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">
            FAQs
          </p>
          <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
            Answers to the questions we hear most.
          </h2>
          <p className="mt-4 max-w-md text-muted-foreground">
            Can&rsquo;t find what you&rsquo;re looking for?{" "}
            <Link to="/contact" className="font-medium text-brand underline-offset-4 hover:underline">
              Talk to our team.
            </Link>
          </p>
        </div>

        <div className="w-full space-y-4">
          {FAQS.map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl bg-[#f8fafc] px-2">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        aria-expanded={open}
      >
        <span className="text-sm font-medium text-navy">{q}</span>
        {open ? (
          <MinusCircle className="size-5 shrink-0 text-navy/60 stroke-[1.5]" />
        ) : (
          <PlusCircle className="size-5 shrink-0 text-navy/60 stroke-[1.5]" />
        )}
      </button>
      {open && (
        <div className="px-6 pb-6 text-left">
          <div className="rounded-xl bg-white p-6 text-sm text-navy/80 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-black/[0.03]">
            {a}
          </div>
        </div>
      )}
    </div>
  );
}
