import { useEffect } from "react";

export default function AccountSidebar({ user, onClose, onLogout }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div className="account-sidebar-layer">
      <button
        className="account-sidebar-backdrop"
        type="button"
        aria-label="Tutup menu akun"
        onClick={onClose}
      />
      <aside
        id="account-sidebar"
        className="account-sidebar"
        role="dialog"
        aria-modal="true"
        aria-labelledby="account-sidebar-title"
      >
        <header className="account-sidebar__header">
          <div>
            <p>AKUN FURNIRO</p>
            <h2 id="account-sidebar-title">Informasi Akun</h2>
          </div>
          <button type="button" aria-label="Tutup menu akun" onClick={onClose}>
            ×
          </button>
        </header>

        <div className="account-sidebar__profile">
          <span aria-hidden="true">
            {user.username.slice(0, 1).toUpperCase()}
          </span>
          <h3>{user.fullName}</h3>
          <p>@{user.username}</p>
        </div>

        <dl className="account-sidebar__details">
          <div>
            <dt>Email</dt>
            <dd>{user.email}</dd>
          </div>
          <div>
            <dt>Nomor telepon</dt>
            <dd>{user.phone || "Belum tersedia"}</dd>
          </div>
        </dl>

        <button
          className="account-sidebar__logout"
          type="button"
          onClick={onLogout}
        >
          <span aria-hidden="true">↪</span> Keluar dari akun
        </button>
      </aside>
    </div>
  );
}
