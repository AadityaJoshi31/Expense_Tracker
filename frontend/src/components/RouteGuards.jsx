import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


export function ProtectedRoute() {
  const { token, loading } = useAuth();
  if (loading) {
    return <div className="flex min-h-screen items-center justify-center text-muted">Loading...</div>;
  }
  return token ? <Outlet /> : <Navigate to="/login" replace />;
}


export function PublicRoute() {
  const { token, loading } = useAuth();
  if (loading) return null;
  return token ? <Navigate to="/" replace /> : <Outlet />;
}