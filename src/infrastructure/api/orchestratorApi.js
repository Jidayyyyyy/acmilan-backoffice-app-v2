import { config } from "@/config";

export function getOrchestratorBaseUrl() {
  if (!config.orchestrator_address) {
    throw new Error(
      "Missing orchestrator base URL. Check NEXT_PUBLIC_ORCHESTRATOR_BASE_URL or NEXT_PUBLIC_ACMILAN_IP."
    );
  }
  return config.orchestrator_address.endsWith("/")
    ? config.orchestrator_address
    : `${config.orchestrator_address}/`;
}

export function orchestratorUrl(path) {
  const base = getOrchestratorBaseUrl();
  const normalizedPath = path.startsWith("/") ? path.slice(1) : path;
  return `${base}${normalizedPath}`;
}

export function orchestratorHeaders(language = "en") {
  return { "Accept-Language": language };
}
