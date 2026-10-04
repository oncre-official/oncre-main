import { createFileRoute, Outlet, Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { OnCreLogo } from "@/components/OnCreLogo";
import { Search, ChevronDown, ShieldCheck, LogOut, Store, BellRing, Scale } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useMerchant, PRESET_MERCHANTS } from "@/lib/merchant-context";

export const Route = createFileRoute("/dashboard")({
  component: DashboardLayout,
});

function DashboardLayout() {
  const routerState = useRouterState();
  const navigate = useNavigate();
  const { merchant, setMerchant, setCurrentMode } = useMerchant();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  const handleSelectPreset = (key: "okoye" | "chinedu" | "ade" | "unified") => {
    setMerchant(PRESET_MERCHANTS[key]);
    if (key === "okoye") setCurrentMode("tracking");
    else if (key === "chinedu") setCurrentMode("trade-credit");
    else if (key === "ade") setCurrentMode("recovery");
    else setCurrentMode("all");
    setDropdownOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-border bg-white px-4 py-3 sm:px-6 shadow-2xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="h-8 w-8 text-brand">
                <OnCreLogo />
              </div>
            </Link>
            <div className="hidden md:flex items-center gap-2 pl-2 border-l border-border/70">
              <span className="text-xs font-bold uppercase tracking-wider text-navy">
                Merchant Portal
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                <ShieldCheck className="h-3 w-3" />
                <span>Verified</span>
              </span>
            </div>
          </div>

          <div className="flex flex-1 items-center justify-end gap-3 sm:gap-4">
            <div className="relative hidden w-full max-w-xs sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search debtors, transactions, cases..."
                className="w-full rounded-md border border-input bg-background pl-9 pr-4 py-2 text-sm outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
            </div>
            
            {/* Merchant Profile & Switcher */}
            <div className="relative" ref={menuRef}>
              <div 
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 rounded-full border border-border bg-white p-1 pr-3 hover:bg-gray-50 cursor-pointer transition-colors shadow-2xs"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-white font-bold text-xs">
                  {getInitials(merchant.fullName || merchant.businessName || "MO")}
                </div>
                <div className="text-left hidden sm:block">
                  <p className="text-xs font-bold text-navy leading-tight">{merchant.businessName || merchant.fullName}</p>
                  <p className="text-[10px] text-muted-foreground capitalize">
                    {merchant.businessType || "Merchant"}
                  </p>
                </div>
                <ChevronDown className="h-3.5 w-3.5 text-muted-foreground hidden sm:block" />
              </div>

              {dropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-64 rounded-xl border border-border bg-white shadow-xl z-50 py-2 animate-in fade-in slide-in-from-top-2">
                  <div className="px-4 py-2.5 border-b border-border/60">
                    <p className="text-xs font-bold text-navy">{merchant.fullName}</p>
                    <p className="text-[11px] text-muted-foreground truncate">{merchant.email}</p>
                    <p className="mt-1 text-[10px] font-semibold text-brand bg-blue-50 px-2 py-0.5 rounded-full inline-block">
                      OnCRE Merchant Account
                    </p>
                  </div>

                  <div className="px-3 py-2">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5 px-1">
                      Switch Demo Merchant Persona:
                    </p>
                    <button
                      type="button"
                      onClick={() => handleSelectPreset("okoye")}
                      className="w-full flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-left hover:bg-blue-50 hover:text-brand transition-colors cursor-pointer"
                    >
                      <BellRing className="h-3.5 w-3.5 text-brand shrink-0" />
                      <div>
                        <p className="font-semibold text-navy">Madam Okoye</p>
                        <p className="text-[10px] text-muted-foreground">Tracking &amp; Reminders</p>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectPreset("chinedu")}
                      className="w-full flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-left hover:bg-indigo-50 hover:text-indigo-700 transition-colors cursor-pointer"
                    >
                      <Store className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
                      <div>
                        <p className="font-semibold text-navy">Chinedu Stores</p>
                        <p className="text-[10px] text-muted-foreground">Trade Credit &amp; Tracking</p>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSelectPreset("ade")}
                      className="w-full flex items-center gap-2 rounded-lg px-2 py-1.5 text-xs text-left hover:bg-purple-50 hover:text-purple-700 transition-colors cursor-pointer"
                    >
                      <Scale className="h-3.5 w-3.5 text-purple-600 shrink-0" />
                      <div>
                        <p className="font-semibold text-navy">Ade Distribution</p>
                        <p className="text-[10px] text-muted-foreground">Recovery Only</p>
                      </div>
                    </button>
                  </div>

                  <div className="border-t border-border/60 pt-1 mt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setDropdownOpen(false);
                        navigate({ to: "/login" });
                      }}
                      className="w-full flex items-center gap-2 px-4 py-2 text-xs text-red-600 hover:bg-red-50 transition-colors text-left"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      <span>Sign out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <Outlet />
      </main>
    </div>
  );
}
