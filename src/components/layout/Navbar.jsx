import { useCallback, useState } from "react";
import logo from "../../assets/images/logo.png";
import AppLink from "../common/AppLink";
import ProductSearch from "../common/ProductSearch";
import AccountSidebar from "../auth/AccountSidebar";
import { useAuth } from "../../context/AuthContext";
import { useShop } from "../../context/ShopContext";
import { useNavigate } from "../../routes/NavigationContext";

function NavBar() {
  const { cartCount, favoriteItems } = useShop();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isAccountSidebarOpen, setIsAccountSidebarOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const isShopPage = path === "/shop";
  const isHomePage = path === "/";
  const isAboutPage = path === "/about";
  const isContactPage = path === "/contact";

  function handleLogout() {
    logout();
    setIsAccountSidebarOpen(false);
    navigate("/");
  }

  return (
    <nav className="navbar flex flex-wrap items-center justify-between gap-5 px-[clamp(16px,5vw,100px)] py-6 max-sm:justify-center">
      <AppLink
        className="logo w-[min(185px,40vw)]"
        to="/"
        aria-label="Furniro home"
      >
        <img className="w-full" src={logo} alt="Furniro" />
      </AppLink>
      <div className="nav-link flex flex-wrap justify-center gap-[clamp(16px,4vw,75px)]">
        <AppLink
          className="text-black no-underline"
          to="/"
          aria-current={isHomePage ? "page" : undefined}
        >
          Home
        </AppLink>
        <AppLink
          className="text-black no-underline"
          to="/shop"
          aria-current={isShopPage ? "page" : undefined}
        >
          Shop
        </AppLink>
        <AppLink
          className="text-black no-underline"
          to="/about"
          aria-current={isAboutPage ? "page" : undefined}
        >
          About
        </AppLink>
        <AppLink
          className="text-black no-underline"
          to="/contact"
          aria-current={isContactPage ? "page" : undefined}
        >
          Contact
        </AppLink>
        {user?.role === "admin" ? (
          <AppLink
            className="text-black no-underline"
            to="/admin/dashboard"
            aria-current={
              path === "/admin" || path === "/admin/dashboard"
                ? "page"
                : undefined
            }
          >
            Dashboard
          </AppLink>
        ) : null}
      </div>
      <div className="icon-section flex items-center gap-[clamp(12px,2vw,20px)]">
        {user ? (
          <button
            className="nav-icon nav-account-button"
            type="button"
            aria-label={`Akun ${user.username}`}
            aria-haspopup="dialog"
            aria-expanded={isAccountSidebarOpen}
            aria-controls={isAccountSidebarOpen ? "account-sidebar" : undefined}
            onClick={() =>
              setIsAccountSidebarOpen((isOpen) => !isOpen)
            }
          >
            <span className="nav-account-avatar" aria-hidden="true">
              {user.username.slice(0, 1).toUpperCase()}
            </span>
            <span className="nav-account-username">{user.username}</span>
          </button>
        ) : (
          <AppLink className="nav-icon" to="/login" aria-label="Account">
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-8 9a8 8 0 0 1 16 0" />
            </svg>
          </AppLink>
        )}
        <button
          className="nav-icon"
          type="button"
          aria-label="Search products"
          aria-expanded={isSearchOpen}
          aria-controls={isSearchOpen ? "product-search-dialog" : undefined}
          onClick={() => setIsSearchOpen(true)}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="m15.5 15.5 5 5" />
          </svg>
        </button>
        <AppLink
          className="nav-icon"
          to="/wishlist"
          aria-label={`Wishlist, ${favoriteItems.length} saved products`}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
          </svg>
        </AppLink>
        <AppLink
          className="nav-icon nav-icon--cart"
          to="/cart"
          aria-label={`Shopping cart, ${cartCount} items`}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M3 3h2l2.2 11.2a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 2-1.6L21 8H6" />
            <circle cx="10" cy="20" r="1" />
            <circle cx="18" cy="20" r="1" />
          </svg>
          <span className="cart-count text-sm font-semibold" aria-live="polite">
            {cartCount}
          </span>
        </AppLink>
      </div>
      {user && isAccountSidebarOpen ? (
        <AccountSidebar
          user={user}
          onClose={() => setIsAccountSidebarOpen(false)}
          onLogout={handleLogout}
        />
      ) : null}
      {isSearchOpen ? (
        <ProductSearch onClose={closeSearch} />
      ) : null}
    </nav>
  );
}

export default NavBar;
