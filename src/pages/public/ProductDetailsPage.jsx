import { useEffect, useState } from "react";
import AppLink from "../../components/common/AppLink";
import ShopActions from "../../components/shop/ShopActions";
import ShopBenefits from "../../components/shop/ShopBenefits";
import { getProductById } from "../../services/api";
import formatCurrency from "../../utils/formatCurrency";

export default function ProductDetailsPage({ productId }) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      setLoading(true);
      setError("");

      try {
        const data = await getProductById(productId, {
          signal: controller.signal,
        });
        setProduct({ ...data, name: data.title });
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

    loadProduct();

    return () => controller.abort();
  }, [productId]);

  return (
    <div className="product-details-page">
      <div className="product-details__breadcrumb">
        <AppLink to="/">Home</AppLink>
        <span aria-hidden="true">›</span>
        <AppLink to="/shop">Shop</AppLink>
        <span aria-hidden="true">›</span>
        <span>{product?.name ?? "Product"}</span>
      </div>
      {loading ? (
        <p className="shop-state" role="status">
          Loading product...
        </p>
      ) : error ? (
        <p className="shop-state shop-state--error" role="alert">
          {error}
        </p>
      ) : product ? (
        <section className="product-details">
          <div className="product-details__image">
            <img src={product.image} alt={product.name} />
          </div>
          <div className="product-details__content">
            <p className="product-details__category">{product.category}</p>
            <h1>{product.name}</h1>
            <p className="product-details__price">
              {formatCurrency(product.price)}
            </p>
            {product.rating ? (
              <p className="product-details__rating">
                {product.rating.rate} / 5 ({product.rating.count} reviews)
              </p>
            ) : null}
            <p className="product-details__description">
              {product.description}
            </p>
            <ShopActions product={product} variant="detail" />
          </div>
        </section>
      ) : null}
      <ShopBenefits />
    </div>
  );
}
