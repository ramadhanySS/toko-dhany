import AppLink from "../common/AppLink";
import AdminIcon from "./AdminIcon";

const navigationItems = [
  { label: "Dashboard", icon: "grid", to: "/admin/dashboard" },
  { label: "Produk", icon: "package", to: "/admin/products" },
  { label: "Pesanan", icon: "shoppingBag" },
  { label: "Pelanggan", icon: "users" },
  { label: "Pengaturan", icon: "settings" },
];

export default function AdminSidebar({ isOpen, onNavigate }) {
  const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";

  return (
    <aside className={`admin-sidebar${isOpen ? " is-open" : ""}`}>
      <AppLink className="admin-sidebar__brand" to="/" aria-label="Furniro home">
        <span className="admin-sidebar__brand-mark">F</span>
        <span>
          <strong>Furniro</strong>
          <small>ADMIN WORKSPACE</small>
        </span>
      </AppLink>

      <div className="admin-sidebar__section-label">MENU UTAMA</div>
      <nav className="admin-sidebar__nav" aria-label="Navigasi admin">
        {navigationItems.map((item) => {
          if (item.to) {
            const isActive = currentPath === item.to;

            return (
            <AppLink
              key={item.label}
              className={`admin-sidebar__link${isActive ? " is-active" : ""}`}
              to={item.to}
              aria-current={isActive ? "page" : undefined}
              onClick={onNavigate}
            >
              <AdminIcon name={item.icon} />
              <span>{item.label}</span>
            </AppLink>
            );
          }

          return (
            <span
              key={item.label}
              className="admin-sidebar__link is-unavailable"
              title="Halaman ini belum tersedia"
              aria-disabled="true"
            >
              <AdminIcon name={item.icon} />
              <span>{item.label}</span>
            </span>
          );
        })}
      </nav>

      <div className="admin-sidebar__bottom">
        <AppLink
          className="admin-sidebar__store-link"
          to="/shop"
          onClick={onNavigate}
        >
          <AdminIcon name="shop" />
          <span>Lihat Toko Online</span>
          <AdminIcon name="chevron" className="admin-sidebar__chevron" />
        </AppLink>
        <div className="admin-sidebar__profile">
          <span className="admin-sidebar__avatar">AD</span>
          <span className="admin-sidebar__profile-copy">
            <strong>Administrator</strong>
            <small>Admin</small>
          </span>
        </div>
      </div>
    </aside>
  );
}
