import { Users, Building2, LineChart } from "lucide-react";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  body: string;
}

function FeatureCard({ icon, title, body }: FeatureCardProps) {
  return (
    <div className="rounded-2xl border border-border p-8">
      <div className="grid size-11 place-items-center rounded-lg bg-brand-tint text-brand">
        {icon}
      </div>
      <h3 className="mt-6 text-lg font-bold text-navy">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{body}</p>
    </div>
  );
}

export function EnterpriseFeatures() {
  return (
    <section className="py-24">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-3">
          <FeatureCard
            icon={<Users className="size-6" />}
            title="Dedicated agents"
            body="A named team is assigned solely to your portfolio and reports on a cadence you set."
          />
          <FeatureCard
            icon={<Building2 className="size-6" />}
            title="Consistent process at scale"
            body="Every case follows the same structured workflow - no case falls through."
          />
          <FeatureCard
            icon={<LineChart className="size-6" />}
            title="Compliance-conscious"
            body="Every action is proportionate, documented, and auditable. NDPR-compliant end to end."
          />
        </div>
      </div>
    </section>
  );
}
