import { useEffect, useState } from "react";
import ImageCarousel from "../components/common/ImageCarousel";
import { getProducts } from "../services/api";

function InspirationSection() {
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadInspiration() {
      setLoading(true);
      setError("");

      try {
        const products = await getProducts({
          signal: controller.signal,
          limit: 4,
        });

        setSlides(
          products.map((product) => ({
            id: product.id,
            image: product.image,
            alt: product.title,
            room: product.category,
            title: product.title,
          })),
        );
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

    loadInspiration();

    return () => controller.abort();
  }, [retryCount]);

  return (
    <section id="about" className="inspiration-section">
      <div className="inspiration-section__layout">
        <div className="inspiration-section__content">
          <h2>Product Inspiration</h2>
          <p>Discover products and find inspiration for your next purchase.</p>
          <a className="inspiration-section__button" href="#shop">
            Explore More
          </a>
        </div>
        {loading ? (
          <p role="status">Loading inspiration...</p>
        ) : error ? (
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
        ) : slides.length === 0 ? (
          <p>No inspiration products found.</p>
        ) : (
          <ImageCarousel slides={slides} label="Product inspiration" />
        )}
      </div>
    </section>
  );
}

export default InspirationSection;
