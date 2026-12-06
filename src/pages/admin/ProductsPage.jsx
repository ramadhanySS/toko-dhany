import { useEffect, useMemo, useState } from "react";
import AdminIcon from "../../components/admin/AdminIcon";
import DashboardMetricCard from "../../components/admin/DashboardMetricCard";
import {
  createProduct,
  deleteProduct,
  getCategories,
  getProducts,
  updateProduct,
} from "../../services/api";
import formatCurrency from "../../utils/formatCurrency";

const PAGE_SIZE = 8;
const DEFAULT_PRODUCT_IMAGE = "/product-placeholder.svg";
const CATALOG_TABLE_HEADER_CLASS =
  "bg-[#f8f7f4] px-[14px] py-3 text-left text-[9px] font-bold uppercase tracking-[0.07em] text-[#77746e]";
const CATALOG_TABLE_CELL_CLASS =
  "border-t border-[#f0eee9] px-[14px] py-3 align-middle text-[11px] text-[#4a4945]";
const PRODUCT_FORM_LABEL_CLASS =
  "grid gap-[6px] text-[10px] font-bold text-[#65625d]";
const PRODUCT_FORM_FIELD_CLASS =
  "w-full rounded-md border border-[#e6e3dc] bg-white px-[11px] py-[10px] text-xs font-normal text-[var(--admin-text)]";
const MODAL_BACKDROP_CLASS =
  "fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-[rgba(35,32,28,0.48)] p-5";
const MODAL_SURFACE_CLASS =
  "rounded-[10px] border border-[var(--admin-border)] bg-white p-[22px] shadow-[0_24px_70px_rgba(35,32,28,0.22)] max-[600px]:p-[18px]";
const MODAL_HEADING_CLASS =
  "mb-5 flex items-start justify-between gap-[18px]";
const MODAL_CLOSE_CLASS =
  "grid h-[31px] w-[31px] shrink-0 place-items-center rounded-md border border-[var(--admin-border)] bg-white text-[21px] leading-none text-[#66635d] disabled:cursor-not-allowed disabled:opacity-60";
const MODAL_TITLE_CLASS =
  "m-0 font-serif text-xl font-semibold text-[var(--admin-text)]";
const MODAL_DESCRIPTION_CLASS =
  "mb-0 mt-[7px] text-[11px] leading-[1.6] text-[var(--admin-muted)]";
const MODAL_ACTIONS_CLASS = "mt-5 flex justify-end gap-[9px]";
const MODAL_ERROR_CLASS =
  "m-0 rounded-[5px] bg-[#fff3f0] px-[10px] py-[9px] text-[11px] text-[#963f2d]";

function getEditForm(product) {
  return {
    title: product.title ?? "",
    price: String(product.price ?? ""),
    category: product.category ?? "",
    image: product.image ?? "",
    description: product.description ?? "",
  };
}

function getProductKey(product) {
  return product.localKey ?? product.id;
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
  const [isCreatingProduct, setIsCreatingProduct] = useState(false);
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
    setIsCreatingProduct(false);
    setEditingProduct(product);
    setEditForm(getEditForm(product));
    setModalError("");
    setActionMessage("");
  }

  function openCreateModal() {
    setIsCreatingProduct(true);
    setEditingProduct(null);
    setEditForm({
      title: "",
      price: "",
      category: category === "all" ? categories[0] ?? "" : category,
      image: "",
      description: "",
    });
    setModalError("");
    setActionMessage("");
  }

  function closeProductModal() {
    if (isSaving) return;
    setIsCreatingProduct(false);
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
    if ((!editingProduct && !isCreatingProduct) || !editForm || isSaving) {
      return;
    }

    setIsSaving(true);
    setModalError("");

    const changes = {
      title: editForm.title.trim(),
      price: Number(editForm.price),
      category: editForm.category,
      image: editForm.image.trim() || DEFAULT_PRODUCT_IMAGE,
      description: editForm.description.trim(),
    };

    try {
      if (isCreatingProduct) {
        const responseProduct = await createProduct(changes);
        const createdProduct = {
          ...changes,
          ...responseProduct,
          rating: responseProduct.rating ?? { rate: 0, count: 0 },
          localKey: `created-${Date.now()}`,
        };

        if (category === "all" || createdProduct.category === category) {
          setProducts((current) => [createdProduct, ...current]);
        }
        setSearch("");
        setPage(1);
        setActionMessage(
          `FakeStore API merespons penambahan produk #${createdProduct.id}. Data hanya ditambahkan pada tampilan ini dan tidak tersimpan permanen.`,
        );
        setIsCreatingProduct(false);
      } else {
        const responseProduct = await updateProduct(editingProduct.id, changes);
        const savedProduct = {
          ...editingProduct,
          ...changes,
          ...responseProduct,
        };
        setProducts((current) =>
          current.flatMap((product) => {
            if (getProductKey(product) !== getProductKey(editingProduct)) {
              return [product];
            }
            if (category !== "all" && savedProduct.category !== category) {
              return [];
            }
            return [savedProduct];
          }),
        );
        setActionMessage(
          `FakeStore API merespons pembaruan produk #${editingProduct.id}. Perubahan tidak tersimpan permanen.`,
        );
      }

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
        current.filter(
          (product) =>
            getProductKey(product) !== getProductKey(deletingProduct),
        ),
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
    <div className="min-w-0">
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
            className="admin-button admin-button--primary"
            type="button"
            disabled={categories.length === 0}
            onClick={openCreateModal}
          >
            <AdminIcon name="plus" />
            Tambah produk
          </button>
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
        endpoint kategori FakeStore. Tambah, edit, dan hapus menampilkan
        respons API, tetapi FakeStore tidak menyimpan perubahan secara permanen.
      </p>

      <section className="admin-metrics-grid" aria-label="Ringkasan produk">
        {metrics.map((metric) => (
          <DashboardMetricCard key={metric.label} metric={metric} />
        ))}
      </section>

      <section
        className="overflow-hidden rounded-[9px] border border-[var(--admin-border)] bg-[var(--admin-card)]"
        aria-label="Daftar produk"
      >
        <div
          className="flex gap-5 overflow-x-auto overflow-y-hidden border-b border-[var(--admin-border)] px-[17px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Filter kategori"
        >
          <button
            className={`relative -mb-px shrink-0 border-b-2 bg-transparent px-[2px] pb-[14px] pt-4 text-[11px] capitalize ${
              category === "all"
                ? "border-[var(--admin-accent)] font-bold text-[var(--admin-accent)]"
                : "border-transparent text-[#77746e]"
            }`}
            type="button"
            aria-pressed={category === "all"}
            onClick={() => chooseCategory("all")}
          >
            Semua Produk
          </button>
          {categories.map((categoryName) => (
            <button
              className={`relative -mb-px shrink-0 border-b-2 bg-transparent px-[2px] pb-[14px] pt-4 text-[11px] capitalize ${
                category === categoryName
                  ? "border-[var(--admin-accent)] font-bold text-[var(--admin-accent)]"
                  : "border-transparent text-[#77746e]"
              }`}
              key={categoryName}
              type="button"
              aria-pressed={category === categoryName}
              onClick={() => chooseCategory(categoryName)}
            >
              {categoryName}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-[10px] p-[15px_17px] max-[600px]:flex-col max-[600px]:items-stretch">
          <label className="flex min-h-[39px] min-w-[180px] flex-1 items-center gap-2 rounded-md border border-[var(--admin-border)] bg-[#fbfaf8] px-[11px] text-[10px] text-[#79766f] max-[600px]:min-h-[42px]">
            <AdminIcon name="search" className="h-[14px] w-[14px] shrink-0" />
            <span className="sr-only">Cari produk</span>
            <input
              className="w-full min-w-0 border-0 bg-transparent font-[inherit] text-[var(--admin-text)] outline-none"
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Cari nama, kategori, atau deskripsi produk"
            />
          </label>
          <label className="flex min-h-[39px] min-w-[180px] items-center gap-2 rounded-md border border-[var(--admin-border)] bg-[#fbfaf8] px-[11px] text-[10px] text-[#79766f] max-[600px]:min-h-[42px]">
            <span>Kategori</span>
            <select
              className="w-full min-w-0 cursor-pointer border-0 bg-transparent font-[inherit] text-[var(--admin-text)] outline-none"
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
          <p
            className="mx-[17px] mb-3 rounded-md bg-[#fff3f0] px-3 py-2.5 text-[11px] leading-[1.5] text-[#963f2d]"
            role="alert"
          >
            Kategori gagal dimuat: {categoriesError}{" "}
            <button
              className="cursor-pointer border-0 bg-transparent font-[inherit] font-bold text-inherit underline"
              type="button"
              onClick={() => setCategoryRetry((count) => count + 1)}
            >
              Coba lagi
            </button>
          </p>
        ) : null}
        {actionMessage ? (
          <p
            className="mx-[17px] mb-3 rounded-md bg-[#f0f7ef] px-3 py-2.5 text-[11px] leading-[1.5] text-[#38603c]"
            role="status"
          >
            {actionMessage}
          </p>
        ) : null}

        {loading ? (
          <p
            className="m-0 flex min-h-[150px] flex-col items-center justify-center gap-3 p-5 text-center text-xs text-[var(--admin-muted)]"
            role="status"
          >
            Memuat produk...
          </p>
        ) : error ? (
          <div
            className="flex min-h-[150px] flex-col items-center justify-center gap-3 p-5 text-center text-xs text-[var(--admin-muted)]"
            role="alert"
          >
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
          <p className="m-0 flex min-h-[150px] items-center justify-center p-5 text-center text-xs text-[var(--admin-muted)]">
            Produk tidak ditemukan.
          </p>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] border-collapse text-left">
                <thead>
                  <tr>
                    <th className={CATALOG_TABLE_HEADER_CLASS} scope="col">
                      Produk
                    </th>
                    <th className={CATALOG_TABLE_HEADER_CLASS} scope="col">
                      Kategori
                    </th>
                    <th className={CATALOG_TABLE_HEADER_CLASS} scope="col">
                      Harga
                    </th>
                    <th className={CATALOG_TABLE_HEADER_CLASS} scope="col">
                      Rating
                    </th>
                    <th className={CATALOG_TABLE_HEADER_CLASS} scope="col">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {visibleProducts.map((product) => (
                    <tr key={getProductKey(product)}>
                      <td className={CATALOG_TABLE_CELL_CLASS}>
                        <div className="flex min-w-[260px] items-center gap-[11px]">
                          <img
                            className="h-[47px] w-[47px] shrink-0 rounded-[5px] border border-[var(--admin-border)] bg-white object-contain p-1"
                            src={product.image || DEFAULT_PRODUCT_IMAGE}
                            alt=""
                            loading="lazy"
                            onError={(event) => {
                              const image = event.currentTarget;
                              if (image.dataset.fallbackApplied) return;
                              image.dataset.fallbackApplied = "true";
                              image.src = DEFAULT_PRODUCT_IMAGE;
                            }}
                          />
                          <div className="min-w-0">
                            <strong className="line-clamp-2 overflow-hidden text-[11px] leading-[1.4] text-[var(--admin-text)]">
                              {product.title}
                            </strong>
                            <p className="mb-0 mt-1 line-clamp-2 overflow-hidden text-[9px] leading-[1.4] text-[var(--admin-muted)]">
                              {product.description}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className={CATALOG_TABLE_CELL_CLASS}>
                        <span className="inline-block rounded-full bg-[#f5f0e9] px-2 py-[5px] text-[9px] capitalize text-[#805c3d]">
                          {product.category}
                        </span>
                      </td>
                      <td className={CATALOG_TABLE_CELL_CLASS}>
                        {formatCurrency(product.price)}
                      </td>
                      <td className={CATALOG_TABLE_CELL_CLASS}>
                        {product.rating?.rate != null
                          ? `${product.rating.rate} / 5`
                          : "—"}
                      </td>
                      <td className={CATALOG_TABLE_CELL_CLASS}>
                        <div className="flex gap-1.5">
                          <button
                            className="cursor-pointer rounded-[5px] border border-[#e8e5de] bg-white px-[9px] py-[6px] text-[10px] font-bold text-[#56544f] hover:bg-[#f8f7f4]"
                            type="button"
                            onClick={() => openEditModal(product)}
                          >
                            Edit
                          </button>
                          <button
                            className="cursor-pointer rounded-[5px] border border-[#f0d7d1] bg-white px-[9px] py-[6px] text-[10px] font-bold text-[#a13e2c] hover:bg-[#fff3f0]"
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

            <div className="flex items-center justify-between gap-[14px] border-t border-[var(--admin-border)] px-[17px] py-[13px] text-[10px] text-[var(--admin-muted)] max-[600px]:flex-col max-[600px]:items-start">
              <span>
                Menampilkan {filteredProducts.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1}–
                {Math.min(currentPage * PAGE_SIZE, filteredProducts.length)} dari{" "}
                {filteredProducts.length} produk
              </span>
              <div className="flex items-center gap-[10px]">
                <button
                  className="cursor-pointer rounded-[5px] border border-[var(--admin-border)] bg-white px-[9px] py-[7px] text-[#56544f] disabled:cursor-not-allowed disabled:opacity-45"
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => setPage(Math.max(1, currentPage - 1))}
                >
                  Sebelumnya
                </button>
                <span className="text-[var(--admin-muted)]">
                  {currentPage} / {pageCount}
                </span>
                <button
                  className="cursor-pointer rounded-[5px] border border-[var(--admin-border)] bg-white px-[9px] py-[7px] text-[#56544f] disabled:cursor-not-allowed disabled:opacity-45"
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

      {(editingProduct || isCreatingProduct) && editForm ? (
        <div
          className={MODAL_BACKDROP_CLASS}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeProductModal();
          }}
        >
          <section
            className={`${MODAL_SURFACE_CLASS} w-full max-w-[560px]`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-product-form-title"
          >
            <div className={MODAL_HEADING_CLASS}>
              <div>
                <h2 className={MODAL_TITLE_CLASS} id="admin-product-form-title">
                  {isCreatingProduct ? "Tambah Produk" : "Edit Produk"}
                </h2>
                <p className={MODAL_DESCRIPTION_CLASS}>
                  {isCreatingProduct
                    ? "Produk baru akan dikirim ke FakeStore API."
                    : "Perubahan dikirim ke FakeStore API."}
                </p>
              </div>
              <button
                className={MODAL_CLOSE_CLASS}
                type="button"
                aria-label="Tutup modal"
                disabled={isSaving}
                onClick={closeProductModal}
              >
                ×
              </button>
            </div>
            <form className="grid gap-[14px]" onSubmit={saveProduct}>
              <label className={PRODUCT_FORM_LABEL_CLASS}>
                Nama produk
                <input
                  className={PRODUCT_FORM_FIELD_CLASS}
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
              <div className="grid grid-cols-2 gap-3 max-[600px]:grid-cols-1">
                <label className={PRODUCT_FORM_LABEL_CLASS}>
                  Harga
                  <input
                    className={PRODUCT_FORM_FIELD_CLASS}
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
                <label className={PRODUCT_FORM_LABEL_CLASS}>
                  Kategori
                  <select
                    className={PRODUCT_FORM_FIELD_CLASS}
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
              <label className={PRODUCT_FORM_LABEL_CLASS}>
                URL gambar
                <input
                  className={PRODUCT_FORM_FIELD_CLASS}
                  type="url"
                  value={editForm.image}
                  placeholder="no image"
                  onChange={(event) =>
                    setEditForm((current) => ({
                      ...current,
                      image: event.target.value,
                    }))
                  }
                />
              </label>
              <label className={PRODUCT_FORM_LABEL_CLASS}>
                Deskripsi
                <textarea
                  className={PRODUCT_FORM_FIELD_CLASS}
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
                <p className={MODAL_ERROR_CLASS} role="alert">
                  {modalError}
                </p>
              ) : null}
              <div className={MODAL_ACTIONS_CLASS}>
                <button
                  className="admin-button admin-button--secondary"
                  type="button"
                  disabled={isSaving}
                  onClick={closeProductModal}
                >
                  Batal
                </button>
                <button
                  className="admin-button admin-button--primary"
                  type="submit"
                  disabled={isSaving}
                >
                  {isSaving
                    ? isCreatingProduct
                      ? "Menambahkan..."
                      : "Menyimpan..."
                    : isCreatingProduct
                      ? "Tambah produk"
                      : "Simpan perubahan"}
                </button>
              </div>
            </form>
          </section>
        </div>
      ) : null}

      {deletingProduct ? (
        <div
          className={MODAL_BACKDROP_CLASS}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeDeleteModal();
          }}
        >
          <section
            className={`${MODAL_SURFACE_CLASS} w-full max-w-[430px]`}
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="admin-delete-product-title"
            aria-describedby="admin-delete-product-description"
          >
            <div className={MODAL_HEADING_CLASS}>
              <div>
                <h2
                  className={MODAL_TITLE_CLASS}
                  id="admin-delete-product-title"
                >
                  Hapus produk?
                </h2>
                <p
                  className={MODAL_DESCRIPTION_CLASS}
                  id="admin-delete-product-description"
                >
                  Produk “{deletingProduct.title}” akan dihapus dari tampilan ini.
                  FakeStore API tidak menyimpan penghapusan secara permanen.
                </p>
              </div>
              <button
                className={MODAL_CLOSE_CLASS}
                type="button"
                aria-label="Tutup modal"
                disabled={isDeleting}
                onClick={closeDeleteModal}
              >
                ×
              </button>
            </div>
            {modalError ? (
              <p className={MODAL_ERROR_CLASS} role="alert">
                {modalError}
              </p>
            ) : null}
            <div className={MODAL_ACTIONS_CLASS}>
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
