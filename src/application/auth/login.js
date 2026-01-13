import { config } from "@/config";
import { fetchJson } from "@/infrastructure/http/fetchJson";
import { createSession } from "@/domain/session/session";

export async function login({ username, password }) {
  const data = await fetchJson(`${config.acmilan_address}login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!data || typeof data.Token !== "string") {
    throw new Error("Login failed: invalid response.");
  }

  return createSession({ token: data.Token });
}

