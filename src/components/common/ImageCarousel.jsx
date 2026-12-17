import { useRef, useState } from "react";

function ImageCarousel({ slides, label = "Image carousel" }) {
  const viewportRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  if (!slides.length) return null;

  function scrollToSlide(index) {
    const viewport = viewportRef.current;
    const slide = viewport?.children[0]?.children[index];

    if (!viewport || !slide) return;

    setActiveIndex(index);
    viewport.scrollTo({ left: slide.offsetLeft, behavior: "smooth" });
  }

  function handleScroll() {
    const viewport = viewportRef.current;
    const track = viewport?.firstElementChild;

    if (!viewport || !track) return;

    let closestIndex = 0;
    let closestDistance = Infinity;

    Array.from(track.children).forEach((slide, index) => {
      const distance = Math.abs(
        slide.getBoundingClientRect().left -
          viewport.getBoundingClientRect().left,
      );

      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = index;
      }
    });

    setActiveIndex((currentIndex) =>
      currentIndex === closestIndex ? currentIndex : closestIndex,
    );
  }

  function moveSlide(direction) {
    const nextIndex = (activeIndex + direction + slides.length) % slides.length;
    scrollToSlide(nextIndex);
  }

  return (
    <div className="inspiration-carousel" role="region" aria-label={label}>
      <div
        className="inspiration-carousel__viewport"
        ref={viewportRef}
        onScroll={handleScroll}
      >
        <div className="inspiration-carousel__track">
          {slides.map((slide, index) => (
            <figure
              className={`inspiration-carousel__slide${index === activeIndex ? " is-active" : ""}`}
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${slides.length}: ${slide.title}`}
            >
              <img src={slide.image} alt={slide.alt} loading="lazy" />
              <figcaption className="inspiration-carousel__caption">
                <span>{slide.room}</span>
                <strong>{slide.title}</strong>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <button
        className="inspiration-carousel__arrow inspiration-carousel__arrow--previous"
        type="button"
        onClick={() => moveSlide(-1)}
        aria-label="Previous image"
      >
        &larr;
      </button>
      <button
        className="inspiration-carousel__arrow inspiration-carousel__arrow--next"
        type="button"
        onClick={() => moveSlide(1)}
        aria-label="Next image"
      >
        &rarr;
      </button>

      <div className="inspiration-carousel__dots" aria-label="Choose an image">
        {slides.map((slide, index) => (
          <button
            className={`inspiration-carousel__dot${index === activeIndex ? " is-active" : ""}`}
            key={slide.id}
            type="button"
            onClick={() => scrollToSlide(index)}
            aria-label={`Show image ${index + 1}: ${slide.title}`}
            aria-current={index === activeIndex ? "true" : undefined}
          />
        ))}
      </div>
    </div>
  );
}

export default ImageCarousel;
