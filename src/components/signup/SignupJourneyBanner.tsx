import { UserPlus, Store, UserCheck } from "lucide-react";

interface SignupJourneyBannerProps {
  journey: string;
  onSelectJourney: (journey: string, inviterName: string) => void;
}

export function SignupJourneyBanner({ journey, onSelectJourney }: SignupJourneyBannerProps) {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 pt-4 sm:px-0">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-gray-100/80 p-1.5 text-xs text-muted-foreground border border-gray-200">
        <span className="font-semibold text-navy pl-1">Signup Entry Point:</span>
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => onSelectJourney("independent", "")}
            className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
              journey === "independent" ? "bg-white text-navy shadow-sm font-semibold" : "hover:text-navy"
            }`}
          >
            <UserPlus className="h-3 w-3" />
            <span>Independent (Journey C)</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectJourney("seller-invite", "Okoye Distribution")}
            className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
              journey === "seller-invite" ? "bg-white text-brand shadow-sm font-semibold" : "hover:text-navy"
            }`}
          >
            <Store className="h-3 w-3" />
            <span>Seller Invite (Journey A)</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectJourney("buyer-recommend", "Amaka Retail")}
            className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
              journey === "buyer-recommend" ? "bg-white text-emerald-700 shadow-sm font-semibold" : "hover:text-navy"
            }`}
          >
            <UserCheck className="h-3 w-3" />
            <span>Buyer Recommend (Journey B)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
