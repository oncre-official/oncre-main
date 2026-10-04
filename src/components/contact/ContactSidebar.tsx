import { Mail, MessageCircle, MapPin } from "lucide-react";

interface ContactCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
}

function ContactCard({ icon, label, value }: ContactCardProps) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-border bg-background p-5">
      <div className="grid size-10 place-items-center rounded-lg bg-brand-tint text-brand">
        {icon}
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {label}
        </p>
        <p className="mt-1 text-base font-medium text-navy">{value}</p>
      </div>
    </div>
  );
}

export function ContactSidebar() {
  return (
    <aside className="space-y-4">
      <ContactCard
        icon={<Mail className="size-5" />}
        label="Email"
        value="Hello@getoncre.com"
      />
      <ContactCard
        icon={<MessageCircle className="size-5" />}
        label="WhatsApp"
        value="+234 913 821 1627"
      />
      <ContactCard
        icon={<MapPin className="size-5" />}
        label="Based in"
        value="Lagos, Nigeria"
      />
      <div className="rounded-2xl border border-border bg-brand-tint p-6">
        <p className="text-sm font-semibold text-navy">Response time</p>
        <p className="mt-2 text-sm text-muted-foreground">
          We answer WhatsApp and email within a few hours on business
          days. Enterprise enquiries: one business day.
        </p>
      </div>
    </aside>
  );
}
