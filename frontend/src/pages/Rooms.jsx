
import { Hash } from "lucide-react";
import PageHeader from "../components/Common/PageHeader";

export default function Rooms() {
  return (
    <div className="h-full p-5 md:p-8 bg-[#303135]">
      <PageHeader title="Rooms" description="Discover and join chat rooms." />

      <div className="flex flex-col items-center justify-center py-20">
        <Hash size={45} className="text-gray-500 mb-4" />
        <h2 className="text-xl font-bold">No rooms available</h2>
        <p className="text-gray-400 text-sm mt-2">
          New rooms will appear here.
        </p>
      </div>
    </div>
  );
}
