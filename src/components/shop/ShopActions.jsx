import { useState } from "react";
import { useNavigate } from "../../routes/NavigationContext";
import { useShop } from "../../context/ShopContext";

export default function ShopActions({ product, variant = "card" }) {
  const {
    addToCart,
    toggleCompare,
    toggleFavorite,
    isCompared,
    isFavorite,
  } = useShop();
  const navigate = useNavigate();
  const [shareMessage, setShareMessage] = useState("");
  const name = product.name ?? product.title;
  const favorite = isFavorite(product.id);
  const compared = isCompared(product.id);

  async function shareProduct() {
    const url = `${window.location.origin}/product/${product.id}`;

    try {
      if (navigator.share) {
        await navigator.share({ title: name, url });
        setShareMessage("Product link shared.");
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        setShareMessage("Product link copied.");
      } else {
        setShareMessage("Sharing is not supported in this browser.");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        setShareMessage(error.message || "Could not share this product.");
      }
    }
  }

  function compareProduct() {
    toggleCompare(product);
    navigate("/compare");
  }

  return (
    <div className={`shop-actions shop-actions--${variant}`}>
      <button
        className="btn-cart"
        type="button"
        aria-label={`Add ${name} to cart`}
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>
      <div className="card-actions">
        <button
          type="button"
          aria-label={`Share ${name}`}
          onClick={shareProduct}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          >
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <path d="m8.7 10.7 6.6-4.4m-6.6 9 6.6 4.4" />
          </svg>
          Share
        </button>
        <button
          type="button"
          aria-label={`${compared ? "Remove from" : "Add to"} compare: ${name}`}
          aria-pressed={compared}
          onClick={compareProduct}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
          >
            <path d="M4 7h16m-3-3 3 3-3 3M20 17H4m3-3-3 3 3 3" />
          </svg>
          Compare
        </button>
        <button
          type="button"
          aria-label={`${favorite ? "Remove from" : "Add to"} favorites: ${name}`}
          aria-pressed={favorite}
          onClick={() => toggleFavorite(product)}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill={favorite ? "currentColor" : "none"}
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.8"
          >
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
          </svg>
          {favorite ? "Liked" : "Like"}
        </button>
      </div>
      {shareMessage ? (
        <p className="shop-action-status" role="status">
          {shareMessage}
        </p>
      ) : null}
    </div>
  );
}
