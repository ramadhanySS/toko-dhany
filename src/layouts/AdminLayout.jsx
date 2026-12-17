import { useEffect, useState } from "react";
import AdminSidebar from "../components/admin/AdminSidebar";
import AdminTopbar from "../components/admin/AdminTopbar";
import AdminIcon from "../components/admin/AdminIcon";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "../routes/NavigationContext";
import "../styles/admin.css";

export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    if (!isAdmin) navigate("/login");
  }, [isAdmin, navigate]);

  if (!isAdmin) return null;

  return (
    <div className="admin-shell">
      <AdminSidebar
        isOpen={sidebarOpen}
        onNavigate={() => setSidebarOpen(false)}
      />
      {sidebarOpen && (
        <button
          className="admin-sidebar-backdrop"
          type="button"
          aria-label="Tutup menu"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <div className="admin-shell__main">
        <div className="admin-mobile-bar">
          <button
            className="admin-mobile-bar__menu"
            type="button"
            aria-label="Buka menu"
            aria-expanded={sidebarOpen}
            onClick={() => setSidebarOpen((open) => !open)}
          >
            <AdminIcon name="menu" />
          </button>
          <strong>Furniro Admin</strong>
        </div>
        <AdminTopbar />
        <main className="admin-main">{children}</main>
      </div>
    </div>
  );
}
