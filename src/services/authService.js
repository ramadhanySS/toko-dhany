import { authenticateUser, getUsers } from "./api";

const SESSION_STORAGE_KEY = "toko-dhany-auth-session";

function createProfile(user) {
  const nameParts =
    user.name && typeof user.name === "object"
      ? [user.name.firstname, user.name.lastname]
      : [];
  const fullName =
    nameParts
      .filter((part) => typeof part === "string" && part.trim())
      .join(" ") || user.username;

  return {
    id: Number.isInteger(user.id) ? user.id : null,
    username: user.username,
    email: user.email,
    fullName,
    phone: typeof user.phone === "string" ? user.phone : "",
  };
}

function isValidSession(session) {
  return (
    session &&
    typeof session.token === "string" &&
    session.token.length > 0 &&
    session.user &&
    typeof session.user.username === "string" &&
    typeof session.user.email === "string"
  );
}

export async function loginWithEmail(email, password, { signal } = {}) {
  const normalizedEmail = email.trim().toLowerCase();
  const users = await getUsers({ signal });
  const account = users.find(
    (user) => user.email.trim().toLowerCase() === normalizedEmail,
  );

  if (!account) {
    throw new Error("Email atau kata sandi tidak valid.");
  }

  const token = await authenticateUser(account.username, password, { signal });

  return { token, user: createProfile(account) };
}

export function getStoredAuthSession() {
  const storedSession = window.localStorage.getItem(SESSION_STORAGE_KEY);

  if (!storedSession) return null;

  let session;
  try {
    session = JSON.parse(storedSession);
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
    return null;
  }

  if (!isValidSession(session)) {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
    return null;
  }

  return {
    token: session.token,
    user: {
      id: Number.isInteger(session.user.id) ? session.user.id : null,
      username: session.user.username,
      email: session.user.email,
      fullName:
        typeof session.user.fullName === "string"
          ? session.user.fullName
          : session.user.username,
      phone: typeof session.user.phone === "string" ? session.user.phone : "",
    },
  };
}

export function storeAuthSession(session) {
  window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
}

export function removeAuthSession() {
  window.localStorage.removeItem(SESSION_STORAGE_KEY);
}