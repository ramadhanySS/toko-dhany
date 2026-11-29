import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "../../routes/NavigationContext";
import { getProducts } from "../../services/api";
import formatCurrency from "../../utils/formatCurrency";

export default function ProductSearch({ onClose }) {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setIsLoading(true);
      setError("");

      try {
        const data = await getProducts({ signal: controller.signal });
        setProducts(data);
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError(requestError.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadProducts();
    inputRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      controller.abort();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, retryCount]);

  const matches = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (normalizedQuery.length < 2) return [];

    return products
      .filter((product) =>
        `${product.title} ${product.category} ${product.description}`
          .toLowerCase()
          .includes(normalizedQuery),
      )
      .slice(0, 6);
  }, [products, query]);

  function openProduct(productId) {
    onClose();
    navigate(`/product/${productId}`);
  }

  return (
    <div className="fixed inset-0 z-[100] px-4 pt-[10vh]">
      <button
        className="absolute inset-0 h-full w-full cursor-default bg-black/50"
        type="button"
        aria-label="Close product search"
        onClick={onClose}
      />
      <section
        id="product-search-dialog"
        className="relative mx-auto w-full max-w-2xl rounded-lg bg-white p-5 shadow-2xl sm:p-7"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-search-title"
      >
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 id="product-search-title" className="text-xl font-semibold">
            Search products
          </h2>
          <button
            className="rounded px-2 py-1 text-2xl leading-none text-gray-600 hover:bg-gray-100"
            type="button"
            aria-label="Close product search"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <form role="search" onSubmit={(event) => event.preventDefault()}>
          <label className="sr-only" htmlFor="product-search-input">
            Search products
          </label>
          <input
            ref={inputRef}
            id="product-search-input"
            className="w-full rounded border border-gray-300 px-4 py-3 outline-none focus:border-[#b88e2f] focus:ring-2 focus:ring-[#b88e2f]/20"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by product name or category..."
          />
        </form>

        <div className="mt-4 max-h-[55vh] overflow-y-auto" aria-live="polite">
          {isLoading ? (
            <p className="py-6 text-center text-gray-600" role="status">
              Loading products...
            </p>
          ) : error ? (
            <div className="py-6 text-center" role="alert">
              <p className="mb-3 text-gray-700">{error}</p>
              <button
                className="font-medium text-[#8a6820] underline"
                type="button"
                onClick={() => setRetryCount((count) => count + 1)}
              >
                Try again
              </button>
            </div>
          ) : query.trim().length < 2 ? (
            <p className="py-6 text-center text-gray-600">
              Type at least 2 characters to search.
            </p>
          ) : matches.length === 0 ? (
            <p className="py-6 text-center text-gray-600">
              No products match your search.
            </p>
          ) : (
            <ul className="divide-y divide-gray-200">
              {matches.map((product) => (
                <li key={product.id}>
                  <button
                    className="flex w-full items-center gap-4 py-3 text-left hover:bg-gray-50"
                    type="button"
                    onClick={() => openProduct(product.id)}
                  >
                    <img
                      className="h-14 w-14 shrink-0 rounded object-contain p-1"
                      src={product.image}
                      alt=""
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block line-clamp-2 font-medium text-gray-900">
                        {product.title}
                      </span>
                      <span className="mt-1 block text-sm capitalize text-gray-500">
                        {product.category}
                      </span>
                    </span>
                    <span className="shrink-0 text-sm font-semibold text-[#8a6820]">
                      {formatCurrency(product.price)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
