import Footer from "../components/layout/Footer";
import NavBar from "../components/layout/Navbar";
import CartDrawer from "../components/shop/CartDrawer";
import ChatWidget from "../pages/public/ChatWiget";

export default function MainLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <NavBar />
      <main className="flex-1">{children}</main>
      <Footer />
      <ChatWidget />
      <CartDrawer />
    </div>
  );
}