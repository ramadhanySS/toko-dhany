import { useRef } from "react";
import { categories } from "../data/homeData";

function Categories() {
  const viewportRef = useRef(null);

  function scrollCategories(direction) {
    const viewport = viewportRef.current;
    const track = viewport?.firstElementChild;
    const card = track?.firstElementChild;

    if (!viewport || !track || !card) return;

    const gap = parseFloat(window.getComputedStyle(track).columnGap) || 0;
    viewport.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: "smooth",
    });
  }

  return (
    <section className="section-carousel mx-4 mt-[clamp(36px,5vw,56px)] flex flex-col items-center gap-[clamp(20px,3vw,40px)] text-center">
      <h2 className="text-[clamp(24px,3vw,32px)]">Browse The Range</h2>
      <p className="text-[#9f9f9f]">
        Find something for the dining room, living room, or bedroom.
      </p>
      <div className="range-carousel">
        <button
          className="range-control"
          type="button"
          onClick={() => scrollCategories(-1)}
          aria-label="Previous range"
        >
          &larr;
        </button>
        <div className="range-viewport" ref={viewportRef}>
          <div className="range-track">
            {categories.map((category) => (
              <article className="card range-card" key={category.name}>
                <img
                  className="block aspect-381/480 h-auto w-full object-cover"
                  src={category.image}
                  alt={`${category.name} furniture`}
                  loading="lazy"
                />
                <p>{category.name}</p>
              </article>
            ))}
          </div>
        </div>
        <button
          className="range-control"
          type="button"
          onClick={() => scrollCategories(1)}
          aria-label="Next range"
        >
          &rarr;
        </button>
      </div>
    </section>
  );
}

export default Categories