import { ChevronDown } from "lucide-react";

interface FieldProps {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}

function Field({ label, required, children }: FieldProps) {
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

export function ProfileSettingsForm() {
  return (
    <form className="grid gap-6 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
      <Field label="Full Name" required>
        <input
          type="text"
          defaultValue="Precious Ajonode"
          className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20"
        />
      </Field>
      <Field label="Phone Number" required>
        <input
          type="text"
          defaultValue="09065292789"
          className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20"
        />
      </Field>
      <Field label="Registered Business Name" required>
        <input
          type="text"
          placeholder="Text input..."
          className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20"
        />
      </Field>
      <Field label="Business Type" required>
        <div className="relative">
          <select defaultValue="" className="w-full appearance-none rounded-md border border-input bg-background px-4 py-3 pr-10 text-sm outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20">
            <option value="" disabled>Select</option>
            <option value="llc">LLC</option>
            <option value="sole">Sole Proprietorship</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
        </div>
      </Field>
      <div className="sm:col-span-2">
        <Field label="Business Email" required>
          <input
            type="email"
            placeholder="Text input..."
            className="w-full sm:max-w-[calc(50%-12px)] rounded-md border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </Field>
      </div>

      <div className="mt-4 sm:col-span-2">
        <button
          type="submit"
          className="w-full sm:max-w-md rounded-md bg-brand py-3 text-sm font-semibold text-white transition-colors hover:bg-brand/90 cursor-pointer"
        >
          Save Changes
        </button>
      </div>
    </form>
  );
}
