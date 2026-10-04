import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import visualPattern from "@/assets/visual-pattern.svg";
import { useRegisterHero } from "@/lib/hero-context";
import {
  TradeCreditHero,
  TradeCreditWhoFor,
  TradeCreditHowItWorks,
  TradeCreditWhyChoose,
  TradeCreditFinalCta,
} from "@/components/solutions/trade-credit";

export const Route = createFileRoute("/solutions/trade-credit")({
  head: () => ({
    meta: [
      { title: "OnCRE Trade Credit | Buy More. Sell More. Grow Through Credit." },
      {
        name: "description",
        content:
          "A better way for businesses to buy and sell goods on credit with clear payment terms, credit limits, and structured follow-up across Nigeria.",
      },
      { property: "og:title", content: "OnCRE Trade Credit - Buy More. Sell More. Grow Through Credit." },
      {
        property: "og:description",
        content:
          "Sellers offer credit with confidence. Buyers access the stock they need with clear repayment terms.",
      },
    ],
  }),
  component: TradeCreditPage,
});

function TradeCreditPage() {
  useRegisterHero({
    backgroundColor: "#E5F1FF",
    backgroundImage: visualPattern,
    theme: "light",
  });

  return (
    <div className="min-h-screen bg-background font-sans">
      <SiteHeader />
      <TradeCreditHero />
      <TradeCreditWhoFor />
      <TradeCreditHowItWorks />
      <TradeCreditWhyChoose />
      <TradeCreditFinalCta />
      <SiteFooter />
    </div>
  );
}
