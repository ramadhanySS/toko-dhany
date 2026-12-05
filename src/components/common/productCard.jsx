import { useEffect, useRef, useState } from "react";
import AppLink from "./AppLink";
import ShopActions from "../shop/ShopActions";
import formatCurrency from "../../utils/formatCurrency";

export default function ProductCard({ product }) {
  const name = product.name ?? product.title;
  const { description, price, image } = product;
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);
  const [descriptionOverflows, setDescriptionOverflows] = useState(false);
  const descriptionRef = useRef(null);

  useEffect(() => {
    const descriptionElement = descriptionRef.current;
    if (!descriptionElement) return;

    const updateOverflow = () => {
      setDescriptionOverflows(
        descriptionElement.scrollHeight > descriptionElement.clientHeight,
      );
    };

    updateOverflow();
    const resizeObserver = new ResizeObserver(updateOverflow);
    resizeObserver.observe(descriptionElement);

    return () => resizeObserver.disconnect();
  }, [description]);

  return (
    <article className="card-product">
      <div className="card-image">
        <AppLink
          className="product-card__image-link"
          to={`/product/${product.id}`}
        >
          <img
            className="block h-62.5 w-full object-cover"
            src={image}
            alt={name}
            loading="lazy"
          />
        </AppLink>
        <div className="card-overlay">
          <ShopActions product={{ ...product, name }} />
        </div>
      </div>
      <div className="card-content">
        <h2 className="line-clamp-2">
          <AppLink className="product-card__title" to={`/product/${product.id}`}>
            {name}
          </AppLink>
        </h2>
        <p
          ref={descriptionRef}
          id={`product-description-${product.id}`}
          className={descriptionExpanded ? "" : "line-clamp-3"}
        >
          {description}
        </p>
        {(descriptionOverflows || descriptionExpanded) && (
          <button
            className="mb-2 cursor-pointer border-0 bg-transparent p-0 text-sm font-semibold text-[#b88e2f]"
            type="button"
            aria-expanded={descriptionExpanded}
            aria-controls={`product-description-${product.id}`}
            onClick={() => setDescriptionExpanded((expanded) => !expanded)}
          >
            {descriptionExpanded ? "Read less" : "...Read more"}
          </button>
        )}
        <h3>{formatCurrency(price)}</h3>
      </div>
    </article>
  );
}
