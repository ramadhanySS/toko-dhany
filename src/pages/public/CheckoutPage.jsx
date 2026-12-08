import { useEffect, useState } from "react";
import AppLink from "../../components/common/AppLink";
import PageBanner from "../../components/common/PageBanner";
import ShopBenefits from "../../components/shop/ShopBenefits";
import { useShop } from "../../context/ShopContext";
import { useNavigate } from "../../routes/NavigationContext";
import formatCurrency from "../../utils/formatCurrency";

const initialBillingForm = {
  firstName: "",
  lastName: "",
  company: "",
  country: "Indonesia",
  streetAddress: "",
  city: "",
  province: "",
  postalCode: "",
  phone: "",
  email: "",
  additionalInformation: "",
};

const requiredBillingFields = [
  "firstName",
  "lastName",
  "country",
  "streetAddress",
  "city",
  "province",
  "postalCode",
  "phone",
  "email",
];

const paymentOptions = [
  {
    id: "bank-transfer",
    label: "Direct Bank Transfer",
    description:
      "Pembayaran melalui transfer bank belum tersedia. Jangan lakukan transfer sebelum metode pembayaran terhubung.",
  },
  {
    id: "cash-on-delivery",
    label: "Cash On Delivery",
    description:
      "Pembayaran di tempat belum tersedia untuk pesanan ini.",
  },
];

export default function CheckoutPage() {
  const { cart, clearCart } = useShop();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialBillingForm);
  const [touched, setTouched] = useState({});
  const [paymentMethod, setPaymentMethod] = useState("bank-transfer");
  const [orderSuccess, setOrderSuccess] = useState(null);
  const subtotal = cart.reduce(
    (total, product) => total + product.price * product.quantity,
    0,
  );
  const phoneValue = form.phone.trim();
  const phoneDigits = phoneValue.replace(/\D/g, "");
  const phoneHasValidCharacters = /^[+\d\s()-]+$/.test(phoneValue);
  const errors = {
    firstName: form.firstName.trim() ? "" : "Masukkan nama depan.",
    lastName: form.lastName.trim() ? "" : "Masukkan nama belakang.",
    country: form.country ? "" : "Pilih negara atau wilayah.",
    streetAddress: form.streetAddress.trim()
      ? ""
      : "Masukkan alamat jalan.",
    city: form.city.trim() ? "" : "Masukkan kota.",
    province: form.province.trim() ? "" : "Masukkan provinsi.",
    postalCode: form.postalCode.trim() ? "" : "Masukkan kode pos.",
    phone:
      phoneHasValidCharacters &&
      phoneDigits.length >= 8 &&
      phoneDigits.length <= 15
        ? ""
        : "Masukkan nomor telepon yang valid.",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
      ? ""
      : "Masukkan alamat email yang valid.",
  };

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function touchField(event) {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
  }

  function fieldProps(name) {
    const hasError = Boolean(touched[name] && errors[name]);

    return {
      name,
      value: form[name],
      onChange: updateField,
      onBlur: touchField,
      "aria-invalid": hasError,
      "aria-describedby": hasError ? `checkout-${name}-error` : undefined,
    };
  }

  function fieldError(name) {
    return touched[name] && errors[name] ? (
      <small className="checkout-field__error" id={`checkout-${name}-error`}>
        {errors[name]}
      </small>
    ) : null;
  }

  function handleSubmit(event) {
    event.preventDefault();
    setTouched(
      requiredBillingFields.reduce(
        (fields, field) => ({ ...fields, [field]: true }),
        {},
      ),
    );

    const hasErrors = requiredBillingFields.some((field) => errors[field]);
    if (hasErrors || cart.length === 0) return;

    const orderNumber = `FR-${Date.now().toString().slice(-8)}`;
    setOrderSuccess(orderNumber);
    clearCart();
  }

  useEffect(() => {
    if (!orderSuccess) return undefined;

    const redirectTimer = window.setTimeout(() => {
      navigate("/shop");
    }, 2500);

    return () => window.clearTimeout(redirectTimer);
  }, [navigate, orderSuccess]);

  return (
    <div className="checkout-page">
      <PageBanner title="Checkout" />

      {cart.length === 0 ? (
        <section className="checkout-empty">
          <h2>Keranjang kamu masih kosong</h2>
          <p>Tambahkan produk ke keranjang sebelum melanjutkan checkout.</p>
          <AppLink className="shop-primary-button" to="/shop">
            Lihat produk
          </AppLink>
        </section>
      ) : (
        <form
          className="checkout-layout"
          onSubmit={handleSubmit}
          noValidate
        >
          <section className="checkout-billing" aria-labelledby="billing-title">
            <h2 id="billing-title">Billing details</h2>
            <div className="checkout-fields">
              <label className="checkout-field">
                <span>First Name</span>
                <input
                  type="text"
                  autoComplete="given-name"
                  required
                  {...fieldProps("firstName")}
                />
                {fieldError("firstName")}
              </label>
              <label className="checkout-field">
                <span>Last Name</span>
                <input
                  type="text"
                  autoComplete="family-name"
                  required
                  {...fieldProps("lastName")}
                />
                {fieldError("lastName")}
              </label>
              <label className="checkout-field checkout-field--full">
                <span>Company Name (Optional)</span>
                <input
                  type="text"
                  autoComplete="organization"
                  {...fieldProps("company")}
                />
              </label>
              <label className="checkout-field checkout-field--full">
                <span>Country / Region</span>
                <select
                  autoComplete="country-name"
                  required
                  {...fieldProps("country")}
                >
                  <option value="Indonesia">Indonesia</option>
                  <option value="Malaysia">Malaysia</option>
                  <option value="Singapore">Singapore</option>
                </select>
                {fieldError("country")}
              </label>
              <label className="checkout-field checkout-field--full">
                <span>Street address</span>
                <input
                  type="text"
                  autoComplete="street-address"
                  required
                  {...fieldProps("streetAddress")}
                />
                {fieldError("streetAddress")}
              </label>
              <label className="checkout-field checkout-field--full">
                <span>Town / City</span>
                <input
                  type="text"
                  autoComplete="address-level2"
                  required
                  {...fieldProps("city")}
                />
                {fieldError("city")}
              </label>
              <label className="checkout-field checkout-field--full">
                <span>Province</span>
                <input
                  type="text"
                  autoComplete="address-level1"
                  required
                  {...fieldProps("province")}
                />
                {fieldError("province")}
              </label>
              <label className="checkout-field checkout-field--full">
                <span>ZIP code</span>
                <input
                  type="text"
                  autoComplete="postal-code"
                  required
                  {...fieldProps("postalCode")}
                />
                {fieldError("postalCode")}
              </label>
              <label className="checkout-field checkout-field--full">
                <span>Phone</span>
                <input
                  type="tel"
                  autoComplete="tel"
                  required
                  {...fieldProps("phone")}
                />
                {fieldError("phone")}
              </label>
              <label className="checkout-field checkout-field--full">
                <span>Email address</span>
                <input
                  type="email"
                  autoComplete="email"
                  required
                  {...fieldProps("email")}
                />
                {fieldError("email")}
              </label>
              <label className="checkout-field checkout-field--full">
                <span>Additional information</span>
                <textarea rows="3" {...fieldProps("additionalInformation")} />
              </label>
            </div>
          </section>

          <aside className="checkout-summary" aria-labelledby="order-title">
            <div className="checkout-summary__heading">
              <h2 id="order-title">Your order</h2>
              <span>{cart.length} {cart.length === 1 ? "item" : "items"}</span>
            </div>
            <div className="checkout-summary__columns" aria-hidden="true">
              <span>Product</span>
              <span>Subtotal</span>
            </div>
            <ul className="checkout-summary__products">
              {cart.map((product) => (
                <li key={product.id}>
                  <span className="checkout-summary__product-name">
                    {product.name ?? product.title}
                    <small> × {product.quantity}</small>
                  </span>
                  <span>{formatCurrency(product.price * product.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="checkout-summary__totals">
              <p>
                <span>Subtotal</span>
                <strong>{formatCurrency(subtotal)}</strong>
              </p>
              <p className="checkout-summary__total">
                <span>Total</span>
                <strong>{formatCurrency(subtotal)}</strong>
              </p>
            </div>

            <fieldset className="checkout-payment">
              <legend className="sr-only">Payment method</legend>
              {paymentOptions.map((option) => (
                <label className="checkout-payment__option" key={option.id}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={option.id}
                    checked={paymentMethod === option.id}
                    onChange={() => setPaymentMethod(option.id)}
                  />
                  <span>
                    <strong>{option.label}</strong>
                    {paymentMethod === option.id && (
                      <small>{option.description}</small>
                    )}
                  </span>
                </label>
              ))}
            </fieldset>
            <button
              className="checkout-place-order"
              type="submit"
            >
              Place order
            </button>
          </aside>
        </form>
      )}

      {orderSuccess ? (
        <div className="order-success-backdrop" role="presentation">
          <section
            className="order-success-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-success-title"
          >
            <div className="order-success-icon" aria-hidden="true">✓</div>
            <h2 id="order-success-title">Pesanan telah dibuat</h2>
            <p>Nomor pesanan <strong>{orderSuccess}</strong></p>
            <p className="order-success-note">Kamu akan kembali ke halaman Shop.</p>
            <button
              type="button"
              onClick={() => navigate("/shop")}
            >
              Kembali ke Shop
            </button>
          </section>
        </div>
      ) : null}

      <ShopBenefits />
    </div>
  );
}
