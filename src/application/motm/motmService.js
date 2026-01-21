import { fixturesFormatter, lineupFormatter } from "@/helper";
import {
  fetchMotmGames,
  fetchMotmTeamPlayers,
} from "@/infrastructure/api/motmApi";
import {
  createVote,
  deleteVote,
  fetchVotes,
  updateVote,
} from "@/infrastructure/api/motmVotesApi";

const MOTM_TEAM_ID = "691732c4cce07b03ad48ede4";
const DEFAULT_VOTES_PAGE = 1;
const DEFAULT_VOTES_LIMIT = 25;

function resolveMatchesPayload(data) {
  if (Array.isArray(data)) return data;
  if (data && typeof data === "object" && Array.isArray(data.matches)) {
    return data.matches;
  }
  return null;
}

function resolveVotesPayload(data) {
  if (Array.isArray(data)) return data;
  if (data && typeof data === "object" && Array.isArray(data.data)) {
    return data.data;
  }
  return null;
}

function toNumber(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

function formatVotes(votes) {
  return votes.map((vote) => {
    const players = Array.isArray(vote?.players) ? vote.players : [];
    const totalVotes = players.reduce(
      (sum, player) => sum + toNumber(player?.votes),
      0
    );
    const formattedPlayers = players.map((player) => {
      const votesCount = toNumber(player?.votes);
      const percentage = totalVotes > 0 ? Math.round((votesCount / totalVotes) * 100) : 0;
      const playerId = player?.player_id ?? player?.playerId ?? "";
      return {
        ...player,
        provider_id: playerId,
        name: String(playerId),
        votes: votesCount,
        percentage: String(percentage),
      };
    });

    return {
      ...vote,
      matchName: vote?.match_id || "",
      total_votes: totalVotes,
      players: formattedPlayers,
    };
  });
}

export async function loadMotmVotings({
  page = DEFAULT_VOTES_PAGE,
  limit = DEFAULT_VOTES_LIMIT,
} = {}) {
  const data = await fetchVotes({ page, limit });
  const votes = resolveVotesPayload(data);
  if (!Array.isArray(votes)) {
    throw new Error(
      "Unexpected votes response. Check NEXT_PUBLIC_MOTM_VOTES_ADDRESS."
    );
  }
  return {
    items: formatVotes(votes),
    page: toNumber(data?.page) || page,
    limit: toNumber(data?.limit) || limit,
    total: toNumber(data?.total),
    totalPages: toNumber(data?.totalPages) || 1,
  };
}

export async function loadMotmMatches() {
  const data = await fetchMotmGames(MOTM_TEAM_ID);
  const matches = resolveMatchesPayload(data);
  if (!Array.isArray(matches)) {
    throw new Error(
      "Unexpected matches response from orchestrator. Check NEXT_PUBLIC_ORCHESTRATOR_BASE_URL."
    );
  }
  return fixturesFormatter(matches);
}

export async function loadMotmLineup(matchId) {
  const data = await fetchMotmTeamPlayers(MOTM_TEAM_ID);
  const lineup = Array.isArray(data?.players) ? data.players : null;
  if (!Array.isArray(lineup)) {
    throw new Error(
      "Unexpected lineup response from orchestrator. Check NEXT_PUBLIC_ORCHESTRATOR_BASE_URL."
    );
  }
  return lineupFormatter(lineup);
}

function toVotePlayerIds(players) {
  const list = Array.isArray(players) ? players : [];
  return list
    .map((value) => {
      if (typeof value === "number" && Number.isFinite(value)) {
        return String(value);
      }
      if (typeof value === "string") return value.trim();
      return "";
    })
    .filter((value) => Boolean(value));
}

export async function createMotmGame({ matchId, startDate, endDate, players }) {
  if (!matchId) {
    throw new Error("Match must be selected.");
  }
  if (!startDate) {
    throw new Error("Start date must be selected.");
  }
  if (!endDate) {
    throw new Error("End date must be selected.");
  }
  if (Array.isArray(players) && players.length > 4) {
    throw new Error("Players number exceed limit of 4.");
  }

  const start = new Date(startDate);
  const end = new Date(endDate);
  if (Number.isNaN(start.valueOf()) || Number.isNaN(end.valueOf())) {
    throw new Error("Invalid start or end date.");
  }

  await createVote({
    matchId,
    startDateIso: start.toISOString(),
    endDateIso: end.toISOString(),
    playersIds: toVotePlayerIds(players),
  });
}

export async function updateMotmGame({ matchId, startDate, endDate, players }) {
  if (!matchId) {
    throw new Error("Match id is missing.");
  }
  if (!startDate) {
    throw new Error("Start date must be selected.");
  }
  if (!endDate) {
    throw new Error("End date must be selected.");
  }
  if (Array.isArray(players) && players.length > 4) {
    throw new Error("Players number exceed limit of 4.");
  }

  const start = new Date(startDate);
  const end = new Date(endDate);
  if (Number.isNaN(start.valueOf()) || Number.isNaN(end.valueOf())) {
    throw new Error("Invalid start or end date.");
  }

  await updateVote({
    matchId,
    startDateIso: start.toISOString(),
    endDateIso: end.toISOString(),
    playersIds: toVotePlayerIds(players),
  });
}

export async function deleteMotmGame(matchId) {
  if (!matchId) {
    throw new Error("Match id is missing.");
  }
  await deleteVote({ matchId });
}

