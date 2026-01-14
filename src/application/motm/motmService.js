import { fixturesFormatter, lineupFormatter, motmsFormatter } from "@/helper";
import {
  createMotmVoting,
  deleteMotmVoting,
  fetchMotmGames,
  fetchMotmPlayers,
  fetchMotmVotings,
  updateMotmVoting,
} from "@/infrastructure/api/motmApi";

export async function loadMotmVotings() {
  const data = await fetchMotmVotings();
  if (!Array.isArray(data)) {
    throw new Error(
      "Unexpected MOTM response. Check NEXT_PUBLIC_ACMILAN_IP / NEXT_PUBLIC_MOTM_ADDRESS and NEXT_PUBLIC_MOTM_TOKEN."
    );
  }
  return motmsFormatter(data);
}

export async function loadMotmMatches() {
  const data = await fetchMotmGames();
  if (!Array.isArray(data)) {
    throw new Error(
      "Unexpected MOTM matches response. Check NEXT_PUBLIC_ACMILAN_IP / NEXT_PUBLIC_MOTM_ADDRESS and NEXT_PUBLIC_MOTM_TOKEN."
    );
  }
  return fixturesFormatter(data);
}

export async function loadMotmLineup(matchId) {
  const data = await fetchMotmPlayers(matchId);
  if (!Array.isArray(data)) {
    throw new Error(
      "Unexpected MOTM players response. Check NEXT_PUBLIC_ACMILAN_IP / NEXT_PUBLIC_MOTM_ADDRESS and NEXT_PUBLIC_MOTM_TOKEN."
    );
  }
  return lineupFormatter(data);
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

  await createMotmVoting({
    matchId,
    startDateIso: start.toISOString(),
    endDateIso: end.toISOString(),
    players: Array.isArray(players) ? players : [],
  });
}

export async function updateMotmGame({ id, matchId, startDate, endDate, players }) {
  if (!id) {
    throw new Error("Game id is missing.");
  }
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

  await updateMotmVoting({
    votingId: id,
    matchId,
    startDateIso: start.toISOString(),
    endDateIso: end.toISOString(),
    players: Array.isArray(players) ? players : [],
  });
}

export async function deleteMotmGame(id) {
  if (!id) {
    throw new Error("Game id is missing.");
  }
  await deleteMotmVoting(id);
}

