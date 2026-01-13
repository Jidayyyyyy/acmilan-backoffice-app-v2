import { config } from "@/config";
import { authFetchJson } from "@/infrastructure/http/authFetchJson";

export async function fetchSurveys() {
  if (!config.polling_address) {
    throw new Error("Polling API is not configured (polling_address).");
  }

  return authFetchJson(`${config.polling_address}survey/search`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sort: "title:asc" }),
  });
}

