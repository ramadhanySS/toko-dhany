import AppLink from "../../components/common/AppLink";
import PageBanner from "../../components/common/PageBanner";
import ShopBenefits from "../../components/shop/ShopBenefits";
import { useShop } from "../../context/ShopContext";
import formatCurrency from "../../utils/formatCurrency";

export default function CartPage() {
  const { cart, removeFromCart, updateCartQuantity } = useShop();
  const subtotal = cart.reduce(
    (total, product) => total + product.price * product.quantity,
    0,
  );

  return (
    <div className="cart-page">
      <PageBanner title="Cart" />

      {cart.length === 0 ? (
        <section className="cart-empty">
          <h2>Your cart is empty</h2>
          <AppLink className="shop-primary-button" to="/shop">
            Continue Shopping
          </AppLink>
        </section>
      ) : (
        <section className="cart-page__content">
          <div className="cart-table-wrap">
            <table className="cart-table">
              <thead>
                <tr>
                  <th scope="col">Product</th>
                  <th scope="col">Price</th>
                  <th scope="col">Quantity</th>
                  <th scope="col">Subtotal</th>
                  <th scope="col">
                    <span className="sr-only">Remove</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {cart.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <AppLink
                        className="cart-table__product"
                        to={`/product/${product.id}`}
                      >
                        <img
                          src={product.image}
                          alt={product.name ?? product.title}
                        />
                        <span>{product.name ?? product.title}</span>
                      </AppLink>
                    </td>
                    <td>{formatCurrency(product.price)}</td>
                    <td>
                      <div className="cart-table__quantity">
                        <button
                          type="button"
                          aria-label={`Decrease ${product.name ?? product.title} quantity`}
                          disabled={product.quantity <= 1}
                          onClick={() =>
                            updateCartQuantity(product.id, product.quantity - 1)
                          }
                        >
                          −
                        </button>
                        <span>{product.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase ${product.name ?? product.title} quantity`}
                          onClick={() =>
                            updateCartQuantity(product.id, product.quantity + 1)
                          }
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td>{formatCurrency(product.price * product.quantity)}</td>
                    <td>
                      <button
                        className="cart-table__remove"
                        type="button"
                        aria-label={`Remove ${product.name ?? product.title} from cart`}
                        onClick={() => removeFromCart(product.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <aside className="cart-totals">
            <h2>Cart Totals</h2>
            <p>
              <span>Subtotal</span>
              <strong>{formatCurrency(subtotal)}</strong>
            </p>
            <p>
              <span>Total</span>
              <strong>{formatCurrency(subtotal)}</strong>
            </p>
            <div className="flex justify-around gap-2">
              <AppLink className="shop-primary-button" to="/shop">
                Continue Shopping
              </AppLink>
              <button
                className="shop-primary-button disabled:cursor-not-allowed disabled:border-gray-300 disabled:bg-gray-300 disabled:text-gray-500"
                type="button"
                disabled
              >
                Check Out
              </button>
            </div>
          </aside>
        </section>
      )}
      <ShopBenefits />
    </div>
  );
}
