import ProductCard from "../common/productCard";

export default function ShopProductGrid({ products, viewMode }) {
  return (
    <div
      className={`shop-product-grid${viewMode === "list" ? " shop-product-grid--list" : ""}`}
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={{ ...product, name: product.title }}
        />
      ))}
    </div>
  );
}
