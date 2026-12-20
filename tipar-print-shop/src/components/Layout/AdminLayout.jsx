import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../auth/useAuth.js";
import { useState } from "react";
import AdminHeader from "../admin/layout/AdminHeader.jsx";
import AdminSidebar from "../admin/layout/AdminSidebar.jsx";

function AdminLayout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { user, isAdmin, loading } = useAuth();

  if (loading) return null;
  if (!user)
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  if (!isAdmin) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen bg-page text-ink">
      <AdminHeader onMenu={() => setOpen(true)} />
      <div className="flex">
        <AdminSidebar open={open} onClose={() => setOpen(false)} />
        <main className="min-w-0 flex-1 p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
