import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { DashboardTabs } from "@/components/dashboard/DashboardTabs";
import { ProfileSettingsForm, PasswordSettingsForm } from "@/components/dashboard/settings";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/dashboard/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  const [activeTab, setActiveTab] = useState<"profile" | "password">("profile");

  return (
    <div className="flex flex-col">
      <Link to="/dashboard" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-navy hover:text-brand">
        <ArrowLeft className="h-4 w-4" />
        Back dashboard
      </Link>

      <div className="mb-6">
        <h1 className="text-3xl font-bold text-navy">Account settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">youremail@gmail.com</p>
      </div>

      <DashboardTabs />

      <div className="mt-2 w-full rounded-2xl border border-border bg-white p-6 sm:p-10 shadow-sm">
        {/* Sub-tabs */}
        <div className="mb-10 flex w-fit rounded-lg border border-border bg-white p-1 shadow-sm">
          <button
            onClick={() => setActiveTab("profile")}
            className={cn(
              "rounded-md px-10 py-2 text-sm font-medium transition-colors cursor-pointer",
              activeTab === "profile"
                ? "bg-blue-50 text-brand border border-brand/20 shadow-sm"
                : "text-muted-foreground hover:bg-gray-50 hover:text-navy"
            )}
          >
            Profile
          </button>
          <button
            onClick={() => setActiveTab("password")}
            className={cn(
              "rounded-md px-10 py-2 text-sm font-medium transition-colors cursor-pointer",
              activeTab === "password"
                ? "bg-blue-50 text-brand border border-brand/20 shadow-sm"
                : "text-muted-foreground hover:bg-gray-50 hover:text-navy"
            )}
          >
            Password
          </button>
        </div>

        {/* Content */}
        <div className="max-w-2xl">
          {activeTab === "profile" ? (
            <ProfileSettingsForm />
          ) : (
            <PasswordSettingsForm />
          )}
        </div>
      </div>
    </div>
  );
}
