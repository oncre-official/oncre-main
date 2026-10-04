import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import visualPattern from "@/assets/visual-pattern.svg";
import { useRegisterHero } from "@/lib/hero-context";
import {
  AboutHero,
  AboutMissionVision,
  AboutHowWeGotHere,
  AboutFounderStatement,
  AboutInvestors,
} from "@/components/about";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About OnCRE | The System Nigerian Credit Was Missing" },
      {
        name: "description",
        content:
          "OnCRE is a credit management and digital debt recovery platform built for how credit actually works in Nigeria - for merchants, lenders, and cooperatives.",
      },
      { property: "og:title", content: "About OnCRE" },
      {
        property: "og:description",
        content:
          "The credit control layer for Nigeria's informal economy - built from real conversations with traders, wholesalers, and cooperatives.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  useRegisterHero({
    backgroundColor: "#E5F1FF",
    backgroundImage: visualPattern,
    theme: "light",
  });

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <AboutHero />
      <AboutMissionVision />
      <AboutHowWeGotHere />
      <AboutFounderStatement />
      <AboutInvestors />
      <SiteFooter />
    </div>
  );
}
