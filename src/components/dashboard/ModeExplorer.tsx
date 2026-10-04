import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { MerchantServiceType } from "@/lib/merchant-context";

interface ModeExplorerProps {
  currentMode: MerchantServiceType;
  onModeChange: (mode: MerchantServiceType) => void;
  merchant: {
    fullName: string;
    businessName: string;
  };
}

export function ModeExplorer({ currentMode, onModeChange, merchant }: ModeExplorerProps) {
  return (
    <div className="rounded-2xl border border-border bg-white p-5 shadow-2xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border/70">
        <div>
          <h2 className="text-sm font-bold text-navy flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-brand" />
            <span>Explore how the dashboard changes</span>
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Simulate different merchant activation states as outlined in the OnCRE architecture.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-semibold text-muted-foreground">Active Persona:</span>
          <span className="text-xs font-bold text-navy bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
            {merchant.fullName} ({merchant.businessName})
          </span>
        </div>
      </div>

      <div className="pt-3 grid grid-cols-2 md:grid-cols-4 gap-2.5">
        <label 
          onClick={() => onModeChange("all")}
          className={cn(
            "flex items-center gap-2.5 p-2.5 rounded-xl border text-xs font-medium cursor-pointer transition-all",
            currentMode === "all"
              ? "border-brand bg-blue-50/70 text-navy font-semibold ring-1 ring-brand"
              : "border-border bg-slate-50/50 text-muted-foreground hover:bg-slate-100 hover:text-navy"
          )}
        >
          <input 
            type="radio" 
            name="mode" 
            checked={currentMode === "all"} 
            onChange={() => onModeChange("all")} 
            className="text-brand focus:ring-brand"
          />
          <span>All Capabilities (Unified)</span>
        </label>

        <label 
          onClick={() => onModeChange("tracking")}
          className={cn(
            "flex items-center gap-2.5 p-2.5 rounded-xl border text-xs font-medium cursor-pointer transition-all",
            currentMode === "tracking"
              ? "border-brand bg-blue-50/70 text-navy font-semibold ring-1 ring-brand"
              : "border-border bg-slate-50/50 text-muted-foreground hover:bg-slate-100 hover:text-navy"
          )}
        >
          <input 
            type="radio" 
            name="mode" 
            checked={currentMode === "tracking"} 
            onChange={() => onModeChange("tracking")} 
            className="text-brand focus:ring-brand"
          />
          <span>Tracking &amp; Reminders user</span>
        </label>

        <label 
          onClick={() => onModeChange("trade-credit")}
          className={cn(
            "flex items-center gap-2.5 p-2.5 rounded-xl border text-xs font-medium cursor-pointer transition-all",
            currentMode === "trade-credit"
              ? "border-brand bg-blue-50/70 text-navy font-semibold ring-1 ring-brand"
              : "border-border bg-slate-50/50 text-muted-foreground hover:bg-slate-100 hover:text-navy"
          )}
        >
          <input 
            type="radio" 
            name="mode" 
            checked={currentMode === "trade-credit"} 
            onChange={() => onModeChange("trade-credit")} 
            className="text-brand focus:ring-brand"
          />
          <span>Trade Credit user</span>
        </label>

        <label 
          onClick={() => onModeChange("recovery")}
          className={cn(
            "flex items-center gap-2.5 p-2.5 rounded-xl border text-xs font-medium cursor-pointer transition-all",
            currentMode === "recovery"
              ? "border-brand bg-blue-50/70 text-navy font-semibold ring-1 ring-brand"
              : "border-border bg-slate-50/50 text-muted-foreground hover:bg-slate-100 hover:text-navy"
          )}
        >
          <input 
            type="radio" 
            name="mode" 
            checked={currentMode === "recovery"} 
            onChange={() => onModeChange("recovery")} 
            className="text-brand focus:ring-brand"
          />
          <span>Recovery-only user</span>
        </label>
      </div>
    </div>
  );
}
