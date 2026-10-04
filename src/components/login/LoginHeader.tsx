import { ShieldCheck } from "lucide-react";

export function LoginHeader() {
  return (
    <div className="mb-6 text-center">
      <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-100 px-3 py-1 mb-3 text-xs font-semibold text-brand">
        <ShieldCheck className="h-3.5 w-3.5" />
        <span>Unified Merchant Portal</span>
      </div>
      <h1 className="text-3xl font-bold text-navy">Sign in to OnCRE</h1>
      <p className="mt-1.5 text-sm text-muted-foreground">
        One account. Multiple ways to trade.
      </p>
    </div>
  );
}
