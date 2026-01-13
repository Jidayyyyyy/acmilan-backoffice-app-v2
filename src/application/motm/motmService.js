import { fixturesFormatter, lineupFormatter, motmsFormatter } from "@/helper";
import {
  createMotmVoting,
  fetchMotmGames,
  fetchMotmPlayers,
  fetchMotmVotings,
} from "@/infrastructure/api/motmApi";

export async function loadMotmVotings() {
  const data = await fetchMotmVotings();
  return Array.isArray(data) ? motmsFormatter(data) : [];
}

export async function loadMotmMatches() {
  const data = await fetchMotmGames();
  return Array.isArray(data) ? fixturesFormatter(data) : [];
}

export async function loadMotmLineup(matchId) {
  const data = await fetchMotmPlayers(matchId);
  return Array.isArray(data) ? lineupFormatter(data) : [];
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

