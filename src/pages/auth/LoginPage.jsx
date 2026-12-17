import { useState } from "react";
import AppLink from "../../components/common/AppLink";
import SocialAuthButtons from "../../components/auth/SocialAuthButtons";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "../../routes/NavigationContext";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({});
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const errors = {
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
      ? ""
      : "Masukkan alamat email yang valid.",
    password: form.password ? "" : "Kata sandi wajib diisi.",
  };
  const isFormComplete = Object.values(errors).every((error) => !error);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setMessage("");
  }

  function showUnavailableMessage(provider) {
    setMessage(
      provider
        ? `Login ${provider} belum dikonfigurasi.`
        : "Layanan login belum terhubung. Data belum dikirim.",
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setTouched({ email: true, password: true });

    if (!isFormComplete || isSubmitting) return;

    setIsSubmitting(true);
    setMessage("");

    try {
      const user = await login(form.email, form.password);
      navigate(user.role === "admin" ? "/admin/dashboard" : "/");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Login gagal. Coba lagi.",
      );
      setIsSubmitting(false);
    }
  }

  return (
    <div className="auth-form-content">
      <p className="auth-kicker">PORTAL PELANGGAN</p>
      <h1>Masuk ke akun Anda</h1>
      <p className="auth-description">
        Kelola pesanan dan temukan inspirasi untuk ruang Anda.
      </p>

      <SocialAuthButtons onUnavailable={showUnavailableMessage} />
      <div className="auth-divider">
        <span>ATAU MASUK DENGAN EMAIL</span>
      </div>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="auth-field">
          <label htmlFor="login-email">Alamat Email</label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="nama@email.com"
            value={form.email}
            onChange={updateField}
            onBlur={() => setTouched((current) => ({ ...current, email: true }))}
            aria-invalid={Boolean(touched.email && errors.email)}
            aria-describedby={touched.email && errors.email ? "login-email-error" : undefined}
          />
          {touched.email && errors.email ? (
            <p className="auth-field-error" id="login-email-error">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="auth-field">
          <div className="auth-label-row">
            <label htmlFor="login-password">Kata Sandi</label>
            <button
              className="auth-text-button"
              type="button"
              onClick={() =>
                setMessage("Pemulihan kata sandi belum dikonfigurasi.")
              }
            >
              Lupa kata sandi?
            </button>
          </div>
          <div className="auth-password-field">
            <input
              id="login-password"
              name="password"
              type={passwordVisible ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Masukkan kata sandi"
              value={form.password}
              onChange={updateField}
              onBlur={() =>
                setTouched((current) => ({ ...current, password: true }))
              }
              aria-invalid={Boolean(touched.password && errors.password)}
              aria-describedby={
                touched.password && errors.password
                  ? "login-password-error"
                  : undefined
              }
            />
            <button
              className="auth-password-toggle"
              type="button"
              aria-label={passwordVisible ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
              onClick={() => setPasswordVisible((visible) => !visible)}
            >
              {passwordVisible ? "Sembunyikan" : "Lihat"}
            </button>
          </div>
          {touched.password && errors.password ? (
            <p className="auth-field-error" id="login-password-error">
              {errors.password}
            </p>
          ) : null}
        </div>

        <label className="auth-checkbox">
          <input type="checkbox" name="remember" />
          <span>Ingat saya selama 30 hari</span>
        </label>

        <button
          className="auth-submit"
          type="submit"
          disabled={!isFormComplete || isSubmitting}
        >
          {isSubmitting ? "Memproses..." : "Masuk Sekarang"}{" "}
          {!isSubmitting ? <span aria-hidden="true">→</span> : null}
        </button>
        {message ? (
          <p className="auth-message" role="status">
            {message}
          </p>
        ) : null}
      </form>

      <p className="auth-switch">
        Belum punya akun? <AppLink to="/register">Daftar sekarang</AppLink>
      </p>
    </div>
  );
}
