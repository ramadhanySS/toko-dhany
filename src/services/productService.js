import { getProducts } from "./api";

export function getShopProducts({ signal, category, page, pageSize }) {
  const options = { signal };

  if (category !== "all") {
    options.category = category;
  }

  if (page > 1) {
    options.limit = page * pageSize;
  }

  return getProducts(options);
}