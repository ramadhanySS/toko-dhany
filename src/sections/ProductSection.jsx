import ProductCard from "../components/common/productCard";
import { products } from "../data/homeData";

function ProductSection() {
  return (
    <section
      id="shop"
      className="our-product mx-4 my-5 flex flex-col items-center gap-3"
    >
      <h2>Our Products</h2>
      <div
        className="container-card flex w-full flex-wrap justify-center gap-5"
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

export default ProductSection;
