import { useState } from "react";
import { ShoppingBag, X, Check } from "lucide-react";

interface RecommendSellerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function RecommendSellerModal({ isOpen, onClose }: RecommendSellerModalProps) {
  const [sellerName, setSellerName] = useState("");
  const [sellerPhone, setSellerPhone] = useState("");
  const [sellerCategory, setSellerCategory] = useState("");
  const [recommendSent, setRecommendSent] = useState(false);

  if (!isOpen) return null;

  const handleClose = () => {
    onClose();
    setRecommendSent(false);
    setSellerName("");
    setSellerPhone("");
    setSellerCategory("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl relative">
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 text-muted-foreground hover:text-navy"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-navy">Recommend a Supplier / Seller</h3>
            <p className="text-xs text-muted-foreground">Journey B: Buyer-led merchant introduction</p>
          </div>
        </div>

        {recommendSent ? (
          <div className="text-center py-6">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 mb-3">
              <Check className="h-6 w-6 stroke-[3]" />
            </div>
            <h4 className="text-base font-bold text-navy mb-1">Invitation Dispatched!</h4>
            <p className="text-xs text-muted-foreground max-w-sm mx-auto mb-6">
              OnCRE has invited <strong>{sellerName}</strong> to onboard as a verified seller and review your credit line request.
            </p>
            <button
              onClick={handleClose}
              className="rounded-md bg-brand px-6 py-2.5 text-xs font-semibold text-white hover:bg-brand/90"
            >
              Back to Dashboard
            </button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setRecommendSent(true);
            }}
            className="space-y-4"
          >
            <p className="text-xs text-muted-foreground leading-relaxed">
              Already buying stock from a wholesaler not yet on OnCRE? Introduce them so you can request credit seamlessly. The seller reviews and approves independently.
            </p>

            <div>
              <label className="text-xs font-semibold text-navy mb-1 block">Supplier Business Name *</label>
              <input
                type="text"
                required
                value={sellerName}
                onChange={(e) => setSellerName(e.target.value)}
                placeholder="e.g. Dangote Cement Wholesale Depot"
                className="w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-xs outline-none focus:border-brand focus:ring-1 focus:ring-brand"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-navy mb-1 block">Phone Number *</label>
                <input
                  type="text"
                  required
                  value={sellerPhone}
                  onChange={(e) => setSellerPhone(e.target.value)}
                  placeholder="0803 123 4567"
                  className="w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-xs outline-none focus:border-brand focus:ring-1 focus:ring-brand"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-navy mb-1 block">Category</label>
                <input
                  type="text"
                  value={sellerCategory}
                  onChange={(e) => setSellerCategory(e.target.value)}
                  placeholder="FMCG, Building, Tech..."
                  className="w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-xs outline-none focus:border-brand focus:ring-1 focus:ring-brand"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-md bg-brand py-3 text-xs font-semibold text-white hover:bg-brand/90 shadow-sm cursor-pointer"
            >
              Send OnCRE Introduction Invitation →
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
