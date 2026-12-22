import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function GuestRoute() {
  const { user, loading } = useAuth();
  if (loading) return <div className="min-h-screen grid place-items-center"><div className="spinner"/></div>;
  return user ? <Navigate to="/" replace/> : <Outlet/>;
}