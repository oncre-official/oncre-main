import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import visualPattern from "@/assets/visual-pattern.svg";
import { useRegisterHero } from "@/lib/hero-context";
import {
  RecoveryHubHero,
  RecoveryPathOptions,
  RecoveryHubFinalCta,
} from "@/components/solutions/recovery";

export const Route = createFileRoute("/solutions/recovery")({
  head: () => ({
    meta: [
      { title: "Debt Recovery - Business & Enterprise | OnCRE" },
      {
        name: "description",
        content:
          "Professional debt recovery for Nigerian businesses and financial institutions. Commission-only for merchants; structured infrastructure for lenders and cooperatives.",
      },
      { property: "og:title", content: "OnCRE - Debt Recovery" },
      {
        property: "og:description",
        content:
          "Recovery for business owners and enterprise NPL portfolios.",
      },
    ],
  }),
  component: RecoveryHubPage,
});

function RecoveryHubPage() {
  useRegisterHero({
    backgroundColor: "#001D57",
    backgroundImage: visualPattern,
    theme: "dark",
  });

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <RecoveryHubHero />
      <RecoveryPathOptions />
      <RecoveryHubFinalCta />
      <SiteFooter />
    </div>
  );
}
