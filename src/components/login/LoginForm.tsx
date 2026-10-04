import { useState } from "react";
import { Eye, EyeOff, ArrowRight } from "lucide-react";

interface LoginFormProps {
  identifier: string;
  setIdentifier: (val: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  loading: boolean;
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-navy">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </span>
      {children}
    </label>
  );
}

export function LoginForm({ identifier, setIdentifier, onSubmit, loading }: LoginFormProps) {
  const [password, setPassword] = useState("••••••••");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form className="space-y-4 rounded-2xl border border-border bg-white p-6 shadow-sm" onSubmit={onSubmit}>
      <Field label="Business Email or Phone" required>
        <input
          type="text"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          placeholder="merchant@example.com or 080..."
          className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm outline-none transition-all placeholder:text-muted-foreground/60 focus:border-brand focus:ring-2 focus:ring-brand/20"
          required
        />
      </Field>

      <Field label="Password" required>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="w-full rounded-md border border-input bg-background px-4 py-3 pr-10 text-sm outline-none transition-all placeholder:text-muted-foreground/60 focus:border-brand focus:ring-2 focus:ring-brand/20"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-navy cursor-pointer"
            aria-label="Toggle password visibility"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </Field>

      <div className="flex items-center justify-between text-xs pt-1">
        <label className="flex items-center gap-2 cursor-pointer text-muted-foreground hover:text-navy">
          <input type="checkbox" defaultChecked className="rounded border-gray-300 text-brand focus:ring-brand" />
          <span>Remember this device</span>
        </label>
        <a
          href="#forgot"
          onClick={(e) => {
            e.preventDefault();
            alert("Password reset instructions sent to your email.");
          }}
          className="font-medium text-brand hover:underline"
        >
          Forgot password?
        </a>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-3 w-full rounded-md bg-brand py-3 text-sm font-semibold text-white transition-all hover:bg-brand/90 focus:outline-none focus:ring-4 focus:ring-brand/20 flex items-center justify-center gap-2 shadow-sm cursor-pointer"
      >
        <span>{loading ? "Signing in..." : "Sign in to Merchant Account"}</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </form>
  );
}
