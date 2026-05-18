import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import CreatePage from "./pages/CreatePage";
import ManagePage from "./pages/ManagePage";
import TemplatesPage from "./pages/TemplatesPage";
import InvitePage from "./pages/InvitePage";
import RsvpPage from "./pages/RsvpPage";
import AdminLivePage from "./pages/AdminLivePage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/manage" element={<ManagePage />} />
        <Route path="/templates" element={<TemplatesPage />} />
        <Route path="/invite/:code" element={<InvitePage />} />
        <Route path="/rsvp/:code" element={<RsvpPage />} />
        <Route path="/event/:code" element={<Navigate to="/" replace />} />
        <Route path="/admin/live" element={<AdminLivePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
