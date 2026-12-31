
import { useLayoutEffect, useRef, useState } from "react";
import { Outlet } from "react-router-dom";

import DesktopNavigation from "./DesktopNavigation";
import MobileNavigation from "./MobileNavigation";
import MobileHeader from "./MobileHeader";
import ChatSidebar from "./ChatSidebar";
import LoginModal from "../Login/LoginModal";

function useNavSpace(ref) {
  const [space, setSpace] = useState(0);

  useLayoutEffect(() => {
    const wrapper = ref.current;
    if (!wrapper) return;

    const measure = () => {
      const tops = [...wrapper.querySelectorAll("*")]
        .map((el) => el.getBoundingClientRect())
        .filter((box) => box.height > 0)
        .map((box) => box.top);

      const used = tops.length
        ? window.innerHeight - Math.min(...tops)
        : 0;

      if (used <= 160) {
        setSpace(Math.max(0, Math.ceil(used)));
      }
    };

    measure();

    const observer = new ResizeObserver(measure);

    observer.observe(wrapper);
    wrapper.querySelectorAll("*").forEach((el) => {
      observer.observe(el);
    });

    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [ref]);

  return space;
}

export default function AppLayout() {
  const [loginOpen, setLoginOpen] = useState(false);

  const openLogin = () => setLoginOpen(true);

  const navRef = useRef(null);
  const navSpace = useNavSpace(navRef);

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-[#202024] text-white">

      {/* Desktop Navigation */}
      <div className="hidden h-full shrink-0 md:block">
        <DesktopNavigation />
      </div>

      {/* DM Sidebar */}
      <div className="hidden h-full shrink-0 border-r border-white/5 lg:block">
        <ChatSidebar onSave={openLogin} />
      </div>

      {/* Main Content */}
      <main className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-[#202024] p-1 md:p-3">

        {/* Mobile Header */}
        <div className="shrink-0 md:hidden">
          <MobileHeader onSave={openLogin} />
        </div>

        {/* Global Page Container */}
        <div
          className="
            flex min-h-0 min-w-0 flex-1 flex-col
            overflow-x-hidden overflow-y-auto overscroll-contain
            rounded-[22px]
            bg-[#303135]
            px-1 py-0
            sm:px-6 sm:py-6
            md:px-8 md:py-7
            lg:px-10 lg:py-8
            [scrollbar-color:#3a3b40_transparent]
            [scrollbar-width:thin]
          "
          style={{
            paddingBottom: `calc(${navSpace}px )`,
          }}
        >
          <Outlet context={{ openLogin }} />
        </div>

      </main>

      {/* Mobile Navigation */}
      <div ref={navRef} className="md:hidden">
        <MobileNavigation />
      </div>

      {/* Global Login Modal */}
      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSendCode={async (email) => {
          await new Promise((r) => setTimeout(r, 800));
          console.log("Fake OTP 123456 ->", email);
        }}
        onVerify={async (email, code) => {
          await new Promise((r) => setTimeout(r, 800));

          if (code !== "123456") {
            throw new Error("Galat code, 123456 daalo");
          }
        }}
      />

    </div>
  );
}
