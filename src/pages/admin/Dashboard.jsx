import { useEffect, useMemo, useState } from "react";
import AdminIcon from "../../components/admin/AdminIcon";
import DashboardMetricCard from "../../components/admin/DashboardMetricCard";
import {
  ApiProducts,
  RecentOrders,
  SalesOverview,
  StoreActivity,
} from "../../components/admin/DashboardSections";
import { getProducts } from "../../services/api";
import formatCurrency from "../../utils/formatCurrency";

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      setLoading(true);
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
          setLoading(false);
        }
      }
    }

    loadProducts();
    return () => controller.abort();
  }, [retryCount]);

  const metrics = useMemo(() => {
    const prices = products
      .map((product) => product?.price)
      .filter((price) => typeof price === "number" && Number.isFinite(price));
    const ratings = products
      .map((product) => product?.rating?.rate)
      .filter((rating) => typeof rating === "number" && Number.isFinite(rating));
    const categories = new Set(
      products
        .map((product) => product?.category)
        .filter((category) => typeof category === "string" && category),
    );
    const averagePrice = prices.length
      ? formatCurrency(prices.reduce((total, price) => total + price, 0) / prices.length)
      : "—";
    const averageRating = ratings.length
      ? `${(ratings.reduce((total, rating) => total + rating, 0) / ratings.length).toFixed(1)} / 5`
      : "—";
    const unavailable = "Tidak tersedia dari Dummy API";
    const noProductsAfterError = error && products.length === 0;

    return [
      {
        label: "Jumlah Produk",
        value: loading ? "…" : noProductsAfterError ? "—" : products.length,
        note: loading ? "Memuat data katalog" : noProductsAfterError ? unavailable : "dari Fake Store API",
        icon: "package",
      },
      {
        label: "Kategori Produk",
        value: loading ? "…" : noProductsAfterError ? "—" : categories.size || "—",
        note: loading ? "Memuat data kategori" : noProductsAfterError ? unavailable : "kategori di katalog",
        icon: "grid",
      },
      {
        label: "Rata-rata Harga",
        value: loading ? "…" : noProductsAfterError ? "—" : averagePrice,
        note: loading ? "Memuat data harga" : prices.length ? "berdasarkan produk API" : unavailable,
        icon: "chart",
      },
      {
        label: "Rata-rata Rating",
        value: loading ? "…" : noProductsAfterError ? "—" : averageRating,
        note: loading ? "Memuat data rating" : ratings.length ? "berdasarkan rating produk API" : unavailable,
        icon: "activity",
      },
    ];
  }, [error, loading, products]);

  return (
    <div className="admin-dashboard">
      <div className="admin-dashboard__heading">
        <div>
          <div className="admin-dashboard__eyebrow">
            <AdminIcon name="grid" />
            Admin workspace
          </div>
          <h1>Dashboard</h1>
          <p>Ringkasan katalog produk dari Dummy API.</p>
        </div>
        <div className="admin-dashboard__actions">
          <button
            className="admin-button admin-button--secondary"
            type="button"
            disabled={loading}
            onClick={() => setRetryCount((count) => count + 1)}
          >
            Muat ulang data
          </button>
        </div>
      </div>

      <p className="admin-demo-notice" role={error ? "alert" : undefined}>
        {error
          ? `Gagal memuat data produk: ${error}`
          : "Produk dan ringkasan katalog diambil dari Fake Store API. Data transaksi tidak disediakan oleh API ini."}
        {error && (
          <button
            className="admin-inline-retry"
            type="button"
            onClick={() => setRetryCount((count) => count + 1)}
          >
            Coba lagi
          </button>
        )}
      </p>

      <section className="admin-metrics-grid" aria-label="Ringkasan katalog">
        {metrics.map((metric) => (
          <DashboardMetricCard key={metric.label} metric={metric} />
        ))}
      </section>

      <div className="admin-dashboard-grid">
        <SalesOverview />
        <ApiProducts products={products} loading={loading} error={error} />
        <RecentOrders />
        <StoreActivity />
      </div>
    </div>
  );
}
