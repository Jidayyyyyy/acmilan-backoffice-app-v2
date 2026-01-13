import { config } from "@/config";
import { authFetchJson } from "@/infrastructure/http/authFetchJson";

export async function fetchMapPoisCategories() {
  return authFetchJson(`${config.acmilan_address}category`, { method: "GET" });
}

