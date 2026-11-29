import { useEffect, useState } from "react";
import ProductCard from "../components/common/productCard";
import { getProducts } from "../services/api";

const PRODUCTS_PER_PAGE = 15;
const INITIAL_FETCH_LIMIT = PRODUCTS_PER_PAGE + 0;

function ProductSection() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [productLimit, setProductLimit] = useState(INITIAL_FETCH_LIMIT);
  const [visibleProductCount, setVisibleProductCount] =
    useState(PRODUCTS_PER_PAGE);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setLoading(true);
      setError("");

      try {
        const data = await getProducts({
          signal: controller.signal,
          limit: productLimit,
        });
        setProducts(data);
        if (productLimit > INITIAL_FETCH_LIMIT) {
          setVisibleProductCount(data.length);
        }
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError(requestError.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => controller.abort();
  }, [productLimit, retryCount]);

  return (
    <section
      id="shop"
      className="our-product mx-4 my-5 flex flex-col items-center gap-3"
    >
      <h2>Our Products</h2>
      {loading && products.length === 0 ? (
        <p role="status">Loading products...</p>
      ) : null}
      {error ? (
        <div className="flex flex-col items-center gap-3" role="alert">
          <p>{error}</p>
          <button
            className="btn-show"
            type="button"
            disabled={loading}
            onClick={() => {
              setLoading(true);
              setRetryCount((count) => count + 1);
            }}
          >
            Try again
          </button>
        </div>
      ) : null}
      {!loading && !error && products.length === 0 ? (
        <p>No products found.</p>
      ) : null}
      {products.length > 0 ? (
        <>
          <div className="container-card grid w-full grid-cols-1 justify-items-center gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
            {products.slice(0, visibleProductCount).map((product) => (
              <ProductCard
                key={product.id}
                product={{
                  ...product,
                  name: product.title,
                  image: product.image,
                }}
              />
            ))}
          </div>
          {loading ? <p role="status">Loading more products...</p> : null}
          {!error && products.length >= productLimit ? (
            <button
              className="btn-show"
              type="button"
              disabled={loading}
              onClick={() => {
                setLoading(true);
                setProductLimit((limit) => limit + PRODUCTS_PER_PAGE);
              }}
            >
              See more
            </button>
          ) : null}
        </>
      ) : null}
    </section>
  );
}

export default ProductSection;
