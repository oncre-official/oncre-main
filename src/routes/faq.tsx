import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FaqHero, FaqSearchAndFilter, FaqList, FaqItemData } from "@/components/faq";

export const Route = createFileRoute("/faq")({
  component: FaqPage,
});

const CATEGORIES = [
  "All",
  "Trade Credit",
  "Sellers & Buyers",
  "Debt Recovery",
  "Enterprise & Lenders",
];

const FAQS: FaqItemData[] = [
  {
    q: "What is OnCRE Trade Credit?",
    a: "OnCRE Trade Credit helps businesses buy and sell goods on credit. Sellers can manage customer credit, track payments, and get recovery support. Buyers can access goods from participating sellers and repay on agreed terms.",
    category: "Trade Credit",
  },
  {
    q: "How can I get goods on credit through OnCRE?",
    a: "You can request goods on credit from a participating seller. The seller reviews your request and offers credit based on the applicable credit terms and recommended limit. The seller decides whether to approve the transaction.",
    category: "Trade Credit",
  },
  {
    q: "Does OnCRE give buyers cash loans?",
    a: "No. OnCRE Trade Credit supports the purchase of goods on credit between participating businesses. Buyers receive goods from the seller, not a cash loan from OnCRE.",
    category: "Trade Credit",
  },
  {
    q: "How does OnCRE help sellers give credit?",
    a: "OnCRE helps sellers understand customer credit history, offer credit within a recommended limit, record transactions, track payments, and get recovery support when needed.",
    category: "Sellers & Buyers",
  },
  {
    q: "Who decides how much credit a buyer receives?",
    a: "The seller makes the final credit decision, guided by OnCRE's recommended credit limit and the agreed transaction terms.",
    category: "Sellers & Buyers",
  },
  {
    q: "How do buyers repay?",
    a: "Buyers repay according to the payment terms agreed with the seller. OnCRE helps both parties keep track of the amount owed, payment dates, and repayment progress.",
    category: "Sellers & Buyers",
  },
  {
    q: "What happens if a buyer misses a payment?",
    a: "OnCRE can send reminders and help arrange repayment. Where necessary, the transaction may move into recovery, subject to the applicable terms and case review.",
    category: "Debt Recovery",
  },
  {
    q: "Can I use OnCRE if customers already owe me money?",
    a: "Yes. You can use Tracking & Reminders to manage existing debts or submit an eligible overdue case directly to our Recovery team.",
    category: "Debt Recovery",
  },
  {
    q: "Can loan companies and cooperatives use OnCRE?",
    a: "Yes. We provide dedicated recovery services for lenders, cooperatives, unions, and financial institutions. Speak to our sales team to discuss your recovery needs.",
    category: "Enterprise & Lenders",
  },
];

function FaqPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = FAQS.filter((faq) => {
    const matchesCategory =
      activeCategory === "All" || faq.category === activeCategory;
    const matchesSearch =
      faq.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.a.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SiteHeader />

      <main className="flex-1 relative overflow-x-hidden">
        {/* HERO SECTION */}
        <FaqHero />

        {/* FAQ LISTING SECTION */}
        <section className="py-16">
          <div className="container-page max-w-4xl flex flex-col items-center text-center">
            <FaqSearchAndFilter
              categories={CATEGORIES}
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
            <FaqList faqs={filteredFaqs} />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
