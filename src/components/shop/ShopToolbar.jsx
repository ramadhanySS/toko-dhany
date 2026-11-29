import { useState } from "react";

export default function ShopToolbar({
  categories,
  categoriesLoading,
  categoriesError,
  onRetryCategories,
  category,
  onCategoryChange,
  sortBy,
  onSortChange,
  pageSize,
  onPageSizeChange,
  viewMode,
  onViewModeChange,
  firstResult,
  lastResult,
  totalResults,
}) {
  const [filterOpen, setFilterOpen] = useState(false);

  return (
    <section className="shop-toolbar" aria-label="Product controls">
      <div className="shop-toolbar__inner">
        <div className="shop-toolbar__top">
          <div className="shop-toolbar__leading">
            <button
              className="shop-filter-toggle"
              type="button"
              aria-expanded={filterOpen}
              onClick={() => setFilterOpen((open) => !open)}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M4 6h16M7 12h10m-7 6h4" />
              </svg>
              Filter
            </button>
            <div className="shop-view-toggle" role="group" aria-label="Product view">
              <button
                className={viewMode === "grid" ? "is-active" : ""}
                type="button"
                aria-label="Grid view"
                aria-pressed={viewMode === "grid"}
                onClick={() => onViewModeChange("grid")}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z" />
                </svg>
              </button>
              <button
                className={viewMode === "list" ? "is-active" : ""}
                type="button"
                aria-label="List view"
                aria-pressed={viewMode === "list"}
                onClick={() => onViewModeChange("list")}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M4 5h2v2H4zM9 5h11M4 11h2v2H4zM9 11h11M4 17h2v2H4zM9 17h11" />
                </svg>
              </button>
            </div>
            <p className="shop-result-count">
              Showing {firstResult}–{lastResult} of {totalResults} results
            </p>
          </div>

          <div className="shop-toolbar__settings">
            <label htmlFor="shop-page-size">
              Show
              <select
                id="shop-page-size"
                value={pageSize}
                onChange={(event) =>
                  onPageSizeChange(Number(event.target.value))
                }
              >
                <option value={8}>8</option>
                <option value={16}>16</option>
                <option value={20}>20</option>
              </select>
            </label>
            <label htmlFor="shop-sort">
              Sort by
              <select
                id="shop-sort"
                value={sortBy}
                onChange={(event) => onSortChange(event.target.value)}
              >
                <option value="default">Default</option>
                <option value="price-ascending">Price: Low to High</option>
                <option value="price-descending">Price: High to Low</option>
                <option value="title">Name: A to Z</option>
              </select>
            </label>
          </div>
        </div>

        {categoriesError ? (
          <div className="shop-filter-error" role="alert">
            <span>{categoriesError}</span>
            <button type="button" onClick={onRetryCategories}>
              Try again
            </button>
          </div>
        ) : null}

        {filterOpen ? (
          <div className="shop-filter-panel">
            <label htmlFor="shop-category">Category</label>
            <select
              id="shop-category"
              value={category}
              disabled={categoriesLoading || Boolean(categoriesError)}
              onChange={(event) => onCategoryChange(event.target.value)}
            >
              <option value="all">All categories</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            {categoriesLoading ? (
              <span role="status">Loading categories...</span>
            ) : null}
            {category !== "all" ? (
              <button type="button" onClick={() => onCategoryChange("all")}>
                Clear filter
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
