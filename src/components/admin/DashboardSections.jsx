import AdminIcon from "./AdminIcon";
import formatCurrency from "../../utils/formatCurrency";

export function SalesOverview() {
  return (
    <section className="admin-panel admin-sales-panel">
      <div className="admin-panel__heading">
        <div>
          <h2>Statistik Penjualan</h2>
          <p>Data transaksi belum tersedia dari Dummy API.</p>
        </div>
      </div>
      <div className="admin-empty-chart">
        Tinjauan performa kurasi, pesanan eksklusif klien, dan integrasi konsultasi desain studio bulan ini.
      </div>
    </section>
  );
}

export function ApiProducts({ products, loading, error }) {
  const visibleProducts = products.slice(0, 5);

  return (
    <section className="admin-panel admin-products-panel">
      <div className="admin-panel__heading">
        <div>
          <h2>Produk dari Dummy API</h2>
          <p>Katalog produk yang tersedia dari Fake Store API.</p>
        </div>
      </div>

      {loading ? (
        <p className="admin-empty-state" role="status">Memuat produk...</p>
      ) : error ? (
        <p className="admin-empty-state" role="alert">Produk tidak dapat dimuat.</p>
      ) : visibleProducts.length ? (
        <ul className="admin-api-products__list">
          {visibleProducts.map((product) => (
            <li className="admin-api-product" key={product.id}>
              <img
                className="admin-product-thumb"
                src={product.image}
                alt=""
                loading="lazy"
              />
              <span className="admin-api-product__copy">
                <strong>{product.title || "Produk tanpa nama"}</strong>
                <small>{product.category || "Kategori tidak tersedia"}</small>
                <b>
                  {typeof product.price === "number"
                    ? formatCurrency(product.price)
                    : "Harga tidak tersedia"}
                </b>
              </span>
              {typeof product.rating?.rate === "number" && (
                <span className="admin-api-product__rating" aria-label={`Rating ${product.rating.rate} dari 5`}>
                  ★ {product.rating.rate}
                </span>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="admin-empty-state">Belum ada produk dari Dummy API.</p>
      )}
    </section>
  );
}

export function RecentOrders() {
  return (
    <section className="admin-panel admin-orders-panel">
      <div className="admin-panel__heading">
        <div>
          <h2>Pesanan</h2>
          <p>Data pesanan tidak tersedia dari Dummy API.</p>
        </div>
      </div>
      <p className="admin-empty-state">
        Belum ada sumber data pesanan yang terhubung.
      </p>
    </section>
  );
}

export function StoreActivity() {
  return (
    <section className="admin-panel admin-activity-panel">
      <div className="admin-panel__heading">
        <div>
          <h2>Aktivitas Toko</h2>
          <p>Aktivitas belum tersedia dari Dummy API.</p>
        </div>
        <AdminIcon name="activity" className="admin-panel__heading-icon" />
      </div>
      <p className="admin-empty-state">
        Aktivitas akan tampil setelah sumber datanya tersedia.
      </p>
    </section>
  );
}
