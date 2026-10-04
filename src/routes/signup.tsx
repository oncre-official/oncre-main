import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import visualPattern from "@/assets/visual-pattern.svg";
import { useRegisterHero } from "@/lib/hero-context";

import { ProgressBar } from "@/components/signup/ProgressBar";
import { Step1Account } from "@/components/signup/Step1Account";
import { Step2Verify } from "@/components/signup/Step2Verify";
import { Step3Activate } from "@/components/signup/Step3Activate";
import { Step4Done } from "@/components/signup/Step4Done";
import { Store, UserCheck, UserPlus } from "lucide-react";

export const Route = createFileRoute("/signup")({
  component: SignupPage,
});

function SignupPage() {
  const [step, setStep] = useState(1);
  const [journey, setJourney] = useState<string>("independent");
  const [inviterName, setInviterName] = useState<string>("");

  // Read query params from URL if present
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const j = params.get("journey");
      const seller = params.get("seller");
      const buyer = params.get("buyer");
      if (j === "seller-invite" || seller) {
        setJourney("seller-invite");
        setInviterName(seller || "Okoye Distribution");
      } else if (j === "buyer-recommend" || buyer) {
        setJourney("buyer-recommend");
        setInviterName(buyer || "Amaka Retail Stores");
      }
    }
  }, []);

  // Make the SiteHeader transparent to "flush" perfectly with the background
  useRegisterHero({
    backgroundColor: "transparent",
    theme: "light",
  });

  return (
    <div className="min-h-screen bg-white font-sans">
      <SiteHeader />
      
      {/* Slide the content under the header with -mt-20 pt-20 */}
      <section className="relative -mt-20 pt-20 min-h-screen bg-[#FDFDFD]">
        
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

        <div className="relative z-10">
          {/* Demo Journey Switcher banner from Document */}
          <div className="mx-auto w-full max-w-2xl px-4 pt-4 sm:px-0">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-gray-100/80 p-1.5 text-xs text-muted-foreground border border-gray-200">
              <span className="font-semibold text-navy pl-1">Signup Entry Point:</span>
              <div className="flex flex-wrap items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setJourney("independent");
                    setInviterName("");
                  }}
                  className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                    journey === "independent" ? "bg-white text-navy shadow-sm font-semibold" : "hover:text-navy"
                  }`}
                >
                  <UserPlus className="h-3 w-3" />
                  <span>Independent (Journey C)</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setJourney("seller-invite");
                    setInviterName("Okoye Distribution");
                  }}
                  className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                    journey === "seller-invite" ? "bg-white text-brand shadow-sm font-semibold" : "hover:text-navy"
                  }`}
                >
                  <Store className="h-3 w-3" />
                  <span>Seller Invite (Journey A)</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setJourney("buyer-recommend");
                    setInviterName("Amaka Retail");
                  }}
                  className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                    journey === "buyer-recommend" ? "bg-white text-emerald-700 shadow-sm font-semibold" : "hover:text-navy"
                  }`}
                >
                  <UserCheck className="h-3 w-3" />
                  <span>Buyer Recommend (Journey B)</span>
                </button>
              </div>
            </div>
          </div>

          <ProgressBar currentStep={step} />

          {step === 1 && (
            <Step1Account
              onNext={() => setStep(2)}
              journey={journey}
              inviterName={inviterName}
            />
          )}
          {step === 2 && <Step2Verify onNext={() => setStep(3)} />}
          {step === 3 && <Step3Activate onNext={() => setStep(4)} />}
          {step === 4 && <Step4Done />}
        </div>
      </section>
    </div>
  );
}
