import { useState } from "react";
import { ChevronDown, Store, UserCheck, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { SignupField } from "./SignupField";
import { useMerchant } from "@/lib/merchant-context";

interface Step1AccountProps {
  onNext: () => void;
  journey?: string;
  inviterName?: string;
}

export function Step1Account({ onNext, journey, inviterName }: Step1AccountProps) {
  const { merchant, setMerchant } = useMerchant();

  const [fullName, setFullName] = useState(merchant.fullName || "Precious Ajonode");
  const [phone, setPhone] = useState(merchant.phone || "09065109876");
  const [businessName, setBusinessName] = useState(merchant.businessName || "Precious Ajonode Group");
  const [businessType, setBusinessType] = useState(merchant.businessType || "Limited liability");
  const [email, setEmail] = useState(merchant.email || "precious.ajonode@gmail.com");
  const [password, setPassword] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const getPasswordStrength = () => {
    if (!password) return { bars: 0, label: "Too weak", color: "text-red-500" };
    if (password.length < 5) return { bars: 1, label: "Weak Password", color: "text-red-500", barColor: "bg-red-500" };
    if (password.length < 8) return { bars: 2, label: "Moderate Password", color: "text-yellow-500", barColor: "bg-yellow-500" };
    return { bars: 4, label: "Strong Password", color: "text-green-500", barColor: "bg-green-500" };
  };

  const strength = getPasswordStrength();

  const handleContinue = () => {
    setMerchant((prev) => ({
      ...prev,
      fullName: fullName.trim() || prev.fullName,
      phone: phone.trim() || prev.phone,
      businessName: businessName.trim() || prev.businessName,
      businessType: businessType || prev.businessType,
      email: email.trim() || prev.email,
      journeyType: (journey as any) || "independent",
      inviterName: inviterName || undefined,
    }));
    onNext();
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Contextual Invitation Banner (Journey A & B) */}
      {journey === "seller-invite" && inviterName && (
        <div className="mx-auto w-full max-w-2xl px-4 sm:px-0 mb-6">
          <div className="rounded-xl border border-blue-200 bg-blue-50/80 p-4 sm:p-5 flex items-start gap-3.5 shadow-sm">
            <div className="h-10 w-10 shrink-0 rounded-full bg-blue-100 flex items-center justify-center text-brand">
              <Store className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand">Trade Credit Invitation</span>
                <span className="inline-flex items-center rounded-full bg-blue-200/80 px-2 py-0.5 text-[10px] font-medium text-navy">
                  Verified Partner
                </span>
              </div>
              <p className="mt-1 text-sm text-navy leading-relaxed">
                <strong className="font-semibold text-brand">{inviterName}</strong> has invited you to access goods on credit through OnCRE.
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Complete your merchant registration to review your trade limit and connect directly with {inviterName}.
              </p>
            </div>
          </div>
        </div>
      )}

      {journey === "buyer-recommend" && inviterName && (
        <div className="mx-auto w-full max-w-2xl px-4 sm:px-0 mb-6">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 sm:p-5 flex items-start gap-3.5 shadow-sm">
            <div className="h-10 w-10 shrink-0 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
              <UserCheck className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">Buyer Recommendation</span>
              </div>
              <p className="mt-1 text-sm text-navy leading-relaxed">
                <strong className="font-semibold text-emerald-800">{inviterName}</strong> recommended your business to supply goods on trade credit through OnCRE.
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Set up your merchant account to extend credit safely with automated reminders and credit assessments.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="text-center mb-8 px-4">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-100 px-3 py-1 mb-3 text-xs font-medium text-brand">
          <Sparkles className="h-3.5 w-3.5" />
          <span>One Account. Multiple Ways to Trade.</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-navy mb-2">
          Set up your OnCRE Merchant Account
        </h1>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          Every business joins as an OnCRE Merchant. Capabilities unlock progressively as you need them.
        </p>
      </div>

      <div className="mx-auto w-full max-w-2xl px-4 sm:px-0 flex flex-col gap-8 pb-20">
        <section>
          <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">Your Details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <SignupField label="Full Name" required>
              <input 
                type="text" 
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Precious Ajonode" 
                className="w-full rounded-md border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand focus:ring-1 focus:ring-brand" 
              />
            </SignupField>
            <SignupField label="Phone Number" required>
              <input 
                type="text" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="09065109876" 
                className="w-full rounded-md border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand focus:ring-1 focus:ring-brand" 
              />
            </SignupField>
          </div>
        </section>

        <section>
          <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">Business Details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <SignupField label="Registered Business Name" required>
              <input 
                type="text" 
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Precious Ajonode Group" 
                className="w-full rounded-md border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand focus:ring-1 focus:ring-brand" 
              />
            </SignupField>
            <div className="relative">
              <SignupField label="Business Type" required>
                <div 
                  className="w-full rounded-md border border-border bg-white px-4 py-3 text-sm flex items-center justify-between cursor-pointer"
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                >
                  <span className={businessType ? "text-navy" : "text-muted-foreground"}>{businessType || "Select"}</span>
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </div>
              </SignupField>
              {isDropdownOpen && (
                <div className="absolute top-full left-0 mt-1 w-full rounded-md border border-border bg-white shadow-lg z-10 py-1">
                  {["Sole proprietor", "Limited liability", "Partnership", "Wholesaler / Distributor", "Retailer", "Other"].map((type) => (
                    <div 
                      key={type} 
                      className="px-4 py-2.5 text-sm hover:bg-blue-50 hover:text-brand cursor-pointer"
                      onClick={() => { setBusinessType(type); setIsDropdownOpen(false); }}
                    >
                      {type}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-4">Sign-In Credentials</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <SignupField label="Business Email" required>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="PreciousAjonodeGroup@gmail.com" 
                className="w-full rounded-md border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand focus:ring-1 focus:ring-brand" 
              />
            </SignupField>
            <div>
              <SignupField label="Password" required>
                <input 
                  type="password" 
                  placeholder="Create a secure password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-md border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand focus:ring-1 focus:ring-brand" 
                />
              </SignupField>
              {/* Password strength */}
              <div className="mt-2 flex items-center justify-between gap-2">
                <div className="flex flex-1 gap-1">
                  {[1, 2, 3, 4].map((bar) => (
                    <div 
                      key={bar} 
                      className={cn(
                        "h-1 flex-1 rounded-full",
                        !password ? "bg-brand/20" : bar <= strength.bars ? strength.barColor : "bg-[#1E1E1E]"
                      )}
                    />
                  ))}
                </div>
                <span className={cn("text-[10px] font-medium min-w-[90px] text-right", strength.color)}>
                  {strength.label}
                </span>
              </div>
            </div>
          </div>
        </section>

        <button 
          onClick={handleContinue}
          className="w-full rounded-md bg-brand py-3.5 text-sm font-semibold text-white transition-all hover:bg-brand/90 shadow-sm"
        >
          Continue to Verification →
        </button>
      </div>
    </div>
  );
}
