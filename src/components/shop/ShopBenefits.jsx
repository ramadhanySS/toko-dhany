const benefits = [
  {
    title: "High Quality",
    description: "Crafted from top materials",
    icon: (
      <path d="M8 3h8v4a4 4 0 0 1-8 0V3ZM8 5H5v2a4 4 0 0 0 4 4m7-6h3v2a4 4 0 0 1-4 4m-3 0v5m-4 3h8m-7-3h6" />
    ),
  },
  {
    title: "Warranty Protection",
    description: "Over 2 years",
    icon: (
      <>
        <path d="M12 2.5 19 5v6c0 4.7-3 8.3-7 10.5C8 19.3 5 15.7 5 11V5l7-2.5Z" />
        <path d="m9 11.5 2 2 4-4" />
      </>
    ),
  },
  {
    title: "Free Shipping",
    description: "Orders over $150",
    icon: (
      <>
        <path d="M2 5h12v12H2zM14 9h4l4 4v4h-8z" />
        <circle cx="6" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
      </>
    ),
  },
  {
    title: "24 / 7 Support",
    description: "Dedicated support",
    icon: (
      <path d="M4 13v-2a8 8 0 0 1 16 0v2M4 13v4a2 2 0 0 0 2 2h2v-7H6a2 2 0 0 0-2 2Zm16 0v4a2 2 0 0 1-2 2h-2v-7h2a2 2 0 0 1 2 2Zm-4 6a4 4 0 0 1-4 2h-1" />
    ),
  },
];

export default function ShopBenefits() {
  return (
    <section className="shop-benefits" aria-label="Shopping benefits">
      {benefits.map((benefit) => (
        <article key={benefit.title}>
          <span aria-hidden="true">
            <svg viewBox="0 0 24 24">{benefit.icon}</svg>
          </span>
          <div>
            <h2>{benefit.title}</h2>
            <p>{benefit.description}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
