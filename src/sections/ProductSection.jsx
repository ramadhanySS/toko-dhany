import { useEffect, useRef, useState } from "react";
import { getProducts } from "../../api/api";
import ProductCard from "../components/common/productCard";

const CARD_MIN_WIDTH = 250;
const CARD_GAP = 20;
const VISIBLE_ROWS = 3;

function ProductSection() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [columnCount, setColumnCount] = useState(1);
  const [showAllProducts, setShowAllProducts] = useState(false);
  const productsContainerRef = useRef(null);

  useEffect(() => {
    const container = productsContainerRef.current;
    if (!container) return;

    function updateColumnCount() {
      const columns = Math.max(
        1,
        Math.floor(
          (container.clientWidth + CARD_GAP) / (CARD_MIN_WIDTH + CARD_GAP),
        ),
      );
      setColumnCount(columns);
    }

    updateColumnCount();
    const observer = new ResizeObserver(updateColumnCount);
    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        const data = await getProducts({ signal: controller.signal });
        setProducts(data);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : "Terjadi kesalahan saat memuat produk.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();
    return () => controller.abort();
  }, []);

  const visibleProductCount = columnCount * VISIBLE_ROWS;
  const visibleProducts = showAllProducts
    ? products
    : products.slice(0, visibleProductCount);

  return (
    <section
      id="shop"
      className="our-product mx-4 my-5 flex flex-col items-center gap-3"
    >
      <h2>Our Products</h2>
      <div
        ref={productsContainerRef}
        className="container-card flex w-full flex-wrap justify-center gap-5"
      >
        {isLoading ? (
          <p>Memuat produk...</p>
        ) : error ? (
          <p role="alert">{error}</p>
        ) : products.length > 0 ? (
          visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p>Belum ada produk yang tersedia.</p>
        )}
      </div>
      {!isLoading && !error && products.length > visibleProductCount && (
        <button
          className="btn-show"
          type="button"
          aria-expanded={showAllProducts}
          onClick={() => setShowAllProducts((showAll) => !showAll)}
        >
          {showAllProducts ? "Read less" : "Read more"}
        </button>
      )}
    </section>
  );
}

export default ProductSection;
