//Mengganti type file gambar dari .png menjadi .webp
import shopBannerImage from "../../assets/images/scandinavian-interior-mockup-wall-decal-background-1.webp";
import AppLink from "./AppLink";

export default function PageBanner({ title, breadcrumbTitle = title }) {
  return (
    <section
      className="relative isolate grid min-h-48 place-items-center bg-[#f4f1ec] bg-cover bg-[position:center_58%] text-center before:absolute before:inset-0 before:z-0 before:bg-white/55 before:content-['']"
      style={{ backgroundImage: `url("${shopBannerImage}")` }}
    >
      <div className="relative z-10 p-6">
        <h1 className="mb-1 text-[clamp(2rem,5vw,3rem)] text-[#242424]">
          {title}
        </h1>
        <p className="m-0 flex justify-center gap-[0.55rem] text-[#616161]">
          <AppLink className="font-semibold text-inherit no-underline" to="/">
            Home
          </AppLink>
          <span aria-hidden="true">›</span>
          <span aria-current="page">{breadcrumbTitle}</span>
        </p>
      </div>
    </section>
  );
}
