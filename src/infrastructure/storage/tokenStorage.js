import {
  AUTH_TOKEN_STORAGE_KEY,
  MOTM_VOTES_TOKEN_STORAGE_KEY,
} from "@/domain/session/session";

export function getAuthToken() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(AUTH_TOKEN_STORAGE_KEY);
}

export function setAuthToken(token) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, token);
}

export function clearAuthToken() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
}

export function getMotmVotesToken() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(MOTM_VOTES_TOKEN_STORAGE_KEY);
}

export function setMotmVotesToken(token) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(MOTM_VOTES_TOKEN_STORAGE_KEY, token);
}

export function clearMotmVotesToken() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(MOTM_VOTES_TOKEN_STORAGE_KEY);
}

