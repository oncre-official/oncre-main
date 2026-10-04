import { X } from "lucide-react";
import { RecoveryCase } from "../types";

interface CaseDetailDrawerProps {
  selectedCase: RecoveryCase | null;
  onClose: () => void;
  onSendUrgentReminder?: (caseItem: RecoveryCase) => void;
}

export function CaseDetailDrawer({
  selectedCase,
  onClose,
  onSendUrgentReminder,
}: CaseDetailDrawerProps) {
  if (!selectedCase) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/40 backdrop-blur-2xs p-0 animate-in fade-in">
      <div className="h-full w-full max-w-md bg-white p-6 shadow-2xl overflow-y-auto flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
            <div>
              <span className="text-[10px] font-bold text-brand uppercase">{selectedCase.id}</span>
              <h3 className="text-lg font-bold text-navy">{selectedCase.debtorName}</h3>
            </div>
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-navy cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-4 text-xs">
            <div className="rounded-xl bg-slate-50 border border-border p-4 space-y-2">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Amount Claimed:</span>
                <span className="font-extrabold text-navy text-sm">{selectedCase.amount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Current Stage:</span>
                <span className="font-semibold text-brand uppercase">{selectedCase.phase}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Days Overdue:</span>
                <span className="font-medium text-navy">{selectedCase.daysOverdue}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Invoice:</span>
                <span className="font-mono text-navy">{selectedCase.invoiceNumber}</span>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-navy uppercase text-[10px] tracking-wider mb-2">Live Progress Log</h4>
              <div className="rounded-xl bg-blue-50/60 border border-blue-100 p-3.5 text-xs text-navy leading-relaxed">
                {selectedCase.notes}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-navy uppercase text-[10px] tracking-wider mb-2">Debtor Contact Details</h4>
              <p className="text-navy font-medium">{selectedCase.debtorPhone}</p>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-border flex gap-2">
          <button
            onClick={() => {
              if (onSendUrgentReminder) {
                onSendUrgentReminder(selectedCase);
              } else {
                alert("Legal escalation notice served.");
              }
              onClose();
            }}
            className="flex-1 rounded-md bg-brand py-2.5 text-xs font-semibold text-white hover:bg-brand/90 cursor-pointer"
          >
            Send Urgent Reminder
          </button>
          <button
            onClick={onClose}
            className="rounded-md border border-border px-4 py-2.5 text-xs font-medium text-navy hover:bg-slate-50 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
