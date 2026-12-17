import CategorySection from "../../sections/CategorySection";
import HeroSection from "../../sections/HeroSection";
import InspirationSection from "../../sections/InspirationSection";
import ProductSection from "../../sections/ProductSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <ProductSection />
      <InspirationSection />
    </>
  );
}