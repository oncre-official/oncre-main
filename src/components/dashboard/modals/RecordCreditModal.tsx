import { useState } from "react";
import { BellRing, X } from "lucide-react";

interface RecordCreditModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (customerName: string, amount: string) => void;
}

export function RecordCreditModal({ isOpen, onClose, onSuccess }: RecordCreditModalProps) {
  const [newCustomerName, setNewCustomerName] = useState("");
  const [newCreditAmount, setNewCreditAmount] = useState("");
  const [newCustomerPhone, setNewCustomerPhone] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Credit recorded for ${newCustomerName} (₦${newCreditAmount}). Automated WhatsApp reminders scheduled.`);
    onSuccess?.(newCustomerName, newCreditAmount);
    onClose();
    setNewCustomerName("");
    setNewCreditAmount("");
    setNewCustomerPhone("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-muted-foreground hover:text-navy"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
            <BellRing className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-navy">Record Credit Sale</h3>
            <p className="text-xs text-muted-foreground">Tracking &amp; Automated Reminders</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="text-xs font-semibold text-navy mb-1 block">Customer Full Name *</label>
            <input
              type="text"
              required
              value={newCustomerName}
              onChange={(e) => setNewCustomerName(e.target.value)}
              placeholder="e.g. Amaka Obi"
              className="w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-xs outline-none focus:border-brand focus:ring-1 focus:ring-brand"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-navy mb-1 block">Customer WhatsApp / Phone *</label>
            <input
              type="text"
              required
              value={newCustomerPhone}
              onChange={(e) => setNewCustomerPhone(e.target.value)}
              placeholder="0802 345 6789"
              className="w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-xs outline-none focus:border-brand focus:ring-1 focus:ring-brand"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-navy mb-1 block">Amount (₦) *</label>
              <input
                type="number"
                required
                value={newCreditAmount}
                onChange={(e) => setNewCreditAmount(e.target.value)}
                placeholder="50000"
                className="w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-xs outline-none focus:border-brand focus:ring-1 focus:ring-brand"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-navy mb-1 block">Due Date</label>
              <input
                type="date"
                defaultValue="2026-10-25"
                className="w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-xs outline-none focus:border-brand focus:ring-1 focus:ring-brand"
              />
            </div>
          </div>

          <div className="rounded-lg bg-slate-50 p-2.5 text-[11px] text-muted-foreground border border-slate-200">
            OnCRE will automatically send WhatsApp &amp; SMS notifications 3 days before and on the due date.
          </div>

          <button
            type="submit"
            className="w-full rounded-md bg-brand py-3 text-xs font-semibold text-white hover:bg-brand/90 shadow-sm cursor-pointer"
          >
            Save &amp; Schedule Reminders
          </button>
        </form>
      </div>
    </div>
  );
}
