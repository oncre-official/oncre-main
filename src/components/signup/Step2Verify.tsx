import { useState, useRef } from "react";
import { ShieldCheck, PhoneCall, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMerchant } from "@/lib/merchant-context";

export function Step2Verify({ onNext }: { onNext: () => void }) {
  const { merchant, setMerchant } = useMerchant();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) value = value[0];
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-advance
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const fillTestOtp = () => {
    setOtp(["2", "0", "2", "6", "1", "0"]);
  };

  const handleVerify = () => {
    setMerchant((prev) => ({
      ...prev,
      isVerified: true,
    }));
    onNext();
  };

  const isComplete = otp.every((val) => val !== "");

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 mx-auto max-w-[460px] px-4 sm:px-0 text-center mt-6 pb-20">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 mb-5 shadow-sm">
        <ShieldCheck className="h-7 w-7 text-emerald-600" />
      </div>

      <h1 className="text-3xl font-bold text-navy mb-2">Verify Your Business Phone</h1>
      <p className="text-sm text-muted-foreground mb-8">
        We sent a 6-digit verification code to{" "}
        <span className="font-semibold text-navy">
          {merchant.phone || "+234 7056549038"}
        </span>
      </p>

      <div className="flex justify-center gap-2 sm:gap-3 mb-6">
        {otp.map((val, i) => (
          <input
            key={i}
            ref={(el) => { inputRefs.current[i] = el; }}
            type="text"
            inputMode="numeric"
            value={val}
            maxLength={1}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            className="h-12 w-11 sm:h-14 sm:w-12 rounded-lg border border-border bg-white text-center text-xl font-bold text-navy outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20 shadow-sm"
          />
        ))}
      </div>

      <button
        type="button"
        onClick={fillTestOtp}
        className="mb-8 text-xs text-brand hover:underline font-medium"
      >
        Auto-fill test code (202610)
      </button>

      <button 
        onClick={handleVerify}
        disabled={!isComplete}
        className={cn(
          "w-full rounded-md py-3.5 text-sm font-semibold text-white transition-all shadow-sm flex items-center justify-center gap-2",
          isComplete ? "bg-brand hover:bg-brand/90 cursor-pointer" : "bg-brand/40 cursor-not-allowed"
        )}
      >
        <span>Verify &amp; Continue</span>
        <ArrowRight className="h-4 w-4" />
      </button>

      <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <PhoneCall className="h-3.5 w-3.5" />
        <span>Didn't receive code? Resend via SMS in 45s</span>
      </div>
    </div>
  );
}
