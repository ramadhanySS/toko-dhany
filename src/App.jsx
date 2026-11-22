import NavBar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import CategorySection from "./sections/CategorySection";
import HeroSection from "./sections/HeroSection";
import InspirationSection from "./sections/InspirationSection";
import ProductSection from "./sections/ProductSection";
import "./styles/style.css";

export default function App() {
  return (
    <div>
      <NavBar />
      <main>
        <HeroSection />
        <CategorySection />
        <ProductSection />
        <InspirationSection />
      </main>
      <Footer />
    </div>
  );
}
