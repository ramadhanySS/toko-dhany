export default function ShopLoadingState({ error, onRetry }) {
  if (error) {
    return (
      <div className="shop-state shop-state--error" role="alert">
        <p>{error}</p>
        <button className="btn-show" type="button" onClick={onRetry}>
          Try again
        </button>
      </div>
    );
  }

  return (
    <p className="shop-state" role="status">
      Loading products...
    </p>
  );
}
