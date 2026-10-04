import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import visualPattern from "@/assets/visual-pattern.svg";
import { useRegisterHero } from "@/lib/hero-context";
import { ContactHero, ContactForm, ContactSidebar } from "@/components/contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact OnCRE | Talk to Our Team" },
      {
        name: "description",
        content:
          "Get in touch with OnCRE for credit tracking, debt recovery, or enterprise partnership enquiries. WhatsApp or email - we respond within hours.",
      },
      { property: "og:title", content: "Contact OnCRE" },
      { property: "og:description", content: "Talk to the OnCRE team." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  useRegisterHero({
    backgroundColor: "#001D57",
    backgroundImage: visualPattern,
    theme: "dark",
  });

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <ContactHero />

      <section className="py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <ContactForm />
          <ContactSidebar />
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
