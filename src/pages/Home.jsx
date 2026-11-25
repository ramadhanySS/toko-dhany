import Footer from "../components/layout/Footer";
import NavBar from "../components/layout/Navbar";
import Categories from "../sections/CategorySection";
import Hero from "../sections/HeroSection";
import InspirationSection from "../sections/InspirationSection";
import ProductSection from "../sections/ProductSection";

function Home() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <Categories />
        <ProductSection />
        <InspirationSection />
      </main>
      <Footer />
    </>
  );
}

export default Home;
