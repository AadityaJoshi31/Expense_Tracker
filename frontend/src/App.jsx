import { Routes, Route, Navigate } from "react-router-dom";
import Register from "./pages/Register";

const LoginPlaceholder = () => (
  <div className="flex min-h-screen items-center justify-center">Login page coming next</div>
);

export default function App() {
  return (
    <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<LoginPlaceholder />} />
      <Route path="*" element={<Navigate to="/register" replace />} />
    </Routes>
  );
}