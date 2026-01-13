export const AUTH_TOKEN_STORAGE_KEY = "log";

export function createSession({ token }) {
  if (typeof token !== "string" || token.length === 0) {
    throw new Error("Session token must be a non-empty string.");
  }

  return { token };
}

