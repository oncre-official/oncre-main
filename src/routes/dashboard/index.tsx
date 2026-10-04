import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useMerchant, MerchantServiceType } from "@/lib/merchant-context";
import {
  DashboardTabs,
  ModeExplorer,
  DashboardHeroCard,
  ModeToolsGrid,
  UnifiedActionGrid,
  RecoveryPipeline,
  InviteBuyerModal,
  RecommendSellerModal,
  RecordCreditModal,
  SubmitCaseModal,
  CaseDetailDrawer,
  RecoveryCase,
  INITIAL_CASES,
} from "@/components/dashboard";

export const Route = createFileRoute("/dashboard/")({
  component: DashboardPage,
});

export function DashboardPage() {
  const { merchant, currentMode, setCurrentMode, loadPreset } = useMerchant();

  // Modals state
  const [selectedCase, setSelectedCase] = useState<RecoveryCase | null>(null);
  const [isSubmitCaseOpen, setIsSubmitCaseOpen] = useState(false);
  const [isInviteBuyerOpen, setIsInviteBuyerOpen] = useState(false);
  const [isRecommendSellerOpen, setIsRecommendSellerOpen] = useState(false);
  const [isRecordCreditOpen, setIsRecordCreditOpen] = useState(false);
  const [showKanbanView, setShowKanbanView] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const inviteLink = typeof window !== "undefined"
    ? `${window.location.origin}/signup?journey=seller-invite&seller=${encodeURIComponent(merchant.businessName || merchant.fullName)}`
    : `https://oncre.ng/signup?journey=seller-invite&seller=${encodeURIComponent(merchant.businessName || "Okoye Distribution")}`;

  const copyToClipboard = () => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(inviteLink);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleModeChange = (mode: MerchantServiceType) => {
    setCurrentMode(mode);
    if (mode === "tracking") loadPreset("okoye");
    else if (mode === "trade-credit") loadPreset("chinedu");
    else if (mode === "recovery") loadPreset("ade");
    else loadPreset("unified");
  };

  return (
    <div className="flex flex-col gap-6 pb-20 font-sans">
      <DashboardTabs />

      {/* Mode Explorer Selector */}
      <ModeExplorer
        currentMode={currentMode}
        onModeChange={handleModeChange}
        merchant={merchant}
      />

      {/* Main Dashboard Dark Navy Hero Card */}
      <DashboardHeroCard
        currentMode={currentMode}
        merchant={merchant}
        onOpenInviteBuyer={() => setIsInviteBuyerOpen(true)}
        onOpenRecommendSeller={() => setIsRecommendSellerOpen(true)}
      />

      {/* Mode-Specific "Your Tools" Grid */}
      <ModeToolsGrid
        currentMode={currentMode}
        onModeChange={handleModeChange}
        onOpenRecordCredit={() => setIsRecordCreditOpen(true)}
        onOpenInviteBuyer={() => setIsInviteBuyerOpen(true)}
        onOpenRecommendSeller={() => setIsRecommendSellerOpen(true)}
        onOpenSubmitCase={() => setIsSubmitCaseOpen(true)}
        showKanbanView={showKanbanView}
        onToggleKanban={(show) => setShowKanbanView(show ?? !showKanbanView)}
      />

      {/* Unified View "What would you like to do?" */}
      <UnifiedActionGrid
        currentMode={currentMode}
        showKanbanView={showKanbanView}
        onToggleKanban={() => setShowKanbanView(!showKanbanView)}
        onOpenRecommendSeller={() => setIsRecommendSellerOpen(true)}
        onOpenInviteBuyer={() => setIsInviteBuyerOpen(true)}
        onOpenRecordCredit={() => setIsRecordCreditOpen(true)}
        onOpenSubmitCase={() => {
          setShowKanbanView(true);
          setIsSubmitCaseOpen(true);
        }}
      />

      {/* Case-Level Recovery Pipeline Section */}
      <RecoveryPipeline
        currentMode={currentMode}
        showKanbanView={showKanbanView}
        cases={INITIAL_CASES}
        onSelectCase={setSelectedCase}
        onOpenSubmitCase={() => setIsSubmitCaseOpen(true)}
      />

      {/* Modals & Drawers */}
      <InviteBuyerModal
        isOpen={isInviteBuyerOpen}
        onClose={() => setIsInviteBuyerOpen(false)}
        inviteLink={inviteLink}
        businessName={merchant.businessName || merchant.fullName}
        copiedLink={copiedLink}
        onCopy={copyToClipboard}
      />

      <RecommendSellerModal
        isOpen={isRecommendSellerOpen}
        onClose={() => setIsRecommendSellerOpen(false)}
      />

      <RecordCreditModal
        isOpen={isRecordCreditOpen}
        onClose={() => setIsRecordCreditOpen(false)}
      />

      <SubmitCaseModal
        isOpen={isSubmitCaseOpen}
        onClose={() => setIsSubmitCaseOpen(false)}
        onSuccess={() => setShowKanbanView(true)}
      />

      <CaseDetailDrawer
        selectedCase={selectedCase}
        onClose={() => setSelectedCase(null)}
      />
    </div>
  );
}
