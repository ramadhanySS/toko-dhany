import AppLink from "../common/AppLink";
import AdminIcon from "./AdminIcon";

export default function AdminTopbar() {
  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";
  const currentPage = currentPath === "/admin/products" ? "Produk" : "Dashboard";

  return (
    <header className="admin-topbar">
      <div className="admin-topbar__breadcrumb">
        <span>Workspace</span>
        <AdminIcon name="chevron" />
        <strong>{currentPage}</strong>
      </div>
      <div className="admin-topbar__tools">
        <AppLink className="admin-topbar__store-link" to="/shop">
          <AdminIcon name="shop" />
          Lihat toko
        </AppLink>
        <span className="admin-topbar__avatar" aria-label="Administrator">
          AD
        </span>
      </div>
    </header>
  );
}
