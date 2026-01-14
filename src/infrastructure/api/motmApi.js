import { config } from "@/config";
import { fetchJson } from "@/infrastructure/http/fetchJson";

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

export async function fetchMotmGames() {
  return fetchJson(motmUrl("games"), { method: "GET", headers: motmHeaders() });
}

export async function fetchMotmPlayers(matchId) {
  return fetchJson(motmUrl(`games/${matchId}/players`), {
    method: "GET",
    headers: motmHeaders(),
  });
}

export async function createMotmVoting({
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

  await fetchJson(motmUrl("votings"), {
    method: "POST",
    headers: { ...motmHeaders(), "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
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
