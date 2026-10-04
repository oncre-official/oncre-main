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

export function PasswordSettingsForm() {
  return (
    <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
      <div className="max-w-md">
        <Field label="Current password" required>
          <input
            type="password"
            placeholder="Text input..."
            className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </Field>
      </div>
      <div className="max-w-md">
        <Field label="New password" required>
          <input
            type="password"
            placeholder="Text input..."
            className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </Field>
        <p className="mt-1.5 text-xs text-muted-foreground">Minimum 8 characters.</p>
      </div>
      <div className="max-w-md">
        <Field label="Confirm new password" required>
          <input
            type="password"
            placeholder="Text input..."
            className="w-full rounded-md border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </Field>
      </div>

      <div className="mt-4">
        <button
          type="submit"
          className="w-full sm:max-w-md rounded-md bg-brand py-3 text-sm font-semibold text-white transition-colors hover:bg-brand/90 cursor-pointer"
        >
          Update password
        </button>
      </div>
    </form>
  );
}
