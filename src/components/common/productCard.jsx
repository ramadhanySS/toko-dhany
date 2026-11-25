import { useEffect, useRef, useState } from "react";

export default function ProductCard({ product }) {
  const { id, name, description, price, image } = product;
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [hasOverflow, setHasOverflow] = useState(false);
  const descriptionRef = useRef(null);
  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);

  useEffect(() => {
    if (isDescriptionExpanded) return;

    const element = descriptionRef.current;
    if (!element) return;

    const checkOverflow = () => {
      setHasOverflow(element.scrollHeight > element.clientHeight + 1);
    };

    checkOverflow();
    const observer = new ResizeObserver(checkOverflow);
    observer.observe(element);

    return () => observer.disconnect();
  }, [description, isDescriptionExpanded]);

  return (
    <article className="card-product">
      <div className="card-image">
        <img
          className="block h-62.5 w-full object-cover"
          src={image}
          alt={name}
          loading="lazy"
        />
        <div className="card-overlay">
          <button className="btn-cart" type="button">
            Add to Cart
          </button>
          <div className="card-actions">
            <button type="button" aria-label={`Share ${name}`}>
              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="1em"
                height="1em"
                viewBox="0 0 1024 1024"
              >
                <path d="M0 0h1024v1024H0z" fill="none" />
                <path
                  fill="currentColor"
                  d="M752 664c-28.5 0-54.8 10-75.4 26.7L469.4 540.8a160.7 160.7 0 0 0 0-57.6l207.2-149.9C697.2 350 723.5 360 752 360c66.2 0 120-53.8 120-120s-53.8-120-120-120s-120 53.8-120 120c0 11.6 1.6 22.7 4.7 33.3L439.9 415.8C410.7 377.1 364.3 352 312 352c-88.4 0-160 71.6-160 160s71.6 160 160 160c52.3 0 98.7-25.1 127.9-63.8l196.8 142.5c-3.1 10.6-4.7 21.8-4.7 33.3c0 66.2 53.8 120 120 120s120-53.8 120-120s-53.8-120-120-120m0-476c28.7 0 52 23.3 52 52s-23.3 52-52 52s-52-23.3-52-52s23.3-52 52-52M312 600c-48.5 0-88-39.5-88-88s39.5-88 88-88s88 39.5 88 88s-39.5 88-88 88m440 236c-28.7 0-52-23.3-52-52s23.3-52 52-52s52 23.3 52 52s-23.3 52-52 52"
                />
              </svg>
              Share
            </button>
            <button type="button" aria-label={`Compare ${name}`}>
              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
              >
                <path d="M0 0h24v24H0z" fill="none" />
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 6H3m18 0l-4 4m4-4l-4-4M3 18h18M3 18l4 4m-4-4l4-4"
                />
              </svg>
              Compare
            </button>
            <button type="button" aria-label={`Like ${name}`}>
              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="1em"
                height="1em"
                viewBox="0 0 48 48"
              >
                <path d="M0 0h48v48H0z" fill="none" />
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M24.136 9.1c3.31-3.409 5.46-3.6 7.525-3.6c5.815 0 10.478 6.055 10.394 11.612c-.131 8.693-5.281 16.117-17.932 25.388C12.748 34.747 6.137 24.862 5.947 17.599C5.808 12.318 10.823 5.5 16.665 5.5c2.256 0 4.125.148 7.471 3.6"
                />
              </svg>
              Like
            </button>
          </div>
        </div>
      </div>
      <div className="card-content">
        <h2>{name}</h2>
        <p
          id={`product-description-${id}`}
          ref={descriptionRef}
          className={isDescriptionExpanded ? "is-expanded" : ""}
        >
          {description}
        </p>
        <div className="product-description-action">
          {(hasOverflow || isDescriptionExpanded) && (
            <button
              className="product-read-more"
              type="button"
              aria-controls={`product-description-${id}`}
              aria-expanded={isDescriptionExpanded}
              onClick={() =>
                setIsDescriptionExpanded((isExpanded) => !isExpanded)
              }
            >
              {isDescriptionExpanded ? "Read less" : "... Read more"}
            </button>
          )}
        </div>
        <h3>{formattedPrice}</h3>
      </div>
    </article>
  );
}
