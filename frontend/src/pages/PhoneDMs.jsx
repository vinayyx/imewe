import { useSyncExternalStore } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import ChatSidebar from "../components/AppLayout/ChatSidebar"; // path apne folder ke hisaab se

// Phone: chhoti width, ya landscape mein chhoti height wali touch screen
const PHONE = "(max-width: 767px), (max-height: 500px) and (pointer: coarse)";

const subscribe = (onChange) => {
  const media = window.matchMedia(PHONE);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

const isPhoneNow = () => window.matchMedia(PHONE).matches;

export default function PhoneDMs(props) {
  const navigate = useNavigate();
  const isPhone = useSyncExternalStore(subscribe, isPhoneNow);

  // Desktop pe ye route khulega hi nahi
  if (!isPhone) return <Navigate to="/app/chat" replace />;

  return (
    <div className="h-full w-full bg-red-500 text-white">
      <ChatSidebar
        onOpenChat={(chat) =>
          navigate("/app/chat", { state: { friendId: chat.id } })
        }
        {...props}
      />
    </div>
  );
}