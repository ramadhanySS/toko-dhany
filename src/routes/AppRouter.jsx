import { useCallback, useEffect, useState } from "react";
import { AuthProvider } from "../context/AuthContext";
import { ShopProvider } from "../context/ShopContext";
import AuthLayout from "../layouts/AuthLayout";
import MainLayout from "../layouts/MainLayout";
import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import AboutPage from "../pages/public/AboutPage";
import CartPage from "../pages/public/CartPage";
import CheckoutPage from "../pages/public/CheckoutPage";
import ComparePage from "../pages/public/ComparePage";
import ContactPage from "../pages/public/ContactPage";
import HomePage from "../pages/public/HomePage";
import ProductDetailsPage from "../pages/public/ProductDetailsPage";
import ShopPage from "../pages/public/ShopPage";
import WishlistPage from "../pages/public/WishlistPage";
import AdminLayout from "../layouts/AdminLayout";
import Dashboard from "../pages/admin/Dashboard";
import ProductsPage from "../pages/admin/ProductsPage";
import { NavigationContext } from "./NavigationContext";

function getPathname() {
  return window.location.pathname.replace(/\/+$/, "") || "/";
}

function getPage(path) {
  if (path === "/admin" || path === "/admin/dashboard") {
    return <Dashboard />;
  }
  if (path === "/admin/products") {
    return <ProductsPage />;
  }
  if (path === "/login") {
    return (
      <AuthLayout variant="login">
        <LoginPage />
      </AuthLayout>
    );
  }
  if (path === "/register") {
    return (
      <AuthLayout variant="register">
        <RegisterPage />
      </AuthLayout>
    );
  }
  if (path === "/shop") return <ShopPage />;
  if (path === "/about") return <AboutPage />;
  if (path === "/contact") return <ContactPage />;
  if (path === "/cart") return <CartPage />;
  if (path === "/checkout") return <CheckoutPage />;
  if (path === "/compare") return <ComparePage />;
  if (path === "/wishlist") return <WishlistPage />;

  const productMatch = path.match(/^\/product\/(\d+)$/);
  if (productMatch) {
    return <ProductDetailsPage productId={productMatch[1]} />;
  }

  return <HomePage />;
}

export default function AppRouter() {
  const [path, setPath] = useState(getPathname);

  useEffect(() => {
    function handlePopState() {
      setPath(getPathname());
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = useCallback((to) => {
    const url = new URL(to, window.location.href);
    window.history.pushState(null, "", `${url.pathname}${url.search}${url.hash}`);
    setPath(getPathname());

    if (url.hash) {
      requestAnimationFrame(() => {
        document.querySelector(url.hash)?.scrollIntoView();
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, []);
  const page = getPage(path);
  const isAuthPage = path === "/login" || path === "/register";
  const isAdminPage =
    path === "/admin" ||
    path === "/admin/dashboard" ||
    path === "/admin/products";

  return (
    <NavigationContext.Provider value={navigate}>
      <AuthProvider>
        <ShopProvider>
          {isAuthPage
            ? page
            : isAdminPage
              ? <AdminLayout>{page}</AdminLayout>
              : <MainLayout>{page}</MainLayout>}
        </ShopProvider>
      </AuthProvider>
    </NavigationContext.Provider>
  );
}