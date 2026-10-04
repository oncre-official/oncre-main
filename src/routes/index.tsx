import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useRegisterHero } from "@/lib/hero-context";
import visualPattern from "@/assets/visual-pattern.svg";

import {
  HeroSection,
  ProblemSection,
  SolutionsSection,
  WhyOncreSection,
  HowItWorksSection,
  RealResultsSection,
  BlogSection,
  FaqSection,
  FinalCtaSection,
} from "@/components/landing";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  useRegisterHero({
    backgroundColor: "#001D4A",
    backgroundImage: visualPattern,
    theme: "dark",
  });

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      {/* 01 — HERO */}
      <HeroSection />

      {/* 02 — THE PROBLEM */}
      <ProblemSection />

      {/* 03 — OUR SOLUTIONS */}
      <SolutionsSection />

      {/* 04 — WHY ONCRE */}
      <WhyOncreSection />

      {/* 05 — HOW IT WORKS */}
      <HowItWorksSection />

      {/* 06 — REAL RESULTS */}
      <RealResultsSection />

      {/* 07 — FROM THE ONCRE BLOG */}
      <BlogSection />

      {/* 08 — FREQUENTLY ASKED QUESTIONS */}
      <FaqSection />

      {/* 09 — FINAL CTA */}
      <FinalCtaSection />

      <SiteFooter />
    </div>
  );
}
