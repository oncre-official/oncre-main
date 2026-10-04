import { useState } from "react";
import { Scale, X } from "lucide-react";

interface SubmitCaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export function SubmitCaseModal({ isOpen, onClose, onSuccess }: SubmitCaseModalProps) {
  const [caseDebtor, setCaseDebtor] = useState("");
  const [caseAmount, setCaseAmount] = useState("");
  const [casePhone, setCasePhone] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Recovery mandate created for ${caseDebtor} (₦${caseAmount}). Phase 1 friendly outreach launched.`);
    onSuccess?.();
    onClose();
    setCaseDebtor("");
    setCaseAmount("");
    setCasePhone("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-muted-foreground hover:text-navy"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
            <Scale className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-navy">Submit a Debt Recovery Case</h3>
            <p className="text-xs text-muted-foreground">Trigger the 21-Day Automated Recovery Clock</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <p className="text-xs text-muted-foreground leading-relaxed">
            Enter your debtor's verified details. OnCRE operates on a commission-only recovery model upon successful settlement.
          </p>

          <div>
            <label className="text-xs font-semibold text-navy mb-1 block">Debtor Name / Business *</label>
            <input
              type="text"
              required
              value={caseDebtor}
              onChange={(e) => setCaseDebtor(e.target.value)}
              placeholder="e.g. Kenneth Nwosu Trading Co."
              className="w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-xs outline-none focus:border-brand focus:ring-1 focus:ring-brand"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-navy mb-1 block">Debtor Phone *</label>
              <input
                type="text"
                required
                value={casePhone}
                onChange={(e) => setCasePhone(e.target.value)}
                placeholder="0803 000 1122"
                className="w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-xs outline-none focus:border-brand focus:ring-1 focus:ring-brand"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-navy mb-1 block">Outstanding Amount (₦) *</label>
              <input
                type="number"
                required
                value={caseAmount}
                onChange={(e) => setCaseAmount(e.target.value)}
                placeholder="120000"
                className="w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-xs outline-none focus:border-brand focus:ring-1 focus:ring-brand"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-navy mb-1 block">Invoice / Receipt Reference</label>
            <input
              type="text"
              placeholder="INV-2026-904"
              className="w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-xs outline-none focus:border-brand focus:ring-1 focus:ring-brand"
            />
          </div>

          <div className="rounded-xl bg-purple-50/70 border border-purple-100 p-3 text-[11px] text-purple-900 leading-relaxed">
            By submitting, you sign the recovery mandate authorizing OnCRE to represent your claim professionally in Phase 1 (Friendly), Phase 2 (Demand Notice), and Phase 3 (Legal/Bureau).
          </div>

          <button
            type="submit"
            className="w-full rounded-md bg-brand py-3 text-xs font-semibold text-white hover:bg-brand/90 shadow-sm cursor-pointer"
          >
            Submit Case &amp; Sign Mandate →
          </button>
        </form>
      </div>
    </div>
  );
}
