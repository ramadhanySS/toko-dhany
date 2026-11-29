import { useEffect, useRef, useState } from "react";
import { getCategories, getProducts } from "../services/api";

function Categories() {
  const viewportRef = useRef(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCategories() {
      setLoading(true);
      setError("");

      try {
        const [categoryNames, products] = await Promise.all([
          getCategories({ signal: controller.signal }),
          getProducts({ signal: controller.signal }),
        ]);
        const categoryCards = categoryNames.map((name) => {
          const product = products.find((item) => item.category === name);

          if (!product) {
            throw new Error(`Tidak ada produk untuk kategori "${name}".`);
          }

          return { name, image: product.image };
        });

        setCategories(categoryCards);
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

    loadCategories();

    return () => controller.abort();
  }, [retryCount]);

  function scrollCategories(direction) {
    const viewport = viewportRef.current;
    const track = viewport?.firstElementChild;
    const card = track?.firstElementChild;

    if (!viewport || !track || !card) return;

    const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
    viewport.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: "smooth",
    });
  }

  return (
    <section className="section-carousel mx-4 mt-[clamp(36px,5vw,56px)] flex flex-col items-center gap-[clamp(20px,3vw,40px)] text-center">
      <h2 className="text-[clamp(24px,3vw,32px)]">Browse Categories</h2>
      <p className="text-[#9f9f9f]">Explore products by category.</p>
      {loading ? <p role="status">Loading categories...</p> : null}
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
      {!loading && !error && categories.length === 0 ? (
        <p>No categories found.</p>
      ) : null}
      {categories.length > 0 ? (
        <div className="range-carousel">
          <button
            className="range-control"
            type="button"
            onClick={() => scrollCategories(-1)}
            aria-label="Previous category"
          >
            &larr;
          </button>
          <div className="range-viewport" ref={viewportRef}>
            <div className="range-track">
              {categories.map((category) => (
                <article className="card range-card" key={category.name}>
                  <img
                    className="block aspect-381/480 h-auto w-full object-cover"
                    src={category.image}
                    alt={`${category.name} products`}
                    loading="lazy"
                  />
                  <p>{category.name}</p>
                </article>
              ))}
            </div>
          </div>
          <button
            className="range-control"
            type="button"
            onClick={() => scrollCategories(1)}
            aria-label="Next category"
          >
            &rarr;
          </button>
        </div>
      ) : null}
    </section>
  );
}

export default Categories