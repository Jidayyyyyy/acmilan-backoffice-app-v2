import { config } from "@/config";
import { authFetchJson } from "@/infrastructure/http/authFetchJson";

export async function fetchPromotions() {
  return authFetchJson(`${config.acmilan_address}promotions`, { method: "GET" });
}

