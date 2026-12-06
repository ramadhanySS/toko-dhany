const API_URL = "https://fakestoreapi.com";

async function fetchApi(path) {
  const response = await fetch(`${API_URL}${path}`);

  if (!response.ok) {
    throw new Error(`Gagal mengambil data (HTTP ${response.status}).`);
  }

  return response.json();
}

export async function getProducts({ signal, limit, category } = {}) {
  const path = category
    ? `/products/category/${encodeURIComponent(category)}`
    : "/products";
  const params = new URLSearchParams();

  if (limit != null) {
    params.set("limit", limit);
  }

  const query = params.toString() ? `?${params}` : "";
  const products = await fetchApi(`${path}${query}`, signal);

  if (!Array.isArray(products)) {
    throw new Error("Format data produk dari server tidak valid.");
  }

  return products;
}

export async function getProductById(id, { signal } = {}) {
  const product = await fetchApi(`/products/${encodeURIComponent(id)}`, signal);

  if (!product || typeof product !== "object" || Array.isArray(product)) {
    throw new Error("Format data produk dari server tidak valid.");
  }

  return product;
}

export async function getCategories({ signal } = {}) {
  const categories = await fetchApi("/products/categories", signal);

  if (
    !Array.isArray(categories) ||
    !categories.every((category) => typeof category === "string")
  ) {
    throw new Error("Format data kategori dari server tidak valid.");
  }

  return categories;
}

export async function getUsers({ signal } = {}) {
  const users = await fetchApi("/users", signal);

  if (
    !Array.isArray(users) ||
    !users.every(
      (user) =>
        user &&
        typeof user.username === "string" &&
        typeof user.email === "string",
    )
  ) {
    throw new Error("Format data pengguna dari server tidak valid.");
  }

  return users;
}

export async function createUser(user, { signal } = {}) {
  const response = await fetch(`${API_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
    signal,
  });

  if (!response.ok) {
    throw new Error(`Layanan pendaftaran gagal (HTTP ${response.status}).`);
  }

  const createdUser = await response.json();

  if (
    !createdUser ||
    typeof createdUser !== "object" ||
    Array.isArray(createdUser) ||
    !Number.isInteger(createdUser.id)
  ) {
    throw new Error("Server pendaftaran mengembalikan data yang tidak valid.");
  }

  return createdUser;
}

export async function authenticateUser(username, password, { signal } = {}) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
    signal,
  });

  if (!response.ok) {
    if ([400, 401, 403].includes(response.status)) {
      throw new Error("Email atau kata sandi tidak valid.");
    }

    throw new Error(`Layanan login gagal (HTTP ${response.status}).`);
  }

  const result = await response.json();

  if (!result || typeof result.token !== "string" || !result.token) {
    throw new Error("Server login mengembalikan token yang tidak valid.");
  }

  return result.token;
}
