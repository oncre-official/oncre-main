import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import visualPattern from "@/assets/visual-pattern.svg";
import { useRegisterHero } from "@/lib/hero-context";
import {
  EnterpriseHero,
  EnterpriseFeatures,
  EnterpriseHowItWorks,
  EnterpriseWhyChoose,
  EnterpriseWhoUses,
  EnterpriseFinalCta,
} from "@/components/solutions/recovery-enterprise";

export const Route = createFileRoute("/solutions/recovery-enterprise")({
  head: () => ({
    meta: [
      { title: "Recovery Infrastructure for Delinquent Loan Portfolios | OnCRE" },
      {
        name: "description",
        content:
          "OnCRE helps lenders, cooperatives, and financial institutions manage overdue accounts through a dedicated recovery desk, structured workflows, and portfolio-level reporting.",
      },
      { property: "og:title", content: "OnCRE - Recovery for Financial Institutions" },
      {
        property: "og:description",
        content: "Dedicated recovery desk, bulk portfolio onboarding, reporting, and reconciliation. Built for scale.",
      },
    ],
  }),
  component: EnterprisePage,
});

function EnterprisePage() {
  useRegisterHero({
    backgroundColor: "#E5F1FF",
    backgroundImage: visualPattern,
    theme: "light",
  });

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <EnterpriseHero />
      <EnterpriseFeatures />
      <EnterpriseHowItWorks />
      <EnterpriseWhyChoose />
      <EnterpriseWhoUses />
      <EnterpriseFinalCta />
      <SiteFooter />
    </div>
  );
}
