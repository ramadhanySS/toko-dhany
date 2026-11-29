import { useEffect } from "react";
import AppLink from "../common/AppLink";
import { useShop } from "../../context/ShopContext";
import formatCurrency from "../../utils/formatCurrency";

export default function CartDrawer() {
  const {
    cart,
    cartOpen,
    closeCart,
    removeFromCart,
    updateCartQuantity,
  } = useShop();

  useEffect(() => {
    if (!cartOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") closeCart();
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [cartOpen, closeCart]);

  if (!cartOpen) return null;

  const subtotal = cart.reduce(
    (total, product) => total + product.price * product.quantity,
    0,
  );

  return (
    <div className="cart-drawer-layer">
      <button
        className="cart-drawer-backdrop"
        type="button"
        onClick={closeCart}
        aria-label="Close shopping cart"
      />
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
      >
        <header className="cart-drawer__header">
          <h2 id="cart-drawer-title">Shopping Cart</h2>
          <button type="button" onClick={closeCart} aria-label="Close cart">
            Close
          </button>
        </header>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            <ul className="cart-drawer__items">
              {cart.map((product) => (
                <li className="cart-drawer__item" key={product.id}>
                  <AppLink
                    className="cart-drawer__image"
                    to={`/product/${product.id}`}
                    onClick={closeCart}
                  >
                    <img src={product.image} alt={product.name ?? product.title} />
                  </AppLink>
                  <div className="cart-drawer__item-content">
                    <AppLink
                      className="cart-drawer__product-name"
                      to={`/product/${product.id}`}
                      onClick={closeCart}
                    >
                      {product.name ?? product.title}
                    </AppLink>
                    <p>
                      {product.quantity} × {formatCurrency(product.price)}
                    </p>
                    <div className="cart-drawer__quantity">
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
                      <button
                        type="button"
                        aria-label={`Remove ${product.name ?? product.title} from cart`}
                        onClick={() => removeFromCart(product.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="cart-drawer__subtotal">
              <span>Subtotal</span>
              <strong>{formatCurrency(subtotal)}</strong>
            </div>
          </>
        )}
        <div className="cart-drawer__actions">
          <AppLink
            className="cart-drawer__button cart-drawer__button--primary"
            to="/cart"
            onClick={closeCart}
          >
            View Cart
          </AppLink>
          <AppLink
            className="cart-drawer__button"
            to="/shop"
            onClick={closeCart}
          >
            Continue Shopping
          </AppLink>
        </div>
      </aside>
    </div>
  );
}
