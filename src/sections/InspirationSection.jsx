import ImageCarousel from "../components/common/ImageCarousel";
import { inspirationSlides } from "../data/homeData";

function InspirationSection() {
  return (
    <section className="inspiration-section">
      <div className="inspiration-section__layout">
        <div className="inspiration-section__content">
          <h2>50+ Beautiful rooms inspiration</h2>
          <p>
            Our designer already made a lot of beautiful prototype of rooms
            that inspire you.
          </p>
          <a className="inspiration-section__button" href="#shop">
            Explore More
          </a>
        </div>
        <ImageCarousel
          slides={inspirationSlides}
          label="Beautiful rooms inspiration"
        />
      </div>
    </section>
  );
}

export default InspirationSection;
