import { useState } from "react";
import { PlusCircle, MinusCircle } from "lucide-react";

export interface FaqItemData {
  q: string;
  a: string;
  category?: string;
}

interface FaqListProps {
  faqs: FaqItemData[];
}

export function FaqList({ faqs }: FaqListProps) {
  if (faqs.length === 0) {
    return (
      <div className="py-12 text-navy/60">
        No FAQs found matching your criteria.
      </div>
    );
  }

  return (
    <div className="mt-12 w-full space-y-4">
      {faqs.map((item, i) => (
        <FaqAccordionItem key={i} q={item.q} a={item.a} />
      ))}
    </div>
  );
}

function FaqAccordionItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl bg-[#f8fafc] px-2 text-left">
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
