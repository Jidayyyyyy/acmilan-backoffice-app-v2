import { config } from "@/config";
import { fetchJson } from "@/infrastructure/http/fetchJson";

function fotofanUrl(path) {
  const base = config.fotofan_address.endsWith("/")
    ? config.fotofan_address
    : `${config.fotofan_address}/`;
  return `${base}${path}`;
}

function fotofanHeaders() {
  return { Token: config.fotofan_token };
}

export async function fetchFotofanCategories() {
  return fetchJson(fotofanUrl("1/categories"), { method: "GET", headers: fotofanHeaders() });
}

