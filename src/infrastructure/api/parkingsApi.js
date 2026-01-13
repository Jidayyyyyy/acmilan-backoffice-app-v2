import { config } from "@/config";
import { authFetchJson } from "@/infrastructure/http/authFetchJson";

export async function fetchParkings() {
  return authFetchJson(`${config.acmilan_address}carparks`, { method: "GET" });
}

