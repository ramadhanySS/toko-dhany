import { useEffect, useState } from "react";
import PageBanner from "../../components/common/PageBanner";
import ShopBenefits from "../../components/shop/ShopBenefits";
import ShopLoadingState from "../../components/shop/ShopLoadingState";
import ShopPagination from "../../components/shop/ShopPagination";
import ShopProductGrid from "../../components/shop/ShopProductGrid";
import ShopToolbar from "../../components/shop/ShopToolbar";
import { getCategories } from "../../services/api";
import { getShopProducts } from "../../services/productService";

const DEFAULT_PAGE_SIZE = 16;

export default function ShopPage() {
  const [products, setProducts] = useState([]);
  const [totalResults, setTotalResults] = useState(0);
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState("");
  const [categoryRetry, setCategoryRetry] = useState(0);
  const [category, setCategory] = useState("all");
  const [sortBy, setSortBy] = useState("default");
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState("grid");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCategories() {
      setCategoriesLoading(true);
      setCategoriesError("");

      try {
        const data = await getCategories({ signal: controller.signal });
        setCategories(data);
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setCategoriesError(requestError.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setCategoriesLoading(false);
        }
      }
    }

    loadCategories();

    return () => controller.abort();
  }, [categoryRetry]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setLoading(true);
      setError("");

      try {
        const data = await getShopProducts({
          signal: controller.signal,
          category,
          page,
          pageSize,
        });
        setProducts(data);
        if (page === 1) {
          setTotalResults(data.length);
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
  }, [category, page, pageSize, retryCount]);

  const sortedProducts = [...products].sort((first, second) => {
    if (sortBy === "price-ascending") return first.price - second.price;
    if (sortBy === "price-descending") return second.price - first.price;
    if (sortBy === "title") return first.title.localeCompare(second.title);
    return 0;
  });
  const pageCount = Math.ceil(totalResults / pageSize);
  const firstResult = totalResults ? (page - 1) * pageSize + 1 : 0;
  const lastResult = Math.min(page * pageSize, totalResults);
  const visibleProducts = sortedProducts.slice(
    (page - 1) * pageSize,
    page * pageSize,
  );

  function retryProducts() {
    setLoading(true);
    setRetryCount((count) => count + 1);
  }

  function changeCategory(value) {
    setCategory(value);
    setPage(1);
  }

  function changePageSize(value) {
    setPageSize(value);
    setPage(1);
  }

  return (
    <div className="shop-page">
      <PageBanner title="Shop" />
      {loading || error ? (
        <ShopLoadingState error={error} onRetry={retryProducts} />
      ) : (
        <>
          <ShopToolbar
            categories={categories}
            categoriesLoading={categoriesLoading}
            categoriesError={categoriesError}
            onRetryCategories={() =>
              setCategoryRetry((count) => count + 1)
            }
            category={category}
            onCategoryChange={changeCategory}
            sortBy={sortBy}
            onSortChange={(value) => {
              setSortBy(value);
              setPage(1);
            }}
            pageSize={pageSize}
            onPageSizeChange={changePageSize}
            viewMode={viewMode}
            onViewModeChange={setViewMode}
            firstResult={firstResult}
            lastResult={lastResult}
            totalResults={totalResults}
          />
          <section className="shop-listing" aria-label="Products">
            {totalResults === 0 ? (
              <p className="shop-empty">No products found.</p>
            ) : (
              <ShopProductGrid
                products={visibleProducts}
                viewMode={viewMode}
              />
            )}
            <ShopPagination
              page={page}
              pageCount={pageCount}
              onPageChange={setPage}
            />
          </section>
          <ShopBenefits />
        </>
      )}
    </div>
  );
}
