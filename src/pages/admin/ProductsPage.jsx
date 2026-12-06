import { useEffect, useMemo, useState } from "react";
import AdminIcon from "../../components/admin/AdminIcon";
import DashboardMetricCard from "../../components/admin/DashboardMetricCard";
import {
  deleteProduct,
  getCategories,
  getProducts,
  updateProduct,
} from "../../services/api";
import formatCurrency from "../../utils/formatCurrency";

const PAGE_SIZE = 8;

function getEditForm(product) {
  return {
    title: product.title ?? "",
    price: String(product.price ?? ""),
    category: product.category ?? "",
    image: product.image ?? "",
    description: product.description ?? "",
  };
}

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("all");
  const [categoryRetry, setCategoryRetry] = useState(0);
  const [retryCount, setRetryCount] = useState(0);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [categoriesError, setCategoriesError] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);
  const [editForm, setEditForm] = useState(null);
  const [deletingProduct, setDeletingProduct] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [modalError, setModalError] = useState("");
  const [actionMessage, setActionMessage] = useState("");

  useEffect(() => {
    let ignore = false;

    async function loadCategories() {
      setCategoriesError("");

      try {
        const data = await getCategories();
        if (!ignore) setCategories(data);
      } catch (requestError) {
        if (!ignore) setCategoriesError(requestError.message);
      }
    }

    loadCategories();

    return () => {
      ignore = true;
    };
  }, [categoryRetry]);

  useEffect(() => {
    let ignore = false;

    async function loadProducts() {
      setLoading(true);
      setError("");

      try {
        const data = await getProducts(
          category === "all" ? {} : { category },
        );
        if (!ignore) setProducts(data);
      } catch (requestError) {
        if (!ignore) setError(requestError.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadProducts();

    return () => {
      ignore = true;
    };
  }, [category, retryCount]);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return products;

    return products.filter((product) =>
      `${product.title} ${product.category} ${product.description}`
        .toLowerCase()
        .includes(query),
    );
  }, [products, search]);

  const pageCount = Math.max(1, Math.ceil(filteredProducts.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const visibleProducts = filteredProducts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );
  const averagePrice = products.length
    ? formatCurrency(
        products.reduce((total, product) => total + product.price, 0) /
          products.length,
      )
    : "—";
  const averageRating = products.length
    ? `${(
        products.reduce((total, product) => total + (product.rating?.rate ?? 0), 0) /
        products.length
      ).toFixed(1)} / 5`
    : "—";
  const metrics = [
    {
      label: "Jumlah Produk",
      value: loading ? "…" : products.length,
      note: "Produk dari FakeStore API",
      icon: "package",
    },
    {
      label: "Kategori",
      value: categories.length || "—",
      note: "Kategori dari FakeStore API",
      icon: "grid",
    },
    {
      label: "Rata-rata Harga",
      value: averagePrice,
      note: "Berdasarkan katalog aktif",
      icon: "chart",
    },
    {
      label: "Rata-rata Rating",
      value: averageRating,
      note: "Rating produk",
      icon: "activity",
    },
  ];

  function chooseCategory(nextCategory) {
    setCategory(nextCategory);
    setPage(1);
    setActionMessage("");
  }

  function openEditModal(product) {
    setEditingProduct(product);
    setEditForm(getEditForm(product));
    setModalError("");
    setActionMessage("");
  }

  function closeEditModal() {
    if (isSaving) return;
    setEditingProduct(null);
    setEditForm(null);
    setModalError("");
  }

  function openDeleteModal(product) {
    setDeletingProduct(product);
    setModalError("");
    setActionMessage("");
  }

  function closeDeleteModal() {
    if (isDeleting) return;
    setDeletingProduct(null);
    setModalError("");
  }

  async function saveProduct(event) {
    event.preventDefault();
    if (!editingProduct || !editForm || isSaving) return;

    setIsSaving(true);
    setModalError("");

    const changes = {
      title: editForm.title.trim(),
      price: Number(editForm.price),
      category: editForm.category,
      image: editForm.image.trim(),
      description: editForm.description.trim(),
    };

    try {
      const responseProduct = await updateProduct(editingProduct.id, changes);
      const savedProduct = {
        ...editingProduct,
        ...changes,
        ...responseProduct,
      };
      setProducts((current) =>
        current.flatMap((product) => {
          if (product.id !== editingProduct.id) return [product];
          if (category !== "all" && savedProduct.category !== category) {
            return [];
          }
          return [savedProduct];
        }),
      );
      setActionMessage(
        `FakeStore API merespons pembaruan produk #${editingProduct.id}. Perubahan tidak tersimpan permanen.`,
      );
      setEditingProduct(null);
      setEditForm(null);
    } catch (requestError) {
      setModalError(requestError.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deletingProduct || isDeleting) return;

    setIsDeleting(true);
    setModalError("");

    try {
      const status = await deleteProduct(deletingProduct.id);
      setProducts((current) =>
        current.filter((product) => product.id !== deletingProduct.id),
      );
      setActionMessage(
        `FakeStore API merespons penghapusan produk #${deletingProduct.id} (HTTP ${status}). Perubahan tidak tersimpan permanen.`,
      );
      setDeletingProduct(null);
    } catch (requestError) {
      setModalError(requestError.message);
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="admin-catalog">
      <div className="admin-dashboard__heading">
        <div>
          <div className="admin-dashboard__eyebrow">
            <AdminIcon name="package" />
            Admin workspace
          </div>
          <h1>Katalog Produk</h1>
          <p>Kelola produk yang tersedia dari FakeStore API.</p>
        </div>
        <div className="admin-dashboard__actions">
          <button
            className="admin-button admin-button--secondary"
            type="button"
            disabled={loading}
            onClick={() => setRetryCount((count) => count + 1)}
          >
            Muat ulang
          </button>
        </div>
      </div>

      <p className="admin-demo-notice">
        Pencarian dilakukan pada data yang dimuat, sedangkan kategori memakai
        endpoint kategori FakeStore. Edit dan hapus menampilkan respons API,
        tetapi FakeStore tidak menyimpan perubahan secara permanen.
      </p>

      <section className="admin-metrics-grid" aria-label="Ringkasan produk">
        {metrics.map((metric) => (
          <DashboardMetricCard key={metric.label} metric={metric} />
        ))}
      </section>

      <section className="admin-catalog-panel" aria-label="Daftar produk">
        <div className="admin-catalog-tabs" aria-label="Filter kategori">
          <button
            className={`admin-catalog-tab${category === "all" ? " is-active" : ""}`}
            type="button"
            aria-pressed={category === "all"}
            onClick={() => chooseCategory("all")}
          >
            Semua Produk
          </button>
          {categories.map((categoryName) => (
            <button
              className={`admin-catalog-tab${category === categoryName ? " is-active" : ""}`}
              key={categoryName}
              type="button"
              aria-pressed={category === categoryName}
              onClick={() => chooseCategory(categoryName)}
            >
              {categoryName}
            </button>
          ))}
        </div>

        <div className="admin-catalog-tools">
          <label className="admin-catalog-search">
            <AdminIcon name="search" />
            <span className="sr-only">Cari produk</span>
            <input
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Cari nama, kategori, atau deskripsi produk"
            />
          </label>
          <label className="admin-catalog-filter">
            <span>Kategori</span>
            <select
              value={category}
              onChange={(event) => chooseCategory(event.target.value)}
            >
              <option value="all">Semua kategori</option>
              {categories.map((categoryName) => (
                <option key={categoryName} value={categoryName}>
                  {categoryName}
                </option>
              ))}
            </select>
          </label>
        </div>

        {categoriesError ? (
          <p className="admin-catalog-inline-error" role="alert">
            Kategori gagal dimuat: {categoriesError}{" "}
            <button
              type="button"
              onClick={() => setCategoryRetry((count) => count + 1)}
            >
              Coba lagi
            </button>
          </p>
        ) : null}
        {actionMessage ? (
          <p className="admin-catalog-feedback" role="status">
            {actionMessage}
          </p>
        ) : null}

        {loading ? (
          <p className="admin-catalog-state" role="status">
            Memuat produk...
          </p>
        ) : error ? (
          <div className="admin-catalog-state" role="alert">
            <p>{error}</p>
            <button
              className="admin-button admin-button--secondary"
              type="button"
              onClick={() => setRetryCount((count) => count + 1)}
            >
              Coba lagi
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <p className="admin-catalog-state">Produk tidak ditemukan.</p>
        ) : (
          <>
            <div className="admin-catalog-table-wrap">
              <table className="admin-catalog-table">
                <thead>
                  <tr>
                    <th scope="col">Produk</th>
                    <th scope="col">Kategori</th>
                    <th scope="col">Harga</th>
                    <th scope="col">Rating</th>
                    <th scope="col">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleProducts.map((product) => (
                    <tr key={product.id}>
                      <td>
                        <div className="admin-catalog-product">
                          <img src={product.image} alt="" loading="lazy" />
                          <div>
                            <strong>{product.title}</strong>
                            <p>{product.description}</p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="admin-catalog-category">
                          {product.category}
                        </span>
                      </td>
                      <td>{formatCurrency(product.price)}</td>
                      <td>
                        {product.rating?.rate != null
                          ? `${product.rating.rate} / 5`
                          : "—"}
                      </td>
                      <td>
                        <div className="admin-catalog-actions">
                          <button
                            className="admin-product-action"
                            type="button"
                            onClick={() => openEditModal(product)}
                          >
                            Edit
                          </button>
                          <button
                            className="admin-product-action is-danger"
                            type="button"
                            onClick={() => openDeleteModal(product)}
                          >
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="admin-catalog-pagination">
              <span>
                Menampilkan {filteredProducts.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1}–
                {Math.min(currentPage * PAGE_SIZE, filteredProducts.length)} dari{" "}
                {filteredProducts.length} produk
              </span>
              <div>
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => setPage(Math.max(1, currentPage - 1))}
                >
                  Sebelumnya
                </button>
                <span>
                  {currentPage} / {pageCount}
                </span>
                <button
                  type="button"
                  disabled={currentPage >= pageCount}
                  onClick={() => setPage(Math.min(pageCount, currentPage + 1))}
                >
                  Berikutnya
                </button>
              </div>
            </div>
          </>
        )}
      </section>

      {editingProduct && editForm ? (
        <div
          className="admin-modal-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeEditModal();
          }}
        >
          <section
            className="admin-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-edit-product-title"
          >
            <div className="admin-modal__heading">
              <div>
                <h2 id="admin-edit-product-title">Edit Produk</h2>
                <p>Perubahan dikirim ke FakeStore API.</p>
              </div>
              <button
                className="admin-modal__close"
                type="button"
                aria-label="Tutup modal"
                disabled={isSaving}
                onClick={closeEditModal}
              >
                ×
              </button>
            </div>
            <form className="admin-product-form" onSubmit={saveProduct}>
              <label>
                Nama produk
                <input
                  required
                  value={editForm.title}
                  onChange={(event) =>
                    setEditForm((current) => ({
                      ...current,
                      title: event.target.value,
                    }))
                  }
                />
              </label>
              <div className="admin-product-form__row">
                <label>
                  Harga
                  <input
                    required
                    min="0.01"
                    step="0.01"
                    type="number"
                    value={editForm.price}
                    onChange={(event) =>
                      setEditForm((current) => ({
                        ...current,
                        price: event.target.value,
                      }))
                    }
                  />
                </label>
                <label>
                  Kategori
                  <select
                    required
                    value={editForm.category}
                    onChange={(event) =>
                      setEditForm((current) => ({
                        ...current,
                        category: event.target.value,
                      }))
                    }
                  >
                    {categories.map((categoryName) => (
                      <option key={categoryName} value={categoryName}>
                        {categoryName}
                      </option>
                    ))}
                    {!categories.includes(editForm.category) ? (
                      <option value={editForm.category}>
                        {editForm.category}
                      </option>
                    ) : null}
                  </select>
                </label>
              </div>
              <label>
                URL gambar
                <input
                  required
                  type="url"
                  value={editForm.image}
                  onChange={(event) =>
                    setEditForm((current) => ({
                      ...current,
                      image: event.target.value,
                    }))
                  }
                />
              </label>
              <label>
                Deskripsi
                <textarea
                  required
                  rows="4"
                  value={editForm.description}
                  onChange={(event) =>
                    setEditForm((current) => ({
                      ...current,
                      description: event.target.value,
                    }))
                  }
                />
              </label>
              {modalError ? (
                <p className="admin-modal__error" role="alert">
                  {modalError}
                </p>
              ) : null}
              <div className="admin-modal__actions">
                <button
                  className="admin-button admin-button--secondary"
                  type="button"
                  disabled={isSaving}
                  onClick={closeEditModal}
                >
                  Batal
                </button>
                <button
                  className="admin-button admin-button--primary"
                  type="submit"
                  disabled={isSaving}
                >
                  {isSaving ? "Menyimpan..." : "Simpan perubahan"}
                </button>
              </div>
            </form>
          </section>
        </div>
      ) : null}

      {deletingProduct ? (
        <div
          className="admin-modal-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeDeleteModal();
          }}
        >
          <section
            className="admin-modal admin-modal--compact"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="admin-delete-product-title"
            aria-describedby="admin-delete-product-description"
          >
            <div className="admin-modal__heading">
              <div>
                <h2 id="admin-delete-product-title">Hapus produk?</h2>
                <p id="admin-delete-product-description">
                  Produk “{deletingProduct.title}” akan dihapus dari tampilan ini.
                  FakeStore API tidak menyimpan penghapusan secara permanen.
                </p>
              </div>
              <button
                className="admin-modal__close"
                type="button"
                aria-label="Tutup modal"
                disabled={isDeleting}
                onClick={closeDeleteModal}
              >
                ×
              </button>
            </div>
            {modalError ? (
              <p className="admin-modal__error" role="alert">
                {modalError}
              </p>
            ) : null}
            <div className="admin-modal__actions">
              <button
                className="admin-button admin-button--secondary"
                type="button"
                disabled={isDeleting}
                onClick={closeDeleteModal}
              >
                Batal
              </button>
              <button
                className="admin-button admin-button--danger"
                type="button"
                disabled={isDeleting}
                onClick={confirmDelete}
              >
                {isDeleting ? "Menghapus..." : "Hapus produk"}
              </button>
            </div>
          </section>
        </div>
      ) : null}
    </div>
  );
}
