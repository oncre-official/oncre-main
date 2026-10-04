import { Plus, ArrowUpRight, Check } from "lucide-react";
import { MerchantServiceType } from "@/lib/merchant-context";
import { RecoveryCase } from "./types";

interface RecoveryPipelineProps {
  currentMode: MerchantServiceType;
  showKanbanView: boolean;
  cases: RecoveryCase[];
  onSelectCase: (caseItem: RecoveryCase) => void;
  onOpenSubmitCase: () => void;
}

export function RecoveryPipeline({
  currentMode,
  showKanbanView,
  cases,
  onSelectCase,
  onOpenSubmitCase,
}: RecoveryPipelineProps) {
  if (!showKanbanView && currentMode !== "recovery") return null;

  return (
    <div className="space-y-4 pt-4 border-t border-border/80">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-navy flex items-center gap-2">
            <span>Active Recovery Cases</span>
            <span className="text-xs font-semibold bg-purple-100 text-purple-800 px-2.5 py-0.5 rounded-full">
              Case-Level Tracking
            </span>
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Every recovery case moves independently through OnCRE's 21-day structured escalation cycle.
          </p>
        </div>
        <button
          onClick={onOpenSubmitCase}
          className="rounded-lg bg-brand px-4 py-2 text-xs font-semibold text-white hover:bg-brand/90 transition-all shadow-xs flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Submit Recovery Case</span>
        </button>
      </div>

      {/* Kanban Columns */}
      <div className="flex w-full overflow-x-auto pb-4 gap-4 snap-x">
        {/* Phase 1 */}
        <div className="min-w-[280px] flex-1 rounded-2xl bg-white p-4 border border-border shadow-xs">
          <div className="mb-3.5 flex items-center justify-between border-b border-border/60 pb-2.5">
            <div>
              <h3 className="font-bold text-sm text-navy">Phase 1</h3>
              <p className="text-[11px] text-muted-foreground">Friendly outreach (Days 1–7)</p>
            </div>
            <span className="text-xs font-bold text-brand bg-blue-50 px-2 py-0.5 rounded-full">
              01
            </span>
          </div>
          <div className="space-y-2.5">
            {cases.filter((c) => c.phase === "phase1").map((c) => (
              <div 
                key={c.id} 
                onClick={() => onSelectCase(c)}
                className="group cursor-pointer rounded-xl border border-border bg-slate-50/70 p-3.5 transition-all hover:border-brand hover:bg-white hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-semibold text-brand uppercase">{c.id}</span>
                    <h4 className="font-bold text-sm text-navy">{c.debtorName}</h4>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-60 group-hover:opacity-100 group-hover:text-brand transition-all" />
                </div>
                <div className="mt-3 flex items-end justify-between">
                  <span className="text-base font-extrabold text-navy">{c.amount}</span>
                  <span className="rounded-full bg-blue-100/70 text-brand px-2 py-0.5 text-[10px] font-semibold">
                    {c.daysOverdue}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Phase 2 */}
        <div className="min-w-[280px] flex-1 rounded-2xl bg-white p-4 border border-border shadow-xs">
          <div className="mb-3.5 flex items-center justify-between border-b border-border/60 pb-2.5">
            <div>
              <h3 className="font-bold text-sm text-navy">Phase 2</h3>
              <p className="text-[11px] text-muted-foreground">Formal Demand (Days 8–14)</p>
            </div>
            <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
              01
            </span>
          </div>
          <div className="space-y-2.5">
            {cases.filter((c) => c.phase === "phase2").map((c) => (
              <div 
                key={c.id} 
                onClick={() => onSelectCase(c)}
                className="group cursor-pointer rounded-xl border border-border bg-slate-50/70 p-3.5 transition-all hover:border-brand hover:bg-white hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-semibold text-amber-700 uppercase">{c.id}</span>
                    <h4 className="font-bold text-sm text-navy">{c.debtorName}</h4>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-60 group-hover:opacity-100 group-hover:text-brand transition-all" />
                </div>
                <div className="mt-3 flex items-end justify-between">
                  <span className="text-base font-extrabold text-navy">{c.amount}</span>
                  <span className="rounded-full bg-amber-100 text-amber-800 px-2 py-0.5 text-[10px] font-semibold">
                    {c.daysOverdue}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Phase 3 */}
        <div className="min-w-[280px] flex-1 rounded-2xl bg-white p-4 border border-border shadow-xs">
          <div className="mb-3.5 flex items-center justify-between border-b border-border/60 pb-2.5">
            <div>
              <div className="flex items-center gap-1">
                <h3 className="font-bold text-sm text-navy">Phase 3</h3>
                <span className="text-red-500 text-xs">⚠️</span>
              </div>
              <p className="text-[11px] text-muted-foreground">Legal &amp; Bureau (Days 15–21)</p>
            </div>
            <span className="text-xs font-bold text-red-700 bg-red-50 px-2 py-0.5 rounded-full">
              01
            </span>
          </div>
          <div className="space-y-2.5">
            {cases.filter((c) => c.phase === "phase3").map((c) => (
              <div 
                key={c.id} 
                onClick={() => onSelectCase(c)}
                className="group cursor-pointer rounded-xl border border-red-200 bg-red-50/30 p-3.5 transition-all hover:border-red-500 hover:bg-white hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-semibold text-red-600 uppercase">{c.id}</span>
                    <h4 className="font-bold text-sm text-navy">{c.debtorName}</h4>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-60 group-hover:opacity-100 group-hover:text-red-600 transition-all" />
                </div>
                <div className="mt-3 flex items-end justify-between">
                  <span className="text-base font-extrabold text-navy">{c.amount}</span>
                  <span className="rounded-full bg-red-100 text-red-700 px-2 py-0.5 text-[10px] font-semibold">
                    {c.daysOverdue}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Resolved */}
        <div className="min-w-[280px] flex-1 rounded-2xl bg-white p-4 border border-border shadow-xs">
          <div className="mb-3.5 flex items-center justify-between border-b border-border/60 pb-2.5">
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold text-sm text-navy">Resolved</h3>
                <Check className="h-3.5 w-3.5 text-emerald-600 bg-emerald-100 rounded-full p-[1px]" />
              </div>
              <p className="text-[11px] text-muted-foreground">Recovered &amp; Closed</p>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
              00
            </span>
          </div>
          <div className="flex h-[130px] items-center justify-center text-xs text-muted-foreground rounded-xl border border-dashed border-border bg-slate-50/50">
            No closed cases this month
          </div>
        </div>
      </div>
    </div>
  );
}
