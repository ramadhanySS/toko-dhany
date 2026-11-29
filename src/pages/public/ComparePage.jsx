import AppLink from "../../components/common/AppLink";
import PageBanner from "../../components/common/PageBanner";
import ShopBenefits from "../../components/shop/ShopBenefits";
import { useShop } from "../../context/ShopContext";
import formatCurrency from "../../utils/formatCurrency";

export default function ComparePage() {
  const { compareItems, removeFromCompare, addToCart } = useShop();

  return (
    <div className="compare-page">
      <PageBanner title="Product Comparison" breadcrumbTitle="Compare" />

      {compareItems.length === 0 ? (
        <section className="cart-empty">
          <h2>No products selected to compare</h2>
          <AppLink className="shop-primary-button" to="/shop">
            Browse Products
          </AppLink>
        </section>
      ) : (
        <section className="compare-page__content">
          <div className="compare-table-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  <th scope="col">Product details</th>
                  {compareItems.map((product) => (
                    <th scope="col" key={product.id}>
                      <AppLink to={`/product/${product.id}`}>
                        <img
                          src={product.image}
                          alt={product.name ?? product.title}
                        />
                        <span>{product.name ?? product.title}</span>
                      </AppLink>
                      <button
                        type="button"
                        onClick={() => removeFromCompare(product.id)}
                      >
                        Remove
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Price</th>
                  {compareItems.map((product) => (
                    <td key={product.id}>{formatCurrency(product.price)}</td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Category</th>
                  {compareItems.map((product) => (
                    <td key={product.id}>{product.category}</td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Rating</th>
                  {compareItems.map((product) => (
                    <td key={product.id}>
                      {product.rating
                        ? `${product.rating.rate} / 5`
                        : "Not rated"}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Description</th>
                  {compareItems.map((product) => (
                    <td key={product.id}>{product.description}</td>
                  ))}
                </tr>
                <tr>
                  <th scope="row">Action</th>
                  {compareItems.map((product) => (
                    <td key={product.id}>
                      <button
                        className="shop-primary-button"
                        type="button"
                        onClick={() => addToCart(product)}
                      >
                        Add to Cart
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}
      <ShopBenefits />
    </div>
  );
}
