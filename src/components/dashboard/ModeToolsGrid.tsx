import {
  BellRing, Store, ShoppingBag, Scale, Users, Clock, 
  ArrowRight, Plus, Folder, BarChart3, Wallet, ChevronRight
} from "lucide-react";
import { MerchantServiceType } from "@/lib/merchant-context";

interface ModeToolsGridProps {
  currentMode: MerchantServiceType;
  onModeChange: (mode: MerchantServiceType) => void;
  onOpenRecordCredit: () => void;
  onOpenInviteBuyer: () => void;
  onOpenRecommendSeller: () => void;
  onOpenSubmitCase: () => void;
  showKanbanView: boolean;
  onToggleKanban: (show?: boolean) => void;
}

export function ModeToolsGrid({
  currentMode,
  onModeChange,
  onOpenRecordCredit,
  onOpenInviteBuyer,
  onOpenRecommendSeller,
  onOpenSubmitCase,
  showKanbanView,
  onToggleKanban,
}: ModeToolsGridProps) {
  if (currentMode === "all") return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-navy">Your tools</h2>
        <span className="text-xs text-muted-foreground font-medium">
          Capabilities activated for your account
        </span>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        {/* ── Tracking Mode Tools (Image 6) ── */}
        {currentMode === "tracking" && (
          <>
            <button
              type="button"
              onClick={onOpenRecordCredit}
              className="group flex items-center justify-between rounded-xl border border-border bg-white p-5 text-left transition-all hover:border-brand hover:shadow-sm cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-brand group-hover:bg-brand group-hover:text-white transition-colors">
                  <Plus className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-navy group-hover:text-brand transition-colors">Record New Credit</h3>
                  <p className="text-xs text-muted-foreground">Log a sale and schedule automatic reminders</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
            </button>

            <button
              type="button"
              onClick={onOpenInviteBuyer}
              className="group flex items-center justify-between rounded-xl border border-border bg-white p-5 text-left transition-all hover:border-brand hover:shadow-sm cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-navy group-hover:text-emerald-700 transition-colors">My Customers</h3>
                  <p className="text-xs text-muted-foreground">View credit balances and payment status</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => alert("Automated WhatsApp & SMS reminders scheduled. 12 messages pending dispatch.")}
              className="group flex items-center justify-between rounded-xl border border-border bg-white p-5 text-left transition-all hover:border-brand hover:shadow-sm cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                  <BellRing className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-navy group-hover:text-amber-700 transition-colors">Payment Reminders</h3>
                  <p className="text-xs text-muted-foreground">Customize schedule and message templates</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => alert("Opening complete payment audit log.")}
              className="group flex items-center justify-between rounded-xl border border-border bg-white p-5 text-left transition-all hover:border-brand hover:shadow-sm cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700 group-hover:bg-slate-700 group-hover:text-white transition-colors">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-navy">Payment History</h3>
                  <p className="text-xs text-muted-foreground">Audit log of all settled transactions</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
            </button>
          </>
        )}

        {/* ── Trade Credit Mode Tools (Image 7) ── */}
        {currentMode === "trade-credit" && (
          <>
            <button
              type="button"
              onClick={onOpenRecommendSeller}
              className="group flex items-center justify-between rounded-xl border border-border bg-white p-5 text-left transition-all hover:border-brand hover:shadow-sm cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                  <ShoppingBag className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-navy group-hover:text-amber-700 transition-colors">Buy Goods on Credit</h3>
                  <p className="text-xs text-muted-foreground">Request inventory &amp; stock from suppliers</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
            </button>

            <button
              type="button"
              onClick={onOpenInviteBuyer}
              className="group flex items-center justify-between rounded-xl border border-border bg-white p-5 text-left transition-all hover:border-brand hover:shadow-sm cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Store className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-navy group-hover:text-indigo-700 transition-colors">Sell Goods on Credit</h3>
                  <p className="text-xs text-muted-foreground">Extend credit to approved trade buyers</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
            </button>

            <button
              type="button"
              onClick={onOpenInviteBuyer}
              className="group flex items-center justify-between rounded-xl border border-border bg-white p-5 text-left transition-all hover:border-brand hover:shadow-sm cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-brand group-hover:bg-brand group-hover:text-white transition-colors">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-navy group-hover:text-brand transition-colors">My Customers</h3>
                  <p className="text-xs text-muted-foreground">Credit limits and active trade balances</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => alert("Viewing automated repayment schedules.")}
              className="group flex items-center justify-between rounded-xl border border-border bg-white p-5 text-left transition-all hover:border-brand hover:shadow-sm cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700 group-hover:bg-slate-700 group-hover:text-white transition-colors">
                  <BellRing className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-navy">Payment Reminders</h3>
                  <p className="text-xs text-muted-foreground">Automated reminders for trade receivables</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
            </button>
          </>
        )}

        {/* ── Recovery Mode Tools (Image 8) ── */}
        {currentMode === "recovery" && (
          <>
            <button
              type="button"
              onClick={onOpenSubmitCase}
              className="group flex items-center justify-between rounded-xl border border-border bg-white p-5 text-left transition-all hover:border-brand hover:shadow-sm cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-700 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                  <Plus className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-navy group-hover:text-purple-700 transition-colors">Submit a Recovery Case</h3>
                  <p className="text-xs text-muted-foreground">Enter debtor details to trigger the 21-day clock</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => onToggleKanban(!showKanbanView)}
              className="group flex items-center justify-between rounded-xl border border-border bg-white p-5 text-left transition-all hover:border-brand hover:shadow-sm cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-brand group-hover:bg-brand group-hover:text-white transition-colors">
                  <Folder className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-navy group-hover:text-brand transition-colors">My Recovery Cases</h3>
                  <p className="text-xs text-muted-foreground">3 active cases in 3-phase recovery workflow</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => onToggleKanban(true)}
              className="group flex items-center justify-between rounded-xl border border-border bg-white p-5 text-left transition-all hover:border-brand hover:shadow-sm cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <BarChart3 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-navy group-hover:text-emerald-700 transition-colors">Recovery Updates</h3>
                  <p className="text-xs text-muted-foreground">Live activity log and demand notices status</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => alert("₦540,000 recovered and remitted to your verified bank account.")}
              className="group flex items-center justify-between rounded-xl border border-border bg-white p-5 text-left transition-all hover:border-brand hover:shadow-sm cursor-pointer"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Wallet className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-navy group-hover:text-indigo-700 transition-colors">Recovered Payments</h3>
                  <p className="text-xs text-muted-foreground">Settled debts deposited directly to your bank</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
            </button>
          </>
        )}
      </div>

      {/* Contextual Bottom Promotional Banner (matching wireframes 6, 7, 8) */}
      <div className="mt-4">
        {currentMode === "tracking" && (
          <div 
            onClick={() => onModeChange("recovery")}
            className="group flex items-center justify-between rounded-full border border-border bg-white px-6 py-4 transition-all hover:border-brand hover:shadow-xs cursor-pointer"
          >
            <div className="flex items-center gap-2.5 text-sm text-navy">
              <Scale className="h-4 w-4 text-brand" />
              <span>Need help recovering unpaid money?</span>
            </div>
            <div className="flex items-center gap-1 text-sm font-semibold text-brand group-hover:translate-x-1 transition-transform">
              <span>Explore Recovery</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        )}

        {currentMode === "trade-credit" && (
          <div 
            onClick={() => onModeChange("recovery")}
            className="group flex items-center justify-between rounded-full border border-border bg-white px-6 py-4 transition-all hover:border-brand hover:shadow-xs cursor-pointer"
          >
            <div className="flex items-center gap-2.5 text-sm text-navy">
              <Scale className="h-4 w-4 text-brand" />
              <span>Have an unpaid debt?</span>
            </div>
            <div className="flex items-center gap-1 text-sm font-semibold text-brand group-hover:translate-x-1 transition-transform">
              <span>Explore Recovery</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        )}

        {currentMode === "recovery" && (
          <div 
            onClick={() => onModeChange("tracking")}
            className="group flex items-center justify-between rounded-full border border-border bg-white px-6 py-4 transition-all hover:border-brand hover:shadow-xs cursor-pointer"
          >
            <div className="flex items-center gap-2.5 text-sm text-navy">
              <BellRing className="h-4 w-4 text-brand" />
              <span>Want to track new credit sales?</span>
            </div>
            <div className="flex items-center gap-1 text-sm font-semibold text-brand group-hover:translate-x-1 transition-transform">
              <span>Explore Tracking</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
