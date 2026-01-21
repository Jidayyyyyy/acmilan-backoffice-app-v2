export const AUTH_TOKEN_STORAGE_KEY = "log";
export const MOTM_VOTES_TOKEN_STORAGE_KEY = "motm_votes_token";

export function createSession({ token }) {
  if (typeof token !== "string" || token.length === 0) {
    throw new Error("Session token must be a non-empty string.");
  }

  return { token };
}

