import { config } from "@/config";
import { fetchJson } from "@/infrastructure/http/fetchJson";
import { createSession } from "@/domain/session/session";
import { loginMotmVotesWithHeaders } from "@/infrastructure/api/motmVotesApi";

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

function resolveMotmVotesToken(response) {
  if (typeof response === "string") return response;
  if (response && typeof response === "object") {
    const token =
      response.token ||
      response.access_token ||
      response.accessToken ||
      response.Token;
    if (typeof token === "string") return token;
  }
  return null;
}

function resolveMotmVotesAuthHeader(authorization) {
  if (typeof authorization !== "string") return null;
  const trimmed = authorization.trim();
  if (!trimmed) return null;
  const lower = trimmed.toLowerCase();
  if (lower.startsWith("bearer ")) {
    return trimmed.slice(7).trim();
  }
  return trimmed;
}

export async function loginToMotmVotes({ username, password }) {
  const response = await loginMotmVotesWithHeaders({
    payload: { username, password },
  });
  const headerToken = resolveMotmVotesAuthHeader(response.authorization);
  if (headerToken) {
    return headerToken;
  }
  const token = resolveMotmVotesToken(response.data);
  if (!token) {
    throw new Error("MOTM votes login failed: missing authorization token.");
  }
  return token;
}

