function ensureTrailingSlash(url) {
  if (!url) return "";
  return url.endsWith("/") ? url : `${url}/`;
}

function toAbsoluteBaseUrl(value) {
  if (!value) return "";
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

const envAcmilanIp = toAbsoluteBaseUrl(process.env.NEXT_PUBLIC_ACMILAN_IP);
const acmilan_IP = ensureTrailingSlash(envAcmilanIp);

// Derive service base URLs from ACMILAN_IP unless explicitly overridden.
const acmilan_address =
  ensureTrailingSlash(process.env.NEXT_PUBLIC_ACMILAN_ADDRESS) ||
  (acmilan_IP ? `${acmilan_IP}api/acmilan/` : "");

const motm_address =
  ensureTrailingSlash(process.env.NEXT_PUBLIC_MOTM_ADDRESS) ||
  (acmilan_IP ? `${acmilan_IP}api/motm/` : "");

const motm_votes_address =
  ensureTrailingSlash(process.env.NEXT_PUBLIC_MOTM_VOTES_ADDRESS) ||
  "https://development-acm-man-of-the-match-service.origins-digital.com/";

const orchestrator_address =
  ensureTrailingSlash(process.env.NEXT_PUBLIC_ORCHESTRATOR_BASE_URL) ||
  (acmilan_IP ? acmilan_IP : "");

// Optional legacy modules kept for compatibility (not currently used).
const fotofan_address =
  ensureTrailingSlash(process.env.NEXT_PUBLIC_FOTOFAN_ADDRESS) ||
  (acmilan_IP ? `${acmilan_IP}api/fotofan/` : "");

const trivia_address = ensureTrailingSlash(process.env.NEXT_PUBLIC_TRIVIA_ADDRESS);
const fan_assist_address = ensureTrailingSlash(
  process.env.NEXT_PUBLIC_FAN_ASSIST_ADDRESS
);
const polling_address = ensureTrailingSlash(process.env.NEXT_PUBLIC_POLLING_ADDRESS);

const motm_token = process.env.NEXT_PUBLIC_MOTM_TOKEN || "";
const fotofan_token = process.env.NEXT_PUBLIC_FOTOFAN_TOKEN || "";
const trivia_token = process.env.NEXT_PUBLIC_TRIVIA_TOKEN || "";
const fan_assist_token = process.env.NEXT_PUBLIC_FAN_ASSIST_TOKEN || "";

const acmilan_team_id = process.env.NEXT_PUBLIC_ACMILAN_TEAM_ID || "";

const app_id = process.env.NEXT_PUBLIC_ONE_SIGNAL_APP_ID || "";
const api_key = process.env.NEXT_PUBLIC_ONE_SIGNAL_API_KEY || "";

export const config = {
  acmilan_address,
  fotofan_address,
  motm_address,
  motm_votes_address,
  orchestrator_address,
  fan_assist_address,
  fotofan_token,
  motm_token,
  fan_assist_token,
  polling_address,
  trivia_address,
  trivia_token,
  app_id,
  api_key,
  acmilan_IP,
  acmilan_team_id
};
