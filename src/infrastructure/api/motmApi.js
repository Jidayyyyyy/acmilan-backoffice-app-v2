import { config } from "@/config";
import { fetchJson } from "@/infrastructure/http/fetchJson";

function motmUrl(path) {
  const base = config.motm_address.endsWith("/") ? config.motm_address : `${config.motm_address}/`;
  return `${base}${path}`;
}

function motmHeaders() {
  return { Token: config.motm_token };
}

export async function fetchMotmVotings() {
  return fetchJson(motmUrl("votings"), { method: "GET", headers: motmHeaders() });
}

