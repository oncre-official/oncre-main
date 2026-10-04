import React, { createContext, useContext, useState, useEffect } from "react";

export type MerchantServiceType = "tracking" | "trade-credit" | "recovery" | "all";

export interface MerchantProfile {
  fullName: string;
  businessName: string;
  businessType: string;
  phone: string;
  email: string;
  isVerified: boolean;
  activeServices: {
    tracking: boolean;
    tradeCreditSelling: boolean;
    tradeCreditBuying: boolean;
    recovery: boolean;
  };
  metrics: {
    moneyOwedToYou: number;
    moneyYouOwe: number;
    totalSubmittedForRecovery: number;
  };
  recoveryCasesCount: number;
  journeyType?: "independent" | "seller-invite" | "buyer-recommend";
  inviterName?: string;
}

export const PRESET_MERCHANTS: Record<string, MerchantProfile> = {
  okoye: {
    fullName: "Madam Okoye",
    businessName: "Okoye Provisions & Wholesale",
    businessType: "Sole proprietor",
    phone: "+234 803 123 4567",
    email: "okoye.stores@gmail.com",
    isVerified: true,
    activeServices: {
      tracking: true,
      tradeCreditSelling: false,
      tradeCreditBuying: false,
      recovery: false,
    },
    metrics: {
      moneyOwedToYou: 450000,
      moneyYouOwe: 0,
      totalSubmittedForRecovery: 0,
    },
    recoveryCasesCount: 0,
  },
  chinedu: {
    fullName: "Chinedu Stores",
    businessName: "Chinedu Enterprises Ltd",
    businessType: "Limited liability",
    phone: "+234 802 987 6543",
    email: "chinedu.stores@gmail.com",
    isVerified: true,
    activeServices: {
      tracking: true,
      tradeCreditSelling: true,
      tradeCreditBuying: true,
      recovery: false,
    },
    metrics: {
      moneyOwedToYou: 780000,
      moneyYouOwe: 120000,
      totalSubmittedForRecovery: 0,
    },
    recoveryCasesCount: 0,
  },
  ade: {
    fullName: "Ade Distribution",
    businessName: "Ade Logistics & Distribution",
    businessType: "Limited liability",
    phone: "+234 701 445 6677",
    email: "ade.distribution@gmail.com",
    isVerified: true,
    activeServices: {
      tracking: false,
      tradeCreditSelling: false,
      tradeCreditBuying: false,
      recovery: true,
    },
    metrics: {
      moneyOwedToYou: 0,
      moneyYouOwe: 0,
      totalSubmittedForRecovery: 1200000,
    },
    recoveryCasesCount: 3,
  },
  unified: {
    fullName: "Madam Okoye",
    businessName: "Okoye Enterprise",
    businessType: "Limited liability",
    phone: "+234 705 654 9038",
    email: "okoye.enterprise@gmail.com",
    isVerified: true,
    activeServices: {
      tracking: true,
      tradeCreditSelling: true,
      tradeCreditBuying: true,
      recovery: true,
    },
    metrics: {
      moneyOwedToYou: 450000,
      moneyYouOwe: 120000,
      totalSubmittedForRecovery: 300000,
    },
    recoveryCasesCount: 2,
  },
};

interface MerchantContextValue {
  merchant: MerchantProfile;
  setMerchant: React.Dispatch<React.SetStateAction<MerchantProfile>>;
  currentMode: MerchantServiceType;
  setCurrentMode: (mode: MerchantServiceType) => void;
  loadPreset: (key: "okoye" | "chinedu" | "ade" | "unified") => void;
  toggleService: (service: keyof MerchantProfile["activeServices"]) => void;
  formatNaira: (amount: number) => string;
}

const MerchantContext = createContext<MerchantContextValue | undefined>(undefined);

export function MerchantProvider({ children }: { children: React.ReactNode }) {
  const [merchant, setMerchant] = useState<MerchantProfile>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("oncre_merchant_profile");
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          // fallback to default
        }
      }
    }
    return PRESET_MERCHANTS.unified;
  });

  const [currentMode, setCurrentMode] = useState<MerchantServiceType>("all");

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("oncre_merchant_profile", JSON.stringify(merchant));
    }
  }, [merchant]);

  const loadPreset = (key: "okoye" | "chinedu" | "ade" | "unified") => {
    const preset = PRESET_MERCHANTS[key];
    if (preset) {
      setMerchant(preset);
      if (key === "okoye") setCurrentMode("tracking");
      else if (key === "chinedu") setCurrentMode("trade-credit");
      else if (key === "ade") setCurrentMode("recovery");
      else setCurrentMode("all");
    }
  };

  const toggleService = (service: keyof MerchantProfile["activeServices"]) => {
    setMerchant((prev) => ({
      ...prev,
      activeServices: {
        ...prev.activeServices,
        [service]: !prev.activeServices[service],
      },
    }));
  };

  const formatNaira = (amount: number) => {
    return new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(amount).replace("NGN", "₦");
  };

  return (
    <MerchantContext.Provider
      value={{
        merchant,
        setMerchant,
        currentMode,
        setCurrentMode,
        loadPreset,
        toggleService,
        formatNaira,
      }}
    >
      {children}
    </MerchantContext.Provider>
  );
}

export function useMerchant() {
  const ctx = useContext(MerchantContext);
  if (!ctx) {
    throw new Error("useMerchant must be used within a MerchantProvider");
  }
  return ctx;
}
