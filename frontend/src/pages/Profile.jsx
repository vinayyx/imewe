
import { UserCircle, Settings } from "lucide-react";
import PageHeader from "../components/Common/PageHeader";

export default function Profile() {
  return (
    <div className="h-full p-5 md:p-8 bg-[#303135]">
      <PageHeader title="My Profile" description="Manage your account." />

      <div className="max-w-lg bg-[#252629] rounded-2xl p-6">
        <div className="w-20 h-20 rounded-full bg-purple-700 flex items-center justify-center mb-4">
          <UserCircle size={45} />
        </div>

        <h2 className="text-xl font-bold">EmeraldDuck7831</h2>
        <p className="text-gray-400 text-sm mt-1">Not saved yet</p>

        <button className="mt-5 bg-purple-600 px-5 py-3 rounded-xl flex items-center gap-2 font-semibold">
          <Settings size={18} /> Edit Profile
        </button>
      </div>
    </div>
  );
}
