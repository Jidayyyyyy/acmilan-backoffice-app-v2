export const statusToError = status => {
  switch (status) {
    case 400:
      return 'A parameter is missing in your request';
    case 401:
      return 'Authentication failed';
    case 403:
      return 'Only one Quiz enabled allowed';
    case 404:
      return 'The resources you are trying to reach are unavailable';
    case 413:
      return 'The file you are importing is too large';
    case 422:
    case 500:
      return 'The server had an issue while processing your request';
    case 502:
      return 'The server is unreachable';
    default:
      return 'Something went wrong';
  }
};

export const motmsFormatter = motms => (
  motms.map(motm => ({
    ...motm,
    matchName: motm.home_team_name + ' - ' + motm.away_team_name,
    players: motm.players.map(player => ({
      ...player,
      name: player.known_name ? player.known_name : player.firstname + ' ' + player.lastname,
    }))
  }))
)

const resolveMatchId = (match) => {
  if (!match || typeof match !== "object") return "";
  return match.providerId || match.id || "";
};

const resolveMatchName = (match) => {
  if (!match || typeof match !== "object") return "";
  if (match.home_team && match.away_team) {
    return `${match.home_team} - ${match.away_team}`;
  }
  const homeName = match.homeTeam?.name || match.homeTeam?.shortName || "";
  const awayName = match.awayTeam?.name || match.awayTeam?.shortName || "";
  if (!homeName && !awayName) return "";
  return `${homeName} - ${awayName}`.trim();
};

const resolveMatchDate = (match) => {
  if (!match || typeof match !== "object") return "";
  return match.datetime || match.date || "";
};

export const fixturesFormatter = matches => (
  matches.map(match => ({
    id: resolveMatchId(match),
    name: resolveMatchName(match),
    date: resolveMatchDate(match),
  })).sort((matchA, matchB) => new Date(matchA.date).valueOf() - new Date(matchB.date).valueOf())
)

const resolvePlayerId = (player) => {
  if (!player || typeof player !== "object") return "";
  return (
    player.playerID ||
    player.player_id ||
    player.id ||
    player.provider_id ||
    player.providerId ||
    ""
  );
};

const normalizePlayerId = (player) => {
  const id = resolvePlayerId(player);
  if (typeof id === "number" && Number.isFinite(id)) return String(id);
  if (typeof id === "string") return id.trim();
  return "";
};

const resolvePlayerName = (player) => {
  if (!player || typeof player !== "object") return "";
  const knownName = player.known_name || player.knownName;
  if (knownName) return knownName;
  const firstName = player.firstname || player.firstName || "";
  const lastName = player.lastname || player.lastName || "";
  return `${firstName} ${lastName}`.trim();
};

export const lineupFormatter = lineup => (
  lineup
    .map(player => ({
      id: normalizePlayerId(player),
      name: resolvePlayerName(player),
    }))
    .filter((player) => Boolean(player.id))
)