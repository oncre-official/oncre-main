import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import visualPattern from "@/assets/visual-pattern.svg";
import { useRegisterHero } from "@/lib/hero-context";
import {
  ProgressBar,
  SignupJourneyBanner,
  Step1Account,
  Step2Verify,
  Step3Activate,
  Step4Done,
} from "@/components/signup";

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
          <SignupJourneyBanner
            journey={journey}
            onSelectJourney={(j, inviter) => {
              setJourney(j);
              setInviterName(inviter);
            }}
          />

          <ProgressBar currentStep={step} />

          {step === 1 && (
            <Step1Account
              onNext={() => setStep(2)}
              journey={journey}
              inviterName={inviterName}
            />
          )}

          {step === 2 && (
            <Step2Verify
              onNext={() => setStep(3)}
            />
          )}

          {step === 3 && (
            <Step3Activate
              onNext={() => setStep(4)}
            />
          )}

          {step === 4 && (
            <Step4Done />
          )}
        </div>
      </section>
    </div>
  );
}
