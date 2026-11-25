const API_URL = "https://fakestoreapi.com/products";

export async function getProducts({ signal } = {}) {
  const response = await fetch(API_URL, { signal });

  if (!response.ok) {
    throw new Error(`Gagal memuat produk (HTTP ${response.status}).`);
  }

  const products = await response.json();

  if (!Array.isArray(products)) {
    throw new Error("Format data produk dari API tidak valid.");
  }

  return products.map(({ id, title, description, price, image }) => ({
    id,
    name: title,
    description,
    price,
    image,
  }));
}