import { fetchJson } from "@/infrastructure/http/fetchJson";
import {
  orchestratorHeaders,
  orchestratorUrl,
} from "@/infrastructure/api/orchestratorApi";

export async function fetchMotmGames(teamId) {
  if (!teamId) {
    throw new Error(
      "Missing team id to fetch matches from orchestrator."
    );
  }
  const query = new URLSearchParams({ teamId });
  const matches = await fetchJson(orchestratorUrl(`api/calendar/matches?${query.toString()}`), {
    method: "GET",
    headers: orchestratorHeaders(),
  });
  console.log("matches", matches);
  return matches;

}

export async function fetchMotmTeamPlayers(teamId) {
  if (!teamId) {
    throw new Error("Team id is required to load team players.");
  }
  return fetchJson(orchestratorUrl(`api/players/${teamId}`), {
    method: "GET",
    headers: orchestratorHeaders(),
  });
}
