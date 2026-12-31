
import { MessagesSquare } from "lucide-react";
import PageHeader from "../components/Common/PageHeader";

export default function Chat() {
  return (
    <div className="h-full p-5 md:p-8 bg-[#303135]">
      <PageHeader
        title="Messages"
        description="Chat with your friends and connections."
      />

      <div className="h-[65%] flex flex-col items-center justify-center text-center">
        <MessagesSquare size={45} className="text-gray-500 mb-4" />
        <h2 className="text-xl font-bold">No conversations yet</h2>
        <p className="text-gray-400 text-sm mt-2">
          Start meeting new people to create conversations.
        </p>
      </div>
    </div>
  );
}
