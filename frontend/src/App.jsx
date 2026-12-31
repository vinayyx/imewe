import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AppLayout from "./components/AppLayout/AppLayout";

import Meet from "./pages/Meet";
import Chat from "./pages/Chat";
import Friends from "./pages/Friends";
import Rooms from "./pages/Rooms";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import PhoneDMs from "./pages/PhoneDMs";
import Refer from "./pages/Refer";

function App() {
  return (
    <Routes>
      <Route path="/app" element={<AppLayout />}>
        <Route index element={<Meet />} />
        <Route path="chat" element={<Chat />} />
        <Route path="friends" element={<Friends />} />
        <Route path="rooms" element={<Rooms />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
        <Route path="phone-dms" element={<PhoneDMs />} />
        <Route path="refer" element={<Refer username={"yash"} joined={"kanak"} />} />
      </Route>

      <Route path="/" element={<Navigate to="/app" replace />} />
      <Route path="*" element={<Navigate to="/app" replace />} />
    </Routes>
  );
}

export default App;
