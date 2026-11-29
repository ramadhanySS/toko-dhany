const currencyFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

export default function formatCurrency(amount) {
  return currencyFormatter.format(amount);
}
