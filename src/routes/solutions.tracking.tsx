import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import visualPattern from "@/assets/visual-pattern.svg";
import { useRegisterHero } from "@/lib/hero-context";
import {
  TrackingHero,
  TrackingProblem,
  TrackingSolution,
  TrackingAudience,
  TrackingProcess,
  TrackingBenefits,
  TrackingFinalCta,
} from "@/components/solutions/tracking";

export const Route = createFileRoute("/solutions/tracking")({
  head: () => ({
    meta: [
      { title: "Credit Tracking & Automated Reminders | OnCRE" },
      {
        name: "description",
        content:
          "Track who owes you and get paid without the chase. One system to record credit, send automatic WhatsApp reminders, and always know who still owes you.",
      },
      { property: "og:title", content: "OnCRE - Tracking & Reminders" },
      {
        property: "og:description",
        content:
          "Record credit sales. Send automatic reminders. Get paid before it becomes a recovery problem.",
      },
    ],
  }),
  component: TrackingPage,
});

function TrackingPage() {
  useRegisterHero({
    backgroundColor: "#E5F1FF",
    backgroundImage: visualPattern,
    theme: "light",
  });

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <TrackingHero />
      <TrackingProblem />
      <TrackingSolution />
      <TrackingAudience />
      <TrackingProcess />
      <TrackingBenefits />
      <TrackingFinalCta />
      <SiteFooter />
    </div>
  );
}
