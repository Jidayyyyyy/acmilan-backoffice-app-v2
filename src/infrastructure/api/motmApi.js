import { config } from "@/config";
import { fetchJson } from "@/infrastructure/http/fetchJson";
import {
  orchestratorHeaders,
  orchestratorUrl,
} from "@/infrastructure/api/orchestratorApi";

function motmUrl(path) {
  const base = config.motm_address.endsWith("/")
    ? config.motm_address
    : `${config.motm_address}/`;
  return `${base}${path}`;
}

function motmHeaders() {
  return { Token: config.motm_token };
}

export async function fetchMotmVotings() {
  return fetchJson(motmUrl("votings"), {
    method: "GET",
    headers: motmHeaders(),
  });
}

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

export async function fetchMotmPlayers(matchId) {
  if (!matchId) {
    throw new Error("Match id is required to load lineup.");
  }
  return fetchJson(orchestratorUrl(`api/match/${matchId}/lineup`), {
    method: "GET",
    headers: orchestratorHeaders(),
  });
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

export async function createMotmVoting({
  matchId,
  startDateIso,
  endDateIso,
  players,
}) {
  console.log("createMotmVoting", matchId, startDateIso, endDateIso, players);
  const body = {
    start_date: startDateIso,
    end_date: endDateIso,
    match_id: matchId,
    players,
  };

 const response = await fetchJson(motmUrl("votings"), {
    method: "POST",
    headers: { ...motmHeaders(), "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  console.log("response", response);

  return response;
}

export async function updateMotmVoting({
  votingId,
  matchId,
  startDateIso,
  endDateIso,
  players,
}) {
  const body = {
    start_date: startDateIso,
    end_date: endDateIso,
    match_id: matchId,
    players,
  };

  await fetchJson(motmUrl(`votings/${votingId}`), {
    method: "PUT",
    headers: { ...motmHeaders(), "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

export async function deleteMotmVoting(votingId) {
  await fetchJson(motmUrl(`votings/${votingId}`), {
    method: "DELETE",
    headers: motmHeaders(),
  });
}
