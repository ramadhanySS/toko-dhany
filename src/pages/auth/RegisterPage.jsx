import { useState } from "react";
import AppLink from "../../components/common/AppLink";
import SocialAuthButtons from "../../components/auth/SocialAuthButtons";
import { sendFakeStoreRegistrationTest } from "../../services/authService";

const initialForm = {
  fullName: "",
  phone: "",
  email: "",
  password: "",
  confirmPassword: "",
  termsAccepted: false,
};

function getPasswordChecks(password) {
  return [
    { label: "Minimal 8 karakter", valid: password.length >= 8 },
    {
      label: "Huruf besar dan kecil",
      valid: /[a-z]/.test(password) && /[A-Z]/.test(password),
    },
    {
      label: "Angka dan simbol",
      valid: /\d/.test(password) && /[^A-Za-z0-9]/.test(password),
    },
  ];
}

export default function RegisterPage() {
  const [form, setForm] = useState(initialForm);
  const [touched, setTouched] = useState({});
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const passwordChecks = getPasswordChecks(form.password);
  const passwordStrength = passwordChecks.filter((check) => check.valid).length;
  const phoneNumber = form.phone.trim().replace(/[\s()-]/g, "");
  const phoneDigits = phoneNumber.replace(/\D/g, "");
  const hasValidPhonePrefix = phoneNumber.startsWith("08") || phoneNumber.startsWith("+62");
  const errors = {
    fullName:
      form.fullName.trim().length >= 3 ? "" : "Nama minimal 3 karakter.",
    phone:
      hasValidPhonePrefix && phoneDigits.length >= 9 && phoneDigits.length <= 15
        ? ""
        : "Nomor telepon harus diawali 08 atau +62 dan berisi 9-15 digit.",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
      ? ""
      : "Masukkan alamat email yang valid.",
    password:
      passwordStrength === passwordChecks.length
        ? ""
        : "Gunakan minimal 8 karakter, huruf besar-kecil, angka, dan simbol.",
    confirmPassword:
      form.confirmPassword && form.confirmPassword === form.password
        ? ""
        : "Konfirmasi kata sandi belum cocok.",
    termsAccepted: form.termsAccepted
      ? ""
      : "Persetujuan syarat dan ketentuan diperlukan.",
  };
  const isFormComplete = Object.values(errors).every((error) => !error);

  function updateField(event) {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
    setMessage("");
  }

  function showUnavailableMessage(provider) {
    setMessage(
      provider
        ? `Pendaftaran dengan ${provider} belum dikonfigurasi.`
        : "Layanan pendaftaran belum terhubung. Data belum dikirim.",
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setTouched({
      fullName: true,
      phone: true,
      email: true,
      password: true,
      confirmPassword: true,
      termsAccepted: true,
    });

    if (Object.values(errors).some(Boolean) || isSubmitting) return;

    setIsSubmitting(true);
    setMessage("");

    try {
      const createdUser = await sendFakeStoreRegistrationTest();
      setMessage(
        `Request FakeStoreAPI berhasil (ID ${createdUser.id}). Data contoh tidak tersimpan permanen.`,
      );
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Pendaftaran gagal. Coba lagi.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function fieldError(name) {
    return touched[name] && errors[name] ? (
      <p className="auth-field-error" id={`register-${name}-error`}>
        {errors[name]}
      </p>
    ) : null;
  }

  return (
    <div className="auth-form-content auth-form-content--register">
      <p className="auth-kicker">MULAI BERSAMA FURNIRO</p>
      <h1>Buat akun baru</h1>
      <p className="auth-description">
        Mode uji FakeStoreAPI: data formulir tidak dikirim. Tombol hanya
        mengirim data akun contoh dan hasilnya tidak tersimpan permanen.
      </p>

      <SocialAuthButtons onUnavailable={showUnavailableMessage} />
      <div className="auth-divider">
        <span>ATAU DAFTAR DENGAN EMAIL</span>
      </div>

      <form
        className="auth-form auth-form--register"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="auth-field">
          <label htmlFor="register-fullName">Nama Lengkap</label>
          <input
            id="register-fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Nama lengkap Anda"
            value={form.fullName}
            onChange={updateField}
            onBlur={() =>
              setTouched((current) => ({ ...current, fullName: true }))
            }
            aria-invalid={Boolean(touched.fullName && errors.fullName)}
            aria-describedby={
              touched.fullName && errors.fullName
                ? "register-fullName-error"
                : undefined
            }
          />
          {fieldError("fullName")}
        </div>

        <div className="auth-field">
          <label htmlFor="register-phone">Nomor Telepon / WhatsApp</label>
          <input
            id="register-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+62 812 3456 7890"
            value={form.phone}
            onChange={updateField}
            onBlur={() => setTouched((current) => ({ ...current, phone: true }))}
            aria-invalid={Boolean(touched.phone && errors.phone)}
            aria-describedby={
              touched.phone && errors.phone ? "register-phone-error" : undefined
            }
          />
          {fieldError("phone")}
        </div>

        <div className="auth-field auth-field--full">
          <label htmlFor="register-email">Alamat Email</label>
          <input
            id="register-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="nama@email.com"
            value={form.email}
            onChange={updateField}
            onBlur={() => setTouched((current) => ({ ...current, email: true }))}
            aria-invalid={Boolean(touched.email && errors.email)}
            aria-describedby={
              touched.email && errors.email ? "register-email-error" : undefined
            }
          />
          {fieldError("email")}
        </div>

        <div className="auth-field">
          <label htmlFor="register-password">Kata Sandi</label>
          <div className="auth-password-field">
            <input
              id="register-password"
              name="password"
              type={passwordVisible ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Buat kata sandi"
              value={form.password}
              onChange={updateField}
              onBlur={() =>
                setTouched((current) => ({ ...current, password: true }))
              }
              aria-invalid={Boolean(touched.password && errors.password)}
              aria-describedby={
                touched.password && errors.password
                  ? "register-password-error"
                  : undefined
              }
            />
            <button
              className="auth-password-toggle"
              type="button"
              aria-label={
                passwordVisible
                  ? "Sembunyikan kata sandi"
                  : "Tampilkan kata sandi"
              }
              onClick={() => setPasswordVisible((visible) => !visible)}
            >
              {passwordVisible ? "Sembunyikan" : "Lihat"}
            </button>
          </div>
          {fieldError("password")}
          <div
            className={`auth-password-strength auth-password-strength--${passwordStrength}`}
            aria-label={`Kekuatan kata sandi: ${passwordStrength} dari 3`}
          >
            <span />
            <span />
            <span />
            <small>
              {passwordStrength === 3
                ? "Kuat"
                : passwordStrength === 2
                  ? "Cukup"
                  : passwordStrength === 1
                    ? "Lemah"
                    : "Kekuatan kata sandi"}
            </small>
          </div>
        </div>

        <div className="auth-field">
          <label htmlFor="register-confirmPassword">Konfirmasi Kata Sandi</label>
          <div className="auth-password-field">
            <input
              id="register-confirmPassword"
              name="confirmPassword"
              type={confirmPasswordVisible ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Ulangi kata sandi"
              value={form.confirmPassword}
              onChange={updateField}
              onBlur={() =>
                setTouched((current) => ({
                  ...current,
                  confirmPassword: true,
                }))
              }
              aria-invalid={Boolean(
                touched.confirmPassword && errors.confirmPassword,
              )}
              aria-describedby={
                touched.confirmPassword && errors.confirmPassword
                  ? "register-confirmPassword-error"
                  : undefined
              }
            />
            <button
              className="auth-password-toggle"
              type="button"
              aria-label={
                confirmPasswordVisible
                  ? "Sembunyikan konfirmasi kata sandi"
                  : "Tampilkan konfirmasi kata sandi"
              }
              onClick={() =>
                setConfirmPasswordVisible((visible) => !visible)
              }
            >
              {confirmPasswordVisible ? "Sembunyikan" : "Lihat"}
            </button>
          </div>
          {fieldError("confirmPassword")}
        </div>

        <div className="auth-field--full">
          <label className="auth-checkbox auth-checkbox--terms">
            <input
              type="checkbox"
              name="termsAccepted"
              checked={form.termsAccepted}
              onChange={updateField}
              onBlur={() =>
                setTouched((current) => ({ ...current, termsAccepted: true }))
              }
              aria-invalid={Boolean(
                touched.termsAccepted && errors.termsAccepted,
              )}
              aria-describedby={
                touched.termsAccepted && errors.termsAccepted
                  ? "register-termsAccepted-error"
                  : undefined
              }
            />
            <span>
              Saya menyetujui <strong>Syarat &amp; Ketentuan</strong> dan{" "}
              <strong>Kebijakan Privasi</strong>.
            </span>
          </label>
          {fieldError("termsAccepted")}
        </div>

        <button
          className="auth-submit auth-field--full"
          type="submit"
          disabled={!isFormComplete || isSubmitting}
        >
          {isSubmitting ? "Mengirim data uji..." : "Kirim Data Uji"}{" "}
          {!isSubmitting ? <span aria-hidden="true">→</span> : null}
        </button>
        {message ? (
          <p className="auth-message auth-field--full" role="status">
            {message}
          </p>
        ) : null}
      </form>

      <p className="auth-switch">
        Sudah punya akun? <AppLink to="/login">Masuk di sini</AppLink>
      </p>
    </div>
  );
}
