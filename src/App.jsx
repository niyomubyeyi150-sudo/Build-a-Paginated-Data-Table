
import { Routes, Route, Navigate } from "react-router-dom";

import EntryPage from "./pages/EntryPage";
import Members from "./pages/Members";
import AppLayout from "./components/AppLayout";

export default function App() {
  return (
    <Routes>
      {/* Animated welcome screen */}
      <Route path="/" element={<EntryPage />} />

      {/* Members Directory */}
      <Route element={<AppLayout />}>
        <Route path="/members" element={<Members />} />
      </Route>

      {/* Redirect unknown routes */}
      <Route path="*" element={<Navigate to="/members" replace />} />
    </Routes>
  );
}
