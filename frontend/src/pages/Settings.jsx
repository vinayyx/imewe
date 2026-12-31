
import { Settings as SettingsIcon } from "lucide-react";
import PageHeader from "../components/Common/PageHeader";

export default function Settings() {
  return (
    <div className="h-full p-5 md:p-8 bg-[#303135]">
      <PageHeader title="Settings" description="Manage your preferences." />

      <div className="max-w-xl bg-[#252629] rounded-2xl p-5">
        <div className="flex items-center gap-3">
          <SettingsIcon size={22} className="text-purple-400" />
          <h2 className="font-bold">Account Settings</h2>
        </div>

        <p className="text-sm text-gray-400 mt-3">
          Your account preferences and privacy settings will appear here.
        </p>
      </div>
    </div>
  );
}
