import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import visualPattern from "@/assets/visual-pattern.svg";
import { useRegisterHero } from "@/lib/hero-context";
import { useState } from "react";
import { useMerchant, PRESET_MERCHANTS } from "@/lib/merchant-context";
import { LoginHeader, QuickPersonaSwitcher, LoginForm } from "@/components/login";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const { setMerchant, setCurrentMode } = useMerchant();

  const [identifier, setIdentifier] = useState("okoye.stores@gmail.com");
  const [loading, setLoading] = useState(false);

  useRegisterHero({
    backgroundColor: "#ffffff",
    backgroundImage: visualPattern,
    theme: "light",
  });

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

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

      <section
        className="relative flex-1 flex flex-col items-center justify-center -mt-20 pt-24 pb-16"
        style={{ backgroundColor: "#ffffff" }}
      >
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
          <LoginHeader />
          <QuickPersonaSwitcher onSelect={handleQuickLogin} />
          <LoginForm
            identifier={identifier}
            setIdentifier={setIdentifier}
            onSubmit={handleSignIn}
            loading={loading}
          />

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
