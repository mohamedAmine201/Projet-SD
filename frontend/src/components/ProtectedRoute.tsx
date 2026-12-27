import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "./Navbar";
import CartDrawer from "./CartDrawer";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  if (loading) return <p className="page muted">Loading…</p>;
  if (!user) return <Navigate to="/login" replace />;
  return <><Navbar /><main className="page"><Outlet /></main><CartDrawer /></>;
}
