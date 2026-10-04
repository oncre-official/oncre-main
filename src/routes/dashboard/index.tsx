import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { DashboardTabs } from "@/components/dashboard/DashboardTabs";
import { 
  BellRing, Store, ShoppingBag, Scale, Users, Clock, 
  ArrowRight, Plus, Folder, BarChart3, Wallet, Check, 
  ChevronRight, ArrowUpRight, Copy, Share2, Sparkles,
  AlertCircle, X, ShieldCheck
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useMerchant, MerchantServiceType } from "@/lib/merchant-context";

export const Route = createFileRoute("/dashboard/")({
  component: DashboardPage,
});

interface RecoveryCase {
  id: string;
  debtorName: string;
  debtorPhone: string;
  amount: string;
  daysOverdue: string;
  phase: "phase1" | "phase2" | "phase3" | "resolved";
  invoiceNumber: string;
  notes: string;
}

const INITIAL_CASES: RecoveryCase[] = [
  { 
    id: "Case-09", 
    debtorName: "John Leahn", 
    debtorPhone: "+234 803 555 1201",
    amount: "₦70,000", 
    daysOverdue: "23 days", 
    phase: "phase1",
    invoiceNumber: "INV-2026-089",
    notes: "2 automated WhatsApp reminders delivered. Debtor opened notification."
  },
  { 
    id: "Case-10", 
    debtorName: "Adeaza John", 
    debtorPhone: "+234 812 444 8920",
    amount: "₦150,000", 
    daysOverdue: "45 days", 
    phase: "phase2",
    invoiceNumber: "INV-2026-064",
    notes: "Formal demand notice served via SMS and legal email dispatch."
  },
  { 
    id: "Case-11", 
    debtorName: "Emeka Okafor Enterprises", 
    debtorPhone: "+234 701 999 3321",
    amount: "₦980,000", 
    daysOverdue: "68 days", 
    phase: "phase3",
    invoiceNumber: "INV-2026-012",
    notes: "Final legal escalation pending Credit Bureau registration."
  },
];

export function DashboardPage() {
  const { merchant, currentMode, setCurrentMode, formatNaira, loadPreset } = useMerchant();

  // Modals state
  const [selectedCase, setSelectedCase] = useState<RecoveryCase | null>(null);
  const [isSubmitCaseOpen, setIsSubmitCaseOpen] = useState(false);
  const [isInviteBuyerOpen, setIsInviteBuyerOpen] = useState(false);
  const [isRecommendSellerOpen, setIsRecommendSellerOpen] = useState(false);
  const [isRecordCreditOpen, setIsRecordCreditOpen] = useState(false);
  const [showKanbanView, setShowKanbanView] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // New Credit form state
  const [newCustomerName, setNewCustomerName] = useState("");
  const [newCreditAmount, setNewCreditAmount] = useState("");
  const [newCustomerPhone, setNewCustomerPhone] = useState("");

  // New Recovery Case form state
  const [caseDebtor, setCaseDebtor] = useState("");
  const [caseAmount, setCaseAmount] = useState("");
  const [casePhone, setCasePhone] = useState("");

  // Recommend Seller form state
  const [sellerName, setSellerName] = useState("");
  const [sellerPhone, setSellerPhone] = useState("");
  const [sellerCategory, setSellerCategory] = useState("");
  const [recommendSent, setRecommendSent] = useState(false);

  const inviteLink = typeof window !== "undefined"
    ? `${window.location.origin}/signup?journey=seller-invite&seller=${encodeURIComponent(merchant.businessName || merchant.fullName)}`
    : `https://oncre.ng/signup?journey=seller-invite&seller=${encodeURIComponent(merchant.businessName || "Okoye Distribution")}`;

  const copyToClipboard = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(inviteLink);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleModeChange = (mode: MerchantServiceType) => {
    setCurrentMode(mode);
    if (mode === "tracking") loadPreset("okoye");
    else if (mode === "trade-credit") loadPreset("chinedu");
    else if (mode === "recovery") loadPreset("ade");
    else loadPreset("unified");
  };

  return (
    <div className="flex flex-col gap-6 pb-20 font-sans">
      <DashboardTabs />

      {/* Mode Explorer Selector (Directly matching wireframe from images 6, 7, 8) */}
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
            onClick={() => handleModeChange("all")}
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
              onChange={() => handleModeChange("all")} 
              className="text-brand focus:ring-brand"
            />
            <span>All Capabilities (Unified)</span>
          </label>

          <label 
            onClick={() => handleModeChange("tracking")}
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
              onChange={() => handleModeChange("tracking")} 
              className="text-brand focus:ring-brand"
            />
            <span>Tracking &amp; Reminders user</span>
          </label>

          <label 
            onClick={() => handleModeChange("trade-credit")}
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
              onChange={() => handleModeChange("trade-credit")} 
              className="text-brand focus:ring-brand"
            />
            <span>Trade Credit user</span>
          </label>

          <label 
            onClick={() => handleModeChange("recovery")}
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
              onChange={() => handleModeChange("recovery")} 
              className="text-brand focus:ring-brand"
            />
            <span>Recovery-only user</span>
          </label>
        </div>
      </div>

      {/* Main Dashboard Dark Navy Hero Card (Matching wireframes 5, 6, 7, 8) */}
      <div className="rounded-2xl bg-[#0F224A] text-white p-6 sm:p-8 shadow-md relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-blue-600/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <span className="text-xs uppercase tracking-widest text-blue-200/80 font-bold">OnCRE Dashboard</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-semibold">
                <ShieldCheck className="h-3 w-3" />
                <span>Verified</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {currentMode === "all" && `Good morning, ${merchant.fullName}`}
              {currentMode === "tracking" && `Hello, ${merchant.fullName}`}
              {currentMode === "trade-credit" && `Hello, ${merchant.businessName || merchant.fullName}`}
              {currentMode === "recovery" && `Hello, ${merchant.businessName || merchant.fullName}`}
            </h1>

            <p className="mt-1 text-sm text-blue-100/70">
              {currentMode === "all" && "Here's what's happening with your business across all active channels."}
              {currentMode === "tracking" && "Uses Tracking & Reminders only."}
              {currentMode === "trade-credit" && "Uses Trade Credit and Tracking."}
              {currentMode === "recovery" && "Uses Recovery only."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsInviteBuyerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 px-3.5 py-2 text-xs font-semibold text-white transition-all cursor-pointer backdrop-blur"
            >
              <Store className="h-3.5 w-3.5 text-blue-300" />
              <span>Invite Buyer on Credit</span>
            </button>
            <button
              onClick={() => setIsRecommendSellerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 px-3.5 py-2 text-xs font-semibold text-white transition-all cursor-pointer backdrop-blur"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-emerald-300" />
              <span>Recommend a Seller</span>
            </button>
          </div>
        </div>

        {/* Dynamic Financial Metrics Bar */}
        <div className="mt-8 pt-6 border-t border-white/10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Metric: Money Owed to You */}
          {currentMode !== "recovery" && (
            <div className="rounded-xl bg-white/5 border border-white/10 p-4 backdrop-blur-xs">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-blue-200">Money Owed to You</span>
                <span className="inline-flex items-center rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-medium">
                  Service active
                </span>
              </div>
              <div className="text-3xl font-extrabold tracking-tight text-white mt-1">
                {currentMode === "trade-credit" ? "₦780,000" : "₦450,000"}
              </div>
              <p className="mt-1 text-[11px] text-blue-200/70">
                {currentMode === "trade-credit" ? "Across 5 trade credit buyers" : "Across 8 credit sales customers"}
              </p>
            </div>
          )}

          {/* Metric: Money You Owe (Visible in Unified & Trade Credit) */}
          {(currentMode === "all" || currentMode === "trade-credit") && (
            <div className="rounded-xl bg-white/5 border border-white/10 p-4 backdrop-blur-xs">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-blue-200">Money You Owe</span>
                <span className="inline-flex items-center rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 px-2 py-0.5 text-[10px] font-medium">
                  Trade Credit Limit
                </span>
              </div>
              <div className="text-3xl font-extrabold tracking-tight text-white mt-1">
                ₦120,000
              </div>
              <p className="mt-1 text-[11px] text-blue-200/70">
                Owed to 1 verified supplier (Next due in 14 days)
              </p>
            </div>
          )}

          {/* Metric: Total Submitted for Recovery */}
          {(currentMode === "all" || currentMode === "recovery") && (
            <div className="rounded-xl bg-white/5 border border-white/10 p-4 backdrop-blur-xs">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-blue-200">Total Submitted for Recovery</span>
                <span className="inline-flex items-center rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2 py-0.5 text-[10px] font-medium">
                  Recovery active
                </span>
              </div>
              <div className="text-3xl font-extrabold tracking-tight text-white mt-1">
                ₦1,200,000
              </div>
              <p className="mt-1 text-[11px] text-blue-200/70">
                3 debtor cases in 21-day recovery engine
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Mode-Specific "Your Tools" Grid (from Images 6, 7, 8) */}
      {currentMode !== "all" && (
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
                  onClick={() => setIsRecordCreditOpen(true)}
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
                  onClick={() => setIsInviteBuyerOpen(true)}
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
                  onClick={() => setIsRecommendSellerOpen(true)}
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
                  onClick={() => setIsInviteBuyerOpen(true)}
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
                  onClick={() => setIsInviteBuyerOpen(true)}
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
                  onClick={() => setIsSubmitCaseOpen(true)}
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
                  onClick={() => setShowKanbanView(!showKanbanView)}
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
                  onClick={() => setShowKanbanView(true)}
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
                onClick={() => handleModeChange("recovery")}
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
                onClick={() => handleModeChange("recovery")}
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
                onClick={() => handleModeChange("tracking")}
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
      )}

      {/* Unified View "What would you like to do?" (Image 5) */}
      {(currentMode === "all" || showKanbanView) && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-navy">What would you like to do?</h2>
              <p className="text-xs text-muted-foreground">Select a service to access tools or manage active cases.</p>
            </div>
            <button
              onClick={() => setShowKanbanView(!showKanbanView)}
              className="text-xs font-semibold text-brand hover:underline"
            >
              {showKanbanView ? "Hide Recovery Pipeline" : "View Case Pipeline"}
            </button>
          </div>

          <div className="space-y-3">
            {/* Row 1: Buy Goods on Credit */}
            <div 
              onClick={() => setIsRecommendSellerOpen(true)}
              className="group flex items-center justify-between rounded-2xl border border-border bg-white p-5 transition-all hover:border-brand hover:shadow-sm cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-brand group-hover:bg-brand group-hover:text-white transition-colors">
                  <ShoppingBag className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-navy group-hover:text-brand transition-colors">
                    Buy Goods on Credit
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Get stock and supplies on credit from participating wholesalers and distributors
                  </p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-brand group-hover:translate-x-1 transition-all" />
            </div>

            {/* Row 2: Sell Goods on Credit */}
            <div 
              onClick={() => setIsInviteBuyerOpen(true)}
              className="group flex items-center justify-between rounded-2xl border border-border bg-white p-5 transition-all hover:border-brand hover:shadow-sm cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 group-hover:bg-indigo-700 group-hover:text-white transition-colors">
                  <Store className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-navy group-hover:text-indigo-700 transition-colors">
                    Sell Goods on Credit
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Extend credit to verified retail buyers with automated payment schedules
                  </p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-brand group-hover:translate-x-1 transition-all" />
            </div>

            {/* Row 3: Track & Remind */}
            <div 
              onClick={() => setIsRecordCreditOpen(true)}
              className="group flex items-center justify-between rounded-2xl border border-border bg-white p-5 transition-all hover:border-brand hover:shadow-sm cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                  <BellRing className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-navy group-hover:text-amber-700 transition-colors">
                    Track &amp; Remind
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    See who owes you and send automatic WhatsApp &amp; SMS payment reminders
                  </p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-brand group-hover:translate-x-1 transition-all" />
            </div>

            {/* Row 4: Recover My Money */}
            <div 
              onClick={() => {
                setShowKanbanView(true);
                setIsSubmitCaseOpen(true);
              }}
              className="group flex items-center justify-between rounded-2xl border border-border bg-white p-5 transition-all hover:border-brand hover:shadow-sm cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-700 group-hover:bg-purple-700 group-hover:text-white transition-colors">
                  <Scale className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-navy group-hover:text-purple-700 transition-colors">
                    Recover My Money
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Get help with unpaid debts through OnCRE's 21-day structured recovery engine
                  </p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-brand group-hover:translate-x-1 transition-all" />
            </div>
          </div>
        </div>
      )}

      {/* Case-Level Recovery Pipeline Section (Document Emphasis: Recovery has case-level status) */}
      {(showKanbanView || currentMode === "recovery") && (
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
              onClick={() => setIsSubmitCaseOpen(true)}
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
                {INITIAL_CASES.filter((c) => c.phase === "phase1").map((c) => (
                  <div 
                    key={c.id} 
                    onClick={() => setSelectedCase(c)}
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
                {INITIAL_CASES.filter((c) => c.phase === "phase2").map((c) => (
                  <div 
                    key={c.id} 
                    onClick={() => setSelectedCase(c)}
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
                {INITIAL_CASES.filter((c) => c.phase === "phase3").map((c) => (
                  <div 
                    key={c.id} 
                    onClick={() => setSelectedCase(c)}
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
      )}

      {/* ── MODAL 1: Invite a Buyer on Credit (Journey A) ── */}
      {isInviteBuyerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl relative">
            <button
              onClick={() => setIsInviteBuyerOpen(false)}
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
                "{merchant.businessName || merchant.fullName} has invited you to access goods on credit through OnCRE."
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
                    onClick={copyToClipboard}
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
                href={`https://wa.me/?text=${encodeURIComponent(`Hello! ${merchant.businessName || merchant.fullName} has invited you to access trade credit on OnCRE. Click to register and request your limit: ${inviteLink}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 rounded-md bg-emerald-600 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors"
              >
                <Share2 className="h-3.5 w-3.5" />
                <span>Share via WhatsApp</span>
              </a>
              <button
                onClick={() => setIsInviteBuyerOpen(false)}
                className="rounded-md border border-border px-4 py-2.5 text-xs font-medium text-navy hover:bg-slate-50"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── MODAL 2: Recommend a Seller (Journey B) ── */}
      {isRecommendSellerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl relative">
            <button
              onClick={() => {
                setIsRecommendSellerOpen(false);
                setRecommendSent(false);
              }}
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
                  onClick={() => {
                    setIsRecommendSellerOpen(false);
                    setRecommendSent(false);
                  }}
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
      )}

      {/* ── MODAL 3: Record New Credit ── */}
      {isRecordCreditOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl relative">
            <button
              onClick={() => setIsRecordCreditOpen(false)}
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

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert(`Credit recorded for ${newCustomerName} (₦${newCreditAmount}). Automated WhatsApp reminders scheduled.`);
                setIsRecordCreditOpen(false);
                setNewCustomerName("");
                setNewCreditAmount("");
                setNewCustomerPhone("");
              }}
              className="space-y-3.5"
            >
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
      )}

      {/* ── MODAL 4: Submit a Recovery Case ── */}
      {isSubmitCaseOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl relative">
            <button
              onClick={() => setIsSubmitCaseOpen(false)}
              className="absolute right-4 top-4 text-muted-foreground hover:text-navy"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                <Scale className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-navy">Submit a Debt Recovery Case</h3>
                <p className="text-xs text-muted-foreground">Trigger the 21-Day Automated Recovery Clock</p>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert(`Recovery mandate created for ${caseDebtor} (₦${caseAmount}). Phase 1 friendly outreach launched.`);
                setIsSubmitCaseOpen(false);
                setShowKanbanView(true);
              }}
              className="space-y-3.5"
            >
              <p className="text-xs text-muted-foreground leading-relaxed">
                Enter your debtor's verified details. OnCRE operates on a commission-only recovery model upon successful settlement.
              </p>

              <div>
                <label className="text-xs font-semibold text-navy mb-1 block">Debtor Name / Business *</label>
                <input
                  type="text"
                  required
                  value={caseDebtor}
                  onChange={(e) => setCaseDebtor(e.target.value)}
                  placeholder="e.g. Kenneth Nwosu Trading Co."
                  className="w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-xs outline-none focus:border-brand focus:ring-1 focus:ring-brand"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-navy mb-1 block">Debtor Phone *</label>
                  <input
                    type="text"
                    required
                    value={casePhone}
                    onChange={(e) => setCasePhone(e.target.value)}
                    placeholder="0803 000 1122"
                    className="w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-xs outline-none focus:border-brand focus:ring-1 focus:ring-brand"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-navy mb-1 block">Outstanding Amount (₦) *</label>
                  <input
                    type="number"
                    required
                    value={caseAmount}
                    onChange={(e) => setCaseAmount(e.target.value)}
                    placeholder="120000"
                    className="w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-xs outline-none focus:border-brand focus:ring-1 focus:ring-brand"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-navy mb-1 block">Invoice / Receipt Reference</label>
                <input
                  type="text"
                  placeholder="INV-2026-904"
                  className="w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-xs outline-none focus:border-brand focus:ring-1 focus:ring-brand"
                />
              </div>

              <div className="rounded-xl bg-purple-50/70 border border-purple-100 p-3 text-[11px] text-purple-900 leading-relaxed">
                By submitting, you sign the recovery mandate authorizing OnCRE to represent your claim professionally in Phase 1 (Friendly), Phase 2 (Demand Notice), and Phase 3 (Legal/Bureau).
              </div>

              <button
                type="submit"
                className="w-full rounded-md bg-brand py-3 text-xs font-semibold text-white hover:bg-brand/90 shadow-sm cursor-pointer"
              >
                Submit Case &amp; Sign Mandate →
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ── CASE DETAILS DRAWER ── */}
      {selectedCase && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-black/40 backdrop-blur-2xs p-0 animate-in fade-in">
          <div className="h-full w-full max-w-md bg-white p-6 shadow-2xl overflow-y-auto flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-border pb-4 mb-4">
                <div>
                  <span className="text-[10px] font-bold text-brand uppercase">{selectedCase.id}</span>
                  <h3 className="text-lg font-bold text-navy">{selectedCase.debtorName}</h3>
                </div>
                <button
                  onClick={() => setSelectedCase(null)}
                  className="text-muted-foreground hover:text-navy"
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
                  alert("Legal escalation notice served.");
                  setSelectedCase(null);
                }}
                className="flex-1 rounded-md bg-brand py-2.5 text-xs font-semibold text-white hover:bg-brand/90"
              >
                Send Urgent Reminder
              </button>
              <button
                onClick={() => setSelectedCase(null)}
                className="rounded-md border border-border px-4 py-2.5 text-xs font-medium text-navy hover:bg-slate-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
