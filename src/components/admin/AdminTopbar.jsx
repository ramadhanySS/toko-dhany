import AppLink from "../common/AppLink";
import AdminIcon from "./AdminIcon";

export default function AdminTopbar() {
  return (
    <header className="admin-topbar">
      <div className="admin-topbar__breadcrumb">
        <span>Workspace</span>
        <AdminIcon name="chevron" />
        <strong>Dashboard</strong>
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
