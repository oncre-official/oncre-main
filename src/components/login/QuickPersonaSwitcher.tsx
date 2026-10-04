import { BellRing, Store, Scale } from "lucide-react";

interface QuickPersonaSwitcherProps {
  onSelect: (presetKey: "okoye" | "chinedu" | "ade") => void;
}

export function QuickPersonaSwitcher({ onSelect }: QuickPersonaSwitcherProps) {
  return (
    <div className="mb-6 rounded-xl border border-border bg-slate-50/70 p-3">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2 text-center">
        Quick Demo Personas (from benchmarked doc)
      </p>
      <div className="grid grid-cols-3 gap-1.5">
        <button
          type="button"
          onClick={() => onSelect("okoye")}
          className="flex flex-col items-center justify-center rounded-lg border border-border bg-white p-2 text-center transition-all hover:border-brand hover:shadow-xs group cursor-pointer"
        >
          <BellRing className="h-4 w-4 text-brand mb-1 group-hover:scale-110 transition-transform" />
          <span className="text-[11px] font-bold text-navy">Madam Okoye</span>
          <span className="text-[9px] text-muted-foreground">Tracking only</span>
        </button>
        <button
          type="button"
          onClick={() => onSelect("chinedu")}
          className="flex flex-col items-center justify-center rounded-lg border border-border bg-white p-2 text-center transition-all hover:border-brand hover:shadow-xs group cursor-pointer"
        >
          <Store className="h-4 w-4 text-indigo-600 mb-1 group-hover:scale-110 transition-transform" />
          <span className="text-[11px] font-bold text-navy">Chinedu Stores</span>
          <span className="text-[9px] text-muted-foreground">Trade Credit</span>
        </button>
        <button
          type="button"
          onClick={() => onSelect("ade")}
          className="flex flex-col items-center justify-center rounded-lg border border-border bg-white p-2 text-center transition-all hover:border-brand hover:shadow-xs group cursor-pointer"
        >
          <Scale className="h-4 w-4 text-purple-600 mb-1 group-hover:scale-110 transition-transform" />
          <span className="text-[11px] font-bold text-navy">Ade Distrib.</span>
          <span className="text-[9px] text-muted-foreground">Recovery only</span>
        </button>
      </div>
    </div>
  );
}
