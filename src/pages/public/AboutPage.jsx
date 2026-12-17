import { useState } from "react";
import PageBanner from "../../components/common/PageBanner";
import ShopBenefits from "../../components/shop/ShopBenefits";
//Mengganti type file gambar dari .png menjadi .webp
import aboutImage from "../../assets/images/scandinavian-interior-mockup-wall-decal-background-1.webp";

const aboutStories = [
  {
    id: "our-story",
    category: "Our story",
    title: "Furniro is about feeling at home",
    excerpt:
      "We believe the best spaces are the ones that feel like you. Furniro brings together furniture and ideas to help make home more comfortable, personal, and ready for everyday life.",
    details:
      "From a quiet corner to a room shared with family and friends, every space has a story. Our goal is to make it easier to find pieces that work with your routines and help your home feel complete.",
    image: true,
  },
  {
    id: "our-values",
    category: "Our values",
    title: "Thoughtful design, everyday comfort",
    excerpt:
      "We focus on pieces that balance considered design with practical comfort, so the things you bring home are made to be lived with.",
    details:
      "A home should welcome you at the end of a long day. We want our collection to offer useful choices, lasting style, and room for your own character.",
  },
  {
    id: "shopping-with-furniro",
    category: "Shopping with Furniro",
    title: "A simpler way to find the right piece",
    excerpt:
      "Explore the collection, compare your favorites, and keep the pieces you love close while you decide what works for your space.",
    details:
      "Furniro is designed to make browsing feel straightforward. Save products to your wishlist, compare options, and return whenever you are ready to choose.",
  },
];

const categories = [
  { name: "Our story", count: 1 },
  { name: "Our values", count: 1 },
  { name: "Shopping with Furniro", count: 1 },
];

export default function AboutPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const normalizedSearch = search.trim().toLowerCase();
  const visibleStories = aboutStories.filter((story) => {
    const matchesCategory =
      activeCategory === "all" || story.category === activeCategory;
    const matchesSearch = `${story.category} ${story.title} ${story.excerpt} ${story.details}`
      .toLowerCase()
      .includes(normalizedSearch);

    return matchesCategory && matchesSearch;
  });

  function handleSearchSubmit(event) {
    event.preventDefault();
  }

  return (
    <>
      <PageBanner title="About" />
      <div className="mx-auto grid w-full max-w-[1160px] grid-cols-1 gap-[clamp(2.5rem,6vw,4rem)] px-[clamp(1rem,5vw,2rem)] py-[clamp(2rem,5vw,3rem)] pb-16 lg:grid-cols-[minmax(0,2fr)_minmax(13rem,0.85fr)]">
        <section
          className="flex min-w-0 flex-col gap-10"
          aria-label="About Furniro"
        >
          {visibleStories.length ? (
            visibleStories.map((story) => (
              <article
                className="min-w-0 scroll-mt-6"
                id={story.id}
                key={story.id}
              >
                {story.image ? (
                  <img
                    className="block h-[clamp(14rem,35vw,22rem)] w-full object-cover object-[center_58%]"
                    src={aboutImage}
                    alt="A bright, comfortable living space"
                  />
                ) : null}
                <p className="mb-2 mt-4 flex flex-wrap gap-4 text-xs text-[#898989]">
                  <span>Furniro</span>
                  <span>{story.category}</span>
                </p>
                <h2 className="mb-2 text-[clamp(1.25rem,2.5vw,1.55rem)] leading-snug text-[#242424]">
                  {story.title}
                </h2>
                <p className="m-0 text-[0.88rem] leading-[1.7] text-[#777]">
                  {story.excerpt}
                </p>
                <details className="mt-3">
                  <summary className="w-fit cursor-pointer list-none border-b border-[#242424] pb-1 text-[0.8rem] text-[#242424]">
                    Read more
                  </summary>
                  <p className="mt-3 text-[0.88rem] leading-[1.7] text-[#777]">
                    {story.details}
                  </p>
                </details>
              </article>
            ))
          ) : (
            <p
              className="m-0 bg-[#fcf8f3] p-5 text-[0.9rem] text-[#777]"
              role="status"
            >
              No About content matches your search.
            </p>
          )}
        </section>

        <aside
          className="flex min-w-0 flex-col gap-8 lg:sticky lg:top-6 lg:self-start"
          aria-label="About Furniro sidebar"
        >
          <form
            className="flex min-h-12 items-center rounded-md border border-[#9f9f9f] px-3"
            role="search"
            onSubmit={handleSearchSubmit}
          >
            <label className="sr-only" htmlFor="about-search">
              Search About Furniro
            </label>
            <input
              className="w-full min-w-0 border-0 bg-transparent text-[0.85rem] text-[#242424] outline-none placeholder:text-[#aaa]"
              id="about-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search..."
            />
            <button
              className="grid h-8 w-8 shrink-0 cursor-pointer place-items-center border-0 bg-transparent text-[#242424]"
              type="submit"
              aria-label="Search About Furniro"
            >
              <svg
                className="h-[1.1rem] w-[1.1rem] fill-none stroke-current stroke-[1.8] [stroke-linecap:round]"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="m15.5 15.5 5 5" />
              </svg>
            </button>
          </form>

          <section>
            <h2 className="mb-4 text-[1.2rem] text-[#242424]">Categories</h2>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {categories.map((category) => (
                <li key={category.name}>
                  <button
                    className={`flex w-full cursor-pointer items-center justify-between gap-4 border-0 bg-transparent p-1 text-left text-[0.85rem] hover:text-[#8a6a22] ${
                      activeCategory === category.name
                        ? "text-[#8a6a22]"
                        : "text-[#898989]"
                    }`}
                    type="button"
                    aria-pressed={activeCategory === category.name}
                    onClick={() =>
                      setActiveCategory((current) =>
                        current === category.name ? "all" : category.name,
                      )
                    }
                  >
                    <span>{category.name}</span>
                    <span className="text-[#b3b3b3]">{category.count}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="mb-4 text-[1.2rem] text-[#242424]">Recent Posts</h2>
            <ul className="m-0 flex list-none flex-col gap-4 p-0">
              {aboutStories.map((story) => (
                <li key={story.id}>
                  <a
                    className="group grid grid-cols-[4.5rem_minmax(0,1fr)] items-center gap-3 text-[#242424] no-underline"
                    href={`#${story.id}`}
                    onClick={() => {
                      setSearch("");
                      setActiveCategory("all");
                    }}
                  >
                    <img
                      className="block h-16 w-[4.5rem] object-cover"
                      src={aboutImage}
                      alt=""
                    />
                    <span className="flex min-w-0 flex-col gap-1">
                      <strong className="text-[0.78rem] font-medium leading-[1.4] group-hover:text-[#8a6a22]">
                        {story.title}
                      </strong>
                      <small className="text-[0.68rem] text-[#898989]">
                        About Furniro
                      </small>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
      <ShopBenefits />
    </>
  );
}
