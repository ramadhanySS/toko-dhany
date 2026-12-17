import logo from "../assets/images/logo.png";
import AppLink from "../components/common/AppLink";
//Mengganti type file gambar dari .png menjadi .webp
import authBackground from "../assets/images/scandinavian-interior-mockup-wall-decal-background-1.webp";

export default function AuthLayout({ children, variant = "login" }) {
  const isRegister = variant === "register";

  return (
    <main className={`auth-page auth-page--${variant}`}>
      <div className="auth-shell">
        <aside
          className={`auth-promo${isRegister ? " auth-promo--register" : " auth-promo--login"}`}
          style={{ backgroundImage: `url("${authBackground}")` }}
        >
          <AppLink className="auth-brand" to="/">
            <img src={logo} alt="Furniro" />
          </AppLink>
          {isRegister ? (
            <>
              <span className="auth-eyebrow">MEMBERSHIP FURNIRO</span>
              <h2>Ruang nyaman dimulai dari sini.</h2>
              <p>
                Buat akun untuk menyimpan produk favorit dan menikmati
                pengalaman belanja yang lebih mudah.
              </p>
              <blockquote className="auth-testimonial">
                “Desain yang indah dan layanan yang membuat rumah terasa lebih
                personal.”
                <cite>Furniro Interior Collection</cite>
              </blockquote>
            </>
          ) : (
            <>
              <span className="auth-eyebrow">PORTAL PELANGGAN FURNIRO</span>
              <h2>Selamat datang kembali.</h2>
              <p>
                Masuk untuk melanjutkan menjelajahi furnitur yang membuat rumah
                terasa lebih nyaman.
              </p>
              <div className="auth-promo__footer">
                <span>Furniture untuk ruang yang berarti.</span>
                <span>Furniro Studio</span>
              </div>
            </>
          )}
        </aside>
        <section className="auth-form-pane">{children}</section>
      </div>
    </main>
  );
}