import { getAuthToken } from "@/infrastructure/storage/tokenStorage";
import { fetchJson } from "@/infrastructure/http/fetchJson";

export async function authFetchJson(url, init = {}) {
  const token = getAuthToken();
  if (!token) {
    throw new Error("Not authenticated.");
  }

  const headers = {
    ...(init.headers || {}),
    Token: token,
  };

  return fetchJson(url, { ...init, headers });
}

