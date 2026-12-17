//Mengganti type file gambar dari .png menjadi .webp
import heroImage from "../assets/images/scandinavian-interior-mockup-wall-decal-background-1.webp";
import AppLink from "../components/common/AppLink";

function Hero() {
  return (
    <section id="home" className="home w-full">
      <div className="parent-container relative">
        <img
        //menambahkan style max-w-full 
          className="block h-[clamp(360px,56vw,717px)] w-full object-cover max-sm:h-130 max-w-full"
          src={heroImage}
          alt="Bright modern living room with Scandinavian furniture"
          fetchPriority="high"
          decoding="async"
        />
        <div className="child-container absolute right-[clamp(16px,5vw,54px)] top-1/2 flex min-h-[clamp(300px,34vw,443px)] w-[min(643px,52%)] -translate-y-1/2 flex-col items-start justify-around gap-4 bg-[#fff3e3] p-[clamp(24px,5vw,62px)_clamp(20px,3.5vw,43px)] max-sm:bottom-4 max-sm:left-4 max-sm:right-4 max-sm:top-auto max-sm:w-auto max-sm:min-h-0 max-sm:translate-y-0">
          <p>New Arrival</p>
          <h1 className="text-[clamp(32px,4vw,52px)] text-[#b88e2f]">
            Discover Our New Collection
          </h1>
          <p>
            Find furniture that fits your space and feels right at home.
          </p>
          <AppLink
            className="btn inline-flex items-center justify-center no-underline"
            to="/shop"
          >
            Buy Now
          </AppLink>
        </div>
      </div>
    </section>
  );
}

export default Hero;