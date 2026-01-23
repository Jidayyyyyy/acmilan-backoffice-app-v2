import { config } from "@/config";
import { fetchJson } from "@/infrastructure/http/fetchJson";
import { orchestratorHeaders, orchestratorUrl } from "@/infrastructure/api/orchestratorApi";
import { getMotmVotesToken } from "@/infrastructure/storage/tokenStorage";

function getMotmVotesBaseUrl() {
  if (!config.motm_votes_address) {
    throw new Error(
      "Missing MOTM votes base URL. Check NEXT_PUBLIC_MOTM_VOTES_ADDRESS."
    );
  }
  return config.motm_votes_address.endsWith("/")
    ? config.motm_votes_address
    : `${config.motm_votes_address}/`;
}

function motmVotesUrl(path) {
  const base = getMotmVotesBaseUrl();
  const normalizedPath = path.startsWith("/") ? path.slice(1) : path;
  return `${base}${normalizedPath}`;
}

function motmVotesHeaders(authToken) {
  const token = authToken || getMotmVotesToken();
  const headers = {};
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

export async function fetchVotes({ page, limit }) {
  const query = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });
  return fetchJson(orchestratorUrl(`api/votes?${query.toString()}`), {
    method: "GET",
    headers: orchestratorHeaders(),
  });
}

export async function fetchLiveVotes({ page, limit, authToken }) {
  const query = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });
  return fetchJson(motmVotesUrl(`votes/live?${query.toString()}`), {
    method: "GET",
    headers: motmVotesHeaders(authToken),
  });
}

export async function fetchVoteById({ id, authToken }) {
  if (!id) {
    throw new Error("Vote id is required.");
  }
  return fetchJson(motmVotesUrl(`votes/${id}`), {
    method: "GET",
    headers: motmVotesHeaders(authToken),
  });
}

export async function createVote({
  matchId,
  startDateIso,
  endDateIso,
  playersIds,
  authToken,
}) {
  if (!matchId) {
    throw new Error("Match id is required.");
  }
  if (!startDateIso || !endDateIso) {
    throw new Error("Start and end dates are required.");
  }
  if (!Array.isArray(playersIds)) {
    throw new Error("Players ids must be an array.");
  }
  return fetchJson(motmVotesUrl("votes"), {
    method: "POST",
    headers: {
      ...motmVotesHeaders(authToken),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      match_id: matchId,
      start_date: startDateIso,
      end_date: endDateIso,
      players_id: playersIds,
    }),
  });
}

export async function updateVote({
  voteId,
  startDateIso,
  endDateIso,
  playersIds,
  authToken,
}) {
  if (!voteId) {
    throw new Error("Vote id is required.");
  }
  if (!startDateIso || !endDateIso) {
    throw new Error("Start and end dates are required.");
  }
  if (!Array.isArray(playersIds)) {
    throw new Error("Players ids must be an array.");
  }
  return fetchJson(motmVotesUrl(`votes/${voteId}`), {
    method: "PUT",
    headers: {
      ...motmVotesHeaders(authToken),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      start_date: startDateIso,
      end_date: endDateIso,
      players_id: playersIds,
    }),
  });
}

export async function deleteVote({ voteId, authToken }) {
  if (!voteId) {
    throw new Error("Vote id is required.");
  }
  return fetchJson(motmVotesUrl(`votes/${voteId}`), {
    method: "DELETE",
    headers: motmVotesHeaders(authToken),
  });
}

export async function submitPlayerVote({ votingId, playerId, authToken }) {
  if (!votingId || !playerId) {
    throw new Error("Voting id and player id are required.");
  }
  return fetchJson(
    motmVotesUrl(`votes/${votingId}/players/${playerId}/vote`),
    {
      method: "POST",
      headers: motmVotesHeaders(authToken),
    }
  );
}

export async function loginMotmVotes({ payload, authToken }) {
  return fetchJson(motmVotesUrl("auth/login"), {
    method: "POST",
    headers: {
      ...motmVotesHeaders(authToken),
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload ?? {}),
  });
}

async function parseJsonResponse(res) {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

export async function loginMotmVotesWithHeaders({ payload, authToken }) {
  const res = await fetch(motmVotesUrl("auth/login"), {
    method: "POST",
    headers: {
      ...motmVotesHeaders(authToken),
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload ?? {}),
  });

  if (!res.ok) {
    let message = `Request failed with status ${res.status}.`;
    try {
      const body = await parseJsonResponse(res);
      if (body && typeof body.message === "string") message = body.message;
    } catch {
      // ignore
    }
    const error = new Error(message);
    error.status = res.status;
    throw error;
  }

  const data = await parseJsonResponse(res);
  return {
    data,
    authorization: res.headers.get("authorization"),
  };
}
