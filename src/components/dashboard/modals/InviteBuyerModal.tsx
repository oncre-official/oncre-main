import { Store, X, Copy, Share2 } from "lucide-react";

interface InviteBuyerModalProps {
  isOpen: boolean;
  onClose: () => void;
  inviteLink: string;
  businessName: string;
  copiedLink: boolean;
  onCopy: () => void;
}

export function InviteBuyerModal({
  isOpen,
  onClose,
  inviteLink,
  businessName,
  copiedLink,
  onCopy,
}: InviteBuyerModalProps) {
  if (!isOpen) return null;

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
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-brand">
            <Store className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-navy">Invite a Buyer to Access Credit</h3>
            <p className="text-xs text-muted-foreground">Journey A: Merchant-led acquisition</p>
          </div>
        </div>

        <p className="text-xs text-muted-foreground leading-relaxed mb-4">
          Generate a unique OnCRE invitation link. Your business identity is preserved throughout their registration, so the buyer knows you invited them.
        </p>

        <div className="rounded-xl bg-blue-50 border border-blue-200 p-3.5 mb-4">
          <p className="text-[11px] font-semibold text-brand mb-1">What the buyer will see:</p>
          <p className="text-xs text-navy italic">
            "{businessName} has invited you to access goods on credit through OnCRE."
          </p>
        </div>

        <div className="space-y-3 mb-6">
          <div>
            <label className="text-xs font-semibold text-navy mb-1 block">Your Unique Credit Link:</label>
            <div className="flex gap-2">
              <input
                type="text"
                readOnly
                value={inviteLink}
                className="w-full rounded-md border border-border bg-slate-50 px-3 py-2 text-xs font-mono text-navy select-all outline-none"
              />
              <button
                onClick={onCopy}
                className="inline-flex items-center gap-1 rounded-md bg-brand px-3 py-2 text-xs font-semibold text-white hover:bg-brand/90 transition-colors shrink-0"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>{copiedLink ? "Copied!" : "Copy"}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`Hello! ${businessName} has invited you to access trade credit on OnCRE. Click to register and request your limit: ${inviteLink}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 flex items-center justify-center gap-2 rounded-md bg-emerald-600 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>Share via WhatsApp</span>
          </a>
          <button
            onClick={onClose}
            className="rounded-md border border-border px-4 py-2.5 text-xs font-medium text-navy hover:bg-slate-50"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
