import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import visualPattern from "@/assets/visual-pattern.svg";
import { useRegisterHero } from "@/lib/hero-context";
import {
  BusinessRecoveryHero,
  BusinessRecoveryHowItWorks,
  BusinessRecoveryWhyItWorks,
  BusinessRecoveryAudience,
  BusinessRecoveryFinalCta,
} from "@/components/solutions/recovery-business";

export const Route = createFileRoute("/solutions/recovery-business")({
  head: () => ({
    meta: [
      { title: "Recover Unpaid Credit for Your Business | OnCRE" },
      {
        name: "description",
        content:
          "When customers stop paying for goods sold on credit, OnCRE's recovery team steps in - professionally, and on commission only. No recovery, no fee.",
      },
      { property: "og:title", content: "OnCRE - Recovery for Business Owners" },
      {
        property: "og:description",
        content:
          "Get your money back without chasing customers yourself. No recovery, no commission.",
      },
    ],
  }),
  component: RecoveryBusinessPage,
});

function RecoveryBusinessPage() {
  useRegisterHero({
    backgroundColor: "#001D57",
    backgroundImage: visualPattern,
    theme: "dark",
  });

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <BusinessRecoveryHero />
      <BusinessRecoveryHowItWorks />
      <BusinessRecoveryWhyItWorks />
      <BusinessRecoveryAudience />
      <BusinessRecoveryFinalCta />
      <SiteFooter />
    </div>
  );
}
