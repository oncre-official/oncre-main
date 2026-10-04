import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import visualPattern from "@/assets/visual-pattern.svg";
import { useRegisterHero } from "@/lib/hero-context";
import { useState } from "react";
import { Eye, EyeOff, ShieldCheck, ArrowRight, Store, BellRing, Scale } from "lucide-react";
import { useMerchant, PRESET_MERCHANTS } from "@/lib/merchant-context";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-navy">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </span>
      {children}
    </label>
  );
}

function LoginPage() {
  const navigate = useNavigate();
  const { setMerchant, setCurrentMode } = useMerchant();

  const [identifier, setIdentifier] = useState("okoye.stores@gmail.com");
  const [password, setPassword] = useState("••••••••");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  useRegisterHero({
    backgroundColor: "#ffffff",
    backgroundImage: visualPattern,
    theme: "light",
  });

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // If identifier matches one of our presets, load it
    const lower = identifier.toLowerCase();
    if (lower.includes("chinedu")) {
      setMerchant(PRESET_MERCHANTS.chinedu);
      setCurrentMode("trade-credit");
    } else if (lower.includes("ade")) {
      setMerchant(PRESET_MERCHANTS.ade);
      setCurrentMode("recovery");
    } else {
      setMerchant(PRESET_MERCHANTS.okoye);
      setCurrentMode("tracking");
    }

    setTimeout(() => {
      navigate({ to: "/dashboard" });
    }, 400);
  };

  const handleQuickLogin = (presetKey: "okoye" | "chinedu" | "ade") => {
    const preset = PRESET_MERCHANTS[presetKey];
    setMerchant(preset);
    if (presetKey === "okoye") {
      setIdentifier(preset.email);
      setCurrentMode("tracking");
    } else if (presetKey === "chinedu") {
      setIdentifier(preset.email);
      setCurrentMode("trade-credit");
    } else if (presetKey === "ade") {
      setIdentifier(preset.email);
      setCurrentMode("recovery");
    }
    navigate({ to: "/dashboard" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      <SiteHeader />

      <section className="relative flex-1 flex flex-col items-center justify-center -mt-20 pt-24 pb-16" style={{ backgroundColor: "#ffffff" }}>
        {/* Background Pattern */}
        <div
          className="absolute inset-0 z-0 opacity-100 pointer-events-none"
          style={{
            backgroundImage: `url(${visualPattern})`,
            backgroundSize: "cover",
            backgroundPosition: "top center",
            backgroundRepeat: "repeat",
          }}
        />

        <div className="relative z-10 w-full max-w-[480px] px-6 py-6">
          {/* Header */}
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

          {/* Quick Demo Switcher matching Document Merchants */}
          <div className="mb-6 rounded-xl border border-border bg-slate-50/70 p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-2 text-center">
              Quick Demo Personas (from benchmarked doc)
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => handleQuickLogin("okoye")}
                className="flex flex-col items-center justify-center rounded-lg border border-border bg-white p-2 text-center transition-all hover:border-brand hover:shadow-xs group cursor-pointer"
              >
                <BellRing className="h-4 w-4 text-brand mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-bold text-navy">Madam Okoye</span>
                <span className="text-[9px] text-muted-foreground">Tracking only</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin("chinedu")}
                className="flex flex-col items-center justify-center rounded-lg border border-border bg-white p-2 text-center transition-all hover:border-brand hover:shadow-xs group cursor-pointer"
              >
                <Store className="h-4 w-4 text-indigo-600 mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-bold text-navy">Chinedu Stores</span>
                <span className="text-[9px] text-muted-foreground">Trade Credit</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickLogin("ade")}
                className="flex flex-col items-center justify-center rounded-lg border border-border bg-white p-2 text-center transition-all hover:border-brand hover:shadow-xs group cursor-pointer"
              >
                <Scale className="h-4 w-4 text-purple-600 mb-1 group-hover:scale-110 transition-transform" />
                <span className="text-[11px] font-bold text-navy">Ade Distrib.</span>
                <span className="text-[9px] text-muted-foreground">Recovery only</span>
              </button>
            </div>
          </div>

          {/* Form */}
          <form className="space-y-4 rounded-2xl border border-border bg-white p-6 shadow-sm" onSubmit={handleSignIn}>
            <Field label="Business Email or Phone" required>
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="merchant@example.com or 080..."
                className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm outline-none transition-all placeholder:text-muted-foreground/60 focus:border-brand focus:ring-2 focus:ring-brand/20"
                required
              />
            </Field>

            <Field label="Password" required>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-md border border-input bg-background px-4 py-3 pr-10 text-sm outline-none transition-all placeholder:text-muted-foreground/60 focus:border-brand focus:ring-2 focus:ring-brand/20"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-navy"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </Field>

            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-muted-foreground hover:text-navy">
                <input type="checkbox" defaultChecked className="rounded border-gray-300 text-brand focus:ring-brand" />
                <span>Remember this device</span>
              </label>
              <a href="#forgot" onClick={(e) => { e.preventDefault(); alert("Password reset instructions sent to your email."); }} className="font-medium text-brand hover:underline">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-3 w-full rounded-md bg-brand py-3 text-sm font-semibold text-white transition-all hover:bg-brand/90 focus:outline-none focus:ring-4 focus:ring-brand/20 flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <span>{loading ? "Signing in..." : "Sign in to Merchant Account"}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Footer link */}
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don't have an OnCRE merchant account?{" "}
            <Link to="/signup" className="font-semibold text-brand hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
